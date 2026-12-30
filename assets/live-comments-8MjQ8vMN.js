import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Live Comments (Facebook Live)`,summary:`A system design walkthrough for real-time comments on live video: fan-out to millions of viewers, pub/sub per video, WebSocket and SSE edge servers, subscription routing, sampling and ranking under load, ordering and moderation.`,level:`Advanced`,tags:[`HLD`,`live comments`,`Facebook Live`,`fan-out`,`pub/sub`,`WebSocket`,`SSE`,`subscription routing`,`moderation`],order:30};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Live comments are a `,t.jsx(n.strong,{children:`massive fan-out`}),` problem: one comment written on a popular stream must reach `,t.jsx(n.strong,{children:`millions of open connections within a second or two`}),`. Writes are modest; reads are enormous. The design is: comments are written to a durable store and published on a `,t.jsx(n.strong,{children:`per-video pub/sub channel`}),`; a fleet of `,t.jsx(n.strong,{children:`edge connection servers`}),` holds the viewers' WebSocket or SSE connections and `,t.jsx(n.strong,{children:`subscribes only to the videos its viewers are watching`}),`; a routing layer knows which edge servers care about which video, so each comment is sent `,t.jsx(n.strong,{children:`once per edge server, not once per viewer`}),`. For very hot streams, the system `,t.jsx(n.strong,{children:`samples and ranks`}),` comments because no human can read 50,000 comments a second.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`live comments`}),` system lets viewers of a live broadcast (Facebook Live, Instagram Live, YouTube Live chat, Twitch chat, TikTok Live) post short text messages and reactions that appear on everyone else's screen almost immediately. Unlike chat, there is no per-user inbox: comments are `,t.jsx(n.strong,{children:`ephemeral and scoped to the video`}),`, and a viewer who joins late only needs recent comments, not the full history.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Viewers `,t.jsx(n.strong,{children:`post comments`}),` on a live video.`]}),`
`,t.jsxs(n.li,{children:[`All viewers of that video `,t.jsx(n.strong,{children:`see new comments in near real time`}),`.`]}),`
`,t.jsxs(n.li,{children:[`A viewer joining mid-stream sees the `,t.jsx(n.strong,{children:`most recent comments`}),` (for example the last 50).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reactions`}),` (likes, hearts) shown as aggregated animations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Moderation`}),`: blocked words, spam, banned users, creator-side moderators can delete comments.`]}),`
`,t.jsxs(n.li,{children:[`After the broadcast, comments are kept for `,t.jsx(n.strong,{children:`replay`}),` synchronized to the video timeline.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: comment visible to others within about 1-2 seconds at p99.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: a single stream may have millions of concurrent viewers; the platform has many thousands of concurrent streams.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability over consistency`}),`: it is fine if two viewers see slightly different orders or if a few comments are dropped under extreme load. It is not fine for the comment box to stop working.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Efficient`}),`: the cost per viewer must be tiny, because most viewers never write.`]}),`
`,t.jsx(n.li,{children:`The author must see their own comment instantly (read-your-writes for the writer).`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Video ingest and distribution itself (see `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Video streaming`}),`).`]}),`
`,t.jsx(n.li,{children:`Private messaging, gifting payments.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M concurrent viewers across the platform at peak, spread over 100K live streams with a very skewed distribution. The top stream has 2M viewers. 1% of viewers comment about once a minute.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Platform comment writes`}),t.jsx(n.td,{children:`10M x 1% / 60 s`}),t.jsx(n.td,{children:`about 1,700 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Top stream writes`}),t.jsx(n.td,{children:`2M x 1% / 60 s`}),t.jsx(n.td,{children:`about 330 per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Naive fan-out, top stream`}),t.jsx(n.td,{children:`330 x 2M viewers`}),t.jsx(n.td,{children:`about 660M deliveries per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Platform naive deliveries`}),t.jsx(n.td,{children:`sum of writes x viewers per stream`}),t.jsx(n.td,{children:`dominated by the few hottest streams`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connections`}),t.jsx(n.td,{children:`10M concurrent`}),t.jsx(n.td,{children:`at about 100K-500K per edge server, 20-100 servers with headroom`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Comment size`}),t.jsx(n.td,{children:`about 200 bytes text, 500 bytes with metadata`}),t.jsx(n.td,{})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bandwidth to one viewer if unsampled`}),t.jsx(n.td,{children:`330 x 500 B`}),t.jsx(n.td,{children:`about 165 KB per second, too much for phones`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~1.7K/s`,label:`comment writes platform-wide`},{value:`~660M/s`,label:`naive deliveries for one 2M-viewer stream`},{value:`10M`,label:`concurrent connections at peak`},{value:`~1-2 s`,label:`target comment-to-screen latency`},{value:`~5-20/s`,label:`comments a human can actually read`}]}),`
`,t.jsxs(n.p,{children:[`Two conclusions follow. First, the `,t.jsx(n.strong,{children:`write path is easy`}),`; the fan-out path is the entire problem. Second, the hottest streams produce more comments than anyone can read, so `,t.jsx(n.strong,{children:`sampling is a product feature, not a hack`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /api/v1/videos/{videoId}/comments
Authorization: Bearer <token>
{ "text": "Great goal!", "clientMsgId": "c-7f2a..." }
201 Created
{ "commentId": "cm_01J0...", "ts": 1767139200123 }

GET /api/v1/videos/{videoId}/comments?before=cm_01J0...&limit=50     # recent history

WS  wss://live-edge.example.com/stream
-> { "op": "subscribe", "videoId": "v123" }
<- { "op": "comments", "videoId": "v123",
     "items": [ { "id": "cm_...", "user": "...", "text": "...", "ts": 1767139200123 } ] }
-> { "op": "unsubscribe", "videoId": "v123" }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Writes go over normal `,t.jsx(n.strong,{children:`HTTPS`}),` to the comment service. This keeps the edge servers simple, stateless about writes, and lets the write path use standard auth, rate limiting and moderation.`]}),`
`,t.jsxs(n.li,{children:[`Reads go over a long-lived `,t.jsx(n.strong,{children:`WebSocket`}),` or `,t.jsx(n.strong,{children:`Server-Sent Events`}),` connection. SSE is enough because the stream is server-to-client only, and it works over plain HTTP; WebSocket is chosen when the same connection also carries other real-time features. See `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The server `,t.jsx(n.strong,{children:`batches`}),` comments into one frame every 100-500 ms rather than one frame per comment, which cuts per-message overhead dramatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`clientMsgId`}),` makes the write idempotent on retries.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  LIVE_VIDEO ||--o{ COMMENT : has
  USER ||--o{ COMMENT : writes
  LIVE_VIDEO ||--o{ MODERATOR : has
  LIVE_VIDEO {
    string video_id PK
    string owner_id
    string status
    timestamp started_at
    string comment_policy
  }
  COMMENT {
    string video_id PK
    string comment_id PK
    string user_id
    string text
    long video_offset_ms
    string state
    timestamp created_at
  }
  MODERATOR {
    string video_id
    string user_id
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Comments`}),t.jsxs(n.td,{children:[`Wide-column store (Cassandra, HBase) partitioned by `,t.jsx(n.code,{children:`video_id`}),`, clustered by time-ordered `,t.jsx(n.code,{children:`comment_id`})]}),t.jsx(n.td,{children:`Append-heavy, read as recent range per video`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Recent comments per video`}),t.jsx(n.td,{children:`Redis list or capped stream of the last few hundred`}),t.jsx(n.td,{children:`Fast "catch-up" for new joiners`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Subscriptions (which edge servers watch which video)`}),t.jsx(n.td,{children:`In-memory routing tables, rebuilt from edge heartbeats`}),t.jsx(n.td,{children:`Changes every second, does not need durability`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connection state`}),t.jsx(n.td,{children:`In memory on each edge server`}),t.jsx(n.td,{children:`Lost on crash, clients reconnect`})]})]})]}),`
`,t.jsxs(n.p,{children:[`For very hot videos, a single partition per video can become a hot spot. Bucket the partition key as `,t.jsx(n.code,{children:`(video_id, minute_bucket)`}),` so writes spread over time, see `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot keys`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Comment ids are time-ordered (Snowflake-style, see `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID generator`}),`), so sorting by id is sorting by approximate creation time.`]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Writers["Write path"]
    WC([Commenter]) --> GW["API gateway · auth, rate limit"]
    GW --> CS["Comment service"]
    CS --> MOD["Moderation · fast filters"]
    CS --> DB[("Comment store · by video")]
    CS --> RC[("Recent cache · Redis")]
  end
  CS --> PS[["Pub/sub · channel per video"]]
  subgraph Fanout["Fan-out tier"]
    PS --> RT["Routing tier · video to edges"]
    RT --> SMP["Sampler and ranker · hot videos"]
  end
  subgraph Edge["Edge connection servers"]
    E1["Edge 1 · 300K conns"]
    E2["Edge 2 · 300K conns"]
    E3["Edge N"]
  end
  SMP --> E1
  SMP --> E2
  SMP --> E3
  E1 --> V1([Viewers])
  E2 --> V2([Viewers])
  E3 --> V3([Viewers])
  E1 -. "subscribe v123" .-> RT
  E2 -. "subscribe v123" .-> RT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comment service`}),`: validates, runs fast moderation, assigns an id, writes to the store and the recent cache, publishes to pub/sub.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pub/sub`}),`: Kafka partitioned by `,t.jsx(n.code,{children:`video_id`}),`, Redis Pub/Sub, or a purpose-built in-memory bus. Durability is less important than latency here because the store already has the comment.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Routing tier`}),`: holds the mapping `,t.jsx(n.code,{children:`video_id -> set of edge servers that have at least one viewer`}),`. It forwards each comment once to each interested edge server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge servers`}),`: terminate WebSocket or SSE connections, keep a local map `,t.jsx(n.code,{children:`video_id -> list of local connections`}),`, and do the final per-viewer fan-out in memory.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-fan-out-and-subscription-routing`,children:`Step 6: Deep dive: fan-out and subscription routing`}),`
`,t.jsx(n.p,{children:`This is the core of the interview. Compare three approaches.`}),`
`,t.jsx(i,{items:[{title:`Broadcast to all edges`,tagline:`Every comment goes to every edge server`,points:[`Trivially simple, no routing state`,`Wasteful: an edge with no viewers of v123 still receives its comments`,`Bandwidth grows with total comments x number of edges`,`Works for a small fleet only`]},{title:`Pub/sub topic per video`,tagline:`Each edge subscribes to topics for its viewers`,points:[`Edges receive only what they need`,`Millions of tiny topics: many brokers handle this poorly`,`Subscribe and unsubscribe churn when viewers zap between streams`,`Natural fit for Redis Pub/Sub channels`]},{title:`Routing tier with subscription table`,tagline:`Edges report interest, routers forward`,points:[`Each comment crosses the network once per interested edge`,`Interest updates are cheap and can be batched`,`Routers sharded by video_id hash`,`Pattern used by large-scale real-time systems`]}]}),`
`,t.jsxs(n.p,{children:[`The recommended design is the `,t.jsx(n.strong,{children:`routing tier`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`When the first local viewer of `,t.jsx(n.code,{children:`v123`}),` connects to edge E7, E7 sends `,t.jsx(n.code,{children:`subscribe(v123, E7)`}),` to the router shard that owns `,t.jsx(n.code,{children:`v123`}),` (chosen by `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),` on `,t.jsx(n.code,{children:`video_id`}),`). When the last local viewer leaves, E7 unsubscribes after a short delay to avoid flapping.`]}),`
`,t.jsxs(n.li,{children:[`The comment service publishes the comment to the router shard for `,t.jsx(n.code,{children:`v123`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The router looks up the set of edge servers for `,t.jsx(n.code,{children:`v123`}),` and sends the comment to each, `,t.jsx(n.strong,{children:`once per edge`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Each edge pushes the comment to every local connection watching `,t.jsx(n.code,{children:`v123`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The cost drops from "comments x viewers" across the network to "comments x edges" across the network plus cheap in-memory writes on each edge. For a 2M-viewer stream spread across 50 edges, that is 50 network messages per comment instead of 2M.`}),`
`,t.jsx(n.h3,{id:`two-level-fan-out-for-global-scale`,children:`Two-level fan-out for global scale`}),`
`,t.jsxs(n.p,{children:[`Viewers are worldwide. Add a regional layer: the router in the home region forwards to one `,t.jsx(n.strong,{children:`regional relay`}),` per region, and each relay forwards to the edges in its region. This forms a `,t.jsx(n.strong,{children:`fan-out tree`}),`: home router to about 10 regions, each region to about 50 edges, each edge to tens of thousands of sockets. Cross-ocean traffic is once per region per comment.`]}),`
`,t.jsx(n.h3,{id:`interest-is-soft-state`,children:`Interest is soft state`}),`
`,t.jsx(n.p,{children:`Router tables are rebuilt from edge heartbeats; they are not stored durably. If a router restarts, edges re-send their subscriptions within seconds. A brief gap only means a few comments are missed, which is acceptable for this product.`}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-sampling-and-ranking-under-load`,children:`Step 7: Deep dive: sampling and ranking under load`}),`
`,t.jsx(n.p,{children:`A stream with 330 comments per second cannot be shown in full. Phones would drown in bandwidth and nobody can read it.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rate cap per viewer`}),`: deliver at most, say, 10-20 comments per second to each viewer. This is the display budget.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sample at the router or regional relay`}),`, not at the edge, so the bandwidth saving applies to the whole tree. Hash-based sampling keeps the choice consistent, so viewers on the same edge see the same subset.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rank before you drop`}),`: prefer comments from the broadcaster, moderators, verified accounts, the viewer's friends, comments with reactions, and comments in the viewer's language. Drop obvious low-value ones (single emojis, repeats) first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always deliver`}),`: the viewer's own comments (echoed locally by the client immediately, then confirmed), broadcaster replies, and pinned comments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Personalisation at the edge`}),`: the edge can inject friends' comments for a specific viewer. This is where per-viewer logic belongs, because only the edge knows who is on each socket.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reactions are aggregated`}),`, not fanned out individually: count hearts per video per second and send `,t.jsx(n.code,{children:`{ hearts: 4210 }`}),` once per interval.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Runs on each regional relay, once per video per tick (e.g. every 250 ms).
func (r *Relay) flush(videoID string, buf []Comment) {
    budget := r.perTickBudget(videoID) // e.g. 5 per 250 ms = 20 per second
    if len(buf) > budget {
        sort.Slice(buf, func(i, j int) bool { return score(buf[i]) > score(buf[j]) })
        buf = buf[:budget]
    }
    sort.Slice(buf, func(i, j int) bool { return buf[i].ID < buf[j].ID }) // time order for display
    frame := encodeBatch(videoID, buf)
    for _, edge := range r.subs.Edges(videoID) {
        edge.SendAsync(frame) // one network write per edge, not per viewer
    }
}

func score(c Comment) float64 {
    s := 1.0
    if c.FromBroadcaster || c.FromModerator { s += 100 }
    if c.Verified { s += 5 }
    s += math.Log1p(float64(c.EarlyReactions))
    if c.IsLowQuality { s -= 10 }
    return s
}
`})}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-ordering`,children:`Step 8: Deep dive: ordering`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Global total order is not needed.`}),` Viewers only need comments to look roughly chronological. Per-video ordering is enough.`]}),`
`,t.jsxs(n.li,{children:[`With pub/sub partitioned by `,t.jsx(n.code,{children:`video_id`}),`, all comments for a video pass through one partition and one router shard, giving a `,t.jsx(n.strong,{children:`single order per video`}),` at the router. Edges preserve that order.`]}),`
`,t.jsx(n.li,{children:`Time-ordered ids from different comment service instances may be slightly out of order due to clock skew; the relay sorts each small batch by id before sending, which hides small skew.`}),`
`,t.jsxs(n.li,{children:[`Replays after the stream ends are ordered by `,t.jsx(n.code,{children:`video_offset_ms`}),`, the position in the video when the comment was posted, so comments line up with the action.`]}),`
`,t.jsxs(n.li,{children:[`The writer's client shows their own comment `,t.jsx(n.strong,{children:`optimistically`}),` at once, then reconciles with the server copy by `,t.jsx(n.code,{children:`clientMsgId`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-write-and-delivery-flow`,children:`Step 9: Write and delivery flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as Commenter app
  participant C as Comment svc
  participant M as Moderation
  participant S as Comment store
  participant R as Router shard
  participant E as Edge server
  participant V as Viewers
  A->>A: show comment optimistically
  A->>C: POST comment
  C->>M: fast checks
  M-->>C: allow
  C->>S: append comment
  C->>R: publish to video channel
  C-->>A: 201 with commentId
  R->>R: batch, sample and rank per tick
  R->>E: one batch frame per edge
  E->>V: push frame to each local socket
  Note over E,V: in-memory loop over local connections
`})}),`
`,t.jsx(l,{title:`One comment reaching two million viewers`,height:400,nodes:[{id:`writer`,label:`Commenter`,sub:`mobile app`,x:8,y:20,kind:`client`},{id:`svc`,label:`Comment svc`,sub:`stateless`,x:28,y:20,kind:`service`},{id:`store`,label:`Comment store`,sub:`Cassandra`,x:28,y:75,kind:`db`},{id:`router`,label:`Router shard`,sub:`owns v123`,x:50,y:45,kind:`queue`},{id:`relay`,label:`Regional relay`,sub:`sample + rank`,x:70,y:45,kind:`worker`},{id:`edge`,label:`Edge server`,sub:`300K sockets`,x:88,y:25,kind:`edge`},{id:`viewers`,label:`Viewers`,sub:`WebSocket / SSE`,x:88,y:78,kind:`user`}],steps:[{from:`writer`,to:`svc`,label:`POST comment`,detail:`The app shows the comment instantly to its author, then sends it over HTTPS with an idempotency id. The gateway enforces a per-user rate limit.`},{from:`svc`,to:`svc`,label:`moderate + assign id`,tone:`warn`,detail:`Fast checks run inline: blocked words, banned user, spam heuristics. A time-ordered id is assigned. Heavier ML checks run asynchronously.`},{from:`svc`,to:`store`,label:`append`,detail:`The comment is written to the store partitioned by video and time bucket, and to the Redis recent list used by late joiners.`},{from:`svc`,to:`router`,label:`publish v123`,detail:`The comment is published to the router shard that owns v123, chosen by consistent hashing on the video id.`},{from:`router`,to:`relay`,label:`forward per region`,detail:`The router knows which regions have viewers of v123 and sends the comment once to each regional relay.`},{from:`relay`,to:`relay`,label:`batch, sample, rank`,tone:`warn`,detail:`Every 250 ms the relay batches comments for v123. If there are more than the display budget, it ranks and keeps the best, always keeping broadcaster and moderator comments.`},{from:`relay`,to:`edge`,label:`one frame per edge`,detail:`One network message goes to each edge that has subscribed to v123, not one per viewer.`},{from:`edge`,to:`viewers`,label:`push to local sockets`,tone:`ok`,detail:`The edge loops over its local connections watching v123 and writes the frame to each. Slow clients with full buffers get frames dropped rather than blocking others.`}]}),`
`,t.jsx(n.h2,{id:`step-10-edge-servers-and-connection-management`,children:`Step 10: Edge servers and connection management`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection capacity`}),`: an event-driven server (epoll-based, for example Netty, Go, Erlang or Rust with Tokio) can hold hundreds of thousands of mostly idle connections per machine. Memory per connection (buffers, TLS state) is the limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Viewer placement`}),`: viewers of the same video should preferably land on the `,t.jsx(n.strong,{children:`same edge servers`}),`, which shrinks the number of edges per video. A load balancer can hash on `,t.jsx(n.code,{children:`video_id`}),` for the stream connection, with spill-over to other edges when one is full. This trades some load balance for much less fan-out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Slow consumers`}),`: each connection has a bounded send buffer. If a phone on a bad network falls behind, drop older frames for it; never let one slow socket block the loop. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconnect storms`}),`: when an edge dies, 300K clients reconnect at once. Clients use `,t.jsx(n.strong,{children:`exponential backoff with jitter`}),`, and on reconnect fetch recent comments from the Redis catch-up list rather than replaying a gap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Draining for deploys`}),`: stop accepting new connections, ask clients to reconnect gradually over minutes, then shut down. See `,t.jsx(n.a,{href:`#/delivery/graceful-shutdown`,children:`Graceful shutdown`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Heartbeats`}),` keep NAT mappings alive and detect dead connections.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-moderation`,children:`Step 11: Moderation`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Inline, cheap, fast`}),`: blocklists of words and links, banned users, per-user and per-video rate limits, duplicate detection. Must add only a few milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asynchronous ML`}),`: toxicity and spam classifiers score comments shortly after publication. If a comment is flagged, publish a `,t.jsx(n.strong,{children:`retraction`}),` event (`,t.jsx(n.code,{children:`delete cm_123`}),`) on the same channel; edges and clients remove it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Creator controls`}),`: the broadcaster or moderators can delete comments, ban users, enable slow mode (one comment per user per N seconds), or followers-only mode. These are policy fields on the video that the comment service checks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shadow hiding`}),`: a suspected spammer's comments can be shown to themselves only, so they do not simply create a new account.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Legal and safety`}),`: deleted comments are kept for audit for a retention period even if no longer displayed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-summary`,children:`Scaling summary`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Write path: stateless comment service, store partitioned by `,t.jsx(n.code,{children:`(video_id, bucket)`}),`, Redis for recent lists.`]}),`
`,t.jsxs(n.li,{children:[`Fan-out: router shards by `,t.jsx(n.code,{children:`video_id`}),`, regional relays, edges with local in-memory fan-out.`]}),`
`,t.jsx(n.li,{children:`Hot videos: dedicated router capacity, aggressive sampling, viewer co-location on edges.`}),`
`,t.jsx(n.li,{children:`Long-tail videos (a few viewers each): cheap, the same path works with almost no fan-out cost.`}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Edge server crash`}),t.jsx(n.td,{children:`Its viewers disconnect`}),t.jsx(n.td,{children:`Backoff with jitter on reconnect, catch-up from recent cache`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Router shard down`}),t.jsx(n.td,{children:`Comments for some videos stall`}),t.jsx(n.td,{children:`Replicated shards, edges re-subscribe to the new owner, soft state rebuilt in seconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot video overload`}),t.jsx(n.td,{children:`Router or relay CPU saturated`}),t.jsx(n.td,{children:`Sampling budget, split hot video across several router instances, shed reactions first`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pub/sub lag`}),t.jsx(n.td,{children:`Comments arrive late`}),t.jsx(n.td,{children:`Drop old comments at the relay if older than a few seconds; live comments are useless when stale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Slow clients`}),t.jsx(n.td,{children:`Memory growth on edges`}),t.jsx(n.td,{children:`Bounded buffers, drop frames, disconnect persistent laggards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Moderation service slow`}),t.jsx(n.td,{children:`Write latency`}),t.jsx(n.td,{children:`Fail open for low-risk checks with async ML retraction, fail closed for banned users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Spam bot wave`}),t.jsx(n.td,{children:`Comment floods`}),t.jsx(n.td,{children:`Rate limits, CAPTCHA or account age gates, slow mode`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write transport`}),t.jsx(n.td,{children:`HTTPS POST`}),t.jsx(n.td,{children:`Writing over the WebSocket couples write logic to edges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read transport`}),t.jsx(n.td,{children:`WebSocket or SSE`}),t.jsx(n.td,{children:`Polling multiplies load by millions of viewers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out`}),t.jsx(n.td,{children:`Router tier, once per edge`}),t.jsx(n.td,{children:`Broadcast to all edges wastes bandwidth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delivery`}),t.jsx(n.td,{children:`Best effort with batching`}),t.jsx(n.td,{children:`Guaranteed delivery needs acks per viewer, far too costly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot streams`}),t.jsx(n.td,{children:`Sample and rank`}),t.jsx(n.td,{children:`Delivering everything is unreadable and floods phones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsx(n.td,{children:`Per-video, approximate`}),t.jsx(n.td,{children:`Global total order is expensive and pointless`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Moderation`}),t.jsx(n.td,{children:`Fast inline plus async retraction`}),t.jsx(n.td,{children:`All-inline ML adds latency to every comment`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Fan-out cost scales with the number of edges per video, not the number of viewers`,`Soft-state routing recovers quickly and needs no durable coordination`,`Sampling keeps the experience readable and bandwidth bounded on huge streams`,`Write path stays simple and standard (HTTPS, auth, rate limits)`],cons:[`Best-effort delivery: viewers may miss comments, and orders may differ slightly`,`Millions of persistent connections are operationally hard (deploys, reconnect storms)`,`Ranking and sampling add product complexity and need tuning`,`Hot videos still need special handling at the router`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),` has written and spoken publicly about its real-time infrastructure for live video, which follows the same broad shape: updates published through a pub/sub layer to edge servers that hold viewer connections, with comments filtered and ranked for very large broadcasts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),` published how it built live likes and comments for its live video using Akka actors on front-end servers holding persistent connections, with a dispatcher that tracks which front-end servers have subscribers for each live video.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitch chat`}),` is IRC-based, and for very large channels offers slow mode, followers-only and emote-only modes, the same moderation levers described above.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube Live`}),` offers a "Top chat" view that filters likely spam alongside a "Live chat" view showing everything, which is sampling and ranking surfaced as a product choice.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI moderation`}),` with large classifiers and LLM-based policy models runs asynchronously and in multiple languages, with retraction events to remove comments already shown.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`WebTransport`}),` over HTTP/3 offers an alternative to WebSockets with multiple streams and better behaviour on lossy mobile networks, though WebSocket and SSE remain the common choice.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edge compute`}),` platforms let some fan-out and per-viewer filtering run at CDN points of presence, closer to viewers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Live shopping and interactive streams`}),` add polls, Q and A and purchase events to the same channel, which reuses the fan-out tree for more event types.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Think of a `,t.jsx(n.strong,{children:`stadium announcement system`}),`. A fan writes a message on a card and hands it to the press box (comment service). The press box does not walk to every seat; it sends the card to each section's speaker (edge server) that has fans in it, and each speaker reads it to its own section at once. When thousands of cards arrive per minute, the announcer reads only the best few (sampling), always reading cards from the team captain (broadcaster). Sections with no fans get no announcement.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why not just send each comment to every viewer directly from the comment service?`,children:t.jsx(n.p,{children:`For a 2M-viewer stream with 330 comments per second, that is about 660M sends per second from one service, each crossing the network. Instead, fan-out happens in stages: the comment crosses the network once per interested region and once per interested edge server, and the final fan-out to sockets is an in-memory loop on each edge. Network messages drop from millions per comment to tens, and the expensive part becomes local memory writes that scale out with the edge fleet.`})}),`
`,t.jsx(c,{q:`How does the system know which edge servers need a given video's comments?`,children:t.jsxs(n.p,{children:[`Each edge maintains `,t.jsx(n.code,{children:`video_id -> local connections`}),`. When the first local viewer of a video arrives, the edge subscribes to the router shard that owns that video (consistent hashing on `,t.jsx(n.code,{children:`video_id`}),`); when the last leaves, it unsubscribes after a short delay. Routers keep `,t.jsx(n.code,{children:`video_id -> set of edges`}),` as `,t.jsx(n.strong,{children:`soft state`}),` refreshed by periodic heartbeats. If a router restarts, edges re-send subscriptions and the table rebuilds within seconds. This avoids broadcasting every comment to every edge and avoids millions of durable topics.`]})}),`
`,t.jsx(c,{q:`WebSocket, SSE or long polling for viewers?`,children:t.jsxs(n.p,{children:[`The viewer stream is server-to-client, so `,t.jsx(n.strong,{children:`SSE`}),` is sufficient, simple, and works over HTTP/2 with automatic reconnect. `,t.jsx(n.strong,{children:`WebSocket`}),` is preferred if the same connection carries other real-time features or client messages, which is common in apps. `,t.jsx(n.strong,{children:`Long polling`}),` works as a fallback for restrictive networks but costs a request per update cycle per viewer, which is very expensive at millions of viewers. Writes go over regular HTTPS either way, so the edges never become part of the write path.`]})}),`
`,t.jsx(c,{q:`What do you do when a stream gets 50,000 comments per second?`,children:t.jsx(n.p,{children:`Treat it as a display and bandwidth problem. Set a per-viewer budget of perhaps 10-20 comments per second. At the router or regional relay, batch per tick, rank by signals (broadcaster, moderator, verified, reactions, language, quality) and keep only the budget, always keeping pinned and broadcaster comments. The edge may inject friends' comments per viewer. Reactions are aggregated into counts. Store every comment for replay and moderation, but deliver only a sample live. Split the hot video across several router instances if one cannot handle the inbound rate.`})}),`
`,t.jsx(c,{q:`How do you guarantee ordering?`,children:t.jsxs(n.p,{children:[`You guarantee per-video, approximate ordering, which is all users need. All comments for a video flow through one pub/sub partition and router shard keyed by `,t.jsx(n.code,{children:`video_id`}),`, giving a single sequence. Time-ordered ids hide small clock skew, and relays sort each small batch before sending. Edges preserve the order they receive. A total global order across videos is unnecessary. For replay, comments are ordered by their offset into the video so they line up with what was on screen.`]})}),`
`,t.jsx(c,{q:`How do new viewers see recent comments when they join?`,children:t.jsx(n.p,{children:`On joining, the client fetches the last 50 or so comments from a Redis list or capped stream per video (populated on write) over a normal HTTP request, then subscribes to the live stream. Ids let the client de-duplicate any overlap between the history fetch and the first live frame. The durable store is only touched for deep scrolling or replays, so a flood of joiners at the start of a big stream does not hit the database.`})}),`
`,t.jsx(c,{q:`What happens when an edge server with 300K connections dies?`,children:t.jsxs(n.p,{children:[`Those clients detect the dropped connection and reconnect, but they must use `,t.jsx(n.strong,{children:`exponential backoff with jitter`}),` to avoid a reconnect storm. The load balancer sends them to other edges, which subscribe to the needed videos. Each client fetches the recent comments list to fill the gap instead of expecting exact replay, since live comments are best effort. Capacity planning keeps enough headroom that losing one edge (or one zone of edges) does not overload the rest.`]})}),`
`,t.jsx(c,{q:`How do you moderate in real time without adding latency?`,children:t.jsx(n.p,{children:`Split moderation into two tiers. Inline checks are cheap: banned users, blocklists, link filters, rate limits, slow mode, and duplicate detection, all within a few milliseconds. ML classifiers for toxicity and spam run asynchronously right after publish; if they flag a comment, a retraction event travels the same fan-out tree and clients remove it. Broadcasters and moderators get delete, ban and slow-mode controls. Suspected spammers can be shadow-hidden so only they see their comments.`})}),`
`,t.jsx(c,{q:`Why is best-effort delivery acceptable here when chat needs guaranteed delivery?`,children:t.jsxs(n.p,{children:[`Live comments are ephemeral and collective: missing one comment among hundreds changes nothing for the viewer, and a comment delivered 30 seconds late is worse than useless. Guaranteeing delivery would require per-viewer acknowledgements and buffering for millions of sockets, which multiplies cost and latency. Chat is personal: each message is addressed to you and must arrive, so it needs inboxes and acks (see `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Chat`}),`). The comment is still stored durably, so replays and moderation have the full record.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Live comments = `,t.jsx(n.strong,{children:`small write path, enormous read fan-out`}),`. Write over HTTPS to a durable store, publish on a per-video channel, route through router shards that know which edges have viewers, fan out once per region and once per edge, and let edges loop over their own sockets. Batch every few hundred ms, sample and rank for hot streams, accept best-effort delivery and approximate per-video ordering, and moderate with fast inline checks plus asynchronous retractions.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};