import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Idempotency`,summary:`Make retries safe: doing the same operation twice has the same effect as doing it once.`,level:`Intermediate`,tags:[`idempotency key`,`retries`,`Stripe`,`deduplication`,`exactly-once`,`upsert`,`at-least-once`],order:8};function r(e){let n={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An operation is `,t.jsx(n.strong,{children:`idempotent`}),` if running it once or many times leaves the system in the same state. Networks lose replies, so clients and brokers retry; idempotency is what stops a retry from charging a card twice. The common recipe: the client sends a unique `,t.jsx(n.strong,{children:`idempotency key`}),`, the server stores the result under that key, and any repeat gets the stored result instead of a second execution.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Formally, `,t.jsx(n.code,{children:`f(f(x)) = f(x)`}),`. In distributed systems it means: `,t.jsx(n.strong,{children:`the side effects of a request happen at most once, no matter how many times the request is delivered.`}),` The response may be replayed, but the work is not redone.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`SET balance = 100`}),` is idempotent. Run it five times, the balance is still 100.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`balance = balance + 10`}),` is `,t.jsx(n.strong,{children:`not`}),` idempotent. Five runs add 50.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`DELETE /orders/42`}),` is idempotent in effect. The first call deletes, later calls find nothing to delete (they may return 404, but the state is the same).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsx(n.p,{children:`A client that sends a request and gets no answer cannot tell which of three things happened:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`The request never reached the server.`}),`
`,t.jsx(n.li,{children:`The server processed it, but crashed before replying.`}),`
`,t.jsx(n.li,{children:`The server processed it and replied, but the reply was lost.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`The only safe move is to `,t.jsx(n.strong,{children:`retry`}),`, and retries are only safe if the operation is idempotent. The same is true inside the system: message brokers like Kafka, SQS and RabbitMQ deliver `,t.jsx(n.strong,{children:`at least once`}),`, so every consumer must expect duplicates.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Why retries without idempotency double-charge
sequenceDiagram
  autonumber
  participant C as Client
  participant S as Payment API
  participant P as Card network
  C->>S: POST /payments amount=50
  S->>P: Charge 50
  P-->>S: Approved
  S--xC: 201 Created (lost, client times out)
  C->>S: POST /payments amount=50 (retry)
  S->>P: Charge 50 again
  Note over C,P: Customer charged twice
`})}),`
`,t.jsx(n.h2,{id:`idempotent-http-methods`,children:`Idempotent HTTP methods`}),`
`,t.jsx(n.p,{children:`HTTP (RFC 9110) defines which methods are idempotent by contract.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Method`}),t.jsx(n.th,{children:`Safe (no state change)`}),t.jsx(n.th,{children:`Idempotent`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`GET`}),`, `,t.jsx(n.code,{children:`HEAD`}),`, `,t.jsx(n.code,{children:`OPTIONS`})]}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Read only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PUT`})}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Replaces the whole resource with the given body`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DELETE`})}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Second call finds nothing; status may differ, state does not`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`POST`})}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`No`})}),t.jsx(n.td,{children:`Creates something new each time; needs an idempotency key`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PATCH`})}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Not guaranteed`}),t.jsxs(n.td,{children:[`Idempotent only if the patch is absolute (`,t.jsx(n.code,{children:`set status=paid`}),`), not relative (`,t.jsx(n.code,{children:`increment count`}),`)`]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Proxies, load balancers and HTTP clients may automatically retry idempotent methods. They should never blindly retry a `,t.jsx(n.code,{children:`POST`}),`.`]}),`
`,t.jsx(n.h2,{id:`idempotency-keys`,children:`Idempotency keys`}),`
`,t.jsxs(n.p,{children:[`For non-idempotent operations like "create a payment", the client makes the request idempotent by attaching a unique key. Stripe popularised this with the `,t.jsx(n.code,{children:`Idempotency-Key`}),` header:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/payment_intents HTTP/1.1
Idempotency-Key: 7f3c9a2e-4b1d-4e8a-9f0b-2c6d1e5a8b3f
Content-Type: application/x-www-form-urlencoded

amount=5000&currency=usd
`})}),`
`,t.jsx(n.p,{children:`Rules that make this work:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`client generates`}),` the key (usually a UUID v4) once per logical operation, and reuses it on every retry of that operation. A new operation gets a new key.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`server stores`}),` the key together with a fingerprint of the request and the final response.`]}),`
`,t.jsxs(n.li,{children:[`A repeat with the same key and same body returns the `,t.jsx(n.strong,{children:`stored response`}),`, flagged as a replay. A repeat with the same key and a `,t.jsx(n.strong,{children:`different body`}),` is rejected (Stripe returns an error), because it is almost certainly a client bug.`]}),`
`,t.jsxs(n.li,{children:[`Keys `,t.jsx(n.strong,{children:`expire`}),` after a TTL. Stripe documents that keys can be pruned after at least 24 hours. After expiry, the same key is treated as new.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`server-side-flow`,children:`Server-side flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Server logic for an Idempotency-Key request
flowchart TD
  A["Request with Idempotency-Key"] --> B{"Key exists?"}
  B -- no --> C["Insert key, status = in_progress"]
  C --> D["Execute operation"]
  D --> E["Store status code + body, status = completed"]
  E --> F["Return response"]
  B -- "yes, completed" --> G{"Same request fingerprint?"}
  G -- yes --> H["Return stored response"]
  G -- no --> I["422 key reused with different params"]
  B -- "yes, in_progress" --> J["409 Conflict, retry later"]
`})}),`
`,t.jsx(n.h3,{id:`handling-concurrent-duplicates`,children:`Handling concurrent duplicates`}),`
`,t.jsxs(n.p,{children:[`Two copies of the same request can arrive at the same moment, on different servers. A plain "check, then insert" has a race: both see "no key" and both charge. Fix it by making the `,t.jsx(n.strong,{children:`database enforce uniqueness`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`CREATE TABLE idempotency_keys (
  key            TEXT        NOT NULL,
  user_id        BIGINT      NOT NULL,
  request_hash   TEXT        NOT NULL,
  status         TEXT        NOT NULL DEFAULT 'in_progress',
  response_code  INT,
  response_body  JSONB,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, key)          -- scope keys per user/account
);

-- Exactly one request wins this insert; the other gets 0 rows back.
INSERT INTO idempotency_keys (key, user_id, request_hash)
VALUES ($1, $2, $3)
ON CONFLICT (user_id, key) DO NOTHING
RETURNING key;

-- Clean-up job: drop keys older than the retention window.
DELETE FROM idempotency_keys WHERE created_at < now() - interval '24 hours';
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`async function createPayment(req, res) {
  const key = req.header('Idempotency-Key');
  const hash = sha256(JSON.stringify(req.body));

  const won = await db.query(INSERT_KEY_SQL, [key, req.user.id, hash]);
  if (won.rowCount === 0) {
    const row = await db.one('SELECT * FROM idempotency_keys WHERE user_id=$1 AND key=$2', [req.user.id, key]);
    if (row.request_hash !== hash) return res.status(422).json({ error: 'key reused with different body' });
    if (row.status === 'in_progress') return res.status(409).json({ error: 'request in progress' });
    return res.status(row.response_code).set('Idempotent-Replayed', 'true').json(row.response_body);
  }

  const charge = await psp.charge(req.body, { idempotencyKey: key }); // pass the key downstream too
  const body = { id: charge.id, status: 'succeeded' };
  await db.query(
    "UPDATE idempotency_keys SET status='completed', response_code=201, response_body=$3 WHERE user_id=$1 AND key=$2",
    [req.user.id, key, body],
  );
  return res.status(201).json(body);
}
`})}),`
`,t.jsxs(n.p,{children:[`Other ways to get the same guarantee: Redis `,t.jsx(n.code,{children:`SET key value NX PX 86400000`}),` as the lock (fast, but you lose it if Redis loses data), or a row lock with `,t.jsx(n.code,{children:`SELECT ... FOR UPDATE`}),`. A key stuck in `,t.jsx(n.code,{children:`in_progress`}),` after a crash needs a recovery rule: let it expire after a short lease, or record progress steps ("recovery points", as Stripe's engineering blog describes) so a retry can resume.`]}),`
`,t.jsx(s,{title:`Payment retry with the same Idempotency-Key`,height:320,nodes:[{id:`client`,label:`Checkout app`,sub:`mobile client`,x:9,y:50,kind:`client`},{id:`api`,label:`Payment API`,sub:`Node.js`,x:36,y:50,kind:`service`},{id:`keys`,label:`idempotency_keys`,sub:`PostgreSQL`,x:64,y:18,kind:`db`},{id:`psp`,label:`Card processor`,sub:`Stripe`,x:64,y:82,kind:`external`}],steps:[{from:`client`,to:`api`,label:`POST /payments Idempotency-Key: k7f3`,detail:`The app generates a UUID for this checkout and sends it with the first attempt.`},{from:`api`,to:`keys`,label:`INSERT k7f3 status=in_progress`,detail:`The insert succeeds because the key is new. The primary key guarantees only one request can ever win this row.`},{from:`api`,to:`psp`,label:`charge 50.00 USD (key k7f3)`,detail:`The API passes the same key to the processor, so the downstream call is idempotent too.`},{from:`psp`,to:`api`,label:`approved ch_91`,tone:`ok`,detail:`The card is charged once.`},{from:`api`,to:`keys`,label:`UPDATE k7f3 completed, 201, body`,detail:`The final status code and response body are saved under the key before replying.`},{from:`api`,to:`client`,label:`201 Created (lost in transit)`,tone:`bad`,detail:`The phone switches from Wi-Fi to cellular and the reply never arrives. The app times out and does not know if it paid.`},{from:`client`,to:`api`,label:`retry POST same key k7f3`,detail:`After a backoff, the app retries with the identical key and body.`},{from:`api`,to:`keys`,label:`INSERT k7f3 → conflict`,tone:`warn`,detail:`The insert hits the unique constraint, so the API reads the existing row instead. It is completed and the body hash matches.`},{from:`keys`,to:`api`,label:`stored 201 + body`,detail:`The original response is loaded. The card processor is not called again.`},{from:`api`,to:`client`,label:`201 Created, Idempotent-Replayed`,tone:`ok`,detail:`The app gets the same answer as the first attempt. One charge, one order.`}]}),`
`,t.jsx(n.h2,{id:`idempotent-consumers`,children:`Idempotent consumers`}),`
`,t.jsxs(n.p,{children:[`Message brokers redeliver when a consumer crashes before acknowledging, when a visibility timeout expires, or after a consumer-group rebalance. The consumer must turn `,t.jsx(n.strong,{children:`at-least-once delivery`}),` into `,t.jsx(n.strong,{children:`effectively-once processing`}),`.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Dedupe table (inbox pattern):`}),` record the message id in the same transaction as the business change.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`BEGIN;
INSERT INTO processed_messages (consumer, message_id)
VALUES ('billing', 'evt_123')
ON CONFLICT DO NOTHING;            -- 0 rows inserted means duplicate: skip and ack
UPDATE accounts SET balance = balance - 50 WHERE id = 7;
COMMIT;
`})}),`
`,t.jsx(n.p,{children:`Because both writes commit together, a crash either leaves both or neither. If the message comes back, the insert finds the id and the handler skips the work.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Idempotent consumer: dedupe and side effect in one transaction
sequenceDiagram
  autonumber
  participant B as Broker
  participant W as Consumer
  participant D as Database
  B->>W: deliver evt_123
  W->>D: BEGIN, insert evt_123 into processed_messages
  W->>D: apply business change, COMMIT
  W--xB: ack lost (consumer crashes)
  B->>W: redeliver evt_123
  W->>D: insert evt_123 conflicts
  Note over W,D: Already processed, skip side effect
  W->>B: ack
`})}),`
`,t.jsx(n.p,{children:`Things to get right:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`stable id from the producer`}),` (event id, order id plus event type), not a broker delivery tag that changes on redelivery.`]}),`
`,t.jsx(n.li,{children:`Keep the dedupe window at least as long as the longest possible redelivery delay. Old ids can be pruned after that.`}),`
`,t.jsxs(n.li,{children:[`Side effects outside your database (emails, third-party APIs) cannot join the transaction. Pass an idempotency key to them, or use the `,t.jsx(n.strong,{children:`outbox pattern`}),` so the external call is driven from a committed record.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`natural-idempotency`,children:`Natural idempotency`}),`
`,t.jsx(n.p,{children:`Often the cheapest fix is to design the operation so a repeat is harmless, with no extra key store.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`Example`}),t.jsx(n.th,{children:`Why it is idempotent`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Absolute writes`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`UPDATE orders SET status='shipped' WHERE id=42`})}),t.jsx(n.td,{children:`Setting a value twice gives the same value`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upsert`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`INSERT ... ON CONFLICT (id) DO UPDATE`}),`, DynamoDB `,t.jsx(n.code,{children:`PutItem`})]}),t.jsx(n.td,{children:`Same id always maps to one row`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client-chosen ids`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`PUT /orders/ord_8f2`}),` with an id the client generated`]}),t.jsx(n.td,{children:`A retry targets the same resource instead of creating a new one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conditional writes`}),t.jsxs(n.td,{children:[`DynamoDB `,t.jsx(n.code,{children:`ConditionExpression`}),`, S3 `,t.jsx(n.code,{children:`If-None-Match: *`})]}),t.jsx(n.td,{children:`Second write fails the condition and changes nothing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Version checks`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`UPDATE ... SET qty=9, version=4 WHERE id=1 AND version=3`})}),t.jsx(n.td,{children:`Optimistic concurrency: only the first update matches`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State machines`}),t.jsxs(n.td,{children:[`Allow `,t.jsx(n.code,{children:`pending → paid`}),` only from `,t.jsx(n.code,{children:`pending`})]}),t.jsx(n.td,{children:`A duplicate "mark paid" event finds the order already paid`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Relative operations like `,t.jsx(n.code,{children:`balance = balance + 10`}),`, `,t.jsx(n.code,{children:`INCR`}),`, or "append to list" are the ones that need a dedupe step.`]}),`
`,t.jsx(n.h2,{id:`the-exactly-once-illusion`,children:`The exactly-once illusion`}),`
`,t.jsxs(n.p,{children:[`True exactly-once `,t.jsx(n.strong,{children:`delivery`}),` over an unreliable network is impossible: the sender can never be sure the receiver got the message without an acknowledgement, and the acknowledgement can be lost too. What systems actually provide is:`]}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`exactly-once effect = at-least-once delivery + idempotent processing`})}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Retries give at-least-once; dedupe turns it into exactly-once effect
flowchart LR
  P["Producer retries until acked"] -->|"at-least-once"| B[("Broker")]
  B -->|"may redeliver"| C["Consumer"]
  C --> X{"Seen message id?"}
  X -- yes --> S["Skip, ack"]
  X -- no --> A["Apply + record id atomically"]
`})}),`
`,t.jsxs(n.p,{children:[`Kafka's "exactly-once semantics" is a real example: the `,t.jsx(n.strong,{children:`idempotent producer`}),` (sequence numbers per partition so the broker drops duplicate writes) plus `,t.jsx(n.strong,{children:`transactions`}),` that commit output records and consumer offsets atomically. It holds only within Kafka. The moment you write to an external database, you need idempotency there too.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Makes retries, timeouts and redelivery safe, so clients can retry aggressively`,`Lets you use cheap at-least-once messaging instead of hard coordination`,`Protects against double clicks, mobile network flaps and proxy retries`,`Simplifies recovery: replaying a log or a queue does not corrupt state`],cons:[`Extra storage and a write on every request for the key table`,`Concurrency edge cases (in-progress keys, crashes mid-operation) are subtle`,`TTL is a trade-off: too short lets late retries double-execute, too long costs storage`,`External side effects need their own idempotency support downstream`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Require an idempotency key on every `,t.jsx(n.strong,{children:`mutating, non-idempotent`}),` endpoint that moves money or creates resources.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope keys`}),` per account or API key, so two customers cannot collide.`]}),`
`,t.jsxs(n.li,{children:[`Store a `,t.jsx(n.strong,{children:`request fingerprint`}),` and reject reuse of a key with a different body.`]}),`
`,t.jsxs(n.li,{children:[`Return the `,t.jsx(n.strong,{children:`same status code and body`}),` on replay, and mark it (for example an `,t.jsx(n.code,{children:`Idempotent-Replayed: true`}),` header).`]}),`
`,t.jsxs(n.li,{children:[`Do not cache transient failures like `,t.jsx(n.code,{children:`500`}),` or `,t.jsx(n.code,{children:`503`}),` as the final answer if the operation did not run; let the retry try again.`]}),`
`,t.jsx(n.li,{children:`Propagate the key to downstream services and payment processors.`}),`
`,t.jsxs(n.li,{children:[`Pair idempotency with `,t.jsx(n.strong,{children:`retries using exponential backoff and jitter`}),`, so retries do not cause a thundering herd.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),`: every `,t.jsx(n.code,{children:`POST`}),` accepts an `,t.jsx(n.code,{children:`Idempotency-Key`}),` header; replays return the saved response, including saved errors from the first attempt.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),`: many APIs take a `,t.jsx(n.code,{children:`ClientToken`}),` (EC2 `,t.jsx(n.code,{children:`RunInstances`}),`) or `,t.jsx(n.code,{children:`ClientRequestToken`}),` so a retried call does not launch twice. SQS FIFO queues drop messages with the same deduplication id within a 5-minute window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),`: the idempotent producer is on by default since Kafka 3.0, preventing duplicate writes from producer retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PayPal, Adyen, Square`}),`: all expose request-id or idempotency-key headers on payment APIs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standard header`}),`: the IETF HTTPAPI working group has been drafting `,t.jsx(n.code,{children:`The Idempotency-Key HTTP Header Field`}),`, aiming to standardise the header name, error responses and key semantics that Stripe-style APIs already use.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution`}),` engines (Temporal, Restate, DBOS, AWS Step Functions) grew fast in 2024 to 2026. They replay workflow code after failures, so they push developers to make every activity or side effect idempotent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Built-in helpers`}),`: Powertools for AWS Lambda ships an idempotency utility (Python, TypeScript, Java, .NET) backed by DynamoDB, so functions retried by Lambda do not repeat work.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0`}),` (2025) carries work on stronger transaction safety (KIP-890) that hardens the exactly-once path against zombie or hanging transactions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SQL support`}),`: PostgreSQL 17 (2024) added `,t.jsx(n.code,{children:`RETURNING`}),` to `,t.jsx(n.code,{children:`MERGE`}),`, making single-statement upserts that report what happened easier to write.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Idempotency`}),t.jsx(n.th,{children:`Deduplication`}),t.jsx(n.th,{children:`Exactly-once delivery`}),t.jsx(n.th,{children:`Distributed transaction`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Goal`}),t.jsx(n.td,{children:`Repeats have no extra effect`}),t.jsx(n.td,{children:`Drop repeated messages`}),t.jsx(n.td,{children:`Each message delivered once`}),t.jsx(n.td,{children:`All-or-nothing across systems`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Where`}),t.jsx(n.td,{children:`API or handler logic`}),t.jsx(n.td,{children:`Broker or consumer`}),t.jsx(n.td,{children:`Transport layer`}),t.jsx(n.td,{children:`Coordinator (2PC)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Achievable?`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Yes, within a window`}),t.jsx(n.td,{children:`Not over an unreliable network`}),t.jsx(n.td,{children:`Yes, but slow and blocking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical tool`}),t.jsx(n.td,{children:`Idempotency key, upsert`}),t.jsx(n.td,{children:`SQS FIFO dedupe id, inbox table`}),t.jsx(n.td,{children:`Approximated by Kafka EOS`}),t.jsx(n.td,{children:`XA, 2PC, sagas instead`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`lift call button`}),`: pressing it ten times does not send ten lifts. The first press registers the request, and every later press sees "already called" and does nothing. An idempotency key is the button's memory of that first press, and the TTL is how long the button stays lit.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`What is idempotency and why is it critical in distributed systems?`,children:t.jsx(n.p,{children:`An operation is idempotent if applying it many times has the same effect as applying it once. It matters because networks and processes fail in ways that leave the caller unsure whether a request ran. The only safe response to that uncertainty is a retry, and retries are only safe when the operation is idempotent. Brokers also deliver at least once, so consumers see duplicates as a normal event, not an error.`})}),`
`,t.jsx(o,{q:`Which HTTP methods are idempotent, and is DELETE really idempotent if the second call returns 404?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`GET`}),`, `,t.jsx(n.code,{children:`HEAD`}),`, `,t.jsx(n.code,{children:`OPTIONS`}),`, `,t.jsx(n.code,{children:`PUT`}),` and `,t.jsx(n.code,{children:`DELETE`}),` are idempotent by spec; `,t.jsx(n.code,{children:`POST`}),` is not, and `,t.jsx(n.code,{children:`PATCH`}),` is not guaranteed. Idempotency is about `,t.jsx(n.strong,{children:`server state`}),`, not the response. After the first `,t.jsx(n.code,{children:`DELETE`}),` the resource is gone; the second call returns 404 but changes nothing, so the state is the same. That is still idempotent.`]})}),`
`,t.jsx(o,{q:`Design an idempotency-key mechanism for a payment API.`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Client generates a UUID per logical payment and sends it in `,t.jsx(n.code,{children:`Idempotency-Key`}),` on every attempt.`]}),`
`,t.jsxs(n.li,{children:[`Server inserts `,t.jsx(n.code,{children:`(account_id, key, request_hash, status=in_progress)`}),` with a unique constraint. Only one concurrent request wins.`]}),`
`,t.jsx(n.li,{children:`Winner executes the charge, passing the key to the processor, then stores the status code and body and marks the key completed.`}),`
`,t.jsx(n.li,{children:`Losers or later retries read the row: completed with matching hash returns the stored response; different hash returns 422; in progress returns 409 so the client backs off.`}),`
`,t.jsx(n.li,{children:`Keys expire after a retention window (Stripe uses at least 24 hours). Handle crashes mid-operation with a lease on in-progress keys or recorded recovery points.`}),`
`]})}),`
`,t.jsx(o,{q:`How do you handle two identical requests that arrive at the same time on different servers?`,children:t.jsxs(n.p,{children:[`Do not rely on "read, then write" in application code, which races. Make the store decide atomically: a `,t.jsx(n.strong,{children:`unique constraint`}),` with `,t.jsx(n.code,{children:`INSERT ... ON CONFLICT DO NOTHING`}),`, Redis `,t.jsx(n.code,{children:`SET NX`}),`, or a DynamoDB conditional put `,t.jsx(n.code,{children:`attribute_not_exists(pk)`}),`. Exactly one request creates the key and does the work; the other sees the conflict and either waits, returns 409, or returns the stored result once it is complete.`]})}),`
`,t.jsxs(o,{q:`Is exactly-once delivery possible? How does Kafka claim exactly-once semantics?`,children:[t.jsxs(n.p,{children:[`Exactly-once `,t.jsx(n.strong,{children:`delivery`}),` over a lossy network is not possible, because acknowledgements can be lost and the sender must either retry (risking duplicates) or not (risking loss). Systems provide an exactly-once `,t.jsx(n.strong,{children:`effect`}),` by combining at-least-once delivery with idempotent processing.`]}),t.jsx(n.p,{children:`Kafka does this with an idempotent producer (producer id plus per-partition sequence numbers, so the broker drops duplicate appends) and transactions that atomically commit output records and consumer offsets. It is exactly-once only for read-process-write inside Kafka; external sinks need their own idempotency or two-phase commit support.`})]}),`
`,t.jsx(o,{q:`How do you make a message consumer idempotent?`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Use a stable business id from the producer (event id), not a broker delivery tag.`}),`
`,t.jsxs(n.li,{children:[`In the same database transaction as the business change, insert the id into a `,t.jsx(n.code,{children:`processed_messages`}),` table with a unique constraint. If the insert conflicts, skip and ack.`]}),`
`,t.jsx(n.li,{children:`Prefer naturally idempotent writes where possible: upserts, absolute sets, version-checked updates, state-machine transitions.`}),`
`,t.jsx(n.li,{children:`For external side effects, pass an idempotency key downstream or drive them through an outbox.`}),`
`,t.jsx(n.li,{children:`Keep dedupe records at least as long as the maximum redelivery delay.`}),`
`]})}),`
`,t.jsx(o,{q:`What TTL should idempotency keys have, and what happens after it expires?`,children:t.jsx(n.p,{children:`Long enough to cover every realistic retry: client retry budgets, offline mobile clients, and queued jobs. 24 hours to a few days is common for payment APIs. After expiry the server forgets the key, so a retry with that key would execute again. That is why clients should give up or reconcile (look up the order status) after their retry window, instead of retrying forever.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Retries are unavoidable, so duplicates are unavoidable. Idempotency makes them harmless. In interviews: name the ambiguity of a timeout, propose an `,t.jsx(n.strong,{children:`idempotency key with a unique constraint and stored response`}),`, cover `,t.jsx(n.strong,{children:`concurrent duplicates and TTL`}),`, and say clearly that exactly-once is `,t.jsx(n.strong,{children:`at-least-once plus idempotency`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};