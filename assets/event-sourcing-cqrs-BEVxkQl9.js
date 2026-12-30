import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Event Sourcing & CQRS`,summary:`Store every change as an immutable event and rebuild state from them; split writes and reads into separate models so each can be shaped and scaled for its job.`,level:`Advanced`,tags:[`event sourcing`,`CQRS`,`event store`,`projections`,`snapshots`,`outbox`,`upcasting`,`KurrentDB`,`Axon`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Event sourcing`}),` stores the full history of an entity as an append-only list of events (`,t.jsx(n.code,{children:`OrderPlaced`}),`, `,t.jsx(n.code,{children:`OrderPaid`}),`, `,t.jsx(n.code,{children:`OrderShipped`}),`) instead of only its latest row; current state is rebuilt by replaying them. `,t.jsx(n.strong,{children:`CQRS`}),` splits the system into a `,t.jsx(n.strong,{children:`command side`}),` that validates and writes, and a `,t.jsx(n.strong,{children:`query side`}),` made of read models built for fast reads. They are often used together, and the price is eventual consistency between the two sides, plus more moving parts.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event sourcing (ES)`}),`: the source of truth is a sequence of `,t.jsx(n.strong,{children:`domain events`}),`, facts in past tense that already happened. You never update or delete them. To know an order's current status, you load its events and fold them into state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CQRS (Command Query Responsibility Segregation)`}),`: use `,t.jsx(n.strong,{children:`different models`}),` for changing data (commands) and reading data (queries). The write model enforces business rules; read models are denormalised views shaped for specific screens or APIs.`]}),`
`]}),`
`,t.jsx(n.p,{children:`CQRS does not require event sourcing (you can have a normalised write DB and a separate search index), and event sourcing almost always needs some CQRS, because querying 'all shipped orders this week' by replaying every stream is impractical.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Command side writes events; projections build read models; queries never touch the event store
flowchart LR
  U([Client]) -->|"command: ShipOrder"| CH[Command handler]
  CH -->|"load + replay"| ES[("Event store: append-only streams")]
  CH -->|"append OrderShipped"| ES
  ES -->|"subscription"| PJ1["Projector: order summary"]
  ES -->|"subscription"| PJ2["Projector: search index"]
  PJ1 --> RM1[("Postgres read model")]
  PJ2 --> RM2[("Elasticsearch")]
  U -->|"query: GET /orders/42"| QH[Query API]
  QH --> RM1
  QH --> RM2
`})}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Full audit trail`}),` for free: you know not just the balance but every deposit and withdrawal and who caused it. Banking, insurance, healthcare and logistics often need this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time travel and debugging`}),`: rebuild state as of any moment, or replay production events against a fixed bug.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New views from old data`}),`: add a new read model months later and backfill it by replaying history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read and write scale independently`}),`: reads are often 10 to 100 times more frequent; CQRS lets you add read replicas or search indexes without touching the write path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Natural fit for event-driven systems`}),`: the events you store are the events other services want to react to.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`how-event-sourcing-works`,children:`How event sourcing works`}),`
`,t.jsx(n.h3,{id:`the-event-store`,children:`The event store`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`event store`}),` is an append-only database organised in `,t.jsx(n.strong,{children:`streams`}),`, typically one per aggregate (`,t.jsx(n.code,{children:`order-42`}),`). Each event has a stream name, a `,t.jsx(n.strong,{children:`version`}),` (its position in that stream), a type, a payload, metadata (correlation ID, user, timestamp) and a global position.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`[
  { "stream": "order-42", "version": 1, "type": "OrderPlaced",    "data": { "customerId": 7, "items": 3, "total": 4999 } },
  { "stream": "order-42", "version": 2, "type": "PaymentCaptured", "data": { "paymentId": "pay_88", "amount": 4999 } },
  { "stream": "order-42", "version": 3, "type": "OrderShipped",    "data": { "carrier": "DHL", "trackingNo": "JD0142" } }
]
`})}),`
`,t.jsx(n.p,{children:`Two operations matter:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read stream`}),`: load all events of `,t.jsx(n.code,{children:`order-42`}),`, in order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Append with expected version`}),`: 'append `,t.jsx(n.code,{children:`OrderShipped`}),` only if the stream is still at version 2'. If someone else appended in the meantime, the store rejects it. This `,t.jsx(n.strong,{children:`optimistic concurrency`}),` check is how two concurrent commands on one aggregate are prevented from both succeeding.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`rebuilding-state`,children:`Rebuilding state`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`aggregate`}),` (domain object that guards one consistency boundary) is rebuilt by applying each event in order:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`function apply(state: Order, event: OrderEvent): Order {
  switch (event.type) {
    case 'OrderPlaced':     return { ...state, status: 'placed', total: event.data.total };
    case 'PaymentCaptured': return { ...state, status: 'paid' };
    case 'OrderShipped':    return { ...state, status: 'shipped' };
    default:                return state;
  }
}

const order = events.reduce(apply, emptyOrder);

// Command handling: decide, never mutate directly
function ship(order: Order, carrier: string): OrderEvent[] {
  if (order.status !== 'paid') throw new Error('Only paid orders can ship');
  return [{ type: 'OrderShipped', data: { carrier } }];
}
`})}),`
`,t.jsxs(n.p,{children:[`Apply functions must be `,t.jsx(n.strong,{children:`pure and deterministic`}),`: no clock reads, no API calls, so replay always gives the same state.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Concurrency: two commands race on the same stream; expected version picks one winner
sequenceDiagram
  autonumber
  participant A as Handler A ShipOrder
  participant S as Event store
  participant B as Handler B CancelOrder
  A->>S: Read order-42
  S-->>A: Events v1..v2
  B->>S: Read order-42
  S-->>B: Events v1..v2
  A->>S: Append OrderShipped, expected v2
  S-->>A: OK, stream now v3
  B->>S: Append OrderCancelled, expected v2
  S-->>B: WrongExpectedVersion, stream is v3
  Note over B: Reload, re-check rules: shipped orders cannot be cancelled
`})}),`
`,t.jsx(n.h3,{id:`snapshots`,children:`Snapshots`}),`
`,t.jsxs(n.p,{children:[`Long-lived aggregates (a bank account with 200,000 transactions) are slow to replay. A `,t.jsx(n.strong,{children:`snapshot`}),` stores the computed state at some version, for example every 500 events. Loading becomes: read the latest snapshot, then only the events after it.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Snapshots are a `,t.jsx(n.strong,{children:`cache`}),`, not the truth. You can delete them and rebuild.`]}),`
`,t.jsx(n.li,{children:`Version the snapshot format; when the aggregate code changes, old snapshots are discarded and rebuilt.`}),`
`,t.jsx(n.li,{children:`Many aggregates never need snapshots. A more common fix for huge streams is better aggregate boundaries, for example 'account per month' or closing books periodically.`}),`
`]}),`
`,t.jsx(n.h2,{id:`projections-and-read-models`,children:`Projections and read models`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`projection`}),` (projector) subscribes to events and updates a `,t.jsx(n.strong,{children:`read model`}),`: a table, document, cache entry or search index built for one query.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async projections`}),`: a background process reads the event log from a stored `,t.jsx(n.strong,{children:`checkpoint`}),`, updates the read model, then saves the new checkpoint. Most common, scales well, but introduces lag.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inline (sync) projections`}),`: updated in the same transaction as the append (possible when events and read model share one database, as with Marten on PostgreSQL). Immediately consistent, but slows writes.`]}),`
`,t.jsxs(n.li,{children:[`Projections must be `,t.jsx(n.strong,{children:`idempotent`}),`: after a crash they may re-process events since the last checkpoint. Store the last processed position with the read model update, or use upserts keyed by event ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebuild`}),` by resetting the checkpoint to zero, writing into a new table, then switching readers over (blue/green for read models).`]}),`
`]}),`
`,t.jsx(c,{title:`Command to event to read model to query`,height:360,nodes:[{id:`user`,label:`Client`,sub:`warehouse app`,x:9,y:50,kind:`client`},{id:`cmd`,label:`Command API`,sub:`Order aggregate`,x:36,y:18,kind:`service`},{id:`store`,label:`Event store`,sub:`KurrentDB`,x:66,y:18,kind:`db`},{id:`proj`,label:`Projector`,sub:`order-summary`,x:89,y:50,kind:`worker`},{id:`read`,label:`Read model`,sub:`Postgres order_summary`,x:66,y:84,kind:`db`},{id:`query`,label:`Query API`,sub:`GET endpoints`,x:36,y:84,kind:`service`}],steps:[{from:`user`,to:`cmd`,label:`POST /orders/42/ship`,detail:`The client sends a ShipOrder command. Commands are requests that can be rejected; events are facts that already happened.`},{from:`cmd`,to:`store`,label:`read stream order-42`,detail:`The handler loads the order stream (or its latest snapshot plus newer events). It finds 7 events.`},{from:`cmd`,to:`cmd`,label:`replay v1..v7, check paid`,detail:`Events are folded into the aggregate state. The rule says only paid, unshipped orders can ship, and this one qualifies.`},{from:`cmd`,to:`store`,label:`append OrderShipped, expected v7`,detail:`The append succeeds only if nobody else wrote to order-42 since version 7. The stream is now at version 8.`},{from:`cmd`,to:`user`,label:`202 Accepted, version 8`,tone:`ok`,detail:`The command side is done. It returns the new version so the client can wait for read models that have caught up to it.`},{from:`store`,to:`proj`,label:`event OrderShipped @ pos 99812`,detail:`The projector has a catch-up subscription on all order events and receives the new one a few milliseconds later.`},{from:`proj`,to:`read`,label:`UPDATE status, checkpoint=99812`,detail:`In one DB transaction it updates the summary row and its checkpoint, so a crash cannot apply the event twice.`},{from:`user`,to:`query`,label:`GET /orders/42`,detail:`The client reads through the query side, which never touches the event store.`},{from:`query`,to:`read`,label:`SELECT * FROM order_summary`,detail:`A single indexed lookup on a denormalised row: fast and cheap to scale with replicas.`},{from:`query`,to:`user`,label:`200 status=shipped`,tone:`ok`,detail:`Had the query arrived before the projector ran, it would show paid. That gap is the eventual consistency CQRS accepts.`}]}),`
`,t.jsx(n.h2,{id:`cqrs-in-detail`,children:`CQRS in detail`}),`
`,t.jsx(i,{items:[{title:`Command side (write model)`,tagline:`Is this change allowed?`,points:["Accepts commands like `ShipOrder`, `CancelOrder`",`Loads one aggregate, enforces invariants, emits events`,`Optimised for consistency, not for queries`,`Returns little: success, failure, maybe a version`]},{title:`Query side (read models)`,tagline:`What does the screen need?`,points:[`Denormalised views: tables, documents, search indexes, caches`,`One model per use case is fine; duplication is expected`,`Never enforces business rules`,`Rebuildable from events at any time`]}]}),`
`,t.jsx(n.h3,{id:`handling-eventual-consistency`,children:`Handling eventual consistency`}),`
`,t.jsx(n.p,{children:`The read side lags the write side by milliseconds to seconds. Users notice when they save something and the next page does not show it. Options:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Return the new version`}),` from the command and have the query API wait (with a timeout) until the read model's checkpoint is at least that version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimistic UI`}),`: the client shows the change immediately from what it just sent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read your own writes from the write side`}),` for the one entity just changed.`]}),`
`,t.jsx(n.li,{children:`Design the UX for it: 'Your order is being processed'.`}),`
`]}),`
`,t.jsx(n.h2,{id:`publishing-events-the-outbox-pattern`,children:`Publishing events: the outbox pattern`}),`
`,t.jsxs(n.p,{children:[`Other services need your events too, usually through Kafka or RabbitMQ. Writing to your database `,t.jsx(n.strong,{children:`and`}),` publishing to a broker in two separate steps is the `,t.jsx(n.strong,{children:`dual-write problem`}),`: a crash between them loses or invents events.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event-sourced service`}),`: the event store already is the log. A `,t.jsx(n.strong,{children:`relay subscribes`}),` to the store (with a checkpoint) and publishes to the broker. Delivery is at-least-once, so consumers dedupe by event ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State-stored service using CQRS without ES`}),`: use a `,t.jsx(n.strong,{children:`transactional outbox`}),`. Write the state change and an `,t.jsx(n.code,{children:`outbox`}),` row in `,t.jsx(n.strong,{children:`one local transaction`}),`; a relay (polling, or CDC with Debezium) publishes outbox rows to the broker.`]}),`
`,t.jsxs(n.li,{children:[`Publish `,t.jsx(n.strong,{children:`integration events`}),` (stable, public contracts) separately from internal `,t.jsx(n.strong,{children:`domain events`}),`, so internal refactoring does not break other teams.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Outbox: one local transaction, a relay publishes later
flowchart LR
  H[Command handler] -->|"BEGIN: update orders + insert outbox, COMMIT"| DB[("PostgreSQL")]
  DB -->|"CDC (Debezium) or polling"| R[Outbox relay]
  R -->|"publish OrderShipped v1"| K[("Kafka topic: orders.events")]
  K --> S1[Shipping service]
  K --> S2[Notification service]
`})}),`
`,t.jsx(n.h2,{id:`versioning-events`,children:`Versioning events`}),`
`,t.jsx(n.p,{children:`Events are stored forever, but your code changes. Old events must stay readable.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add, do not change`}),`: adding an optional field is safe if readers tolerate missing fields.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New event type`}),` for a changed meaning (`,t.jsx(n.code,{children:`OrderShippedV2`}),` or a new name), and keep handling the old one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upcasting`}),`: when loading, transform old event versions into the current shape in code (`,t.jsx(n.code,{children:`OrderPlaced v1`}),` with `,t.jsx(n.code,{children:`amount`}),` in dollars becomes `,t.jsx(n.code,{children:`v2`}),` with `,t.jsx(n.code,{children:`amountCents`}),`). The stored events are untouched; only the read path changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Copy and transform`}),` (stream migration): as a last resort, write a new store or stream with converted events. Expensive and risky.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`schema`}),` (JSON Schema, Avro, Protobuf) and a registry for events that cross service boundaries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personal data and GDPR`}),`: you cannot delete events easily, so keep personal data out of events where possible, or use `,t.jsx(n.strong,{children:`crypto-shredding`}),`: encrypt personal fields with a per-user key and delete the key to make the data unreadable.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`when-not-to-use-it`,children:`When not to use it`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simple CRUD`}),` with no meaningful business rules or history requirement: a normal table is simpler and faster to build.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Teams new to the pattern`}),` on a deadline: it changes how you model, test, migrate and debug everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong read-after-write everywhere`}),`: if every screen must show the latest write instantly, async read models fight you.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-aggregate transactions`}),` are frequent: event sourcing works best when each command touches one aggregate; otherwise you need sagas.`]}),`
`,t.jsxs(n.li,{children:[`Apply it to the `,t.jsx(n.strong,{children:`core domain`}),` that benefits (ledger, orders, bookings), not the whole system.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tools`,children:`Tools`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tool`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`KurrentDB (formerly EventStoreDB)`}),t.jsx(n.td,{children:`Purpose-built event store`}),t.jsx(n.td,{children:`Streams, expected-version appends, catch-up and persistent subscriptions, server-side projections. Renamed in 2025`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Axon Framework + Axon Server`}),t.jsx(n.td,{children:`Java/Kotlin framework and event store`}),t.jsx(n.td,{children:`Aggregates, sagas, CQRS buses, snapshots, upcasters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Marten`}),t.jsx(n.td,{children:`.NET library on PostgreSQL`}),t.jsx(n.td,{children:`Event store and document DB in Postgres, inline or async projections`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Eventuous, Equinox`}),t.jsx(n.td,{children:`.NET libraries`}),t.jsx(n.td,{children:`Lightweight ES on top of several stores`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DynamoDB or Postgres tables`}),t.jsx(n.td,{children:`DIY store`}),t.jsxs(n.td,{children:[`Use a unique `,t.jsx(n.code,{children:`(stream_id, version)`}),` key or conditional writes for optimistic concurrency`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Kafka`}),t.jsx(n.td,{children:`Distributed log`}),t.jsx(n.td,{children:`Great for distributing events and feeding projections; weak as the system of record for aggregates (see below)`})]})]})]}),`
`,t.jsx(r,{type:`warning`,title:`Kafka as an event store`,children:t.jsxs(n.p,{children:[`Kafka is excellent for `,t.jsx(n.strong,{children:`moving`}),` events between services, but awkward as the primary store for event-sourced aggregates. It has no 'append only if stream is at version N' check per entity, so optimistic concurrency needs a single writer per key or extra machinery. Loading one aggregate means scanning a partition shared by many keys, and per-entity topics do not scale. A common design is a real event store (or a database table) as the source of truth, with events relayed into Kafka for other consumers.`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`Complete audit log and the ability to rebuild state at any point in time`,`New read models can be added later and backfilled from history`,`Reads and writes scale and evolve independently`,`Append-only writes are simple and fast, with natural optimistic concurrency`,`Events integrate naturally with event-driven architectures`],cons:[`Eventual consistency between write and read sides`,`Event schema evolution is permanent work: old events live forever`,`More infrastructure: store, projectors, checkpoints, rebuild tooling`,`Steep learning curve; harder ad-hoc queries on the write side`,`Deleting data (GDPR) needs crypto-shredding or careful design`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Name events as `,t.jsx(n.strong,{children:`past-tense business facts`}),` (`,t.jsx(n.code,{children:`PaymentCaptured`}),`), not CRUD (`,t.jsx(n.code,{children:`OrderUpdated`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`aggregates small`}),`; one command touches one stream.`]}),`
`,t.jsxs(n.li,{children:[`Always append with an `,t.jsx(n.strong,{children:`expected version`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Make projectors `,t.jsx(n.strong,{children:`idempotent`}),` and store the checkpoint with the read model write.`]}),`
`,t.jsxs(n.li,{children:[`Store `,t.jsx(n.strong,{children:`correlation and causation IDs`}),` in event metadata for tracing.`]}),`
`,t.jsxs(n.li,{children:[`Separate `,t.jsx(n.strong,{children:`internal domain events`}),` from `,t.jsx(n.strong,{children:`public integration events`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Plan `,t.jsx(n.strong,{children:`versioning and upcasting`}),` from day one, and test that old events still load.`]}),`
`,t.jsxs(n.li,{children:[`Build tooling to `,t.jsx(n.strong,{children:`rebuild read models`}),` safely before you need it in an incident.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Banking ledgers`}),`: every debit and credit is an immutable entry; the balance is a projection. Accounting has worked this way for centuries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Git`}),` is event sourcing for code: commits are immutable events, and the working tree is rebuilt from them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce order lifecycle`}),`: `,t.jsx(n.code,{children:`OrderPlaced`}),`, `,t.jsx(n.code,{children:`PaymentCaptured`}),`, `,t.jsx(n.code,{children:`ItemsPicked`}),`, `,t.jsx(n.code,{children:`OrderShipped`}),` streams feed a customer order page, a warehouse dashboard and a finance report, each its own read model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Booking and trading systems`}),` rely on event logs for audit, regulatory reporting and replaying the day for investigations.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`EventStoreDB became KurrentDB`}),`: the company rebranded as Kurrent in late 2024, and KurrentDB 25.0 (March 2025) was the first release under the new name. Later 2025-2026 releases added archiving of old data to object storage, secondary indexes, multi-stream appends, connectors to Kafka and other systems, and SQL access.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic Consistency Boundary (DCB)`}),`: an idea popularised in 2024-2025 by Sara Pellegrini and others. Instead of one stream per aggregate, a command reads events matching a query (for example by tags) and appends with a condition that no new matching events appeared. It targets rules that span several entities without sagas. It is still emerging, with experimental support in some stores.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL as an event store`}),` keeps growing (Marten, Emmett, custom tables with logical replication to Kafka), because teams already run Postgres.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC-based outboxes`}),` with Debezium are now the standard way to publish events reliably from state-stored services.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`accountant's ledger`}),`. Nobody erases a line; a mistake is fixed with a new correcting entry. The balance on the front page (read model) is just a summary you can recompute from the ledger anytime. CQRS is having one clerk who records entries and checks the rules, and other clerks who keep pre-sorted summaries ready for anyone who asks a question.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What is event sourcing and how is it different from storing current state?`,children:[t.jsxs(n.p,{children:[`With `,t.jsx(n.strong,{children:`current-state storage`}),`, an update overwrites the row; history is lost unless you add audit tables. With `,t.jsx(n.strong,{children:`event sourcing`}),`, every change is appended as an immutable event, and current state is derived by replaying the entity's events in order.`]}),t.jsx(n.p,{children:`You gain a complete audit trail, time travel and the ability to build new views from history. You pay with eventual consistency for queries, event versioning work and more infrastructure.`})]}),`
`,t.jsxs(s,{q:`What is CQRS and do you need event sourcing to use it?`,children:[t.jsxs(n.p,{children:[`CQRS separates the `,t.jsx(n.strong,{children:`write model`}),` (commands, validation, invariants) from `,t.jsx(n.strong,{children:`read models`}),` (denormalised views for queries). Each side can use its own storage and scale independently.`]}),t.jsx(n.p,{children:`You do not need event sourcing: a common CQRS setup is a normalised Postgres write model feeding an Elasticsearch or Redis read model via CDC. Event sourcing usually implies CQRS, because querying across event streams directly is impractical.`})]}),`
`,t.jsx(s,{q:`How do you handle concurrency when two commands modify the same aggregate?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Optimistic concurrency with expected version.`}),` Each handler reads the stream and notes its version, then appends with 'only if the stream is still at version N'. The first append wins; the second gets a version conflict. The loser reloads the stream, re-applies business rules against the new state, and either retries or returns an error. Keeping aggregates small reduces conflicts.`]})}),`
`,t.jsxs(s,{q:`Replaying thousands of events is slow. What do you do?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshots`}),`: periodically store the computed state at version N, then load the snapshot plus only newer events. Snapshots are a disposable cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smaller aggregates / streams`}),`: split long-lived entities by period (account per month, with a closing balance event carrying state forward).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache`}),` hot aggregates in memory with their version, and verify on append through the expected version check.`]}),`
`]}),t.jsx(n.p,{children:`Most aggregates have tens of events and need none of this.`})]}),`
`,t.jsx(s,{q:`How do you evolve event schemas when old events can never change?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Make `,t.jsx(n.strong,{children:`additive`}),` changes with optional fields and tolerant readers.`]}),`
`,t.jsxs(n.li,{children:[`For breaking changes, introduce a `,t.jsx(n.strong,{children:`new event type or version`}),` and keep handling the old one.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`upcasters`}),`: functions on the read path that convert v1 events into the v2 shape before the aggregate or projector sees them.`]}),`
`,t.jsxs(n.li,{children:[`As a last resort, migrate by `,t.jsx(n.strong,{children:`copying and transforming`}),` into a new stream or store.`]}),`
`,t.jsx(n.li,{children:`Use schemas and a registry for events shared across services.`}),`
`]})}),`
`,t.jsxs(s,{q:`The user saves a change, refreshes and does not see it. How do you fix this in a CQRS system?`,children:[t.jsx(n.p,{children:`That is read-model lag. Options:`}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The command returns the `,t.jsx(n.strong,{children:`new stream version or global position`}),`; the query API waits until the projection checkpoint passes it (with a timeout).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimistic UI`}),`: show the client's own change immediately.`]}),`
`,t.jsxs(n.li,{children:[`For the entity just changed, `,t.jsx(n.strong,{children:`read from the write side`}),` once.`]}),`
`,t.jsx(n.li,{children:`Make projections faster (fewer hops, inline projection for that one critical view).`}),`
`]}),t.jsx(n.p,{children:`Explain that some lag is inherent and the UX should be designed for it.`})]}),`
`,t.jsx(s,{q:`How do you reliably publish events to other services from an event-sourced or CQRS system?`,children:t.jsxs(n.p,{children:[`Avoid dual writes. In an `,t.jsx(n.strong,{children:`event-sourced`}),` service, run a relay with a `,t.jsx(n.strong,{children:`catch-up subscription`}),` on the event store that publishes to Kafka and stores its checkpoint; delivery is at-least-once, so consumers dedupe by event ID. In a `,t.jsx(n.strong,{children:`state-stored`}),` service, use the `,t.jsx(n.strong,{children:`transactional outbox`}),`: write state and an outbox row in one transaction, then publish via polling or Debezium CDC. Publish stable integration events rather than raw internal domain events.`]})}),`
`,t.jsx(s,{q:`When would you not use event sourcing?`,children:t.jsx(n.p,{children:`For simple CRUD domains without audit or history needs, when the team lacks experience and the deadline is tight, when nearly every read must be strongly consistent with the last write, or when operations regularly span many aggregates. It also complicates hard deletion of personal data. Use it for the core domain that clearly benefits, such as ledgers, orders or bookings, not for every service.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Event sourcing = `,t.jsx(n.strong,{children:`events are the truth, state is derived`}),`; CQRS = `,t.jsx(n.strong,{children:`separate write and read models`}),`. In interviews, cover append-only streams with expected-version concurrency, rebuilding state and snapshots, async idempotent projections with checkpoints, eventual consistency and how to hide it, the outbox or subscription relay for publishing, upcasting for schema changes, and when the pattern is overkill.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};