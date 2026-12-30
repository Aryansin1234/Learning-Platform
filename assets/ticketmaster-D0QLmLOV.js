import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Ticketmaster`,summary:`A full system design walkthrough for selling event tickets under flash-sale demand: virtual waiting rooms, seat holds with TTL, preventing double booking, inventory sharded per event, bot defence, payments and fairness.`,level:`Advanced`,tags:[`HLD`,`Ticketmaster`,`flash sale`,`waiting room`,`seat hold`,`TTL`,`double booking`,`inventory`,`bots`,`payments`,`fairness`],order:17};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Ticketmaster is a `,t.jsx(n.strong,{children:`tiny inventory meeting enormous, spiky demand`}),`: 50,000 seats and millions of people arriving in the same minute. The design protects a small, strongly consistent `,t.jsx(n.strong,{children:`inventory service sharded per event`}),` behind a `,t.jsx(n.strong,{children:`virtual waiting room`}),` that admits users at a controlled rate. A seat is first `,t.jsx(n.strong,{children:`held with a TTL`}),` (atomic conditional write, so two users can never hold the same seat), then `,t.jsx(n.strong,{children:`confirmed`}),` after payment, or released automatically when the hold expires. Bot defence and fair admission order matter as much as throughput.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ticketmaster`}),` (and similar platforms such as SeatGeek, AXS and BookMyShow) lets fans browse events, pick seats on a venue map (or ask for the best available), and buy tickets. Most of the year traffic is modest. When a stadium tour goes on sale, traffic can jump by orders of magnitude within seconds, nearly all of it chasing the same few events.`]}),`
`,t.jsxs(n.p,{children:[`The object model of seats, shows and bookings is designed in `,t.jsx(n.a,{href:`#/low-level-design/lld-bookmyshow`,children:`LLD: BookMyShow`}),`; this page is the distributed system around it. Related designs: `,t.jsx(n.a,{href:`#/hld-case-studies/hotel-booking`,children:`Hotel Booking`}),` (inventory by count rather than specific seats), `,t.jsx(n.a,{href:`#/hld-case-studies/ecommerce-checkout`,children:`E-commerce Checkout`}),` and `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment System`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Browse and search`}),` events by artist, city, date.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`View seat map`}),` with live availability per section and seat.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hold seats`}),`: pick specific seats or "best available N"; held seats are reserved for a short time (for example 8 minutes).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checkout`}),`: pay and receive tickets; on failure or timeout, seats return to the pool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waiting room`}),` for high-demand on-sales, with a visible place in line.`]}),`
`,t.jsx(n.li,{children:`Ticket limits per customer (for example at most 4 per account per event), presales with codes.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No double booking, ever`}),`: one seat, one buyer. This needs `,t.jsx(n.strong,{children:`strong consistency`}),` on inventory.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Survive flash crowds`}),`: millions of users arriving at on-sale time without the site falling over.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fairness`}),`: arrival order respected roughly, bots and scalpers kept out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),` for browse; inventory correctness beats inventory availability (better to slow down than oversell).`]}),`
`,t.jsxs(n.li,{children:[`Holds and payment must be `,t.jsx(n.strong,{children:`idempotent`}),` so retries never charge twice or hold twice.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Resale marketplace, dynamic pricing algorithms, venue mapping tools, ticket transfer and barcode rotation details.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions for one major on-sale: 3M users arrive in the first 10 minutes for a 60,000-seat stadium; each active buyer makes about 20 requests (seat map polls, holds, checkout); normal daily traffic is 10M browse requests.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Arrival burst`}),t.jsx(n.td,{children:`3M users in about 10 min`}),t.jsx(n.td,{children:`about 5K new users per second, with a spike at the opening second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Naive request rate`}),t.jsx(n.td,{children:`3M x 20 / 600 s`}),t.jsx(n.td,{children:`about 100K requests per second against one event`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory rows`}),t.jsx(n.td,{children:`60K seats x 200 B`}),t.jsx(n.td,{children:`about 12 MB: fits in memory on one machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Admission rate`}),t.jsx(n.td,{children:`Checkout and inventory can handle, say, 2K buyers per minute per event`}),t.jsx(n.td,{children:`the rest wait in line`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Demand to supply`}),t.jsx(n.td,{children:`3M / 60K`}),t.jsx(n.td,{children:`50 people per seat: most will not get tickets`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Normal traffic`}),t.jsx(n.td,{children:`10M / 86,400`}),t.jsx(n.td,{children:`about 120 requests per second`})]})]})]}),`
`,t.jsx(o,{items:[{value:`50:1`,label:`fans per seat in a hot on-sale`},{value:`~100K/s`,label:`requests aimed at a single event if unprotected`},{value:`~12 MB`,label:`whole seat inventory of a stadium`},{value:`8-10 min`,label:`typical seat hold TTL`},{value:`1000x`,label:`peak versus normal traffic`}]}),`
`,t.jsxs(n.p,{children:[`The insight: the `,t.jsx(n.strong,{children:`data is tiny but the contention is extreme`}),`. The problem is not storage scale; it is protecting one hot event from the crowd and making the seat state transitions atomic.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET  /v1/events?q=taylor&city=london
GET  /v1/events/{eventId}/seatmap                  # cached section-level availability
GET  /v1/events/{eventId}/sections/{sectionId}     # seat-level availability

POST /v1/waiting-room/{eventId}/join
200  { "queueToken": "qt_...", "position": 184233, "estimatedWaitS": 1500 }
GET  /v1/waiting-room/{eventId}/status             # poll or SSE
200  { "state": "ADMITTED", "accessToken": "at_...signed...", "expiresIn": 900 }

POST /v1/events/{eventId}/holds
Authorization: Bearer at_...
Idempotency-Key: 6c1f...
{ "seats": ["SEC112-ROW14-S7", "SEC112-ROW14-S8"] }   # or { "bestAvailable": 2, "priceLevel": "P2" }
201  { "holdId": "h_77", "expiresAt": "2026-12-31T10:08:00Z", "seats": [ ... ] }
409  { "error": "SEAT_UNAVAILABLE", "unavailable": ["SEC112-ROW14-S8"] }

POST /v1/holds/{holdId}/checkout
Idempotency-Key: 9ab2...
{ "paymentMethodId": "pm_..." }
202  { "orderId": "o_31", "status": "PAYMENT_PENDING" }

DELETE /v1/holds/{holdId}                          # user abandons, release immediately
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Inventory endpoints require an `,t.jsx(n.strong,{children:`access token`}),` issued by the waiting room; without it, the gateway rejects the request at the edge.`]}),`
`,t.jsxs(n.li,{children:[`Holds are `,t.jsx(n.strong,{children:`all-or-nothing`}),` for the requested seats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency keys`}),` on hold and checkout make retries safe. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  VENUE ||--o{ SEAT : "has"
  EVENT }o--|| VENUE : "at"
  EVENT ||--o{ EVENT_SEAT : "sells"
  SEAT ||--o{ EVENT_SEAT : "instance"
  HOLD ||--o{ EVENT_SEAT : "reserves"
  ORDER ||--|| HOLD : "converts"
  ORDER ||--o{ TICKET : "issues"
  EVENT {
    bigint event_id
    bigint venue_id
    timestamp onsale_at
    int per_user_limit
  }
  SEAT {
    string seat_id
    string section
    string row_label
    int number
  }
  EVENT_SEAT {
    bigint event_id
    string seat_id
    string status
    string hold_id
    timestamp hold_expires_at
    int price_level
    int version
  }
  HOLD {
    string hold_id
    bigint user_id
    bigint event_id
    timestamp expires_at
    string status
  }
  ORDER {
    string order_id
    string hold_id
    bigint amount
    string payment_status
  }
  TICKET {
    string ticket_id
    string order_id
    string seat_id
    string barcode
  }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`event_seat`})}),` is the hot table: one row per seat per event with `,t.jsx(n.code,{children:`status`}),` in AVAILABLE, HELD, SOLD. Its partition key is `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`event_id`})}),`, so an event's whole inventory lives on one shard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Event catalogue`}),` (names, images, descriptions) is separate, read-heavy and served from caches and CDN.`]}),`
`,t.jsx(n.li,{children:`Orders and tickets live in a durable SQL store; payments go through a payment service.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-5-seat-lifecycle`,children:`Step 5: Seat lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Available
  Available --> Held: atomic hold succeeds
  Held --> Available: TTL expired
  Held --> Available: user released
  Held --> Sold: payment captured
  Held --> Available: payment failed
  Sold --> Available: order refunded and seat resold
  Available --> Blocked: production or hold-back
  Blocked --> Available: released to public
`})}),`
`,t.jsxs(n.p,{children:[`Every arrow is a `,t.jsx(n.strong,{children:`conditional update`}),` that only succeeds from the expected current state. That is the whole double-booking defence.`]}),`
`,t.jsx(n.h2,{id:`step-6-preventing-double-booking`,children:`Step 6: Preventing double booking`}),`
`,t.jsx(n.p,{children:`Two people click the same seat in the same millisecond. Only one may win.`}),`
`,t.jsx(n.h3,{id:`option-a-conditional-update-in-a-strongly-consistent-database`,children:`Option A: conditional update in a strongly consistent database`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Hold: succeeds only if every seat is still available or its hold expired.
UPDATE event_seat
SET status = 'HELD', hold_id = :hold_id, hold_expires_at = now() + interval '8 minutes',
    version = version + 1
WHERE event_id = :event_id
  AND seat_id = ANY(:seat_ids)
  AND (status = 'AVAILABLE' OR (status = 'HELD' AND hold_expires_at < now()));
-- Inside a transaction: if rows updated != number of seats, ROLLBACK and return 409.

-- Confirm: only the current holder can convert a live hold to sold.
UPDATE event_seat
SET status = 'SOLD', version = version + 1
WHERE event_id = :event_id AND hold_id = :hold_id AND status = 'HELD';
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`WHERE`}),` clause is a compare-and-set. Under concurrency, the database's row locks make one transaction win; the other sees zero or fewer rows updated and rolls back. This is `,t.jsx(n.strong,{children:`optimistic concurrency`}),` without an explicit read-then-write race. Note the second condition: an `,t.jsx(n.strong,{children:`expired hold counts as available`}),` even before a sweeper cleans it, so expiry does not depend on a background job being on time.`]}),`
`,t.jsx(n.h3,{id:`option-b-in-memory-atomic-holds-redis-backed-by-a-database`,children:`Option B: in-memory atomic holds (Redis) backed by a database`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Hold one seat for 480 s only if nobody holds it (NX = only if not exists)
SET hold:evt42:SEC112-ROW14-S7 h_77 NX EX 480
`})}),`
`,t.jsxs(n.p,{children:[`Multi-seat holds need all-or-nothing behaviour, so use a `,t.jsx(n.strong,{children:`Lua script`}),` that checks every seat and sets them together atomically on one Redis shard (hash tags keep one event's keys on the same shard):`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`const HOLD_SCRIPT = \`
for i, key in ipairs(KEYS) do
  if redis.call('EXISTS', key) == 1 then return 0 end
  if redis.call('SISMEMBER', 'sold:{' .. ARGV[3] .. '}', key) == 1 then return 0 end
end
for i, key in ipairs(KEYS) do
  redis.call('SET', key, ARGV[1], 'EX', ARGV[2])
end
return 1\`;

async function holdSeats(eventId: string, seatIds: string[], holdId: string): Promise<boolean> {
  const keys = seatIds.map((s) => \`hold:{\${eventId}}:\${s}\`);
  const ok = await redis.eval(HOLD_SCRIPT, keys.length, ...keys, holdId, 480, eventId);
  return ok === 1;
}
`})}),`
`,t.jsxs(n.p,{children:[`Redis gives very high throughput and TTL for free, but the `,t.jsx(n.strong,{children:`final sale must be recorded durably`}),` in the database with its own conditional update, since Redis failover can lose recent writes. A common pattern: Redis absorbs the hold storm, the database is the source of truth for SOLD.`]}),`
`,t.jsx(i,{items:[{title:`DB conditional update`,tagline:`Postgres, MySQL, Spanner, DynamoDB conditional writes`,points:[`One source of truth, durable on commit`,`Strong guarantees with simple SQL`,`Row contention on hot sections limits throughput`,`Throughput is fine once a waiting room caps admission`]},{title:`Redis holds + DB sale`,tagline:`SET NX EX or Lua for atomic multi-seat holds`,points:[`Very high hold throughput, native TTL`,`Two systems to keep consistent`,`Failover can lose holds, so sale must be re-checked in DB`,`Good when the seat map is extremely hot`]},{title:`Single-writer actor per event`,tagline:`One process owns an event inventory in memory`,points:[`No locks: requests are serialised through a queue`,`Extremely fast, natural fairness ordering`,`Needs durable log and failover (Raft, Kafka) for the state`,`Hot event limited to one core, which is usually enough`]}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Pessimistic locking`}),` (`,t.jsx(n.code,{children:`SELECT ... FOR UPDATE`}),`, then update) also works, but holds locks across a round trip and deadlocks become likely when users grab overlapping seat sets in different orders; sort seat IDs before locking if you use it.`]}),`
`,t.jsx(n.h2,{id:`step-7-seat-holds-with-ttl`,children:`Step 7: Seat holds with TTL`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A hold has an `,t.jsx(n.strong,{children:`expiry time stored with the seat`}),` (or a Redis TTL). The client shows a countdown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lazy expiry`}),`: queries treat `,t.jsx(n.code,{children:`HELD AND hold_expires_at < now()`}),` as available, so a correct answer never waits on a cleanup job.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Active release`}),`: a sweeper (or delayed message queue, or Redis keyspace expiry events) flips expired holds back to AVAILABLE and pushes a seat-map update, so other users see the seat return.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payment in flight at expiry`}),`: when checkout starts, `,t.jsx(n.strong,{children:`extend`}),` the hold (move to a PAYMENT_PENDING state with a longer TTL) so a slow card authorisation does not lose the seat mid-payment. If payment fails, release.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clock source`}),`: compare expiries using the database or Redis server clock, not application server clocks.`]}),`
`,t.jsxs(n.li,{children:[`Users may only hold up to the `,t.jsx(n.strong,{children:`per-user limit`}),`; enforce with a per-user-per-event counter updated in the same transaction as the hold.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-virtual-waiting-room`,children:`Step 8: Virtual waiting room`}),`
`,t.jsx(n.p,{children:`The waiting room is the primary scaling mechanism. Instead of letting 3M people hammer inventory, admit them at the rate the backend can handle.`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Before on-sale, users land on a `,t.jsx(n.strong,{children:`static waiting page served from the CDN`}),` (cheap, cacheable).`]}),`
`,t.jsxs(n.li,{children:[`At on-sale time, everyone present is placed in line in `,t.jsx(n.strong,{children:`random order`}),` (a lottery among early arrivals, so refreshing at 09:59:59 is no advantage); later arrivals join at the back in arrival order.`]}),`
`,t.jsxs(n.li,{children:[`Each user gets a `,t.jsx(n.strong,{children:`signed queue token`}),` containing event ID, position and an issue time.`]}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`admission controller`}),` releases N users per second, where N is tuned from live backend health (hold latency, error rate, checkout capacity).`]}),`
`,t.jsxs(n.li,{children:[`Admitted users receive a short-lived `,t.jsx(n.strong,{children:`access token`}),` (signed, single user, single event) required by inventory APIs. The gateway or edge validates it cheaply without calling a database.`]}),`
`,t.jsx(n.li,{children:`Position updates are delivered by polling a cached endpoint or server-sent events, so the queue itself does not become the bottleneck.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as Fan
  participant E as CDN edge
  participant W as Waiting room
  participant A as Admission controller
  participant G as Gateway
  participant I as Inventory shard
  U->>E: open on-sale page
  E-->>U: static waiting page
  U->>W: join queue
  W-->>U: signed queue token, position 184233
  loop every few seconds
    U->>W: status
    W-->>U: position and estimate
  end
  A->>W: admit next 2000
  W-->>U: ADMITTED with access token
  U->>G: POST holds with access token
  G->>G: verify token signature locally
  G->>I: hold seats
  I-->>G: hold h_77 until 10:08
  G-->>U: 201 hold created
`})}),`
`,t.jsxs(n.p,{children:[`Queue state is a sorted set per event (`,t.jsx(n.code,{children:`ZADD queue:evt42 position userId`}),`) or a counter pair "issued position" and "admitted up to position". Admission then only increments one number, and a user is admitted if their position is at most that number.`]}),`
`,t.jsx(n.h2,{id:`step-9-inventory-sharding-per-event`,children:`Step 9: Inventory sharding per event`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Shard by `,t.jsx(n.code,{children:`event_id`})]}),`. Every hold and sale touches one event, so transactions never cross shards. See `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database Sharding`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A hot on-sale makes that one shard a `,t.jsx(n.strong,{children:`hotspot`}),`, which is acceptable because the inventory is small and the waiting room caps load. Place known hot events on `,t.jsx(n.strong,{children:`dedicated, oversized shards`}),` ahead of time.`]}),`
`,t.jsxs(n.li,{children:[`Within an event, `,t.jsx(n.strong,{children:`section-level partitioning`}),` can spread contention: different sections can be different rows or even different actors, with best-available search fanning out across sections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Seat map reads`}),` are separated from writes: an aggregated `,t.jsx(n.strong,{children:`availability snapshot`}),` (counts per section and per price level, plus a bitmap of seats) is published every second or two to a cache and CDN. Users see near-real-time availability; the hold call is the authority. See `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot Keys`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Best available`}),`: a server-side allocator picks seats (adjacent, best price level) and attempts an atomic hold; on conflict it retries with the next candidates. Doing allocation server-side reduces the "everyone clicks the same front-row seat" collision rate.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-bots-scalpers-and-fairness`,children:`Step 10: Bots, scalpers and fairness`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identity friction`}),`: verified accounts, phone verification, presale registration in advance ("verified fan" style programmes), and limits per account, card and address.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge defence`}),`: WAF, IP reputation, device fingerprinting, behavioural signals, and challenge pages (CAPTCHA or proof-of-work) at queue entry rather than at checkout. See `,t.jsx(n.a,{href:`#/security/ddos-waf`,children:`DDoS and WAF`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate limiting`}),` per user, device and IP on hold and status endpoints. See `,t.jsx(n.a,{href:`#/traffic-edge/rate-limiting`,children:`Rate Limiting`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signed, non-transferable tokens`}),` bound to the session prevent one bot from passing an access token to many workers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Randomised initial order`}),` removes the advantage of millisecond-precise refresh scripts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-sale controls`}),`: cancel orders that violate limits, non-transferable or delayed-delivery mobile tickets with rotating barcodes, which make bulk resale harder.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-payments`,children:`Step 11: Payments`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Checkout creates an `,t.jsx(n.strong,{children:`order in PAYMENT_PENDING`}),` linked to the hold, with an idempotency key, then authorises the card through the `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`payment system`}),`.`]}),`
`,t.jsxs(n.li,{children:[`On authorisation success, the `,t.jsx(n.strong,{children:`confirm`}),` conditional update moves seats HELD to SOLD for that hold ID. If it updates fewer rows than expected (hold expired and seats were re-sold, a rare race), `,t.jsx(n.strong,{children:`void or refund`}),` the authorisation automatically.`]}),`
`,t.jsx(n.li,{children:`Payment provider webhooks and timeouts are handled by a state machine; unknown outcomes are reconciled by querying the provider.`}),`
`,t.jsxs(n.li,{children:[`Issue tickets asynchronously after SOLD via an outbox event; email and app delivery happen later. See `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed Transactions`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-high-level-architecture`,children:`Step 12: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  U([Fans]) --> CDN["CDN and WAF"]
  CDN --> BOT["Bot detection"]
  BOT --> GW["API gateway · token check"]
  subgraph Queue["Waiting room"]
    WR["Queue service"]
    AC["Admission controller"]
    QS[("Queue state · Redis")]
  end
  subgraph Inventory["Inventory · sharded by event"]
    INV["Inventory service"]
    HC[("Hold cache · Redis")]
    IDB[("Seat DB · per event shard")]
    SNAP["Availability snapshotter"]
  end
  subgraph Commerce["Checkout"]
    CO["Checkout service"]
    PAY["Payment service"]
    ODB[("Orders DB")]
    K[["Outbox to Kafka"]]
    TK["Ticket issuer"]
  end
  CDN --> WR
  WR --> QS
  AC --> QS
  AC -. "health metrics" .-> INV
  GW --> INV
  INV --> HC
  INV --> IDB
  IDB --> SNAP --> CDN
  GW --> CO --> PAY
  CO --> INV
  CO --> ODB --> K --> TK
  CAT["Event catalogue"] --> CDN
`})}),`
`,t.jsx(n.h2,{id:`step-13-key-flow-walkthrough`,children:`Step 13: Key flow walkthrough`}),`
`,t.jsx(l,{title:`Admitted fan holds two seats and pays`,height:400,nodes:[{id:`fan`,label:`Fan browser`,sub:`admitted from queue`,x:9,y:50,kind:`client`},{id:`gw`,label:`Gateway`,sub:`verifies access token`,x:30,y:20,kind:`lb`},{id:`inv`,label:`Inventory service`,sub:`event 42 shard`,x:55,y:20,kind:`service`},{id:`db`,label:`Seat DB`,sub:`event_seat rows`,x:84,y:20,kind:`db`},{id:`co`,label:`Checkout service`,sub:`order state machine`,x:30,y:82,kind:`service`},{id:`pay`,label:`Payment provider`,sub:`card auth`,x:58,y:82,kind:`external`},{id:`kafka`,label:`Kafka`,sub:`order.confirmed`,x:84,y:82,kind:`queue`}],steps:[{from:`fan`,to:`gw`,label:`POST /holds S7, S8`,detail:`The fan picks two seats on the cached seat map. The request carries the signed access token from the waiting room and an idempotency key.`},{from:`gw`,to:`inv`,label:`token valid, forward`,detail:`The gateway verifies the token signature, event and expiry locally with no database call. Requests without a valid token never reach inventory.`},{from:`inv`,to:`db`,label:`UPDATE ... WHERE AVAILABLE`,detail:`One transaction attempts to flip both seats to HELD with an 8 minute expiry, and checks the per-user limit.`},{from:`db`,to:`inv`,label:`2 rows updated`,tone:`ok`,detail:`Both seats were free, so the hold succeeds. A competing fan who clicked S8 a millisecond later updates zero rows and gets a 409 with alternatives.`},{from:`inv`,to:`fan`,label:`201 hold h_77, 8:00 left`,tone:`ok`,detail:`The browser shows a countdown. The availability snapshot shows the seats as taken within a second or two.`},{from:`fan`,to:`co`,label:`POST /checkout`,detail:`The order is created in PAYMENT_PENDING and the hold is extended so a slow card check cannot expire it.`},{from:`co`,to:`pay`,label:`authorise card`,detail:`The provider call uses the order idempotency key, so a retry after a timeout cannot charge twice.`},{from:`co`,to:`inv`,label:`confirm h_77: HELD to SOLD`,tone:`ok`,detail:`A conditional update keyed on hold ID converts seats to SOLD. If it failed, the authorisation would be voided.`},{from:`co`,to:`kafka`,label:`order.confirmed (outbox)`,detail:`The order row and outbox event commit together. Ticket issuing, email and analytics consume it asynchronously.`}]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Crowd bypasses waiting room`}),t.jsx(n.td,{children:`Inventory shard overload`}),t.jsx(n.td,{children:`Access tokens enforced at gateway and edge, reject without token`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory shard primary fails`}),t.jsx(n.td,{children:`Holds and sales pause`}),t.jsx(n.td,{children:`Synchronous replica failover, waiting room pauses admission automatically`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis hold cache loses data`}),t.jsx(n.td,{children:`Duplicate holds possible`}),t.jsx(n.td,{children:`DB conditional update on sale is the final authority`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment provider slow`}),t.jsx(n.td,{children:`Holds expire during payment`}),t.jsx(n.td,{children:`Extend hold on checkout start, timeouts, reconcile`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sweeper falls behind`}),t.jsx(n.td,{children:`Seats look held longer`}),t.jsx(n.td,{children:`Lazy expiry in queries, so correctness unaffected`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Seat map snapshot stale`}),t.jsx(n.td,{children:`Users click taken seats`}),t.jsx(n.td,{children:`Hold call is authoritative, 409 with nearby alternatives`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bot surge at queue entry`}),t.jsx(n.td,{children:`Real fans pushed back`}),t.jsx(n.td,{children:`Challenges, rate limits, verified-fan presales, randomised order`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Strong for inventory, eventual for seat map`}),t.jsx(n.td,{children:`Eventual inventory risks overselling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Load control`}),t.jsx(n.td,{children:`Waiting room with admission rate`}),t.jsx(n.td,{children:`Autoscaling alone cannot scale one hot event shard`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency`}),t.jsx(n.td,{children:`Conditional updates (CAS)`}),t.jsx(n.td,{children:`Pessimistic locks hold locks longer and risk deadlocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hold expiry`}),t.jsx(n.td,{children:`Stored TTL plus lazy check plus sweeper`}),t.jsx(n.td,{children:`Sweeper-only makes correctness depend on a job`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Queue order`}),t.jsx(n.td,{children:`Random among early arrivals, then FIFO`}),t.jsx(n.td,{children:`Pure FIFO rewards bots with fast refresh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sharding`}),t.jsx(n.td,{children:`By event`}),t.jsx(n.td,{children:`By user splits one event's inventory across shards`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Double booking is impossible by construction: every transition is a conditional write`,`Waiting room turns an unbounded spike into a steady, tunable rate`,`Inventory is small, so one event fits on one strongly consistent shard`,`Seat map reads are cached snapshots, keeping reads off the hot shard`,`Holds expire safely even if background jobs are slow`],cons:[`Users wait in line, and most will not get tickets in a 50:1 sale`,`Several stores (Redis, DB, queue state) must stay coherent`,`Bot defence is an arms race needing constant tuning`,`Hold TTLs lock seats that some users never buy`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ticketmaster`}),` runs a "Verified Fan" presale programme and uses a virtual queue for high-demand on-sales; very large on-sales have publicly exceeded expected demand and caused delays.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Queue-it`}),` and `,t.jsx(n.strong,{children:`Cloudflare Waiting Room`}),` are commercial virtual waiting rooms used by ticketing, retail drops and government sites.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`BookMyShow`}),` and cinema chains use short seat holds with countdown timers during checkout.`]}),`
`,t.jsxs(n.li,{children:[`Sneaker and console `,t.jsx(n.strong,{children:`limited drops`}),` use the same pattern: lottery or queue plus atomic inventory decrement.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge waiting rooms`}),` run entirely in the CDN (for example Cloudflare Waiting Room), so the origin never sees the queued crowd.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Registration and lottery presales`}),` spread demand before the on-sale and allocate access codes instead of pure first-come-first-served.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic pricing`}),` for high-demand events is increasingly common and controversial, changing the incentive for scalpers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rotating barcode mobile tickets`}),` and identity-linked tickets reduce counterfeits and bulk resale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bot detection with behavioural ML`}),` and privacy-preserving attestation tokens complement or replace CAPTCHAs.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`popular bakery on launch day`}),`. A doorman (waiting room) lets people in a few at a time so the shop does not get crushed. Inside, each pastry has a single name tag holder: putting your tag on it is instant and only works if the holder is empty (conditional hold). You have a few minutes to pay before your tag is removed and the pastry goes back on the shelf (TTL). The board outside showing what is left (seat map snapshot) can be a moment behind, but the name tag holder never lies.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you guarantee no seat is ever sold twice?`,children:t.jsxs(n.p,{children:[`Make every state transition a `,t.jsx(n.strong,{children:`conditional write`}),` on a strongly consistent store: hold only if the seat is AVAILABLE (or its hold has expired), confirm only if the seat is HELD by this hold ID. In SQL, an `,t.jsx(n.code,{children:`UPDATE ... WHERE status = 'AVAILABLE'`}),` inside a transaction, checking the affected row count. Concurrent attempts serialise on the row; exactly one wins. Multi-seat holds are all-or-nothing in one transaction. If a faster in-memory layer such as Redis handles holds, the final SOLD transition still uses the database's conditional update, and a payment that cannot be confirmed is voided.`]})}),`
`,t.jsx(c,{q:`Why use a waiting room instead of just autoscaling?`,children:t.jsx(n.p,{children:`The bottleneck is one event's inventory, which lives on one shard and must stay strongly consistent; adding stateless servers does not make that shard faster. Without control, millions of requests cause timeouts, retries and a collapse that helps nobody. A waiting room serves a cheap static page from the CDN, gives each user a signed position, and admits users at a rate the inventory and payment systems can sustain, tuned from live health metrics. It also creates a natural place for bot challenges and fair ordering.`})}),`
`,t.jsx(c,{q:`How do seat holds expire reliably?`,children:t.jsxs(n.p,{children:[`Store the expiry with the hold and treat expired holds as available in every query (lazy expiry), so correctness never depends on a background job running on time. A sweeper or delayed queue then actively flips expired holds back to AVAILABLE and updates the seat map so other users see them. Extend the hold when checkout starts so payment does not race the timer. Use the database or Redis clock for comparisons. In Redis, `,t.jsx(n.code,{children:`SET key value NX EX ttl`}),` gives atomic hold plus automatic expiry.`]})}),`
`,t.jsx(c,{q:`How would you shard the inventory?`,children:t.jsx(n.p,{children:`By event ID. Every hold and sale touches a single event, so transactions stay on one shard and the whole venue fits in memory. Hot events become hotspots, which is accepted and managed: put them on dedicated, oversized shards in advance, cap load with the waiting room, serve seat-map reads from cached snapshots and optionally partition by section within the event. Sharding by user would spread one event across shards and make atomic multi-seat holds cross-shard.`})}),`
`,t.jsx(c,{q:`How do you show live seat availability to hundreds of thousands of viewers?`,children:t.jsx(n.p,{children:`Do not query the inventory shard per viewer. An availability snapshotter publishes a compact view every second or two: counts per section and price level and a bitmap of seat states. It is cached in Redis and at the CDN, and clients poll it or receive pushes. The view can be slightly stale; the hold call is authoritative and returns 409 with alternatives if a seat was just taken. Server-side best-available allocation further reduces collisions.`})}),`
`,t.jsx(c,{q:`How do you make the waiting room fair and resistant to bots?`,children:t.jsx(n.p,{children:`Randomise the order of everyone who arrived before on-sale time so refresh timing does not matter, then add later arrivals in FIFO. Require a signed queue token bound to the session and device, and a short-lived access token for inventory calls, validated at the edge. Put challenges, device fingerprinting, IP reputation and rate limits at queue entry. Enforce per-account, per-card and per-address limits, use registration-based presales for the biggest events, and cancel orders that violate rules after the fact.`})}),`
`,t.jsx(c,{q:`What happens if the payment succeeds but the hold already expired?`,children:t.jsx(n.p,{children:`This should be rare because the hold is extended when checkout starts, but it must be handled. The confirm step is a conditional update requiring the seat to be HELD by this hold ID. If it fails because the seat was released and resold, the checkout state machine automatically voids the authorisation or refunds the capture, and tells the user. Prefer authorise then confirm then capture, so failures void an authorisation instead of refunding money.`})}),`
`,t.jsx(c,{q:`How would you implement best available seat selection?`,children:t.jsx(n.p,{children:`Do it server-side. For the requested quantity and price level, the allocator scans the section availability (an in-memory bitmap per row) for runs of adjacent free seats, ranks candidates by section quality and centrality, then attempts an atomic hold on the best candidate. On conflict it tries the next candidate. Because the allocator spreads users across equally good options and does not depend on stale client maps, collisions drop sharply compared with everyone clicking the same seat.`})}),`
`,t.jsx(c,{q:`How do you prevent one user from holding all the good seats?`,children:t.jsx(n.p,{children:`Enforce a per-user per-event limit in the same transaction as the hold (a counter row or count of the user's active holds and purchases), limit the number of concurrent holds per access token, rate-limit hold attempts, and keep hold TTLs short. Repeated abandon-and-rehold patterns are a bot signal. Identity verification and card or address limits stop one person from using many accounts.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Ticketmaster = `,t.jsx(n.strong,{children:`small, strongly consistent inventory per event, protected by a waiting room`}),`. In interviews, point out that data is tiny but contention is extreme, use conditional writes for hold and sell, give holds a TTL with lazy expiry, shard by event, serve seat maps from snapshots, and treat bots and fairness as first-class requirements.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};