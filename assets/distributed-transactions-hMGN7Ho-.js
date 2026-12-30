import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Distributed Transactions: 2PC & Sagas`,summary:`How to keep data consistent when one business action touches several databases or services: two-phase commit, sagas, outbox and durable workflows.`,level:`Advanced`,tags:[`2PC`,`3PC`,`XA`,`saga`,`compensation`,`outbox`,`CDC`,`TCC`,`Temporal`,`Debezium`],order:12};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A database transaction only protects data inside `,t.jsx(n.strong,{children:`one`}),` database. When an action spans several services, you either use `,t.jsx(n.strong,{children:`two-phase commit`}),` (2PC), which gives real atomicity but blocks and couples everyone, or a `,t.jsx(n.strong,{children:`saga`}),`, a series of local transactions where each step has a `,t.jsx(n.strong,{children:`compensating action`}),` that undoes it if a later step fails. Most microservice systems use sagas, made reliable with the `,t.jsx(n.strong,{children:`outbox pattern`}),` and often run on a `,t.jsx(n.strong,{children:`durable execution`}),` engine such as Temporal.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`distributed transaction`}),` is a unit of work that changes data in more than one independent resource (two databases, a database and a message broker, or several services) and should either fully happen or not happen at all.`]}),`
`,t.jsx(n.h2,{id:`why-local-transactions-do-not-span-services`,children:`Why local transactions do not span services`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each service owns its own database. `,t.jsx(n.code,{children:`BEGIN ... COMMIT`}),` in the orders database knows nothing about the payments database.`]}),`
`,t.jsx(n.li,{children:`Calling another service over HTTP inside your transaction does not make its write part of yours. If you roll back, the other service has already committed.`}),`
`,t.jsxs(n.li,{children:[`Classic bug, the `,t.jsx(n.strong,{children:`dual write`}),`: save the order, then publish `,t.jsx(n.code,{children:`OrderCreated`}),` to Kafka. If the process crashes between the two, the database and the event stream disagree forever.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The dual-write problem: two systems, no shared transaction
sequenceDiagram
  autonumber
  participant S as Order service
  participant DB as Orders DB
  participant K as Kafka
  S->>DB: INSERT order 42, COMMIT
  DB-->>S: OK
  Note over S: process crashes here
  S--xK: publish OrderCreated (never sent)
  Note over DB,K: order exists, but no event: payment never starts
`})}),`
`,t.jsx(n.h2,{id:`two-phase-commit-2pc`,children:`Two-phase commit (2PC)`}),`
`,t.jsxs(n.p,{children:[`One `,t.jsx(n.strong,{children:`coordinator`}),` (transaction manager) and several `,t.jsx(n.strong,{children:`participants`}),` (resource managers, usually databases).`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Phase 1, prepare (voting)`}),`: the coordinator sends `,t.jsx(n.code,{children:`PREPARE`}),` to every participant. Each one writes everything it needs to a durable log, keeps its locks, and votes `,t.jsx(n.code,{children:`YES`}),` (I can commit no matter what) or `,t.jsx(n.code,{children:`NO`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Phase 2, commit`}),`: if all voted yes, the coordinator durably logs `,t.jsx(n.code,{children:`COMMIT`}),` and tells everyone to commit. If anyone voted no or timed out, it logs `,t.jsx(n.code,{children:`ABORT`}),` and tells everyone to roll back.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The moment the coordinator writes the decision to its log is the `,t.jsx(n.strong,{children:`commit point`}),`. Before that, it may abort; after that, the transaction must commit.`]}),`
`,t.jsx(n.h3,{id:`the-blocking-problem`,children:`The blocking problem`}),`
`,t.jsxs(n.p,{children:[`After a participant votes `,t.jsx(n.code,{children:`YES`}),` it has given up the right to decide alone. If the coordinator then crashes, the participant is `,t.jsx(n.strong,{children:`in doubt`}),`: it cannot commit (others may have aborted) and cannot abort (others may have committed). It must hold its row locks until the coordinator recovers. That is why 2PC is called a `,t.jsx(n.strong,{children:`blocking`}),` protocol.`]}),`
`,t.jsx(c,{title:`2PC with a coordinator crash after the commit decision`,height:340,nodes:[{id:`log`,label:`Coordinator log`,sub:`durable disk`,x:12,y:50,kind:`db`},{id:`coord`,label:`Coordinator`,sub:`transaction manager`,x:42,y:50,kind:`service`},{id:`pa`,label:`Orders DB`,sub:`participant A`,x:82,y:20,kind:`db`},{id:`pb`,label:`Payments DB`,sub:`participant B`,x:82,y:80,kind:`db`}],steps:[{from:`coord`,to:`pa`,label:`PREPARE T42`,detail:`Phase 1 starts. The coordinator asks the orders database whether it can commit its part of transaction T42.`},{from:`pa`,to:`coord`,label:`VOTE YES (locks held)`,tone:`ok`,detail:`Orders DB writes a prepare record to its own log and keeps the row locks. From now on it cannot decide alone.`},{from:`coord`,to:`pb`,label:`PREPARE T42`,detail:`The same question goes to the payments database.`},{from:`pb`,to:`coord`,label:`VOTE YES (locks held)`,tone:`ok`,detail:`Payments DB also prepares and votes yes. All votes are in.`},{from:`coord`,to:`log`,label:`force-write COMMIT T42`,detail:`The commit point. The decision is on durable disk before anyone is told, so it survives a crash.`},{from:`coord`,to:`pa`,label:`COMMIT T42`,tone:`ok`,detail:`Phase 2. Orders DB commits, releases its locks and acknowledges.`},{from:`coord`,to:`coord`,label:`crash before telling B`,tone:`bad`,detail:`The coordinator process dies before sending the commit to payments.`},{from:`pb`,to:`pb`,label:`in doubt: rows stay locked`,tone:`bad`,detail:`Payments DB voted yes, so it must wait. Other transactions that touch these rows block. This is the 2PC blocking problem.`},{from:`coord`,to:`log`,label:`recover: read COMMIT T42`,tone:`warn`,detail:`The coordinator restarts and replays its log. It finds T42 was decided as commit but not fully acknowledged.`},{from:`coord`,to:`pb`,label:`COMMIT T42`,tone:`ok`,detail:`It resends the decision. Payments DB commits and releases its locks. Both sides agree again, but only after the outage.`}]}),`
`,t.jsx(n.h3,{id:`three-phase-commit-3pc-briefly`,children:`Three-phase commit (3PC), briefly`}),`
`,t.jsxs(n.p,{children:[`3PC adds a `,t.jsx(n.strong,{children:`pre-commit`}),` phase between voting and committing, so participants know the decision is going to be commit before anyone actually commits. With bounded network delays and no partitions, participants can finish without the coordinator. Real networks do partition, so 3PC can still end up inconsistent, and it adds another round trip. It is mostly a textbook topic; real systems instead make the coordinator highly available by replicating its log with Paxos or Raft (as Spanner does).`]}),`
`,t.jsx(n.h3,{id:`xa`,children:`XA`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`XA`}),` is the X/Open standard interface for 2PC between a transaction manager and resource managers. Java uses it through JTA; databases expose it via commands such as `,t.jsx(n.code,{children:`XA START`}),`, `,t.jsx(n.code,{children:`XA PREPARE`}),` (MySQL) or `,t.jsx(n.code,{children:`PREPARE TRANSACTION`}),` (PostgreSQL). Some message brokers support it too (IBM MQ, ActiveMQ). It works, but it is slow, needs every resource to support XA, and leaves in-doubt transactions that operators must clean up. Kafka, most NoSQL stores and most HTTP APIs do not support it.`]}),`
`,t.jsx(n.h2,{id:`sagas`,children:`Sagas`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`saga`}),` splits the business transaction into a sequence of `,t.jsx(n.strong,{children:`local transactions`}),`, one per service. Each step commits on its own. If a step fails, the saga runs `,t.jsx(n.strong,{children:`compensating transactions`}),` for the steps that already succeeded, in reverse order.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Gives up `,t.jsx(n.strong,{children:`isolation`}),`: other requests can see the intermediate state (an order in `,t.jsx(n.code,{children:`PENDING`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Gives `,t.jsx(n.strong,{children:`eventual consistency`}),` instead of atomic commit.`]}),`
`,t.jsx(n.li,{children:`Never holds locks across services, so it scales and keeps services independent.`}),`
`]}),`
`,t.jsx(n.h3,{id:`orchestration-vs-choreography`,children:`Orchestration vs choreography`}),`
`,t.jsx(i,{items:[{title:`Orchestration`,tagline:`A central coordinator tells each service what to do`,points:[`Flow lives in one place, easy to read and change`,`Easy to see the state of each saga`,`Orchestrator is extra infrastructure`,`Tools: Temporal, AWS Step Functions, Camunda, Netflix Conductor`]},{title:`Choreography`,tagline:`Services react to each other’s events`,points:[`No central component, loose coupling`,`Good for short flows with 2 or 3 steps`,`Hard to follow and debug as steps grow`,`Risk of cyclic event dependencies`]}]}),`
`,t.jsx(n.h3,{id:`orchestrated-saga-with-compensation`,children:`Orchestrated saga with compensation`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Inventory fails, so the orchestrator undoes earlier steps in reverse order
sequenceDiagram
  autonumber
  participant O as Saga orchestrator
  participant OS as Order service
  participant P as Payment service
  participant I as Inventory service
  O->>OS: CreateOrder(42) status PENDING
  OS-->>O: created
  O->>P: ChargeCard(42, 59.90 EUR)
  P-->>O: charged, payment id p-981
  O->>I: ReserveStock(42, sku-7, qty 2)
  I-->>O: FAILED out of stock
  Note over O: start compensation in reverse order
  O->>P: RefundPayment(p-981)
  P-->>O: refunded
  O->>OS: CancelOrder(42) status CANCELLED
  OS-->>O: cancelled
`})}),`
`,t.jsx(n.h3,{id:`designing-compensating-actions`,children:`Designing compensating actions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A compensation is a `,t.jsx(n.strong,{children:`new business action`}),`, not a database rollback: a refund, a cancellation email, releasing a reservation.`]}),`
`,t.jsxs(n.li,{children:[`Compensations must be `,t.jsx(n.strong,{children:`idempotent`}),` and `,t.jsx(n.strong,{children:`retryable`}),` forever, because they cannot be allowed to fail permanently.`]}),`
`,t.jsxs(n.li,{children:[`Some actions cannot be undone (an email sent, a parcel shipped). Put them `,t.jsx(n.strong,{children:`last`}),` in the saga (pivot step), or make earlier steps reservations.`]}),`
`,t.jsxs(n.li,{children:[`To reduce anomalies from missing isolation, use `,t.jsx(n.strong,{children:`semantic locks`}),` (status `,t.jsx(n.code,{children:`PENDING`}),` blocks other changes), commutative updates, or re-read values before acting.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`outbox-pattern-and-cdc`,children:`Outbox pattern and CDC`}),`
`,t.jsxs(n.p,{children:[`The outbox solves the dual-write problem: write the business row `,t.jsx(n.strong,{children:`and`}),` the event into the `,t.jsx(n.strong,{children:`same local database transaction`}),`, then publish the event asynchronously.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One local transaction, then change data capture publishes the event
flowchart LR
  S["Order service"] -->|"one txn: INSERT orders + INSERT outbox"| DB[("Orders DB")]
  DB -->|"WAL / binlog"| CDC["Debezium (Kafka Connect)"]
  CDC -->|"OrderCreated"| K[["Kafka topic orders"]]
  K --> P["Payment service"]
  K --> N["Notification service"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polling publisher`}),`: a job reads unsent outbox rows and publishes them. Simple, adds load and latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change data capture (CDC)`}),`: Debezium reads the database log (PostgreSQL WAL, MySQL binlog) and publishes rows from the outbox table. Low latency, no polling.`]}),`
`,t.jsxs(n.li,{children:[`Delivery is `,t.jsx(n.strong,{children:`at least once`}),`, so consumers must be idempotent (store processed event IDs, or use upserts).`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`inbox`}),` pattern is the mirror image on the consumer side: record incoming message IDs in the same transaction as the effect.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`tcc-try-confirm-cancel`,children:`TCC: try, confirm, cancel`}),`
`,t.jsx(n.p,{children:`TCC is a saga variant where each service offers three operations:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Try`}),`: check and `,t.jsx(n.strong,{children:`reserve`}),` resources (hold 2 seats, freeze 50 EUR). Nothing is final yet.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Confirm`}),`: turn the reservation into the real change. Called if every Try succeeded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cancel`}),`: release the reservation. Called if any Try failed or timed out.`]}),`
`]}),`
`,t.jsx(n.p,{children:`It gives better isolation than a plain saga (others see the reservation, not a half-done change) without database-level locks. The cost is that every service has to implement reservations, timeouts and idempotent confirm and cancel. Alibaba's Seata framework supports TCC alongside saga, XA and its own AT mode.`}),`
`,t.jsx(n.h2,{id:`durable-execution`,children:`Durable execution`}),`
`,t.jsxs(n.p,{children:[`Writing an orchestrator by hand means persisting state after every step, retrying, handling timeouts and resuming after crashes. `,t.jsx(n.strong,{children:`Durable execution`}),` engines do this for you: you write the saga as normal code, and the engine records each step's result in an event history so the function can resume exactly where it stopped after any crash.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`// Temporal workflow (TypeScript SDK). Activities are retried automatically.
export async function placeOrder(order: Order): Promise<void> {
  const compensations: Array<() => Promise<void>> = [];
  try {
    await reserveInventory(order);
    compensations.unshift(() => releaseInventory(order));
    await chargePayment(order);
    compensations.unshift(() => refundPayment(order));
    await createShipment(order);
  } catch (err) {
    for (const undo of compensations) await undo();
    throw err;
  }
}
`})}),`
`,t.jsxs(n.p,{children:[`Options: `,t.jsx(n.strong,{children:`Temporal`}),` (and its predecessor Cadence from Uber), `,t.jsx(n.strong,{children:`AWS Step Functions`}),`, `,t.jsx(n.strong,{children:`Azure Durable Functions`}),`, `,t.jsx(n.strong,{children:`Restate`}),`, `,t.jsx(n.strong,{children:`DBOS`}),`, `,t.jsx(n.strong,{children:`Cloudflare Workflows`}),`.`]}),`
`,t.jsx(n.h2,{id:`comparison-table`,children:`Comparison table`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`2PC / XA`}),t.jsx(n.th,{children:`Saga (choreography)`}),t.jsx(n.th,{children:`Saga (orchestration)`}),t.jsx(n.th,{children:`TCC`}),t.jsx(n.th,{children:`Durable execution`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Atomic, strong`}),t.jsx(n.td,{children:`Eventual`}),t.jsx(n.td,{children:`Eventual`}),t.jsx(n.td,{children:`Eventual, with reservations`}),t.jsx(n.td,{children:`Eventual (runs a saga)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Isolation`}),t.jsx(n.td,{children:`Yes (locks)`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Partial (reserved resources)`}),t.jsx(n.td,{children:`No, unless you add it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Locks across services`}),t.jsx(n.td,{children:`Yes, until commit`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Business reservations only`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Coupling`}),t.jsx(n.td,{children:`High, all must support XA`}),t.jsx(n.td,{children:`Low`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Medium`}),t.jsx(n.td,{children:`Medium`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure handling`}),t.jsx(n.td,{children:`Coordinator recovery, in-doubt txns`}),t.jsx(n.td,{children:`Compensating events`}),t.jsx(n.td,{children:`Orchestrator runs compensations`}),t.jsx(n.td,{children:`Cancel calls`}),t.jsx(n.td,{children:`Engine retries and resumes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Two round trips, blocking`}),t.jsx(n.td,{children:`Low per step`}),t.jsx(n.td,{children:`Low per step`}),t.jsx(n.td,{children:`Two calls per service`}),t.jsx(n.td,{children:`Low per step`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical use`}),t.jsx(n.td,{children:`Inside one DB vendor or one cluster`}),t.jsx(n.td,{children:`Short, simple flows`}),t.jsx(n.td,{children:`Long business flows`}),t.jsx(n.td,{children:`Bookings, payments`}),t.jsx(n.td,{children:`Any multi-step workflow`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(o,{pros:[`2PC: true atomicity, simple mental model for developers`,`Sagas: no cross-service locks, services stay independent`,`Outbox: reliable events without distributed transactions`,`Durable execution: saga logic is plain, testable code`],cons:[`2PC: blocking on coordinator failure, slow, needs XA everywhere`,`Sagas: no isolation, intermediate states are visible`,`Compensations are extra business logic that must be designed and tested`,`Everything must be idempotent because retries are everywhere`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`First ask whether the data `,t.jsx(n.strong,{children:`should`}),` be in one service. Redrawing a service boundary often removes the need for a distributed transaction.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`2PC only inside a trusted boundary`}),`: within one database cluster (Spanner, CockroachDB and Postgres-based distributed databases use it internally), not across teams' services.`]}),`
`,t.jsxs(n.li,{children:[`For microservices default to `,t.jsx(n.strong,{children:`orchestrated sagas`}),` with the `,t.jsx(n.strong,{children:`outbox`}),` pattern for events.`]}),`
`,t.jsxs(n.li,{children:[`Give every step and compensation an `,t.jsx(n.strong,{children:`idempotency key`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Model the saga's states explicitly (`,t.jsx(n.code,{children:`PENDING`}),`, `,t.jsx(n.code,{children:`PAID`}),`, `,t.jsx(n.code,{children:`CANCELLED`}),`) so users and support can see what is happening.`]}),`
`,t.jsx(n.li,{children:`Alert on sagas stuck in a state for too long.`}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),`: built Cadence, a durable workflow engine, for long-running flows; Temporal was later forked from it by Cadence's creators.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Spanner`}),`: uses 2PC across shards, but each participant is a Paxos group, so a coordinator failure does not block the way classic 2PC does.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Travel booking`}),`: flight, hotel and car are reserved with TCC-style holds, then confirmed together or released.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`E-commerce checkout`}),`: order, payment and inventory run as an orchestrated saga; a failed stock reservation triggers a refund and a cancelled order.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution has become its own category`}),`: Temporal is widely used for sagas and long workflows, and newer entrants such as Restate and DBOS (which keeps workflow state in Postgres) launched production releases in 2024. Cloudflare added Workflows to its Workers platform.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Debezium 3.0`}),` (2024) moved to Java 17 and continued to expand connectors, keeping CDC the standard way to drive the outbox pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed SQL handles more cases internally`}),`: Spanner, CockroachDB, YugabyteDB and AWS Aurora DSQL run transactions across shards and regions, which lets some teams keep related data in one logical database instead of building a saga.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`2PC`}),` is a wedding: the officiant asks each person "do you?", and only when both say yes does the officiant declare them married. If the officiant faints after both said yes, everyone stands there waiting. A `,t.jsx(n.strong,{children:`saga`}),` is booking a trip yourself: you book the flight, then the hotel; if the hotel is full, you cancel the flight (compensation) and maybe pay a fee, and for a while you held a flight with no hotel.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`How does two-phase commit work, and what is its main weakness?`,children:[t.jsxs(n.p,{children:[`A coordinator sends `,t.jsx(n.code,{children:`PREPARE`}),` to all participants; each makes its changes durable, keeps its locks and votes yes or no. If all vote yes, the coordinator durably logs `,t.jsx(n.code,{children:`COMMIT`}),` and tells everyone to commit; otherwise it logs and sends `,t.jsx(n.code,{children:`ABORT`}),`.`]}),t.jsxs(n.p,{children:[`The main weakness is `,t.jsx(n.strong,{children:`blocking`}),`: a participant that voted yes cannot decide alone. If the coordinator crashes after collecting votes, participants stay in doubt and hold locks until it recovers. It also adds latency and couples all participants to one protocol.`]})]}),`
`,t.jsx(s,{q:`What is a saga and how is it different from 2PC?`,children:t.jsxs(n.p,{children:[`A saga is a sequence of local transactions, each committed on its own, with a `,t.jsx(n.strong,{children:`compensating transaction`}),` for each step to undo it if a later step fails. Unlike 2PC it holds no locks across services and needs no shared protocol, so it scales and tolerates failures better. The price is `,t.jsx(n.strong,{children:`no isolation`}),` (others can see intermediate states) and only eventual consistency, plus the work of writing compensations.`]})}),`
`,t.jsx(s,{q:`Orchestration or choreography for a saga: which would you pick?`,children:t.jsxs(n.p,{children:[`For anything beyond 2 or 3 steps, `,t.jsx(n.strong,{children:`orchestration`}),`: the flow is defined in one place, it is easy to see where each saga is, and compensations are explicit. `,t.jsx(n.strong,{children:`Choreography`}),` (services reacting to events) suits short flows and very loosely coupled teams, but as steps grow it becomes hard to trace who reacts to what and easy to create event cycles. A durable execution engine like Temporal makes orchestration cheap to run.`]})}),`
`,t.jsx(s,{q:`What is the outbox pattern and what problem does it solve?`,children:t.jsxs(n.p,{children:[`It solves the `,t.jsx(n.strong,{children:`dual write`}),` problem: writing to a database and publishing to a broker are two separate systems, so a crash between them leaves them inconsistent. With the outbox, the service writes the business row and an event row into an `,t.jsx(n.code,{children:`outbox`}),` table in `,t.jsx(n.strong,{children:`one local transaction`}),`. A relay (polling job or CDC such as Debezium) publishes the outbox rows to Kafka. Delivery is at least once, so consumers must be idempotent.`]})}),`
`,t.jsx(s,{q:`How do you design a compensating action, and what if a step cannot be undone?`,children:t.jsxs(n.p,{children:[`A compensation is a semantic undo, such as a refund or a released reservation, not a rollback. It must be idempotent and retried until it succeeds. For steps that cannot be undone (sending an email, shipping goods), place them `,t.jsx(n.strong,{children:`after`}),` the last step that can fail, so they only run once the saga is sure to succeed. Earlier steps can be turned into `,t.jsx(n.strong,{children:`reservations`}),` that are cheap to release.`]})}),`
`,t.jsx(s,{q:`What is TCC and when is it better than a plain saga?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Try-Confirm-Cancel`}),`: each service exposes Try (reserve resources), Confirm (make the reservation final) and Cancel (release it). Because resources are reserved rather than changed, other transactions see a hold instead of a half-done change, so isolation is better than a plain saga. It fits bookings, inventory and payments (authorise then capture). It costs more to build because every service needs reservations with timeouts.`]})}),`
`,t.jsx(s,{q:`Your coordinator in 2PC is a single point of failure. How do real systems handle this?`,children:t.jsxs(n.p,{children:[`They make the coordinator's decision log `,t.jsx(n.strong,{children:`replicated`}),`. Spanner, for example, runs each participant and the coordinator as a Paxos group, so if one machine fails another replica already knows the decision and continues. Others use recovery procedures that replay the coordinator log and resend decisions. 3PC was proposed as a fix but is not safe under network partitions, so it is rarely used.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Local transactions stop at the database boundary. Use `,t.jsx(n.strong,{children:`2PC`}),` only inside one trusted system, and use `,t.jsx(n.strong,{children:`sagas with compensations`}),` across services, with the `,t.jsx(n.strong,{children:`outbox`}),` pattern for reliable events and `,t.jsx(n.strong,{children:`idempotency`}),` everywhere. In interviews, draw the compensation path and explain what happens when the coordinator or orchestrator crashes.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};