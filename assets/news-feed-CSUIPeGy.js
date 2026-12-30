import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a News Feed`,summary:`A full system design walkthrough for a Facebook, Instagram or X style home feed: fan-out on write vs read, the celebrity problem, Redis feed caches, ranking, cursors and media delivery.`,level:`Advanced`,tags:[`HLD`,`news feed`,`timeline`,`fan-out`,`Redis sorted sets`,`Kafka`,`ranking`,`cursor pagination`,`CDN`],order:2};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A news feed shows each user a ranked list of recent posts from the people they follow. Reads outnumber writes by roughly 50 to 1, so the core decision is `,t.jsx(n.strong,{children:`when to do the work`}),`: copy each new post into followers' feeds at write time (`,t.jsx(n.strong,{children:`fan-out on write`}),`), assemble the feed at read time (`,t.jsx(n.strong,{children:`fan-out on read`}),`), or the `,t.jsx(n.strong,{children:`hybrid`}),` used in practice, where normal users are pushed and celebrities are pulled. Feeds live as lists of post IDs in `,t.jsx(n.strong,{children:`Redis sorted sets`}),`, posts are `,t.jsx(n.strong,{children:`hydrated`}),` from caches at read time, a `,t.jsx(n.strong,{children:`ranker`}),` orders candidates, and `,t.jsx(n.strong,{children:`opaque cursors`}),` handle pagination.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`news feed`}),` (also called a home timeline) is the personalised, scrollable list a user sees when they open Facebook, Instagram, LinkedIn or X. It merges posts from many authors, orders them by time or by a relevance model, and updates as new posts arrive.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Users can `,t.jsx(n.strong,{children:`create posts`}),` with text, images or short videos.`]}),`
`,t.jsxs(n.li,{children:[`Users can `,t.jsx(n.strong,{children:`follow`}),` other users (one-way, like X or Instagram).`]}),`
`,t.jsxs(n.li,{children:[`Users can `,t.jsx(n.strong,{children:`read their home feed`}),`: posts from people they follow, newest or most relevant first, with infinite scroll.`]}),`
`,t.jsxs(n.li,{children:[`Feed shows `,t.jsx(n.strong,{children:`likes and comment counts`}),` and the author's name and avatar.`]}),`
`,t.jsx(n.li,{children:`Out of scope for this walkthrough: comments threads, ads insertion, search, stories.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast feed reads`}),`: p99 under 300 ms for the first page, since this is the app's landing screen.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),` over strict consistency: a post appearing in a follower's feed a few seconds late is fine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: hundreds of millions of daily users and accounts with tens of millions of followers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),` of posts; feed caches can be rebuilt.`]}),`
`,t.jsxs(n.li,{children:[`Pagination must be `,t.jsx(n.strong,{children:`stable`}),`: scrolling should not show duplicates or skip posts as new ones arrive.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 500M daily active users, each opens the feed 10 times a day, 100M new posts a day, average 200 followers per author, 20% of posts carry an image of about 500 KB after compression.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed reads`}),t.jsx(n.td,{children:`500M x 10 / 86,400 s`}),t.jsx(n.td,{children:`about 58K per second (peak 3x: about 175K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post writes`}),t.jsx(n.td,{children:`100M / 86,400 s`}),t.jsx(n.td,{children:`about 1.2K per second (peak about 3.5K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out inserts`}),t.jsx(n.td,{children:`100M x 200 followers / 86,400 s`}),t.jsx(n.td,{children:`about 230K feed inserts per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed cache`}),t.jsx(n.td,{children:`500M users x 300 IDs x about 20 B`}),t.jsx(n.td,{children:`about 3 TB of Redis (about 60 nodes of 64 GB, plus replicas)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post storage`}),t.jsx(n.td,{children:`100M x 1 KB text and metadata`}),t.jsx(n.td,{children:`about 100 GB per day, 36 TB per year`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media`}),t.jsx(n.td,{children:`20M images x 500 KB`}),t.jsx(n.td,{children:`about 10 TB per day, served through a CDN`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~58K/s`,label:`average feed reads`},{value:`~1.2K/s`,label:`average new posts`},{value:`~230K/s`,label:`feed inserts from fan-out`},{value:`~3 TB`,label:`Redis for 300 post IDs per user`},{value:`~10 TB/day`,label:`new media, served by CDN`}]}),`
`,t.jsx(n.p,{children:`The fan-out number is the one to point out: a single post becomes about 200 writes, and a celebrity post becomes tens of millions. That single fact drives the whole design.`}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/media/uploads
Authorization: Bearer <token>
{ "contentType": "image/jpeg", "sizeBytes": 482113 }

200 OK
{ "mediaId": "m_8812", "uploadUrl": "https://media-upload.example.com/m_8812?X-Amz-Signature=..." }

POST /v1/posts
Authorization: Bearer <token>
Idempotency-Key: 6f1c2a90-...
{ "text": "Sunset at the beach", "mediaIds": ["m_8812"], "visibility": "followers" }

201 Created
{ "postId": "1873450012345678848", "createdAt": "2026-12-30T18:02:11Z" }

GET /v1/feed?limit=20&cursor=eyJzIjoxNzY3MTE3MzMxLCJpZCI6IjE4NzM0In0
200 OK
{ "items": [ { "postId": "...", "author": { "id": "42", "name": "Asha", "avatarUrl": "https://cdn.example.com/a/42_96.jpg" },
               "text": "...", "media": [ { "url": "https://cdn.example.com/img/m_8812_1080.jpg", "w": 1080, "h": 1350 } ],
               "likeCount": 1204, "commentCount": 87, "likedByMe": false } ],
  "nextCursor": "eyJzIjoxNzY3MTE2OTAwLCJpZCI6IjE4NzMzIn0" }

POST   /v1/users/{userId}/follow
DELETE /v1/users/{userId}/follow
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Media is uploaded `,t.jsx(n.strong,{children:`directly to object storage`}),` with a pre-signed URL, so large files never pass through the API servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`Idempotency-Key`}),` makes post creation safe to retry on a flaky mobile network.`]}),`
`,t.jsxs(n.li,{children:[`The cursor is `,t.jsx(n.strong,{children:`opaque`}),` to the client (base64 of the last score and post ID), so the server can change its format freely.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key / schema`}),t.jsx(n.th,{children:`Why this store`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Posts (Cassandra or sharded MySQL)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`post_id`}),` (Snowflake, time-sortable) PK; `,t.jsx(n.code,{children:`author_id`}),`, `,t.jsx(n.code,{children:`text`}),`, `,t.jsx(n.code,{children:`media_ids`}),`, `,t.jsx(n.code,{children:`created_at`})]}),t.jsx(n.td,{children:`Write-heavy, key lookups, easy horizontal scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Posts by author`}),t.jsxs(n.td,{children:[`partition `,t.jsx(n.code,{children:`author_id`}),`, clustering `,t.jsx(n.code,{children:`post_id DESC`})]}),t.jsx(n.td,{children:`Pull path: latest posts of a celebrity in one partition read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Social graph`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`followers(user_id, follower_id)`}),` and `,t.jsx(n.code,{children:`following(user_id, followee_id)`})]}),t.jsx(n.td,{children:`Both directions needed: fan-out needs followers, pull needs followees`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed cache (Redis)`}),t.jsxs(n.td,{children:[`sorted set `,t.jsx(n.code,{children:`feed:<userId>`}),`, member = post ID, score = timestamp or rank score`]}),t.jsx(n.td,{children:`Ordered, trimmable, range reads in O(log N)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post and user object cache (Memcached or Redis)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`post:<id>`}),`, `,t.jsx(n.code,{children:`user:<id>`})]}),t.jsx(n.td,{children:`Hydration: turn IDs into full objects in one multi-get`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counters`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`likes:<postId>`}),` in Redis, flushed to the DB`]}),t.jsx(n.td,{children:`Hot, frequently changing numbers kept off the post row`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media`}),t.jsx(n.td,{children:`S3 objects, several resized variants`}),t.jsx(n.td,{children:`Cheap, durable, fronted by a CDN`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Snowflake-style IDs (timestamp, machine, sequence) are `,t.jsx(n.strong,{children:`sortable by time`}),`, so ordering by `,t.jsx(n.code,{children:`post_id`}),` is ordering by creation time without an extra index.`]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Write path pushes post IDs into feeds via Kafka; read path assembles, ranks and hydrates
flowchart LR
  C([Mobile / web client]) --> CDN["CDN · images, video, avatars"]
  C --> LB{{"Load balancer / API gateway"}}
  C -.->|"pre-signed PUT"| S3[("S3 · media")]
  S3 --> CDN
  LB --> PS["Post service"]
  LB --> FS["Feed service"]
  LB --> GS["Graph service"]
  PS --> PDB[("Cassandra · posts")]
  PS -- "post.created" --> K[["Kafka"]]
  K --> FW["Fan-out workers"]
  FW --> GS
  GS --> GDB[("Graph store · followers")]
  FW --> FC[("Redis · feed sorted sets")]
  FS --> FC
  FS --> PS
  FS --> RK["Ranking service"]
  FS --> OC[("Memcached · post and user objects")]
  K --> MP["Media processor · resize"]
  MP --> S3
  K --> NS["Notification service"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post service`}),` owns post storage and publishes `,t.jsx(n.code,{children:`post.created`}),` (and `,t.jsx(n.code,{children:`post.deleted`}),`) events to Kafka, keyed by author ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out workers`}),` consume those events, read the author's followers from the graph service and write post IDs into followers' Redis feeds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed service`}),` reads a user's precomputed feed, merges in posts from celebrities they follow, asks the ranker for an order and hydrates the result.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Media`}),` goes straight to S3, a processor creates resized variants, and clients load them from the CDN.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-fan-out-on-write-on-read-or-hybrid`,children:`Step 6: Fan-out on write, on read, or hybrid`}),`
`,t.jsx(i,{items:[{title:`Fan-out on write (push)`,tagline:`Copy the post ID into every follower feed at post time`,points:[`Feed read is one Redis range read: very fast`,`Write cost grows with follower count`,`A celebrity with 50M followers means 50M inserts per post`,`Wasted work for inactive followers`]},{title:`Fan-out on read (pull)`,tagline:`At read time, fetch recent posts of everyone you follow and merge`,points:[`Writes are cheap: one insert`,`Read cost grows with following count (hundreds of queries)`,`Hard to hit 300 ms p99 for users who follow thousands`,`Always fresh, no cache to repair`]},{title:`Hybrid`,tagline:`Push for normal authors, pull for celebrities`,points:[`Bounded write cost: skip fan-out above a follower threshold`,`Read merges the cached feed with a few celebrity timelines`,`Used in some form by X (Twitter) and Instagram`,`Two code paths to keep consistent`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Hybrid: a follower threshold decides push or pull
flowchart TB
  P["New post from author A"] --> T{"A has more than 10K followers?"}
  T -- "no" --> PUSH["Fan-out workers: ZADD into each follower feed"]
  T -- "yes" --> SKIP["Store only in posts-by-author"]
  R["Feed read for user U"] --> F1["ZREVRANGE feed:U"]
  R --> F2["Latest posts of celebrities U follows"]
  F1 --> M["Merge, rank, hydrate"]
  F2 --> M
`})}),`
`,t.jsx(n.p,{children:`Practical refinements:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Only push to active users.`}),` Users who have not opened the app for, say, 30 days get no fan-out; their feed is rebuilt by a pull when they return.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The threshold is not just follower count.`}),` It can account for how often the author posts and how many followers are active.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prioritise fan-out.`}),` Split work into batches of a few thousand followers; process online followers first so they see the post sooner.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Watch the push path for one post from an author with a few thousand followers:`}),`
`,t.jsx(c,{title:`Post creation and fan-out on write`,height:380,nodes:[{id:`client`,label:`Author app`,sub:`user 42`,x:9,y:50,kind:`client`},{id:`post`,label:`Post service`,sub:`stateless`,x:30,y:50,kind:`service`},{id:`cass`,label:`Cassandra`,sub:`posts table`,x:30,y:86,kind:`db`},{id:`kafka`,label:`Kafka`,sub:`post.created`,x:50,y:50,kind:`queue`},{id:`fanout`,label:`Fan-out worker`,sub:`consumer group`,x:70,y:50,kind:`worker`},{id:`graph`,label:`Graph service`,sub:`followers`,x:70,y:14,kind:`service`},{id:`redis`,label:`Redis cluster`,sub:`feed sorted sets`,x:91,y:82,kind:`cache`}],steps:[{from:`client`,to:`post`,label:`POST /v1/posts`,detail:`The photo was already uploaded to S3 with a pre-signed URL, so the request carries only text and the media ID, plus an idempotency key.`},{from:`post`,to:`cass`,label:`INSERT posts id=1873...848`,detail:`The post gets a time-sortable Snowflake ID and is written to the posts table and the posts-by-author table. This is the durable source of truth.`},{from:`post`,to:`kafka`,label:`produce post.created key=42`,detail:`An event with post ID, author ID and timestamp is published. Keying by author keeps one author’s events in order on one partition.`},{from:`post`,to:`client`,label:`201 Created`,tone:`ok`,detail:`The author gets a response right away. Fan-out happens in the background, so posting stays fast no matter how many followers there are.`},{from:`kafka`,to:`fanout`,label:`consume post.created`,detail:`A fan-out worker in the consumer group picks up the event.`},{from:`fanout`,to:`fanout`,label:`3,200 followers: push`,detail:`The author is under the celebrity threshold, so this post is pushed. A celebrity post would stop here and be pulled at read time instead.`},{from:`fanout`,to:`graph`,label:`GET /followers/42?active=true`,detail:`The worker pages through the author’s active followers in batches. Inactive users are skipped to save writes.`},{from:`graph`,to:`fanout`,label:`3,200 follower IDs`,detail:`Batches of a few thousand IDs come back. Each batch can be handled by a different worker in parallel.`},{from:`fanout`,to:`redis`,label:`ZADD feed:777 1767117731 1873...848`,detail:`For each follower the post ID is added to their sorted set, scored by time. Commands are pipelined per Redis shard.`},{from:`fanout`,to:`redis`,label:`ZREMRANGEBYRANK feed:777 0 -301`,tone:`ok`,detail:`Each feed is trimmed to its newest 300 entries so memory stays bounded. Older history comes from the database on deep scroll.`}]}),`
`,t.jsx(n.h2,{id:`step-7-reading-the-feed`,children:`Step 7: Reading the feed`}),`
`,t.jsxs(n.p,{children:[`The read path assembles candidates from two sources, ranks them and then turns IDs into full objects (`,t.jsx(n.strong,{children:`hydration`}),`). Hydration is done last and only for the page being returned, so the expensive part touches 20 posts, not 300.`]}),`
`,t.jsx(c,{title:`Feed read: candidates, ranking and hydration`,height:400,nodes:[{id:`client`,label:`Reader app`,sub:`user 777`,x:9,y:50,kind:`client`},{id:`feed`,label:`Feed service`,sub:`stateless`,x:32,y:50,kind:`service`},{id:`redis`,label:`Redis`,sub:`feed:777`,x:60,y:14,kind:`cache`},{id:`posts`,label:`Post service`,sub:`posts by author`,x:60,y:50,kind:`service`},{id:`rank`,label:`Ranking service`,sub:`ML model`,x:60,y:86,kind:`service`},{id:`objs`,label:`Memcached`,sub:`post and user objects`,x:88,y:32,kind:`cache`},{id:`cdn`,label:`CDN`,sub:`images`,x:88,y:78,kind:`edge`}],steps:[{from:`client`,to:`feed`,label:`GET /v1/feed?limit=20`,detail:`The app opens and asks for the first page. There is no cursor, so this is the top of the feed.`},{from:`feed`,to:`redis`,label:`ZREVRANGE feed:777 0 199`,detail:`Read the newest 200 pushed post IDs with their scores from this user’s sorted set. One shard, one round trip.`},{from:`redis`,to:`feed`,label:`200 post IDs + scores`,tone:`ok`,detail:`These are all posts from normal authors the user follows, already in time order.`},{from:`feed`,to:`posts`,label:`latest posts of 12 celebrities`,detail:`The user follows 12 accounts above the threshold. Their recent posts are fetched from the posts-by-author table, which is heavily cached because millions of readers ask for the same rows.`},{from:`posts`,to:`feed`,label:`35 celebrity post IDs`,detail:`The celebrity posts are merged with the pushed ones to form about 235 candidates. Already-seen posts are filtered out.`},{from:`feed`,to:`rank`,label:`score 235 candidates`,detail:`The ranker scores each candidate using features like author affinity, post age, predicted like and comment probability. It returns the top 20 and the score to resume from.`},{from:`feed`,to:`objs`,label:`MGET post:... user:... x20`,detail:`Hydration: one multi-get fetches post bodies, author names, avatars and counters for just the 20 posts on this page.`},{from:`objs`,to:`feed`,label:`20 posts + authors + counts`,detail:`Cache misses fall through to Cassandra and the user store, then refill the cache. Deleted or now-private posts are dropped here.`},{from:`feed`,to:`client`,label:`200 OK items + nextCursor`,tone:`ok`,detail:`The response contains CDN URLs for media, never the media bytes, plus an opaque cursor for the next page.`},{from:`client`,to:`cdn`,label:`GET /img/m_8812_1080.jpg`,tone:`ok`,detail:`The app loads images straight from the nearest CDN edge, choosing the variant that fits the screen width.`}]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-the-feed-cache-in-redis`,children:`Step 8: Deep dive: the feed cache in Redis`}),`
`,t.jsx(n.p,{children:`A sorted set per user is a natural fit: members are post IDs, scores are timestamps (or rank scores), and Redis keeps them ordered.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`# fan-out worker, pipelined per shard
ZADD feed:777 1767117731 1873450012345678848
ZREMRANGEBYRANK feed:777 0 -301          # keep only the newest 300

# feed read: first page of candidates
ZREVRANGE feed:777 0 199 WITHSCORES

# next page: everything strictly older than the cursor score
ZREVRANGEBYSCORE feed:777 (1767116900 -inf WITHSCORES LIMIT 0 200

# post deleted: remove lazily, or filter at hydration time
ZREM feed:777 1873450012345678848
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Store IDs, not posts.`}),` A post can be edited, deleted or liked; storing only IDs means one copy of each post, and hydration always sees the current version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bound the size.`}),` 300 to 800 entries per user covers almost every session. Users who scroll further fall back to the pull path from the database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard by user ID.`}),` Redis Cluster spreads `,t.jsx(n.code,{children:`feed:<userId>`}),` keys across slots. One feed is always on one shard, so a read is one round trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small sets are compact.`}),` Redis stores small sorted sets in a compact listpack encoding, which is what makes the 20 bytes per entry estimate realistic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`The cache is rebuildable.`}),` If a shard is lost, feeds can be regenerated by pulling recent posts from followees. Losing it costs latency, not data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cold start.`}),` A user returning after months has no feed key. The feed service builds one with a pull, writes it to Redis and turns push back on for that user.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-ranking`,children:`Step 9: Deep dive: ranking`}),`
`,t.jsx(n.p,{children:`Most large feeds are ranked rather than strictly chronological. Instagram switched from chronological to a ranked feed in 2016; Facebook's feed has been ranked for much longer.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Ranking funnel: cheap stages first, expensive model on few candidates
flowchart LR
  CG["Candidate generation · pushed feed plus pulled celebrities · about 500"] --> F["Filtering · seen, blocked, deleted"]
  F --> L1["Light ranker · simple model · keep 100"]
  L1 --> L2["Heavy ranker · neural net · score 100"]
  L2 --> RR["Re-ranking · diversity, author caps, freshness"]
  RR --> P["Page of 20"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Candidate generation`}),` gathers a few hundred posts cheaply. In-network candidates come from the feed cache; out-of-network suggestions can come from embedding similarity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Features`}),`: how often the reader interacts with the author, post age, media type, engagement so far, the reader's recent behaviour.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model`}),`: predicts probabilities (like, comment, share, hide) and combines them into one score with tuned weights.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Re-ranking rules`}),` stop one author from filling the page, mix media types and keep very fresh posts near the top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency budget`}),`: the heavy model only runs on about 100 candidates; feature lookups come from a low-latency feature store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fallback`}),`: if the ranker is slow or down, serve the candidates in time order. A chronological feed is far better than an error.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-pagination-with-cursors`,children:`Step 10: Deep dive: pagination with cursors`}),`
`,t.jsxs(n.p,{children:[`Offset pagination (`,t.jsx(n.code,{children:`?page=3`}),`) breaks on a feed: if five new posts arrive while you scroll, page 3 now starts five posts earlier and you see duplicates.`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`cursor`}),` encodes where the last page ended, for example the score and post ID of the last item, base64-encoded:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`cursor = base64("s=1767116900,id=1873449990000000000")
next page = items with (score, id) strictly less than (1767116900, 1873449990000000000)
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`tie-breaker`}),` (post ID) matters: several posts can share a score.`]}),`
`,t.jsx(n.li,{children:`New posts above the first page do not shift anything. The app shows a "New posts" pill and fetches the top again when tapped.`}),`
`,t.jsxs(n.li,{children:[`For `,t.jsx(n.strong,{children:`ranked feeds`}),`, scores change between requests, so the server keeps a short-lived `,t.jsx(n.strong,{children:`session snapshot`}),` (the ranked list of IDs for this scroll session, in Redis with a TTL of about 30 minutes) and the cursor is an index into it.`]}),`
`,t.jsx(n.li,{children:`Cursors are opaque and can be signed so clients cannot craft them.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-media-delivery`,children:`Step 11: Media delivery`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The client asks for an upload URL, then uploads `,t.jsx(n.strong,{children:`directly to S3`}),` (multipart for videos). API servers never carry media bytes.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.code,{children:`media.uploaded`}),` event triggers a processor that creates `,t.jsx(n.strong,{children:`resized variants`}),` (for example 150, 640 and 1080 pixels wide, in WebP or AVIF) and strips location metadata.`]}),`
`,t.jsxs(n.li,{children:[`Posts reference media IDs; the feed response returns `,t.jsx(n.strong,{children:`CDN URLs`}),` for the right variant.`]}),`
`,t.jsx(n.li,{children:`The CDN serves almost all image traffic. Images are immutable once processed, so they can be cached with long TTLs and content-hashed URLs.`}),`
`,t.jsx(n.li,{children:`Videos use the adaptive streaming pipeline described in the video streaming case study.`}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bottleneck`}),t.jsx(n.th,{children:`Why it hurts`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Celebrity fan-out`}),t.jsx(n.td,{children:`One post becomes tens of millions of writes`}),t.jsx(n.td,{children:`Hybrid model: pull for accounts above the threshold`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot celebrity timelines`}),t.jsx(n.td,{children:`Millions of readers fetch the same author partition`}),t.jsx(n.td,{children:`Cache posts-by-author in Redis or Memcached with replicas, plus in-process caches on feed servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out lag after a big event`}),t.jsx(n.td,{children:`Kafka consumer lag grows, posts appear late`}),t.jsx(n.td,{children:`Scale consumer groups, prioritise online followers, partition by author`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis memory`}),t.jsx(n.td,{children:`Hundreds of millions of feeds`}),t.jsx(n.td,{children:`Store IDs only, trim to N entries, skip inactive users`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hydration fan-out`}),t.jsx(n.td,{children:`20 posts, 20 authors, counters: many keys`}),t.jsx(n.td,{children:`One multi-get per cache tier, co-locate objects, cache aggressively`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Social graph reads`}),t.jsx(n.td,{children:`Follower lists of millions of IDs`}),t.jsx(n.td,{children:`Paginate followers, store graph in a dedicated sharded store`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Like counters`}),t.jsx(n.td,{children:`Very hot keys on viral posts`}),t.jsx(n.td,{children:`Counter in Redis with batched flush, approximate display (1.2K)`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis feed shard lost`}),t.jsx(n.td,{children:`Some users have empty feeds`}),t.jsx(n.td,{children:`Replicas with automatic failover; rebuild feeds on demand via pull`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out workers down`}),t.jsx(n.td,{children:`New posts stop appearing in feeds`}),t.jsx(n.td,{children:`Kafka retains events; workers catch up when back. Read path can pull recent posts for freshness`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ranking service slow`}),t.jsx(n.td,{children:`Feed latency spikes`}),t.jsx(n.td,{children:`Timeout of about 100 ms, then fall back to chronological order`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post deleted after fan-out`}),t.jsx(n.td,{children:`Deleted post IDs remain in feeds`}),t.jsxs(n.td,{children:[`Filter at hydration (object missing or tombstoned); lazy `,t.jsx(n.code,{children:`ZREM`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate events`}),t.jsx(n.td,{children:`Same post inserted twice`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ZADD`}),` is idempotent on the same member; idempotency key on create`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka partition hot`}),t.jsx(n.td,{children:`One busy author slows a partition`}),t.jsx(n.td,{children:`Celebrities are not fanned out, so partitions stay balanced`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Region outage`}),t.jsx(n.td,{children:`Users in that region cannot load feeds`}),t.jsx(n.td,{children:`Multi-region deployment; feed caches rebuild in the surviving region`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out`}),t.jsx(n.td,{children:`Hybrid push and pull`}),t.jsx(n.td,{children:`Pure push breaks on celebrities; pure pull is too slow for heavy followers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed storage`}),t.jsx(n.td,{children:`Redis sorted sets of IDs`}),t.jsx(n.td,{children:`Storing whole posts duplicates data and makes edits and deletes hard`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post store`}),t.jsx(n.td,{children:`Cassandra or sharded MySQL`}),t.jsx(n.td,{children:`A single SQL primary cannot take the write volume`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Event transport`}),t.jsx(n.td,{children:`Kafka keyed by author`}),t.jsx(n.td,{children:`Synchronous fan-out would make posting slow and fragile`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsx(n.td,{children:`Ranked with chronological fallback`}),t.jsx(n.td,{children:`Pure chronological is simpler but lowers engagement at scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pagination`}),t.jsx(n.td,{children:`Opaque cursor`}),t.jsx(n.td,{children:`Offsets produce duplicates and gaps on a live feed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Eventual (seconds)`}),t.jsx(n.td,{children:`Strong consistency across millions of feeds is not worth the cost`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-real-companies-do-it`,children:`How real companies do it`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`X (Twitter)`}),` has described its home timeline as fan-out on write into `,t.jsx(n.strong,{children:`Redis`}),` clusters holding recent tweet IDs per user (about 800 per timeline), with very large accounts merged in at read time instead of fanned out. In 2023 it open-sourced parts of its recommendation pipeline, which gathers around 1,500 candidates and scores them with a neural network ranker.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),` has described `,t.jsx(n.strong,{children:`Multifeed`}),`, which leans towards fan-out on read: posts are stored per author in leaf servers, and aggregator servers query them at request time, then rank the result.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),` started with feeds in Redis and moved to a ranked feed in 2016. Its engineering team has also written about using Cassandra for feed-related storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),` built FollowFeed, a feed system that indexes activities per member and assembles feeds at read time with a ranking layer.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recommendation-first feeds`}),`: TikTok-style "For You" feeds mix in a large share of posts from accounts you do not follow, so candidate generation leans on embeddings and approximate nearest neighbour search, not just the follow graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transformer and sequence models`}),` for ranking that look at a user's recent interaction history as a sequence instead of hand-built features.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`User-chosen algorithms`}),`: Bluesky's AT Protocol lets third parties publish custom feed generators that users subscribe to, separating the feed algorithm from the app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Regulation`}),`: the EU Digital Services Act requires very large platforms to offer at least one feed option not based on profiling, so many apps now ship a chronological feed toggle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integrity signals`}),` (spam, misinformation, AI-generated content labels) are now standard ranking features.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`newspaper delivery service`}),`. For most writers, the paper prints their article and drops a copy in every subscriber's mailbox overnight (fan-out on write). For a famous columnist with millions of readers, printing a copy per reader is too slow, so readers pick up that column at the newsstand when they want it (fan-out on read). Your morning bundle is the mailbox plus a stop at the newsstand, sorted by an editor who knows what you like (ranking).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Fan-out on write or fan-out on read: which would you choose and why?`,children:t.jsxs(n.p,{children:[`Neither alone. `,t.jsx(n.strong,{children:`Fan-out on write`}),` gives the fastest reads (one Redis range read) but write cost scales with follower count, so a celebrity post means tens of millions of inserts. `,t.jsx(n.strong,{children:`Fan-out on read`}),` makes writes trivial but each read must query and merge hundreds of author timelines, which is hard to keep under 300 ms. Since reads dominate (about 50 to 1), I default to `,t.jsx(n.strong,{children:`push`}),` and switch to `,t.jsx(n.strong,{children:`pull for authors above a follower threshold`}),` (for example 10K to 100K, tuned on cost). At read time the feed service merges the precomputed feed with the recent posts of the few celebrities the user follows. I also skip fan-out to inactive users and rebuild their feed on return.`]})}),`
`,t.jsx(s,{q:`How do you handle a celebrity with 100 million followers posting?`,children:t.jsxs(n.p,{children:[`Do not fan out. Store the post only in the posts-by-author table and its cache. Every reader who follows that celebrity pulls the author's latest posts at read time and merges them. Because millions of readers request the same rows, the celebrity timeline is a `,t.jsx(n.strong,{children:`hot key`}),`: cache it in Redis or Memcached with multiple replicas and keep a small in-process cache (a few seconds) on feed servers. Notifications to followers, if any, go through a separate rate-controlled pipeline.`]})}),`
`,t.jsx(s,{q:`Why store post IDs in the feed cache instead of full post objects?`,children:t.jsx(n.p,{children:`Storing IDs keeps one copy of each post. Edits, deletes, like counts and privacy changes are visible immediately because hydration reads the current object. Full objects in every follower's feed would multiply memory by the post size and turn every edit into a fan-out. IDs (about 8 bytes, plus a score) are what make keeping hundreds of millions of feeds in memory affordable.`})}),`
`,t.jsx(s,{q:`How do you paginate a feed when new posts keep arriving?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`cursor pagination`}),`, not offsets. The cursor encodes the score and post ID of the last item returned; the next page asks for items strictly below it, so new posts at the top never shift later pages. The post ID breaks ties between equal scores. For ranked feeds, store a ranked snapshot of IDs for the scroll session in Redis with a TTL and make the cursor an index into it, so reranking does not reorder items the user is scrolling through. New posts are offered through a "New posts" pill that reloads the top.`]})}),`
`,t.jsx(s,{q:`A user deletes a post that was already fanned out to 5,000 feeds. What happens?`,children:t.jsxs(n.p,{children:[`The post row is marked deleted (tombstoned) in the post store and its cache entry is invalidated. Feeds still hold the ID, but `,t.jsx(n.strong,{children:`hydration filters it out`}),` because the object is missing or marked deleted, so it never renders. Optionally a `,t.jsx(n.code,{children:`post.deleted`}),` event drives a lazy `,t.jsx(n.code,{children:`ZREM`}),` from followers' feeds to reclaim space. The same filter handles blocks and privacy changes, which is another reason to hydrate at read time.`]})}),`
`,t.jsx(s,{q:`How would you make a new post appear in followers' feeds within a few seconds at peak?`,children:t.jsxs(n.p,{children:[`Publish `,t.jsx(n.code,{children:`post.created`}),` to Kafka immediately after the durable write, run fan-out workers as a large consumer group with autoscaling on `,t.jsx(n.strong,{children:`consumer lag`}),`, split each author's follower list into batches processed in parallel, pipeline Redis writes per shard, and `,t.jsx(n.strong,{children:`prioritise online followers`}),` (known from the connection or presence service). For users who are online right now, a separate real-time channel can push a "new posts" hint. Monitor end-to-end fan-out latency as an SLO.`]})}),`
`,t.jsx(s,{q:`What happens when the ranking service is down?`,children:t.jsxs(n.p,{children:[`The feed must still load. The feed service calls the ranker with a tight timeout (about 100 ms) behind a circuit breaker; on failure it returns candidates in `,t.jsx(n.strong,{children:`reverse chronological order`}),`, which is always available from the sorted set scores. You can also cache the last ranked snapshot per user for a short time and serve that. Log the fallback rate so degraded ranking is visible.`]})}),`
`,t.jsx(s,{q:`How do you build the feed for a user who has not opened the app in six months?`,children:t.jsxs(n.p,{children:[`Inactive users are excluded from fan-out, so they have no feed key. On their first request the feed service does a `,t.jsx(n.strong,{children:`pull`}),`: fetch the list of followees, read the latest posts of each (bounded, in parallel), merge, rank and write the result into `,t.jsx(n.code,{children:`feed:<userId>`}),`. It also marks the user active so fan-out workers start pushing to them again. The first load is slower, which is acceptable for a rare case and saves a large amount of memory and write traffic.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`News feed = `,t.jsx(n.strong,{children:`precomputed lists of post IDs plus read-time hydration and ranking`}),`. In interviews, do the fan-out math (about 230K inserts per second, millions for one celebrity), choose the `,t.jsx(n.strong,{children:`hybrid`}),` push and pull model, keep feeds as trimmed Redis sorted sets of IDs, publish post events to Kafka, rank with a chronological fallback, paginate with opaque cursors and serve media from a CDN.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};