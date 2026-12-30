import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Proximity Service (Yelp)`,summary:`A full system design walkthrough for finding nearby businesses: geohash, quadtrees, S2 and H3 cells, radius search, geospatial indexes, read-heavy storage, caching by cell and the edge cases at cell boundaries.`,level:`Intermediate`,tags:[`HLD`,`proximity`,`Yelp`,`geohash`,`quadtree`,`S2`,`H3`,`geospatial index`,`PostGIS`,`caching`,`nearby search`],order:15};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A proximity service answers "what businesses are near me?" It is `,t.jsx(n.strong,{children:`extremely read-heavy`}),` and businesses rarely move, so the design centres on a `,t.jsx(n.strong,{children:`spatial index`}),` that turns 2D location into something a normal index can search: `,t.jsx(n.strong,{children:`geohash`}),` prefixes, a `,t.jsx(n.strong,{children:`quadtree`}),`, or `,t.jsx(n.strong,{children:`S2 / H3 cells`}),`. A search computes the cell containing the user plus its `,t.jsx(n.strong,{children:`neighbours`}),`, fetches candidate business IDs per cell (cached), filters by exact distance and ranks. Business details live in a separate replicated database.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`proximity service`}),` (Yelp, Google Places "nearby", Foursquare) returns points of interest within a radius of a location, optionally filtered by category, open now, or rating, and sorted by distance or relevance. The core technical question is: `,t.jsx(n.strong,{children:`how do you index points on a sphere so that "everything within 2 km" is fast`}),` when you have hundreds of millions of points and tens of thousands of queries per second?`]}),`
`,t.jsxs(n.p,{children:[`This differs from `,t.jsx(n.a,{href:`#/hld-case-studies/ride-hailing`,children:`ride-hailing`}),`, where drivers move every few seconds. Here locations are `,t.jsx(n.strong,{children:`almost static`}),`, which allows precomputed, heavily cached indexes.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search nearby`}),`: given latitude, longitude, radius (for example 0.5, 1, 2, 5, 20 km) and optional filters, return businesses sorted by distance or relevance, paginated.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`View business`}),` details: name, address, hours, photos, rating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business owners`}),` add, update or delete a business; changes may appear the `,t.jsx(n.strong,{children:`next day`}),` (or within minutes, a product choice).`]}),`
`,t.jsx(n.li,{children:`Optional: "search this area" for a map viewport (bounding box query).`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low latency`}),`: p99 search under about 200 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`; search is the product.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read-heavy`}),`: searches outnumber business writes by orders of magnitude.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalable`}),` to peak traffic in dense cities at lunchtime and dinner.`]}),`
`,t.jsx(n.li,{children:`Privacy: user location is sensitive; do not store it longer than needed.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Reviews and ratings pipeline (assume a precomputed rating per business), photo upload (see `,t.jsx(n.a,{href:`#/hld-case-studies/instagram`,children:`Design Instagram`}),`), turn-by-turn directions (see `,t.jsx(n.a,{href:`#/hld-case-studies/google-maps`,children:`Design Google Maps`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 100M DAU, 5 searches per user per day, 200M businesses worldwide, about 1 KB of detail per business.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search QPS`}),t.jsx(n.td,{children:`100M x 5 / 86,400`}),t.jsx(n.td,{children:`about 5,800 per second (peak about 20K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business writes`}),t.jsx(n.td,{children:`maybe 1M changes per day`}),t.jsx(n.td,{children:`about 12 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business detail data`}),t.jsx(n.td,{children:`200M x 1 KB`}),t.jsx(n.td,{children:`about 200 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spatial index`}),t.jsx(n.td,{children:`200M x (8 B id + 8 B cell or 16 B lat-lng)`}),t.jsx(n.td,{children:`about 3 to 5 GB, fits in RAM on one machine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read to write`}),t.jsx(n.td,{children:`5,800 : 12`}),t.jsx(n.td,{children:`about 500 : 1`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~5.8K/s`,label:`average searches, 20K at peak`},{value:`~200M`,label:`businesses worldwide`},{value:`~5 GB`,label:`spatial index: fits in memory`},{value:`~500:1`,label:`read to write ratio`},{value:`6 chars`,label:`geohash cell about 1.2 km x 0.6 km`}]}),`
`,t.jsxs(n.p,{children:[`The key insight: `,t.jsx(n.strong,{children:`the whole index fits in memory`}),`, so we can replicate it to many read servers instead of sharding it. Business details (200 GB) also fit in a modest replicated database.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`GET /v1/search/nearby?lat=37.7764&lng=-122.4172&radius=2000&category=coffee&openNow=true&limit=20&cursor=...
200 {
  "businesses": [
    { "id": "b_8812", "name": "Ritual Coffee", "distanceM": 340, "rating": 4.5, "lat": 37.7756, "lng": -122.4138 }
  ],
  "nextCursor": "eyJvZmZzZXQiOjIwfQ"
}

GET    /v1/businesses/{id}
POST   /v1/businesses            # owner
PUT    /v1/businesses/{id}
DELETE /v1/businesses/{id}
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`radius`}),` is in metres and `,t.jsx(n.strong,{children:`capped`}),` (for example 50 km); an unbounded radius would scan the planet.`]}),`
`,t.jsxs(n.li,{children:[`Search returns a `,t.jsx(n.strong,{children:`compact summary`}),`; the client fetches full details only for the business the user taps.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  BUSINESS ||--|| GEO_INDEX : "indexed by"
  BUSINESS ||--o{ HOURS : "open during"
  BUSINESS ||--o{ CATEGORY_LINK : "tagged"
  BUSINESS {
    bigint business_id
    string name
    string address
    double lat
    double lng
    float rating
    timestamp updated_at
  }
  GEO_INDEX {
    string geohash
    bigint business_id
  }
  HOURS {
    bigint business_id
    int weekday
    int open_min
    int close_min
  }
  CATEGORY_LINK {
    bigint business_id
    string category
  }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business table`}),`: source of truth, in a relational database with read replicas. Primary key `,t.jsx(n.code,{children:`business_id`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Geo index table`}),`: `,t.jsx(n.code,{children:`(geohash, business_id)`}),` with an index on `,t.jsx(n.code,{children:`geohash`}),`, or the equivalent in-memory structure. Storing `,t.jsx(n.strong,{children:`several precisions`}),` (geohash length 4, 5, 6) as separate columns or tables lets you pick precision by radius.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-5-the-core-problem-indexing-2d-space`,children:`Step 5: The core problem, indexing 2D space`}),`
`,t.jsx(n.p,{children:`A naive query does not scale:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT id FROM business
WHERE lat BETWEEN :lat - :d AND :lat + :d
  AND lng BETWEEN :lng - :d AND :lng + :d;
`})}),`
`,t.jsxs(n.p,{children:[`A B-tree index on `,t.jsx(n.code,{children:`lat`}),` narrows to a horizontal stripe around the whole planet; one on `,t.jsx(n.code,{children:`lng`}),` to a vertical stripe. The database must intersect two huge sets. We need an index that keeps `,t.jsx(n.strong,{children:`points that are close in 2D close in the index`}),`. Options:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`Idea`}),t.jsx(n.th,{children:`Good for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Even grid`}),t.jsx(n.td,{children:`Fixed-size cells`}),t.jsx(n.td,{children:`Simple, but cells in Manhattan are packed and cells in the ocean empty`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Geohash`}),t.jsx(n.td,{children:`Recursively split lat and lng, interleave bits, base32`}),t.jsx(n.td,{children:`String prefix search in any DB or Redis`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Quadtree`}),t.jsx(n.td,{children:`Split a cell into 4 children until each has at most N points`}),t.jsx(n.td,{children:`Adapts to density, in-memory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google S2`}),t.jsx(n.td,{children:`Project sphere onto a cube, Hilbert curve per face, 64-bit cell IDs`}),t.jsx(n.td,{children:`Accurate on a sphere, covering arbitrary regions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Uber H3`}),t.jsx(n.td,{children:`Hexagonal hierarchical grid`}),t.jsx(n.td,{children:`Uniform neighbour distances, aggregation and analytics`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`R-tree / GiST`}),t.jsx(n.td,{children:`Tree of bounding rectangles`}),t.jsx(n.td,{children:`PostGIS, spatial DBs, polygons`})]})]})]}),`
`,t.jsx(n.h3,{id:`geohash`,children:`Geohash`}),`
`,t.jsxs(n.p,{children:[`Geohash alternately halves the longitude and latitude ranges and records a bit for "upper or lower half", interleaving the bits. Every 5 bits become one base32 character. Longer strings mean smaller cells, and `,t.jsx(n.strong,{children:`a shared prefix means the cells are nested`}),`.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Length`}),t.jsx(n.th,{children:`Cell size (approx., at the equator)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`39 km x 19.5 km`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`4.9 km x 4.9 km`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`6`}),t.jsx(n.td,{children:`1.2 km x 0.61 km`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`153 m x 153 m`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`8`}),t.jsx(n.td,{children:`38 m x 19 m`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`BASE32 = "0123456789bcdefghjkmnpqrstuvwxyz"

def geohash(lat: float, lng: float, length: int = 6) -> str:
    lat_rng, lng_rng = [-90.0, 90.0], [-180.0, 180.0]
    bits, bit_count, out, even = 0, 0, [], True
    while len(out) < length:
        rng, val = (lng_rng, lng) if even else (lat_rng, lat)
        mid = (rng[0] + rng[1]) / 2
        if val >= mid:
            bits = (bits << 1) | 1
            rng[0] = mid
        else:
            bits = bits << 1
            rng[1] = mid
        even = not even
        bit_count += 1
        if bit_count == 5:
            out.append(BASE32[bits])
            bits, bit_count = 0, 0
    return "".join(out)
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Search with geohash`}),`: pick a precision whose cell is at least as large as the radius, compute the user's cell plus its `,t.jsx(n.strong,{children:`8 neighbours`}),`, and query `,t.jsx(n.code,{children:`WHERE geohash IN (...9 cells...)`}),`. Then compute the true distance for each candidate and drop those outside the radius.`]}),`
`,t.jsx(n.h3,{id:`quadtree`,children:`Quadtree`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`quadtree`}),` starts with the whole world as one node and splits any node holding more than, say, 100 businesses into four quadrants, recursively. Dense downtown areas become deep, small leaves; oceans stay as one big leaf.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Build time: 200M points, each inserted at depth around 20, builds in minutes on one server.`}),`
`,t.jsx(n.li,{children:`Memory: leaves hold business IDs (about 1.6 GB for 200M IDs) plus internal nodes; a few GB total.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search`}),`: descend to the leaf containing the user, then expand to neighbouring leaves until you have enough results or exceed the radius. This naturally supports "k nearest" queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Updates`}),`: inserting or removing a business means updating a leaf and possibly splitting or merging; easy in one process, awkward across replicas. Most designs rebuild nightly or apply changes incrementally with care.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TD
  W["World · split"] --> NW["NW quadrant · split"]
  W --> NE["NE · 40 points, leaf"]
  W --> SW["SW · 12 points, leaf"]
  W --> SE["SE · 3 points, leaf"]
  NW --> A["NW-NW · 90 points, leaf"]
  NW --> B["NW-NE · split"]
  NW --> Cq["NW-SW · 75 points, leaf"]
  NW --> D["NW-SE · 60 points, leaf"]
  B --> B1["leaf 100"]
  B --> B2["leaf 85"]
  B --> B3["leaf 99"]
  B --> B4["leaf 40"]
`})}),`
`,t.jsx(n.h3,{id:`s2-and-h3-cells`,children:`S2 and H3 cells`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google S2`}),` maps the sphere onto the six faces of a cube and orders cells along a `,t.jsx(n.strong,{children:`Hilbert curve`}),`, giving each cell a 64-bit ID at levels 0 to 30. Hilbert ordering keeps neighbouring cells numerically close more often than geohash's Z-order, and S2 can compute a `,t.jsx(n.strong,{children:`region covering`}),`: the small set of cells (at mixed levels) that cover a circle or polygon. A radius search becomes a handful of integer range scans on `,t.jsx(n.code,{children:`cell_id`}),`. Used widely, for example in Google products and many geo databases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber H3`}),` uses `,t.jsx(n.strong,{children:`hexagons`}),` in a hierarchy of 16 resolutions. Every hexagon has six neighbours at equal distance, which makes "k rings around me" and density aggregation clean. Hexagons do not nest perfectly (a parent only approximately contains its seven children), so H3 suits analytics and dispatch more than exact containment queries.`]}),`
`]}),`
`,t.jsx(i,{items:[{title:`Geohash`,tagline:`Base32 string, prefix = containment`,points:[`Works in any DB with a string index or Redis GEO`,`Easy to explain and debug`,`Cells distort near poles, sizes jump 32x per level`,`Neighbouring cells can have totally different prefixes`]},{title:`Quadtree`,tagline:`In-memory tree split by density`,points:[`Adapts to dense cities automatically`,`Great for k-nearest queries`,`Lives in application memory, must be built and replicated`,`Updates are trickier than a DB row change`]},{title:`S2 / H3`,tagline:`Hierarchical cells on the sphere`,points:[`Accurate on a sphere, no pole problems`,`S2 coverings turn circles and polygons into few range scans`,`H3 hexagons have uniform neighbours`,`Need a library, less human-readable`]}]}),`
`,t.jsx(n.h2,{id:`step-6-high-level-architecture`,children:`Step 6: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  C([Mobile and web]) --> GW["API gateway · rate limit"]
  subgraph ReadPath["Read path · stateless, many replicas"]
    LBS["Location search service"]
    IDX[("In-memory geo index")]
    RC[("Redis · cell to IDs")]
  end
  subgraph Details["Business details"]
    BS["Business service"]
    BC[("Business cache")]
    PDB[("Primary SQL")]
    RR[("Read replicas")]
  end
  GW --> LBS
  LBS --> RC
  LBS --> IDX
  LBS --> BS
  GW --> BS
  BS --> BC
  BS --> RR
  OWN([Owners]) --> GW
  BS --> PDB
  PDB --> CDC[["Change stream"]]
  CDC --> BUILD["Index builder"]
  BUILD --> IDX
  BUILD --> RC
  PDB --> RR
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Location-based service (LBS)`}),` is stateless, read-only, and scales horizontally. Each instance either loads the full index into memory or reads cell lists from Redis.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business service`}),` owns CRUD. Writes go to the primary; reads come from replicas and a cache.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Index builder`}),` consumes changes (`,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`change data capture`}),`) or runs as a nightly batch, then updates cell lists. A small lag is acceptable by requirement.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-key-flow-a-nearby-search`,children:`Step 7: Key flow, a nearby search`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant U as App
  participant L as Search service
  participant R as Redis cells
  participant B as Business service
  participant D as Business cache
  U->>L: nearby lat, lng, r=2km, coffee
  L->>L: pick precision 5, cell 9q8yy plus 8 neighbours
  L->>R: MGET ids for 9 cells
  R-->>L: about 900 candidate IDs
  L->>B: batch get summaries
  B->>D: MGET business summaries
  D-->>B: lat, lng, category, hours, rating
  B-->>L: summaries
  L->>L: filter coffee, open now, haversine under 2km
  L->>L: sort and take top 20
  L-->>U: 20 results and cursor
`})}),`
`,t.jsx(l,{title:`Coffee within 2 km, served from cell caches`,height:380,nodes:[{id:`app`,label:`User app`,sub:`37.7764, -122.4172`,x:9,y:50,kind:`client`},{id:`gw`,label:`API gateway`,sub:`auth, rate limit`,x:30,y:50,kind:`lb`},{id:`lbs`,label:`Search service`,sub:`stateless`,x:52,y:50,kind:`service`},{id:`redis`,label:`Redis`,sub:`cell to business IDs`,x:80,y:15,kind:`cache`},{id:`biz`,label:`Business service`,sub:`summaries`,x:80,y:50,kind:`service`},{id:`db`,label:`Read replica`,sub:`business table`,x:80,y:85,kind:`db`}],steps:[{from:`app`,to:`gw`,label:`GET /search/nearby r=2000`,detail:`The app sends its rounded location, a radius of 2 km and the category coffee. The gateway authenticates and applies a per-user rate limit.`},{from:`gw`,to:`lbs`,label:`forward`,detail:`Any search replica can answer because the index is read-only and identical on every instance.`},{from:`lbs`,to:`lbs`,label:`cells = 9q8yy + 8 neighbours`,detail:`For a 2 km radius, geohash length 5 (about 4.9 km cells) is large enough that the circle lies inside the 3x3 block around the user cell.`},{from:`lbs`,to:`redis`,label:`MGET 9 cell lists`,detail:`Each key holds the business IDs in that cell. Hot downtown cells are almost always cached.`},{from:`redis`,to:`lbs`,label:`~900 IDs`,tone:`ok`,detail:`Candidates include businesses outside the 2 km circle because cells are squares. They are filtered next.`},{from:`lbs`,to:`biz`,label:`batch summaries(900)`,detail:`Summaries hold lat, lng, category, hours and rating, which is enough to filter and rank without full details.`},{from:`biz`,to:`db`,label:`misses only`,tone:`warn`,detail:`Most summaries come from a cache in front of the business service. Misses fall through to a read replica and are cached.`},{from:`lbs`,to:`lbs`,label:`haversine filter, rank`,detail:`Exact great-circle distance drops points outside the radius. Category and open-now filters apply, then rank by distance, rating or a relevance model.`},{from:`lbs`,to:`app`,label:`20 results + cursor`,tone:`ok`,detail:`The response is compact. The app fetches full details and photos only when the user taps a result.`}]}),`
`,t.jsx(n.h2,{id:`step-8-radius-search-in-detail`,children:`Step 8: Radius search in detail`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Choose precision from radius.`}),` For geohash, use the longest length whose cell size is at least the radius, so the circle fits in the 3x3 neighbourhood: 0.5 km uses length 6, 1 to 2 km length 5, 5 to 20 km length 4.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Collect cells.`}),` The user's cell plus 8 neighbours. With S2, ask the library for a `,t.jsx(n.strong,{children:`covering`}),` of the circle with a cap of, say, 8 to 20 cells at mixed levels.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fetch candidates`}),` per cell (cache or index).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact filter`}),` with the haversine formula. Never trust the cell alone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand if too few.`}),` If a rural search returns 2 results, retry with a coarser precision (bigger radius) up to the cap, or tell the user nothing is nearby.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rank and paginate.`}),` Distance alone is rarely best; blend distance, rating, popularity and personalisation.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Haversine distance in metres.
func Haversine(lat1, lng1, lat2, lng2 float64) float64 {
    const R = 6371000.0
    toRad := func(d float64) float64 { return d * math.Pi / 180 }
    dLat := toRad(lat2 - lat1)
    dLng := toRad(lng2 - lng1)
    a := math.Sin(dLat/2)*math.Sin(dLat/2) +
        math.Cos(toRad(lat1))*math.Cos(toRad(lat2))*math.Sin(dLng/2)*math.Sin(dLng/2)
    return 2 * R * math.Asin(math.Sqrt(a))
}
`})}),`
`,t.jsx(n.h3,{id:`using-a-databases-geospatial-index-instead`,children:`Using a database's geospatial index instead`}),`
`,t.jsx(n.p,{children:`You do not always need to build this yourself:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- PostGIS: GiST index on a geography column
CREATE INDEX business_geo_idx ON business USING GIST (geog);

SELECT id, name, ST_Distance(geog, ST_MakePoint(-122.4172, 37.7764)::geography) AS dist_m
FROM business
WHERE ST_DWithin(geog, ST_MakePoint(-122.4172, 37.7764)::geography, 2000)
  AND category = 'coffee'
ORDER BY dist_m
LIMIT 20;
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# Redis GEO stores members in a sorted set scored by a 52-bit geohash
GEOADD biz:coffee -122.4138 37.7756 b_8812
GEOSEARCH biz:coffee FROMLONLAT -122.4172 37.7764 BYRADIUS 2 km ASC COUNT 20 WITHDIST
`})}),`
`,t.jsxs(n.p,{children:[`Elasticsearch and OpenSearch offer `,t.jsx(n.code,{children:`geo_distance`}),` queries, and MongoDB has `,t.jsx(n.code,{children:`2dsphere`}),` indexes. For 200M mostly static points, PostGIS on read replicas or Elasticsearch is a perfectly valid interview answer; the hand-built geohash or quadtree version shows you understand what those indexes do internally. See `,t.jsx(n.a,{href:`#/data-storage/db-indexing`,children:`Database Indexing`}),` and `,t.jsx(n.a,{href:`#/data-storage/search-engines`,children:`Search Engines`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-9-edge-cases-at-cell-boundaries`,children:`Step 9: Edge cases at cell boundaries`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Boundary problem.`}),` A user standing at the edge of cell `,t.jsx(n.code,{children:`9q8yy`}),` may be 10 m from a cafe in cell `,t.jsx(n.code,{children:`9q8yv`}),`. Searching only your own cell misses it. Always include `,t.jsx(n.strong,{children:`neighbours`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefix trap.`}),` Two points a few metres apart across a major split line (for example the equator or the prime meridian) can share `,t.jsx(n.strong,{children:`no geohash prefix at all`}),`. Prefix-only queries like `,t.jsx(n.code,{children:`LIKE '9q8%'`}),` miss them. Neighbour computation fixes this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Square cells, round radius.`}),` The 3x3 block covers much more area than the circle, so you always filter by exact distance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Poles and the antimeridian.`}),` Geohash cells become very narrow near the poles and longitude wraps at plus or minus 180. S2 handles both cleanly; with geohash, special-case longitude wrap in neighbour calculation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uneven density.`}),` A single cell in central Tokyo may contain thousands of businesses, while a rural one contains none. Use a quadtree, or with geohash store `,t.jsx(n.strong,{children:`multiple precisions`}),` and pick by density, or cap candidates per cell by pre-sorting each cell list by popularity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large radius.`}),` At 20 km you might fetch tens of thousands of candidates. Use a coarser precision with per-cell top-N lists (pre-ranked by rating) instead of raw lists.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-caching-by-cell`,children:`Step 10: Caching by cell`}),`
`,t.jsxs(n.p,{children:[`Two caches, keyed so that `,t.jsx(n.strong,{children:`many users share entries`}),`:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Cache`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Value`}),t.jsx(n.th,{children:`Invalidation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cell list`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`geo:{precision}:{geohash}`}),` (optionally plus category)`]}),t.jsx(n.td,{children:`List of business IDs`}),t.jsx(n.td,{children:`Rebuilt by the index builder on change or nightly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Business summary`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`biz:{id}`})}),t.jsx(n.td,{children:`Name, lat, lng, category, hours, rating`}),t.jsx(n.td,{children:`Delete on update via CDC`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Caching by `,t.jsx(n.strong,{children:`cell, not by user coordinates`}),`, is what makes caching work: raw lat-lng from two users are never identical, but they often share a cell.`]}),`
`,t.jsx(n.li,{children:`Clients can also round their location to the cell, which is good for privacy and lets a CDN or edge cache whole responses for popular cells and filters for a short time.`}),`
`,t.jsx(n.li,{children:`Total size: 200M IDs across three precisions is a few GB per precision, which fits in a Redis cluster with replicas in every region.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-scaling-and-sharding`,children:`Step 11: Scaling and sharding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Search tier`}),`: stateless, scaled by replicas. The index fits in RAM, so `,t.jsx(n.strong,{children:`replicate rather than shard`}),`. Each region holds a full copy.`]}),`
`,t.jsxs(n.li,{children:[`If you outgrow memory (for example adding billions of POIs), shard the index `,t.jsx(n.strong,{children:`by region or by cell prefix`}),`, with a router sending queries to the shards whose cells overlap the query. Watch for hot shards on dense cities; split them further. See `,t.jsx(n.a,{href:`#/data-storage/partitioning`,children:`Partitioning`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Business DB`}),`: one primary with many read replicas is enough for 200 GB and tiny write volume. Shard by `,t.jsx(n.code,{children:`business_id`}),` only if needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: read replicas and caches in each region; owner writes go to a single primary region.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index builder lags`}),t.jsx(n.td,{children:`New businesses missing`}),t.jsx(n.td,{children:`Acceptable by requirement; alert on lag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis cell cache down`}),t.jsx(n.td,{children:`Search falls to DB or in-memory index`}),t.jsx(n.td,{children:`In-process index copy, DB replicas sized for miss traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot cell (stadium event)`}),t.jsx(n.td,{children:`One key overloaded`}),t.jsx(n.td,{children:`Replicate hot keys, local in-process cache`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad index build`}),t.jsx(n.td,{children:`Wrong results everywhere`}),t.jsx(n.td,{children:`Validate build (counts, sample queries), keep previous version, blue-green swap`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Search replica OOM`}),t.jsx(n.td,{children:`Capacity loss`}),t.jsx(n.td,{children:`Memory headroom, autoscaling, compact ID encoding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Region-wide outage`}),t.jsx(n.td,{children:`Route to another region; full index everywhere`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spatial index`}),t.jsx(n.td,{children:`Geohash in Redis or PostGIS GiST`}),t.jsx(n.td,{children:`Quadtree adapts better but must be built and replicated in-app`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Freshness`}),t.jsx(n.td,{children:`Minutes to next day`}),t.jsx(n.td,{children:`Real-time indexing adds complexity for little user value`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scaling search`}),t.jsx(n.td,{children:`Replicate full index`}),t.jsx(n.td,{children:`Sharding adds routing and cross-shard merges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Precision`}),t.jsx(n.td,{children:`Pick by radius, store several`}),t.jsx(n.td,{children:`One precision is either too coarse in cities or too fine for large radii`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ranking`}),t.jsx(n.td,{children:`Distance plus quality signals`}),t.jsx(n.td,{children:`Pure distance surfaces poor results`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Read path is stateless and scales linearly with replicas`,`Cell-keyed caches are shared by many users, giving high hit rates`,`Works on standard tools: Redis GEO, PostGIS, Elasticsearch`,`Static data allows nightly rebuilds and safe validation before swap`],cons:[`Updates are not instantly visible to searchers`,`Geohash has pole and antimeridian quirks and uneven cell sizes`,`Dense cells need special handling to avoid huge candidate lists`,`Ranking beyond distance needs a separate relevance system`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Yelp`}),` has described using Elasticsearch for location-aware business search.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis GEO`}),` commands are implemented on sorted sets scored by a geohash-encoded integer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google S2`}),` is open source and used in many geo systems, including databases such as MongoDB for spherical geometry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Uber H3`}),` is open source and used for dispatch, pricing and analytics on hexagonal cells.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PostGIS`}),` (PostgreSQL) is a common choice for geospatial queries using GiST-based R-tree style indexes.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`H3 and S2 in data platforms`}),`: warehouses and lakehouses increasingly ship H3 or S2 functions, so the same cell IDs work for serving and analytics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid search`}),`: nearby results ranked with embeddings of user intent ("quiet cafe to work") combined with geo filters, using vector databases that support geo filtering.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Privacy by design`}),`: clients send coarse cells instead of exact coordinates where possible, and platforms offer approximate location permissions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge-served search`}),`: popular cell responses cached at CDN edges for very low latency.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`city map divided into numbered squares`}),`, like an old street atlas. To find pizza near you, you look at your square and the eight squares around it, list every pizzeria printed there, then use a ruler to drop the ones too far away. Busy downtown squares are drawn at a larger zoom (quadtree), and the shop keeps a pre-printed list for each square on the counter (cache) so nobody redraws the map for every customer.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why can a normal B-tree index on latitude and longitude not answer radius queries efficiently?`,children:t.jsx(n.p,{children:`A B-tree orders data along one dimension. An index on latitude narrows the search to a thin band around the whole planet, and one on longitude to a band from pole to pole. A radius query needs points close in both, so the database must intersect two large sets or scan one. Spatial indexes (geohash, quadtree, S2, R-trees) map 2D proximity into an ordering or tree where nearby points are stored together, so a small number of index lookups returns the candidates.`})}),`
`,t.jsx(c,{q:`Explain geohash and how you use it for a radius search.`,children:t.jsxs(n.p,{children:[`Geohash repeatedly halves the longitude and latitude ranges, records a bit per halving, interleaves the bits and encodes 5 bits per base32 character. Longer strings are smaller cells and a shared prefix means containment. For a search, pick a precision whose cell is at least the radius, compute the user's cell and its 8 neighbours, fetch businesses in those 9 cells (an `,t.jsx(n.code,{children:`IN`}),` query on an indexed column, or 9 cache lookups), then filter by exact haversine distance and rank.`]})}),`
`,t.jsx(c,{q:`What is the boundary problem and how do you solve it?`,children:t.jsxs(n.p,{children:[`Two points can be metres apart but in different cells, and across major split lines they may share no prefix at all. Searching only the user's cell, or doing a prefix match, misses close businesses. The fix is to always search the `,t.jsx(n.strong,{children:`neighbouring cells`}),` too and filter by true distance. With S2, use a region covering of the circle, which automatically includes the needed cells.`]})}),`
`,t.jsx(c,{q:`Geohash or quadtree: which would you pick?`,children:t.jsx(n.p,{children:`Geohash if you want to store the index in an existing database or Redis and keep the system simple; it works with string indexes and cell-keyed caches. A quadtree if density varies a lot and you need k-nearest results, because it adapts cell size to density; but it lives in application memory, must be rebuilt or carefully updated, and replicated to every search server. Many real systems use S2 or a database's spatial index, which give the benefits of both.`})}),`
`,t.jsx(c,{q:`How do S2 and H3 differ from geohash?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`S2`}),` projects the sphere onto a cube and orders cells on each face with a Hilbert curve, which keeps neighbours closer in ID space than geohash's Z-order curve and avoids distortion at the poles. It can compute a covering of any circle or polygon with mixed-level cells, turning a radius query into a few integer range scans. `,t.jsx(n.strong,{children:`H3`}),` uses hexagons, which have six equidistant neighbours, making ring expansion and aggregation uniform; but hexagons do not nest exactly, so it suits analytics and dispatch more than exact containment.`]})}),`
`,t.jsx(c,{q:`Would you shard the geospatial index?`,children:t.jsxs(n.p,{children:[`Not at first. 200M businesses produce an index of a few GB, which fits in memory, so the best approach is to `,t.jsx(n.strong,{children:`replicate`}),` the full index to every search server and region and scale reads with replicas. If the data grows beyond memory, shard by region or by cell prefix, with a router that sends a query to every shard overlapping its covering. The risk is hot shards for dense cities, which you split further.`]})}),`
`,t.jsx(c,{q:`How do you handle a business update so search results stay correct?`,children:t.jsx(n.p,{children:`Writes go to the primary business database. A change stream (CDC) or nightly batch feeds an index builder that recomputes the cells for changed businesses and updates the cell lists, and the summary cache entry is invalidated. Because the product tolerates minutes to a day of delay, eventual consistency is fine. For a moved business, remove it from the old cell list and add it to the new one; for deletes, also filter on a "deleted" flag during hydration in case the index lags.`})}),`
`,t.jsx(c,{q:`A user in a rural area gets almost no results. What do you do?`,children:t.jsx(n.p,{children:`Expand the search: retry with a coarser precision (bigger cells) or a larger S2 covering, up to the maximum radius, and stop when you have enough candidates. With a quadtree, keep visiting neighbouring leaves in order of distance until you have k results. Tell the client the effective radius used so the UI can say results are further away.`})}),`
`,t.jsx(c,{q:`How do you cache search results?`,children:t.jsxs(n.p,{children:[`Cache by `,t.jsx(n.strong,{children:`cell, not by exact coordinates`}),`: two users never send identical lat-lng, but they often fall into the same cell. Cache cell to business-ID lists (optionally per category) and business summaries separately. Optionally cache full responses for popular cell, radius and filter combinations at the edge for a short time. Invalidate cell lists when the index builder updates them and summaries via CDC.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Proximity service = `,t.jsx(n.strong,{children:`a spatial index that fits in memory, replicated widely`}),`. In interviews, show why lat-lng B-trees fail, explain geohash (precision by radius, 3x3 neighbours, exact distance filter), contrast quadtrees and S2 or H3, cache by cell, keep business details separate, and call out the boundary and density edge cases.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};