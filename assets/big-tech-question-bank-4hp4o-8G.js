import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Big Tech System Design Question Bank`,summary:`Commonly reported system design and LLD questions at Google, Meta, Amazon, Microsoft, Apple, Netflix, Uber, Airbnb, Stripe, LinkedIn, X, AI labs and Indian product companies, each linked to a full design walkthrough.`,level:`Core`,tags:[`interview`,`question bank`,`FAANG`,`system design`,`LLD`,`machine coding`,`preparation`],order:2};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Most big tech system design questions are variations of about `,t.jsx(n.strong,{children:`25 core problems`}),`: feeds, chat, storage, video, geo, payments, booking, search, counters, queues and, increasingly, `,t.jsx(n.strong,{children:`AI assistants`}),`. Companies tend to ask problems close to their own products. Learn the building blocks, then practise the core problems below; each one links to a full walkthrough on this site. Everything about what a company asks is `,t.jsx(n.strong,{children:`commonly reported by candidates`}),`, not official, and changes over time and between teams.`]})}),`
`,t.jsx(n.h2,{id:`how-to-use-this-page`,children:`How to use this page`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Learn the `,t.jsx(n.strong,{children:`framework`}),` first: `,t.jsx(n.a,{href:`#/interview-prep/system-design-framework`,children:`The System Design Interview Framework`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Make sure the `,t.jsx(n.strong,{children:`building blocks`}),` are solid: `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`caching`}),`, `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`sharding`}),`, `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`replication`}),`, `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queues`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/load-balancers`,children:`load balancers`}),`, `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),`, `,t.jsx(n.a,{href:`#/foundations/estimation`,children:`estimation`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Pick the `,t.jsx(n.strong,{children:`company section`}),` for your target loop and practise its questions out loud, timed.`]}),`
`,t.jsxs(n.li,{children:[`Cross-check with the `,t.jsx(n.strong,{children:`theme table`}),`: problems in the same theme share 80% of the design, so one good feed design covers Twitter, Instagram and LinkedIn variants.`]}),`
`,t.jsxs(n.li,{children:[`Read `,t.jsx(n.a,{href:`#/interview-prep/leveling-expectations`,children:`What each level is expected to show`}),` to calibrate depth.`]}),`
`]}),`
`,t.jsx(r,{type:`warning`,children:t.jsxs(n.p,{children:[`Interview formats differ by team, level, location and year. The emphasis notes below summarise what candidates `,t.jsx(n.strong,{children:`commonly report`}),` in public interview write-ups and forums. They are not official descriptions of any company's process. Always ask your recruiter what the loop contains.`]})}),`
`,t.jsx(i,{items:[{value:`~25`,label:`core problems cover most reported questions`},{value:`6`,label:`themes: feeds, messaging, storage, geo, payments, AI`},{value:`1-2`,label:`system design rounds in a typical senior loop`},{value:`45-60 min`,label:`typical round length`},{value:`10-15`,label:`problems worth practising end to end`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Most questions reduce to a few themes, and each theme to a few building blocks
flowchart LR
  subgraph Themes
    F["Feeds and social"]
    M["Messaging and real time"]
    S["Storage and files"]
    G["Geo and maps"]
    P["Payments and booking"]
    A["AI and LLM"]
  end
  subgraph Blocks["Building blocks"]
    C["Cache"]
    Q["Queue or log"]
    SH["Sharded store"]
    WS["WebSockets"]
    GI["Geo index"]
    TX["Transactions and idempotency"]
    V["Vector search"]
  end
  F --> C
  F --> Q
  F --> SH
  M --> WS
  M --> Q
  S --> SH
  G --> GI
  G --> C
  P --> TX
  P --> Q
  A --> V
  A --> C
`})}),`
`,t.jsx(n.h2,{id:`google`,children:`Google`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: distributed systems fundamentals at very large scale, clear reasoning about consistency and replication, data-intensive problems (indexing, crawling, storage), and estimation. Rounds are often described as open-ended, with interviewers probing one area deeply.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design YouTube or a video platform: `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Video streaming`})]}),`
`,t.jsxs(n.li,{children:[`Design Google Docs collaborative editing: `,t.jsx(n.a,{href:`#/hld-case-studies/google-docs`,children:`Google Docs`})]}),`
`,t.jsxs(n.li,{children:[`Design Google Maps or ETA routing: `,t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Google Maps`})]}),`
`,t.jsxs(n.li,{children:[`Design a web crawler: `,t.jsx(n.a,{href:`#/hld-case-studies/web-crawler`,children:`Web crawler`})]}),`
`,t.jsxs(n.li,{children:[`Design search autocomplete: `,t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`})]}),`
`,t.jsxs(n.li,{children:[`Design Google Drive: `,t.jsx(n.a,{href:`#/hld-case-studies/dropbox`,children:`Dropbox`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed key-value store: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-kv-store`,children:`Distributed KV store`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed file system: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-file-system`,children:`Distributed file system`})]}),`
`,t.jsxs(n.li,{children:[`Design an ad click aggregator: `,t.jsx(n.a,{href:`#/hld-case-studies/ad-click-aggregator`,children:`Ad click aggregator`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: quantitative estimates, partitioning and replication choices (`,t.jsx(n.a,{href:`#/foundations/consistency-models`,children:`Consistency models`}),`, `,t.jsx(n.a,{href:`#/foundations/consensus-raft`,children:`Consensus and Raft`}),`), and how the system behaves under failure.`]}),`
`,t.jsx(n.h2,{id:`meta`,children:`Meta`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: social products at billions of users, read-heavy fan-out, real-time features and pragmatic product trade-offs. Candidates commonly report two flavours of design round: classic `,t.jsx(n.strong,{children:`system design`}),` (infrastructure-oriented) and `,t.jsx(n.strong,{children:`product design or product architecture`}),` (API, data model and client-facing behaviour of a product feature).`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design the Facebook news feed: `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`})]}),`
`,t.jsxs(n.li,{children:[`Design Instagram: `,t.jsx(n.a,{href:`#/hld-case-studies/instagram`,children:`Instagram`})]}),`
`,t.jsxs(n.li,{children:[`Design Messenger or WhatsApp: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`})]}),`
`,t.jsxs(n.li,{children:[`Design live comments on a video: `,t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live comments`})]}),`
`,t.jsxs(n.li,{children:[`Design trending hashtags or top-K: `,t.jsx(n.a,{href:`#/hld-case-studies/top-k-heavy-hitters`,children:`Top-K heavy hitters`})]}),`
`,t.jsxs(n.li,{children:[`Design Facebook search typeahead: `,t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification system: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design nearby friends or places: `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})]}),`
`,t.jsxs(n.li,{children:[`Design an ad click aggregator: `,t.jsx(n.a,{href:`#/hld-case-studies/ad-click-aggregator`,children:`Ad click aggregator`})]}),`
`,t.jsxs(n.li,{children:[`Design an events or ticketing feature: `,t.jsx(n.a,{href:`#/hld-case-studies/ticketmaster`,children:`Ticketmaster`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: fan-out strategies and the celebrity problem, caching hot content, `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`hot keys`}),`, realistic API and pagination design for product rounds, and `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` for real time.`]}),`
`,t.jsx(n.h2,{id:`amazon`,children:`Amazon`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: every round is commonly reported to include `,t.jsx(n.strong,{children:`Leadership Principles`}),` behavioural questions alongside the technical portion. Design questions often centre on e-commerce, high availability, operational excellence and service-oriented design.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design the Amazon checkout and order pipeline: `,t.jsx(n.a,{href:`#/hld-case-studies/ecommerce-checkout`,children:`E-commerce checkout`})]}),`
`,t.jsxs(n.li,{children:[`Design a flash sale or limited inventory system: `,t.jsx(n.a,{href:`#/hld-case-studies/ticketmaster`,children:`Ticketmaster`})]}),`
`,t.jsxs(n.li,{children:[`Design a payment system: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed message queue like SQS: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-message-queue`,children:`Distributed message queue`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification service: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed cache: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-cache`,children:`Distributed cache`})]}),`
`,t.jsxs(n.li,{children:[`Design a rate limiter: `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})]}),`
`,t.jsxs(n.li,{children:[`Design a product recommendation system: `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`})]}),`
`,t.jsxs(n.li,{children:[`Design a hotel or reservation system: `,t.jsx(n.a,{href:`#/hld-case-studies/hotel-booking`,children:`Hotel booking`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: availability and graceful degradation (`,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`Resilience patterns`}),`), `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`idempotency`}),` for orders, `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`distributed transactions`}),` and sagas, operational metrics and ownership. Tie design choices to customer impact.`]}),`
`,t.jsx(n.h2,{id:`microsoft`,children:`Microsoft`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: varies widely by organisation (Azure, Office, Teams, Xbox). Loops are commonly reported to mix coding with design, and design rounds often use products in the Microsoft portfolio as the prompt.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design Teams chat: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`})]}),`
`,t.jsxs(n.li,{children:[`Design Teams video calls: `,t.jsx(n.a,{href:`#/hld-case-studies/video-conferencing`,children:`Video conferencing`})]}),`
`,t.jsxs(n.li,{children:[`Design OneDrive file sync: `,t.jsx(n.a,{href:`#/hld-case-studies/dropbox`,children:`Dropbox`})]}),`
`,t.jsxs(n.li,{children:[`Design Office co-authoring: `,t.jsx(n.a,{href:`#/hld-case-studies/google-docs`,children:`Google Docs`})]}),`
`,t.jsxs(n.li,{children:[`Design a cloud job scheduler: `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job scheduler`})]}),`
`,t.jsxs(n.li,{children:[`Design a metrics and monitoring system: `,t.jsx(n.a,{href:`#/hld-case-studies/metrics-monitoring`,children:`Metrics monitoring`})]}),`
`,t.jsxs(n.li,{children:[`Design a URL shortener: `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed cache: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-cache`,children:`Distributed cache`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: multi-tenancy, enterprise concerns (`,t.jsx(n.a,{href:`#/security/authn-authz`,children:`AuthN and AuthZ`}),`, compliance), sync and conflict resolution (`,t.jsx(n.a,{href:`#/foundations/crdts-local-first`,children:`CRDTs`}),`), and reliability.`]}),`
`,t.jsx(n.h2,{id:`apple`,children:`Apple`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: interviews are commonly described as highly team-specific, with less standardisation than other big tech loops. Privacy, on-device versus server-side trade-offs and client-server sync come up often.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design iCloud photo or file sync: `,t.jsx(n.a,{href:`#/hld-case-studies/dropbox`,children:`Dropbox`})]}),`
`,t.jsxs(n.li,{children:[`Design iMessage with end-to-end encryption: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`}),`, `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption`})]}),`
`,t.jsxs(n.li,{children:[`Design a push notification service: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design Apple Maps: `,t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Google Maps`})]}),`
`,t.jsxs(n.li,{children:[`Design a payments wallet flow: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design an app store or software update delivery: `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`, `,t.jsx(n.a,{href:`#/delivery/mobile-client-releases`,children:`Mobile client releases`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed file system: `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-file-system`,children:`Distributed file system`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: privacy by design (`,t.jsx(n.a,{href:`#/security/privacy-compliance`,children:`Privacy and compliance`}),`), offline-first sync, battery and bandwidth on the client, and key management.`]}),`
`,t.jsx(n.h2,{id:`netflix`,children:`Netflix`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: senior-heavy hiring, culture fit, and deep discussions on resilience, streaming delivery and experimentation. Netflix is well known for chaos engineering and for its own CDN, Open Connect.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design Netflix video streaming: `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Video streaming`})]}),`
`,t.jsxs(n.li,{children:[`Design a CDN: `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`})]}),`
`,t.jsxs(n.li,{children:[`Design a recommendation system: `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`})]}),`
`,t.jsxs(n.li,{children:[`Design an A/B testing platform: `,t.jsx(n.a,{href:`#/architecture-ops/feature-flags`,children:`Feature flags`})]}),`
`,t.jsxs(n.li,{children:[`Design a metrics and alerting system: `,t.jsx(n.a,{href:`#/hld-case-studies/metrics-monitoring`,children:`Metrics monitoring`})]}),`
`,t.jsxs(n.li,{children:[`Design a live event stream with comments: `,t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live comments`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed job scheduler: `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job scheduler`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: `,t.jsx(n.a,{href:`#/foundations/fault-tolerance`,children:`fault tolerance`}),`, regional failover (`,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-region`}),`), `,t.jsx(n.a,{href:`#/delivery/progressive-delivery`,children:`progressive delivery`}),`, and data pipelines for personalisation.`]}),`
`,t.jsx(n.h2,{id:`uber`,children:`Uber`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: real-time geo systems, high write rates from location updates, marketplace matching and reliability of trip and payment state.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design Uber or Lyft: `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`})]}),`
`,t.jsxs(n.li,{children:[`Design nearby drivers search: `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})]}),`
`,t.jsxs(n.li,{children:[`Design ETA and routing: `,t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Google Maps`})]}),`
`,t.jsxs(n.li,{children:[`Design Uber Eats or food delivery: `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})]}),`
`,t.jsxs(n.li,{children:[`Design surge pricing: `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs stream`})]}),`
`,t.jsxs(n.li,{children:[`Design trip payments: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification system: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design a unique ID generator: `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: geo indexing (geohash, quadtree, H3), location update ingestion, state machines for trips, and consistency on dispatch so one driver is never assigned twice.`]}),`
`,t.jsx(n.h2,{id:`airbnb`,children:`Airbnb`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: marketplace search and booking correctness, payments across currencies, and product-minded design. Airbnb engineering has published widely on idempotency for payments.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design Airbnb booking: `,t.jsx(n.a,{href:`#/hld-case-studies/hotel-booking`,children:`Hotel booking`})]}),`
`,t.jsxs(n.li,{children:[`Design listing search with filters and maps: `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})]}),`
`,t.jsxs(n.li,{children:[`Design a payments platform: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design host-guest messaging: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`})]}),`
`,t.jsxs(n.li,{children:[`Design a reviews system: `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`})]}),`
`,t.jsxs(n.li,{children:[`Design an availability calendar: `,t.jsx(n.a,{href:`#/hld-case-studies/hotel-booking`,children:`Hotel booking`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification system: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: preventing double booking (locks, conditional writes), `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`idempotency`}),`, search indexing with `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`change data capture`}),`.`]}),`
`,t.jsx(n.h2,{id:`stripe`,children:`Stripe`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: correctness and API design over raw scale. Candidates commonly report practical rounds, such as integrating with an API, debugging an existing codebase or building a small working system, in addition to classic design. Stripe is well known for idempotency keys and dated API versions.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design a payment processing system: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design idempotent APIs: `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`})]}),`
`,t.jsxs(n.li,{children:[`Design a webhook delivery system: `,t.jsx(n.a,{href:`#/traffic-edge/webhooks-at-scale`,children:`Webhooks at scale`}),`, `,t.jsx(n.a,{href:`#/communication/webhooks`,children:`Webhooks`})]}),`
`,t.jsxs(n.li,{children:[`Design a rate limiter for an API: `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})]}),`
`,t.jsxs(n.li,{children:[`Design a double-entry ledger: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design API versioning: `,t.jsx(n.a,{href:`#/communication/api-versioning`,children:`API versioning`})]}),`
`,t.jsxs(n.li,{children:[`Design a job scheduler for payouts: `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job scheduler`})]}),`
`,t.jsxs(n.li,{children:[`Design fraud detection: `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: exactly-once effects through idempotency, reconciliation, auditability, retries with backoff, and clear, versioned API contracts.`]}),`
`,t.jsx(n.h2,{id:`linkedin`,children:`LinkedIn`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: social graph, feed, search and data infrastructure. LinkedIn is where Apache Kafka was originally created.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design the LinkedIn feed: `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`})]}),`
`,t.jsxs(n.li,{children:[`Design degrees of connection: `,t.jsx(n.a,{href:`#/data-storage/graph-databases`,children:`Graph databases`})]}),`
`,t.jsxs(n.li,{children:[`Design who viewed your profile: `,t.jsx(n.a,{href:`#/hld-case-studies/ad-click-aggregator`,children:`Ad click aggregator`})]}),`
`,t.jsxs(n.li,{children:[`Design people or job search typeahead: `,t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`})]}),`
`,t.jsxs(n.li,{children:[`Design LinkedIn messaging: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`})]}),`
`,t.jsxs(n.li,{children:[`Design a distributed log like Kafka: `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka deep dive`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-message-queue`,children:`Distributed message queue`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification system: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design job recommendations: `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: graph partitioning, stream processing, and ranking pipelines.`]}),`
`,t.jsx(n.h2,{id:`x--twitter`,children:`X / Twitter`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: timelines at high fan-out, trending detection, search over a firehose and ID generation. Twitter published the Snowflake ID scheme.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design the Twitter home timeline: `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`})]}),`
`,t.jsxs(n.li,{children:[`Design trending topics: `,t.jsx(n.a,{href:`#/hld-case-studies/top-k-heavy-hitters`,children:`Top-K heavy hitters`})]}),`
`,t.jsxs(n.li,{children:[`Design tweet search: `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`})]}),`
`,t.jsxs(n.li,{children:[`Design a unique ID generator like Snowflake: `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`})]}),`
`,t.jsxs(n.li,{children:[`Design a URL shortener like t.co: `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`})]}),`
`,t.jsxs(n.li,{children:[`Design live reactions on a broadcast: `,t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live comments`})]}),`
`,t.jsxs(n.li,{children:[`Design a notification system: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: hybrid push and pull fan-out, `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),` pipelines, and caching timelines.`]}),`
`,t.jsx(n.h2,{id:`openai-anthropic-and-other-ai-first-companies`,children:`OpenAI, Anthropic and other AI-first companies`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Commonly reported emphasis`}),`: practical engineering, systems that serve large models reliably, and product systems built on LLMs. Candidates commonly report practical coding and debugging rounds and design prompts about inference, evaluation and safety. Details vary a lot and change quickly.`]}),`
`,t.jsx(n.p,{children:`Frequently reported questions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design ChatGPT or a chat assistant: `,t.jsx(n.a,{href:`#/agentic-ai/design-chatgpt`,children:`Design ChatGPT`})]}),`
`,t.jsxs(n.li,{children:[`Design an LLM inference serving platform: `,t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM inference serving`})]}),`
`,t.jsxs(n.li,{children:[`Design a RAG assistant over company documents: `,t.jsx(n.a,{href:`#/agentic-ai/design-rag-assistant`,children:`Design a RAG assistant`})]}),`
`,t.jsxs(n.li,{children:[`Design a coding agent: `,t.jsx(n.a,{href:`#/agentic-ai/design-coding-agent`,children:`Design a coding agent`})]}),`
`,t.jsxs(n.li,{children:[`Design an LLM evaluation platform: `,t.jsx(n.a,{href:`#/ai-llm/llm-evals`,children:`LLM evals`}),`, `,t.jsx(n.a,{href:`#/agentic-ai/agent-evals`,children:`Agent evals`})]}),`
`,t.jsxs(n.li,{children:[`Design an API gateway with token-based rate limits: `,t.jsx(n.a,{href:`#/agentic-ai/llm-gateway`,children:`LLM gateway`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})]}),`
`,t.jsxs(n.li,{children:[`Design content safety filtering: `,t.jsx(n.a,{href:`#/ai-llm/llm-guardrails`,children:`LLM guardrails`})]}),`
`,t.jsxs(n.li,{children:[`Design a GPU job scheduler for training: `,t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job scheduler`})]}),`
`,t.jsxs(n.li,{children:[`Design a customer support agent: `,t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a support agent`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: GPU utilisation and batching, streaming responses, KV cache memory, cost per token (`,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`), evals and safety. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`}),`.`]}),`
`,t.jsx(n.h2,{id:`indian-product-companies`,children:`Indian product companies`}),`
`,t.jsxs(n.p,{children:[`Indian product companies are commonly reported to include a `,t.jsx(n.strong,{children:`machine coding round`}),` (build a working LLD solution in 60-120 minutes) in addition to HLD, and questions often reflect their own business.`]}),`
`,t.jsx(n.h3,{id:`flipkart`,children:`Flipkart`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design a flash sale for a big sale event: `,t.jsx(n.a,{href:`#/hld-case-studies/ticketmaster`,children:`Ticketmaster`}),`, `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})]}),`
`,t.jsxs(n.li,{children:[`Design checkout and inventory reservation: `,t.jsx(n.a,{href:`#/hld-case-studies/ecommerce-checkout`,children:`E-commerce checkout`})]}),`
`,t.jsxs(n.li,{children:[`Design product search and autocomplete: `,t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`}),`, `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`})]}),`
`,t.jsxs(n.li,{children:[`Design order notifications: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})]}),`
`,t.jsxs(n.li,{children:[`Design a recommendation system: `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`})]}),`
`,t.jsxs(n.li,{children:[`Machine coding: `,t.jsx(n.a,{href:`#/low-level-design/lld-splitwise`,children:`Splitwise`}),`, `,t.jsx(n.a,{href:`#/low-level-design/parking-lot`,children:`Parking lot`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-snake-ladder`,children:`Snake and ladder`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: overselling prevention under burst load, queue-based admission and caching.`]}),`
`,t.jsx(n.h3,{id:`swiggy-and-zomato`,children:`Swiggy and Zomato`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design food delivery end to end: `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`})]}),`
`,t.jsxs(n.li,{children:[`Design restaurant discovery nearby: `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})]}),`
`,t.jsxs(n.li,{children:[`Design live order tracking: `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`})]}),`
`,t.jsxs(n.li,{children:[`Design delivery ETA prediction: `,t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Google Maps`})]}),`
`,t.jsxs(n.li,{children:[`Design delivery partner assignment: `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`})]}),`
`,t.jsxs(n.li,{children:[`Design order and payment flows: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Machine coding: `,t.jsx(n.a,{href:`#/low-level-design/lld-bookmyshow`,children:`BookMyShow`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`Rate limiter`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: order state machines, peak-hour scaling, geo sharding by city.`]}),`
`,t.jsx(n.h3,{id:`razorpay`,children:`Razorpay`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Design a payment gateway: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})]}),`
`,t.jsxs(n.li,{children:[`Design merchant webhooks: `,t.jsx(n.a,{href:`#/traffic-edge/webhooks-at-scale`,children:`Webhooks at scale`})]}),`
`,t.jsxs(n.li,{children:[`Design idempotent payment APIs: `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`})]}),`
`,t.jsxs(n.li,{children:[`Design reconciliation and settlement: `,t.jsx(n.a,{href:`#/communication/batch-vs-stream`,children:`Batch vs stream`})]}),`
`,t.jsxs(n.li,{children:[`Design a rate limiter: `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})]}),`
`,t.jsxs(n.li,{children:[`Design a ledger: `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed transactions`})]}),`
`,t.jsxs(n.li,{children:[`Machine coding: `,t.jsx(n.a,{href:`#/low-level-design/lld-logging-framework`,children:`Logging framework`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-lru-cache`,children:`LRU cache`})]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`What to emphasise`}),`: handling bank and UPI timeouts with unknown outcomes, retries, reconciliation and audit trails.`]}),`
`,t.jsx(n.h2,{id:`how-a-common-question-escalates`,children:`How a common question escalates`}),`
`,t.jsx(n.p,{children:`Most interviewers start simple and add constraints. The same prompt tests different levels depending on how far the follow-ups go.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant I as Interviewer
  participant C as Candidate
  I->>C: Design a Twitter timeline
  C-->>I: Requirements, estimates, basic pull design
  I->>C: Reads are too slow at 300K QPS
  C-->>I: Precomputed timelines with fan-out on write
  I->>C: A user with 100M followers tweets
  C-->>I: Hybrid fan-out, pull celebrities at read time
  I->>C: A cache cluster fails
  C-->>I: Rebuild from storage, degrade to pull
  I->>C: Add ranking
  C-->>I: Candidate generation plus ranking service
`})}),`
`,t.jsx(n.h2,{id:`walkthrough-the-most-asked-question-read-path`,children:`Walkthrough: the most asked question, read path`}),`
`,t.jsx(n.p,{children:`The home timeline is reported at Meta, X, LinkedIn and Instagram in some form. Step through the hybrid fan-out read path.`}),`
`,t.jsx(c,{title:`Home timeline read with hybrid fan-out`,height:380,nodes:[{id:`app`,label:`Mobile app`,sub:`opens home`,x:8,y:50,kind:`client`},{id:`gw`,label:`API gateway`,sub:`auth, rate limit`,x:28,y:50,kind:`edge`},{id:`tl`,label:`Timeline service`,sub:`merges sources`,x:50,y:50,kind:`service`},{id:`cache`,label:`Timeline cache`,sub:`Redis lists`,x:75,y:15,kind:`cache`},{id:`celeb`,label:`Celebrity posts`,sub:`pulled at read`,x:75,y:50,kind:`db`},{id:`rank`,label:`Ranking service`,sub:`scores items`,x:75,y:85,kind:`worker`},{id:`posts`,label:`Post store`,sub:`hydrate bodies`,x:93,y:50,kind:`db`}],steps:[{from:`app`,to:`gw`,label:`GET /feed`,detail:`The client asks for the first page with a cursor. The gateway authenticates the user and applies a per-user rate limit.`},{from:`gw`,to:`tl`,label:`feed for user 42`,detail:`The timeline service is stateless and horizontally scaled.`},{from:`tl`,to:`cache`,label:`LRANGE timeline:42`,tone:`ok`,detail:`Post ids pushed by fan-out on write for normal accounts the user follows. This is a single fast read.`},{from:`tl`,to:`celeb`,label:`recent posts of followed celebrities`,tone:`warn`,detail:`Accounts with huge follower counts are not fanned out, because one post would mean millions of writes. Their recent posts are pulled and merged at read time.`},{from:`tl`,to:`rank`,label:`score candidates`,detail:`The merged candidate list is scored by a ranking model using engagement features. Chronological feeds skip this step.`},{from:`tl`,to:`posts`,label:`multi-get bodies`,detail:`Ids are hydrated into full posts from a cache in front of the post store, with author and media URLs.`},{from:`tl`,to:`app`,label:`20 items and next cursor`,tone:`ok`,detail:`The page returns with a cursor. Media loads separately from the CDN.`}]}),`
`,t.jsx(n.h2,{id:`questions-grouped-by-theme`,children:`Questions grouped by theme`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Theme`}),t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`Walkthrough`}),t.jsx(n.th,{children:`Core idea`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feeds`}),t.jsx(n.td,{children:`Twitter, Facebook, LinkedIn feed`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`})}),t.jsx(n.td,{children:`Fan-out on write vs read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feeds`}),t.jsx(n.td,{children:`Instagram`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/instagram`,children:`Instagram`})}),t.jsx(n.td,{children:`Media pipeline plus feed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feeds`}),t.jsx(n.td,{children:`Trending topics`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/top-k-heavy-hitters`,children:`Top-K heavy hitters`})}),t.jsx(n.td,{children:`Count-min sketch, windows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feeds`}),t.jsx(n.td,{children:`Leaderboard`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/leaderboard`,children:`Leaderboard`})}),t.jsx(n.td,{children:`Sorted sets, sharded ranks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feeds`}),t.jsx(n.td,{children:`Ad click counting`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/ad-click-aggregator`,children:`Ad click aggregator`})}),t.jsx(n.td,{children:`Stream aggregation, exactly-once`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`WhatsApp, Messenger`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`})}),t.jsx(n.td,{children:`Connections, delivery receipts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`Live comments`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live comments`})}),t.jsx(n.td,{children:`Pub/sub fan-out to viewers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`Notifications`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`})}),t.jsx(n.td,{children:`Queues, providers, preferences`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`Zoom, Teams calls`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/video-conferencing`,children:`Video conferencing`})}),t.jsx(n.td,{children:`SFU, WebRTC`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Messaging`}),t.jsx(n.td,{children:`Message queue`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/distributed-message-queue`,children:`Distributed message queue`})}),t.jsx(n.td,{children:`Partitioned log, offsets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Dropbox, Drive`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/dropbox`,children:`Dropbox`})}),t.jsx(n.td,{children:`Chunking, dedupe, sync`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Key-value store`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/distributed-kv-store`,children:`Distributed KV store`})}),t.jsx(n.td,{children:`Consistent hashing, quorums`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Distributed cache`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/distributed-cache`,children:`Distributed cache`})}),t.jsx(n.td,{children:`Eviction, sharding, hot keys`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`GFS, HDFS`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/distributed-file-system`,children:`Distributed file system`})}),t.jsx(n.td,{children:`Metadata master, chunk servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`URL shortener, Pastebin`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`})}),t.jsx(n.td,{children:`ID generation, caching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`YouTube, Netflix`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Video streaming`})}),t.jsx(n.td,{children:`Transcoding, CDN, ABR`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Google Docs`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/google-docs`,children:`Google Docs`})}),t.jsx(n.td,{children:`OT or CRDT`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Web crawler`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/web-crawler`,children:`Web crawler`})}),t.jsx(n.td,{children:`Frontier, politeness, dedupe`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage`}),t.jsx(n.td,{children:`Autocomplete`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/search-autocomplete`,children:`Search autocomplete`})}),t.jsx(n.td,{children:`Trie, top-K per prefix`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geo`}),t.jsx(n.td,{children:`Uber, Lyft`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`})}),t.jsx(n.td,{children:`Location ingest, matching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geo`}),t.jsx(n.td,{children:`Yelp, nearby`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`})}),t.jsx(n.td,{children:`Geohash, quadtree`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geo`}),t.jsx(n.td,{children:`Google Maps`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Google Maps`})}),t.jsx(n.td,{children:`Graph routing, tiles`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Payment system`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`})}),t.jsx(n.td,{children:`Idempotency, ledger`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Checkout`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/ecommerce-checkout`,children:`E-commerce checkout`})}),t.jsx(n.td,{children:`Saga, inventory reservation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Ticketmaster, flash sale`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/ticketmaster`,children:`Ticketmaster`})}),t.jsx(n.td,{children:`Holds, queues, contention`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Hotel booking`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/hotel-booking`,children:`Hotel booking`})}),t.jsx(n.td,{children:`Double-booking prevention`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`Stock exchange`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/stock-exchange`,children:`Stock exchange`})}),t.jsx(n.td,{children:`Matching engine, sequencing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Rate limiter`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`})}),t.jsx(n.td,{children:`Token bucket, distributed counters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Job scheduler`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/job-scheduler`,children:`Job scheduler`})}),t.jsx(n.td,{children:`Leases, retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Unique IDs`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`})}),t.jsx(n.td,{children:`Snowflake`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Monitoring`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/metrics-monitoring`,children:`Metrics monitoring`})}),t.jsx(n.td,{children:`Time-series storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infra`}),t.jsx(n.td,{children:`Online judge`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/hld-case-studies/online-judge`,children:`Online judge`})}),t.jsx(n.td,{children:`Sandboxed execution`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI`}),t.jsx(n.td,{children:`ChatGPT`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/agentic-ai/design-chatgpt`,children:`Design ChatGPT`})}),t.jsx(n.td,{children:`Streaming, inference, memory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI`}),t.jsx(n.td,{children:`RAG assistant`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/agentic-ai/design-rag-assistant`,children:`Design a RAG assistant`})}),t.jsx(n.td,{children:`Retrieval, grounding, evals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI`}),t.jsx(n.td,{children:`Coding agent`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/agentic-ai/design-coding-agent`,children:`Design a coding agent`})}),t.jsx(n.td,{children:`Tool loop, sandboxes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI`}),t.jsx(n.td,{children:`Support agent`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/agentic-ai/design-support-agent`,children:`Design a support agent`})}),t.jsx(n.td,{children:`Tools, handoff, guardrails`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`AI`}),t.jsx(n.td,{children:`Model serving`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/ai-llm/llm-inference-serving`,children:`LLM inference serving`})}),t.jsx(n.td,{children:`Batching, KV cache`})]})]})]}),`
`,t.jsx(n.h2,{id:`low-level-design-questions`,children:`Low-level design questions`}),`
`,t.jsx(n.p,{children:`LLD rounds (also called object-oriented design or machine coding) ask you to model classes and often write working code. They are commonly reported at Amazon, Microsoft, Uber and very commonly at Indian product companies.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Question`}),t.jsx(n.th,{children:`Walkthrough`}),t.jsx(n.th,{children:`What it tests`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parking lot`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/parking-lot`,children:`Parking lot`})}),t.jsx(n.td,{children:`Entities, strategy pattern for spot allocation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LRU cache`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-lru-cache`,children:`LRU cache`})}),t.jsx(n.td,{children:`Hash map plus doubly linked list, O(1) operations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate limiter`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`Rate limiter`})}),t.jsx(n.td,{children:`Algorithms, thread safety`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Elevator`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-elevator`,children:`Elevator`})}),t.jsx(n.td,{children:`State machines, scheduling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BookMyShow`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-bookmyshow`,children:`BookMyShow`})}),t.jsx(n.td,{children:`Seat locking, concurrency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Splitwise`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-splitwise`,children:`Splitwise`})}),t.jsx(n.td,{children:`Balance simplification, modelling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snake and ladder`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-snake-ladder`,children:`Snake and ladder`})}),t.jsx(n.td,{children:`Clean game modelling, extensibility`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logging framework`}),t.jsx(n.td,{children:t.jsx(n.a,{href:`#/low-level-design/lld-logging-framework`,children:`Logging framework`})}),t.jsx(n.td,{children:`Chain of responsibility, sinks`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Foundations for LLD: `,t.jsx(n.a,{href:`#/low-level-design/solid-principles`,children:`SOLID principles`}),`, `,t.jsx(n.a,{href:`#/low-level-design/design-patterns`,children:`Design patterns`}),`, `,t.jsx(n.a,{href:`#/low-level-design/concurrency-basics`,children:`Concurrency basics`}),`. Follow the `,t.jsx(n.a,{href:`#/path/lld-track`,children:`LLD track`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// A pattern most LLD answers need: an interface for the variable policy
public interface SpotAllocationStrategy {
    Optional<ParkingSpot> allocate(Vehicle vehicle, List<ParkingFloor> floors);
}

public final class NearestFirstStrategy implements SpotAllocationStrategy {
    @Override
    public Optional<ParkingSpot> allocate(Vehicle vehicle, List<ParkingFloor> floors) {
        return floors.stream()
            .flatMap(f -> f.freeSpots(vehicle.size()).stream())
            .findFirst();
    }
}
`})}),`
`,t.jsx(n.h2,{id:`a-preparation-loop`,children:`A preparation loop`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Blocks: learn building blocks
  Blocks --> Problem: pick a question
  Problem --> Timed: solve out loud in 45 min
  Timed --> Compare: compare with walkthrough
  Compare --> Gaps: list missing ideas
  Gaps --> Blocks: weak concept
  Gaps --> Problem: next question
  Gaps --> Mock: 10 or more problems done
  Mock --> [*]
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-a-question-bank`,children:`Advantages and disadvantages of a question bank`}),`
`,t.jsx(o,{pros:[`Shows which problems recur, so practice time goes where it pays`,`Themes reveal shared patterns, so one design transfers to many prompts`,`Company context hints at the deep dive an interviewer is likely to push`,`Links each question to a full walkthrough for self-review`],cons:[`Memorised answers fail when the interviewer changes one constraint`,`Reported questions are anecdotal and go out of date`,`Teams within one company differ more than companies differ`,`Can encourage breadth at the expense of real depth`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Twitter publicly described the `,t.jsx(n.strong,{children:`Snowflake`}),` ID scheme, which is why unique ID generation is a common follow-up in timeline questions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` was created at LinkedIn and later open-sourced through Apache, which is why log-based messaging is a common LinkedIn-style topic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Open Connect`}),` is Netflix's own CDN, placing caches inside ISP networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` documents idempotency keys and dated API versions publicly, and both concepts appear in payments interviews widely.`]}),`
`,t.jsxs(n.li,{children:[`Flipkart's `,t.jsx(n.strong,{children:`Big Billion Days`}),` sale is a well-known Indian example of extreme burst traffic for e-commerce.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI prompts are spreading`}),` beyond AI companies: "add a RAG-based help assistant" or "design a recommendation system with embeddings" now appear in general loops. See `,t.jsx(n.a,{href:`#/interview-prep/ai-system-design-interviews`,children:`AI system design interviews`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Practical rounds`}),` (debugging, extending an existing codebase, integrating with an API) are commonly reported to be growing alongside whiteboard design.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost-awareness`}),`: interviewers increasingly ask what a design costs, especially for GPU-heavy systems. See `,t.jsx(n.a,{href:`#/ai-llm/llm-cost-latency`,children:`LLM cost and latency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic systems`}),`: prompts about agents with tools, memory and safety controls are a newer category. See `,t.jsx(n.a,{href:`#/agentic-ai/ai-agents`,children:`AI agents`}),` and `,t.jsx(n.a,{href:`#/agentic-ai/agent-security`,children:`Agent security`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`A question bank is like a cookbook of classic dishes. A chef who has mastered ten base sauces can improvise hundreds of dishes. Memorising recipes word for word fails the moment the customer asks for no butter. Learn why each step exists, and you can cook whatever the interviewer orders.`})}),`
`,t.jsx(n.h2,{id:`the-10-most-asked-questions-with-answer-outlines`,children:`The 10 most asked questions, with answer outlines`}),`
`,t.jsx(s,{q:`Design a URL shortener`,children:t.jsxs(n.p,{children:[`Requirements: create short link, redirect, optional expiry and analytics; reads about 100x writes. Estimates: about 1K writes and 100K reads per second, 7 base62 characters. Key choices: counter-range or key-generation service for IDs, KV store sharded by code, Redis and CDN for redirects, 302 so clicks are counted, async click events through Kafka. Deep dives: ID uniqueness, hot links, expiry. Full walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`}),`.`]})}),`
`,t.jsx(s,{q:`Design a news feed or Twitter timeline`,children:t.jsxs(n.p,{children:[`Requirements: post, follow, home timeline, low read latency. Key choice: fan-out on write into per-user timeline caches for fast reads, fan-out on read for celebrities (hybrid). Stores: posts in a sharded wide-column store, social graph in two tables, timelines in Redis. Deep dives: celebrity problem, ranking, cache rebuild, pagination. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News feed`}),`.`]})}),`
`,t.jsx(s,{q:`Design a chat system like WhatsApp`,children:t.jsxs(n.p,{children:[`Requirements: 1:1 and group messaging, delivery and read receipts, offline delivery, presence. Key choices: persistent WebSocket connections to gateway servers, a session registry mapping users to gateways, messages persisted per conversation in a wide-column store, offline queue plus push notifications. Deep dives: ordering per conversation, group fan-out, end-to-end encryption. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`}),`.`]})}),`
`,t.jsx(s,{q:`Design a rate limiter`,children:t.jsxs(n.p,{children:[`Requirements: limit requests per user or API key, low latency, distributed. Algorithms: token bucket, leaky bucket, fixed and sliding windows; token bucket is the common default. Store counters in Redis with atomic Lua scripts, run the check at the gateway, return 429 with retry headers. Deep dives: race conditions, multi-region counters, fail-open vs fail-closed. See `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate limiting`}),` and `,t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`LLD rate limiter`}),`.`]})}),`
`,t.jsx(s,{q:`Design a notification system`,children:t.jsxs(n.p,{children:[`Requirements: push, SMS and email, templates, user preferences, retries, high volume. Key choices: API accepts requests and writes to a queue per channel, workers call providers (APNs, FCM, email and SMS vendors), preferences and rate limits checked before sending, deduplication with idempotency keys, delivery status tracking. Deep dives: retry and backoff, provider failover, priority queues. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification system`}),`.`]})}),`
`,t.jsx(s,{q:`Design YouTube or Netflix`,children:t.jsxs(n.p,{children:[`Requirements: upload, transcode, stream, low buffering globally. Key choices: resumable uploads to object storage, a transcoding DAG producing multiple bitrates and segments, adaptive bitrate streaming (HLS or DASH), CDN serving segments, metadata in SQL plus cache. Deep dives: transcoding pipeline, CDN placement, view counts. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Video streaming`}),`.`]})}),`
`,t.jsx(s,{q:`Design Uber`,children:t.jsxs(n.p,{children:[`Requirements: riders request, drivers stream location every few seconds, match nearby, track trip, pay. Key choices: location updates into an in-memory geo index (geohash or H3 cells) sharded by region, matching service with offers and timeouts, trip state machine persisted durably, payments asynchronous after trip. Deep dives: geo index updates at high write rate, preventing double assignment, ETA. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Ride-hailing`}),`.`]})}),`
`,t.jsx(s,{q:`Design a web crawler`,children:t.jsxs(n.p,{children:[`Requirements: crawl billions of pages, politeness, dedupe, freshness. Key choices: URL frontier with per-host queues and priorities, fetchers with DNS cache and robots.txt handling, content dedupe via fingerprints, URL-seen check with a Bloom filter, storage in object storage. Deep dives: politeness, traps, recrawl scheduling. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/web-crawler`,children:`Web crawler`}),` and `,t.jsx(n.a,{href:`#/data-storage/bloom-filters`,children:`Bloom filters`}),`.`]})}),`
`,t.jsx(s,{q:`Design a distributed key-value store or cache`,children:t.jsxs(n.p,{children:[`Requirements: get and put, high availability, horizontal scale, tunable consistency. Key choices: consistent hashing with virtual nodes, replication factor 3, quorum reads and writes (R plus W greater than N for strong reads), LSM-tree storage engine, gossip for membership, hinted handoff and anti-entropy for repair. Deep dives: conflicts, rebalancing, hot keys. See `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-kv-store`,children:`Distributed KV store`}),`, `,t.jsx(n.a,{href:`#/hld-case-studies/distributed-cache`,children:`Distributed cache`}),`, `,t.jsx(n.a,{href:`#/foundations/quorums-and-split-brain`,children:`Quorums`}),`.`]})}),`
`,t.jsx(s,{q:`Design a payment system`,children:t.jsxs(n.p,{children:[`Requirements: charge, refund, never double-charge, auditable, integrate with external processors. Key choices: idempotency keys on every API, a payment state machine, a double-entry ledger in a strongly consistent SQL store, async calls to payment service providers with retries, webhooks for results, daily reconciliation. Deep dives: unknown outcomes after timeouts, exactly-once effects, reconciliation. Walkthrough: `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`}),`.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`Companies ask problems close to their own products, but nearly all of them reduce to about 25 core designs across six themes. Master the building blocks, practise the core problems timed and out loud, use the company sections to predict the deep dive, and never rely on memorised answers: interviewers change one constraint to see whether you can reason.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};