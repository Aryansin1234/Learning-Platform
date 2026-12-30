import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Hotel Booking System (Airbnb)`,summary:`A full system design walkthrough for a lodging marketplace like Airbnb or Booking.com: search with date availability over calendar inventory, pricing, reservations with optimistic locking and no overbooking, idempotent booking, payment holds, host calendar sync over iCal and channel managers, and keeping the search index fresh.`,level:`Advanced`,tags:[`HLD`,`hotel booking`,`Airbnb`,`reservations`,`inventory`,`optimistic locking`,`idempotency`,`search`,`Elasticsearch`,`calendar sync`,`payments`,`CDC`],order:27};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A booking system has two halves with opposite needs. `,t.jsx(n.strong,{children:`Search`}),` is read-heavy, geo plus date filtered and ranked, and can be a little stale: it runs on a search index fed by change data capture. `,t.jsx(n.strong,{children:`Booking`}),` is write-light but must be exactly right: inventory is modelled as `,t.jsx(n.strong,{children:`one row per listing (or room type) per night`}),`, and a reservation atomically decrements every night in the stay using a `,t.jsx(n.strong,{children:`conditional update`}),` or `,t.jsx(n.strong,{children:`optimistic locking`}),` with a version column, inside one transaction, so the same night can never be sold twice. The booking API is `,t.jsx(n.strong,{children:`idempotent`}),` (a client key), the guest's card is `,t.jsx(n.strong,{children:`authorized as a hold`}),` and captured later, unpaid holds `,t.jsx(n.strong,{children:`expire`}),` and release inventory, and the final availability check always reads the `,t.jsx(n.strong,{children:`primary database`}),`, never the index. Host calendars from other sites are kept in sync with iCal or channel manager APIs, which is the main real source of double bookings.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hotel or home booking system`}),` lets guests search for places to stay for given dates and guests, see prices, and reserve; and lets hosts or hotels list properties, manage availability and prices, and get paid. Airbnb (individual listings, each usually a single unit) and Booking.com or Expedia (hotels with many identical rooms grouped by `,t.jsx(n.strong,{children:`room type`}),`) are the usual reference points. The same core problem shows up in `,t.jsx(n.a,{href:`#/hld-case-studies/ticketmaster`,children:`Ticketmaster`}),`, `,t.jsx(n.a,{href:`#/low-level-design/lld-bookmyshow`,children:`BookMyShow`}),` and airline seats: sell a limited, perishable inventory without overselling it.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search`}),`: by location (city, map bounding box), check-in and check-out dates, number of guests, filters (price, type, amenities), with ranking.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Listing details`}),`: photos, description, reviews, nightly calendar and total price for chosen dates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pricing`}),`: base nightly rate, weekend and seasonal overrides, length-of-stay discounts, cleaning fee, taxes, currency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reservation`}),`: instant book or request to book (host approves), modify and cancel with a cancellation policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payments`}),`: charge or hold at booking, pay out to host after check-in, refunds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Host tools`}),`: create listings, block dates, set prices, `,t.jsx(n.strong,{children:`sync calendars`}),` with other platforms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notifications`}),`: confirmation, reminders, messages between guest and host.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No double booking`}),`: a night of a unit is sold at most once. This is the hard correctness requirement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search latency`}),`: p99 under about 300 ms; availability in search may lag by seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Booking latency`}),`: a few seconds including payment authorization is acceptable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: search 99.99%; booking 99.95% or better.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: millions of listings, hundreds of millions of searches per day, far fewer bookings.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Reviews, messaging and trust and safety internals.`}),`
`,t.jsx(n.li,{children:`Ranking model training.`}),`
`,t.jsxs(n.li,{children:[`Tax engines and host payouts beyond the basic flow (see `,t.jsx(n.a,{href:`#/hld-case-studies/payment-system`,children:`Payment system`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 7M listings, 100M searches per day, 1M bookings per day, average stay 3.5 nights, calendars kept 365 days ahead, look-to-book ratio around 100 to 1.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search QPS`}),t.jsx(n.td,{children:`100M / 86,400`}),t.jsx(n.td,{children:`about 1,200 per second, peak 5x: about 6,000`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Booking QPS`}),t.jsx(n.td,{children:`1M / 86,400`}),t.jsx(n.td,{children:`about 12 per second, peak about 100`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory rows`}),t.jsx(n.td,{children:`7M listings x 365 nights`}),t.jsx(n.td,{children:`about 2.6B rows`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory row size`}),t.jsx(n.td,{children:`id, date, available, price, version`}),t.jsx(n.td,{children:`about 50 bytes, so about 130 GB plus indexes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nights decremented`}),t.jsx(n.td,{children:`1M bookings x 3.5`}),t.jsx(n.td,{children:`about 3.5M row updates per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Calendar and price edits`}),t.jsx(n.td,{children:`hosts plus iCal sync every few hours`}),t.jsx(n.td,{children:`tens of millions of updates per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Listing detail views`}),t.jsx(n.td,{children:`10 per search session`}),t.jsx(n.td,{children:`tens of thousands per second, cacheable`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~6K/s`,label:`peak search QPS`},{value:`~100/s`,label:`peak booking writes`},{value:`100:1`,label:`look-to-book ratio`},{value:`~2.6B`,label:`listing-night rows`},{value:`0`,label:`acceptable double bookings`}]}),`
`,t.jsx(n.p,{children:`Search dominates load, so it gets its own read-optimised path. Booking volume is tiny by comparison, so it can afford strongly consistent transactions.`}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /v1/search?bbox=12.45,41.85,12.55,41.95&checkin=2027-03-10&checkout=2027-03-14&guests=2&maxPrice=200&cursor=...
200 { "results": [ { "listingId": "L88", "title": "Loft near Trastevere",
       "totalPrice": { "amount": 61200, "currency": "EUR" }, "rating": 4.9 } ], "nextCursor": "..." }

GET /v1/listings/L88/availability?from=2027-03-01&to=2027-03-31
GET /v1/listings/L88/quote?checkin=2027-03-10&checkout=2027-03-14&guests=2
200 { "quoteId": "q_51", "nightly": [15000, 15000, 16500, 16500], "cleaningFee": 4000,
      "taxes": 3200, "total": 66200, "currency": "EUR", "expiresAt": "..." }

POST /v1/reservations
Idempotency-Key: 5d1e2c9a-guest-u7-L88-20270310
{ "quoteId": "q_51", "listingId": "L88", "checkin": "2027-03-10", "checkout": "2027-03-14",
  "guests": 2, "paymentMethodToken": "tok_x" }
201 { "reservationId": "R1001", "status": "CONFIRMED" }
409 { "error": "DATES_UNAVAILABLE" }

POST /v1/reservations/R1001/cancel        Idempotency-Key: ...
PUT  /v1/host/listings/L88/calendar       { "ranges": [ { "from": "2027-04-01", "to": "2027-04-05", "available": false } ] }
POST /v1/host/listings/L88/ical-imports   { "url": "https://other-site.example/ical/abc.ics" }
GET  /v1/host/listings/L88/calendar.ics   (export for other platforms)
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Dates are `,t.jsx(n.strong,{children:`check-in inclusive, check-out exclusive`}),`: a stay from the 10th to the 14th uses the nights of the 10th, 11th, 12th and 13th.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`quote`}),` locks the price for a short time so the guest pays what they saw; the reservation re-validates it.`]}),`
`,t.jsxs(n.li,{children:[`Money is in `,t.jsx(n.strong,{children:`integer minor units`}),`; the listing's time zone defines what "the night of the 10th" means.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Table`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`listings`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`listing_id`}),` PK, `,t.jsx(n.code,{children:`host_id`}),`, `,t.jsx(n.code,{children:`geo`}),`, `,t.jsx(n.code,{children:`type`}),`, `,t.jsx(n.code,{children:`max_guests`}),`, `,t.jsx(n.code,{children:`timezone`}),`, `,t.jsx(n.code,{children:`base_price`})]}),t.jsx(n.td,{children:`Source for search documents`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`room_types`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`room_type_id`}),` PK, `,t.jsx(n.code,{children:`hotel_id`}),`, `,t.jsx(n.code,{children:`total_rooms`})]}),t.jsx(n.td,{children:`For hotels: inventory per type, not per physical room`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`inventory_nights`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(unit_id, night)`}),` PK, `,t.jsx(n.code,{children:`total`}),`, `,t.jsx(n.code,{children:`booked`}),`, `,t.jsx(n.code,{children:`blocked`}),`, `,t.jsx(n.code,{children:`price`}),`, `,t.jsx(n.code,{children:`version`})]}),t.jsx(n.td,{children:`One row per listing or room type per night`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`reservations`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`reservation_id`}),` PK, `,t.jsx(n.code,{children:`unit_id`}),`, `,t.jsx(n.code,{children:`guest_id`}),`, `,t.jsx(n.code,{children:`checkin`}),`, `,t.jsx(n.code,{children:`checkout`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`total`}),`, `,t.jsx(n.code,{children:`idem_key`}),` unique`]}),t.jsx(n.td,{children:`Guest and host views read this`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`holds`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`hold_id`}),` PK, `,t.jsx(n.code,{children:`reservation_id`}),`, `,t.jsx(n.code,{children:`expires_at`})]}),t.jsx(n.td,{children:`Pending reservations that release inventory on expiry`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`price_rules`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`unit_id`}),`, `,t.jsx(n.code,{children:`date_range`}),`, `,t.jsx(n.code,{children:`rule`})]}),t.jsx(n.td,{children:`Seasonal, weekend, length-of-stay`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`calendar_feeds`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`feed_id`}),`, `,t.jsx(n.code,{children:`unit_id`}),`, `,t.jsx(n.code,{children:`url`}),`, `,t.jsx(n.code,{children:`last_synced_at`}),`, `,t.jsx(n.code,{children:`etag`})]}),t.jsx(n.td,{children:`External iCal imports`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`outbox`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`id`}),`, `,t.jsx(n.code,{children:`topic`}),`, `,t.jsx(n.code,{children:`payload`})]}),t.jsx(n.td,{children:`Events for search, notifications, payments`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  HOST ||--o{ LISTING : "owns"
  LISTING ||--o{ INVENTORY_NIGHT : "has one per night"
  LISTING ||--o{ RESERVATION : "booked as"
  GUEST ||--o{ RESERVATION : "makes"
  RESERVATION ||--o| PAYMENT : "paid by"
  LISTING ||--o{ CALENDAR_FEED : "syncs with"
  LISTING {
    string listing_id
    string host_id
    string geo
    int max_guests
    string timezone
  }
  INVENTORY_NIGHT {
    string unit_id
    date night
    int total
    int booked
    bigint price
    int version
  }
  RESERVATION {
    string reservation_id
    date checkin
    date checkout
    string status
    string idem_key
  }
  PAYMENT {
    string payment_id
    string status
    bigint amount
  }
  CALENDAR_FEED {
    string feed_id
    string url
    string etag
  }
`})}),`
`,t.jsxs(n.p,{children:[`Why `,t.jsx(n.strong,{children:`per-night rows`}),` rather than storing only reservations with date ranges? Checking a range against existing reservations needs an overlap query plus a lock on "the absence of rows", which is hard to make race-free (Postgres can do it with an exclusion constraint on a date range, which is a good alternative for single-unit listings). Per-night rows turn the problem into `,t.jsx(n.strong,{children:`updating a fixed set of known rows`}),`, which every database can do atomically, and they work equally for hotels where `,t.jsx(n.code,{children:`total`}),` is 30 rooms and for a home where `,t.jsx(n.code,{children:`total`}),` is 1.`]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Read path through the search index, write path through the inventory DB
flowchart LR
  subgraph Clients
    APP(["Web and mobile"])
  end
  subgraph Edge
    CDN["CDN · photos"]
    GW["API gateway"]
  end
  subgraph Read["Search path"]
    SRCH["Search service"]
    IDX[("Search index · geo + availability")]
    RANK["Ranking service"]
    PRICE["Pricing service"]
  end
  subgraph Write["Booking path"]
    RES["Reservation service"]
    INV[("Inventory DB · sharded SQL")]
    PAY["Payment service"]
    EXP["Hold expiry worker"]
  end
  subgraph Async
    CDC[["CDC / outbox · Kafka"]]
    IXW["Indexer"]
    SYNC["Calendar sync workers"]
    NOTIF["Notifications"]
  end
  APP --> CDN
  APP --> GW
  GW --> SRCH
  SRCH --> IDX
  SRCH --> RANK
  SRCH --> PRICE
  GW --> RES
  RES --> INV
  RES --> PAY
  EXP --> INV
  INV --> CDC
  CDC --> IXW
  IXW --> IDX
  CDC --> NOTIF
  SYNC --> INV
  SYNC --> CDC
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search service`}),` queries the index for listings in the area that are available for the dates, then calls ranking and pricing for the top candidates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pricing service`}),` computes nightly prices and the total for a stay from rules, and caches quotes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reservation service`}),` is the only writer of `,t.jsx(n.code,{children:`inventory_nights`}),` and `,t.jsx(n.code,{children:`reservations`}),`; it runs the booking transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inventory DB`}),` is a strongly consistent relational store sharded by `,t.jsx(n.code,{children:`unit_id`}),` so all nights of one listing live together.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDC or outbox`}),` streams every inventory and listing change to Kafka; the `,t.jsx(n.strong,{children:`indexer`}),` updates search documents.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Calendar sync workers`}),` import and export iCal feeds and talk to channel managers.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-search-with-availability`,children:`Step 6: Deep dive: search with availability`}),`
`,t.jsx(n.p,{children:`Search must answer "listings within this map area, for 2 guests, free on every night from the 10th to the 13th, under 200 per night", over millions of listings, in a few hundred milliseconds.`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo filter`}),`: index listing location as a geo point (geohash, S2 cells or a BKD tree in Elasticsearch or OpenSearch) and filter by bounding box or radius. See `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Proximity service`}),` and `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search engines`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static filters`}),`: guests, type, amenities, instant book, all as keyword or numeric fields.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability filter`}),`, the tricky part. Options:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Booked or blocked nights as a field`}),` on each listing document, for example a list of unavailable dates, and filter with "must not contain any of the requested nights". Simple, and fine because a document holds at most 365 to 730 values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Available date ranges`}),` stored as `,t.jsx(n.code,{children:`date_range`}),` fields, filtered with a range query that must contain the whole stay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bitmap per listing`}),`: one bit per night for the next year (46 bytes); check that `,t.jsx(n.code,{children:`bitmap AND staymask == staymask`}),`. Very compact, done in a custom filter or a separate availability service.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Price filter`}),` needs the stay price, which depends on dates. Index a nightly base price for coarse filtering, then compute exact totals only for the top few hundred candidates in the pricing service.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rank`}),` the candidates (relevance, quality, conversion likelihood, price) and return a page.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Then the crucial rule: `,t.jsx(n.strong,{children:`search results are a hint`}),`. A listing may have been booked seconds ago. The listing page calls the availability API on the inventory DB (or a fresh cache), and booking always checks again inside the transaction.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`NIGHTS_AHEAD = 365

def stay_mask(today, checkin, checkout):
    start = (checkin - today).days
    nights = (checkout - checkin).days
    return ((1 << nights) - 1) << start

def is_available(free_bitmap: int, today, checkin, checkout) -> bool:
    m = stay_mask(today, checkin, checkout)
    return free_bitmap & m == m
`})}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-pricing`,children:`Step 7: Deep dive: pricing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nightly price`}),` = base price, overridden by date-specific prices set by the host or by automated pricing (Airbnb calls this Smart Pricing), with weekend and seasonal rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stay total`}),` = sum of nightly prices, minus length-of-stay discounts (weekly, monthly), plus cleaning fee and service fee, plus taxes for the jurisdiction, converted to the guest's currency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store the computed nightly price on the inventory row`}),` when rules change, so a quote is a range read rather than a rules evaluation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quotes`}),` are stored with an ID and short expiry. The booking request references the quote; the reservation service recomputes and accepts only if it matches or is cheaper, so a price changed by the host mid-checkout does not surprise the guest.`]}),`
`,t.jsx(n.li,{children:`Currency conversion uses a recorded FX rate ID so the charged amount is reproducible.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-reservations-without-overbooking`,children:`Step 8: Deep dive: reservations without overbooking`}),`
`,t.jsxs(n.p,{children:[`All nights of a stay must be taken `,t.jsx(n.strong,{children:`atomically`}),`: either every night is reserved or none. Two common ways, both inside one transaction on the shard that owns the listing.`]}),`
`,t.jsx(n.h3,{id:`option-a-conditional-update-atomic-decrement`,children:`Option A: conditional update (atomic decrement)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`BEGIN;
UPDATE inventory_nights
SET    booked = booked + 1, version = version + 1
WHERE  unit_id = 'L88'
  AND  night >= DATE '2027-03-10' AND night < DATE '2027-03-14'
  AND  booked + blocked + 1 <= total;
-- rows updated must equal the number of nights (4); otherwise ROLLBACK and return 409
INSERT INTO reservations (reservation_id, unit_id, guest_id, checkin, checkout, status, total, idem_key)
VALUES ('R1001', 'L88', 'u7', '2027-03-10', '2027-03-14', 'PENDING_PAYMENT', 66200, :idem);
INSERT INTO outbox (topic, payload) VALUES ('inventory.changed', '...');
COMMIT;
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`WHERE`}),` clause makes each row update conditional, and the row lock taken by the update serializes concurrent bookers on the same nights. If any night is full, fewer than 4 rows change, and the application rolls back. This is the simplest correct approach.`]}),`
`,t.jsx(n.h3,{id:`option-b-optimistic-locking-with-a-version-column`,children:`Option B: optimistic locking with a version column`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT night, total, booked, blocked, version
FROM   inventory_nights
WHERE  unit_id = 'L88' AND night >= '2027-03-10' AND night < '2027-03-14';
-- application checks availability, then for each night:
UPDATE inventory_nights SET booked = booked + 1, version = version + 1
WHERE  unit_id = 'L88' AND night = :night AND version = :version_read;
-- any update affecting 0 rows means a concurrent change: ROLLBACK and retry or return 409
`})}),`
`,t.jsxs(n.p,{children:[`Optimistic locking suits low contention, which is the normal case: most listings get a handful of booking attempts per day. Under heavy contention (a hotel's last rooms on New Year's Eve), retries pile up, and the conditional update or a short pessimistic `,t.jsx(n.code,{children:`SELECT ... FOR UPDATE`}),` in a fixed night order works better.`]}),`
`,t.jsx(n.p,{children:`Other details interviewers probe:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock ordering`}),`: always touch nights in ascending date order to avoid deadlocks between overlapping stays.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard by listing`}),`: all nights of a unit sit in one shard, so the transaction is never distributed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hotels`}),` decrement `,t.jsx(n.code,{children:`room_type`}),` inventory per night; a specific room number is assigned at check-in. Overbooking a few percent on purpose is a business choice some hotels make, controlled by setting `,t.jsx(n.code,{children:`total`}),` above the physical count.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Request to book`}),`: create a reservation in `,t.jsx(n.code,{children:`PENDING_HOST`}),` and hold the nights for up to a deadline (Airbnb gives hosts 24 hours), then confirm or release.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-idempotency-payment-holds-and-expiry`,children:`Step 9: Deep dive: idempotency, payment holds and expiry`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Reservation lifecycle. Every transition is a conditional update.
stateDiagram-v2
  [*] --> PendingPayment: nights held
  PendingPayment --> Confirmed: payment authorized
  PendingPayment --> Expired: hold timeout
  PendingPayment --> Failed: card declined
  Confirmed --> PendingHost: request to book
  PendingHost --> Confirmed: host accepts
  PendingHost --> Declined: host declines or timeout
  Confirmed --> Cancelled: guest or host cancels
  Confirmed --> CheckedIn: arrival date
  CheckedIn --> Completed: checkout
  Expired --> [*]
  Failed --> [*]
  Declined --> [*]
  Cancelled --> [*]
  Completed --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent booking`}),`: the client generates an `,t.jsx(n.code,{children:`Idempotency-Key`}),` per booking attempt. The `,t.jsx(n.code,{children:`reservations.idem_key`}),` unique constraint means a retried POST (double tap, network timeout) returns the existing reservation rather than creating a second one. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hold, then pay`}),`: nights are taken first (cheap, local, reversible), then the payment service `,t.jsx(n.strong,{children:`authorizes`}),` the card with its own idempotency key derived from the reservation ID. Authorization reserves funds without moving them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capture`}),` happens at confirmation or closer to check-in, depending on the business; host `,t.jsx(n.strong,{children:`payout`}),` typically happens after check-in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry`}),`: if payment does not complete within a few minutes, a worker moves `,t.jsx(n.code,{children:`PENDING_PAYMENT`}),` to `,t.jsx(n.code,{children:`EXPIRED`}),` and releases the nights with the reverse conditional update. The worker uses `,t.jsx(n.code,{children:`UPDATE ... WHERE status = 'PENDING_PAYMENT' AND expires_at < now()`}),` so it cannot race with a late payment success: whichever transition commits first wins.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payment timeout`}),`: an unknown payment outcome keeps the hold and is resolved by querying the provider, never by releasing nights and retrying with a new key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cancellation`}),`: release nights, compute refund from the cancellation policy, issue refund or void, all as one saga with compensations. See `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed transactions`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-key-flow-booking-a-stay`,children:`Step 10: Key flow: booking a stay`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Instant book with a payment authorization
sequenceDiagram
  participant G as Guest app
  participant R as Reservation service
  participant DB as Inventory DB
  participant P as Payment service
  participant K as Kafka
  participant IX as Search indexer
  G->>R: POST /reservations, Idempotency-Key k1
  R->>DB: lookup idem_key k1
  DB-->>R: not found
  R->>DB: BEGIN, decrement 4 nights, insert PENDING_PAYMENT, outbox, COMMIT
  DB-->>R: 4 rows updated
  R->>P: authorize 662.00 EUR, key R1001-auth
  P-->>R: authorized
  R->>DB: PENDING_PAYMENT to CONFIRMED
  R-->>G: 201 CONFIRMED
  DB->>K: CDC inventory.changed L88
  K->>IX: update L88 unavailable nights
`})}),`
`,t.jsx(n.h2,{id:`step-11-walkthrough-two-guests-race-for-the-last-night`,children:`Step 11: Walkthrough: two guests race for the last night`}),`
`,t.jsx(c,{title:`Two guests book the same dates at the same moment`,height:400,nodes:[{id:`g1`,label:`Guest A`,sub:`Mar 10 to 14`,x:8,y:22,kind:`user`},{id:`g2`,label:`Guest B`,sub:`Mar 12 to 15`,x:8,y:78,kind:`user`},{id:`res`,label:`Reservation svc`,sub:`stateless`,x:38,y:50,kind:`service`},{id:`db`,label:`Inventory DB`,sub:`shard of L88`,x:66,y:50,kind:`db`},{id:`pay`,label:`Payment svc`,sub:`auth holds`,x:90,y:20,kind:`external`},{id:`idx`,label:`Search index`,sub:`via CDC`,x:90,y:82,kind:`cache`}],steps:[{from:`g1`,to:`res`,label:`POST reservation key=kA`,detail:`Guest A asks for the nights of the 10th to the 13th. Search showed the listing as available.`},{from:`g2`,to:`res`,label:`POST reservation key=kB`,detail:`At almost the same time, Guest B asks for the 12th to the 14th. The two stays overlap on the 12th and 13th.`},{from:`res`,to:`db`,label:`A: conditional update 4 nights`,detail:`A transaction updates the 10th to 13th in date order, only where booked plus blocked is below total. It locks those rows.`},{from:`res`,to:`db`,label:`B: waits on row lock for the 12th`,tone:`warn`,detail:`B updates the 12th first and blocks behind A, because A holds the lock. No deadlock, since both lock in ascending date order.`},{from:`db`,to:`res`,label:`A: 4 of 4 rows, COMMIT`,tone:`ok`,detail:`All four nights were free. A commits, inserting the PENDING_PAYMENT reservation and an outbox event.`},{from:`db`,to:`res`,label:`B: 0 rows for the 12th, ROLLBACK`,tone:`bad`,detail:`After A commits, B re-evaluates the condition on the 12th, which is now full. B rolls back and gets 409 DATES_UNAVAILABLE with suggestions.`},{from:`res`,to:`pay`,label:`authorize A, key R1001-auth`,detail:`A card authorization holds the funds. A retry with the same key cannot create a second hold.`},{from:`pay`,to:`res`,label:`authorized, CONFIRMED`,tone:`ok`,detail:`The reservation moves to CONFIRMED with a conditional update. Had the auth failed, the nights would be released.`},{from:`db`,to:`idx`,label:`CDC: L88 nights 10 to 13 taken`,detail:`Within seconds the search document is updated, so the listing drops out of searches for these dates.`}]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-host-calendar-sync`,children:`Step 12: Deep dive: host calendar sync`}),`
`,t.jsx(n.p,{children:`Many hosts list the same home on several platforms. If a guest books on another site, our calendar must learn about it before someone books the same nights here. This is the most common real-world cause of double bookings.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`iCal import`}),`: the host gives us the other platform's `,t.jsx(n.code,{children:`.ics`}),` URL. Workers poll it periodically (Airbnb's help pages describe iCal syncing as happening on a schedule of a few hours, not instantly), parse VEVENTs into blocked ranges, and diff against the previous import.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`iCal export`}),`: we serve a `,t.jsx(n.code,{children:`.ics`}),` feed of our reservations and blocks for other platforms to poll.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Channel managers and APIs`}),`: professional hosts and hotels use channel managers that push availability and rates through partner APIs within seconds, which is much safer than iCal polling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Applying imports`}),`: an imported block sets `,t.jsx(n.code,{children:`blocked = total`}),` on those nights with the same conditional logic. If the nights are already booked here, it is a `,t.jsx(n.strong,{children:`conflict`}),`: record it, alert the host, and never silently cancel a confirmed guest.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Polling at scale`}),`: millions of feeds, so use conditional GET with ETag and Last-Modified, spread schedules with jitter, prioritise feeds for listings with upcoming dates and recent bookings, and back off on failing URLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time zones`}),`: interpret dates in the listing's time zone; all-day events in iCal are date values, not timestamps.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-deep-dive-keeping-the-search-index-fresh`,children:`Step 13: Deep dive: keeping the search index fresh`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source of truth is the inventory DB`}),`; the index is a projection fed by `,t.jsx(n.strong,{children:`CDC`}),` (for example Debezium reading the database log) or the transactional outbox, published to Kafka keyed by `,t.jsx(n.code,{children:`listing_id`}),` so updates for one listing stay in order. See `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change data capture`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`indexer`}),` recomputes the listing's availability field or bitmap and does a partial update on the search document. Typical lag is seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioned writes`}),`: include the source version so an out-of-order or replayed event cannot overwrite newer data (Elasticsearch supports external versioning).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot listings`}),` may change many times per minute; coalesce updates per listing in a short window before writing to the index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Full rebuilds`}),`: nightly or weekly, rebuild a new index from a snapshot plus the Kafka backlog and swap an alias, which also shifts the 365-day window forward.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stale results are acceptable`}),` because the listing page and the booking transaction always check the primary. Measure the rate of "available in search but not bookable" as a freshness SLO.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-caching`,children:`Scaling and caching`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Component`}),t.jsx(n.th,{children:`Strategy`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search index`}),t.jsx(n.td,{children:`Shard by geography or by listing hash, replicas for read QPS, route queries for a city to fewer shards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory DB`}),t.jsxs(n.td,{children:[`Shard by `,t.jsx(n.code,{children:`unit_id`}),`, primary plus synchronous replica per shard; partition rows by month and drop past nights to archive`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Listing details`}),t.jsx(n.td,{children:`Cache in Redis and at the CDN edge; invalidate on host edits via CDC`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Availability calendar on listing page`}),t.jsx(n.td,{children:`Short-TTL cache keyed by listing and month, invalidated on change; never used for booking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quotes`}),t.jsx(n.td,{children:`Cache by listing, dates and guests for minutes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Photos`}),t.jsx(n.td,{children:`Object storage behind a CDN, multiple resized variants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot destinations and dates`}),t.jsx(n.td,{children:`Pre-warm caches for popular searches; rate-limit scrapers`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),` and `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database sharding`}),`.`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent bookings on the same nights`}),t.jsx(n.td,{children:`Double booking`}),t.jsx(n.td,{children:`Atomic conditional update or optimistic version check in one transaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client retries POST`}),t.jsx(n.td,{children:`Two reservations`}),t.jsx(n.td,{children:`Idempotency key with a unique constraint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment provider timeout`}),t.jsx(n.td,{children:`Unknown charge`}),t.jsx(n.td,{children:`Keep the hold, resolve with the same payment key, webhooks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Guest abandons checkout`}),t.jsx(n.td,{children:`Nights stuck as held`}),t.jsx(n.td,{children:`Hold expiry worker with conditional release`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`External booking not yet synced`}),t.jsx(n.td,{children:`Double booking across platforms`}),t.jsx(n.td,{children:`Channel manager APIs, frequent iCal polling, conflict alerts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index lag`}),t.jsx(n.td,{children:`Unbookable listings in search`}),t.jsx(n.td,{children:`Recheck on listing page and booking, freshness SLO, coalesced CDC`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory shard down`}),t.jsx(n.td,{children:`Bookings fail for those listings`}),t.jsx(n.td,{children:`Synchronous replica failover; search keeps working`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Price changed during checkout`}),t.jsx(n.td,{children:`Guest charged more than shown`}),t.jsx(n.td,{children:`Quote with expiry, accept only same or lower price`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deadlocks between overlapping stays`}),t.jsx(n.td,{children:`Failed transactions`}),t.jsx(n.td,{children:`Lock nights in ascending date order, retry with backoff`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inventory model`}),t.jsx(n.td,{children:`Row per unit per night`}),t.jsx(n.td,{children:`Range reservations need overlap checks on missing rows, harder to keep race-free`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency control`}),t.jsx(n.td,{children:`Conditional update or optimistic locking`}),t.jsx(n.td,{children:`Global distributed lock adds latency and a failure point`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search availability`}),t.jsx(n.td,{children:`Index with CDC, seconds stale`}),t.jsx(n.td,{children:`Querying the inventory DB per search would not scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Final check`}),t.jsx(n.td,{children:`Always on the primary`}),t.jsx(n.td,{children:`Trusting the index or a replica allows overbooking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment`}),t.jsx(n.td,{children:`Authorize at booking, capture later`}),t.jsx(n.td,{children:`Immediate capture makes cancellations into refunds with fees`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Calendar sync`}),t.jsx(n.td,{children:`Channel APIs plus iCal fallback`}),t.jsx(n.td,{children:`iCal alone has hours of lag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database`}),t.jsx(n.td,{children:`Sharded SQL by listing`}),t.jsx(n.td,{children:`NoSQL without multi-row transactions makes multi-night atomicity hard`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`No double booking within the platform, enforced by the database`,`Search scales independently of the booking path`,`Per-night rows handle homes and hotels with the same logic`,`Idempotent APIs make client and payment retries safe`,`Holds and expiry keep inventory from leaking`],cons:[`Billions of small inventory rows to store and roll forward`,`Search results can be briefly stale`,`Cross-platform double bookings still possible with slow iCal sync`,`Optimistic locking degrades under heavy contention for the same dates`,`Many asynchronous parts: CDC, indexer, expiry, sync workers`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb`}),` supports iCal import and export for hosts and connects professional hosts through software partners and channel managers via its API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airbnb`}),` has written about its search ranking, including applying deep learning to search ranking, and about idempotency in payments with its Orpheus library.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Booking.com and Expedia`}),` model hotel inventory as rooms per room type per night with rate plans, the same per-night model as above, and expose connectivity APIs used by channel managers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostgreSQL`}),` exclusion constraints over `,t.jsx(n.code,{children:`daterange`}),` columns are a well-known alternative to per-night rows for single-unit resources: the database rejects overlapping reservations for the same unit.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Natural-language and AI-assisted search`}),`: travel sites are adding conversational search and trip planning on top of traditional filters, which still ends in the same availability and booking path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Price transparency rules`}),`: regulators in several places have pushed for showing total prices including mandatory fees up front, and Airbnb added a display option for total prices, which moves more pricing work into search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short-term rental regulation`}),`: cities increasingly require registration numbers and night caps, which become extra inventory constraints per listing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Embedding-based retrieval`}),` for candidate generation in search is now common alongside geo and keyword filters.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`wall calendar with one box per night`}),`, kept in the hotel office. Brochures in travel agencies (the search index) say which nights look free, but they are printed a little while ago. When a guest actually books, the clerk walks to the wall calendar and writes the name in every box of the stay, all at once, only if every box is empty (atomic conditional update). If two clerks reach the calendar together, one waits for the other's pen (row lock). A pencilled name is erased if the deposit does not arrive in time (hold expiry), and a fax from a partner agency saying a night is taken is copied onto the wall too (calendar sync).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`How do you prevent double booking?`,children:t.jsxs(n.p,{children:[`Model inventory as one row per unit per night with total and booked counts. A booking runs one transaction on the listing's shard that updates every night in the stay with a condition that capacity remains (`,t.jsx(n.code,{children:`booked + blocked + 1 <= total`}),`), in ascending date order, and commits only if the number of updated rows equals the number of nights. Row locks serialize concurrent bookers, and the condition rejects the loser. Alternatively read with versions and update with `,t.jsx(n.code,{children:`WHERE version = :v`}),` (optimistic locking). Never rely on the search index or a replica for this check. Add an idempotency key so retries do not create a second reservation.`]})}),`
`,t.jsx(s,{q:`Optimistic or pessimistic locking here, and why?`,children:t.jsxs(n.p,{children:[`Most listings see very little contention, so `,t.jsx(n.strong,{children:`optimistic`}),` concurrency is cheap: no locks held while the user thinks, and conflicts are rare. The atomic conditional update is effectively optimistic too, with the check embedded in the write. For highly contended inventory (popular hotel, holiday nights) optimistic retries become wasteful, so a short pessimistic `,t.jsx(n.code,{children:`SELECT ... FOR UPDATE`}),` on the nights in a fixed order, or a queue per hot listing, works better. Locks should never be held across the user's checkout time; that is what holds with expiry are for.`]})}),`
`,t.jsx(s,{q:`How does search filter by availability for arbitrary dates?`,children:t.jsx(n.p,{children:`Store availability on each listing's search document: a set of unavailable dates, available date ranges, or a compact bitmap of the next 365 nights. A query then filters by geo, static attributes and "no unavailable date in the requested set" (or bitmap AND mask equals mask). Exact stay prices are computed only for the top candidates. The document is updated from inventory changes through CDC and Kafka, typically within seconds, and the listing page and booking re-check the primary.`})}),`
`,t.jsx(s,{q:`What happens if the guest's payment fails or they leave checkout?`,children:t.jsx(n.p,{children:`The reservation sits in PENDING_PAYMENT with an expiry a few minutes ahead and the nights are held. A failure moves it to FAILED and releases the nights in the same transaction. An abandoned checkout is caught by an expiry worker running a conditional update on reservations past their expiry still in PENDING_PAYMENT, which releases the nights. If the payment outcome is unknown, the hold is kept and the payment is resolved with the same idempotency key or a webhook; nights are not released until the outcome is known.`})}),`
`,t.jsx(s,{q:`How do you make the booking API idempotent?`,children:t.jsxs(n.p,{children:[`The client sends an `,t.jsx(n.code,{children:`Idempotency-Key`}),` generated once per booking attempt. The reservation row stores it with a unique constraint, written in the same transaction as the inventory decrement. A retry finds the existing reservation and returns it with its current status, without touching inventory again. The key also seeds the payment idempotency key, so the payment provider dedupes too. Keys are scoped to the guest and kept at least as long as a client could reasonably retry.`]})}),`
`,t.jsx(s,{q:`How would you handle hotels with many identical rooms versus single homes?`,children:t.jsxs(n.p,{children:[`The same per-night table handles both: for a home, `,t.jsx(n.code,{children:`total`}),` is 1; for a hotel room type, `,t.jsx(n.code,{children:`total`}),` is the number of rooms of that type, and a booking decrements one unit per night. Physical room numbers are assigned later at check-in, which avoids fragmentation problems. Hotels may also have rate plans (refundable, breakfast included) sharing one inventory pool, so price lives on rate plan rows while availability stays on the room type rows. Deliberate overbooking is a configurable allowance above physical capacity.`]})}),`
`,t.jsx(s,{q:`How do you sync calendars with other platforms, and what if they conflict?`,children:t.jsx(n.p,{children:`Import other platforms' iCal feeds by polling with ETag and jitter, convert events into blocked nights and apply them with the same conditional logic; export our own feed. For hotels and professional hosts, prefer channel manager APIs that push changes in seconds. If an import blocks nights that are already booked here, it is a real double booking across platforms: record a conflict, notify the host and support, and let a human resolve it with rebooking or compensation. Never automatically cancel a confirmed guest based on a feed.`})}),`
`,t.jsx(s,{q:`How do you keep the search index consistent with bookings?`,children:t.jsx(n.p,{children:`Treat the index as a derived view. Every inventory change produces an event through CDC or a transactional outbox, keyed by listing so order is preserved, and an indexer applies partial updates with the source version to reject stale writes. Coalesce bursts per listing. Periodically rebuild the index from a snapshot and swap aliases to fix drift and roll the date window. Accept seconds of staleness and protect correctness by re-checking availability on the listing page and inside the booking transaction.`})}),`
`,t.jsx(s,{q:`How do you shard the inventory database?`,children:t.jsxs(n.p,{children:[`Shard by `,t.jsx(n.code,{children:`unit_id`}),` (listing or room type) so that all nights of one stay are in one shard and the booking transaction is local. Hashing spreads load evenly; hot listings do not overwhelm a shard because booking volume per listing is low. Partition rows within a shard by month so past nights can be archived cheaply. Cross-listing queries (a host's dashboard) go to read replicas or a separate store fed by CDC, never across shards in the booking path.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Hotel booking = `,t.jsx(n.strong,{children:`a stale-tolerant search index plus a strictly consistent per-night inventory`}),`. In interviews: model inventory as one row per unit per night, book all nights atomically with a conditional update or optimistic version check in ascending date order on one shard, make the booking API idempotent, hold nights while authorizing payment and expire unpaid holds, always do the final check on the primary, feed the search index through CDC with versioning, and treat external calendar sync as the main remaining double-booking risk.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};