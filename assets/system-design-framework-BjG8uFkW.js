import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`The System Design Interview Framework`,summary:`A minute-by-minute plan for the 45-60 minute system design round: clarify, estimate, API, data model, high-level design, deep dives, bottlenecks and wrap-up, with what to say at each step.`,level:`Core`,tags:[`interview`,`framework`,`requirements`,`estimation`,`trade-offs`,`whiteboarding`,`HLD`],order:1};function r(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A system design round is a `,t.jsx(n.strong,{children:`structured conversation`}),`, not a quiz. Spend the first 10 minutes pinning down `,t.jsx(n.strong,{children:`requirements and scale`}),`, the next 15 on an `,t.jsx(n.strong,{children:`API, data model and a simple end-to-end design`}),`, the next 20 on `,t.jsx(n.strong,{children:`one or two deep dives`}),` the interviewer cares about, and the last 5 on `,t.jsx(n.strong,{children:`bottlenecks, failure modes and what you would do next`}),`. You drive; the interviewer steers. Every decision you make should come with a reason and the alternative you rejected.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`system design interview`}),` (also called the high-level design or HLD round) asks you to design a large-scale system, such as a feed, a chat service or a payment platform, in 45 to 60 minutes. There is no single correct answer. The interviewer is assessing how you:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`turn a vague prompt into `,t.jsx(n.strong,{children:`concrete requirements`}),`,`]}),`
`,t.jsxs(n.li,{children:[`reason about `,t.jsx(n.strong,{children:`scale`}),` with rough numbers,`]}),`
`,t.jsxs(n.li,{children:[`compose standard `,t.jsx(n.strong,{children:`building blocks`}),` (load balancers, caches, queues, databases) into a working design,`]}),`
`,t.jsxs(n.li,{children:[`go `,t.jsx(n.strong,{children:`deep`}),` on the hardest part and make `,t.jsx(n.strong,{children:`justified trade-offs`}),`,`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`communicate`}),`: structure, clarity, collaboration and handling pushback.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`framework`}),` is a repeatable sequence of steps that keeps you from freezing, rambling or running out of time before reaching the interesting part.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time is the scarcest resource.`}),` Most candidates who fail do not lack knowledge; they spend 25 minutes on requirements or jump into one database detail and never show a full design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interviewers score signals, not diagrams.`}),` A framework makes the signals visible: requirements gathering, estimation, design, depth, trade-offs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It reduces anxiety.`}),` When you know what comes next, you can spend your mental energy on the problem.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`It is portable.`}),` The same skeleton works for a `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`}),`, a `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`news feed`}),` or an `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI assistant`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-timeline-at-a-glance`,children:`The timeline at a glance`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Minutes (of 45)`}),t.jsx(n.th,{children:`Phase`}),t.jsx(n.th,{children:`Output on the board`}),t.jsx(n.th,{children:`Signal it shows`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0-5`}),t.jsx(n.td,{children:`Clarify requirements`}),t.jsx(n.td,{children:`Functional list, non-functional list, out of scope`}),t.jsx(n.td,{children:`Product sense, handling ambiguity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5-10`}),t.jsx(n.td,{children:`Estimate`}),t.jsx(n.td,{children:`QPS, storage, bandwidth, read/write ratio`}),t.jsx(n.td,{children:`Quantitative reasoning`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10-14`}),t.jsx(n.td,{children:`API design`}),t.jsx(n.td,{children:`3-6 endpoints or events`}),t.jsx(n.td,{children:`Interface thinking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`14-18`}),t.jsx(n.td,{children:`Data model`}),t.jsx(n.td,{children:`Entities, keys, store choice`}),t.jsx(n.td,{children:`Data modelling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`18-25`}),t.jsx(n.td,{children:`High-level design`}),t.jsx(n.td,{children:`Boxes and arrows covering every requirement`}),t.jsx(n.td,{children:`Composition, completeness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`25-40`}),t.jsx(n.td,{children:`Deep dives`}),t.jsx(n.td,{children:`One or two components in detail`}),t.jsx(n.td,{children:`Depth, trade-offs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`40-45`}),t.jsx(n.td,{children:`Bottlenecks and wrap-up`}),t.jsx(n.td,{children:`Failure modes, scaling, next steps`}),t.jsx(n.td,{children:`Operational maturity`})]})]})]}),`
`,t.jsx(n.p,{children:`For a 60-minute slot, add the extra time to the deep dives, not to requirements. Many companies reserve the first and last five minutes for introductions and your questions, so the real design window is often closer to 35-45 minutes.`}),`
`,t.jsx(o,{items:[{value:`~5 min`,label:`requirements: enough to commit, not to perfect`},{value:`~5 min`,label:`estimates: order of magnitude only`},{value:`by 25 min`,label:`a complete end-to-end design on the board`},{value:`~15 min`,label:`deep dives: where seniority shows`},{value:`3-5`,label:`clarifying questions before you start drawing`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The framework as a pipeline with feedback loops
flowchart LR
  R["1. Requirements"] --> E["2. Estimates"]
  E --> A["3. API"]
  A --> D["4. Data model"]
  D --> H["5. High-level design"]
  H --> DD["6. Deep dives"]
  DD --> B["7. Bottlenecks"]
  B --> W["8. Wrap-up"]
  DD -.->|"new constraint"| R
  B -.->|"revise"| H
`})}),`
`,t.jsx(n.h2,{id:`phase-1-clarify-requirements-0-5-minutes`,children:`Phase 1: Clarify requirements (0-5 minutes)`}),`
`,t.jsx(n.p,{children:`The prompt is deliberately vague: "Design Instagram." Your first job is to shrink it into something you can design in 40 minutes.`}),`
`,t.jsx(n.h3,{id:`functional-requirements`,children:`Functional requirements`}),`
`,t.jsxs(n.p,{children:[`Ask what the system must `,t.jsx(n.strong,{children:`do`}),`, then pick the 3-4 most important features and say so out loud.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`"Who are the users, and what are the core actions? For Instagram I would focus on posting photos, following users and viewing a home feed. Comments, stories and DMs I will treat as out of scope unless you want them."`}),`
`,t.jsx(n.li,{children:`"Is this read-heavy or write-heavy from the user's point of view?"`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional-requirements`,children:`Non-functional requirements`}),`
`,t.jsx(n.p,{children:`These drive the architecture far more than features do.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: daily active users, requests per second, data size.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: "Feed load under 200 ms at p99?"`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability vs consistency`}),`: "Is it acceptable for a new post to appear in followers' feeds a few seconds later?" This one question tells you whether you can use `,t.jsx(n.a,{href:`#/foundations/eventual-consistency`,children:`eventual consistency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: can we ever lose data (payments: never; view counts: a little is fine)?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geography`}),`: single region or global (`,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`multi-region`}),`)?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security and compliance`}),`: PII, payments, regional data residency (`,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`privacy`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`what-to-say`,children:`What to say`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:`"Let me make sure I am solving the right problem. I will list what I think the core features are, and you tell me what to add or drop. Then I will note the non-functional requirements, which will drive most of my choices."`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Write the list on the board. It becomes your `,t.jsx(n.strong,{children:`checklist`}),`: at the end of the high-level design, walk back through it and tick each item.`]}),`
`,t.jsx(n.h2,{id:`phase-2-back-of-the-envelope-estimates-5-10-minutes`,children:`Phase 2: Back-of-the-envelope estimates (5-10 minutes)`}),`
`,t.jsxs(n.p,{children:[`Estimates justify decisions: whether data fits on one machine, whether you need a cache, how many shards. Keep it fast and round aggressively. See `,t.jsx(n.a,{href:`#/foundations/estimation`,children:`Estimation`}),` for the full method.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Quick estimate for a photo-sharing feed (round numbers on purpose)
dau = 100_000_000          # daily active users
feed_reads_per_user = 20
posts_per_user = 0.1       # 1 in 10 users posts per day
seconds_per_day = 100_000  # 86,400 rounded up

read_qps = dau * feed_reads_per_user / seconds_per_day   # 20,000 /s
write_qps = dau * posts_per_user / seconds_per_day       # 100 /s
peak_read_qps = read_qps * 3                             # 60,000 /s

photo_size = 2_000_000     # 2 MB after compression
daily_storage = dau * posts_per_user * photo_size        # 20 TB per day
five_year_storage = daily_storage * 365 * 5              # about 36 PB
`})}),`
`,t.jsxs(n.p,{children:[`What to say: "Reads outnumber writes about 200 to 1, so I will optimise the read path with caching and precomputed feeds. Photos are about 20 TB a day, so they go to `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`}),` behind a `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`, never in the database."`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ask first`}),` whether the interviewer wants estimates. Some skip them; others care a lot. Either way, state the conclusion each number leads to. A number without a conclusion is wasted time.`]}),`
`,t.jsx(n.h2,{id:`phase-3-api-design-10-14-minutes`,children:`Phase 3: API design (10-14 minutes)`}),`
`,t.jsx(n.p,{children:`Define the contract between clients and the system. Three to six endpoints is plenty.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/posts                 # create a post, returns post_id
  body: caption, media_ids[]
GET  /v1/feed?cursor=abc&limit=20   # home feed, cursor-paginated
POST /v1/users/{id}/follow
GET  /v1/posts/{id}
`})}),`
`,t.jsx(n.p,{children:`Points interviewers like to hear:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cursor pagination`}),` instead of offsets for feeds and timelines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency keys`}),` on writes that must not double-apply (payments, orders). See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Protocol choice`}),` with a reason: REST for public APIs, gRPC between services, `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` for push. See `,t.jsx(n.a,{href:`#/communication/rest-grpc-graphql`,children:`REST vs gRPC vs GraphQL`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authentication`}),` at the `,t.jsx(n.a,{href:`#/traffic-edge/api-gateway`,children:`API gateway`}),` and `,t.jsx(n.strong,{children:`rate limits`}),` per user (`,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`phase-4-data-model-14-18-minutes`,children:`Phase 4: Data model (14-18 minutes)`}),`
`,t.jsxs(n.p,{children:[`List the core entities, their primary keys and the main access patterns. Then choose a store `,t.jsx(n.strong,{children:`because of the access pattern`}),`, not because of habit.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  USER ||--o{ POST : creates
  USER ||--o{ FOLLOW : "follows"
  POST ||--o{ MEDIA : contains
  USER ||--o{ FEED_ITEM : "has in feed"
  POST ||--o{ FEED_ITEM : "appears as"
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Access pattern`}),t.jsx(n.th,{children:`Store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`User`}),t.jsx(n.td,{children:`user_id`}),t.jsx(n.td,{children:`Get by id`}),t.jsx(n.td,{children:`SQL (relational, modest size)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post`}),t.jsx(n.td,{children:`post_id`}),t.jsx(n.td,{children:`Get by id, list by author`}),t.jsx(n.td,{children:`Wide-column or sharded SQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Follow`}),t.jsx(n.td,{children:`(follower, followee)`}),t.jsx(n.td,{children:`List followees, list followers`}),t.jsx(n.td,{children:`Wide-column, two tables`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed item`}),t.jsx(n.td,{children:`user_id, then time`}),t.jsx(n.td,{children:`Read latest N for a user`}),t.jsx(n.td,{children:`Redis list or wide-column`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media`}),t.jsx(n.td,{children:`media_id`}),t.jsx(n.td,{children:`Get blob`}),t.jsx(n.td,{children:`Object storage plus CDN`})]})]})]}),`
`,t.jsxs(n.p,{children:[`What to say: "The feed is a 'latest N items for a user' query, which maps cleanly to a partition key of user_id with a time-sorted clustering key, so a wide-column store or a Redis list fits. Users and accounts are relational and small, so plain SQL is fine." See `,t.jsx(n.a,{href:`#/data-storage/sql-vs-nosql`,children:`SQL vs NoSQL`}),` and `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database sharding`}),`.`]}),`
`,t.jsx(n.h2,{id:`phase-5-high-level-design-18-25-minutes`,children:`Phase 5: High-level design (18-25 minutes)`}),`
`,t.jsxs(n.p,{children:[`Draw a simple design that satisfies `,t.jsx(n.strong,{children:`every`}),` functional requirement end to end. Resist optimising yet.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Start at the client and draw left to right: client, `,t.jsx(n.a,{href:`#/traffic-edge/dns`,children:`DNS`}),` and `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/load-balancers`,children:`load balancer`}),`, API gateway, services, storage.`]}),`
`,t.jsxs(n.li,{children:[`Walk one `,t.jsx(n.strong,{children:`write`}),` and one `,t.jsx(n.strong,{children:`read`}),` through the boxes out loud.`]}),`
`,t.jsxs(n.li,{children:[`Add async components (`,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queues`}),`, workers) only where a requirement needs them.`]}),`
`,t.jsx(n.li,{children:`Tick off your requirements list.`}),`
`]}),`
`,t.jsx(n.p,{children:`What to say: "Let me walk a post creation through this. The client uploads the photo directly to object storage with a pre-signed URL, then calls the post service, which writes the post row and publishes a PostCreated event to Kafka. A fan-out worker consumes it and pushes the post id into each follower's feed cache."`}),`
`,t.jsx(n.h2,{id:`phase-6-deep-dives-25-40-minutes`,children:`Phase 6: Deep dives (25-40 minutes)`}),`
`,t.jsxs(n.p,{children:[`This is where hire and no-hire decisions are usually made, and where `,t.jsx(n.a,{href:`#/interview-prep/leveling-expectations`,children:`level expectations`}),` diverge most. Pick the `,t.jsx(n.strong,{children:`hardest or most interesting`}),` part, or ask: "I see three areas worth going deeper on: feed fan-out, media delivery and the follow graph. Which would you like?"`]}),`
`,t.jsx(n.p,{children:`Good deep-dive topics are the ones where a naive design breaks:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out on write vs on read`}),` for feeds, and the celebrity problem (`,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot keys and hot partitions`}),` (`,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot keys`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency for money or inventory`}),` (`,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`}),`, `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed transactions`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time delivery`}),` and connection management (`,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ID generation`}),` (`,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo indexing`}),` (`,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`}),`).`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`For each deep dive, follow a mini pattern: `,t.jsx(n.strong,{children:`problem, two or three options, trade-off, choice, how it fails`}),`.`]}),`
`,t.jsx(n.h2,{id:`phase-7-bottlenecks-and-failure-modes-40-44-minutes`,children:`Phase 7: Bottlenecks and failure modes (40-44 minutes)`}),`
`,t.jsx(n.p,{children:`Proactively find the weak points before the interviewer does.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Single points of failure`}),`: is any box un-replicated?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scaling limits`}),`: which component hits a wall first at 10x traffic?`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failure handling`}),`: what happens when the cache, a database primary or a whole region goes down? See `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience patterns`}),` and `,t.jsx(n.a,{href:`#/foundations/fault-tolerance`,children:`Fault tolerance`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observability`}),`: what would you alert on? See `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/slo-error-budgets`,children:`SLOs`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`phase-8-wrap-up-last-1-2-minutes`,children:`Phase 8: Wrap-up (last 1-2 minutes)`}),`
`,t.jsx(n.p,{children:`Summarise in three sentences: the core design, the key trade-off you made, and what you would build next with more time. Example: "Precomputed feeds in Redis with fan-out on write, falling back to pull for celebrities. I chose availability over strict consistency for feeds. Next, I would add ranking and multi-region replication."`}),`
`,t.jsx(n.h2,{id:`the-interview-as-a-conversation`,children:`The interview as a conversation`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Who drives each phase: the candidate leads, the interviewer steers
sequenceDiagram
  autonumber
  participant C as Candidate
  participant I as Interviewer
  I->>C: Design a photo-sharing app
  C->>I: Clarifying questions about users, scale, features
  I-->>C: Answers and priorities
  C->>I: Summary of scope and estimates
  I-->>C: Agrees or adjusts
  C->>I: API, data model, high-level design
  I->>C: How does the feed scale for celebrities
  C->>I: Options, trade-off, choice
  I->>C: What if the cache cluster fails
  C->>I: Failure handling and degradation
  C->>I: Summary and next steps
`})}),`
`,t.jsx(n.h2,{id:`walkthrough-one-45-minute-round-step-by-step`,children:`Walkthrough: one 45-minute round, step by step`}),`
`,t.jsx(c,{title:`A 45-minute system design round from prompt to wrap-up`,height:380,nodes:[{id:`cand`,label:`Candidate`,sub:`drives the plan`,x:10,y:50,kind:`user`},{id:`int`,label:`Interviewer`,sub:`steers and probes`,x:32,y:15,kind:`user`},{id:`req`,label:`Requirements`,sub:`board: top left`,x:32,y:85,kind:`client`},{id:`est`,label:`Estimates`,sub:`QPS and storage`,x:55,y:85,kind:`worker`},{id:`api`,label:`API and data`,sub:`contract and keys`,x:55,y:15,kind:`service`},{id:`hld`,label:`High-level design`,sub:`boxes and arrows`,x:78,y:50,kind:`service`},{id:`deep`,label:`Deep dive`,sub:`hardest part`,x:92,y:15,kind:`db`},{id:`risk`,label:`Bottlenecks`,sub:`failures and scale`,x:92,y:85,kind:`queue`}],steps:[{from:`int`,to:`cand`,label:`minute 0: the prompt`,detail:`The interviewer gives a short, vague prompt such as Design Instagram. Do not start drawing. Take a breath and say you will begin by clarifying scope.`},{from:`cand`,to:`req`,label:`min 0-5: scope`,detail:`Ask 3 to 5 questions about users, core features, scale, latency and consistency. Write functional, non-functional and out-of-scope lists on the board. These become your checklist.`},{from:`req`,to:`est`,label:`min 5-10: numbers`,tone:`warn`,detail:`Turn daily active users into read and write QPS, storage per year and bandwidth. Round aggressively. Say the conclusion each number implies, for example that photos need object storage and a CDN.`},{from:`est`,to:`api`,label:`min 10-18: contract`,detail:`Sketch 3 to 6 endpoints with pagination and idempotency where relevant, then the core entities, keys and access patterns. Pick stores because of access patterns.`},{from:`api`,to:`hld`,label:`min 18-25: end to end`,tone:`ok`,detail:`Draw client, edge, load balancer, services, caches, queues and stores. Walk one write and one read through it out loud. Tick every functional requirement.`},{from:`int`,to:`deep`,label:`min 25-40: go deeper`,detail:`Offer two or three areas and let the interviewer choose, or pick the one where the naive design breaks. Use problem, options, trade-off, choice, failure mode.`},{from:`hld`,to:`risk`,label:`min 40-44: weak spots`,tone:`warn`,detail:`Name single points of failure, the first component to break at 10x load, what happens when the cache or a region dies, and what you would monitor.`},{from:`cand`,to:`int`,label:`min 44-45: summary`,tone:`ok`,detail:`Three sentences: the core design, the main trade-off and what you would do next. Then hand over for questions.`}]}),`
`,t.jsx(n.h2,{id:`how-to-drive-the-conversation`,children:`How to drive the conversation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Narrate your plan up front.`}),` "I will clarify requirements, do quick estimates, sketch the API and data model, draw a high-level design, then go deep on the hardest parts." The interviewer now knows you have a plan and can redirect early.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Check in at transitions`}),`, not after every sentence. "Does this scope look right before I estimate?"`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Take hints seriously.`}),` If the interviewer asks "what about hot users?", that is not small talk; it is the deep dive they want.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not wait for permission`}),` to move on. Senior candidates move the conversation forward and invite correction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a parking lot.`}),` Write "later: rate limiting, multi-region" in a corner instead of derailing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Think out loud, but in headlines.`}),` Say the conclusion first, then the reason.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`driving-vs-being-driven`,children:`Driving vs being driven`}),`
`,t.jsx(i,{items:[{title:`Candidate-driven`,tagline:`What strong candidates do`,points:[`States the plan and timeboxes each phase`,`Offers options and asks the interviewer to choose a deep dive`,`Raises failure modes before being asked`,`Summarises decisions as they go`]},{title:`Interviewer-driven`,tagline:`What weaker rounds look like`,points:[`Waits for the next question`,`Answers only what was asked`,`Discovers bottlenecks only when prompted`,`Runs out of time before the design is complete`]}]}),`
`,t.jsx(n.h2,{id:`communicating-trade-offs`,children:`Communicating trade-offs`}),`
`,t.jsxs(n.p,{children:[`Every design choice is a trade-off. Interviewers listen for `,t.jsx(n.strong,{children:`the alternative you rejected and why`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Use a simple template: `,t.jsx(n.strong,{children:`"I will use X instead of Y because of requirement Z. The cost is W, which is acceptable because ..."`})]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Phrase that shows judgement`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SQL vs NoSQL`}),t.jsx(n.td,{children:`"Orders need multi-row transactions, so PostgreSQL. If we outgrow one primary, we shard by customer_id."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Push vs pull feed`}),t.jsx(n.td,{children:`"Fan-out on write gives fast reads, but celebrities with 50M followers make writes explode, so I use a hybrid."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strong vs eventual`}),t.jsx(n.td,{children:`"A like count can lag by seconds. A bank balance cannot, so the ledger uses synchronous replication."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache strategy`}),t.jsx(n.td,{children:`"Cache-aside with a short TTL; I accept a few seconds of staleness for a 95% hit ratio."`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sync vs async`}),t.jsx(n.td,{children:`"Sending the email is async through a queue, so a slow provider never blocks checkout."`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Relevant concepts: `,t.jsx(n.a,{href:`#/foundations/cap-theorem`,children:`CAP theorem`}),`, `,t.jsx(n.a,{href:`#/foundations/consistency-models`,children:`Consistency models`}),`, `,t.jsx(n.a,{href:`#/foundations/latency-throughput-availability`,children:`Latency, throughput and availability`}),`, `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`.`]}),`
`,t.jsx(n.h2,{id:`whiteboarding-tips`,children:`Whiteboarding tips`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`+---------------------+-----------------------------------------------+
| REQUIREMENTS        |                                               |
| F: post, follow,    |        HIGH-LEVEL DIAGRAM                     |
|    feed             |   client -> CDN -> LB -> services -> stores   |
| NF: 100M DAU, p99   |                                               |
|    200ms, AP ok     |                                               |
+---------------------+                                               |
| ESTIMATES           |                                               |
| 20K read QPS        +-----------------------------------------------+
| 20 TB/day media     | DEEP DIVE AREA          | PARKING LOT          |
+---------------------+ fan-out options, table  | rate limits, search  |
| API / DATA MODEL    |                         | multi-region         |
+---------------------+-------------------------+----------------------+
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lay out the board`}),` in zones: requirements and numbers on the left, diagram in the middle, deep dives and parking lot on the right. You will refer back to all of them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Label every arrow`}),` with what flows (request, event, replication) and whether it is sync or async.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Name real technologies`}),` once the box is justified: "Kafka" or "a log-based queue such as Kafka" is better than "queue".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Number the flows`}),` (1, 2, 3) so you can walk through them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual rounds`}),`: practice beforehand with the tool you will be given (commonly Excalidraw, a shared doc, or a company-specific whiteboard). Drawing speed matters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not erase decisions`}),`; cross them out. A visible "considered and rejected" is a trade-off signal.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`a-full-worked-mini-example-design-pastebin`,children:`A full worked mini example: design Pastebin`}),`
`,t.jsx(n.p,{children:`A compressed version of how the framework plays out on a simple prompt.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Requirements (minutes 0-4).`}),` Users paste text and get a link; anyone with the link can read it. Optional expiry. Non-functional: 10M new pastes per day, reads 10x writes, p99 read under 100 ms, durability required, eventual consistency fine for view counts. Out of scope: editing, accounts, syntax highlighting.`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Estimates (minutes 4-8).`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write QPS`}),t.jsx(n.td,{children:`10M / 100K s`}),t.jsx(n.td,{children:`about 100 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read QPS`}),t.jsx(n.td,{children:`10 x writes`}),t.jsx(n.td,{children:`about 1,000 per second, peak 3,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average paste`}),t.jsx(n.td,{children:`given`}),t.jsx(n.td,{children:`10 KB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage per year`}),t.jsx(n.td,{children:`10M x 10 KB x 365`}),t.jsx(n.td,{children:`about 36 TB`})]})]})]}),`
`,t.jsx(n.p,{children:`Conclusion: modest QPS, but tens of terabytes, so paste bodies go to object storage while metadata goes to a key-value store.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`API (minutes 8-11).`}),` `,t.jsx(n.code,{children:`POST /v1/pastes`}),` with body and optional `,t.jsx(n.code,{children:`expires_in`}),`, returns `,t.jsx(n.code,{children:`id`}),`. `,t.jsx(n.code,{children:`GET /v1/pastes/{id}`}),` returns content.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Data model (minutes 11-14).`}),` `,t.jsx(n.code,{children:`paste(id PK, object_key, created_at, expires_at, size)`}),` in a KV store sharded by id. Bodies in object storage under `,t.jsx(n.code,{children:`pastes/{id}`}),`.`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`High-level design (minutes 14-22).`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  C([Client]) --> CDN["CDN"]
  CDN --> LB{{Load balancer}}
  LB --> API["Paste service"]
  API --> KGS["ID generator"]
  API --> KV[("Metadata KV")]
  API --> OBJ[("Object storage")]
  API --> RC[("Redis cache")]
  CLEAN["Expiry job"] -.-> KV
  CLEAN -.-> OBJ
`})}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Deep dives (minutes 22-38).`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ID generation`}),`: 7 base62 characters give about 3.5 trillion ids; use a counter-range allocator or random ids with conditional insert. Same reasoning as the `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`}),` and `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read path`}),`: pastes are immutable, so cache aggressively at the CDN with a TTL capped at the paste's expiry. A viral paste becomes a CDN hit, not a database hit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry`}),`: native TTL on the KV record, plus a lifecycle rule on object storage; readers check `,t.jsx(n.code,{children:`expires_at`}),` so a deleted-but-cached paste is never served past expiry.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Bottlenecks (minutes 38-43).`}),` Abuse (rate-limit creation per IP), large pastes (cap size, stream uploads), object storage latency (CDN plus Redis for small hot pastes), region outage (replicate metadata and objects cross-region).`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Wrap-up.`}),` "Immutable blobs in object storage, small metadata in a KV store, CDN for reads. The main trade-off is eventual consistency at the CDN after deletion, mitigated by short TTLs and purge on delete."`]}),`
`,t.jsx(n.h2,{id:`phase-state-machine-knowing-when-to-move-on`,children:`Phase state machine: knowing when to move on`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Clarify
  Clarify --> Estimate: scope agreed
  Estimate --> Interface: numbers give conclusions
  Interface --> Design: API and entities listed
  Design --> DeepDive: every requirement covered
  DeepDive --> DeepDive: next area
  DeepDive --> Clarify: new constraint from interviewer
  DeepDive --> Bottlenecks: about 5 minutes left
  Bottlenecks --> WrapUp
  WrapUp --> [*]
`})}),`
`,t.jsx(n.p,{children:`The rule: move to the next phase as soon as the current one has produced the output that the next phase needs. Perfect requirements are less valuable than a finished design.`}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Practice out loud with a timer.`}),` Knowledge without pacing fails in this format.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memorise a small set of numbers`}),`: memory vs disk vs network latency, QPS a single database or Redis node handles, seconds in a day. See `,t.jsx(n.a,{href:`#/foundations/estimation`,children:`Estimation`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learn the building blocks before the case studies`}),`: `,t.jsx(n.a,{href:`#/traffic-edge/load-balancers`,children:`load balancers`}),`, `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`caching`}),`, `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`replication`}),`, `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`sharding`}),`, `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),`, `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queues`}),`, `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Then practice 10-15 classic problems`}),` from the `,t.jsx(n.a,{href:`#/interview-prep/big-tech-question-bank`,children:`question bank`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep a personal trade-off sheet`}),`: for each building block, two reasons to use it and two reasons not to.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do mock interviews`}),` with peers and swap roles; being the interviewer teaches you what signals look like.`]}),`
`,t.jsxs(n.li,{children:[`Follow the `,t.jsx(n.a,{href:`#/path/interview-sprint`,children:`interview sprint path`}),` if you have two weeks.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-mistakes`,children:`Common mistakes`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jumping straight to the diagram`}),` without requirements, then designing the wrong system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spending 15 minutes on estimates`}),` or on precise arithmetic. Round everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Numbers with no conclusions.`}),` "100 TB" means nothing unless you say "so it must be sharded".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Buzzword architecture`}),`: Kafka, Kubernetes and microservices everywhere with no reason. See `,t.jsx(n.a,{href:`#/architecture-ops/microservices`,children:`Microservices`}),` for when they are not worth it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never finishing the high-level design`}),` because a deep dive started too early.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ignoring the interviewer's hints`}),` or arguing defensively when challenged.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One option only.`}),` If you never mention an alternative, there is no trade-off signal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting failure modes`}),`: no mention of replication, retries, timeouts or what happens when things break.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Over-engineering for scale that was not asked for`}),` (a global multi-region design for an internal tool).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Silence.`}),` The interviewer cannot score what they cannot hear.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Many large tech companies publish interview preparation guides that describe the system design round as open-ended and collaborative, and stress that there is no single correct answer.`}),`
`,t.jsxs(n.li,{children:[`Commonly reported interviewer rubrics across companies score similar dimensions: problem exploration, design, depth, trade-offs and communication. See `,t.jsx(n.a,{href:`#/interview-prep/leveling-expectations`,children:`Leveling expectations`}),`.`]}),`
`,t.jsx(n.li,{children:`Popular preparation resources, such as Alex Xu's System Design Interview books and the open-source System Design Primer on GitHub, teach essentially this same four-part structure: scope, high-level design, deep dive, wrap-up.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI components appear in ordinary rounds.`}),` Prompts like "add semantic search" or "add an AI assistant to this product" are increasingly reported, so expect to discuss `,t.jsx(n.a,{href:`#/ai-llm/embeddings`,children:`embeddings`}),`, `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`vector databases`}),`, `,t.jsx(n.a,{href:`#/ai-llm/rag`,children:`RAG`}),` and `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual-first rounds`}),` are the norm at many companies, which rewards fluency with online diagramming tools.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More emphasis on cost and operations`}),`: interviewers increasingly ask what a design costs to run and how you would deploy and observe it. See `,t.jsx(n.a,{href:`#/architecture-ops/finops-cost`,children:`FinOps`}),` and `,t.jsx(n.a,{href:`#/architecture-ops/observability-pipelines`,children:`Observability pipelines`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Practical and domain-specific variants`}),` (design the system you built, or a product-specific problem) are commonly reported alongside classic prompts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-other-rounds`,children:`Comparison with other rounds`}),`
`,t.jsx(i,{items:[{title:`System design (HLD)`,tagline:`Distributed architecture`,points:[`Boxes, arrows, data flow`,`Scale, availability, consistency`,`Trade-offs between components`,`No code, or very little`]},{title:`Low-level design (LLD)`,tagline:`Object model and code`,points:[`Classes, interfaces, patterns`,`Single process, concurrency`,`Extensibility and SOLID`,`Often working code`]},{title:`Coding round`,tagline:`Algorithms`,points:[`One correct, efficient solution`,`Complexity analysis`,`Edge cases and tests`,`Very little ambiguity`]}]}),`
`,t.jsxs(n.p,{children:[`For LLD practice see `,t.jsx(n.a,{href:`#/low-level-design/design-patterns`,children:`Design patterns`}),`, `,t.jsx(n.a,{href:`#/low-level-design/parking-lot`,children:`Parking lot`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-lru-cache`,children:`LRU cache`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`Rate limiter`}),` and the `,t.jsx(n.a,{href:`#/path/lld-track`,children:`LLD track`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`An architect meeting a client. A good architect does not start sketching a skyscraper when the client says "I need a building". They ask how many people, what budget, which city, how long it must last. They sketch the floor plan before choosing the door handles. Then they spend most of the meeting on the one hard part, such as the foundation on soft ground, and they finish by telling the client what could go wrong and what they would build in phase two.`})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How do you start a system design interview?`,children:t.jsx(n.p,{children:`Do not draw. Restate the prompt, then ask a handful of targeted questions: who the users are, the 3-4 core features, scale (daily active users, data size), latency targets, consistency needs and geography. Write functional requirements, non-functional requirements and an explicit out-of-scope list on the board, and confirm them with the interviewer. Then state your plan for the rest of the round. This takes about five minutes and prevents designing the wrong system.`})}),`
`,t.jsx(s,{q:`How much time should you spend on back-of-the-envelope estimation?`,children:t.jsx(n.p,{children:`Around five minutes in a 45-minute round, less if the interviewer signals they do not care. Compute only the numbers that drive decisions: peak read and write QPS, storage growth, bandwidth and sometimes memory for a cache. Round to powers of ten, use 100,000 seconds per day, and always say the conclusion: "this is 36 PB, so blobs go to object storage", "3,000 QPS fits one database with replicas".`})}),`
`,t.jsx(s,{q:`What do you do if the interviewer pushes back on a decision?`,children:t.jsx(n.p,{children:`Treat it as information, not an attack. First, ask what concern they have in mind, or restate it. Then either defend the choice with the requirement that drove it and the cost you accepted, or acknowledge the better option and adjust: "Good point, with that write rate a single primary will not hold, so I will shard by user_id." Changing your mind with a reason is a positive signal; digging in without one is a negative signal.`})}),`
`,t.jsx(s,{q:`How do you pick what to deep dive on?`,children:t.jsx(n.p,{children:`Choose the part where the naive design breaks under the stated requirements: the hot path at peak scale, the place where consistency matters (money, inventory), or the component unique to this problem (fan-out for feeds, matching for ride-hailing, geo index for proximity search). If unsure, offer two or three options and let the interviewer choose, which also reveals what they want to score.`})}),`
`,t.jsx(s,{q:`How do you show trade-offs effectively?`,children:t.jsx(n.p,{children:`For every important decision, name at least one alternative, the requirement that tips the balance, and the cost you accept. Use the pattern: "X instead of Y because of Z; the downside is W, which is acceptable because ...". A short trade-off table for the two or three biggest decisions is very effective on a whiteboard.`})}),`
`,t.jsx(s,{q:`What if you do not know a technology the interviewer mentions?`,children:t.jsx(n.p,{children:`Say so honestly, then reason from first principles: "I have not used Spanner directly, but if it gives externally consistent transactions across regions, the trade-off is write latency from cross-region commit." Interviewers care more about reasoning than product trivia. Bluffing about specifics is far riskier than admitting a gap.`})}),`
`,t.jsx(s,{q:`How do you handle running out of time?`,children:t.jsx(n.p,{children:`Prevent it with timeboxes: aim to have a complete end-to-end design by about minute 25. If you are late, compress: summarise the remaining components in a sentence each, then spend the remaining time on the one deep dive that matters most. In the last minute, always give a summary and name what you would do next; an unfinished design with a clear summary scores better than a detailed half-design.`})}),`
`,t.jsx(s,{q:`Should you name specific technologies like Kafka or Cassandra?`,children:t.jsxs(n.p,{children:[`Yes, once you have justified the need for that type of component. "We need a durable, replayable log with partitioned ordering, so Kafka" shows you understand both the requirement and the tool. Naming tools without the reason looks like buzzwords. Be ready to explain the internals that matter, such as partitions and consumer groups for `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),` or the partition key for Cassandra.`]})}),`
`,t.jsx(s,{q:`How is the system design round different for senior and staff candidates?`,children:t.jsxs(n.p,{children:[`The framework is the same, but expectations rise: seniors are expected to drive the conversation, go deep with real trade-offs and anticipate failure modes without prompting. Staff candidates are also expected to frame the problem, handle ambiguity on their own, discuss operational concerns (cost, migration, rollout, team boundaries) and evaluate long-term evolution. See `,t.jsx(n.a,{href:`#/interview-prep/leveling-expectations`,children:`Leveling expectations`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`Clarify, estimate, define the interface, model the data, draw an end-to-end design by minute 25, then go deep where the naive design breaks, and finish with bottlenecks and a summary. Drive the conversation, take hints, and attach a reason and a rejected alternative to every decision.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};