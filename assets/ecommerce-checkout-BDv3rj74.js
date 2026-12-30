import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design an E-commerce Checkout`,summary:`A full system design walkthrough for checkout: cart, pricing and promotions, inventory reservation with TTL, orders, payments with idempotency keys and webhooks, sagas with compensation and flash sales.`,level:`Advanced`,tags:[`HLD`,`checkout`,`e-commerce`,`saga`,`idempotency`,`inventory`,`payments`,`webhooks`,`flash sale`,`Redis`,`Kafka`,`outbox`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Checkout turns a cart into a paid order across several services that each own their data: `,t.jsx(n.strong,{children:`pricing, inventory, orders and payments`}),`. There is no single database transaction across them, so the design uses a `,t.jsx(n.strong,{children:`saga`}),`: reserve stock with a `,t.jsx(n.strong,{children:`TTL`}),`, create the order, charge through a payment provider with an `,t.jsx(n.strong,{children:`idempotency key`}),`, confirm via `,t.jsx(n.strong,{children:`webhooks`}),`, and run `,t.jsx(n.strong,{children:`compensating actions`}),` if any step fails. Flash sales add one more layer: a `,t.jsx(n.strong,{children:`queue and token gate`}),` in front, and an `,t.jsx(n.strong,{children:`atomic counter`}),` for scarce stock.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Checkout`}),` is the flow from "Place order" to "Order confirmed": validate the cart, compute the final price (tax, shipping, discounts), hold the stock, take payment, and record the order. It is the part of an online shop where bugs cost real money: overselling stock, double-charging cards, or losing paid orders.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Users add and remove items in a `,t.jsx(n.strong,{children:`cart`}),` (guest and logged-in, merged at login).`]}),`
`,t.jsxs(n.li,{children:[`Checkout computes `,t.jsx(n.strong,{children:`price, tax, shipping and promotions`}),` (coupon codes, automatic discounts).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inventory is reserved`}),` while the user pays, and released if they do not finish.`]}),`
`,t.jsxs(n.li,{children:[`Payment via a `,t.jsx(n.strong,{children:`payment service provider (PSP)`}),` such as Stripe or Adyen: cards, wallets, 3-D Secure, and async methods (UPI, bank transfer).`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`order`}),` is created with a clear state (pending payment, paid, fulfilling, shipped, cancelled, refunded).`]}),`
`,t.jsx(n.li,{children:`Confirmation email and events for fulfilment, analytics and loyalty.`}),`
`,t.jsxs(n.li,{children:[`Support `,t.jsx(n.strong,{children:`flash sales`}),`: a limited quantity of an item at a fixed time with huge demand.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness first`}),`: never oversell scarce stock, never charge twice, never lose a paid order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent`}),` endpoints: mobile and browser retries are normal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkout latency`}),`: p99 under 2 s excluding the user's 3-D Secure step.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: 99.99% for checkout; downtime is direct revenue loss.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Elastic`}),` for peaks: Black Friday or a flash sale can be 10x to 100x normal traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auditable`}),`: every money movement and state change is recorded.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 50M daily active users, 10M orders per day, 3 items per order, 10 cart operations per order, and a flash sale where 2M users try to buy 10K units at 12:00.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Orders`}),t.jsx(n.td,{children:`10M / 86,400 s`}),t.jsx(n.td,{children:`about 115 per second average, peak 10x: about 1,200 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cart writes`}),t.jsx(n.td,{children:`10M x 10`}),t.jsx(n.td,{children:`about 100M per day, about 1,200 per second average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment calls`}),t.jsx(n.td,{children:`about 1.2 per order (retries, 3DS)`}),t.jsx(n.td,{children:`about 140 per second average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory reservations`}),t.jsx(n.td,{children:`10M x 3 items`}),t.jsx(n.td,{children:`about 30M per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order storage`}),t.jsx(n.td,{children:`10M x 5 KB (items, address, prices, events)`}),t.jsx(n.td,{children:`about 50 GB per day, about 18 TB per year`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flash sale burst`}),t.jsx(n.td,{children:`2M users in about 10 s`}),t.jsxs(n.td,{children:[`about `,t.jsx(n.strong,{children:`200K requests per second`}),` for one SKU`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flash sale winners`}),t.jsx(n.td,{children:`10K units`}),t.jsx(n.td,{children:`99.5% of users must get a fast, polite "sold out"`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~1.2K/s`,label:`peak orders on a normal busy day`},{value:`~200K/s`,label:`flash sale burst on a single SKU`},{value:`10 to 15 min`,label:`typical inventory reservation TTL`},{value:`24 h+`,label:`how long to keep idempotency keys`},{value:`~18 TB/yr`,label:`order data before replication`}]}),`
`,t.jsxs(n.p,{children:[`Normal checkout load is modest. The two hard parts are `,t.jsx(n.strong,{children:`correctness across services`}),` and the `,t.jsx(n.strong,{children:`flash sale spike on a single row`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Cart
POST   /v1/carts/{cartId}/items        { "sku": "SKU-123", "qty": 2 }
PATCH  /v1/carts/{cartId}/items/{sku}  { "qty": 1 }
GET    /v1/carts/{cartId}

# Price preview (no side effects)
POST /v1/checkout/quote
{ "cartId": "c_9", "shippingAddressId": "addr_4", "promoCodes": ["WINTER10"] }
200 OK
{ "quoteId": "q_5", "subtotal": 279800, "discount": 27980, "tax": 45324,
  "shipping": 0, "total": 297144, "currency": "INR", "expiresAt": "2026-12-30T10:15:00Z" }

# Place order (starts the saga)
POST /v1/checkout
Idempotency-Key: 3f2a7c1e-8d4b-4c55-9e0a-1b2c3d4e5f60
{ "quoteId": "q_5", "paymentMethodId": "pm_card_visa" }
202 Accepted
{ "orderId": "ord_1", "state": "PENDING_PAYMENT",
  "payment": { "clientSecret": "pi_3_secret_...", "nextAction": "3ds_redirect" } }

GET /v1/orders/{orderId}            -> state polled or pushed to the client

# PSP to us (server to server, signed)
POST /webhooks/psp
Stripe-Signature: t=...,v1=...
{ "type": "payment_intent.succeeded", "data": { "id": "pi_3", "metadata": { "orderId": "ord_1" } } }
200 OK
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`quote`}),` is `,t.jsx(n.strong,{children:`pure`}),`: it never reserves or charges, so it can be called on every cart change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`POST /v1/checkout`}),` requires an `,t.jsx(n.strong,{children:`Idempotency-Key`}),`. The server stores key, request hash and response; a retry with the same key returns the stored response instead of starting a second saga.`]}),`
`,t.jsxs(n.li,{children:[`The response is `,t.jsx(n.strong,{children:`202`}),`: payment may need a 3-D Secure challenge or an async method, so the final state comes later.`]}),`
`,t.jsxs(n.li,{children:[`Webhooks are `,t.jsx(n.strong,{children:`verified by signature`}),`, and handled idempotently by event id, because PSPs retry them.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Service`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Main tables`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cart`}),t.jsx(n.td,{children:`Redis plus DynamoDB or Cassandra`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`cart(cart_id, user_id, items, updated_at)`})}),t.jsx(n.td,{children:`High churn, TTL for abandoned guest carts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pricing and promotions`}),t.jsx(n.td,{children:`PostgreSQL plus cache`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`promotions`}),`, `,t.jsx(n.code,{children:`coupon_redemptions(code, user_id, order_id)`})]}),t.jsx(n.td,{children:`Rules engine; redemptions counted atomically`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory`}),t.jsx(n.td,{children:`PostgreSQL (sharded by SKU) plus Redis for hot SKUs`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`stock(sku, warehouse, on_hand, reserved)`}),`, `,t.jsx(n.code,{children:`reservations(id, sku, qty, order_id, expires_at, status)`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`available = on_hand - reserved`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Orders`}),t.jsx(n.td,{children:`PostgreSQL (sharded by user or order id)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`orders`}),`, `,t.jsx(n.code,{children:`order_items`}),`, `,t.jsx(n.code,{children:`order_events`}),`, `,t.jsx(n.code,{children:`outbox`})]}),t.jsx(n.td,{children:`Source of truth for order state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments`}),t.jsx(n.td,{children:`PostgreSQL, append-only`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`payments(id, order_id, psp_ref, status, amount)`}),`, `,t.jsx(n.code,{children:`idempotency_keys`}),`, `,t.jsx(n.code,{children:`ledger_entries`})]}),t.jsx(n.td,{children:`Double-entry ledger`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Events`}),t.jsx(n.td,{children:`Kafka`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`order-events`}),`, `,t.jsx(n.code,{children:`payment-events`}),`, `,t.jsx(n.code,{children:`inventory-events`})]}),t.jsx(n.td,{children:`Fan out to fulfilment, email, analytics`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Table: reservations
  reservation_id  string   PK
  order_id        string
  sku             string
  qty             int
  status          enum     HELD | COMMITTED | RELEASED
  expires_at      timestamp  (now + 15 min)

Reserve (single SQL statement, no oversell):
  UPDATE stock SET reserved = reserved + :qty
  WHERE sku = :sku AND on_hand - reserved >= :qty;   -- 0 rows = out of stock

Table: idempotency_keys
  key            string   PK
  request_hash   string   reject if same key, different body
  response       json     replayed on retry
  created_at     timestamp  (kept 24 h or more)
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Checkout orchestrator runs the saga; each service owns its data; events flow through Kafka
flowchart LR
  U([Shopper]) --> CDN["CDN / edge"]
  CDN --> GW["API gateway · auth, rate limit"]
  GW --> CART["Cart service"]
  GW --> CO["Checkout orchestrator · saga"]
  CART --> CDB[("Cart store · Redis + DynamoDB")]
  CO --> PRICE["Pricing and promotions"]
  CO --> INV["Inventory service"]
  CO --> ORD["Order service"]
  CO --> PAY["Payment service"]
  INV --> IDB[("Inventory DB")]
  INV --> IR[("Redis · hot SKU counters")]
  ORD --> ODB[("Orders DB + outbox")]
  PAY --> PDB[("Payments DB + ledger")]
  PAY --> PSP["PSP · Stripe / Adyen"]
  PSP -- "signed webhooks" --> WH["Webhook receiver"]
  WH --> PAY
  ODB -- "outbox relay" --> K[["Kafka"]]
  K --> FUL["Fulfilment / WMS"]
  K --> NOTIF["Email and push"]
  K --> AN["Analytics"]
  SWEEP["Reservation sweeper"] -.-> INV
  WR["Waiting room / queue"] -.-> GW
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`checkout orchestrator`}),` is a small stateful workflow (a saga): it calls each service in order and knows the compensating action for each step. It can be built on a durable workflow engine (Temporal, AWS Step Functions) or a state table plus workers.`]}),`
`,t.jsxs(n.li,{children:[`Each service writes its own DB and publishes events through an `,t.jsx(n.strong,{children:`outbox`}),` so a DB commit and its event never disagree.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`waiting room`}),` is switched on only for flash sales.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-happy-path-checkout`,children:`Step 6: Happy path checkout`}),`
`,t.jsx(c,{title:`Checkout: quote, reserve, order, pay, confirm`,height:380,nodes:[{id:`web`,label:`Browser`,sub:`shopper`,x:9,y:50,kind:`client`},{id:`co`,label:`Checkout`,sub:`saga orchestrator`,x:32,y:50,kind:`service`},{id:`price`,label:`Pricing`,sub:`promotions`,x:56,y:14,kind:`service`},{id:`inv`,label:`Inventory`,sub:`PostgreSQL`,x:84,y:14,kind:`db`},{id:`ord`,label:`Order service`,sub:`orders + outbox`,x:56,y:86,kind:`service`},{id:`psp`,label:`PSP`,sub:`Stripe`,x:84,y:60,kind:`external`}],steps:[{from:`web`,to:`co`,label:`POST /v1/checkout (Idem-Key k1)`,detail:`The server records the idempotency key first. A double click or a retry after a timeout will replay the same answer.`},{from:`co`,to:`price`,label:`ValidateQuote(q_5)`,detail:`The quote is re-checked: prices, tax and the WINTER10 coupon must still be valid and the coupon is marked as redeemed for this order.`},{from:`price`,to:`co`,label:`total=2971.44 INR, valid`,tone:`ok`,detail:`The final amount is fixed. From now on everyone uses this number, never a recomputed one.`},{from:`co`,to:`inv`,label:`Reserve SKU-123 x2 ttl=15m`,detail:`One conditional UPDATE moves 2 units from available to reserved and writes a reservation row with an expiry.`},{from:`inv`,to:`co`,label:`reservation r_8 HELD`,tone:`ok`,detail:`Stock is held for this shopper only. Other shoppers now see 2 fewer units available.`},{from:`co`,to:`ord`,label:`CreateOrder ord_1 PENDING_PAYMENT`,detail:`The order row and an outbox event are written in one local transaction.`},{from:`co`,to:`psp`,label:`POST /v1/payment_intents (Idem ord_1)`,detail:`The payment service creates a payment intent for the exact amount, using the order id as the PSP idempotency key so a retry never creates a second charge.`},{from:`psp`,to:`ord`,label:`webhook payment_intent.succeeded`,tone:`ok`,detail:`After the card (and any 3-D Secure step) succeeds, the PSP calls our webhook. We verify the signature and dedupe on the event id.`},{from:`ord`,to:`inv`,label:`Commit r_8`,detail:`The order moves to PAID and the reservation is committed: reserved stock becomes sold stock. An OrderPaid event goes to Kafka.`},{from:`co`,to:`web`,label:`order ord_1 CONFIRMED`,tone:`ok`,detail:`The browser, polling or subscribed to updates, shows the confirmation. Email and fulfilment run from the Kafka event.`}]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-the-checkout-saga`,children:`Step 7: Deep dive: the checkout saga`}),`
`,t.jsxs(n.p,{children:[`A single ACID transaction across pricing, inventory, orders and an external PSP is impossible (the PSP is not your database) and two-phase commit across microservices would lock rows and couple availability. A `,t.jsx(n.strong,{children:`saga`}),` is a sequence of local transactions, each with a `,t.jsx(n.strong,{children:`compensating action`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Forward steps left to right; dotted arrows are compensations run in reverse on failure
flowchart LR
  S1["1 · Redeem coupon"] --> S2["2 · Reserve stock"]
  S2 --> S3["3 · Create order PENDING"]
  S3 --> S4["4 · Authorize or charge payment"]
  S4 --> S5["5 · Commit stock, order PAID"]
  S4 -. fails .-> C3["Cancel order"]
  C3 -.-> C2["Release reservation"]
  C2 -.-> C1["Un-redeem coupon"]
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Step`}),t.jsx(n.th,{children:`Forward action`}),t.jsx(n.th,{children:`Compensation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Promotions`}),t.jsx(n.td,{children:`Record coupon redemption for this order`}),t.jsx(n.td,{children:`Delete redemption (coupon usable again)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory`}),t.jsx(n.td,{children:`Reserve qty with TTL`}),t.jsx(n.td,{children:`Release reservation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order`}),t.jsx(n.td,{children:`Create order PENDING_PAYMENT`}),t.jsx(n.td,{children:`Mark CANCELLED with reason`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment`}),t.jsx(n.td,{children:`Authorize or capture`}),t.jsx(n.td,{children:`Void authorization or refund`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fulfilment`}),t.jsx(n.td,{children:`Create shipment request`}),t.jsx(n.td,{children:`Cancel shipment, or return flow if already shipped`})]})]})]}),`
`,t.jsx(n.p,{children:`Rules that make sagas safe:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order the steps so the hardest-to-undo is last.`}),` Charging money is the most expensive to compensate (refunds take days and cost fees), so reserve stock first and charge last.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every step and every compensation is idempotent.`}),` The orchestrator may retry any call after a crash; "release r_8" twice must be harmless.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persist saga state`}),` after each step (or use a durable workflow engine) so a crashed orchestrator resumes where it stopped.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orchestration vs choreography`}),`: an orchestrator that calls services is easier to reason about and monitor for checkout. Choreography (each service reacts to events) avoids a central component but makes the overall flow hard to follow and debug.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorize, then capture`}),`: for physical goods, authorize at checkout and capture at shipment. A failed shipment then needs only a void, not a refund.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-payment-failure-and-compensation`,children:`Step 8: Payment failure and compensation`}),`
`,t.jsx(c,{title:`Card declined: compensate in reverse order`,height:380,nodes:[{id:`web`,label:`Browser`,sub:`shopper`,x:9,y:50,kind:`client`},{id:`co`,label:`Checkout`,sub:`saga orchestrator`,x:32,y:50,kind:`service`},{id:`price`,label:`Pricing`,sub:`promotions`,x:56,y:14,kind:`service`},{id:`inv`,label:`Inventory`,sub:`PostgreSQL`,x:84,y:14,kind:`db`},{id:`ord`,label:`Order service`,sub:`orders + outbox`,x:56,y:86,kind:`service`},{id:`psp`,label:`PSP`,sub:`Stripe`,x:84,y:60,kind:`external`}],steps:[{from:`co`,to:`psp`,label:`POST /v1/payment_intents/pi_3/confirm`,detail:`Coupon, reservation and a pending order already exist. Now the card is charged.`},{from:`psp`,to:`co`,label:`402 card_declined`,tone:`bad`,detail:`The issuer declined. This is a business failure, not a technical one, so retrying the same card is pointless.`},{from:`co`,to:`web`,label:`payment failed: try another card`,tone:`warn`,detail:`The shopper gets a few minutes to retry with a different method while the reservation is still held.`},{from:`co`,to:`co`,label:`wait: no retry before timeout`,tone:`warn`,detail:`The saga waits on a durable timer. The shopper closes the tab, so the payment window ends.`},{from:`co`,to:`ord`,label:`Cancel ord_1 reason=PAYMENT_FAILED`,detail:`Compensation starts with the last completed step. The order becomes CANCELLED and an OrderCancelled event is written to the outbox.`},{from:`co`,to:`inv`,label:`Release r_8`,detail:`Reserved units go back to available stock. The call is idempotent: releasing an already released reservation is a no-op.`},{from:`inv`,to:`co`,label:`released, available +2`,tone:`ok`,detail:`Other shoppers can now buy those 2 units.`},{from:`co`,to:`price`,label:`UnredeemCoupon WINTER10 ord_1`,detail:`The single-use coupon becomes valid again for this shopper.`},{from:`inv`,to:`inv`,label:`sweeper: expires_at passed`,tone:`warn`,detail:`Safety net: if the orchestrator itself had crashed, a sweeper job releases any HELD reservation past its TTL.`}]}),`
`,t.jsx(n.h3,{id:`webhooks-and-unknown-outcomes`,children:`Webhooks and unknown outcomes`}),`
`,t.jsxs(n.p,{children:[`The dangerous case is not a clean decline but a `,t.jsx(n.strong,{children:`timeout`}),`: you do not know whether the charge happened.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never assume failure on timeout.`}),` Retry the same call with the `,t.jsx(n.strong,{children:`same idempotency key`}),` (the PSP returns the original result), or query the payment status by id.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhooks are the source of truth`}),` for async methods and 3-D Secure. Handle them idempotently: store the PSP event id with a unique constraint and ignore duplicates; events can arrive out of order, so only move the payment state forward.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Late success after cancel`}),`: if a `,t.jsx(n.code,{children:`payment_intent.succeeded`}),` webhook arrives for an order already cancelled (the shopper paid in another tab after the timer fired), either re-reserve and complete the order if stock is still there, or `,t.jsx(n.strong,{children:`refund automatically`}),`. Never keep money for a cancelled order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconciliation`}),`: a daily job compares the PSP settlement report with your ledger and flags mismatches.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`@PostMapping("/webhooks/psp")
public ResponseEntity<Void> onWebhook(@RequestBody String body,
                                      @RequestHeader("Stripe-Signature") String sig) {
    Event event = verifier.verify(body, sig);          // throws if signature invalid
    if (!processedEvents.insertIfAbsent(event.id())) { // unique constraint on event id
        return ResponseEntity.ok().build();            // duplicate delivery: already handled
    }
    switch (event.type()) {
        case "payment_intent.succeeded" -> payments.markSucceeded(event.paymentId());
        case "payment_intent.payment_failed" -> payments.markFailed(event.paymentId());
        default -> { }
    }
    return ResponseEntity.ok().build();                // 2xx fast; heavy work goes async
}
`})}),`
`,t.jsx(n.h2,{id:`step-9-order-state-machine`,children:`Step 9: Order state machine`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Only forward transitions; each is a conditional update on the order row
stateDiagram-v2
  [*] --> Created
  Created --> PendingPayment: stock reserved
  PendingPayment --> Paid: payment succeeded webhook
  PendingPayment --> PaymentFailed: declined or timeout
  PaymentFailed --> PendingPayment: shopper retries
  PaymentFailed --> Cancelled: retry window over
  PendingPayment --> Cancelled: reservation expired
  Paid --> Fulfilling: sent to warehouse
  Fulfilling --> Shipped: carrier pickup
  Shipped --> Delivered: proof of delivery
  Paid --> Refunded: cancelled before shipping
  Delivered --> Returned: return accepted
  Returned --> Refunded: refund issued
  Cancelled --> [*]
  Refunded --> [*]
  Delivered --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Each transition is `,t.jsx(n.code,{children:`UPDATE orders SET state = 'PAID', version = version + 1 WHERE id = ? AND state = 'PENDING_PAYMENT'`}),`, plus an `,t.jsx(n.code,{children:`order_events`}),` row and an outbox message in the same transaction. Illegal transitions (for example PAID back to PENDING_PAYMENT from a stale webhook) affect zero rows and are ignored.`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-inventory-reservation`,children:`Step 10: Deep dive: inventory reservation`}),`
`,t.jsxs(n.p,{children:[`Two goals pull against each other: `,t.jsx(n.strong,{children:`never oversell`}),` and `,t.jsx(n.strong,{children:`do not lock stock away`}),` from real buyers.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reserve at checkout, not at add-to-cart.`}),` Carts are often abandoned; reserving there would lock stock for hours. Show "only 3 left" from the available count, but only promise it at checkout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atomic conditional update`}),`: `,t.jsx(n.code,{children:`UPDATE stock SET reserved = reserved + 2 WHERE sku = ? AND on_hand - reserved >= 2`}),`. The database serialises updates on the row; zero rows updated means out of stock. No read-then-write race.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TTL`}),`: each reservation has `,t.jsx(n.code,{children:`expires_at`}),` (10 to 15 minutes, longer for async payment methods). A sweeper or a delayed message releases expired holds. Committing a reservation checks it is still HELD, so an expired hold cannot be committed after its stock was resold.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-warehouse`}),`: reserve against a specific warehouse chosen by a sourcing rule (nearest with stock), or against a network-wide pool with warehouse assignment later.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot rows`}),`: a popular SKU becomes one hot row. For normal popularity, row locks in PostgreSQL handle thousands of updates per second. For flash sales, move the counter to Redis (next section) or split stock into `,t.jsx(n.strong,{children:`N sub-buckets`}),` (10 rows of 1,000 units) and pick a bucket at random.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-flash-sales`,children:`Step 11: Deep dive: flash sales`}),`
`,t.jsx(n.p,{children:`10K units, 2M people, one moment. If every request hits the inventory DB, it falls over and everyone gets errors, including the would-be winners.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Shed load at every layer; only token holders reach checkout
flowchart LR
  U([2M shoppers]) --> CDN["CDN · static sale page"]
  CDN --> WR["Waiting room · virtual queue"]
  WR -- "admit N per second" --> GW["API gateway · per-user rate limit"]
  GW --> TOK["Token service · Redis DECR"]
  TOK -- "token issued" --> CO["Checkout · normal saga"]
  TOK -- "stock 0" --> SO["Sold out page · cached"]
  CO --> INV["Inventory DB · final reservation"]
`})}),`
`,t.jsx(n.p,{children:`Layers of defence:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static first`}),`: the sale page, product images and countdown come from the CDN. Nothing personalised before the sale opens.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waiting room`}),`: a virtual queue (Cloudflare Waiting Room, Queue-it, or your own) admits users at a rate the backend can handle and shows everyone else their position. Assign queue positions randomly at the start time to remove the advantage of bots refreshing early.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token gating`}),`: admitted users ask for a `,t.jsx(n.strong,{children:`purchase token`}),`. The token service holds the stock counter in Redis and decrements it atomically. 10K tokens exist; request 10,001 gets "sold out" from memory in a millisecond.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkout with a token`}),`: only token holders enter the normal saga. The DB now sees about 10K reservations instead of 2M attempts. Tokens expire (say 5 minutes) and return to the pool if unused.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limits and bot defence`}),`: one token per account, payment method and device; CAPTCHA or proof-of-work in the queue; rate limits per IP and user.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-lua`,children:`-- KEYS[1] = stock:SKU-123   KEYS[2] = buyers:SKU-123   ARGV[1] = userId
-- Atomic in Redis: one token per user, never below zero
if redis.call('SISMEMBER', KEYS[2], ARGV[1]) == 1 then
  return -2                     -- already has a token
end
local left = tonumber(redis.call('GET', KEYS[1]) or '0')
if left <= 0 then
  return -1                     -- sold out
end
redis.call('DECR', KEYS[1])
redis.call('SADD', KEYS[2], ARGV[1])
return left - 1                 -- remaining stock
`})}),`
`,t.jsxs(n.p,{children:[`A plain `,t.jsx(n.code,{children:`DECR`}),` that returns a negative number (then `,t.jsx(n.code,{children:`INCR`}),` back) also works, but the Lua script makes "check, decrement, record the buyer" one atomic step. Redis is the `,t.jsx(n.strong,{children:`gate`}),`, not the source of truth: the inventory DB still does the conditional reservation, so a Redis failover can at worst admit a few extra users who then get "sold out" at checkout, never an oversell.`]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cart`}),`: key-value by cart id, Redis in front of a durable store; scales linearly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pricing`}),`: promotions rules cached in memory per pricing node; coupon redemption counters are the only contended writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inventory`}),`: shard by SKU; hot SKUs use Redis gating or sub-bucket rows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orders and payments`}),`: shard by order id or user id; each saga step is a single-row local transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PSP limits`}),`: providers have rate limits and latency; use connection pools, timeouts, and a second PSP for failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events`}),`: outbox relay or change data capture (Debezium) into Kafka; consumers (email, fulfilment, analytics) scale independently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Peak events`}),`: load-test at several times expected peak, pre-warm caches and autoscaling, freeze deployments, and turn on the waiting room automatically above a traffic threshold.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client retries POST /checkout`}),t.jsx(n.td,{children:`Duplicate orders or charges`}),t.jsx(n.td,{children:`Idempotency key stored with response; PSP idempotency key per order`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP timeout`}),t.jsx(n.td,{children:`Unknown payment outcome`}),t.jsx(n.td,{children:`Retry with same key or query status; webhook decides; never assume failure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhook delivered twice or out of order`}),t.jsx(n.td,{children:`Double processing, state regressions`}),t.jsx(n.td,{children:`Dedupe on event id; forward-only state transitions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Orchestrator crashes mid-saga`}),t.jsx(n.td,{children:`Stock held, order stuck pending`}),t.jsx(n.td,{children:`Durable saga state, resume on restart; reservation TTL sweeper`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory DB hot row`}),t.jsx(n.td,{children:`Timeouts during a sale`}),t.jsx(n.td,{children:`Redis token gate, sub-bucket rows, waiting room`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis gate lost on failover`}),t.jsx(n.td,{children:`A few extra users admitted`}),t.jsx(n.td,{children:`DB conditional reservation is final; they see sold out`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka down`}),t.jsx(n.td,{children:`Confirmation email and fulfilment delayed`}),t.jsx(n.td,{children:`Outbox keeps events in the DB until the relay catches up`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP outage`}),t.jsx(n.td,{children:`Payments fail`}),t.jsx(n.td,{children:`Fail over to a second PSP for new payments; queue and retry captures`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Late payment after cancel`}),t.jsx(n.td,{children:`Money taken for a cancelled order`}),t.jsx(n.td,{children:`Auto re-reserve or auto refund, plus daily reconciliation`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cross-service consistency`}),t.jsx(n.td,{children:`Orchestrated saga with compensations`}),t.jsx(n.td,{children:`2PC couples availability and is impossible with an external PSP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`When to reserve stock`}),t.jsx(n.td,{children:`At checkout with a TTL`}),t.jsx(n.td,{children:`At add-to-cart locks stock in abandoned carts; at payment risks overselling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment confirmation`}),t.jsx(n.td,{children:`Webhooks plus status polling`}),t.jsx(n.td,{children:`Trusting only the synchronous response misses 3DS and async methods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate protection`}),t.jsx(n.td,{children:`Idempotency keys at API and PSP`}),t.jsx(n.td,{children:`Client-side "disable button" alone fails on network retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flash sale gate`}),t.jsx(n.td,{children:`Waiting room plus Redis atomic tokens`}),t.jsx(n.td,{children:`Letting all traffic hit the DB causes total failure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Events`}),t.jsx(n.td,{children:`Transactional outbox to Kafka`}),t.jsx(n.td,{children:`Dual writes (DB then Kafka) can lose or invent events`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Capture timing`}),t.jsx(n.td,{children:`Authorize at checkout, capture at shipment`}),t.jsx(n.td,{children:`Immediate capture means refunds instead of cheap voids`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`No overselling: stock changes are atomic conditional updates with a TTL`,`No double charges: idempotency at every hop, webhooks deduplicated`,`Each service owns its data and scales on its own`,`Flash sales are absorbed at the edge and in memory, away from the database`],cons:[`Sagas are eventually consistent: an order can be pending for minutes`,`Every step needs a compensating action, which is real extra code and testing`,`Many components: orchestrator, sweeper, outbox relay, waiting room`,`Reservations reduce visible stock while shoppers are paying`]}),`
`,t.jsx(n.h2,{id:`how-real-companies-do-it`,children:`How real companies do it`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` popularised the `,t.jsx(n.strong,{children:`Idempotency-Key`}),` header: a repeated request with the same key returns the original result, and keys are kept for at least 24 hours. Its PaymentIntents API plus signed webhooks is the standard pattern for 3-D Secure and async payments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon`}),` has long described its service-oriented architecture in which ordering, inventory and payment are separate services that communicate asynchronously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alibaba`}),` reported a peak of about `,t.jsx(n.strong,{children:`583,000 orders per second`}),` during the 2020 Singles' Day festival, handled with heavy pre-scaling, queueing and stock gating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shopify`}),` handles flash-sale traffic for merchants with a checkout queue that throttles shoppers into checkout during spikes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ticketmaster`}),` uses a virtual waiting room and verified-fan presale tokens for high-demand ticket drops, the same token-gating idea.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution engines`}),` (Temporal, AWS Step Functions, Restate) are now a common way to write checkout sagas as plain code, with retries, timers and compensation handled by the engine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed waiting rooms`}),` (Cloudflare Waiting Room, Queue-it, AWS virtual waiting room solution) are a standard part of launch-day playbooks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network tokens and passkeys`}),`: card networks' tokenised credentials and passkey-based authentication raise approval rates and reduce 3-D Secure friction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time payment rails`}),` such as UPI and Pix make async, push-based payments normal, so webhook-driven order confirmation is required, not optional.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic checkout`}),`: payment networks and PSPs are launching APIs for AI agents to buy on a user's behalf, which raises new questions about consent, limits and idempotency.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`restaurant takeaway counter`}),`. You pick items (cart), the cashier tells you the total with today's discount (pricing), the kitchen sets your portion aside under a timer (reservation with TTL), and you pay at the card machine (PSP). If the card fails and you walk away, the kitchen puts your portion back and the discount voucher is returned (compensation). On a free-pizza day, a doorman lets people in a few at a time and hands out numbered tickets until the pizzas run out (waiting room and token gate).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why use a saga instead of a distributed transaction for checkout?`,children:t.jsxs(n.p,{children:[`Checkout spans services with separate databases and an `,t.jsx(n.strong,{children:`external payment provider`}),` that cannot take part in your transaction. Two-phase commit would need every participant to support it, hold locks across network calls, and block if the coordinator fails, coupling the availability of all services. A `,t.jsx(n.strong,{children:`saga`}),` runs a local transaction per step and defines a `,t.jsx(n.strong,{children:`compensating action`}),` for each (release stock, cancel order, refund). You accept eventual consistency for a short window in exchange for availability and independence. Order steps so the hardest to undo (charging money) comes last, and make every step and compensation idempotent.`]})}),`
`,t.jsx(s,{q:`How do you prevent a customer from being charged twice?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The client sends an `,t.jsx(n.strong,{children:`Idempotency-Key`}),` with `,t.jsx(n.code,{children:`POST /checkout`}),`; the server stores key, request hash and response, and replays the response for retries.`]}),`
`,t.jsx(n.li,{children:`The payment service calls the PSP with its own idempotency key derived from the order id, so even internal retries return the original charge.`}),`
`,t.jsx(n.li,{children:`Webhooks are deduplicated on the PSP event id with a unique constraint.`}),`
`,t.jsx(n.li,{children:`On a timeout, never retry with a new key; retry with the same key or query the payment status.`}),`
`,t.jsxs(n.li,{children:[`A daily `,t.jsx(n.strong,{children:`reconciliation`}),` against the PSP settlement report catches anything that slipped through, with automatic refunds.`]}),`
`]})}),`
`,t.jsx(s,{q:`When and how do you reserve inventory?`,children:t.jsxs(n.p,{children:[`Reserve at `,t.jsx(n.strong,{children:`checkout`}),`, not at add-to-cart, so abandoned carts do not lock stock. Use one atomic conditional update (`,t.jsx(n.code,{children:`reserved = reserved + qty WHERE on_hand - reserved >= qty`}),`); zero rows updated means out of stock, so there is no read-then-write race. Store a reservation row with a `,t.jsx(n.strong,{children:`TTL`}),` (10 to 15 minutes, longer for async payments). Commit it when payment succeeds; release it on failure, cancel or expiry via a sweeper or delayed message. Commit must check the reservation is still HELD so an expired hold cannot be sold twice.`]})}),`
`,t.jsx(s,{q:`How would you handle a flash sale of 10,000 units with 2 million shoppers?`,children:t.jsxs(n.p,{children:[`Shed load at every layer. Serve the sale page from the CDN. Put a `,t.jsx(n.strong,{children:`virtual waiting room`}),` in front that admits users at a controlled rate, with randomised positions at start time. Admitted users request a `,t.jsx(n.strong,{children:`purchase token`}),` from a service holding the stock counter in Redis, decremented atomically (Lua script, one token per user). Requests after zero get a cached sold-out response. Only token holders enter the normal checkout saga, where the database reservation is the final guard against oversell. Tokens expire and return to the pool if unused. Add bot defences and per-account limits.`]})}),`
`,t.jsx(s,{q:`The payment call to the PSP timed out. What do you do?`,children:t.jsxs(n.p,{children:[`Treat the outcome as `,t.jsx(n.strong,{children:`unknown`}),`, not failed. Keep the order in PENDING_PAYMENT and the stock reserved. Retry the same request with the `,t.jsx(n.strong,{children:`same idempotency key`}),` so the PSP returns the original result, or fetch the payment intent by id. Meanwhile, the PSP webhook will report the final state. If the order is cancelled by its timer and a success arrives later, either complete it (re-reserve if possible) or refund automatically. Reconciliation catches any remaining mismatch.`]})}),`
`,t.jsx(s,{q:`Orchestration or choreography for the checkout saga?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Orchestration`}),`: a checkout orchestrator calls pricing, inventory, orders and payment in order and runs compensations. The flow is explicit in one place, easy to monitor and change, and timeouts are simple. The orchestrator must be durable (workflow engine or state table). `,t.jsx(n.strong,{children:`Choreography`}),`: services react to each other's events (OrderCreated triggers reserve, StockReserved triggers payment). No central component, but the flow is spread across services, hard to debug and prone to event cycles. For checkout, with strict ordering and money, orchestration is the usual choice; choreography suits the downstream fan-out (email, analytics, loyalty).`]})}),`
`,t.jsx(s,{q:`How do you publish order events reliably to Kafka?`,children:t.jsxs(n.p,{children:[`Avoid dual writes (write DB, then publish), which lose events if the service crashes in between. Use the `,t.jsx(n.strong,{children:`transactional outbox`}),`: write the order change and an outbox row in the same local transaction, then a relay (poller or change data capture such as Debezium) publishes outbox rows to Kafka and marks them sent. Delivery is at-least-once, so consumers must be idempotent, deduplicating by event id. Partition by order id to keep each order's events in order.`]})}),`
`,t.jsx(s,{q:`How do you apply promotions and coupons correctly under concurrency?`,children:t.jsxs(n.p,{children:[`Compute prices in a dedicated `,t.jsx(n.strong,{children:`pricing service`}),` with a rules engine, and return a `,t.jsx(n.strong,{children:`quote`}),` with an expiry that checkout must use, so the charged amount equals what the user saw. For limited coupons (first 1,000 uses, one per user), record the redemption atomically: a unique constraint on code and user, and a conditional counter update for the global cap. Redemption is a saga step with a compensation (un-redeem on cancel). Re-validate the quote at checkout because promotions can end or stock prices can change.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Checkout = `,t.jsx(n.strong,{children:`a saga across inventory, orders and payments, made safe by idempotency and compensations`}),`. In interviews: reserve stock at checkout with an atomic conditional update and a TTL, charge last with a PSP idempotency key, trust signed and deduplicated webhooks, compensate in reverse order, publish events with an outbox, and protect flash sales with a waiting room and an atomic Redis token gate in front of the database.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};