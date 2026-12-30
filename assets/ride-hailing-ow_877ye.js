import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Uber`,summary:`A full system design walkthrough for a ride-hailing service: live driver locations, geospatial indexing with H3, matching and dispatch, surge pricing, the trip state machine, ETA and payments.`,level:`Advanced`,tags:[`HLD`,`Uber`,`ride-hailing`,`geospatial`,`H3`,`geohash`,`quadtree`,`dispatch`,`surge pricing`,`Kafka`,`distributed locks`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A ride-hailing system is a `,t.jsx(n.strong,{children:`real-time marketplace on a map`}),`. Millions of drivers send their location every few seconds. That stream feeds an `,t.jsx(n.strong,{children:`in-memory geospatial index`}),` (hexagonal H3 cells). A `,t.jsx(n.strong,{children:`dispatch service`}),` uses the index to find and rank nearby drivers in milliseconds. A `,t.jsx(n.strong,{children:`trip state machine`}),` with `,t.jsx(n.strong,{children:`atomic driver locks`}),` makes sure no driver gets two riders at once. Surge pricing, ETA and payments all read the same `,t.jsx(n.strong,{children:`Kafka`}),` event streams, so none of them slow down the hot path.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`ride-hailing platform`}),` (Uber, Lyft, Grab, Ola) connects riders who want a trip with nearby drivers. The rider sets a pickup and a drop-off, sees a price and an ETA, and gets a driver within seconds. Both sides track each other live on a map until the trip ends and payment is taken.`]}),`
`,t.jsxs(n.p,{children:[`What makes it hard is not storage. It is the mix of `,t.jsx(n.strong,{children:`very high write volume`}),` (location pings), `,t.jsx(n.strong,{children:`low-latency spatial queries`}),`, and `,t.jsx(n.strong,{children:`strict correctness for a few critical writes`}),` (one driver, one trip, one charge).`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Riders request a ride (pickup, drop-off, product such as UberX or XL) and see an `,t.jsx(n.strong,{children:`upfront price and ETA`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Drivers go online or offline and `,t.jsx(n.strong,{children:`send their location`}),` every few seconds while online.`]}),`
`,t.jsxs(n.li,{children:[`The system `,t.jsx(n.strong,{children:`matches`}),` a rider with a nearby available driver; the driver can accept or decline.`]}),`
`,t.jsxs(n.li,{children:[`Both sides see each other's `,t.jsx(n.strong,{children:`live location`}),` during pickup and the trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trip lifecycle`}),`: requested, matched, driver arriving, in progress, completed, cancelled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Surge pricing`}),` when demand exceeds supply in an area.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Payments`}),` at the end of the trip, receipts, driver payouts.`]}),`
`,t.jsx(n.li,{children:`Ratings and trip history.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Matching latency`}),`: a driver offer within a few seconds of the request; the spatial query itself under 50 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Location freshness`}),`: driver positions on the map at most a few seconds old.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),` for requests and location ingestion (99.99%); an outage strands people on the street.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong consistency for assignment`}),`: a driver is never assigned to two trips at once, and a rider is never charged twice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eventual consistency is fine`}),` for the map view of nearby cars, surge multipliers and analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: each city is served from a nearby region; a city's data rarely needs another region.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 100M monthly riders, 5M drivers, 1M drivers online at peak, location update every 4 s, 20M trips per day, about 100 bytes per location ping.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location writes`}),t.jsx(n.td,{children:`1M drivers / 4 s`}),t.jsxs(n.td,{children:[`about `,t.jsx(n.strong,{children:`250K per second`}),` at peak`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location bandwidth`}),t.jsx(n.td,{children:`250K x 100 B`}),t.jsx(n.td,{children:`about 25 MB/s inbound (small, but many tiny messages)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trip requests`}),t.jsx(n.td,{children:`20M / 86,400 s`}),t.jsx(n.td,{children:`about 230 per second average, peak 5x: about 1,200 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nearby-driver queries`}),t.jsx(n.td,{children:`riders browsing the map, about 10x requests`}),t.jsx(n.td,{children:`about 10K to 20K per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Live index size`}),t.jsx(n.td,{children:`1M drivers x 200 B (id, cell, lat/lng, status, vehicle)`}),t.jsx(n.td,{children:`about 200 MB: fits in memory easily`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location history`}),t.jsx(n.td,{children:`250K/s x 100 B x 86,400 s`}),t.jsx(n.td,{children:`about 2 TB per day, to cold storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trips storage`}),t.jsx(n.td,{children:`20M x 2 KB`}),t.jsx(n.td,{children:`about 40 GB per day`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~250K/s`,label:`driver location updates at peak`},{value:`4 s`,label:`typical driver ping interval`},{value:`~200 MB`,label:`live driver index, all in memory`},{value:`~1.2K/s`,label:`peak ride requests`},{value:`under 50 ms`,label:`nearby-driver spatial query`},{value:`~2 TB/day`,label:`raw location history`}]}),`
`,t.jsxs(n.p,{children:[`The key insight: the `,t.jsx(n.strong,{children:`write rate is huge but the live state is tiny`}),`. Only the latest position per driver matters for matching, so the live index belongs in memory, sharded by geography, and the full history goes to a log.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Driver app, while online (WebSocket or gRPC stream, batched every 4 s)
PUT /v1/drivers/{driverId}/location
{ "lat": 18.5204, "lng": 73.8567, "heading": 92, "speedMps": 8.4,
  "accuracyM": 5, "ts": "2026-12-30T09:15:04Z", "seq": 1042 }
204 No Content

# Rider app
POST /v1/fare-estimates
{ "pickup": { "lat": 18.5204, "lng": 73.8567 }, "dropoff": { "lat": 18.5590, "lng": 73.7868 }, "product": "UBERX" }
200 OK
{ "fareId": "fe_93k", "price": { "amount": 24800, "currency": "INR", "surge": 1.3 },
  "etaSec": 240, "expiresAt": "2026-12-30T09:17:04Z" }

POST /v1/trips
Idempotency-Key: 6f1c2e9a-...
{ "fareId": "fe_93k", "paymentMethodId": "pm_123" }
201 Created
{ "tripId": "t_77", "state": "MATCHING" }

# Driver app
POST /v1/trips/{tripId}/accept      -> 200 OK or 409 Conflict (already taken)
POST /v1/trips/{tripId}/arrived
POST /v1/trips/{tripId}/start
POST /v1/trips/{tripId}/complete

# Both apps: live updates pushed over a persistent connection
WS /v1/stream   events: DRIVER_ASSIGNED, DRIVER_LOCATION, TRIP_STARTED, TRIP_COMPLETED
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`fare estimate`}),` is locked for a short window (`,t.jsx(n.code,{children:`fareId`}),`), so the price the rider saw is the price they get.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`POST /v1/trips`}),` carries an `,t.jsx(n.strong,{children:`Idempotency-Key`}),`: a retry on a flaky mobile network must not create two trips.`]}),`
`,t.jsxs(n.li,{children:[`Location updates go over a `,t.jsx(n.strong,{children:`persistent connection`}),`, not a new HTTPS request every 4 s; the handshake cost would dwarf the payload.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Why this store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`In-memory geo index (Redis or custom service)`}),t.jsx(n.td,{children:`Latest driver position, cell, status`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`driverId`}),`, plus cell to driver set`]}),t.jsx(n.td,{children:`250K writes/s, millisecond reads, data is disposable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Trips DB (sharded SQL or Docstore-like)`}),t.jsx(n.td,{children:`Trip row: rider, driver, state, fare, timestamps, version`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`tripId`}),`, sharded by city or trip id`]}),t.jsx(n.td,{children:`Transactions and conditional updates on state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Driver profile DB`}),t.jsx(n.td,{children:`Vehicle, documents, rating, product eligibility`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`driverId`})}),t.jsx(n.td,{children:`Read-mostly, cached`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka topics`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`driver-locations`}),`, `,t.jsx(n.code,{children:`trip-events`}),`, `,t.jsx(n.code,{children:`demand-signals`})]}),t.jsxs(n.td,{children:[`keyed by `,t.jsx(n.code,{children:`driverId`}),` or `,t.jsx(n.code,{children:`tripId`})]}),t.jsx(n.td,{children:`Fan out to surge, ETA, analytics, fraud`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object storage / data lake`}),t.jsx(n.td,{children:`Location history, GPS traces`}),t.jsx(n.td,{children:`date + city`}),t.jsx(n.td,{children:`Cheap, for ML, disputes and fare recalculation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payments ledger`}),t.jsx(n.td,{children:`Authorizations, captures, payouts`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`paymentId`}),`, idempotency key`]}),t.jsx(n.td,{children:`Double-entry, append-only, strongly consistent`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`Table: trips   (partition key: trip_id)
  trip_id        string   PK
  city_id        string
  rider_id       string
  driver_id      string   nullable until matched
  state          enum     REQUESTED | MATCHING | ACCEPTED | ARRIVING | IN_PROGRESS | COMPLETED | CANCELLED
  fare_id        string   locked upfront price
  pickup, dropoff lat/lng
  version        int      for compare-and-set updates
  created_at, accepted_at, started_at, completed_at
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Location ingestion on top, request and dispatch in the middle, async consumers below
flowchart LR
  DA([Driver app]) --> GW["Edge gateway · WebSocket / gRPC"]
  RA([Rider app]) --> GW
  GW --> LOC["Location service"]
  LOC --> GEO[("Geo index · H3 cells in memory")]
  LOC -- "driver-locations" --> K[["Kafka"]]
  GW --> TRIP["Trip service · state machine"]
  TRIP --> TDB[("Trips DB")]
  TRIP --> DISP["Dispatch / matching service"]
  DISP --> GEO
  DISP --> ETA["ETA service · routing + ML"]
  DISP --> LOCK[("Driver lock store · Redis / etcd")]
  TRIP -- "trip-events" --> K
  K --> SURGE["Surge pricing · Flink"]
  K --> LAKE[("Data lake · location history")]
  K --> PAY["Payments service"]
  SURGE --> PRICE["Pricing service"]
  PRICE --> GW
  PAY --> PSP["Payment provider"]
  TRIP --> PUSH["Push / realtime gateway"]
  PUSH --> DA
  PUSH --> RA
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge gateway`}),` keeps millions of long-lived connections and routes messages; it holds no business state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Location service`}),` updates the geo index and appends every ping to Kafka.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dispatch`}),` is the brain: it queries the geo index, asks the ETA service for real road times, ranks candidates and offers the trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trip service`}),` owns the trip state machine and is the only writer of trip state.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Surge, payments, analytics`}),` all consume Kafka asynchronously.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-driver-location-ingestion`,children:`Step 6: Driver location ingestion`}),`
`,t.jsx(l,{title:`One driver location update, from phone to index`,height:340,nodes:[{id:`drv`,label:`Driver app`,sub:`online, idle`,x:9,y:50,kind:`client`},{id:`gw`,label:`Edge gateway`,sub:`WebSocket`,x:30,y:50,kind:`edge`},{id:`loc`,label:`Location service`,sub:`shard: Pune`,x:54,y:50,kind:`service`},{id:`geo`,label:`Geo index`,sub:`H3 res 9 cells`,x:84,y:18,kind:`cache`},{id:`kafka`,label:`Kafka`,sub:`driver-locations`,x:84,y:82,kind:`queue`},{id:`surge`,label:`Surge + ETA`,sub:`Flink consumers`,x:54,y:86,kind:`worker`}],steps:[{from:`drv`,to:`gw`,label:`LOC lat,lng,heading seq=1042`,detail:`Every 4 seconds the app sends a small frame on its already-open WebSocket. No new TLS handshake per update.`},{from:`gw`,to:`loc`,label:`gRPC UpdateLocation(d_881)`,detail:`The gateway routes by city to the location shard that owns this area.`},{from:`loc`,to:`loc`,label:`latLngToCell(9) = 8960145b...`,detail:`The service converts the point to an H3 cell id and drops out-of-order pings by comparing seq numbers.`},{from:`loc`,to:`geo`,label:`SREM old cell, SADD new cell`,detail:`Only when the driver crosses a cell boundary does the cell membership change. Otherwise only the position field is overwritten.`},{from:`loc`,to:`geo`,label:`HSET drv:d_881 lat lng ts`,detail:`The latest position and a timestamp are written with a short TTL, so a driver whose phone dies disappears from matching on its own.`},{from:`loc`,to:`kafka`,label:`produce key=d_881`,detail:`The ping is appended to Kafka, keyed by driver so all updates for one driver stay in order on one partition.`},{from:`kafka`,to:`surge`,label:`consume batch (500 msgs)`,detail:`Surge and ETA pipelines count supply per cell and learn live road speeds. They never block ingestion.`},{from:`gw`,to:`drv`,label:`ACK seq=1042`,tone:`ok`,detail:`A tiny ack lets the app know it can drop its local buffer. If the network blipped, the app resends the latest point only.`}]}),`
`,t.jsx(n.p,{children:`Practical details:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batch on the device`}),`: when the network is poor the app buffers points and sends only the newest for matching, while the full trace is uploaded later for fare calculation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adaptive frequency`}),`: idle drivers can ping every 4 to 5 s; drivers on a trip may ping more often so the rider's map is smooth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map matching`}),`: raw GPS jitters. A Kalman filter or map matcher snaps points to roads before they are used for ETA and fares.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-geospatial-indexing`,children:`Step 7: Geospatial indexing`}),`
`,t.jsxs(n.p,{children:[`The core query is: `,t.jsx(n.strong,{children:`which available drivers are within about 2 km of this point?`}),` A plain database scan over 1M rows on every request is far too slow, and a 2D range query on latitude and longitude does not use a normal B-tree well. We need a spatial index.`]}),`
`,t.jsx(i,{items:[{title:`Geohash`,tagline:`Interleave lat/lng bits into a base32 string`,points:[`Nearby points share a prefix, so a prefix scan finds an area`,"Easy: works in any KV store or `GEOSEARCH` in Redis",`Cells are rectangles that change shape with latitude`,`Edge problem: close points can sit in different prefixes, so query the 8 neighbours too`]},{title:`Quadtree`,tagline:`Recursively split a square into 4 until each leaf holds few drivers`,points:[`Adapts to density: small cells downtown, huge cells in the desert`,`Good for k-nearest searches`,`Must rebalance as drivers move, which is costly at 250K updates/s`,`Usually an in-memory structure per server`]},{title:`H3 (Uber)`,tagline:`Hierarchical hexagons, 16 resolutions`,points:[`Every neighbour of a hexagon is the same distance away, so rings are uniform`,"`gridDisk(cell, k)` returns all cells within k rings in one call",`Fixed grid: no rebalancing as drivers move`,`Ideal unit for surge, supply and demand counts`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Search: convert the rider point to a cell, expand k rings, then filter by real distance
flowchart LR
  P["Rider pickup lat/lng"] --> C["latLngToCell, res 9"]
  C --> R["gridDisk, k = 2 · 19 cells"]
  R --> L["Look up driver sets for each cell"]
  L --> F["Filter: available, product, fresh ping"]
  F --> H["Haversine distance, top 20"]
  H --> E["ETA service: road time for each"]
  E --> RANK["Rank candidates"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Resolution choice`}),`: H3 resolution 9 cells are about 0.1 km² (edge about 175 m). A ring of k = 2 (19 cells) covers roughly a 600 to 700 m radius; expand k if too few drivers are found.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding the index`}),`: shard by `,t.jsx(n.strong,{children:`coarse cell`}),` (for example H3 resolution 4 or by city). All the drivers in a city live on a few nodes, so a nearby search touches one shard. Cells on a shard border query two shards.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot cities`}),`: a busy city shard is replicated; reads (nearby queries) can go to replicas, writes to the leader.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Straight-line distance is not enough`}),`: a driver 300 m away across a river may be 10 minutes away. Spatial search produces candidates; the `,t.jsx(n.strong,{children:`ETA service`}),` ranks them by real road time.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-ride-request-match-accept-start`,children:`Step 8: Ride request, match, accept, start`}),`
`,t.jsx(l,{title:`Ride request to trip start`,height:400,nodes:[{id:`rider`,label:`Rider app`,sub:`Pune, UberX`,x:9,y:20,kind:`client`},{id:`trip`,label:`Trip service`,sub:`state machine`,x:36,y:20,kind:`service`},{id:`disp`,label:`Dispatch`,sub:`matching`,x:62,y:50,kind:`service`},{id:`geo`,label:`Geo index`,sub:`H3 cells`,x:88,y:20,kind:`cache`},{id:`lock`,label:`Driver locks`,sub:`Redis`,x:88,y:82,kind:`db`},{id:`drv`,label:`Driver app`,sub:`d_881`,x:36,y:82,kind:`client`}],steps:[{from:`rider`,to:`trip`,label:`POST /v1/trips fareId=fe_93k`,detail:`The rider confirms the upfront price. The trip is stored as REQUESTED with the idempotency key, then moved to MATCHING.`},{from:`trip`,to:`disp`,label:`Match(t_77, cell, UBERX)`,detail:`The trip service hands the trip to dispatch for the pickup cell and the product requested.`},{from:`disp`,to:`geo`,label:`gridDisk(cell, 2) available`,detail:`Dispatch reads the driver sets for 19 hexagons around the pickup and filters to available UberX drivers with a fresh ping.`},{from:`geo`,to:`disp`,label:`14 candidates`,detail:`Positions and headings come back from memory in a few milliseconds.`},{from:`disp`,to:`disp`,label:`rank by ETA, rating, heading`,detail:`The ETA service gives real road times. d_881 is 3 minutes away and already heading toward the rider, so it wins.`},{from:`disp`,to:`lock`,label:`SET lock:d_881 t_77 NX PX 20000`,detail:`An atomic set-if-absent reserves the driver. If another dispatcher already holds the lock, this fails and dispatch tries the next candidate.`},{from:`disp`,to:`drv`,label:`OFFER t_77 (15 s to accept)`,detail:`The offer is pushed over the driver’s open connection with pickup location and estimated earnings.`},{from:`drv`,to:`trip`,label:`POST /v1/trips/t_77/accept`,tone:`ok`,detail:`The trip service updates the row with compare-and-set: only if state is MATCHING and version matches. A second accept would get 409.`},{from:`trip`,to:`rider`,label:`WS DRIVER_ASSIGNED eta=180s`,tone:`ok`,detail:`The rider sees the driver, car and live position. The driver is marked on-trip in the geo index so no one else is offered them.`},{from:`drv`,to:`trip`,label:`POST /v1/trips/t_77/start`,detail:`At pickup the driver starts the trip. The state moves ARRIVING to IN_PROGRESS and the meter (route trace) begins.`}]}),`
`,t.jsx(n.h2,{id:`step-9-trip-state-machine`,children:`Step 9: Trip state machine`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Every transition is a conditional write on the trip row
stateDiagram-v2
  [*] --> Requested
  Requested --> Matching: fare locked
  Matching --> Accepted: driver accepts
  Matching --> Matching: offer timeout, next driver
  Matching --> NoDrivers: no candidates after retries
  Accepted --> Arriving: driver en route
  Arriving --> InProgress: driver starts trip
  InProgress --> Completed: driver ends trip
  Requested --> Cancelled: rider cancels
  Matching --> Cancelled: rider cancels
  Accepted --> Cancelled: either side cancels
  Arriving --> Cancelled: either side cancels, fee may apply
  Completed --> [*]
  Cancelled --> [*]
  NoDrivers --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The trip service is the `,t.jsx(n.strong,{children:`single writer`}),` for trip state. Each transition is `,t.jsx(n.code,{children:`UPDATE trips SET state = 'ACCEPTED', driver_id = ?, version = version + 1 WHERE trip_id = ? AND state = 'MATCHING' AND version = ?`}),`. Zero rows updated means someone else won the race.`]}),`
`,t.jsxs(n.li,{children:[`Every transition emits a `,t.jsx(n.code,{children:`trip-events`}),` message to Kafka (via an `,t.jsx(n.strong,{children:`outbox table`}),` so the DB write and the event can never disagree).`]}),`
`,t.jsxs(n.li,{children:[`Long-running timers (offer timeout, cancellation fee window, no-show after 5 minutes) are handled by a `,t.jsx(n.strong,{children:`durable workflow engine`}),` or a delayed-message queue, not in-process timers that die with the server.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-matching-and-avoiding-double-booking`,children:`Step 10: Matching and avoiding double booking`}),`
`,t.jsx(n.p,{children:`This is the hardest correctness problem. Many dispatchers run in parallel. Two riders a few metres apart can both pick the same "best" driver in the same millisecond.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two dispatchers race for one driver; only one atomic reservation can win
sequenceDiagram
  autonumber
  participant D1 as Dispatcher A (trip t_77)
  participant D2 as Dispatcher B (trip t_78)
  participant L as Lock store
  participant DR as Driver d_881
  D1->>L: SET lock:d_881 t_77 NX PX 20000
  D2->>L: SET lock:d_881 t_78 NX PX 20000
  L-->>D1: OK
  L-->>D2: nil (already held)
  D2->>D2: try next candidate
  D1->>DR: OFFER t_77
  DR-->>D1: accept
  Note over D1,L: trip row CAS MATCHING to ACCEPTED, driver status set to ON_TRIP
  D1->>L: release lock or let it expire
`})}),`
`,t.jsx(n.p,{children:`Layers of protection:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reserve before offering`}),`: an atomic set-if-absent with a TTL (`,t.jsx(n.code,{children:`SET NX PX`}),` in Redis, or a lease in etcd). The TTL is slightly longer than the offer timeout, so a crashed dispatcher cannot hold a driver forever.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compare-and-set on the source of truth`}),`: when the driver accepts, the trip row and the driver status row are updated conditionally (`,t.jsx(n.code,{children:`WHERE state = 'MATCHING'`}),`, `,t.jsx(n.code,{children:`WHERE status = 'AVAILABLE'`}),`). Redis locks alone are not fully safe under failover, so the database CAS is the final guard.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing`}),`: include the trip id in the lock value and check it on release, so dispatcher A never releases a lock that has since been taken by B.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard dispatch by geography`}),`: if one dispatcher instance owns a city zone, most races disappear because candidates are chosen in a single process. Uber's earlier dispatch system used consistent hashing (Ringpop) to give each worker ownership of a part of the map.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`greedy-vs-batched-matching`,children:`Greedy vs batched matching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Greedy`}),`: match each request as it arrives with the best free driver. Simple and fast, but locally optimal choices can be bad overall.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batched`}),`: collect requests for 1 to 2 seconds in a zone and solve an `,t.jsx(n.strong,{children:`assignment problem`}),` (bipartite matching minimising total ETA). This cuts the total pickup time across all riders and is what large platforms do in dense cities.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-surge-pricing-eta-and-payments`,children:`Step 11: Surge pricing, ETA and payments`}),`
`,t.jsx(n.h3,{id:`surge-supply-and-demand`,children:`Surge (supply and demand)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Flink consumes `,t.jsx(n.code,{children:`driver-locations`}),` and `,t.jsx(n.code,{children:`demand-signals`}),` (app opens, fare estimates, requests) and counts `,t.jsx(n.strong,{children:`supply and demand per H3 cell`}),` over sliding windows of about 1 to 2 minutes.`]}),`
`,t.jsx(n.li,{children:`A pricing model turns the ratio into a multiplier per cell, smoothed in time and across neighbouring hexagons so prices do not jump block by block.`}),`
`,t.jsxs(n.li,{children:[`Multipliers are written to a fast store (Redis) that the `,t.jsx(n.strong,{children:`pricing service`}),` reads when building a fare estimate. The price is locked into `,t.jsx(n.code,{children:`fareId`}),` for a few minutes.`]}),`
`,t.jsx(n.li,{children:`Surge also nudges supply: driver apps show a heat map of high-demand cells.`}),`
`]}),`
`,t.jsx(n.h3,{id:`eta`,children:`ETA`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Road graph plus `,t.jsx(n.strong,{children:`live speeds`}),` learned from the location stream (thousands of drivers are moving on every major road).`]}),`
`,t.jsxs(n.li,{children:[`A routing engine (contraction hierarchies or similar) gives a base route time; an `,t.jsx(n.strong,{children:`ML model`}),` corrects it for time of day, events and pickup quirks. Uber has written publicly about its deep-learning ETA model (DeepETA).`]}),`
`,t.jsx(n.li,{children:`ETAs are needed for both ranking candidates (many short queries) and showing the rider (one longer query), so the service caches results per cell pair for a short time.`}),`
`]}),`
`,t.jsx(n.h3,{id:`payments`,children:`Payments`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`At request time, `,t.jsx(n.strong,{children:`authorize`}),` (place a hold) on the card for the upfront price. At completion, `,t.jsx(n.strong,{children:`capture`}),` the final amount. Both calls carry an idempotency key derived from the trip id.`]}),`
`,t.jsxs(n.li,{children:[`Payments consume `,t.jsx(n.code,{children:`TRIP_COMPLETED`}),` from Kafka, so a slow payment provider never blocks ending a trip.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`double-entry ledger`}),` records rider charge, driver earnings, platform fee and taxes; driver payouts are batched daily or on demand.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection tier`}),`: millions of persistent connections. Use many stateless gateway nodes with a connection registry (driver id to gateway node) so dispatch can push an offer to the right socket.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Location writes`}),`: in-memory only on the hot path; history goes to Kafka then the data lake. Partition Kafka by driver id.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo index`}),`: shard by city or coarse H3 cell; replicate hot cities; keep each shard small enough to rebuild from Kafka in seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dispatch`}),`: partition by geography; one zone is handled by one leader to reduce lock contention; batch matching in dense zones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trips DB`}),`: sharded by trip id or city; transitions are single-row conditional writes, so they scale horizontally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regional isolation`}),`: each city is pinned to a home region. A region failure moves whole cities to another region, not individual trips.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Events like New Year's Eve`}),`: pre-scale gateways and dispatch for known peaks; surge pricing reduces demand and pulls in supply.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geo index node lost`}),t.jsx(n.td,{children:`Drivers in that area invisible to matching`}),t.jsx(n.td,{children:`Replicas; rebuild from the last few seconds of Kafka; drivers re-ping within 4 s anyway`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Driver phone loses signal`}),t.jsx(n.td,{children:`Stale position, ghost driver offered`}),t.jsx(n.td,{children:`TTL on positions; only match drivers with a ping in the last ~15 s`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dispatcher crashes holding a lock`}),t.jsx(n.td,{children:`Driver stuck as reserved`}),t.jsx(n.td,{children:`Lock TTL a bit longer than the offer timeout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis lock failover loses a lock`}),t.jsx(n.td,{children:`Two dispatchers might offer the same driver`}),t.jsx(n.td,{children:`Database CAS on accept is the final guard; second accept gets 409`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Driver accepts but ack is lost`}),t.jsx(n.td,{children:`Driver thinks accepted, rider sees nothing`}),t.jsx(n.td,{children:`Accept is idempotent; app retries; state is read from the trip service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Payment provider down`}),t.jsx(n.td,{children:`Cannot capture at trip end`}),t.jsx(n.td,{children:`Trip still completes; payment retried from Kafka with idempotency key; fall back to a second provider`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Cities in that region down`}),t.jsx(n.td,{children:`Pre-replicated trip data, city failover to a backup region, apps reconnect to the new region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka lag`}),t.jsx(n.td,{children:`Surge and ETA slightly stale`}),t.jsx(n.td,{children:`Acceptable; alert on lag; matching does not depend on Kafka`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spatial index`}),t.jsx(n.td,{children:`H3 hexagons in memory`}),t.jsx(n.td,{children:`Geohash is simpler but has uneven cells and edge effects; quadtree needs rebalancing under constant movement`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location storage`}),t.jsx(n.td,{children:`Latest position in memory, history in Kafka and a lake`}),t.jsx(n.td,{children:`Writing every ping to a database costs a lot for data nobody reads in real time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transport`}),t.jsx(n.td,{children:`Persistent WebSocket or gRPC stream`}),t.jsx(n.td,{children:`HTTPS per ping wastes battery and handshakes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Assignment safety`}),t.jsx(n.td,{children:`Short-TTL lock plus database CAS`}),t.jsx(n.td,{children:`Lock alone is unsafe on failover; CAS alone lets two drivers get offers for nothing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Matching`}),t.jsx(n.td,{children:`Batched in dense zones, greedy elsewhere`}),t.jsx(n.td,{children:`Pure greedy gives worse total pickup time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Async work`}),t.jsx(n.td,{children:`Surge, payments, analytics on Kafka`}),t.jsx(n.td,{children:`Synchronous calls would add latency and failure points to matching`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Strong for trip and payment, eventual for maps and surge`}),t.jsx(n.td,{children:`Strong everywhere would not scale to 250K writes/s`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Hot path (locations and nearby search) is entirely in memory and sharded by geography`,`Hexagonal cells give uniform neighbour search and a natural unit for surge and analytics`,`Lock plus CAS makes double booking impossible even under races and failover`,`Kafka lets many teams build on the same streams without touching ingestion`],cons:[`Many moving parts: gateways, geo shards, dispatch, ETA, Flink, workflow engine`,`City shards can get hot and need careful capacity planning for events`,`In-memory index must be rebuilt after failures, briefly hiding drivers`,`Batched matching adds a second or two of waiting before an offer`]}),`
`,t.jsx(n.h2,{id:`how-real-companies-do-it`,children:`How real companies do it`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` created `,t.jsx(n.strong,{children:`H3`}),`, a hexagonal hierarchical spatial index, and open-sourced it in 2018. It uses H3 for surge pricing, supply and demand analysis and many marketplace features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber's`}),` earlier dispatch system (DISCO) was written in Node.js and used `,t.jsx(n.strong,{children:`Ringpop`}),`, its consistent-hashing library, to spread geographic work across workers. Earlier work also used Google's `,t.jsx(n.strong,{children:`S2`}),` cells.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` runs one of the largest `,t.jsx(n.strong,{children:`Kafka`}),` deployments in the industry, carrying driver locations, trip events and logs, and built `,t.jsx(n.strong,{children:`Cadence`}),`, a durable workflow engine (Temporal is a fork of it).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber`}),` has published its `,t.jsx(n.strong,{children:`DeepETA`}),` model, a deep-learning layer that corrects routing-engine ETAs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lyft`}),` and `,t.jsx(n.strong,{children:`Grab`}),` describe similar designs publicly: geospatial sharding of driver supply, Kafka-style event streams and batched dispatch in dense areas.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Batched and ML-driven dispatch`}),` is standard: platforms solve assignment problems over short windows and predict where demand will appear, positioning drivers before requests arrive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`H3 is now a common tool`}),` outside Uber: Snowflake and Databricks ship native H3 functions and DuckDB has an H3 extension, so analysts can aggregate by hexagon directly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durable execution engines`}),` (Temporal, Cadence, AWS Step Functions) replace hand-written timers for long-running trip and payment workflows.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Autonomous vehicles`}),` join the same marketplace: Uber dispatches Waymo robotaxis in some US cities, which adds a new supply type to matching.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upfront pricing`}),` is the norm, so fare estimation and price locking are on the critical path, not just the final meter.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`taxi radio dispatcher`}),` with a wall map divided into honeycomb cells. Drivers call in their position every few seconds and the dispatcher moves their pin. When a customer calls, the dispatcher looks at the cell and the rings around it, picks the closest driver by actual driving time, and puts a `,t.jsx(n.strong,{children:`"reserved" clip`}),` on that pin before calling them, so a second dispatcher at the next desk cannot send the same driver elsewhere. A colleague in the corner counts callers and free drivers per cell and raises prices where the queue is long.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How do you find the nearest available drivers quickly?`,children:t.jsxs(n.p,{children:[`Keep the latest position of every online driver in an `,t.jsx(n.strong,{children:`in-memory spatial index`}),`. Convert each point to a cell (H3 or geohash) and keep a set of driver ids per cell. For a request, convert the pickup point to a cell, expand to neighbouring cells (`,t.jsx(n.code,{children:`gridDisk`}),` with k rings in H3, or the 8 neighbouring geohashes), collect candidates, filter by status, product and ping freshness, then compute straight-line distance. Finally, ask the `,t.jsx(n.strong,{children:`ETA service`}),` for real road times for the top 10 to 20 and rank by that. Shard the index by city or coarse cell so a query touches one shard.`]})}),`
`,t.jsx(c,{q:`Why does Uber use hexagons (H3) instead of geohash squares?`,children:t.jsxs(n.p,{children:[`In a square grid, a cell has 4 edge neighbours and 4 corner neighbours at different distances. In a hexagonal grid, `,t.jsx(n.strong,{children:`all 6 neighbours are the same distance away`}),`, so expanding rings gives an almost circular search area and smoothing values (like surge) across neighbours is uniform. Geohash cells also change shape with latitude and have prefix edge cases where two close points share no prefix. H3 is hierarchical (16 resolutions) so you can roll up counts from small to large cells. Geohash is still fine and simpler when you already have Redis `,t.jsx(n.code,{children:`GEOSEARCH`}),`.`]})}),`
`,t.jsx(c,{q:`How do you prevent one driver from being assigned to two riders?`,children:t.jsxs(n.p,{children:[`Use two layers. First, before offering a trip, `,t.jsx(n.strong,{children:`reserve the driver`}),` with an atomic set-if-absent that has a TTL (`,t.jsx(n.code,{children:`SET lock:driver trip NX PX 20000`}),` in Redis or an etcd lease); if it fails, try the next candidate. Second, on accept, make a `,t.jsx(n.strong,{children:`conditional write`}),` on the source of truth: update the trip only if its state is still MATCHING and the driver row only if status is AVAILABLE. If either affects zero rows, return 409. The lock reduces wasted offers; the CAS guarantees correctness even if the lock store fails over. Sharding dispatch by zone further reduces races.`]})}),`
`,t.jsx(c,{q:`How do you handle 250K location updates per second?`,children:t.jsxs(n.p,{children:[`Use persistent connections (WebSocket or gRPC streams) through a fleet of stateless gateways. Write only the `,t.jsx(n.strong,{children:`latest`}),` position to an in-memory store sharded by geography, with a short TTL, and skip the write when nothing meaningful changed. Append every ping to `,t.jsx(n.strong,{children:`Kafka`}),` partitioned by driver id for history, ETA learning and surge, and move it to cheap object storage. Do not write each ping to a relational database. Drop out-of-order pings using a sequence number.`]})}),`
`,t.jsx(c,{q:`How would you compute surge pricing?`,children:t.jsxs(n.p,{children:[`Stream driver locations and demand signals (app opens, fare estimates, requests) into a stream processor such as Flink. Aggregate `,t.jsx(n.strong,{children:`supply and demand per H3 cell`}),` over sliding windows of one to two minutes. A pricing model maps the demand-to-supply ratio to a multiplier, smoothed over neighbouring cells and over time to avoid flicker. Store the multipliers in a fast key-value store for the pricing service, and lock the price into a fare quote the rider accepts. Add caps and rules for emergencies, which many cities and platforms require.`]})}),`
`,t.jsx(c,{q:`What happens if the driver's app loses connectivity during a trip?`,children:t.jsx(n.p,{children:`The app keeps recording GPS locally and buffers points. The trip stays IN_PROGRESS on the server; the rider sees the last known position with a note that it is stale. When the connection returns, the app uploads the buffered trace, which is used for the final fare and dispute resolution. Ending the trip is an idempotent API call, so retries are safe. If the driver never reconnects, support tools and the route trace let an operator close the trip, and the upfront price means the fare does not depend on the meter.`})}),`
`,t.jsx(c,{q:`Greedy matching or batched matching?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Greedy`}),` assigns each request immediately to the best free driver: lowest latency and simplest, but locally good choices can leave other riders with long pickups. `,t.jsx(n.strong,{children:`Batched`}),` matching collects requests and free drivers in a zone for one to two seconds and solves an assignment problem that minimises total pickup time. It improves the system-wide outcome in dense cities at the cost of a short delay. A common design uses batched matching in busy zones and greedy matching in quiet areas.`]})}),`
`,t.jsx(c,{q:`How do you design ETA estimation?`,children:t.jsxs(n.p,{children:[`Build a road graph and a routing engine (for example with contraction hierarchies) for fast shortest-path queries. Feed it `,t.jsx(n.strong,{children:`live segment speeds`}),` derived from the driver location stream. Then apply an ML model that corrects the routing time using time of day, weather, events and pickup-point history. Cache results for short periods per origin and destination cell. Dispatch uses many cheap ETA queries to rank candidates; the rider screen uses a more precise one.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Ride-hailing = `,t.jsx(n.strong,{children:`a geo-sharded in-memory index fed by a firehose of location pings, plus a strictly consistent trip state machine`}),`. In interviews: estimate about 250K location writes per second but only about 200 MB of live state, choose H3 (or geohash) cells with ring search, rank by ETA, reserve drivers with a TTL lock and confirm with a database CAS, model the trip as a state machine with an outbox to Kafka, and keep surge, ETA learning and payments asynchronous.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};