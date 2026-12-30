import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Webhooks`,summary:`Let another system call you over HTTP when something happens, instead of asking it again and again. Then verify, deduplicate and process safely.`,level:`Core`,tags:[`webhooks`,`HMAC`,`signatures`,`replay protection`,`idempotency`,`retries`,`Stripe`,`GitHub`,`Standard Webhooks`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`webhook`}),` is an HTTP `,t.jsx(n.code,{children:`POST`}),` that a provider (Stripe, GitHub, Shopify) sends to a URL you registered whenever an event happens. It replaces wasteful `,t.jsx(n.strong,{children:`polling`}),` with push. Because the internet is unreliable and the endpoint is public, a good consumer `,t.jsx(n.strong,{children:`verifies the signature`}),` (HMAC plus timestamp), `,t.jsx(n.strong,{children:`acknowledges fast`}),` with a `,t.jsx(n.code,{children:`2xx`}),`, `,t.jsx(n.strong,{children:`processes asynchronously`}),`, and is `,t.jsx(n.strong,{children:`idempotent`}),`, because deliveries are `,t.jsx(n.strong,{children:`at least once`}),` and can arrive `,t.jsx(n.strong,{children:`out of order`}),`.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`webhook`}),` is a user-defined HTTP callback. You give a provider a URL (the `,t.jsx(n.strong,{children:`endpoint`}),`) and pick the event types you care about. When one of those events happens, the provider sends an HTTP request, almost always a `,t.jsx(n.code,{children:`POST`}),` with a JSON body, to your URL.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`provider`}),` (sender) owns the events: `,t.jsx(n.code,{children:`payment_intent.succeeded`}),`, `,t.jsx(n.code,{children:`push`}),`, `,t.jsx(n.code,{children:`orders/create`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`consumer`}),` (receiver) exposes an HTTPS endpoint, verifies the request and reacts.`]}),`
`,t.jsxs(n.li,{children:[`The contract is the `,t.jsx(n.strong,{children:`event type, payload schema, signature scheme and retry policy`}),`, all documented by the provider.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Webhooks are sometimes called "reverse APIs": instead of you calling their API, they call yours.`}),`
`,t.jsxs(n.p,{children:[`This page is about the fundamentals and the `,t.jsx(n.strong,{children:`consumer side`}),`. Running a webhook platform that sends billions of deliveries is covered in `,t.jsx(n.a,{href:`#/traffic-edge/webhooks-at-scale`,children:`Webhooks at scale`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`Without webhooks, the only way to learn that a payment settled or a pull request merged is to `,t.jsx(n.strong,{children:`poll`}),`: call `,t.jsx(n.code,{children:`GET /events?since=...`}),` every few seconds.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Polling wastes calls and adds delay; webhooks push only when something happens
sequenceDiagram
  autonumber
  participant C as Consumer
  participant P as Provider
  rect rgba(120,120,120,0.08)
  Note over C,P: Polling
  C->>P: GET /events (nothing new)
  P-->>C: 200 []
  C->>P: GET /events (nothing new)
  P-->>C: 200 []
  C->>P: GET /events
  P-->>C: 200 [payment.succeeded]
  end
  rect rgba(120,120,120,0.08)
  Note over C,P: Webhook
  Note over P: payment succeeds
  P->>C: POST /webhooks/stripe (payment.succeeded)
  C-->>P: 200 OK
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Polling`}),t.jsx(n.th,{children:`Webhooks`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who initiates`}),t.jsx(n.td,{children:`Consumer, on a timer`}),t.jsx(n.td,{children:`Provider, on each event`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Up to one polling interval`}),t.jsx(n.td,{children:`Usually seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wasted requests`}),t.jsx(n.td,{children:`Most polls return nothing`}),t.jsx(n.td,{children:`Only real events are sent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rate limits`}),t.jsx(n.td,{children:`Polling burns the API quota`}),t.jsx(n.td,{children:`No quota used for notification`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consumer needs`}),t.jsx(n.td,{children:`Outbound HTTP only`}),t.jsx(n.td,{children:`A public HTTPS endpoint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reliability`}),t.jsx(n.td,{children:`Consumer controls retries and cursor`}),t.jsx(n.td,{children:`Provider controls retries; consumer must be idempotent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Missed events`}),t.jsx(n.td,{children:`Impossible if the cursor is kept`}),t.jsx(n.td,{children:`Possible if retries are exhausted; needs reconciliation`})]})]})]}),`
`,t.jsx(n.p,{children:`Webhooks are how most SaaS integrations work: payment confirmations, CI triggers, chat bots, CRM syncs, e-commerce fulfilment and alerting.`}),`
`,t.jsx(o,{items:[{value:`~10 s`,label:`GitHub timeout for your endpoint to respond`},{value:`3 s`,label:`Slack expects an acknowledgement for interactive and event requests`},{value:`5 min`,label:`Default timestamp tolerance in Stripe and Slack signature checks`},{value:`up to 3 days`,label:`Stripe retries failed live-mode deliveries with backoff`},{value:`2xx`,label:`The only status range that counts as delivered`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`registration`,children:`Registration`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`The consumer creates an endpoint in the provider's dashboard or API: URL, event types, and sometimes an API version.`}),`
`,t.jsxs(n.li,{children:[`The provider returns a `,t.jsx(n.strong,{children:`signing secret`}),` (for example `,t.jsx(n.code,{children:`whsec_...`}),`). Store it in a secrets manager, not in code.`]}),`
`,t.jsxs(n.li,{children:[`Some providers send a `,t.jsx(n.strong,{children:`verification challenge`}),` first: Slack sends a `,t.jsx(n.code,{children:`url_verification`}),` request with a `,t.jsx(n.code,{children:`challenge`}),` value you must echo, and WebSub-style hubs send a GET challenge. This proves you own the URL.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`delivery`,children:`Delivery`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Provider side of a single event, simplified
flowchart LR
  E["Event happens"] --> Q["Provider outbox / queue"]
  Q --> S["Sign payload with endpoint secret"]
  S --> D["POST to consumer URL"]
  D -->|2xx| OK["Mark delivered"]
  D -->|"timeout / 4xx / 5xx"| R["Schedule retry with backoff"]
  R --> D
  R -->|"retries exhausted"| F["Mark failed, alert, maybe disable endpoint"]
`})}),`
`,t.jsx(n.p,{children:`A typical delivery request looks like this:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /webhooks/payments HTTP/1.1
Host: api.example.com
Content-Type: application/json
User-Agent: ExampleProvider-Webhooks/1.0
Webhook-Id: msg_2b9d4c1e7f
Webhook-Timestamp: 1798675200
Webhook-Signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"id":"evt_81f2","type":"payment.succeeded","created":1798675199,
 "data":{"object":{"id":"pay_77","amount":5000,"currency":"usd","status":"succeeded"}}}
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`event ID`}),` (`,t.jsx(n.code,{children:`Webhook-Id`}),` or `,t.jsx(n.code,{children:`id`}),` in the body) is stable across retries. That is what makes deduplication possible.`]}),`
`,t.jsx(n.h3,{id:`the-consumer-pipeline`,children:`The consumer pipeline`}),`
`,t.jsxs(n.p,{children:[`The golden rule: `,t.jsx(n.strong,{children:`do as little as possible inside the HTTP request`}),`. Verify, store, enqueue, return `,t.jsx(n.code,{children:`2xx`}),`. Do the real work in a background worker.`]}),`
`,t.jsx(l,{title:`Receiving a webhook: verify, persist, ack, process`,height:320,nodes:[{id:`prov`,label:`Stripe`,sub:`provider`,x:10,y:50,kind:`external`},{id:`ep`,label:`Webhook endpoint`,sub:`POST /webhooks`,x:38,y:50,kind:`service`},{id:`db`,label:`Inbox table`,sub:`PostgreSQL`,x:66,y:18,kind:`db`},{id:`q`,label:`Job queue`,sub:`SQS / Redis`,x:66,y:82,kind:`queue`},{id:`wk`,label:`Worker`,sub:`fulfilment`,x:90,y:50,kind:`worker`}],steps:[{from:`prov`,to:`ep`,label:`POST evt_81f2 + signature`,detail:`The provider sends the event with a signature header containing a timestamp and an HMAC-SHA256 of the raw body.`},{from:`ep`,to:`ep`,label:`check timestamp + HMAC`,detail:`The endpoint reads the raw bytes (not re-serialized JSON), rejects timestamps older than 5 minutes, recomputes the HMAC with the stored secret and compares in constant time. A mismatch returns 400 and nothing else happens.`},{from:`ep`,to:`db`,label:`INSERT evt_81f2 ON CONFLICT DO NOTHING`,detail:`The raw event is saved in an inbox table keyed by event ID. If the row already exists this is a duplicate delivery and the endpoint can skip straight to acknowledging.`},{from:`ep`,to:`q`,label:`enqueue job evt_81f2`,detail:`A small job pointing at the stored event goes on a queue. Alternatively a poller reads unprocessed inbox rows, which avoids a dual write.`},{from:`ep`,to:`prov`,label:`200 OK in ~50 ms`,tone:`ok`,detail:`The provider gets a 2xx quickly, well within its timeout, so it will not retry. No business logic has run yet.`},{from:`q`,to:`wk`,label:`job evt_81f2`,detail:`A worker picks up the job, possibly seconds later, and loads the event.`},{from:`wk`,to:`db`,label:`mark order paid if not processed`,detail:`The worker applies the business change and marks the event processed in the same transaction, so a crashed and retried job cannot apply it twice.`},{from:`wk`,to:`prov`,label:`GET /v1/payment_intents/pay_77`,tone:`warn`,detail:`Optional but common: fetch the current state of the object from the provider API. This handles thin events and out-of-order deliveries, because you act on the latest truth rather than on an old snapshot.`}]}),`
`,t.jsx(n.h2,{id:`payload-design-thin-vs-fat-events`,children:`Payload design: thin vs fat events`}),`
`,t.jsx(n.p,{children:`Providers choose how much data to put in the event.`}),`
`,t.jsx(i,{items:[{title:`Fat event (snapshot)`,tagline:`Full object state in the payload`,points:[`Consumer can act without calling back`,`Fewer API calls, lower latency`,`Payload may be stale by the time it is processed`,`Leaks more data if the endpoint is misconfigured`,`Schema changes ripple to every consumer`]},{title:`Thin event (notification)`,tagline:`Just type and ID, fetch the rest`,points:[`Consumer calls the API for the current state`,`Always acts on fresh data, ordering matters less`,`Smaller payloads, less sensitive data in transit`,`Extra API call per event, counts against rate limits`,`Fetch goes through normal API auth, a second safety check`]}]}),`
`,t.jsxs(n.p,{children:[`A practical middle ground, used by many providers, is a fat event that includes an `,t.jsx(n.code,{children:`id`}),`, `,t.jsx(n.code,{children:`type`}),`, `,t.jsx(n.code,{children:`created`}),` timestamp and the object, and consumers who `,t.jsx(n.strong,{children:`re-fetch when correctness matters`}),` (money, permissions).`]}),`
`,t.jsx(n.p,{children:`Good event envelope fields:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Field`}),t.jsx(n.th,{children:`Purpose`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`id`})}),t.jsx(n.td,{children:`Unique event ID, stable across retries. Deduplication key.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`type`})}),t.jsxs(n.td,{children:[`Dotted event name, such as `,t.jsx(n.code,{children:`invoice.paid`}),`. Routing key.`]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`created`}),` / `,t.jsx(n.code,{children:`occurred_at`})]}),t.jsx(n.td,{children:`When the event happened. Used for ordering and staleness checks.`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`api_version`}),` / `,t.jsx(n.code,{children:`schema`})]}),t.jsx(n.td,{children:`Lets consumers parse older and newer payloads.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`data.object`})}),t.jsx(n.td,{children:`The object snapshot (fat) or a reference (thin).`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`sequence`}),` or object `,t.jsx(n.code,{children:`version`})]}),t.jsx(n.td,{children:`Optional, lets consumers discard older updates.`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`CloudEvents`}),` spec (CNCF) standardizes this envelope with attributes such as `,t.jsx(n.code,{children:`id`}),`, `,t.jsx(n.code,{children:`source`}),`, `,t.jsx(n.code,{children:`type`}),`, `,t.jsx(n.code,{children:`specversion`}),` and `,t.jsx(n.code,{children:`time`}),`, so tooling can route events without knowing each provider.`]}),`
`,t.jsx(n.h2,{id:`signing-and-verification`,children:`Signing and verification`}),`
`,t.jsxs(n.p,{children:[`Your endpoint is a public URL. Anyone who learns it can `,t.jsx(n.code,{children:`POST`}),` a fake `,t.jsx(n.code,{children:`payment.succeeded`}),`. Signatures prove the request came from the provider and was not modified.`]}),`
`,t.jsx(n.h3,{id:`hmac-signatures`,children:`HMAC signatures`}),`
`,t.jsxs(n.p,{children:[`Most providers use `,t.jsx(n.strong,{children:`HMAC-SHA256`}),` with a shared secret:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`signed_content = webhook_id + "." + timestamp + "." + raw_body
signature      = base64( HMAC_SHA256(secret, signed_content) )
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Provider`}),t.jsx(n.th,{children:`Header`}),t.jsx(n.th,{children:`Signed content`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stripe`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`Stripe-Signature: t=...,v1=...`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`timestamp.raw_body`}),`, hex HMAC-SHA256`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GitHub`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`X-Hub-Signature-256: sha256=...`})}),t.jsx(n.td,{children:`Raw body, hex HMAC-SHA256`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Slack`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`X-Slack-Signature: v0=...`}),` plus `,t.jsx(n.code,{children:`X-Slack-Request-Timestamp`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`v0:timestamp:raw_body`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shopify`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`X-Shopify-Hmac-Sha256`})}),t.jsx(n.td,{children:`Raw body, base64 HMAC-SHA256`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Standard Webhooks`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`webhook-id`}),`, `,t.jsx(n.code,{children:`webhook-timestamp`}),`, `,t.jsx(n.code,{children:`webhook-signature`})]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`id.timestamp.raw_body`}),`, base64`]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Some providers sign with `,t.jsx(n.strong,{children:`asymmetric keys`}),` instead (for example Ed25519 or RSA), publishing a public key so the consumer never holds a secret that could forge events. Standard Webhooks allows both a symmetric `,t.jsx(n.code,{children:`v1`}),` and an asymmetric `,t.jsx(n.code,{children:`v1a`}),` scheme.`]}),`
`,t.jsx(n.h3,{id:`replay-protection`,children:`Replay protection`}),`
`,t.jsx(n.p,{children:`A valid signed request can be captured and re-sent later. Two defenses:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamp in the signed content`}),`: reject requests whose timestamp is more than a few minutes from your clock. The attacker cannot change the timestamp without breaking the signature.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event ID deduplication`}),`: remember processed IDs at least as long as the tolerance window (in practice much longer), and ignore repeats.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Decision path for every incoming webhook
flowchart TB
  IN(["Incoming POST"]) --> H{"Signature headers present?"}
  H -->|no| R400["400 reject"]
  H -->|yes| T{"Timestamp within 5 min?"}
  T -->|no| R400
  T -->|yes| S{"HMAC matches, constant-time?"}
  S -->|no| R400
  S -->|yes| D{"Event ID already seen?"}
  D -->|yes| ACK["200 OK, skip"]
  D -->|no| ST["Store + enqueue"] --> ACK2["200 OK"]
`})}),`
`,t.jsx(n.h3,{id:`verification-code`,children:`Verification code`}),`
`,t.jsxs(n.p,{children:[`Node.js with Express. The key detail is reading the `,t.jsx(n.strong,{children:`raw body`}),`: if a JSON parser re-serializes the body first, whitespace and key order can change and the HMAC will never match.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`import crypto from 'node:crypto';
import express from 'express';

const app = express();
const SECRET = Buffer.from(process.env.WEBHOOK_SECRET, 'base64');
const TOLERANCE_SECONDS = 300;

app.post('/webhooks/payments', express.raw({ type: 'application/json' }), async (req, res) => {
  const id = req.get('webhook-id');
  const ts = req.get('webhook-timestamp');
  const sigHeader = req.get('webhook-signature') || '';
  if (!id || !ts) return res.status(400).send('missing headers');

  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(ts)) > TOLERANCE_SECONDS) return res.status(400).send('stale');

  const signed = \`\${id}.\${ts}.\${req.body.toString('utf8')}\`;
  const expected = crypto.createHmac('sha256', SECRET).update(signed).digest();

  // Header may hold several space-separated signatures during secret rotation.
  const ok = sigHeader.split(' ').some((part) => {
    const [version, value] = part.split(',');
    if (version !== 'v1' || !value) return false;
    const given = Buffer.from(value, 'base64');
    return given.length === expected.length && crypto.timingSafeEqual(given, expected);
  });
  if (!ok) return res.status(400).send('bad signature');

  const event = JSON.parse(req.body);
  const inserted = await db.query(
    'INSERT INTO webhook_inbox (event_id, type, payload) VALUES ($1, $2, $3) ON CONFLICT (event_id) DO NOTHING',
    [id, event.type, event]
  );
  if (inserted.rowCount === 1) await queue.send({ eventId: id });
  res.sendStatus(200);
});
`})}),`
`,t.jsx(n.p,{children:`The same check in Python:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import base64, hashlib, hmac, time

def verify(secret: bytes, msg_id: str, ts: str, body: bytes, sig_header: str) -> bool:
    if abs(time.time() - int(ts)) > 300:
        return False
    signed = f"{msg_id}.{ts}.".encode() + body
    expected = base64.b64encode(hmac.new(secret, signed, hashlib.sha256).digest()).decode()
    for part in sig_header.split(" "):
        version, _, value = part.partition(",")
        if version == "v1" and hmac.compare_digest(value, expected):
            return True
    return False
`})}),`
`,t.jsxs(n.p,{children:[`In production, prefer the provider's official SDK helper (for example `,t.jsx(n.code,{children:`stripe.webhooks.constructEvent`}),`) or a Standard Webhooks library, which handle these details.`]}),`
`,t.jsx(n.h2,{id:`reliability-semantics`,children:`Reliability semantics`}),`
`,t.jsx(n.h3,{id:`at-least-once-delivery-and-idempotency`,children:`At-least-once delivery and idempotency`}),`
`,t.jsxs(n.p,{children:[`Providers retry when they do not get a `,t.jsx(n.code,{children:`2xx`}),` in time. A retry happens even if your server `,t.jsx(n.strong,{children:`did`}),` process the event but the response was lost or slow. So duplicates are normal, not an edge case. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsx(n.p,{children:`Ways to make handlers idempotent:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inbox table`}),` with a unique constraint on the event ID, checked in the same transaction as the business write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Natural idempotency`}),`: write absolute state (`,t.jsx(n.code,{children:`status = paid`}),`) rather than relative changes (`,t.jsx(n.code,{children:`balance += 50`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conditional updates`}),`: `,t.jsx(n.code,{children:`UPDATE orders SET status = 'paid' WHERE id = 42 AND status = 'pending'`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`retries-and-status-codes`,children:`Retries and status codes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Your response`}),t.jsx(n.th,{children:`What the provider usually does`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`2xx`})}),t.jsx(n.td,{children:`Delivered. No retry.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`3xx`})}),t.jsx(n.td,{children:`Treated as failure by most providers. Do not redirect webhook URLs.`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`4xx`}),` (400, 401)`]}),t.jsxs(n.td,{children:[`Usually retried anyway, since the provider cannot tell a bug from a transient problem. Some stop on `,t.jsx(n.code,{children:`410 Gone`}),`.`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`5xx`})}),t.jsx(n.td,{children:`Retried with exponential backoff.`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timeout`}),t.jsx(n.td,{children:`Retried. Your code may still be running, so a duplicate is likely.`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Persistent failures often lead to the endpoint being `,t.jsx(n.strong,{children:`disabled`}),` and an email to the account owner. Because retries can run out, important integrations also run a periodic `,t.jsx(n.strong,{children:`reconciliation job`}),` that lists recent objects through the API and fixes anything that was missed.`]}),`
`,t.jsx(n.h3,{id:`ordering`,children:`Ordering`}),`
`,t.jsxs(n.p,{children:[`Do not assume events arrive in the order they happened. Retries, parallel delivery and network delays reorder them: `,t.jsx(n.code,{children:`subscription.updated`}),` can arrive before `,t.jsx(n.code,{children:`subscription.created`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Out-of-order deliveries: compare versions or re-fetch
sequenceDiagram
  participant P as Provider
  participant C as Consumer
  Note over P: order v1 created, then v2 shipped
  P->>C: order.updated v2 shipped
  C-->>P: 200 (store v2)
  P->>C: order.created v1 pending (retry, late)
  Note over C: v1 older than stored v2, ignore
  C-->>P: 200
`})}),`
`,t.jsx(n.p,{children:`Strategies:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Compare a `,t.jsx(n.strong,{children:`version`}),` or `,t.jsx(n.code,{children:`updated_at`}),` on the object and ignore older ones.`]}),`
`,t.jsxs(n.li,{children:[`Treat the event as a `,t.jsx(n.strong,{children:`trigger`}),` and re-fetch current state from the API.`]}),`
`,t.jsxs(n.li,{children:[`Use a `,t.jsx(n.strong,{children:`state machine`}),` that only allows valid transitions and parks events that arrive too early.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`acknowledge-fast-process-async`,children:`Acknowledge fast, process async`}),`
`,t.jsxs(n.p,{children:[`Slow handlers cause timeouts, timeouts cause retries, retries add load, and the endpoint falls over. Keep the request path to signature check, a single insert and a queue publish. The worker then has its own retries, dead-letter queue and `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`backpressure`}),`, independent of the provider.`]}),`
`,t.jsx(n.h2,{id:`security-checklist`,children:`Security checklist`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HTTPS only`}),`, with a valid certificate. Some providers refuse plain HTTP endpoints in live mode.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify signatures`}),` on every request, with constant-time comparison and a timestamp window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rotate secrets`}),` without downtime: providers that support it send signatures for the old and new secret during an overlap window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not trust the payload blindly`}),` for high-value actions. Re-fetch the object through the authenticated API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Limit body size`}),` and parse defensively. Reject unexpected content types.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optional allowlist`}),` of provider IP ranges (GitHub publishes them through its meta API), as defense in depth, not a replacement for signatures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Do not log secrets or full payloads`}),` containing personal data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unguessable paths`}),` help a little, but are not authentication.`]}),`
`,t.jsxs(n.li,{children:[`If `,t.jsx(n.strong,{children:`you are the provider`}),`, guard against `,t.jsx(n.strong,{children:`SSRF`}),`: customers can register URLs pointing to internal addresses like `,t.jsx(n.code,{children:`169.254.169.254`}),`. That is a provider concern covered in `,t.jsx(n.a,{href:`#/traffic-edge/webhooks-at-scale`,children:`Webhooks at scale`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`types-and-variants`,children:`Types and variants`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Variant`}),t.jsx(n.th,{children:`Description`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Classic webhook`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`POST`}),` JSON to a registered URL per event`]}),t.jsx(n.td,{children:`Stripe, GitHub, Shopify`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Batched webhook`}),t.jsx(n.td,{children:`Several events per request`}),t.jsx(n.td,{children:`Some analytics and email providers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`WebSub`}),t.jsx(n.td,{children:`W3C standard pub/sub over HTTP with a hub and subscription verification`}),t.jsx(n.td,{children:`YouTube feed notifications`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Event destinations`}),t.jsx(n.td,{children:`Provider delivers to a cloud bus instead of an HTTP URL`}),t.jsx(n.td,{children:`Stripe to Amazon EventBridge, Shopify to EventBridge or Google Pub/Sub`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inbound webhook`}),t.jsx(n.td,{children:`A URL you expose so others can push messages into your tool`}),t.jsx(n.td,{children:`Slack incoming webhooks for posting messages`})]})]})]}),`
`,t.jsx(n.p,{children:`Pushing to a managed event bus removes the need for a public endpoint and gives you durable queuing, at the cost of cloud lock-in.`}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stripe`}),`: signs every event with `,t.jsx(n.code,{children:`Stripe-Signature`}),` (timestamp plus HMAC-SHA256), retries failed live deliveries for up to three days with exponential backoff, and recommends returning `,t.jsx(n.code,{children:`2xx`}),` before running complex logic. Its docs also warn that events may be delivered more than once and out of order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GitHub`}),`: sends `,t.jsx(n.code,{children:`X-Hub-Signature-256`}),` and `,t.jsx(n.code,{children:`X-GitHub-Delivery`}),` (a unique delivery GUID). It expects a response within 10 seconds and does not automatically redeliver failed deliveries; you redeliver from the UI or the API, which is why many CI tools also reconcile.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slack`}),`: Events API requests are signed with `,t.jsx(n.code,{children:`X-Slack-Signature`}),`, must be acknowledged within 3 seconds, and are retried a few times with an `,t.jsx(n.code,{children:`X-Slack-Retry-Num`}),` header so you can spot duplicates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shopify`}),`: signs with `,t.jsx(n.code,{children:`X-Shopify-Hmac-Sha256`}),` and offers delivery to Amazon EventBridge and Google Pub/Sub as an alternative to HTTPS endpoints for high-volume stores.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Near real-time notification without polling`,`Far fewer wasted requests and less API quota used`,`Simple, universal transport: plain HTTPS and JSON`,`Decouples systems owned by different companies`,`Easy to inspect and replay with tools like request bins and provider dashboards`],cons:[`Consumer must run a public, always-available HTTPS endpoint`,`At-least-once and unordered delivery: consumers must deduplicate and reorder`,`Events can be lost for good if retries are exhausted, so you still need reconciliation`,`Security is on you: signature checks, secret rotation, replay protection`,`Hard to test locally without tunnels or provider CLIs`,`No built-in backpressure: a burst from the provider hits you all at once`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Use webhooks when`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`You integrate with a third-party SaaS that offers them.`}),`
`,t.jsx(n.li,{children:`Events are relatively infrequent compared with how often you would poll.`}),`
`,t.jsx(n.li,{children:`You need to react within seconds, not milliseconds.`}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Consider alternatives when`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Both sides are your own services: use a `,t.jsx(n.a,{href:`#/communication/message-queues`,children:`message queue`}),` or `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka`}),`, which give durable, replayable, ordered streams.`]}),`
`,t.jsxs(n.li,{children:[`You need a live, bidirectional, low-latency channel to a browser: use `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` or server-sent events.`]}),`
`,t.jsxs(n.li,{children:[`The consumer cannot expose a public endpoint (mobile apps, devices behind NAT): use polling, long polling, push notifications or `,t.jsx(n.a,{href:`#/communication/mqtt-iot`,children:`MQTT`}),`.`]}),`
`,t.jsx(n.li,{children:`Volume is huge and continuous: a streaming API or bulk export is more efficient than one HTTP request per event.`}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Verify, persist, enqueue, ack`}),`. Return `,t.jsx(n.code,{children:`2xx`}),` in well under the provider timeout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deduplicate on the event ID`}),` with a unique constraint, in the same transaction as the side effect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never assume order`}),`. Use versions, timestamps or re-fetch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-fetch for critical decisions`}),`, such as granting access or shipping goods.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use the raw body`}),` for signature checks and constant-time comparison.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Subscribe only to the event types you need`}),`, to cut noise and attack surface.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Handle unknown event types gracefully`}),`: return `,t.jsx(n.code,{children:`200`}),` and ignore, so new provider events do not trigger retry storms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitor`}),` delivery failure rates, endpoint latency and inbox lag. Alert before the provider disables the endpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconcile`}),` periodically through the API to catch anything that never arrived.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test locally`}),` with the provider CLI (for example `,t.jsx(n.code,{children:`stripe listen --forward-to localhost:3000/webhooks`}),`) or a tunnel.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Parsing JSON before verifying, so the HMAC is computed over a re-serialized body and never matches.`}),`
`,t.jsxs(n.li,{children:[`Comparing signatures with `,t.jsx(n.code,{children:`===`}),`, which leaks timing information.`]}),`
`,t.jsx(n.li,{children:`Doing slow work (sending emails, calling other APIs) inside the request, causing timeouts and duplicate retries.`}),`
`,t.jsxs(n.li,{children:[`Returning `,t.jsx(n.code,{children:`500`}),` for an event type you do not handle, causing endless retries.`]}),`
`,t.jsx(n.li,{children:`Treating the payload as the source of truth after it has sat in a queue for an hour.`}),`
`,t.jsx(n.li,{children:`Skipping the timestamp check, which leaves the endpoint open to replay.`}),`
`,t.jsx(n.li,{children:`Losing events during deploys because the endpoint is down and the provider gives up.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Standard Webhooks`}),`: an open specification, started by Svix with input from several companies, that standardizes the `,t.jsx(n.code,{children:`webhook-id`}),`, `,t.jsx(n.code,{children:`webhook-timestamp`}),` and `,t.jsx(n.code,{children:`webhook-signature`}),` headers, the signed content format and secret rotation, with reference libraries in many languages.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CloudEvents`}),` graduated in the CNCF in 2024, and more platforms emit or accept CloudEvents envelopes so the same routing tools work across providers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Delivery to event buses`}),`: providers increasingly offer direct delivery to Amazon EventBridge, Google Pub/Sub or Azure Event Grid, so consumers get durable queues without running a public endpoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thin events`}),`: Stripe's newer API introduced thin events that carry only identifiers and are versioned separately from the object, pushing consumers to fetch current state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Webhook-as-a-service`}),` platforms (Svix, Hookdeck and similar) handle sending, retries, signing and consumer portals, and on the receiving side offer queuing and replay in front of your endpoint.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Webhooks`,tagline:`Provider pushes HTTP to your URL`,points:[`Cross-company integrations`,`At-least-once, unordered`,`Consumer needs a public endpoint`,`One request per event`]},{title:`Polling`,tagline:`You ask on a timer`,points:[`Works from anywhere, no inbound traffic`,`Cursor makes it easy to never miss events`,`Wastes calls and adds latency`,`Burns rate limits`]},{title:`Message queue / Kafka`,tagline:`Broker in the middle`,points:[`Internal service-to-service events`,`Durable, replayable, consumer pulls at its own pace`,`Ordering per partition`,`Both sides need broker access`]},{title:`WebSockets / SSE`,tagline:`Long-lived connection`,points:[`Live updates to browsers and apps`,`Very low latency`,`Connection state to manage`,`Missed messages while offline need a catch-up API`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Polling is calling the restaurant every five minutes to ask "is my table ready?". A webhook is leaving your phone number so they `,t.jsx(n.strong,{children:`text you`}),` when it is. But anyone could text you "your table is ready", so you check the sender (signature), you ignore a second identical text (idempotency), and you say "thanks, on my way" immediately (ack fast) before you actually walk over (async processing).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is a webhook and how is it different from polling?`,children:[t.jsxs(n.p,{children:[`A webhook is an HTTP callback: the provider sends a `,t.jsx(n.code,{children:`POST`}),` to a URL you registered whenever an event happens. Polling is the consumer repeatedly asking the provider for changes.`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: webhooks notify within seconds; polling is delayed by up to the interval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Efficiency`}),`: webhooks send only real events; most polls return nothing and consume rate limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reliability`}),`: polling with a cursor never misses an event; webhooks can be lost if retries run out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Infrastructure`}),`: webhooks require a public HTTPS endpoint on the consumer side.`]}),`
`]}),t.jsx(n.p,{children:`Many robust integrations combine them: webhooks for speed, a periodic poll or reconciliation for completeness.`})]}),`
`,t.jsxs(c,{q:`How do you verify that a webhook really came from the provider?`,children:[t.jsx(n.p,{children:`Use the provider's signature. Typically:`}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Read the `,t.jsx(n.strong,{children:`raw request body`}),` bytes before any JSON parsing.`]}),`
`,t.jsx(n.li,{children:`Read the timestamp and signature headers. Reject if the timestamp is outside a tolerance window, often 5 minutes.`}),`
`,t.jsxs(n.li,{children:[`Recompute `,t.jsx(n.code,{children:`HMAC-SHA256(secret, id + "." + timestamp + "." + body)`}),` (format varies by provider).`]}),`
`,t.jsxs(n.li,{children:[`Compare with the header using a `,t.jsx(n.strong,{children:`constant-time`}),` comparison such as `,t.jsx(n.code,{children:`crypto.timingSafeEqual`}),` or `,t.jsx(n.code,{children:`hmac.compare_digest`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Reject with `,t.jsx(n.code,{children:`400`}),` on mismatch.`]}),`
`]}),t.jsx(n.p,{children:`Including the timestamp in the signed content prevents replay. Secrets live in a secrets manager and are rotated with an overlap window in which both signatures are accepted. Asymmetric signatures (public key verification) are an alternative where the consumer never holds a forging secret.`})]}),`
`,t.jsxs(c,{q:`Why must webhook handlers be idempotent, and how do you implement it?`,children:[t.jsxs(n.p,{children:[`Providers deliver `,t.jsx(n.strong,{children:`at least once`}),`. If your endpoint processes the event but the `,t.jsx(n.code,{children:`200`}),` is lost or arrives after the timeout, the provider retries and you get the same event again. Without idempotency you might ship an order twice or credit an account twice.`]}),t.jsxs(n.p,{children:[`Implementation: store each event ID in an inbox table with a `,t.jsx(n.strong,{children:`unique constraint`}),`, and perform the business change in the `,t.jsx(n.strong,{children:`same transaction`}),` as marking the event processed. Duplicates hit the constraint and are acknowledged without side effects. Also prefer absolute updates (`,t.jsx(n.code,{children:`status = paid`}),`) and conditional updates (`,t.jsx(n.code,{children:`WHERE status = 'pending'`}),`), which are naturally idempotent.`]})]}),`
`,t.jsxs(c,{q:`Why should you acknowledge a webhook quickly and process it asynchronously?`,children:[t.jsx(n.p,{children:`Providers have short timeouts (GitHub about 10 seconds, Slack 3 seconds). If you do slow work in the request, you time out, the provider retries while your first attempt is still running, and load multiplies. A slow downstream then turns into a retry storm and possibly a disabled endpoint.`}),t.jsxs(n.p,{children:[`The pattern: verify the signature, persist the raw event, enqueue a job, return `,t.jsx(n.code,{children:`200`}),`. A worker processes the job with its own retries, dead-letter queue and concurrency limits. This also isolates you from bursts, since the queue absorbs them.`]})]}),`
`,t.jsx(c,{q:`Webhooks can arrive out of order. How do you handle that?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Store a `,t.jsx(n.strong,{children:`version`}),` or `,t.jsx(n.code,{children:`updated_at`}),` per object and ignore events older than what you have.`]}),`
`,t.jsxs(n.li,{children:[`Use the event as a `,t.jsx(n.strong,{children:`signal`}),` and re-fetch the current object from the provider's API, so order no longer matters.`]}),`
`,t.jsxs(n.li,{children:[`Model the object as a `,t.jsx(n.strong,{children:`state machine`}),` and reject or park invalid transitions (an update for an object you have not seen created yet), retrying later.`]}),`
`,t.jsx(n.li,{children:`Avoid designs that need a global order across objects; usually only per-object order matters.`}),`
`]})}),`
`,t.jsxs(c,{q:`Thin vs fat webhook payloads: which would you design and why?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Fat`}),` payloads include a snapshot of the object, so consumers can act without an extra call, but the data can be stale by processing time, payloads are larger and carry more sensitive data, and schema changes affect all consumers.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Thin`}),` payloads carry the type and object ID, and the consumer fetches the latest state through the authenticated API. That gives fresh data, insensitivity to ordering and smaller exposure, at the cost of an extra call per event and API rate limit usage.`]}),t.jsx(n.p,{children:`For financial or permission-related events, thin events or "fat plus re-fetch" are safer. For high-volume, low-risk notifications, fat events save round trips.`})]}),`
`,t.jsxs(c,{q:`What happens if your webhook endpoint is down for a few hours?`,children:[t.jsx(n.p,{children:`The provider retries with exponential backoff. If you come back within its retry window (Stripe retries for up to three days), you receive everything, possibly in a burst and out of order, so your queue and idempotency must handle it. If retries are exhausted, or the provider does not retry automatically (GitHub requires manual redelivery), events are lost from the push channel.`}),t.jsxs(n.p,{children:[`Mitigations: highly available endpoint behind a load balancer, keep the endpoint path tiny so it rarely fails, monitor failures, use provider redelivery tools, and run a `,t.jsx(n.strong,{children:`reconciliation job`}),` that lists recent objects through the API and fills gaps. Alternatively, have the provider deliver into a managed event bus that queues durably.`]})]}),`
`,t.jsxs(c,{q:`What security risks do webhooks introduce for the consumer?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forged events`}),`: anyone can POST to a public URL. Fix with signature verification.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replay`}),`: a captured valid request re-sent later. Fix with signed timestamps and event ID dedup.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timing attacks`}),` on naive string comparison. Fix with constant-time compare.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resource exhaustion`}),`: huge or many requests. Fix with body size limits, rate limiting and a fast path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data exposure`}),`: payloads may include personal data. Use HTTPS, avoid logging full bodies, subscribe only to needed events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trusting payload content`}),` for privileged actions. Re-fetch from the API.`]}),`
`]}),t.jsx(n.p,{children:`For the provider, the extra big risk is SSRF through customer-supplied URLs.`})]}),`
`,t.jsx(c,{q:`How would you test webhook handling locally and in CI?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use the provider CLI or a tunnel (for example `,t.jsx(n.code,{children:`stripe listen`}),`, ngrok, cloudflared) to forward real test-mode events to localhost.`]}),`
`,t.jsx(n.li,{children:`Capture sample payloads and write unit tests that sign them with a test secret, covering valid, bad signature, stale timestamp, duplicate and out-of-order cases.`}),`
`,t.jsxs(n.li,{children:[`Trigger test events from the provider dashboard or CLI (`,t.jsx(n.code,{children:`stripe trigger payment_intent.succeeded`}),`).`]}),`
`,t.jsx(n.li,{children:`In CI, run contract tests against stored fixtures for each event type and API version you support.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A webhook is a `,t.jsx(n.strong,{children:`signed HTTP POST on every event`}),`. As a consumer: verify the `,t.jsx(n.strong,{children:`HMAC over the raw body with a timestamp`}),`, store the event by `,t.jsx(n.strong,{children:`ID`}),` and `,t.jsx(n.strong,{children:`ack fast`}),`, process `,t.jsx(n.strong,{children:`asynchronously`}),`, assume `,t.jsx(n.strong,{children:`duplicates and reordering`}),`, re-fetch for critical decisions, and `,t.jsx(n.strong,{children:`reconcile`}),` for anything that never arrived.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};