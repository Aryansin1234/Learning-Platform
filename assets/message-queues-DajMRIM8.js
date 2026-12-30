import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Message Queues`,summary:`A durable buffer between services: producers drop messages in, consumers process them later, and neither has to wait for the other.`,level:`Core`,tags:[`Kafka`,`RabbitMQ`,`SQS`,`pub/sub`,`DLQ`,`delivery guarantees`,`outbox`,`consumer groups`],order:1};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A message queue lets a `,t.jsx(n.strong,{children:`producer`}),` hand off work to a `,t.jsx(n.strong,{children:`consumer`}),` without waiting for it. The queue stores messages durably until someone processes and acknowledges them. That buys you `,t.jsx(n.strong,{children:`decoupling`}),`, `,t.jsx(n.strong,{children:`spike absorption`}),` and `,t.jsx(n.strong,{children:`reliable retries`}),`, at the cost of eventual consistency and more moving parts.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`message queue`}),` is a communication mechanism where `,t.jsx(n.strong,{children:`producers`}),` send messages, the `,t.jsx(n.strong,{children:`queue`}),` buffers them, and `,t.jsx(n.strong,{children:`consumers`}),` process them `,t.jsx(n.strong,{children:`asynchronously`}),`. Producer and consumer never talk directly, so each can be deployed, scaled or restarted on its own.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The queue sits between producer and consumer, so neither waits on the other
flowchart LR
  P1[Order service] -->|publish| Q[("Queue / broker")]
  P2[Checkout API] -->|publish| Q
  Q -->|deliver| C1[Worker 1]
  Q -->|deliver| C2[Worker 2]
  C1 -. ack .-> Q
  C2 -. ack .-> Q
  Q -->|"after N failures"| DLQ[("Dead letter queue")]
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decoupling`}),`: the producer does not need to know who consumes, how many consumers exist, or whether they are up right now.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smooth traffic spikes`}),`: a flash sale produces 50k orders per second; the queue absorbs them and workers drain at their own pace (load levelling).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: messages are persisted, so a crashed consumer does not lose work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous processing`}),`: the user gets a fast response while slow work (emails, encoding, reports) runs in the background.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance`}),`: retries, acknowledgements and dead letter queues (DLQ) handle failures without custom plumbing.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.p,{children:[`The basic lifecycle is `,t.jsx(n.strong,{children:`produce → durable store → consume → ack → delete`}),` (or, in a log, advance the offset).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant P as Producer
  participant B as Broker
  participant C as Consumer
  P->>B: Publish message
  Note over B: Persist to disk and replicate
  B-->>P: Publish confirm
  B->>C: Deliver message
  Note over B: Message invisible / unacked while in flight
  C->>C: Process
  C->>B: Ack
  Note over B: Delete message (queue) or commit offset (log)
  Note over B,C: No ack before timeout = redeliver, after N tries = DLQ
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`producer`}),` publishes a message to a queue or topic.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`broker`}),` writes it to durable storage (often replicated across nodes) and confirms.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`consumer`}),` receives it. While in flight, it is hidden from other consumers (SQS visibility timeout, RabbitMQ unacked state).`]}),`
`,t.jsxs(n.li,{children:[`After processing, the consumer `,t.jsx(n.strong,{children:`acks`}),`. The broker deletes the message, or in Kafka the consumer commits its offset.`]}),`
`,t.jsxs(n.li,{children:[`If no ack arrives in time, the message is `,t.jsx(n.strong,{children:`redelivered`}),`. After too many failures it goes to the `,t.jsx(n.strong,{children:`DLQ`}),` for inspection.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-of-messaging`,children:`Types of messaging`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`How it delivers`}),t.jsx(n.th,{children:`Systems`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Point-to-point`}),t.jsx(n.td,{children:`Each message goes to exactly one consumer from a pool`}),t.jsx(n.td,{children:`RabbitMQ, ActiveMQ, SQS`}),t.jsx(n.td,{children:`Order processing, background jobs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Publish/subscribe`}),t.jsx(n.td,{children:`Each message is copied to every subscriber`}),t.jsx(n.td,{children:`Kafka, Google Pub/Sub, SNS`}),t.jsx(n.td,{children:`Logging, notifications, event fan-out`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hybrid / streaming`}),t.jsx(n.td,{children:`Durable replayable log; consumer groups give queue semantics, many groups give pub/sub`}),t.jsx(n.td,{children:`Kafka, Pulsar`}),t.jsx(n.td,{children:`Event streaming, analytics, event sourcing`})]})]})]}),`
`,t.jsx(n.h3,{id:`queue-vs-log`,children:`Queue vs log`}),`
`,t.jsx(i,{items:[{title:`Queue (broker)`,tagline:`RabbitMQ, SQS, ActiveMQ`,points:[`Message is deleted once acked`,`Broker tracks per-message state and routing`,`Flexible routing: exchanges, topics, priorities, delays`,`Scale consumers freely, any consumer takes any message`,`Best for task queues and work distribution`]},{title:`Log (stream)`,tagline:`Kafka, Pulsar, Kinesis, Redpanda`,points:[`Messages are kept for a retention period, then expire`,`Consumers track their own offset and can replay`,`Order is guaranteed inside a partition`,`Parallelism is capped by partition count`,`Best for event streaming, analytics, many independent readers`]}]}),`
`,t.jsx(n.h3,{id:`kafka-anatomy`,children:`Kafka anatomy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A topic is split into partitions; each partition is consumed by one member of a group
flowchart LR
  subgraph T ["Topic: orders"]
    P0["Partition 0 · offsets 0..812"]
    P1["Partition 1 · offsets 0..790"]
    P2["Partition 2 · offsets 0..845"]
  end
  subgraph G1 ["Consumer group: billing"]
    B1[Consumer A]
    B2[Consumer B]
  end
  subgraph G2 ["Consumer group: analytics"]
    A1[Consumer X]
  end
  Prod[Producer] -->|"key = orderId, hash(key) picks partition"| T
  P0 --> B1
  P1 --> B1
  P2 --> B2
  P0 --> A1
  P1 --> A1
  P2 --> A1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`topic`}),` is split into `,t.jsx(n.strong,{children:`partitions`}),`, each an append-only log replicated across `,t.jsx(n.strong,{children:`brokers`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Each message has an `,t.jsx(n.strong,{children:`offset`}),`, its position in the partition.`]}),`
`,t.jsxs(n.li,{children:[`Inside one `,t.jsx(n.strong,{children:`consumer group`}),`, each partition is assigned to exactly one consumer. Different groups read the same data independently.`]}),`
`,t.jsx(n.li,{children:`More consumers than partitions means idle consumers, so partition count sets the maximum parallelism.`}),`
`]}),`
`,t.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: messages are written to disk and replicated (Kafka `,t.jsx(n.code,{children:`acks=all`}),`, RabbitMQ quorum queues).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering`}),`: guaranteed only within a partition (Kafka) or FIFO queue / message group (SQS FIFO). Use a `,t.jsx(n.strong,{children:`partition key`}),` such as `,t.jsx(n.code,{children:`orderId`}),` so all events for one entity stay in order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Acknowledgements`}),`: the consumer confirms success; no ack means redelivery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retry and DLQ`}),`: failed messages are retried with backoff, then parked in a dead letter queue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalability`}),`: add partitions, consumers and brokers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: TLS in transit, SASL / IAM authentication, ACLs per topic or queue, encryption at rest.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`delivery-guarantees`,children:`Delivery guarantees`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Guarantee`}),t.jsx(n.th,{children:`Meaning`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Risk`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`At-most-once`}),t.jsx(n.td,{children:`Delivered zero or one time`}),t.jsx(n.td,{children:`Ack (or commit offset) before processing`}),t.jsx(n.td,{children:`Message loss on crash`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`At-least-once`}),t.jsx(n.td,{children:`Delivered one or more times`}),t.jsx(n.td,{children:`Ack after processing, retry on failure`}),t.jsx(n.td,{children:`Duplicates, so consumers must be idempotent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exactly-once`}),t.jsx(n.td,{children:`Effect happens once`}),t.jsx(n.td,{children:`Kafka idempotent producer + transactions (read-process-write inside Kafka)`}),t.jsx(n.td,{children:`Only holds inside the system; side effects outside need idempotency`})]})]})]}),`
`,t.jsxs(n.p,{children:[`At-least-once plus an `,t.jsx(n.strong,{children:`idempotent consumer`}),` is the practical default almost everywhere.`]}),`
`,t.jsx(n.h3,{id:`idempotent-consumer-and-outbox-pattern`,children:`Idempotent consumer and outbox pattern`}),`
`,t.jsxs(n.p,{children:[`Two classic problems: a consumer sees a duplicate, and a service must update its database `,t.jsx(n.strong,{children:`and`}),` publish an event without one succeeding while the other fails (the dual-write problem).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Outbox: one local transaction, a relay publishes later, consumer dedupes
flowchart LR
  subgraph S ["Order service"]
    API[Handler] -->|"single DB transaction"| DB[("orders + outbox tables")]
  end
  DB -->|"poll or CDC (Debezium)"| R[Outbox relay]
  R -->|publish| K[("Kafka topic")]
  K --> C[Payment consumer]
  C -->|"seen messageId?"| D[("Processed IDs table")]
  D -->|new| W[Charge card]
  D -->|duplicate| X[Skip and ack]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional outbox`}),`: write the business row and an `,t.jsx(n.code,{children:`outbox`}),` row in the same local transaction. A relay (polling or change data capture like Debezium) publishes outbox rows to the broker. No lost events, no phantom events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent consumer`}),`: store processed message IDs (or use natural keys and upserts) so a redelivered message has no extra effect.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Here is the whole path end to end, with an Amazon SQS queue whose redrive policy sends a message to a DLQ after three failed receives:`}),`
`,t.jsx(c,{title:`Order placed, outbox relay, retries and the dead letter queue`,height:360,nodes:[{id:`user`,label:`Checkout UI`,sub:`browser`,x:9,y:22,kind:`client`},{id:`api`,label:`Order service`,sub:`POST handler`,x:32,y:22,kind:`service`},{id:`db`,label:`PostgreSQL`,sub:`orders + outbox`,x:32,y:80,kind:`db`},{id:`relay`,label:`Outbox relay`,sub:`polls every 500 ms`,x:58,y:80,kind:`worker`},{id:`queue`,label:`SQS queue`,sub:`maxReceiveCount=3`,x:62,y:22,kind:`queue`},{id:`worker`,label:`Payment worker`,sub:`consumer`,x:89,y:22,kind:`worker`},{id:`dlq`,label:`Dead letter queue`,sub:`orders-dlq`,x:89,y:80,kind:`queue`}],steps:[{from:`user`,to:`api`,label:`POST /orders`,detail:`The customer clicks Place order. The service must save the order and announce it, without risking one happening without the other.`},{from:`api`,to:`db`,label:`BEGIN; INSERT orders, outbox; COMMIT`,detail:`The order row and an OrderPlaced outbox row are written in one local transaction. Either both exist or neither does.`},{from:`api`,to:`user`,label:`201 Created`,tone:`ok`,detail:`The user gets an answer right away. Payment happens asynchronously.`},{from:`relay`,to:`db`,label:`SELECT unsent FROM outbox`,detail:`The relay picks up new outbox rows. With CDC (Debezium) it would read the database log instead of polling.`},{from:`relay`,to:`queue`,label:`SendMessage OrderPlaced id=evt_91`,detail:`The relay publishes the event, then marks the outbox row as sent. If it crashes in between, it sends again later, so consumers must dedupe by id.`},{from:`queue`,to:`worker`,label:`ReceiveMessage (receive count 1)`,detail:`The worker receives the message. SQS hides it from other consumers for the visibility timeout.`},{from:`worker`,to:`worker`,label:`charge card: 503 from gateway`,tone:`bad`,detail:`The payment provider is down. The worker does not delete the message, so it is not acknowledged.`},{from:`queue`,to:`worker`,label:`redeliver (receive count 2, 3)`,tone:`warn`,detail:`After each visibility timeout the message becomes visible again and is retried. Both retries fail the same way.`},{from:`queue`,to:`dlq`,label:`receive count > 3: move to DLQ`,tone:`bad`,detail:`The redrive policy moves the message to orders-dlq instead of retrying forever, so it stops blocking the main queue.`},{from:`dlq`,to:`dlq`,label:`alarm: DLQ depth > 0`,tone:`warn`,detail:`An alert fires. After the provider recovers, an engineer redrives the message back to the main queue and it is processed once, thanks to the idempotent consumer.`}]}),`
`,t.jsx(n.h3,{id:`backpressure-and-consumer-lag`,children:`Backpressure and consumer lag`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consumer lag`}),` is how far consumers are behind the newest message (Kafka: latest offset minus committed offset; SQS: `,t.jsx(n.code,{children:`ApproximateAgeOfOldestMessage`}),`). It is the main health metric for a queue.`]}),`
`,t.jsx(n.li,{children:`Growing lag means consumers cannot keep up: scale consumers (up to partition count), add partitions, speed up processing or batch.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpressure`}),`: bounded queues, prefetch limits (RabbitMQ `,t.jsx(n.code,{children:`basic.qos`}),`), and `,t.jsx(n.code,{children:`max.poll.records`}),` stop a slow consumer from being flooded and stop memory blow-ups.`]}),`
`,t.jsx(n.li,{children:`Alert on lag and on oldest-message age, not just on queue depth.`}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Loose coupling: services evolve and deploy independently`,`Absorbs traffic spikes and protects slow downstream systems`,`Reliable delivery with persistence, retries and DLQ`,`Easy horizontal scaling of consumers`,`Fan-out: one event feeds many independent consumers`],cons:[`More infrastructure to run, monitor and secure`,`Eventual consistency: results are not immediate`,`Duplicates and out-of-order messages must be handled in code`,`Harder debugging: a request becomes a chain of async hops`,`Extra latency compared with a direct call`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Default to `,t.jsx(n.strong,{children:`at-least-once delivery with idempotent consumers`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Choose a `,t.jsx(n.strong,{children:`partition key`}),` that keeps related events ordered and spreads load evenly; avoid hot keys.`]}),`
`,t.jsxs(n.li,{children:[`Always configure a `,t.jsx(n.strong,{children:`DLQ`}),` with alerting, and a way to replay from it.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`exponential backoff with jitter`}),` on retries; do not hot-loop on a poison message.`]}),`
`,t.jsxs(n.li,{children:[`Use the `,t.jsx(n.strong,{children:`outbox pattern`}),` instead of writing to the DB and the broker separately.`]}),`
`,t.jsx(n.li,{children:`Keep messages small; put large payloads in object storage and send a reference.`}),`
`,t.jsx(n.li,{children:`Version message schemas (Avro, Protobuf, JSON Schema with a schema registry).`}),`
`,t.jsxs(n.li,{children:[`Monitor `,t.jsx(n.strong,{children:`consumer lag`}),`, oldest message age, DLQ size and redelivery rate.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce`}),`: an order service publishes `,t.jsx(n.code,{children:`OrderPlaced`}),`; payment, inventory and notification services each consume it independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Log pipeline`}),`: application logs → Kafka → Logstash → Elasticsearch/Kibana (ELK).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IoT`}),`: millions of sensors publish over MQTT to a broker; backends subscribe to topics per device type.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Video platform`}),`: an upload drops a job into a queue; encoding workers transcode into multiple resolutions in parallel.`]}),`
`]})}),`
`,t.jsx(n.h3,{id:`popular-systems`,children:`Popular systems`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RabbitMQ`}),t.jsx(n.td,{children:`Broker, AMQP`}),t.jsx(n.td,{children:`Rich routing (exchanges), quorum queues, streams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Kafka`}),t.jsx(n.td,{children:`Distributed log`}),t.jsx(n.td,{children:`High throughput, replay, stream processing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Amazon SQS`}),t.jsx(n.td,{children:`Managed queue`}),t.jsx(n.td,{children:`Standard (at-least-once) and FIFO queues, zero ops`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google Pub/Sub`}),t.jsx(n.td,{children:`Managed pub/sub`}),t.jsx(n.td,{children:`Global, push or pull subscriptions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Azure Service Bus`}),t.jsx(n.td,{children:`Managed broker`}),t.jsx(n.td,{children:`Sessions, transactions, enterprise features`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ActiveMQ`}),t.jsx(n.td,{children:`Broker, JMS`}),t.jsx(n.td,{children:`Classic Java enterprise messaging`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`NATS`}),t.jsx(n.td,{children:`Lightweight pub/sub`}),t.jsx(n.td,{children:`Very low latency; JetStream adds persistence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Pulsar`}),t.jsx(n.td,{children:`Log + queue`}),t.jsx(n.td,{children:`Separate compute and storage (BookKeeper), multi-tenant`})]})]})]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0 (March 2025)`}),` removed ZooKeeper entirely; clusters run in `,t.jsx(n.strong,{children:`KRaft`}),` mode only. It also shipped early access to `,t.jsx(n.strong,{children:`Queues for Kafka (KIP-932, share groups)`}),`, letting many consumers share one partition with per-message acks, so Kafka can act like a traditional work queue. It reached preview in Kafka 4.1 and became production-ready in Kafka 4.2 (2026).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diskless, object-storage Kafka`}),`: Confluent acquired `,t.jsx(n.strong,{children:`WarpStream`}),` in 2024 (Kafka-compatible, data stored directly in S3). `,t.jsx(n.strong,{children:`AutoMQ`}),` and others take a similar approach, and `,t.jsx(n.strong,{children:`KIP-1150 (Diskless Topics)`}),` proposes bringing this into Apache Kafka itself. The aim is to cut cross-zone replication cost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redpanda`}),` offers a Kafka-API-compatible broker written in C++ with no JVM, popular where low latency and simple ops matter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NATS JetStream`}),` has grown as a lightweight option for persistence, key-value and streaming at the edge.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Message queue`}),t.jsx(n.th,{children:`Direct REST/gRPC call`}),t.jsx(n.th,{children:`Event stream`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coupling`}),t.jsx(n.td,{children:`Loose`}),t.jsx(n.td,{children:`Tight (caller waits)`}),t.jsx(n.td,{children:`Loose`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Response`}),t.jsx(n.td,{children:`Async, no immediate result`}),t.jsx(n.td,{children:`Sync, immediate result`}),t.jsx(n.td,{children:`Async`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Message lifetime`}),t.jsx(n.td,{children:`Until acked`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Retention period, replayable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consumers per message`}),t.jsx(n.td,{children:`One (P2P) or many (pub/sub)`}),t.jsx(n.td,{children:`One`}),t.jsx(n.td,{children:`Many groups`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Best for`}),t.jsx(n.td,{children:`Background work, load levelling`}),t.jsx(n.td,{children:`Queries, user-facing reads`}),t.jsx(n.td,{children:`Analytics, event sourcing, fan-out`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`post office`}),`: you drop a letter (message) in the box and walk away. The post office (broker) stores and routes it. The recipient (consumer) picks it up when ready. A signed delivery receipt is the ack, and undeliverable letters go to the dead letter office, which is literally where the DLQ name comes from.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`What is a message queue and why would you use one?`,children:t.jsxs(n.p,{children:[`A message queue is a durable buffer that lets producers send messages that consumers process asynchronously. You use one to `,t.jsx(n.strong,{children:`decouple`}),` services, `,t.jsx(n.strong,{children:`absorb traffic spikes`}),` (load levelling), make work `,t.jsx(n.strong,{children:`reliable`}),` (persistence, retries, DLQ) and move slow work `,t.jsx(n.strong,{children:`off the request path`}),` so users get fast responses.`]})}),`
`,t.jsxs(s,{q:`Kafka vs RabbitMQ: how do they differ and when do you pick each?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),` is a distributed `,t.jsx(n.strong,{children:`log`}),`. Messages are retained for a period, consumers track offsets and can replay, ordering is per partition, and throughput is very high. Pick it for `,t.jsx(n.strong,{children:`event streaming`}),`, analytics pipelines, event sourcing and many independent consumers of the same data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RabbitMQ`}),` is a `,t.jsx(n.strong,{children:`message broker`}),`. Messages are deleted after ack, it has flexible routing (direct, topic, fanout exchanges), priorities and per-message acks. Pick it for `,t.jsx(n.strong,{children:`task queues`}),`, RPC-style work distribution and complex routing.`]}),`
`]}),t.jsx(n.p,{children:`Short version: Kafka for streams of events, RabbitMQ for jobs to be done. Kafka 4.x share groups narrow the gap somewhat.`})]}),`
`,t.jsx(s,{q:`Explain at-most-once, at-least-once and exactly-once delivery.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At-most-once`}),`: ack before processing. Fast, but a crash loses the message.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`At-least-once`}),`: ack after processing. Nothing is lost, but retries cause duplicates, so consumers must be idempotent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exactly-once`}),`: the effect happens once. Kafka achieves it inside Kafka with an `,t.jsx(n.strong,{children:`idempotent producer`}),` (dedupes retries by producer ID and sequence number) and `,t.jsx(n.strong,{children:`transactions`}),` (atomic read-process-write across topics and offsets). Once a side effect leaves Kafka (charging a card, sending an email) you need idempotency on that side too.`]}),`
`]})}),`
`,t.jsx(s,{q:`How do you make message processing reliable?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable, replicated`}),` storage on the broker (`,t.jsx(n.code,{children:`acks=all`}),`, quorum queues).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Publisher confirms`}),` so the producer knows the write landed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ack after processing`}),`, never before.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries with backoff`}),`, then a `,t.jsx(n.strong,{children:`DLQ`}),` for poison messages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent consumers`}),` to make duplicates harmless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Outbox pattern`}),` so DB writes and event publishing cannot diverge.`]}),`
`,t.jsx(n.li,{children:`Monitor lag, DLQ size and redelivery rates.`}),`
`]})}),`
`,t.jsxs(s,{q:`What is a dead letter queue and how should you handle it?`,children:[t.jsxs(n.p,{children:[`A DLQ is a separate queue where messages go after they fail processing a set number of times, or expire, or are rejected. It stops one `,t.jsx(n.strong,{children:`poison message`}),` from blocking or endlessly looping in the main queue.`]}),t.jsxs(n.p,{children:[`Handle it by alerting on DLQ growth, logging the failure reason with the message, fixing the bug or bad data, and having a `,t.jsx(n.strong,{children:`redrive`}),` tool to replay messages back into the main queue.`]})]}),`
`,t.jsx(s,{q:`How do you scale a message queue system?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partitions`}),`: more partitions means more parallel consumers (Kafka, Kinesis shards).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consumer groups`}),`: add consumers up to the partition count; each partition goes to one consumer in the group.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Brokers`}),`: add brokers and rebalance partitions to spread storage and network load.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batching and compression`}),` on producers and consumers.`]}),`
`,t.jsx(n.li,{children:`Choose keys that spread load evenly; one hot key pins everything to one partition.`}),`
`,t.jsx(n.li,{children:`For RabbitMQ: shard across queues, use quorum queues or streams, and tune prefetch.`}),`
`]})}),`
`,t.jsx(s,{q:`How do you keep messages in order?`,children:t.jsxs(n.p,{children:[`Global ordering does not scale, so order `,t.jsx(n.strong,{children:`per key`}),`. Use the entity ID (for example `,t.jsx(n.code,{children:`orderId`}),`) as the partition key: all events for that order land in one partition and are consumed in sequence by one consumer. In SQS FIFO use a `,t.jsx(n.code,{children:`MessageGroupId`}),`. Beware that retries can reorder messages unless the producer is idempotent (Kafka `,t.jsx(n.code,{children:`enable.idempotence=true`}),` keeps order during retries).`]})}),`
`,t.jsx(s,{q:`When should you not use a message queue?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`When the caller needs an `,t.jsx(n.strong,{children:`immediate answer`}),` (login, reading a product page).`]}),`
`,t.jsx(n.li,{children:`Simple systems where a direct call is enough and the extra infrastructure adds only cost.`}),`
`,t.jsxs(n.li,{children:[`When `,t.jsx(n.strong,{children:`strong consistency`}),` across steps is required and eventual consistency is unacceptable.`]}),`
`,t.jsx(n.li,{children:`Very low-latency paths where an extra hop and persistence cost too much.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Message queue = `,t.jsx(n.strong,{children:`durable async buffer between services`}),`. In interviews, cover queue vs log (RabbitMQ vs Kafka), delivery guarantees with idempotent consumers, ordering by partition key, DLQ and retries, the outbox pattern, and scaling through partitions and consumer groups while watching consumer lag.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};