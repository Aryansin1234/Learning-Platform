import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Payment System`,summary:`A full system design walkthrough for a payment platform: idempotency keys, the payment state machine, PSP integration and webhooks, a double-entry ledger, reconciliation, safe retries, sagas, PCI scope with tokenization and exactly-once effects.`,level:`Advanced`,tags:[`HLD`,`payments`,`idempotency`,`ledger`,`double-entry`,`PSP`,`webhooks`,`reconciliation`,`PCI DSS`,`tokenization`,`saga`,`outbox`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A payment system moves money between parties through external `,t.jsx(n.strong,{children:`payment service providers (PSPs)`}),` and records every movement in an internal `,t.jsx(n.strong,{children:`double-entry ledger`}),`. Correctness beats everything: every request carries an `,t.jsx(n.strong,{children:`idempotency key`}),`, every payment follows a strict `,t.jsx(n.strong,{children:`state machine`}),` with forward-only transitions, PSP calls reuse the same key on retry and treat `,t.jsx(n.strong,{children:`timeouts as unknown`}),`, `,t.jsx(n.strong,{children:`signed webhooks`}),` are the source of truth for final outcomes, and a daily `,t.jsx(n.strong,{children:`reconciliation`}),` against PSP and bank reports catches whatever slipped through. Card numbers never touch your servers thanks to `,t.jsx(n.strong,{children:`tokenization`}),`, which keeps PCI scope small. The goal is not exactly-once delivery, which is impossible, but `,t.jsx(n.strong,{children:`exactly-once effects`}),`: at-least-once messaging plus idempotent processing.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`payment system`}),` accepts money from payers (pay-in), holds and accounts for it, and sends money to payees (pay-out). Here we design the payment platform of a marketplace (think Amazon, Uber or Airbnb): customers pay by card, wallet or bank transfer through one or more PSPs such as Stripe, Adyen or Braintree, the platform keeps a fee, and sellers are paid out to their bank accounts. The platform does not connect to card networks directly; the PSP does that.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pay-in`}),`: charge a customer for an order (cards, wallets, bank transfers, local methods like UPI or Pix), including 3-D Secure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorize and capture`}),` separately (hold now, take later), and `,t.jsx(n.strong,{children:`void`}),` an authorization.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Refunds`}),`, full and partial, and handling of `,t.jsx(n.strong,{children:`chargebacks`}),` (disputes).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pay-out`}),`: transfer seller balances to their bank accounts on a schedule.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ledger`}),`: every money movement recorded with double-entry; balances per seller, per customer and for the platform.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple PSPs`}),` with routing (by method, country, cost) and failover.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconciliation`}),` with PSP reports and bank statements.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notifications`}),` and events for orders, sellers and finance.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness`}),`: never charge twice, never lose a payment, never pay out money that does not exist.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),` on every external and internal call.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auditability`}),`: immutable records, who did what and when, reproducible balances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: 99.99% for the payment API; checkout downtime is lost revenue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: p99 under 1 s for our own processing; PSP and 3-D Secure time is extra.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security and compliance`}),`: PCI DSS, encryption, least privilege, data residency where required.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency`}),`: strong consistency for payment state and ledger writes; eventual is fine for reporting.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Building a card network connection or acquiring bank (we use PSPs).`}),`
`,t.jsx(n.li,{children:`Fraud and risk models in depth (we call a risk service).`}),`
`,t.jsx(n.li,{children:`Tax calculation and invoicing.`}),`
`,t.jsx(n.li,{children:`Currency exchange beyond recording the rate used.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M payments per day, average 3 PSP calls per payment (create, confirm, capture, sometimes 3-D Secure), 3 webhooks per payment, about 4 ledger entries per payment, 1M payouts per day, 2 KB per payment record.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments per second`}),t.jsx(n.td,{children:`10M / 86,400 s`}),t.jsx(n.td,{children:`about 115 per second, peak 10x: about 1,200`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP calls`}),t.jsx(n.td,{children:`10M x 3`}),t.jsx(n.td,{children:`about 30M per day, about 350 per second average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhooks received`}),t.jsx(n.td,{children:`10M x 3`}),t.jsx(n.td,{children:`about 30M per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ledger entries`}),t.jsx(n.td,{children:`10M x 4`}),t.jsx(n.td,{children:`about 40M rows per day, about 15B per year`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment storage`}),t.jsx(n.td,{children:`10M x 2 KB`}),t.jsx(n.td,{children:`about 20 GB per day, about 7 TB per year`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Idempotency keys kept 24 h or more`}),t.jsx(n.td,{children:`10M plus internal keys`}),t.jsx(n.td,{children:`tens of millions of rows, small`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reconciliation`}),t.jsx(n.td,{children:`10M PSP report lines per day`}),t.jsx(n.td,{children:`batch job of minutes, not a hot path`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~1.2K/s`,label:`peak payments`},{value:`~40M/day`,label:`ledger entries`},{value:`24 h+`,label:`idempotency key retention`},{value:`0`,label:`tolerated double charges`},{value:`T+1`,label:`typical reconciliation cycle`}]}),`
`,t.jsxs(n.p,{children:[`Throughput is modest compared with social or chat systems. What makes payments hard is that `,t.jsx(n.strong,{children:`every single request must be correct`}),`, across a network boundary you do not control.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Create a payment (merchant or checkout service -> payment platform)
POST /v1/payments
Idempotency-Key: ord_1-pay-1
{ "orderId": "ord_1", "amount": 297144, "currency": "INR",
  "paymentMethodToken": "tok_9f2c", "capture": "manual",
  "payee": { "sellerId": "s_42" }, "platformFee": 29714 }

201 Created
{ "paymentId": "pay_7", "status": "REQUIRES_ACTION",
  "nextAction": { "type": "3ds_redirect", "url": "https://psp.example/3ds/..." } }

GET  /v1/payments/{paymentId}
POST /v1/payments/{paymentId}/capture      Idempotency-Key: pay_7-capture-1   { "amount": 297144 }
POST /v1/payments/{paymentId}/void         Idempotency-Key: pay_7-void-1
POST /v1/payments/{paymentId}/refunds      Idempotency-Key: pay_7-refund-1    { "amount": 50000, "reason": "item_missing" }

# Payouts
POST /v1/payouts                           Idempotency-Key: s_42-2026-12-31
{ "sellerId": "s_42", "amount": 1250000, "currency": "INR" }

# PSP -> us
POST /webhooks/psp/stripe
Stripe-Signature: t=...,v1=...
{ "id": "evt_1", "type": "payment_intent.succeeded", "data": { "object": { "id": "pi_3", "metadata": { "paymentId": "pay_7" } } } }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Amounts are `,t.jsx(n.strong,{children:`integers in minor units`}),` (paise, cents). Never floating point for money.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Every mutating call needs an `,t.jsx(n.code,{children:`Idempotency-Key`})]}),`. The same key with a different body is rejected with 422.`]}),`
`,t.jsxs(n.li,{children:[`The client never sends a card number, only a `,t.jsx(n.strong,{children:`token`}),` created by the PSP's hosted fields or SDK in the browser or app.`]}),`
`,t.jsxs(n.li,{children:[`Responses expose a clear `,t.jsx(n.code,{children:`status`}),`; clients poll `,t.jsx(n.code,{children:`GET`}),` or subscribe to events rather than assuming outcomes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Table`}),t.jsx(n.th,{children:`Key columns`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`payments`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`payment_id`}),` PK, `,t.jsx(n.code,{children:`order_id`}),`, `,t.jsx(n.code,{children:`amount`}),`, `,t.jsx(n.code,{children:`currency`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`psp`}),`, `,t.jsx(n.code,{children:`psp_ref`}),`, `,t.jsx(n.code,{children:`version`})]}),t.jsx(n.td,{children:`One row per payment, state machine enforced in SQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`payment_attempts`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`attempt_id`}),` PK, `,t.jsx(n.code,{children:`payment_id`}),`, `,t.jsx(n.code,{children:`psp`}),`, `,t.jsx(n.code,{children:`psp_idempotency_key`}),`, `,t.jsx(n.code,{children:`request`}),`, `,t.jsx(n.code,{children:`response`}),`, `,t.jsx(n.code,{children:`status`})]}),t.jsx(n.td,{children:`One row per PSP call, kept for audit and recovery`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`idempotency_keys`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(merchant_id, key)`}),` PK, `,t.jsx(n.code,{children:`request_hash`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`response`}),`, `,t.jsx(n.code,{children:`locked_until`}),`, `,t.jsx(n.code,{children:`created_at`})]}),t.jsx(n.td,{children:`Replays responses for retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`webhook_events`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(psp, event_id)`}),` PK, `,t.jsx(n.code,{children:`payload`}),`, `,t.jsx(n.code,{children:`received_at`}),`, `,t.jsx(n.code,{children:`processed_at`})]}),t.jsx(n.td,{children:`Dedupe and audit for incoming webhooks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ledger_accounts`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`account_id`}),` PK, `,t.jsx(n.code,{children:`owner`}),`, `,t.jsx(n.code,{children:`type`}),`, `,t.jsx(n.code,{children:`currency`})]}),t.jsx(n.td,{children:`Customer, seller payable, platform revenue, PSP clearing, fees`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ledger_transactions`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`txn_id`}),` PK, `,t.jsx(n.code,{children:`payment_id`}),`, `,t.jsx(n.code,{children:`kind`}),`, `,t.jsx(n.code,{children:`created_at`})]}),t.jsx(n.td,{children:`One business event, for example capture`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ledger_entries`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`entry_id`}),` PK, `,t.jsx(n.code,{children:`txn_id`}),`, `,t.jsx(n.code,{children:`account_id`}),`, `,t.jsx(n.code,{children:`direction`}),`, `,t.jsx(n.code,{children:`amount`})]}),t.jsx(n.td,{children:`Immutable; entries of one transaction sum to zero`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`outbox`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`id`}),` PK, `,t.jsx(n.code,{children:`topic`}),`, `,t.jsx(n.code,{children:`payload`}),`, `,t.jsx(n.code,{children:`published_at`})]}),t.jsx(n.td,{children:`Events written in the same transaction as state changes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`payouts`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`payout_id`}),` PK, `,t.jsx(n.code,{children:`seller_id`}),`, `,t.jsx(n.code,{children:`amount`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`bank_ref`})]}),t.jsx(n.td,{children:`Own state machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`recon_breaks`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`id`}),` PK, `,t.jsx(n.code,{children:`source`}),`, `,t.jsx(n.code,{children:`psp_ref`}),`, `,t.jsx(n.code,{children:`expected`}),`, `,t.jsx(n.code,{children:`actual`}),`, `,t.jsx(n.code,{children:`status`})]}),t.jsx(n.td,{children:`Mismatches for investigation`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  PAYMENT ||--o{ PAYMENT_ATTEMPT : "tries"
  PAYMENT ||--o{ LEDGER_TXN : "produces"
  LEDGER_TXN ||--|{ LEDGER_ENTRY : "contains"
  LEDGER_ACCOUNT ||--o{ LEDGER_ENTRY : "posted to"
  PAYMENT ||--o{ REFUND : "has"
  PAYMENT {
    string payment_id
    string order_id
    bigint amount
    string currency
    string status
    string psp_ref
  }
  PAYMENT_ATTEMPT {
    string attempt_id
    string payment_id
    string psp_idempotency_key
    string status
  }
  LEDGER_TXN {
    string txn_id
    string payment_id
    string kind
  }
  LEDGER_ENTRY {
    string entry_id
    string txn_id
    string account_id
    string direction
    bigint amount
  }
  LEDGER_ACCOUNT {
    string account_id
    string owner
    string type
  }
  REFUND {
    string refund_id
    string payment_id
    bigint amount
    string status
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The payment service owns state; the ledger records money; PSPs move money
flowchart LR
  subgraph Clients
    APP(["Browser / app"])
    CO["Checkout service"]
  end
  subgraph Platform["Payment platform"]
    API["Payment API · idempotency"]
    ORCH["Payment orchestrator · state machine"]
    RISK["Risk service"]
    ROUTE["PSP router"]
    WH["Webhook receiver"]
    LED["Ledger service"]
    PO["Payout service"]
    REC["Reconciliation jobs"]
  end
  subgraph Data
    PDB[("Payments DB + outbox")]
    LDB[("Ledger DB · append-only")]
    VAULT[("Token vault · PCI zone")]
    K[["Kafka · payment events"]]
  end
  subgraph External
    PSP1["PSP A · Stripe"]
    PSP2["PSP B · Adyen"]
    BANK["Banks · payout rails"]
  end
  APP -- "card data via hosted fields" --> PSP1
  CO --> API
  API --> ORCH
  ORCH --> RISK
  ORCH --> ROUTE
  ROUTE --> PSP1
  ROUTE --> PSP2
  PSP1 -- "signed webhooks" --> WH
  PSP2 -- "signed webhooks" --> WH
  WH --> ORCH
  ORCH --> PDB
  PDB -- "outbox relay" --> K
  K --> LED
  LED --> LDB
  K --> PO
  PO --> BANK
  REC --> LDB
  REC --> PSP1
  REC --> PSP2
  ROUTE --> VAULT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payment API`}),` authenticates callers, enforces idempotency keys and validates requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payment orchestrator`}),` owns the payment state machine and drives PSP calls; it is the only writer of payment state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PSP router`}),` picks a provider by method, country, cost and health, and wraps each PSP behind one internal interface.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhook receiver`}),` verifies signatures, stores events, returns 2xx fast and hands processing to the orchestrator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ledger service`}),` turns business events into balanced double-entry transactions. It is append-only.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconciliation`}),` compares the ledger with PSP settlement reports and bank statements every day.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Token vault`}),` (if you store any card credentials yourself) lives in an isolated PCI network zone. Most platforms avoid even this by letting the PSP vault cards.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-idempotency-keys`,children:`Step 6: Deep dive: idempotency keys`}),`
`,t.jsxs(n.p,{children:[`Networks fail after the server did the work but before the client heard about it. The client must retry, and the retry must not charge again. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),` for the general pattern.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- 1. Claim the key atomically. Only one request can insert it.
INSERT INTO idempotency_keys (merchant_id, key, request_hash, status, locked_until, created_at)
VALUES (:m, :k, :hash, 'IN_PROGRESS', now() + interval '30 seconds', now())
ON CONFLICT (merchant_id, key) DO NOTHING;

-- 2. If 0 rows inserted, read the existing row:
--    request_hash differs            -> 422 key reused with a different body
--    status = 'COMPLETED'            -> return the stored response, do nothing else
--    status = 'IN_PROGRESS', locked  -> 409 a request with this key is in flight
--    status = 'IN_PROGRESS', expired -> resume from the last recovery point

-- 3. Do the work in phases, saving a recovery point after each
--    (payment row created, PSP called, result stored).

-- 4. Store the final response in the same transaction as the last state change.
UPDATE idempotency_keys SET status = 'COMPLETED', response = :resp
WHERE merchant_id = :m AND key = :k;
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope keys`}),` per caller (merchant or service) so two callers cannot collide.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store the request hash`}),` so a key reused with a different amount fails loudly instead of returning a stale response.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recovery points`}),`: Stripe has described splitting a request into atomic phases, each committed with a recovery point, so a crashed request can resume safely instead of starting again.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Propagate idempotency downstream`}),`: derive the PSP idempotency key from our own IDs (for example `,t.jsx(n.code,{children:`pay_7-attempt-1`}),`), so retries of the PSP call are idempotent at the PSP too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: keep keys at least 24 hours (Stripe's documented minimum), longer for payouts.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-the-payment-state-machine`,children:`Step 7: Deep dive: the payment state machine`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Forward-only transitions. Each is a conditional UPDATE on the payment row.
stateDiagram-v2
  [*] --> Created
  Created --> RequiresAction: PSP asks for 3DS
  Created --> Authorized: auth approved
  Created --> Failed: declined
  RequiresAction --> Authorized: 3DS passed
  RequiresAction --> Failed: 3DS failed or abandoned
  Authorized --> Captured: capture succeeded
  Authorized --> Voided: void before capture
  Authorized --> Expired: auth window passed
  Captured --> PartiallyRefunded: partial refund
  Captured --> Refunded: full refund
  PartiallyRefunded --> Refunded: remaining refunded
  Captured --> Disputed: chargeback opened
  Disputed --> Captured: dispute won
  Disputed --> ChargedBack: dispute lost
  Failed --> [*]
  Voided --> [*]
  Refunded --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Every transition is `,t.jsx(n.code,{children:`UPDATE payments SET status = 'CAPTURED', version = version + 1 WHERE payment_id = ? AND status = 'AUTHORIZED'`}),`. Zero rows updated means the transition is illegal or already happened, and the event is ignored.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Out-of-order webhooks`}),` cannot move a payment backwards: a late `,t.jsx(n.code,{children:`authorized`}),` after `,t.jsx(n.code,{children:`captured`}),` simply affects zero rows.`]}),`
`,t.jsxs(n.li,{children:[`Each transition writes an `,t.jsx(n.strong,{children:`outbox`}),` event in the same transaction, which the ledger and other consumers process.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`unknown`}),` sub-state (PSP call timed out) is explicit, so a background job can resolve it by querying the PSP.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-key-flow-card-payment-with-3-d-secure-and-a-webhook`,children:`Step 8: Key flow: card payment with 3-D Secure and a webhook`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Synchronous create plus asynchronous confirmation by webhook
sequenceDiagram
  participant C as Customer app
  participant CO as Checkout
  participant P as Payment service
  participant S as PSP
  participant L as Ledger
  C->>S: card details in hosted fields
  S-->>C: token tok_9f2c
  C->>CO: place order with token
  CO->>P: POST /payments, Idempotency-Key ord_1-pay-1
  P->>P: claim key, create pay_7 CREATED
  P->>S: create and confirm intent, key pay_7-attempt-1
  S-->>P: requires_action 3DS
  P-->>CO: REQUIRES_ACTION with redirect
  CO-->>C: show 3DS challenge
  C->>S: complete 3DS with bank
  S->>P: webhook payment_intent.amount_capturable_updated
  P->>P: verify signature, dedupe evt id, AUTHORIZED
  P->>L: outbox event PaymentAuthorized
  Note over P,S: Later, when the order ships
  P->>S: capture, key pay_7-capture-1
  S-->>P: captured
  P->>L: outbox event PaymentCaptured, post entries
`})}),`
`,t.jsx(n.h2,{id:`step-9-walkthrough-a-timeout-a-retry-and-a-late-webhook`,children:`Step 9: Walkthrough: a timeout, a retry and a late webhook`}),`
`,t.jsxs(n.p,{children:[`The dangerous case is not a decline. It is `,t.jsx(n.strong,{children:`not knowing`}),` whether a charge happened.`]}),`
`,t.jsx(c,{title:`PSP timeout handled safely with idempotency and webhooks`,height:400,nodes:[{id:`co`,label:`Checkout`,sub:`caller`,x:9,y:50,kind:`service`},{id:`api`,label:`Payment API`,sub:`idempotency`,x:30,y:20,kind:`service`},{id:`db`,label:`Payments DB`,sub:`state + keys`,x:30,y:82,kind:`db`},{id:`orch`,label:`Orchestrator`,sub:`state machine`,x:55,y:50,kind:`service`},{id:`psp`,label:`PSP`,sub:`Stripe`,x:88,y:25,kind:`external`},{id:`wh`,label:`Webhook receiver`,sub:`signed events`,x:82,y:82,kind:`service`}],steps:[{from:`co`,to:`api`,label:`POST /payments key=ord_1-pay-1`,detail:`Checkout asks for a charge of 2971.44 INR. The API claims the idempotency key with an INSERT that only one request can win.`},{from:`api`,to:`db`,label:`INSERT pay_7 CREATED + key`,detail:`The payment row and the claimed key are written in one transaction. This is the first recovery point.`},{from:`orch`,to:`psp`,label:`confirm intent key=pay_7-attempt-1`,detail:`The orchestrator calls the PSP with its own idempotency key derived from the payment and attempt IDs.`},{from:`psp`,to:`orch`,label:`timeout after 10 s`,tone:`bad`,detail:`No response. The charge may or may not have happened at the PSP. Assuming failure and retrying with a new key could charge twice.`},{from:`orch`,to:`db`,label:`pay_7 status=UNKNOWN`,tone:`warn`,detail:`The payment is marked unknown, not failed. A resolver job is scheduled, and checkout is told the payment is processing.`},{from:`co`,to:`api`,label:`retry POST key=ord_1-pay-1`,detail:`Checkout times out too and retries with the same key. The API finds the key in progress and returns the current status instead of starting a new payment.`},{from:`orch`,to:`psp`,label:`retry confirm key=pay_7-attempt-1`,detail:`The resolver retries the same PSP call with the same key. The PSP recognises it and returns the original result rather than charging again.`},{from:`psp`,to:`wh`,label:`webhook evt_1 succeeded`,tone:`ok`,detail:`Independently, the PSP sends a signed webhook. The receiver verifies the signature, inserts evt_1 with a unique constraint and returns 200.`},{from:`wh`,to:`orch`,label:`UNKNOWN to AUTHORIZED`,tone:`ok`,detail:`Whichever arrives first, the retry result or the webhook, wins the conditional update. The second one affects zero rows. Exactly one authorization is recorded.`}]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-psp-integration-and-webhooks`,children:`Step 10: Deep dive: PSP integration and webhooks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One internal interface, many adapters.`}),` Each PSP adapter maps our concepts (authorize, capture, refund, payout) to the provider's API and error codes, so the orchestrator is provider-agnostic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Classify errors`}),`: hard declines (insufficient funds, stolen card) are final, never retried; soft declines may be retried later or with another method; network errors and 5xx are `,t.jsx(n.strong,{children:`unknown outcomes`}),` and are retried only with the same idempotency key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timeouts`}),`: set them explicitly, shorter than the caller's timeout, and treat expiry as unknown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhooks`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Verify the `,t.jsx(n.strong,{children:`signature`}),` and timestamp (reject replays older than a few minutes).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store first, process later`}),`: insert into `,t.jsx(n.code,{children:`webhook_events`}),` with a unique key on `,t.jsx(n.code,{children:`(psp, event_id)`}),`, return 2xx quickly, then process asynchronously. PSPs retry on non-2xx and on slow responses.`]}),`
`,t.jsxs(n.li,{children:[`Events can be `,t.jsx(n.strong,{children:`duplicated and out of order`}),`; the forward-only state machine absorbs both.`]}),`
`,t.jsx(n.li,{children:`Do not trust webhook payloads blindly for amounts; optionally fetch the object from the PSP API to confirm.`}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polling as backup`}),`: a resolver job queries the PSP for payments stuck in UNKNOWN or REQUIRES_ACTION past a threshold, in case a webhook never arrives.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing and failover`}),`: route by method, country, cost and approval rates. Fail over to a second PSP only for `,t.jsx(n.strong,{children:`new`}),` payments or attempts that `,t.jsx(n.strong,{children:`definitely failed`}),`. Never send an unknown-outcome payment to a second PSP; that is how customers get charged twice.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-the-double-entry-ledger`,children:`Step 11: Deep dive: the double-entry ledger`}),`
`,t.jsxs(n.p,{children:[`Every money movement is a `,t.jsx(n.strong,{children:`transaction`}),` of two or more `,t.jsx(n.strong,{children:`entries`}),` whose debits equal credits. Balances are never edited directly; they are the sum of entries.`]}),`
`,t.jsx(n.p,{children:`Example: a customer pays 100.00, the PSP fee is 2.00, the platform fee is 10.00, the seller gets the rest.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Account`}),t.jsx(n.th,{children:`Debit`}),t.jsx(n.th,{children:`Credit`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP clearing (money the PSP owes us)`}),t.jsx(n.td,{children:`98.00`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP fees expense`}),t.jsx(n.td,{children:`2.00`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Customer funds in (cash received for orders)`}),t.jsx(n.td,{}),t.jsx(n.td,{children:`100.00`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Customer funds in`}),t.jsx(n.td,{children:`100.00`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Seller payable (s_42)`}),t.jsx(n.td,{}),t.jsx(n.td,{children:`90.00`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Platform revenue`}),t.jsx(n.td,{}),t.jsx(n.td,{children:`10.00`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Two balanced transactions: "capture received" and "split to seller and platform". When the PSP settles to our bank, another transaction debits `,t.jsx(n.code,{children:`bank`}),` and credits `,t.jsx(n.code,{children:`PSP clearing`}),`. When we pay the seller, debit `,t.jsx(n.code,{children:`seller payable`}),`, credit `,t.jsx(n.code,{children:`bank`}),`.`]}),`
`,t.jsx(n.p,{children:`Rules that make a ledger trustworthy:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Append-only and immutable.`}),` A mistake is fixed with a `,t.jsx(n.strong,{children:`reversing transaction`}),`, never with UPDATE or DELETE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Balanced by construction.`}),` The ledger service rejects any transaction whose entries do not sum to zero per currency, inside one database transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent posting.`}),` Each ledger transaction has a unique business key (for example `,t.jsx(n.code,{children:`pay_7:capture`}),`), so a redelivered event cannot post twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integers in minor units`}),`, with the currency on every entry. FX conversions are explicit transactions with the rate recorded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Balances`}),`: compute by summing entries, and keep a materialized `,t.jsx(n.code,{children:`account_balance`}),` row updated in the same transaction with an optimistic `,t.jsx(n.code,{children:`version`}),` check for fast reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payout safety`}),`: a payout first moves funds from `,t.jsx(n.code,{children:`seller payable`}),` to `,t.jsx(n.code,{children:`payout in transit`}),` in the ledger, which fails if the balance would go negative, and only then calls the bank. This prevents paying out money that does not exist.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-reconciliation`,children:`Step 12: Deep dive: reconciliation`}),`
`,t.jsxs(n.p,{children:[`Even with perfect code, the outside world disagrees sometimes: a webhook was lost, a PSP reversed a charge, a bank returned a payout, fees changed. `,t.jsx(n.strong,{children:`Reconciliation`}),` finds these differences.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Daily three-way match between our ledger, PSP reports and the bank
flowchart LR
  subgraph Sources
    LG[("Our ledger")]
    PR["PSP settlement report"]
    BS["Bank statement"]
  end
  LG --> NORM["Normalize · same IDs, amounts, currency"]
  PR --> NORM
  BS --> NORM
  NORM --> MATCH["Match on psp_ref and amount"]
  MATCH -- "matched" --> OK["Mark reconciled"]
  MATCH -- "mismatch" --> BRK["Break queue"]
  BRK --> AUTO["Auto-fix rules"]
  BRK --> OPS["Finance ops review"]
  AUTO --> ADJ["Adjusting ledger entries"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Internal vs PSP`}),`: every captured payment in our ledger should appear in the PSP settlement report with the same amount and fee, and vice versa.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PSP vs bank`}),`: the PSP's payout total for a day should match the deposit on our bank statement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Breaks`}),` are typed: missing on our side (we never recorded a success, so fix the state and post entries), missing on the PSP side (we think we charged but the PSP did not, so investigate), amount or fee mismatch, timing difference (settles the next day).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auto-fix`}),` handles common, safe cases such as a missed webhook; everything else goes to a finance operations queue.`]}),`
`,t.jsxs(n.li,{children:[`Run it `,t.jsx(n.strong,{children:`daily`}),` (T+1) at minimum, with intraday checks for high-value flows.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-retries-sagas-and-exactly-once-effects`,children:`Step 13: Retries, sagas and exactly-once effects`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exactly-once delivery does not exist`}),` across networks. We build `,t.jsx(n.strong,{children:`exactly-once effects`}),`: at-least-once delivery everywhere, and idempotent handlers that dedupe on a stable key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transactional outbox`}),`: state changes and their events are committed together; a relay publishes to Kafka. Consumers (ledger, notifications, payouts) dedupe by event ID or business key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retries`}),` use exponential backoff with jitter, a retry budget, and a `,t.jsx(n.strong,{children:`dead-letter queue`}),` for poison messages; a `,t.jsx(n.a,{href:`#/architecture-ops/resilience-patterns`,children:`circuit breaker`}),` stops hammering a failing PSP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sagas`}),`: checkout is a saga in which payment is one step. Compensations are business operations: `,t.jsx(n.strong,{children:`void`}),` an authorization, `,t.jsx(n.strong,{children:`refund`}),` a capture, `,t.jsx(n.strong,{children:`reverse`}),` a ledger transaction. Order steps so the hardest to undo (capture) comes last. See `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed transactions`}),` and `,t.jsx(n.a,{href:`#/hld-case-studies/ecommerce-checkout`,children:`E-commerce checkout`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorize then capture`}),` for physical goods: authorize at checkout, capture on shipment. Cancelling before shipment becomes a cheap void instead of a refund with fees.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-pci-scope-and-tokenization`,children:`Step 14: PCI scope and tokenization`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`PCI DSS`}),` applies to any system that stores, processes or transmits card numbers (PAN). The best strategy is to keep card data `,t.jsx(n.strong,{children:`out of your systems entirely`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hosted fields or SDKs`}),`: the card form is served by the PSP (iframe or native SDK), so the PAN goes straight from the customer's device to the PSP. Your servers only see a `,t.jsx(n.strong,{children:`token`}),`. This can reduce your assessment to the simplest questionnaire level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PSP vaulting`}),`: saved cards are stored by the PSP as reusable payment-method tokens tied to a customer ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network tokens`}),`: card networks issue tokens that replace the PAN and are updated when a card is reissued, which improves approval rates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`If you must vault cards`}),` (for multi-PSP routing without a PSP-agnostic vault), isolate the vault in a separate network segment, encrypt with keys in an HSM or KMS, limit access tightly, and keep everything else out of scope.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never log card data or full tokens`}),`; scrub logs and traces. See `,t.jsx(n.a,{href:`#/security/encryption-tls-mtls`,children:`Encryption, TLS and mTLS`}),` and `,t.jsx(n.a,{href:`#/security/secrets-management`,children:`Secrets management`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`storage-and-sharding`,children:`Storage and sharding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payments DB`}),`: a relational database with strong consistency (PostgreSQL, MySQL, or a distributed SQL store such as Spanner or CockroachDB). Shard by `,t.jsx(n.code,{children:`merchant_id`}),` or `,t.jsx(n.code,{children:`payment_id`}),`; each transition is a single-row transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ledger DB`}),`: append-only entries partitioned by account and time. A ledger transaction must commit atomically, so keep all accounts of one transaction in one shard, or use a database with distributed transactions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot accounts`}),`: the platform revenue and PSP clearing accounts are touched by every payment. Split them into N sub-accounts chosen at random and sum them for reporting, or post to them in batches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: financial records are typically kept for years (often 7 or more, depending on jurisdiction); move old partitions to cheaper storage but never delete them early.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`caching`,children:`Caching`}),`
`,t.jsx(n.p,{children:`Payments are mostly writes and must read the truth, so caching is narrow:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`What`}),t.jsx(n.th,{children:`Cache?`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment status for polling clients`}),t.jsx(n.td,{children:`Short TTL, or none`}),t.jsx(n.td,{children:`Stale status can mislead checkout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Merchant config, PSP routing rules, fee schedules`}),t.jsx(n.td,{children:`Yes, in memory with invalidation`}),t.jsx(n.td,{children:`Read on every payment, change rarely`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FX rates`}),t.jsx(n.td,{children:`Yes, with the rate ID recorded on each transaction`}),t.jsx(n.td,{children:`Rate used must be reproducible`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Balances for payout decisions`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Must be checked inside the ledger transaction`})]})]})]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bottleneck`}),t.jsx(n.th,{children:`Why it hurts`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP latency and rate limits`}),t.jsx(n.td,{children:`Our threads wait on slow external calls`}),t.jsx(n.td,{children:`Async workers, connection pools, timeouts, multiple PSPs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot ledger accounts`}),t.jsx(n.td,{children:`Every payment updates the same balance row`}),t.jsx(n.td,{children:`Sub-accounts, batched posting`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhook bursts`}),t.jsx(n.td,{children:`PSP retries flood the receiver after an outage`}),t.jsx(n.td,{children:`Store-then-process, queue, autoscale consumers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Idempotency table`}),t.jsx(n.td,{children:`Every request reads and writes it`}),t.jsx(n.td,{children:`Same shard as the payment, TTL cleanup`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reconciliation size`}),t.jsx(n.td,{children:`Hundreds of millions of rows`}),t.jsx(n.td,{children:`Partitioned batch jobs, incremental matching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak events`}),t.jsx(n.td,{children:`Sales and holidays spike traffic 10x`}),t.jsx(n.td,{children:`Load tests, pre-scaling, queueing non-urgent work`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client retry of POST /payments`}),t.jsx(n.td,{children:`Duplicate charge`}),t.jsx(n.td,{children:`Idempotency key with stored response`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP timeout`}),t.jsx(n.td,{children:`Unknown outcome`}),t.jsx(n.td,{children:`Mark UNKNOWN, retry with the same key, query status, wait for webhook`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhook lost`}),t.jsx(n.td,{children:`Payment stuck pending`}),t.jsx(n.td,{children:`Resolver polling, reconciliation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Webhook duplicated or out of order`}),t.jsx(n.td,{children:`Double processing, state going backwards`}),t.jsx(n.td,{children:`Dedupe on event ID, forward-only transitions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Crash between DB write and event publish`}),t.jsx(n.td,{children:`Ledger misses a payment`}),t.jsx(n.td,{children:`Transactional outbox`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ledger event delivered twice`}),t.jsx(n.td,{children:`Double posting`}),t.jsx(n.td,{children:`Unique business key per ledger transaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PSP outage`}),t.jsx(n.td,{children:`Payments fail`}),t.jsx(n.td,{children:`Route new payments to a second PSP, never unknown ones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payout to closed bank account`}),t.jsx(n.td,{children:`Money returned days later`}),t.jsx(n.td,{children:`Payout state machine with RETURNED, reverse ledger entries, notify seller`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bug posts wrong amounts`}),t.jsx(n.td,{children:`Incorrect balances`}),t.jsx(n.td,{children:`Reversing entries, reconciliation alerts, invariant checks (sum of all entries is zero)`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate protection`}),t.jsx(n.td,{children:`Idempotency keys end to end`}),t.jsx(n.td,{children:`Client-side button disabling fails on network retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Outcome source of truth`}),t.jsx(n.td,{children:`Webhooks plus polling`}),t.jsx(n.td,{children:`Trusting only the sync response misses 3DS and async methods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Money records`}),t.jsx(n.td,{children:`Double-entry, append-only ledger`}),t.jsx(n.td,{children:`A balance column updated in place cannot be audited or reconstructed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cross-service consistency`}),t.jsx(n.td,{children:`Saga with void, refund, reversal`}),t.jsx(n.td,{children:`2PC is impossible with external PSPs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delivery semantics`}),t.jsx(n.td,{children:`At-least-once plus idempotent consumers`}),t.jsx(n.td,{children:`Exactly-once delivery is not achievable across networks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Card data`}),t.jsx(n.td,{children:`PSP tokenization`}),t.jsx(n.td,{children:`Storing PANs brings full PCI scope and breach risk`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database`}),t.jsx(n.td,{children:`Strongly consistent SQL`}),t.jsx(n.td,{children:`Eventually consistent stores make balance checks and state machines unsafe`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Capture timing`}),t.jsx(n.td,{children:`Authorize, capture on fulfilment`}),t.jsx(n.td,{children:`Immediate capture turns cancellations into refunds with fees`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`No double charges: idempotency at the API, the PSP and every consumer`,`Every cent is traceable through an immutable, balanced ledger`,`Unknown outcomes are explicit and resolved, never guessed`,`Reconciliation catches errors from PSPs, banks and our own bugs`,`Small PCI scope because card numbers never reach our servers`],cons:[`Many moving parts: orchestrator, outbox relay, resolver, reconciliation`,`Eventual consistency between payment state and ledger for a short window`,`Webhook-driven flows are harder to test and debug than synchronous calls`,`Multi-PSP support multiplies adapter code and edge cases`,`Hot ledger accounts need special handling`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),` popularised the `,t.jsx(n.code,{children:`Idempotency-Key`}),` header and has written about making API requests safe to retry, including splitting work into atomic phases with recovery points. Keys are kept for at least 24 hours.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb`}),` described its idempotency library, `,t.jsx(n.strong,{children:`Orpheus`}),`, in a 2019 engineering post about avoiding double payments in a distributed payments system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Square`}),` described `,t.jsx(n.strong,{children:`Books`}),`, an immutable double-entry accounting service that records money movements as balanced journal entries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`TigerBeetle`}),` is a database built specifically for double-entry financial transactions, with debits and credits as first-class concepts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modern Treasury`}),` and similar providers offer ledgers as a service, a sign of how standard the double-entry pattern has become for fintech and marketplace products.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PCI DSS v4.0`}),` replaced v3.2.1, and its future-dated requirements became mandatory on 31 March 2025, including stronger controls on payment page scripts in the browser.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time payment rails`}),` keep growing: UPI in India, Pix in Brazil (launched 2020) and FedNow in the United States (launched July 2023). They are push payments confirmed asynchronously, so webhook-driven design is the norm.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network tokenization and passkeys`}),` are increasingly used to raise approval rates and reduce fraud and 3-D Secure friction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ISO 20022`}),` is replacing older message formats for cross-border and high-value payments, bringing richer structured data for reconciliation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agentic commerce`}),`: card networks and PSPs announced APIs and tokens for AI agents to pay on a user's behalf, with explicit consent and spending limits.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`careful bank teller with a numbered receipt book`}),`. Every customer request comes with a ticket number (idempotency key); if the same ticket is shown twice, the teller hands back a copy of the first receipt instead of paying again. Each transaction is written in ink in two columns that must balance (double-entry ledger) and is never erased, only corrected with a new line. When the phone line to head office drops mid-transfer, the teller does not guess; they mark it "pending check" and call back with the same reference (unknown outcome, retry with the same key). At closing time, the teller's book is compared with head office's statement line by line (reconciliation).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How do you guarantee a customer is never charged twice?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Require an `,t.jsx(n.strong,{children:`Idempotency-Key`}),` on every mutating request; claim it with an atomic insert, store the request hash and the final response, and replay that response for retries.`]}),`
`,t.jsxs(n.li,{children:[`Call the PSP with an idempotency key `,t.jsx(n.strong,{children:`derived from our own IDs`}),`, so our internal retries are also idempotent at the PSP.`]}),`
`,t.jsxs(n.li,{children:[`Treat `,t.jsx(n.strong,{children:`timeouts as unknown`}),`, never as failure: retry with the same key or query the status, and never fail over an unknown payment to another PSP.`]}),`
`,t.jsxs(n.li,{children:[`Dedupe `,t.jsx(n.strong,{children:`webhooks`}),` on event ID and use a forward-only state machine.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`reconciliation`}),` daily and refund anything that slipped through.`]}),`
`]})}),`
`,t.jsx(s,{q:`How would you implement idempotency keys on the server?`,children:t.jsxs(n.p,{children:[`Insert the key into an `,t.jsx(n.code,{children:`idempotency_keys`}),` table with a unique constraint, status IN_PROGRESS, the request hash and a lock expiry. If the insert loses, read the row: a different hash means misuse (422), COMPLETED means return the stored response, IN_PROGRESS with a live lock means another request is running (409), and an expired lock means resume from the last recovery point. Do the work in phases with recovery points, and write the final response in the same transaction as the last state change. Scope keys per caller and keep them at least 24 hours.`]})}),`
`,t.jsx(s,{q:`What is a double-entry ledger and why use one?`,children:t.jsxs(n.p,{children:[`Every money movement is a transaction of entries whose `,t.jsx(n.strong,{children:`debits equal credits`}),`, posted to accounts such as customer funds, seller payable, platform revenue and PSP clearing. Entries are `,t.jsx(n.strong,{children:`immutable`}),`; mistakes are fixed with reversing transactions. Balances are derived by summing entries (with a materialized balance for speed). The benefits: money can never appear or disappear silently because every transaction balances, every balance can be reconstructed and audited, and reconciliation with external reports becomes a matching exercise. A plain balance column updated in place gives none of this.`]})}),`
`,t.jsx(s,{q:`The call to the PSP timed out. What exactly do you do?`,children:t.jsxs(n.p,{children:[`Mark the payment `,t.jsx(n.strong,{children:`UNKNOWN`}),`, not failed, and tell the caller it is processing. Retry the same PSP request with the `,t.jsx(n.strong,{children:`same idempotency key`}),`, so the PSP returns the original result if the charge happened. In parallel, the PSP's webhook may arrive with the final status. A resolver job also queries the PSP for payments stuck in UNKNOWN. Whichever source arrives first wins a conditional state transition; later ones affect zero rows. Never retry with a new key and never route the payment to another PSP while its outcome is unknown.`]})}),`
`,t.jsx(s,{q:`How do you process webhooks reliably?`,children:t.jsxs(n.p,{children:[`Verify the `,t.jsx(n.strong,{children:`signature`}),` and timestamp, then insert the event into `,t.jsx(n.code,{children:`webhook_events`}),` with a unique key on provider and event ID, and return 2xx immediately; heavy processing happens asynchronously from that table or a queue. Duplicates hit the unique constraint and are ignored. Out-of-order events are absorbed by forward-only conditional state transitions. Optionally fetch the object from the PSP API instead of trusting the payload. Because webhooks can be lost, add a polling resolver and reconciliation as backups.`]})}),`
`,t.jsx(s,{q:`How do you achieve exactly-once processing between the payment service and the ledger?`,children:t.jsxs(n.p,{children:[`You cannot get exactly-once `,t.jsx(n.strong,{children:`delivery`}),`, so build exactly-once `,t.jsx(n.strong,{children:`effects`}),`. The payment service writes its state change and an `,t.jsx(n.strong,{children:`outbox`}),` row in one local transaction; a relay publishes outbox rows to Kafka at least once. The ledger consumer posts each event as a ledger transaction with a `,t.jsx(n.strong,{children:`unique business key`}),` such as `,t.jsx(n.code,{children:`pay_7:capture`}),`, inside one database transaction, so a redelivered event fails the unique check and is acknowledged without posting again. The combination of outbox, at-least-once delivery and idempotent consumers gives the same result as exactly once.`]})}),`
`,t.jsx(s,{q:`What is reconciliation and what kinds of breaks do you expect?`,children:t.jsx(n.p,{children:`Reconciliation compares our ledger with external truth: the PSP settlement report (every capture, refund, fee and chargeback) and the bank statement (actual deposits and payouts). Records are normalized and matched on PSP reference and amount. Typical breaks: a success we never recorded (missed webhook), a charge we recorded that the PSP does not have, fee or FX differences, timing differences across days, chargebacks and returned payouts. Safe, common cases are auto-fixed with adjusting entries; the rest go to a finance operations queue.`})}),`
`,t.jsx(s,{q:`How do you minimise PCI DSS scope?`,children:t.jsxs(n.p,{children:[`Never let card numbers reach your servers. Use the PSP's `,t.jsx(n.strong,{children:`hosted fields or mobile SDK`}),` so the card goes directly from the device to the PSP, and your backend receives only a `,t.jsx(n.strong,{children:`token`}),`. Store saved cards as PSP payment-method tokens or network tokens. If you must run your own vault (for example for routing across PSPs), isolate it in its own network segment with HSM or KMS-backed encryption and strict access, so the rest of the platform stays out of scope. Scrub logs so card data never appears in them.`]})}),`
`,t.jsx(s,{q:`How do you prevent paying out money a seller does not have?`,children:t.jsxs(n.p,{children:[`Make the payout a ledger operation first. In one transaction, check the seller's available balance and move the amount from `,t.jsx(n.code,{children:`seller payable`}),` to `,t.jsx(n.code,{children:`payout in transit`}),`, rejecting the payout if the balance would go negative (optimistic version check on the balance row). Only then call the bank with an idempotency key derived from the payout ID. On success, move from `,t.jsx(n.code,{children:`payout in transit`}),` to `,t.jsx(n.code,{children:`bank`}),`; on a return or failure, reverse back to `,t.jsx(n.code,{children:`seller payable`}),`. Holds for pending refunds and disputes reduce the available balance.`]})}),`
`,t.jsx(s,{q:`When would you fail over to a second PSP, and when must you not?`,children:t.jsxs(n.p,{children:[`Fail over for `,t.jsx(n.strong,{children:`new`}),` payments when the primary PSP is unhealthy (circuit breaker open, error rate or latency over threshold), or for an attempt that `,t.jsx(n.strong,{children:`definitely failed`}),` with a retryable technical error. Never fail over a payment whose outcome is `,t.jsx(n.strong,{children:`unknown`}),`, because the first PSP may have charged the card, and a second attempt would double-charge. Failover also needs the card to be usable at both PSPs, which requires a PSP-agnostic vault or network tokens, and the ledger must record which PSP holds the money.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Payments = `,t.jsx(n.strong,{children:`idempotency everywhere, a strict state machine, an immutable double-entry ledger and daily reconciliation`}),`. In interviews: use integer minor units, require idempotency keys and propagate them to the PSP, treat timeouts as unknown, trust signed and deduplicated webhooks with polling as backup, record money with balanced append-only entries, publish events with an outbox to idempotent consumers for exactly-once effects, use sagas with void and refund as compensations, and keep card data out of your systems with tokenization.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};