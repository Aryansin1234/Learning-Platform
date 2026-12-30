import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Multimodal & Voice AI`,summary:`How models see, hear and speak: vision-language models, OCR vs VLM document understanding, speech-to-text and text-to-speech, realtime voice agents, latency budgets, turn detection and barge-in, WebRTC transport, diffusion basics, and designing a voice assistant.`,level:`Intermediate`,tags:[`multimodal`,`vision-language models`,`OCR`,`speech-to-text`,`text-to-speech`,`voice agents`,`WebRTC`,`VAD`,`barge-in`,`diffusion`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Multimodal models turn images, audio and video into `,t.jsx(n.strong,{children:`tokens`}),` that a transformer can attend over alongside text. For documents and images, `,t.jsx(n.strong,{children:`vision-language models`}),` (VLMs) can read layout and charts that classic OCR misses, at higher cost. For voice, you either chain `,t.jsx(n.strong,{children:`speech-to-text, an LLM and text-to-speech`}),` (a streaming pipeline you can control) or use a `,t.jsx(n.strong,{children:`speech-to-speech`}),` model (lower latency, more natural, less control). Voice is a `,t.jsx(n.strong,{children:`latency game`}),`: users expect a reply within roughly a second, so every stage must stream, turn detection must be quick and accurate, and the user must be able to interrupt (barge-in).`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multimodal model`}),`: a model that accepts or produces more than one modality: text, images, audio, video.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vision-language model (VLM)`}),`: a model that takes images (and usually text) as input and produces text. Built by pairing a vision encoder with a language model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OCR`}),` (optical character recognition): extracting characters and words from images. Classic OCR outputs text and bounding boxes, with no understanding of meaning.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ASR / STT`}),` (automatic speech recognition / speech-to-text): audio in, transcript out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTS`}),` (text-to-speech): text in, audio out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Speech-to-speech (S2S) model`}),`: a model that consumes audio and produces audio directly, without an explicit text step in between (it may still produce text internally or as a side channel).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`VAD`}),` (voice activity detection): detecting whether a chunk of audio contains speech.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Barge-in`}),`: the user starts talking while the assistant is speaking, and the assistant stops and listens.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Most enterprise data is not plain text`}),`: scanned invoices, contracts, slides, screenshots, call recordings.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice is a natural interface`}),` for support lines, cars, wearables, accessibility and hands-busy work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New system design problems`}),`: realtime streaming, sub-second budgets, audio transport and much larger inputs than text.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Common in AI interviews`}),`: "Design a voice assistant" or "design a document extraction pipeline" are increasingly reported in AI system design rounds.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`~500-1,000 ms`,label:`Response delay that starts to feel natural in conversation`},{value:`~200 ms`,label:`Typical gap between turns in human conversation`},{value:`16 kHz`,label:`Common sample rate for speech recognition input`},{value:`20 ms`,label:`Typical audio frame size in WebRTC with the Opus codec`},{value:`100s-1000s`,label:`Tokens one image can cost in a VLM, depending on resolution`}]}),`
`,t.jsx(n.h2,{id:`how-vision-language-models-work`,children:`How vision-language models work`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A VLM turns an image into tokens the language model can attend to
flowchart LR
  IMG["Image"] --> PATCH["Split into patches"]
  PATCH --> ENC["Vision encoder, ViT"]
  ENC --> PROJ["Projector to LLM space"]
  PROJ --> SEQ["Image tokens"]
  TXT["Text prompt"] --> TOK["Text tokens"]
  SEQ --> LLM["Language model"]
  TOK --> LLM
  LLM --> OUT["Text answer"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The image is cut into `,t.jsx(n.strong,{children:`patches`}),` (for example 14x14 or 16x16 pixels). A vision transformer encodes each patch into a vector.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`projector`}),` maps those vectors into the language model's embedding space, so they behave like extra tokens.`]}),`
`,t.jsxs(n.li,{children:[`High-resolution images are often `,t.jsx(n.strong,{children:`tiled`}),`: split into crops, each encoded separately, plus a low-resolution overview. More tiles means more tokens, more cost and more latency, but better small-text reading.`]}),`
`,t.jsxs(n.li,{children:[`Video is handled as `,t.jsx(n.strong,{children:`sampled frames`}),` (for example one per second) plus optional audio, which gets expensive quickly.`]}),`
`,t.jsxs(n.li,{children:[`Some models are trained natively multimodal from the start rather than bolting a vision encoder onto a text model, but the token idea is the same. See `,t.jsx(n.a,{href:`#/ai-llm/how-llms-work`,children:`How LLMs Work`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`image-and-document-understanding-ocr-vs-vlm`,children:`Image and document understanding: OCR vs VLM`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Aspect`}),t.jsx(n.th,{children:`Classic OCR (Tesseract, cloud OCR APIs)`}),t.jsx(n.th,{children:`Layout-aware document AI (Textract, Document AI, Azure Document Intelligence)`}),t.jsx(n.th,{children:`VLM (general multimodal LLM)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Output`}),t.jsx(n.td,{children:`Text and boxes`}),t.jsx(n.td,{children:`Text, tables, key-value pairs, structure`}),t.jsx(n.td,{children:`Free text or JSON answering a prompt`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Understands meaning`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Partly, for trained document types`}),t.jsx(n.td,{children:`Yes, can reason over charts and layout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost per page`}),t.jsx(n.td,{children:`Very low`}),t.jsx(n.td,{children:`Low to medium`}),t.jsx(n.td,{children:`Higher, scales with image tokens`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Determinism`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`High`}),t.jsx(n.td,{children:`Lower, can hallucinate values`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Handwriting, odd layouts`}),t.jsx(n.td,{children:`Weak`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Often strong`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best for`}),t.jsx(n.td,{children:`Bulk text extraction, search indexing`}),t.jsx(n.td,{children:`Forms, invoices, receipts at volume`}),t.jsx(n.td,{children:`Complex, varied documents and questions`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A common production pattern is `,t.jsx(n.strong,{children:`hybrid`}),`: run OCR or a layout parser to get exact text and coordinates, then give the VLM both the image and the OCR text. The VLM handles structure and reasoning; the OCR text anchors exact characters such as invoice numbers. Then `,t.jsx(n.strong,{children:`validate`}),` extracted fields with rules (totals add up, dates parse, IBAN checksums pass) and route low-confidence documents to human review.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`from pydantic import BaseModel

class Invoice(BaseModel):
    invoice_number: str
    issue_date: str
    currency: str
    total: float
    line_items: list[dict]

def extract(page_png: bytes, ocr_text: str) -> Invoice:
    resp = vlm.generate(
        images=[page_png],
        prompt=(
            "Extract the invoice fields as JSON matching the schema. "
            "Copy numbers exactly from the OCR text when available.\\n"
            f"OCR text:\\n{ocr_text}"
        ),
        response_schema=Invoice,          # structured output
    )
    inv = Invoice.model_validate_json(resp.text)
    assert abs(sum(i["amount"] for i in inv.line_items) - inv.total) < 0.01, "totals mismatch"
    return inv
`})}),`
`,t.jsxs(n.p,{children:[`For RAG over PDFs with charts and slides, options include converting pages to text with a parser, captioning figures with a VLM, or embedding page images directly with multimodal embedding models. See `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`Embeddings`}),` and `,t.jsx(n.a,{href:`#/ai-llm/advanced-rag`,children:`Advanced RAG`}),`.`]}),`
`,t.jsx(n.h2,{id:`audio-speech-to-text-and-text-to-speech`,children:`Audio: speech-to-text and text-to-speech`}),`
`,t.jsx(n.h3,{id:`speech-to-text`,children:`Speech-to-text`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Audio is converted to a `,t.jsx(n.strong,{children:`log-mel spectrogram`}),` (energy across frequency bands over time) and fed to an encoder. Encoder-decoder models such as OpenAI Whisper output text tokens; CTC and transducer models (common in streaming ASR) emit tokens frame by frame.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch ASR`}),` transcribes a whole file: best accuracy, used for meeting notes and call analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Streaming ASR`}),` emits `,t.jsx(n.strong,{children:`partial`}),` transcripts that update as more audio arrives, then a `,t.jsx(n.strong,{children:`final`}),` transcript per segment. Needed for voice agents.`]}),`
`,t.jsxs(n.li,{children:[`Quality is measured by `,t.jsx(n.strong,{children:`word error rate (WER)`}),`. Accents, background noise, domain terms (drug names, product SKUs) and phone-line audio (8 kHz) all raise it. Custom vocabularies or keyword boosting help.`]}),`
`,t.jsxs(n.li,{children:[`Extras: `,t.jsx(n.strong,{children:`diarization`}),` (who spoke when), punctuation, timestamps, language detection.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`text-to-speech`,children:`Text-to-speech`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Modern neural TTS generates audio from text, often via intermediate acoustic tokens and a neural vocoder.`}),`
`,t.jsxs(n.li,{children:[`What matters for agents: `,t.jsx(n.strong,{children:`time to first audio byte`}),`, naturalness, voice consistency, and the ability to stream audio while text is still arriving.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`SSML`}),` or provider controls for pronunciation of names, numbers and acronyms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice cloning`}),` raises consent and fraud concerns; reputable providers require consent and add safeguards.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`realtime-voice-agents`,children:`Realtime voice agents`}),`
`,t.jsx(n.h3,{id:`architecture-1-the-streaming-cascade-stt-llm-tts`,children:`Architecture 1: the streaming cascade (STT, LLM, TTS)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Cascaded voice agent where every stage streams to the next
sequenceDiagram
  participant U as User mic
  participant T as Transport WebRTC
  participant V as VAD and turn detector
  participant S as Streaming STT
  participant L as LLM
  participant X as Streaming TTS
  U->>T: audio frames every 20 ms
  T->>V: frames
  T->>S: frames
  S-->>V: partial transcripts
  V->>L: end of turn, final transcript
  L-->>X: first sentence of tokens
  X-->>T: first audio chunk
  T-->>U: playback starts
  L-->>X: more tokens
  X-->>T: more audio
  U->>T: user starts talking
  T->>V: speech detected
  V->>X: barge-in, stop playback
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control and observability`}),`: you see the transcript, can run `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`guardrails`}),` on text, call tools, use any LLM and pick any voice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency adds up`}),` across stages, so each must stream: STT emits partials, the LLM streams tokens, TTS starts speaking on the first sentence or phrase.`]}),`
`,t.jsxs(n.li,{children:[`Loses `,t.jsx(n.strong,{children:`paralinguistic`}),` information (tone, emotion, hesitation) in the text bottleneck.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`architecture-2-speech-to-speech-models`,children:`Architecture 2: speech-to-speech models`}),`
`,t.jsx(n.p,{children:`Realtime APIs from several providers (for example OpenAI's Realtime API and Google's Gemini Live API) expose models that take audio in and produce audio out over a persistent WebSocket or WebRTC connection.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lower latency`}),` because there is no hand-off between three systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More natural prosody`}),`: can react to tone, laugh, change pace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Less control`}),`: harder to inspect or edit what is said before it is spoken, fewer voice choices, harder to swap models, and audio tokens are typically priced higher than text.`]}),`
`,t.jsx(n.li,{children:`Usually still support tool calling and emit a text transcript for logging.`}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dimension`}),t.jsx(n.th,{children:`Streaming cascade`}),t.jsx(n.th,{children:`Speech-to-speech`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical latency`}),t.jsx(n.td,{children:`Higher, sum of stages`}),t.jsx(n.td,{children:`Lower`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Naturalness`}),t.jsx(n.td,{children:`Good TTS, but loses tone of user`}),t.jsx(n.td,{children:`Best, hears and expresses tone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Control`}),t.jsx(n.td,{children:`Full: text guardrails, any LLM, any voice`}),t.jsx(n.td,{children:`Limited to what the API exposes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Debuggability`}),t.jsx(n.td,{children:`Transcripts at every stage`}),t.jsx(n.td,{children:`Transcript side channel only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost`}),t.jsx(n.td,{children:`Mix and match cheap components`}),t.jsx(n.td,{children:`Often higher per minute`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vendor lock-in`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Higher`})]})]})]}),`
`,t.jsx(n.p,{children:`Many teams start with a cascade for control and compliance, and adopt speech-to-speech where naturalness and latency matter most. Hybrids exist: speech-to-speech for conversation with a text LLM for tool-heavy reasoning.`}),`
`,t.jsx(n.h3,{id:`the-latency-budget`,children:`The latency budget`}),`
`,t.jsxs(n.p,{children:[`Voice-to-voice latency is measured from the moment the user `,t.jsx(n.strong,{children:`stops speaking`}),` to the moment they `,t.jsx(n.strong,{children:`hear`}),` the first audio.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Stage`}),t.jsx(n.th,{children:`Rough budget (cascade)`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network uplink and jitter buffer`}),t.jsx(n.td,{children:`30-100 ms`}),t.jsx(n.td,{children:`WebRTC over UDP, edge servers near users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`End-of-turn detection`}),t.jsx(n.td,{children:`200-500 ms`}),t.jsx(n.td,{children:`The silence threshold dominates; smarter detectors reduce it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Final STT transcript`}),t.jsx(n.td,{children:`50-200 ms`}),t.jsx(n.td,{children:`Streaming ASR has most text before the turn ends`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LLM time to first token`}),t.jsx(n.td,{children:`150-500 ms`}),t.jsx(n.td,{children:`Small or fast models, warm prefix cache, short prompts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TTS time to first audio`}),t.jsx(n.td,{children:`100-250 ms`}),t.jsx(n.td,{children:`Stream from the first phrase`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network downlink and playback`}),t.jsx(n.td,{children:`30-100 ms`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Total`})}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`roughly 600-1,600 ms`})}),t.jsx(n.td,{children:`Target the low end; users notice above about a second`})]})]})]}),`
`,t.jsxs(n.p,{children:[`These are illustrative ranges, not benchmarks. Levers: co-locate STT, LLM and TTS in one region near the user, use a fast model for the first response, keep prompts short and cached (see `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM Cost & Latency Optimization`}),`), start TTS on the first clause, and play a short filler ("Let me check that") while a slow tool call runs.`]}),`
`,t.jsx(n.h3,{id:`turn-detection-and-barge-in`,children:`Turn detection and barge-in`}),`
`,t.jsxs(n.p,{children:[`The hardest UX problem in voice is knowing `,t.jsx(n.strong,{children:`when the user has finished`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silence-based VAD`}),` (for example Silero VAD or WebRTC VAD): end the turn after N ms of silence. Too short cuts people off mid-thought; too long feels laggy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic turn detection`}),`: a small model looks at the transcript (and sometimes audio) to judge whether the utterance is complete. "My account number is..." followed by a pause is not the end of a turn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Barge-in`}),`: while the agent speaks, keep listening. If real speech (not echo or a cough) is detected, stop TTS immediately, flush queued audio, cancel or truncate the LLM generation and record what was `,t.jsx(n.strong,{children:`actually heard`}),` so the conversation history matches reality.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Echo cancellation`}),`: without acoustic echo cancellation the agent hears itself and interrupts itself. Browsers and phone stacks provide AEC; telephony bridges need care.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backchannels`}),`: "uh-huh" from the user should not always count as an interruption.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Conversation state machine for a voice agent
stateDiagram-v2
  [*] --> Listening
  Listening --> UserSpeaking: speech detected
  UserSpeaking --> Listening: noise only
  UserSpeaking --> Thinking: end of turn
  Thinking --> Speaking: first audio ready
  Thinking --> Listening: user resumes talking
  Speaking --> UserSpeaking: barge-in
  Speaking --> Listening: playback done
  Thinking --> ToolCall: needs data
  ToolCall --> Thinking: result
  Listening --> [*]: hang up
`})}),`
`,t.jsx(n.h3,{id:`transport-webrtc-websockets-and-telephony`,children:`Transport: WebRTC, WebSockets and telephony`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebRTC`}),` is built for realtime media: UDP transport, jitter buffers, Opus codec, packet loss concealment, echo cancellation and NAT traversal. Preferred from browsers and mobile apps. Usually connects to a media server or SFU (for example LiveKit or a provider's edge).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebSockets`}),` are simpler and run over TCP. Fine server-to-server or on good networks, but head-of-line blocking on lossy networks adds latency. See `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Telephony`}),` (PSTN, SIP) uses 8 kHz narrowband codecs, which reduces ASR accuracy. Providers such as Twilio stream call audio to your server over WebSockets.`]}),`
`,t.jsxs(n.li,{children:[`Frameworks such as LiveKit Agents and Pipecat package VAD, turn detection, STT, LLM and TTS plugins and handle interruption logic. More on media transport in `,t.jsx(n.a,{href:`#/hld-case-studies/video-conferencing`,children:`Video Conferencing`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`system-design-a-voice-assistant`,children:`System design: a voice assistant`}),`
`,t.jsx(n.p,{children:`Requirements for a customer support voice agent: browser and phone access, sub-second typical response, can look up orders and book callbacks, supports interruption, records transcripts, hands off to a human.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% High-level architecture of a voice support agent
flowchart LR
  subgraph CL["Clients"]
    B["Browser or app"]
    PH["Phone via SIP"]
  end
  subgraph EDGE["Realtime edge"]
    SFU["WebRTC media server"]
    TEL["Telephony gateway"]
  end
  subgraph AG["Agent workers"]
    VAD["VAD and turn detector"]
    STT["Streaming STT"]
    ORC["Agent orchestrator"]
    TTS["Streaming TTS"]
  end
  subgraph BE["Backends"]
    LLM["LLM endpoint"]
    TOOLS["Order and booking APIs"]
    STORE[("Transcripts and recordings")]
    HUMAN["Human agent queue"]
  end
  B --> SFU
  PH --> TEL --> SFU
  SFU --> VAD
  SFU --> STT
  STT --> ORC
  VAD --> ORC
  ORC --> LLM
  ORC --> TOOLS
  ORC --> TTS --> SFU
  ORC --> STORE
  ORC --> HUMAN
`})}),`
`,t.jsx(l,{title:`One conversational turn with an interruption`,height:320,nodes:[{id:`user`,label:`Caller`,sub:`browser mic`,x:8,y:50,kind:`user`},{id:`sfu`,label:`Media server`,sub:`WebRTC SFU`,x:30,y:50,kind:`edge`},{id:`stt`,label:`STT + VAD`,sub:`streaming`,x:54,y:18,kind:`worker`},{id:`orc`,label:`Orchestrator`,sub:`agent worker`,x:54,y:82,kind:`service`},{id:`llm`,label:`LLM`,sub:`fast model`,x:84,y:82,kind:`external`},{id:`tts`,label:`TTS`,sub:`streaming voice`,x:84,y:18,kind:`external`}],steps:[{from:`user`,to:`sfu`,label:`Opus frames: where is my order`,detail:`Audio arrives in 20 ms frames over UDP. The media server forwards them to the agent worker in the same region.`},{from:`sfu`,to:`stt`,label:`audio stream`,detail:`Streaming STT emits partial transcripts while the caller is still speaking. VAD tracks speech and silence.`},{from:`stt`,to:`orc`,label:`end of turn + final transcript`,tone:`ok`,detail:`A semantic turn detector decides the sentence is complete after a short pause, instead of waiting for a long silence timeout.`},{from:`orc`,to:`llm`,label:`prompt + tool schema`,detail:`The orchestrator sends the cached system prompt, conversation history and the new transcript. The model calls get_order_status.`},{from:`orc`,to:`tts`,label:`One moment, checking now`,detail:`While the tool runs, the agent speaks a short filler so the caller does not hear dead air.`},{from:`llm`,to:`tts`,label:`stream: Your order shipped...`,detail:`With the tool result, the LLM streams its answer. TTS starts synthesising from the first phrase, so audio begins before the full answer exists.`},{from:`tts`,to:`user`,label:`audio playback`,detail:`Audio flows back through the media server. Time from end of speech to first answer audio is the key latency metric.`},{from:`user`,to:`orc`,label:`barge-in: wait, which address`,tone:`warn`,detail:`The caller interrupts. Echo-cancelled audio is detected as real speech, TTS playback is stopped and the LLM stream is cancelled.`},{from:`orc`,to:`orc`,label:`truncate history to heard text`,tone:`ok`,detail:`The assistant message in history is cut to what was actually played, so the next reply does not assume the caller heard the rest.`}]}),`
`,t.jsx(n.p,{children:`Design notes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stateful workers`}),`: each call is pinned to one agent worker for its duration. Scale by concurrent calls, not requests per second, and drain workers gracefully on deploys. See `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful Shutdown`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional placement`}),`: put media servers and models near users; cross-continent hops cost 100 ms or more each way.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tools must be fast`}),` or masked with fillers; set timeouts and say something useful when they fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recordings and transcripts`}),` are sensitive. Get consent, encrypt, set retention, redact PII.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handoff`}),`: pass the transcript and a summary to the human agent so the caller does not repeat themselves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evals`}),`: measure voice-to-voice latency percentiles, interruption accuracy, WER on domain terms, task success and escalation rate. See `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM Evals`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`image-generation-basics`,children:`Image generation basics`}),`
`,t.jsxs(n.p,{children:[`Text-to-image models are mostly `,t.jsx(n.strong,{children:`diffusion`}),` (or the closely related flow-matching) models:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Training: take real images, add noise step by step, and train a network to `,t.jsx(n.strong,{children:`predict and remove the noise`}),`, conditioned on a text embedding of the caption.`]}),`
`,t.jsxs(n.li,{children:[`Generation: start from random noise and `,t.jsx(n.strong,{children:`denoise`}),` over many steps guided by the prompt. `,t.jsx(n.strong,{children:`Latent diffusion`}),` (Stable Diffusion) does this in a compressed latent space, then decodes to pixels, which is much cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classifier-free guidance`}),` controls how strongly the output follows the prompt.`]}),`
`,t.jsx(n.li,{children:`Variants: image-to-image, inpainting (edit a masked region), control signals such as pose or edges, and video diffusion models that denoise frames together.`}),`
`,t.jsxs(n.li,{children:[`Some newer systems generate images `,t.jsx(n.strong,{children:`autoregressively`}),` as tokens inside a multimodal LLM, which improves instruction following and text rendering.`]}),`
`,t.jsx(n.li,{children:`Serving is GPU-heavy and latency is seconds, so production systems use queues, async jobs and webhooks rather than synchronous requests. Safety filters on prompts and outputs and provenance metadata (for example C2PA content credentials) are standard.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OpenAI Whisper`}),` is an open-weights speech recognition model widely used for transcription and as a baseline for ASR.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Realtime voice APIs`}),`: OpenAI's Realtime API and Google's Gemini Live API offer speech-to-speech conversation with tool calling over WebSocket or WebRTC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Voice agent frameworks`}),`: LiveKit Agents and Pipecat are open-source frameworks for building cascaded and speech-to-speech agents with interruption handling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Document AI`}),`: AWS Textract, Google Document AI and Azure AI Document Intelligence extract text, tables and forms at scale; many teams pair them with VLMs for harder documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stable Diffusion`}),` popularised open latent diffusion models for image generation.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Unlocks scanned documents, images and calls that text-only systems ignore`,`Voice is natural, hands-free and accessible`,`VLMs handle varied layouts without per-template rules`,`Speech-to-speech models enable fluid, human-like conversation`],cons:[`Images and audio cost many more tokens than text`,`Realtime voice needs tight latency engineering and stateful infrastructure`,`VLMs can hallucinate numbers that OCR would read exactly`,`Recordings and images raise privacy, consent and deepfake concerns`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not`,children:`When to use and when not`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`classic OCR or document AI`}),` for high-volume, uniform documents where exact characters matter and cost per page must be tiny.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`VLM`}),` for varied documents, charts, screenshots and questions that need reasoning, with validation on extracted fields.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`cascade`}),` voice agent when you need tool-heavy flows, strict compliance, custom voices or vendor flexibility.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`speech-to-speech`}),` when natural conversation and lowest latency matter most and the task is not heavily regulated.`]}),`
`,t.jsxs(n.li,{children:[`Do `,t.jsx(n.strong,{children:`not`}),` build voice when users need to scan, compare or copy information (tables, code, long lists). Text is better there.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Downscale or crop images to the detail you need; image tokens are a major cost driver.`}),`
`,t.jsx(n.li,{children:`Combine OCR text with VLM reasoning, and validate structured fields deterministically.`}),`
`,t.jsx(n.li,{children:`Stream every voice stage and measure voice-to-voice latency at p50 and p95.`}),`
`,t.jsx(n.li,{children:`Invest in turn detection and echo cancellation before tuning anything else.`}),`
`,t.jsxs(n.li,{children:[`Keep voice responses `,t.jsx(n.strong,{children:`short`}),`: one or two sentences, then let the user steer.`]}),`
`,t.jsx(n.li,{children:`Write prompts for speech: no markdown, spell out numbers and abbreviations where needed.`}),`
`,t.jsx(n.li,{children:`Log transcripts with timestamps for every stage to debug latency.`}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Waiting for the full LLM answer before starting TTS.`}),`
`,t.jsx(n.li,{children:`Silence timeouts that are too long (laggy) or too short (cutting users off).`}),`
`,t.jsx(n.li,{children:`No barge-in, so users must sit through long answers.`}),`
`,t.jsx(n.li,{children:`Keeping the full generated text in history after an interruption.`}),`
`,t.jsx(n.li,{children:`Running STT in one region, the LLM in another and TTS in a third.`}),`
`,t.jsx(n.li,{children:`Trusting VLM-extracted totals and IDs without checks.`}),`
`,t.jsx(n.li,{children:`Sending full-resolution images when a thumbnail would answer the question.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native speech-to-speech models`}),` are now offered by several major providers with tool calling, making realtime voice agents far easier to build.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic turn detection`}),` models that judge utterance completeness are replacing pure silence thresholds in voice frameworks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multimodal embeddings and page-image retrieval`}),` let RAG systems search slides and scanned PDFs without lossy text conversion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autoregressive image generation inside LLMs`}),` has improved text rendering and instruction following in generated images.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content provenance`}),`: C2PA credentials and watermarking are increasingly attached to generated media.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Streaming cascade`,tagline:`STT, LLM, TTS`,points:[`Text at every stage, easy to inspect`,`Any LLM and any voice`,`Latency is the sum of stages`,`Loses tone of voice`]},{title:`Speech-to-speech`,tagline:`One audio model`,points:[`Lowest latency, natural prosody`,`Hears emotion and hesitation`,`Less control over exact words`,`Higher vendor lock-in`]},{title:`Text chat`,tagline:`Baseline`,points:[`Cheapest and simplest`,`Easy to skim and copy`,`No realtime constraints`,`Not hands-free`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A cascaded voice agent is a `,t.jsx(n.strong,{children:`relay team with an interpreter`}),`: one runner listens and writes notes, the next thinks, the last reads the answer aloud. You can read every note, but each hand-off costs time and the tone of voice is lost on paper. A speech-to-speech model is `,t.jsx(n.strong,{children:`one person who listens and replies directly`}),`: faster and more natural, but you cannot read their notes before they speak.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How does a vision-language model process an image?`,children:t.jsx(n.p,{children:`The image is split into patches, a vision encoder such as a ViT turns each patch into a vector, and a projector maps those vectors into the language model's embedding space. They are inserted into the sequence as image tokens next to the text tokens, and the transformer attends over both. High-resolution images are tiled into crops plus an overview, which improves small-text reading but multiplies tokens, cost and latency.`})}),`
`,t.jsx(c,{q:`When would you use OCR instead of a VLM for documents?`,children:t.jsx(n.p,{children:`Use OCR or a layout-aware document AI service when volume is high, layouts are fairly uniform, exact characters matter and cost per page must be very low. OCR is deterministic and does not hallucinate digits. Use a VLM when documents vary, contain charts or handwriting, or the task needs reasoning. In practice, combine them: OCR gives exact text and coordinates, the VLM interprets structure, and rules validate fields such as totals and IDs, with low-confidence cases sent to humans.`})}),`
`,t.jsx(c,{q:`Compare a cascaded voice pipeline with a speech-to-speech model.`,children:t.jsx(n.p,{children:`A cascade chains streaming STT, an LLM and streaming TTS. It offers full control: you see text at every stage, can run guardrails, choose any model and voice, and debug easily, but latency is the sum of stages and tone is lost. Speech-to-speech uses one model from audio to audio, giving lower latency and more natural, emotionally aware speech, at the cost of control, debuggability, voice choice and often price. Choose by requirements for compliance, tool use and naturalness.`})}),`
`,t.jsx(c,{q:`Break down the latency budget of a voice agent and how you would reduce it.`,children:t.jsx(n.p,{children:`Measure from end of user speech to first audio heard. Components: network and jitter buffer, end-of-turn detection, final transcript, LLM time to first token, TTS time to first audio, and playback. Turn detection and LLM TTFT usually dominate. Reduce with semantic turn detection, a fast model with a short cached prompt, starting TTS on the first phrase, co-locating all components in one region near the user, WebRTC instead of TCP on lossy networks, and filler speech during slow tool calls.`})}),`
`,t.jsx(c,{q:`How do you implement barge-in correctly?`,children:t.jsx(n.p,{children:`Keep listening while the agent speaks, with echo cancellation so the agent does not hear itself. When VAD detects real user speech, ideally confirmed over a short window to ignore coughs and backchannels, immediately stop playback, flush queued audio, cancel the LLM and TTS streams, and truncate the assistant's message in history to what was actually played. Then process the new user turn. Measure false interruptions and missed interruptions as separate metrics.`})}),`
`,t.jsx(c,{q:`Why is WebRTC preferred over WebSockets for browser voice agents?`,children:t.jsx(n.p,{children:`WebRTC runs media over UDP with jitter buffers, packet loss concealment, the Opus codec, built-in echo cancellation and NAT traversal, all designed for realtime audio. WebSockets use TCP, so a lost packet blocks everything behind it until it is retransmitted, adding latency spikes on mobile or lossy networks. WebSockets remain fine for server-to-server links and telephony bridges where networks are reliable.`})}),`
`,t.jsx(c,{q:`How would you scale a voice agent platform to thousands of concurrent calls?`,children:t.jsx(n.p,{children:`Calls are long-lived and stateful, so pin each call to an agent worker and scale workers on concurrent sessions and CPU or GPU load rather than request rate. Run media servers and workers regionally near users. Use autoscaling with warm capacity because cold starts hurt live calls. Drain workers gracefully during deploys. Make external STT, LLM and TTS calls with timeouts and fallbacks to secondary providers. Store recordings and transcripts asynchronously in object storage with retention policies.`})}),`
`,t.jsx(c,{q:`Briefly explain how diffusion models generate images.`,children:t.jsx(n.p,{children:`During training, noise is progressively added to real images and a network learns to predict that noise given a noisy image, a timestep and a text embedding. To generate, the model starts from pure noise and repeatedly removes predicted noise, guided by the prompt, until an image emerges. Latent diffusion does this in a compressed latent space for efficiency and decodes to pixels at the end. Classifier-free guidance trades diversity for prompt adherence.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Multimodal means `,t.jsx(n.strong,{children:`everything becomes tokens`}),`, and images and audio are expensive tokens. For documents, pair exact OCR with VLM reasoning and validate. For voice, choose between a controllable `,t.jsx(n.strong,{children:`streaming cascade`}),` and a fluid `,t.jsx(n.strong,{children:`speech-to-speech`}),` model, then engineer the `,t.jsx(n.strong,{children:`latency budget`}),`: stream every stage, detect turns smartly, support barge-in, use WebRTC, and keep everything close to the user.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};