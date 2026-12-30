import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Google Maps`,summary:`A full system design walkthrough for a mapping and navigation service: raster and vector tiles, road graph routing with Dijkstra, A* and contraction hierarchies, graph partitioning, live traffic from location pings, ETA prediction, rerouting and offline maps.`,level:`Advanced`,tags:[`HLD`,`Google Maps`,`map tiles`,`vector tiles`,`routing`,`Dijkstra`,`A*`,`contraction hierarchies`,`traffic`,`ETA`,`geospatial`],order:16};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Google Maps is three systems sharing a road graph. `,t.jsx(n.strong,{children:`Map rendering`}),` serves pre-generated `,t.jsx(n.strong,{children:`tiles`}),` (now mostly `,t.jsx(n.strong,{children:`vector tiles`}),`) from a CDN by zoom, x and y. `,t.jsx(n.strong,{children:`Routing`}),` answers shortest-time queries on a graph with hundreds of millions of edges using `,t.jsx(n.strong,{children:`preprocessed hierarchies`}),` (contraction hierarchies or partition-based overlays) so a cross-country route takes milliseconds instead of minutes. `,t.jsx(n.strong,{children:`Live traffic`}),` ingests location pings from millions of phones, map-matches them to road segments, and turns speeds into `,t.jsx(n.strong,{children:`edge weights`}),` and `,t.jsx(n.strong,{children:`ETA predictions`}),` that routing and navigation use to reroute drivers.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A mapping service lets users `,t.jsx(n.strong,{children:`view a map`}),` at any zoom level anywhere on Earth, `,t.jsx(n.strong,{children:`search places`}),`, get `,t.jsx(n.strong,{children:`directions`}),` between two points for driving, walking, cycling or transit, see `,t.jsx(n.strong,{children:`live traffic`}),`, get an `,t.jsx(n.strong,{children:`ETA`}),`, and follow `,t.jsx(n.strong,{children:`turn-by-turn navigation`}),` that adapts when conditions change. Some regions can be downloaded for `,t.jsx(n.strong,{children:`offline`}),` use.`]}),`
`,t.jsxs(n.p,{children:[`Finding nearby places is covered in `,t.jsx(n.a,{href:`#/hld-case-studies/proximity-service`,children:`Design a Proximity Service`}),`, and real-time location tracking of a fleet in `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`Design Ride-Hailing`}),`. This page focuses on tiles, routing, traffic and navigation.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Render the map`}),`: pan and zoom smoothly from world view to street level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Directions`}),`: route from A to B (with optional waypoints) by travel mode; return alternatives with distance and ETA.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Live traffic`}),` layer and traffic-aware ETAs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Navigation`}),`: turn-by-turn instructions, progress tracking, `,t.jsx(n.strong,{children:`rerouting`}),` when the driver deviates or a faster route appears.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline maps`}),`: download a region's map and routing data.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low latency`}),`: tiles from the edge in tens of milliseconds; route computation p99 under about 1 second, typically much less.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Highly available`}),`: navigation failing mid-drive is a safety issue; the client must degrade gracefully.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Accurate ETAs`}),`: errors matter to users and to downstream businesses (deliveries, ride-hailing).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: traffic reflects reality within a minute or two; map data changes (new roads, closures) within hours to days.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global scale`}),`: over a billion monthly users, very large numbers of route requests daily.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Battery and data efficiency`}),` on mobile.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`How map data is collected (street imagery, satellite, contributor edits), place search ranking, Street View, public transit schedule ingestion in depth.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 1B monthly users, 100M daily navigation sessions averaging 20 minutes, phones send a location ping every 5 seconds while navigating, 1B route requests per day, the road graph has about 1B nodes and 2B directed edges worldwide (order of magnitude).`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Location pings`}),t.jsx(n.td,{children:`100M sessions x 240 pings / 86,400`}),t.jsx(n.td,{children:`about 280K pings per second on average, over 1M at peak`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ping bandwidth`}),t.jsx(n.td,{children:`280K x 100 B`}),t.jsx(n.td,{children:`about 28 MB per second ingest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Route requests`}),t.jsx(n.td,{children:`1B / 86,400`}),t.jsx(n.td,{children:`about 12K per second, peaks several times higher`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raster tiles`}),t.jsx(n.td,{children:`zoom 21 has 4^21 tiles, about 4 trillion`}),t.jsx(n.td,{children:`cannot pre-render all; render high zooms only where there is data or on demand`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector tile set`}),t.jsx(n.td,{children:`a whole-planet vector tile set at zoom 0 to 14`}),t.jsx(n.td,{children:`on the order of 100 GB, client renders higher zooms from zoom 14 data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Road graph in memory`}),t.jsx(n.td,{children:`1B nodes x 16 B + 2B edges x 16 B`}),t.jsx(n.td,{children:`about 50 GB raw, plus preprocessing shortcuts; needs partitioning`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~280K/s`,label:`location pings while navigating, average`},{value:`~12K/s`,label:`route computations, average`},{value:`4^z`,label:`tiles at zoom z, about 4 trillion at zoom 21`},{value:`ms`,label:`continental route with contraction hierarchies`},{value:`1-2 min`,label:`target freshness of live traffic`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /tiles/v1/{style}/{z}/{x}/{y}.mvt          # vector tile, served by CDN
GET /tiles/v1/raster/{z}/{x}/{y}.png           # raster fallback, satellite imagery

POST /v1/directions
{ "origin": { "lat": 48.8584, "lng": 2.2945 },
  "destination": { "lat": 48.8606, "lng": 2.3376 },
  "mode": "driving", "departAt": "now", "alternatives": true,
  "avoid": ["tolls"] }
200 { "routes": [ { "routeId": "r_1", "distanceM": 4210, "etaS": 960,
                    "polyline": "a~l~Fjk~uOwHJy@P...", "steps": [ ... ], "trafficSpans": [ ... ] } ] }

POST /v1/navigation/{sessionId}/progress       # batched pings, every few seconds
{ "points": [ { "lat": 48.8590, "lng": 2.2990, "t": 1767225600, "speed": 11.2, "heading": 72 } ] }
200 { "onRoute": true, "etaS": 905, "reroute": null }

GET /v1/offline/regions/{regionId}/manifest
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Tile URLs are `,t.jsx(n.strong,{children:`immutable per version`}),` so CDNs cache them aggressively.`]}),`
`,t.jsxs(n.li,{children:[`Polylines use a `,t.jsx(n.strong,{children:`compact encoding`}),` (Google's encoded polyline format) to save bandwidth.`]}),`
`,t.jsxs(n.li,{children:[`Navigation progress is a `,t.jsx(n.strong,{children:`lightweight, batched`}),` call, or a long-lived connection (gRPC stream or WebSocket) that the server uses to push reroutes and traffic alerts.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Shape`}),t.jsx(n.th,{children:`Store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Road graph`}),t.jsx(n.td,{children:`Nodes (intersections) and directed edges (road segments) with length, speed limit, road class, turn restrictions`}),t.jsx(n.td,{children:`Compiled binary files per region, loaded in memory by routing servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Map features`}),t.jsx(n.td,{children:`Roads, buildings, water, labels as geometries with attributes`}),t.jsx(n.td,{children:`Geospatial DB and offline tile pipeline`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tiles`}),t.jsxs(n.td,{children:[`Rendered or encoded per `,t.jsx(n.code,{children:`z/x/y`}),` per style per version`]}),t.jsx(n.td,{children:`Object storage plus CDN`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Live segment speeds`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`segment_id`}),`, time bucket, speed, confidence`]}),t.jsx(n.td,{children:`In-memory store, time-series for history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Historical speeds`}),t.jsx(n.td,{children:`Speed profile per segment per hour of week`}),t.jsx(n.td,{children:`Columnar storage, compiled into routing data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Navigation sessions`}),t.jsx(n.td,{children:`Session, route, last position`}),t.jsx(n.td,{children:`Short-lived KV with TTL`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  NODE ||--o{ EDGE : "starts"
  EDGE ||--o{ TURN_RESTRICTION : "from"
  EDGE ||--o{ SPEED_SAMPLE : "observed"
  EDGE ||--|| SPEED_PROFILE : "historical"
  NODE {
    bigint node_id
    double lat
    double lng
    int cell_id
  }
  EDGE {
    bigint edge_id
    bigint from_node
    bigint to_node
    int length_m
    int road_class
    int speed_limit
  }
  TURN_RESTRICTION {
    bigint from_edge
    bigint to_edge
    string kind
  }
  SPEED_SAMPLE {
    bigint edge_id
    timestamp bucket
    float speed_kmh
    int sample_count
  }
  SPEED_PROFILE {
    bigint edge_id
    string weekly_speeds
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-map-tiles`,children:`Step 5: Map tiles`}),`
`,t.jsx(n.h3,{id:`tile-pyramid`,children:`Tile pyramid`}),`
`,t.jsxs(n.p,{children:[`The world (in Web Mercator projection) is a square. At `,t.jsx(n.strong,{children:`zoom 0`}),` it is one 256 px tile; each zoom level splits every tile into four, so zoom z has `,t.jsx(n.code,{children:`2^z x 2^z`}),` tiles. A tile is addressed by `,t.jsx(n.code,{children:`(z, x, y)`}),`. The client computes which tiles cover the viewport and fetches them in parallel.`]}),`
`,t.jsx(n.h3,{id:`raster-versus-vector-tiles`,children:`Raster versus vector tiles`}),`
`,t.jsx(i,{items:[{title:`Raster tiles`,tagline:`Pre-rendered PNG or JPEG images`,points:[`Simple client: just draw images`,`Each style, language and screen density needs its own tile set`,`Blurry when zooming between levels, labels do not rotate`,`Still standard for satellite imagery`]},{title:`Vector tiles`,tagline:`Geometry and attributes, rendered on device (GPU)`,points:[`Much smaller per area, one set serves many styles and languages`,`Smooth zoom, rotation and 3D tilt, crisp on any screen`,`Client can overzoom from a lower level (zoom 14 data shown at 18)`,`More client CPU and GPU, more complex renderer`]}]}),`
`,t.jsxs(n.p,{children:[`Modern apps use `,t.jsx(n.strong,{children:`vector tiles`}),` (for example the Mapbox Vector Tile format, protobuf-encoded geometry per layer) for the base map and `,t.jsx(n.strong,{children:`raster tiles`}),` for satellite imagery. Google Maps moved its apps to vector rendering years ago.`]}),`
`,t.jsx(n.h3,{id:`tile-pipeline`,children:`Tile pipeline`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Map data (roads, buildings, POIs) lands in a geospatial database after editing and validation.`}),`
`,t.jsxs(n.li,{children:[`A batch pipeline `,t.jsx(n.strong,{children:`generalises`}),` geometry per zoom (drops small roads at low zoom, simplifies lines), clips to tile boundaries, and encodes tiles.`]}),`
`,t.jsxs(n.li,{children:[`Tiles are written to object storage under a `,t.jsx(n.strong,{children:`versioned path`}),`. Only tiles touched by an edit are regenerated.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`CDN`}),` serves them; cache hit ratios are very high because everyone looks at similar popular areas. See `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Traffic is a separate, `,t.jsx(n.strong,{children:`small, frequently refreshed overlay`}),` layer, so base tiles can be cached for days.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-routing-algorithms`,children:`Step 6: Routing algorithms`}),`
`,t.jsxs(n.p,{children:[`The road network is a weighted directed graph. Weight is `,t.jsx(n.strong,{children:`travel time`}),`, not distance, and depends on time of day and traffic.`]}),`
`,t.jsx(n.h3,{id:`dijkstra`,children:`Dijkstra`}),`
`,t.jsxs(n.p,{children:[`Dijkstra expands nodes in order of distance from the source using a priority queue. It is correct for non-negative weights but explores a `,t.jsx(n.strong,{children:`disc`}),` around the origin: a cross-country route can settle tens of millions of nodes, taking seconds. Too slow at 12K queries per second.`]}),`
`,t.jsx(n.h3,{id:`a`,children:`A*`}),`
`,t.jsxs(n.p,{children:[`A* adds a `,t.jsx(n.strong,{children:`heuristic`}),` lower bound h(n) on remaining cost (for example straight-line distance divided by the maximum speed), expanding nodes by `,t.jsx(n.code,{children:`g(n) + h(n)`}),`. It explores an elongated ellipse toward the target rather than a disc, often several times faster. With `,t.jsx(n.strong,{children:`ALT`}),` (A*, landmarks, triangle inequality), precomputed distances to a few landmark nodes give much tighter bounds.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import heapq

def a_star(graph, src, dst, h):
    dist = {src: 0}
    prev = {}
    pq = [(h(src), src)]
    while pq:
        f, u = heapq.heappop(pq)
        if u == dst:
            break
        if f - h(u) > dist[u]:
            continue  # stale queue entry
        for v, w in graph[u]:
            nd = dist[u] + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                prev[v] = u
                heapq.heappush(pq, (nd + h(v), v))
    return dist.get(dst), prev
`})}),`
`,t.jsx(n.p,{children:`Bidirectional search (from both ends, stopping when they meet) roughly halves the explored area again. Still not enough for continental queries.`}),`
`,t.jsx(n.h3,{id:`contraction-hierarchies-ch`,children:`Contraction hierarchies (CH)`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Preprocessing`}),`: rank nodes by importance (motorway junctions high, cul-de-sacs low). Contract nodes from least to most important: when removing node v, add a `,t.jsx(n.strong,{children:`shortcut edge`}),` u to w for every pair of neighbours whose shortest path went through v, with the combined weight. The result is the original graph plus shortcuts, with a node order.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Query`}),`: run a bidirectional Dijkstra where each side only relaxes edges going `,t.jsx(n.strong,{children:`upward`}),` in the order. Both searches climb quickly to the motorway level and meet at the top. Queries settle only hundreds to a few thousand nodes and run in `,t.jsx(n.strong,{children:`milliseconds`}),` on continental graphs. Shortcuts are unpacked into real edges for the final path.`]}),`
`,t.jsxs(n.p,{children:[`The catch: shortcuts bake in weights. When traffic changes weights, you must re-run preprocessing (minutes for a continent) or use `,t.jsx(n.strong,{children:`customizable`}),` variants.`]}),`
`,t.jsx(n.h3,{id:`customizable-route-planning-crp-and-multi-level-overlays`,children:`Customizable route planning (CRP) and multi-level overlays`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`CRP`}),` (described by Microsoft Research and used in Bing Maps) splits preprocessing into two phases:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metric-independent`}),`: partition the graph into nested cells (for example with a balanced graph partitioner) once; boundaries depend only on topology.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Customisation`}),`: for each cell, compute shortest-path costs between its `,t.jsx(n.strong,{children:`boundary nodes`}),` under the current weights. This is fast and parallel per cell, so it can rerun every few minutes as traffic changes.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A query searches fully only in the source and target cells and uses the precomputed boundary-to-boundary "clique" edges at higher levels in between. Customizable Contraction Hierarchies (CCH) achieve the same separation for CH.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Preprocessing`}),t.jsx(n.th,{children:`Query time (continental, order of magnitude)`}),t.jsx(n.th,{children:`Live traffic`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dijkstra`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Seconds`}),t.jsx(n.td,{children:`Trivial`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bidirectional A* with landmarks`}),t.jsx(n.td,{children:`Minutes, landmark distances`}),t.jsx(n.td,{children:`Tens to hundreds of ms`}),t.jsx(n.td,{children:`Easy (landmark bounds stay valid if weights only grow)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Contraction hierarchies`}),t.jsx(n.td,{children:`Minutes to hours`}),t.jsx(n.td,{children:`Sub-millisecond to a few ms`}),t.jsx(n.td,{children:`Needs re-preprocessing or CCH`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CRP or multi-level overlay`}),t.jsx(n.td,{children:`Partition once, customise in seconds to minutes`}),t.jsx(n.td,{children:`Milliseconds`}),t.jsx(n.td,{children:`Designed for it`})]})]})]}),`
`,t.jsx(n.h3,{id:`graph-partitioning-across-servers`,children:`Graph partitioning across servers`}),`
`,t.jsxs(n.p,{children:[`A worldwide graph with overlay data does not fit comfortably on one machine and creates huge failure domains, so routing servers are `,t.jsx(n.strong,{children:`partitioned by region`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Partition the planet into regions along natural cuts (borders, water, sparse areas) so few edges cross partitions.`}),`
`,t.jsxs(n.li,{children:[`Each routing server loads one region's graph plus a `,t.jsx(n.strong,{children:`global coarse overlay`}),` of the motorway network and boundary-node cliques.`]}),`
`,t.jsx(n.li,{children:`Most queries are local (within one region). Long queries use the overlay to connect source region and target region.`}),`
`,t.jsx(n.li,{children:`Each region is replicated for throughput and availability.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  Q["Route query A to B"] --> RT["Route router"]
  RT -->|"same region"| R1["Region shard · Europe West"]
  RT -->|"cross region"| OV["Overlay service · boundary cliques"]
  OV --> R1
  OV --> R2["Region shard · Europe Central"]
  subgraph Prep["Offline preprocessing"]
    G[("Raw road graph")] --> PART["Partitioner"]
    PART --> CUST["Customiser · per cell"]
  end
  TR["Traffic speeds"] --> CUST
  CUST --> R1
  CUST --> R2
  CUST --> OV
`})}),`
`,t.jsx(n.h2,{id:`step-7-live-traffic-ingestion`,children:`Step 7: Live traffic ingestion`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Collect`}),`: phones that opted in send batched GPS points (position, time, speed, heading) every few seconds while navigating or with location history enabled.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Anonymise`}),`: strip identity at ingest, rotate session IDs, drop the start and end of trips so homes are not revealed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingest`}),`: points go through an API tier into a partitioned log such as Kafka, keyed by `,t.jsx(n.strong,{children:`geographic cell`}),` so one consumer sees all points for an area. See `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka Deep Dive`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Map-matching`}),`: raw GPS is noisy (tens of metres in cities). A `,t.jsx(n.strong,{children:`hidden Markov model`}),` matcher snaps a sequence of points to the most likely sequence of road segments, considering distance to the road and plausible transitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregate`}),`: per segment and per 1 to 2 minute window, compute a robust speed (median, trimmed mean), weighted by sample count and recency. Discard outliers (a parked car, a cyclist on a road, a bus stopping).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fuse`}),`: blend live speed with the `,t.jsx(n.strong,{children:`historical profile`}),` for that segment and time of week when samples are sparse; add incident reports and road closures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Publish`}),`: new segment speeds go to the routing customiser (new weights), the ETA service and the traffic tile layer.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant P as Phones
  participant I as Ingest API
  participant K as Kafka by cell
  participant M as Map matcher
  participant A as Speed aggregator
  participant S as Speed store
  participant C as Route customiser
  P->>I: batched GPS points
  I->>I: strip identity, validate
  I--)K: append keyed by cell
  K--)M: consume points
  M->>M: HMM snap to segments
  M--)A: segment, speed, time
  A->>A: 2 min window, median, outlier drop
  A->>S: write live speeds
  S--)C: changed segments
  C->>C: re-customise affected cells
`})}),`
`,t.jsx(n.h2,{id:`step-8-eta-prediction`,children:`Step 8: ETA prediction`}),`
`,t.jsx(n.p,{children:`The route's ETA is not just the sum of current edge speeds:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time-dependent weights`}),`: a 40 minute drive starting now will reach later segments 30 minutes in the future, when traffic may differ. Use `,t.jsx(n.strong,{children:`forecast speeds`}),` for the time each segment will be reached.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Signals`}),`: live speeds, historical profiles by hour and day, incidents, weather, events, and turn delays (left turns across traffic, traffic lights).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ML models`}),`: a learned model corrects the physics-style estimate. DeepMind and Google described using `,t.jsx(n.strong,{children:`graph neural networks`}),` over road "supersegments" to improve Google Maps ETAs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Evaluation`}),`: compare predicted with actual arrival times over completed trips; track errors per region and road type.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-navigation-and-rerouting`,children:`Step 9: Navigation and rerouting`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Planning
  Planning --> Navigating: route accepted
  Navigating --> Navigating: progress ping, on route
  Navigating --> OffRoute: deviation beyond threshold
  OffRoute --> Rerouting: confirmed for several pings
  OffRoute --> Navigating: back on route
  Rerouting --> Navigating: new route sent
  Navigating --> Rerouting: faster route found
  Navigating --> Arrived: within destination radius
  Navigating --> OfflineMode: network lost
  OfflineMode --> Navigating: network back
  Arrived --> [*]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-device first`}),`: the client has the route geometry and instructions, so it tracks progress, gives voice prompts and detects deviation locally, even without network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deviation detection`}),`: if map-matched position leaves the route for more than a short distance or time, request a `,t.jsx(n.strong,{children:`reroute from the current position and heading`}),` (so it does not suggest a U-turn on a motorway).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Proactive rerouting`}),`: the server periodically re-evaluates the active route with fresh traffic and pushes a faster alternative if it saves a meaningful amount of time (with hysteresis so routes do not flip back and forth).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Session state`}),` lives in a short-TTL store so any server can handle the next ping.`]}),`
`]}),`
`,t.jsx(l,{title:`Navigation: a crash ahead triggers a reroute`,height:400,nodes:[{id:`phone`,label:`Driver phone`,sub:`navigating`,x:9,y:50,kind:`client`},{id:`ingest`,label:`Ingest API`,sub:`pings, anonymised`,x:32,y:15,kind:`service`},{id:`kafka`,label:`Kafka`,sub:`keyed by cell`,x:58,y:15,kind:`queue`},{id:`agg`,label:`Traffic pipeline`,sub:`map-match, aggregate`,x:86,y:15,kind:`worker`},{id:`speeds`,label:`Speed store`,sub:`live segment speeds`,x:86,y:50,kind:`cache`},{id:`nav`,label:`Navigation service`,sub:`session state`,x:32,y:82,kind:`service`},{id:`route`,label:`Routing shard`,sub:`CRP overlay`,x:70,y:82,kind:`service`}],steps:[{from:`phone`,to:`ingest`,label:`batch of 5 GPS points`,detail:`Phones ahead of our driver send batched points. The ingest tier strips identity and validates timestamps and accuracy.`},{from:`ingest`,to:`kafka`,label:`append, key = cell`,detail:`Keying by geographic cell means one consumer partition sees all points for that stretch of motorway.`},{from:`kafka`,to:`agg`,label:`consume`,detail:`The map matcher snaps points to road segments. The aggregator sees speeds on segment 88213 drop from 105 to 12 km per hour within two minutes.`},{from:`agg`,to:`speeds`,label:`segment 88213: 12 km/h`,tone:`warn`,detail:`With enough samples and an incident report, the new speed is published with high confidence. Affected overlay cells are re-customised.`},{from:`phone`,to:`nav`,label:`progress ping`,detail:`Our driver is still 6 km before the slowdown. The navigation service loads the session and re-evaluates the remaining route.`},{from:`nav`,to:`route`,label:`route(current pos, heading)`,detail:`The query starts from the current position and heading so it never suggests an immediate U-turn.`},{from:`route`,to:`speeds`,label:`read new weights`,detail:`The routing shard already has refreshed cell weights. The old route now costs 18 minutes more than an alternative via the next exit.`},{from:`route`,to:`nav`,label:`alt route saves 14 min`,tone:`ok`,detail:`The saving is above the hysteresis threshold, so it is worth interrupting the driver.`},{from:`nav`,to:`phone`,label:`push reroute + new ETA`,tone:`ok`,detail:`The client receives the new polyline and instructions, announces the change by voice and continues tracking on device.`}]}),`
`,t.jsx(n.h2,{id:`step-10-offline-maps`,children:`Step 10: Offline maps`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The user selects a region; the server builds or serves a `,t.jsx(n.strong,{children:`prebuilt package`}),`: vector tiles for that area up to a zoom level, a `,t.jsx(n.strong,{children:`compiled routing graph`}),` with preprocessing, place data for search, and a version.`]}),`
`,t.jsxs(n.li,{children:[`The client routes `,t.jsx(n.strong,{children:`on device`}),` with the same algorithms (CH or similar) on a much smaller graph, without live traffic but with historical speed profiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Updates`}),`: packages are versioned; the client downloads `,t.jsx(n.strong,{children:`diffs`}),` periodically over Wi-Fi and expires stale packages (roads change).`]}),`
`,t.jsx(n.li,{children:`Cross-boundary routes that leave the downloaded area fall back to online routing when connectivity returns.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-high-level-architecture`,children:`Step 11: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  C([Mobile and web clients]) --> CDN["CDN · tiles"]
  C --> GW["API gateway"]
  subgraph Serving["Online serving"]
    DIR["Directions service"]
    NAV["Navigation service"]
    ETA["ETA service"]
    RR["Route router"]
    RS["Routing shards · per region"]
  end
  subgraph Traffic["Live traffic"]
    ING["Ingest API"]
    K[["Kafka"]]
    MM["Map matcher"]
    AGG["Speed aggregator"]
    SP[("Live speeds")]
  end
  subgraph Offline["Offline pipelines"]
    MD[("Map data")]
    TB["Tile builder"]
    GB["Graph builder and partitioner"]
    OS[("Object storage")]
  end
  GW --> DIR --> RR --> RS
  GW --> NAV --> RR
  DIR --> ETA
  NAV --> ETA
  GW --> ING --> K --> MM --> AGG --> SP
  SP --> RS
  SP --> ETA
  MD --> TB --> OS
  MD --> GB --> RS
  CDN --> OS
`})}),`
`,t.jsx(n.h2,{id:`scaling-caching-and-sharding`,children:`Scaling, caching and sharding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiles`}),`: CDN with versioned immutable URLs, origin shield, and on-demand rendering only for rarely requested high-zoom raster tiles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing`}),`: shards by region, replicated; stateless query servers with the graph memory-mapped. Scale replicas per region by demand (cities at rush hour).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Route caching`}),`: exact A to B repeats are rare, but popular origin and destination pairs (airport to downtown) and the cell-to-cell overlay results can be cached for the current traffic epoch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Traffic pipeline`}),`: Kafka partitions by cell, consumers scale horizontally; aggregations are windowed stream jobs. See `,t.jsx(n.a,{href:`#/data-storage/time-series-databases`,children:`Time-Series Databases`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side work`}),` is a major scaling lever: rendering vector tiles, tracking progress and detecting deviation on device removes most server load.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing shard down`}),t.jsx(n.td,{children:`Routes in a region fail`}),t.jsx(n.td,{children:`Replicas, fallback to coarser overlay, client keeps current route`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic pipeline lag`}),t.jsx(n.td,{children:`ETAs and reroutes based on old data`}),t.jsx(n.td,{children:`Fall back to historical profiles, show lower confidence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad map data release`}),t.jsx(n.td,{children:`Wrong turns, closed roads routed`}),t.jsx(n.td,{children:`Validation, staged rollout by region, fast rollback to previous version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GPS spoofing or bad data`}),t.jsx(n.td,{children:`Fake traffic jams`}),t.jsx(n.td,{children:`Outlier detection, require many independent devices, rate-limit per device`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network loss mid-drive`}),t.jsx(n.td,{children:`No updates`}),t.jsx(n.td,{children:`On-device navigation and rerouting with cached graph`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN outage`}),t.jsx(n.td,{children:`Map does not render`}),t.jsx(n.td,{children:`Multi-CDN, client tile cache`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tile format`}),t.jsx(n.td,{children:`Vector base map, raster imagery`}),t.jsx(n.td,{children:`Raster everywhere is heavier and inflexible`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Routing`}),t.jsx(n.td,{children:`CRP or customizable CH`}),t.jsx(n.td,{children:`Plain Dijkstra or A* is too slow at continental scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Traffic freshness`}),t.jsx(n.td,{children:`1 to 2 minute windows`}),t.jsx(n.td,{children:`Per-ping updates are noisy and expensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partitioning`}),t.jsx(n.td,{children:`By geographic region with overlay`}),t.jsx(n.td,{children:`Whole-planet graph per server is large and a huge blast radius`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Navigation logic`}),t.jsx(n.td,{children:`On device with server assistance`}),t.jsx(n.td,{children:`Server-only breaks without network and adds latency`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Tiles are static, versioned and CDN-friendly, so rendering scales cheaply`,`Hierarchical routing turns continental queries into milliseconds`,`Separating topology preprocessing from weight customisation makes live traffic practical`,`On-device navigation survives network loss and reduces server load`],cons:[`Heavy offline pipelines for tiles, graphs and preprocessing`,`Traffic quality depends on enough opted-in devices in an area`,`Location data is privacy-sensitive and needs strict anonymisation`,`Map data errors directly cause bad routes and safety risks`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Maps`}),` uses crowd-sourced location data for live traffic and has described, with DeepMind, using graph neural networks to improve ETA predictions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bing Maps`}),` used `,t.jsx(n.strong,{children:`Customizable Route Planning`}),`, developed at Microsoft Research.`]}),`
`,t.jsxs(n.li,{children:[`Open source routers such as `,t.jsx(n.strong,{children:`OSRM`}),` (contraction hierarchies and multi-level Dijkstra), `,t.jsx(n.strong,{children:`GraphHopper`}),` and `,t.jsx(n.strong,{children:`Valhalla`}),` run on OpenStreetMap data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mapbox`}),` created the widely adopted Mapbox Vector Tile specification; `,t.jsx(n.strong,{children:`OpenStreetMap`}),` provides the open map data many services build on.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learned ETAs`}),`: graph neural networks and other deep models trained on historical trips are now common for arrival time prediction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immersive and 3D views`}),` combine vector tiles with photogrammetry and imagery, pushing more rendering to the device GPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eco-friendly and EV routing`}),`: route costs include fuel or energy use and charger stops, a multi-criteria problem beyond pure time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cloud-native vector tile formats`}),` such as PMTiles let a whole tile set live in one object-storage file served by HTTP range requests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy techniques`}),` such as aggregation thresholds and differential privacy for location-derived data.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`national road atlas, a taxi radio and an experienced driver`}),`. The atlas pages (tiles) are printed in advance at several zoom levels and handed out everywhere. The experienced driver knows the motorways by heart and only thinks about small streets near the start and end (contraction hierarchies). The taxi radio (location pings) tells everyone where traffic is jammed, so the driver adjusts the plan mid-journey (rerouting), and if the radio goes silent the driver still has the atlas in the glovebox (offline maps).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How are map tiles organised and why do they scale so well?`,children:t.jsx(n.p,{children:`The world in Web Mercator is a square; zoom 0 is one tile and each zoom level splits every tile into four, so zoom z has 2 to the power z tiles on each axis, addressed by z, x and y. The client computes which tiles cover the viewport and fetches them in parallel. Tiles are generated offline, written to object storage under versioned URLs and served by a CDN with long cache lifetimes. Because everyone views the same tiles for an area, hit ratios are very high and the origin sees little traffic. Live data like traffic is a separate small overlay so the base tiles can stay cached.`})}),`
`,t.jsx(c,{q:`Why use vector tiles instead of raster tiles?`,children:t.jsx(n.p,{children:`Vector tiles send geometry and attributes, and the device renders them with the GPU. They are smaller, one tile set supports many styles, languages and screen densities, and the map can rotate, tilt and zoom smoothly with labels that stay upright. The client can overzoom from zoom 14 data to street level. The costs are a more complex client renderer and more device work. Raster is still used for satellite imagery and very simple clients.`})}),`
`,t.jsx(c,{q:`Why is Dijkstra not enough, and how do contraction hierarchies help?`,children:t.jsx(n.p,{children:`Dijkstra explores every node closer than the target, so a long route settles tens of millions of nodes, taking seconds per query, which is far too slow at thousands of queries per second. Contraction hierarchies preprocess the graph by ordering nodes by importance and adding shortcut edges that preserve shortest paths when less important nodes are removed. A query runs bidirectional Dijkstra that only goes upward in importance, so both searches climb to the motorway level quickly and meet, settling only a few hundred or thousand nodes and finishing in milliseconds. Shortcuts are unpacked to produce the actual path.`})}),`
`,t.jsx(c,{q:`How do you combine fast preprocessed routing with live traffic?`,children:t.jsxs(n.p,{children:[`Plain CH bakes weights into shortcuts, so traffic changes would require re-preprocessing. Use a `,t.jsx(n.strong,{children:`customizable`}),` approach: CRP or customizable CH separate a metric-independent phase (partitioning or node ordering, done rarely) from a fast customisation phase that recomputes cell boundary costs from current weights, in parallel per cell, every few minutes. Only cells whose segments changed need recomputing. Queries then use fresh weights. For time-dependent forecasts, use predicted speeds for when each segment will be reached.`]})}),`
`,t.jsx(c,{q:`How do you turn millions of GPS pings into traffic speeds?`,children:t.jsx(n.p,{children:`Ingest batched pings into a log partitioned by geographic cell. Map-match each device's sequence of points to road segments with a hidden Markov model that balances closeness to the road against plausible transitions. Aggregate per segment over short windows using robust statistics, dropping outliers such as parked cars or slow non-car traffic, and require enough independent samples. Blend with historical profiles when data is sparse, add incident reports, and publish segment speeds to routing, ETA and the traffic layer. Strip identity early and drop trip endpoints for privacy.`})}),`
`,t.jsx(c,{q:`How would you predict an accurate ETA?`,children:t.jsxs(n.p,{children:[`Compute a baseline by summing segment travel times, using `,t.jsx(n.strong,{children:`forecast speeds`}),` for the time the car will actually reach each segment, plus turn and intersection delays. Then correct it with an ML model trained on historical trips that uses features such as live and historical speeds, time of day, day of week, weather, incidents and road class. Graph neural networks over groups of adjacent segments capture how congestion propagates. Continuously measure errors against actual arrival times by region and retrain.`]})}),`
`,t.jsx(c,{q:`How does rerouting work during navigation?`,children:t.jsx(n.p,{children:`The client tracks position against the route locally. If the map-matched position leaves the route for longer than a threshold, it requests a reroute starting from the current position and heading. Separately, the server periodically re-evaluates the active route with fresh traffic and pushes a faster alternative when the saving exceeds a threshold, with hysteresis so the route does not flip back and forth. If the network is lost, the client keeps navigating with its cached route and can reroute on device using offline data if downloaded.`})}),`
`,t.jsx(c,{q:`How do you partition a planet-scale road graph across servers?`,children:t.jsx(n.p,{children:`Partition by region along natural cuts so few edges cross boundaries, using a graph partitioner that balances size and minimises cut edges. Each routing shard holds one region's detailed graph, and a global overlay holds the boundary nodes and precomputed costs between them, plus the major road network. A router sends local queries to one shard; long queries search locally in the source and target regions and use the overlay in between. Replicate each shard for throughput and isolate failures to a region.`})}),`
`,t.jsx(c,{q:`How do offline maps work?`,children:t.jsx(n.p,{children:`The server builds per-region packages containing vector tiles up to a zoom level, a compiled and preprocessed routing graph, place search data and historical speed profiles. The client downloads the package, routes and searches on device with the same algorithms, and receives versioned diffs periodically. Packages expire after some time because roads change. When the device is online again, live traffic and server routing take over.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Google Maps = `,t.jsx(n.strong,{children:`CDN-served versioned tiles, hierarchical routing with customisable weights, and a streaming traffic pipeline feeding ETAs and reroutes`}),`. In interviews, explain the tile pyramid, why Dijkstra fails and how contraction hierarchies or CRP fix it, how pings become segment speeds, and how navigation stays robust on device.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};