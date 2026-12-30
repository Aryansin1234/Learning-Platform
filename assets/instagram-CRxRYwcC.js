import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Instagram`,summary:`A full system design walkthrough for a photo and video sharing app: direct-to-storage uploads, transcoding, feeds, expiring stories, likes and comments at scale, the follow graph, explore and celebrity accounts.`,level:`Advanced`,tags:[`HLD`,`Instagram`,`media upload`,`presigned URL`,`transcoding`,`CDN`,`stories`,`counters`,`follow graph`,`fan-out`,`recommendations`],order:14};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Instagram is a `,t.jsx(n.strong,{children:`media pipeline wrapped around a social graph`}),`. Clients upload photos and videos `,t.jsx(n.strong,{children:`directly to object storage`}),` with presigned URLs, an async pipeline `,t.jsx(n.strong,{children:`transcodes`}),` them into several resolutions served from a `,t.jsx(n.strong,{children:`CDN`}),`, metadata lives in a `,t.jsx(n.strong,{children:`sharded database keyed by user`}),`, feeds use `,t.jsx(n.strong,{children:`hybrid fan-out`}),` (push for normal users, pull for celebrities), stories are the same pipeline with a `,t.jsx(n.strong,{children:`24-hour TTL`}),`, and likes and comments use `,t.jsx(n.strong,{children:`sharded, batched counters`}),` so a viral post never melts one row.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Instagram`}),` lets users upload photos, videos (including short-form Reels) and 24-hour `,t.jsx(n.strong,{children:`stories`}),`, follow other accounts, and browse a `,t.jsx(n.strong,{children:`home feed`}),` of posts from people they follow plus an `,t.jsx(n.strong,{children:`explore`}),` surface of recommended content. Users like, comment and share. The interesting engineering is in three places: moving huge volumes of media cheaply and quickly, building personalised feeds for hundreds of millions of daily users, and keeping engagement counters correct for accounts with hundreds of millions of followers.`]}),`
`,t.jsxs(n.p,{children:[`This page focuses on what is specific to Instagram. The general feed problem is covered in depth in `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`Design a News Feed`}),`, and video playback (adaptive bitrate, HLS and DASH) in `,t.jsx(n.a,{href:`#/hld-case-studies/video-streaming`,children:`Design Video Streaming`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Upload a `,t.jsx(n.strong,{children:`post`}),`: one or more photos or videos (carousel) with caption, tags and location.`]}),`
`,t.jsxs(n.li,{children:[`Upload a `,t.jsx(n.strong,{children:`story`}),` that disappears after 24 hours; see who viewed it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Follow`}),` and unfollow accounts; private accounts require approval.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Home feed`}),`: ranked posts from followed accounts, paginated with infinite scroll.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Like`}),` and `,t.jsx(n.strong,{children:`comment`}),` on posts; show counts and the latest comments.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Explore`}),`: recommended posts from accounts the user does not follow.`]}),`
`,t.jsxs(n.li,{children:[`View a `,t.jsx(n.strong,{children:`profile`}),` grid of a user's posts.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),` for reads (feed, profile, media); short write outages are more tolerable than a blank feed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low latency`}),`: feed first page under about 300 ms at p99 on the server; images start rendering almost immediately thanks to the CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: an uploaded photo must never be lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eventual consistency`}),` is fine for feeds and counters (a like count can lag seconds); a user must see their own post right away (`,t.jsx(n.strong,{children:`read-your-writes`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Scale to `,t.jsx(n.strong,{children:`hundreds of millions of daily active users`}),` and accounts with `,t.jsx(n.strong,{children:`hundreds of millions of followers`}),`.`]}),`
`,t.jsx(n.li,{children:`Upload should be resumable on flaky mobile networks.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Direct messages (see `,t.jsx(n.a,{href:`#/hld-case-studies/chat-whatsapp`,children:`Design WhatsApp`}),`), live video, ads auction, shopping checkout.`]}),`
`,t.jsx(n.li,{children:`Detailed ranking model training; we cover the serving architecture only.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 500M DAU, 100M new posts per day (photos and videos), average stored size about 2 MB per photo after creating renditions and 30 MB per short video across renditions, 20% of posts are video, each user opens the feed 10 times a day, 200 likes per post on average.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post writes`}),t.jsx(n.td,{children:`100M / 86,400`}),t.jsx(n.td,{children:`about 1,200 per second (peak about 4K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed reads`}),t.jsx(n.td,{children:`500M x 10 / 86,400`}),t.jsx(n.td,{children:`about 58K per second (peak about 150K)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media per day`}),t.jsx(n.td,{children:`80M x 2 MB + 20M x 30 MB`}),t.jsx(n.td,{children:`about 160 TB + 600 TB, about 760 TB per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media per year`}),t.jsx(n.td,{children:`760 TB x 365`}),t.jsx(n.td,{children:`about 280 PB (before erasure coding overhead)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Likes`}),t.jsx(n.td,{children:`100M x 200 / 86,400`}),t.jsx(n.td,{children:`about 230K writes per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN egress`}),t.jsx(n.td,{children:`500M users x 200 images x 200 KB`}),t.jsx(n.td,{children:`about 20 PB per day served from the edge`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata`}),t.jsx(n.td,{children:`100M posts x 1 KB`}),t.jsx(n.td,{children:`about 100 GB per day, about 36 TB per year`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~58K/s`,label:`average feed reads, far more than writes`},{value:`~1.2K/s`,label:`new posts per second`},{value:`~750 TB/day`,label:`new media to store, dominated by video`},{value:`~230K/s`,label:`like writes, the hottest write path`},{value:`95%+`,label:`image bytes that should come from the CDN, not origin`}]}),`
`,t.jsxs(n.p,{children:[`The numbers tell you where to spend design effort: `,t.jsx(n.strong,{children:`media bytes`}),` dominate storage and bandwidth, `,t.jsx(n.strong,{children:`feed reads`}),` dominate requests, and `,t.jsx(n.strong,{children:`likes`}),` dominate small writes.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/uploads                       # step 1: ask for upload slots
{ "items": [ { "type": "image", "bytes": 3480211, "sha256": "9f2c..." } ] }
200 { "uploadId": "up_81f", "items": [ { "mediaId": "m_77a", "putUrl": "https://upload.example-cdn.com/...&X-Amz-Signature=..." } ] }

PUT  <putUrl>                          # step 2: client uploads bytes straight to object storage

POST /v1/posts                         # step 3: publish once uploads are done
{ "mediaIds": ["m_77a"], "caption": "Lisbon at dusk", "locationId": "loc_19" }
202 { "postId": "p_9Qx", "status": "processing" }

POST /v1/stories       { "mediaId": "m_88b" }
GET  /v1/feed?cursor=eyJ0Ijo...&limit=20
GET  /v1/users/{userId}/posts?cursor=...
POST /v1/posts/{postId}/likes          # idempotent per (user, post)
DELETE /v1/posts/{postId}/likes
POST /v1/posts/{postId}/comments  { "text": "Stunning", "clientId": "c_123" }
POST /v1/users/{userId}/follow
GET  /v1/explore?cursor=...
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cursor pagination`}),` everywhere: offsets break when new posts arrive at the top.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Likes are idempotent`}),`: liking twice is a no-op because the like is keyed by `,t.jsx(n.code,{children:`(user_id, post_id)`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comments carry a client ID`}),` so a retry on a bad network does not post the comment twice. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  USER ||--o{ POST : "creates"
  USER ||--o{ STORY : "creates"
  POST ||--|{ MEDIA : "contains"
  POST ||--o{ LIKE : "receives"
  POST ||--o{ COMMENT : "receives"
  USER ||--o{ FOLLOW : "follows"
  USER {
    bigint user_id
    string username
    bool is_private
    bigint follower_count
  }
  POST {
    bigint post_id
    bigint author_id
    string caption
    timestamp created_at
    string status
  }
  MEDIA {
    bigint media_id
    bigint post_id
    string type
    string storage_key
    string renditions
  }
  STORY {
    bigint story_id
    bigint author_id
    bigint media_id
    timestamp expires_at
  }
  FOLLOW {
    bigint follower_id
    bigint followee_id
    timestamp created_at
  }
  LIKE {
    bigint post_id
    bigint user_id
    timestamp created_at
  }
  COMMENT {
    bigint comment_id
    bigint post_id
    bigint user_id
    string text
  }
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Data`}),t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Partition key`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Users, posts, media metadata`}),t.jsx(n.td,{children:`Sharded SQL (for example PostgreSQL or MySQL with Vitess)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`author_id`})}),t.jsx(n.td,{children:`A profile page reads one shard; posts and their media stay together`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Follow edges`}),t.jsx(n.td,{children:`Graph or wide-column store, stored twice`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`follower_id`}),` and `,t.jsx(n.code,{children:`followee_id`})]}),t.jsx(n.td,{children:`"Who do I follow" and "who follows me" are both single-partition reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Likes`}),t.jsx(n.td,{children:`Wide-column store (Cassandra-style)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`post_id`})}),t.jsx(n.td,{children:`High write rate, simple key access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Comments`}),t.jsx(n.td,{children:`Wide-column store`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`post_id`}),`, sorted by time`]}),t.jsx(n.td,{children:`Range reads of newest comments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counters`}),t.jsx(n.td,{children:`Redis plus periodic flush to DB`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`post_id`})}),t.jsx(n.td,{children:`Hot, approximate-OK reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Precomputed feeds`}),t.jsx(n.td,{children:`Redis or a KV store`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`user_id`})}),t.jsx(n.td,{children:`List of post IDs per user`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media bytes`}),t.jsx(n.td,{children:`Object storage plus CDN`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`storage_key`})}),t.jsx(n.td,{children:`Cheap, durable, huge`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`IDs`}),` are time-sortable 64-bit numbers (timestamp, shard id, sequence). Instagram engineering famously described generating IDs inside PostgreSQL with the logical shard id embedded in the ID, so any service can find a post's shard from its ID alone. See `,t.jsx(n.a,{href:`#/hld-case-studies/unique-id-generator`,children:`Unique ID Generator`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-5-the-upload-pipeline`,children:`Step 5: The upload pipeline`}),`
`,t.jsxs(n.p,{children:[`The single most important rule: `,t.jsx(n.strong,{children:`media bytes never pass through the application servers`}),`. App servers handle small JSON; object storage and the CDN handle bytes.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The client asks the `,t.jsx(n.strong,{children:`upload service`}),` for slots. The service checks auth, quotas and file size, creates `,t.jsx(n.code,{children:`media`}),` rows in state `,t.jsx(n.code,{children:`PENDING`}),`, and returns `,t.jsx(n.strong,{children:`presigned PUT URLs`}),` (short-lived, scoped to one object key).`]}),`
`,t.jsxs(n.li,{children:[`The client uploads directly to `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`}),`. Large videos use `,t.jsx(n.strong,{children:`multipart or chunked resumable upload`}),` so a dropped connection only re-sends the last chunk.`]}),`
`,t.jsxs(n.li,{children:[`Object storage emits an `,t.jsx(n.strong,{children:`object-created event`}),` to a queue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Media workers`}),` validate the file (real image or video, not a disguised executable), strip or normalise EXIF metadata (GPS location in particular), and run safety classifiers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Transcoders`}),` produce renditions: for images, several widths (for example 150, 320, 640, 1080 px) in modern formats such as WebP or AVIF plus a JPEG fallback; for video, an adaptive bitrate ladder (for example 360p to 1080p) in HLS or DASH segments plus a poster frame.`]}),`
`,t.jsxs(n.li,{children:[`The worker marks the media `,t.jsx(n.code,{children:`READY`}),` and records rendition keys. When all media of a post are ready, the post becomes `,t.jsx(n.code,{children:`PUBLISHED`}),` and a `,t.jsx(n.strong,{children:`post-created event`}),` goes to Kafka, which triggers fan-out, search indexing and notifications.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def create_upload_slot(user_id: int, size: int, content_type: str) -> dict:
    if size > MAX_BYTES[content_type]:
        raise ValueError("too large")
    media_id = id_gen.next()
    key = f"raw/{user_id % 4096}/{media_id}"
    db.insert("media", media_id=media_id, owner=user_id, key=key, status="PENDING")
    url = s3.generate_presigned_url(
        "put_object",
        Params={"Bucket": RAW_BUCKET, "Key": key, "ContentType": content_type},
        ExpiresIn=900,  # 15 minutes
    )
    return {"mediaId": media_id, "putUrl": url}
`})}),`
`,t.jsx(n.h3,{id:`making-the-upload-feel-instant`,children:`Making the upload feel instant`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The client `,t.jsx(n.strong,{children:`resizes and compresses on device`}),` before upload, so a 12 MB camera photo becomes about 1 MB on the wire.`]}),`
`,t.jsxs(n.li,{children:[`The app can `,t.jsx(n.strong,{children:`start uploading while the user is still typing the caption`}),`, so pressing Share only sends the small publish call.`]}),`
`,t.jsx(n.li,{children:`The client shows its local copy immediately (optimistic UI), which gives the author read-your-writes even before transcoding finishes.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Pending: slot issued
  Pending --> Uploaded: object created
  Pending --> Abandoned: URL expired, no bytes
  Uploaded --> Processing: worker picked up
  Processing --> Ready: renditions written
  Processing --> Rejected: invalid or unsafe
  Processing --> Uploaded: worker crashed, retry
  Ready --> Published: post published
  Abandoned --> [*]
  Rejected --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`A daily `,t.jsx(n.strong,{children:`garbage collector`}),` deletes raw objects stuck in `,t.jsx(n.code,{children:`Pending`}),` or `,t.jsx(n.code,{children:`Abandoned`}),`, so failed uploads do not accumulate storage cost.`]}),`
`,t.jsx(n.h2,{id:`step-6-high-level-architecture`,children:`Step 6: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  C([Mobile and web clients]) --> CDN["CDN edge"]
  C --> GW["API gateway"]
  subgraph Write["Write path"]
    UP["Upload service"]
    PS["Post service"]
    OS[("Object storage")]
    Q[["Media queue"]]
    TW["Transcode workers"]
  end
  subgraph Social["Social graph and engagement"]
    GS["Graph service"]
    GDB[("Follow edges")]
    ES["Engagement service"]
    CNT[("Counters · Redis")]
    LDB[("Likes and comments")]
  end
  subgraph Read["Read path"]
    FS["Feed service"]
    FC[("Feed cache")]
    RK["Ranking service"]
    EX["Explore service"]
  end
  GW --> UP --> OS
  OS --> Q --> TW --> OS
  GW --> PS --> MDB[("Post DB · sharded")]
  PS --> K[["Kafka"]]
  K --> FO["Fan-out workers"] --> FC
  FO --> GS --> GDB
  GW --> ES --> CNT
  ES --> LDB
  GW --> FS --> FC
  FS --> RK
  GW --> EX
  CDN --> OS
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clients fetch media from the CDN`}),` using rendition URLs embedded in feed responses; the origin is object storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post service`}),` owns post metadata and emits events; everything downstream (fan-out, search, notifications, explore candidate generation) is a Kafka consumer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed service`}),` reads precomputed post IDs, merges in celebrity posts, calls ranking, then `,t.jsx(n.strong,{children:`hydrates`}),` IDs into full post objects from caches.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-key-flow-publishing-a-photo`,children:`Step 7: Key flow, publishing a photo`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as App
  participant U as Upload service
  participant S as Object storage
  participant W as Transcoder
  participant P as Post service
  participant K as Kafka
  participant F as Fan-out workers
  A->>U: POST /uploads (size, type)
  U-->>A: mediaId and presigned PUT URL
  A->>S: PUT bytes (chunked)
  S--)W: object-created event
  W->>S: write 150 to 1080 px renditions
  W->>P: media READY
  A->>P: POST /posts (mediaIds, caption)
  P->>P: wait until all media READY
  P--)K: post.created
  K--)F: consume
  F->>F: push postId to follower feeds
`})}),`
`,t.jsx(c,{title:`A photo from phone to followers' feeds`,height:400,nodes:[{id:`app`,label:`Mobile app`,sub:`resized on device`,x:9,y:50,kind:`client`},{id:`up`,label:`Upload service`,sub:`issues slots`,x:32,y:15,kind:`service`},{id:`s3`,label:`Object storage`,sub:`raw and renditions`,x:58,y:15,kind:`db`},{id:`tx`,label:`Transcoder`,sub:`resize, AVIF, WebP`,x:86,y:15,kind:`worker`},{id:`post`,label:`Post service`,sub:`metadata DB`,x:32,y:82,kind:`service`},{id:`kafka`,label:`Kafka`,sub:`post.created`,x:58,y:82,kind:`queue`},{id:`fan`,label:`Fan-out workers`,sub:`push to feeds`,x:86,y:82,kind:`worker`},{id:`cache`,label:`Feed cache`,sub:`post IDs per user`,x:86,y:50,kind:`cache`}],steps:[{from:`app`,to:`up`,label:`POST /uploads`,detail:`The app asks for an upload slot. The service checks auth and size, creates a PENDING media row and signs a URL valid for 15 minutes for one object key.`},{from:`up`,to:`app`,label:`presigned PUT URL`,tone:`ok`,detail:`Only a small JSON response passes through the app tier. The app starts uploading while the user writes the caption.`},{from:`app`,to:`s3`,label:`PUT 1.1 MB (chunked)`,detail:`Bytes go straight to object storage. If the connection drops, only the missing chunks are re-sent.`},{from:`s3`,to:`tx`,label:`object-created event`,detail:`Storage notifies a queue. A transcoder validates the image, strips GPS EXIF data and runs safety checks.`},{from:`tx`,to:`s3`,label:`write 4 widths x 2 formats`,tone:`ok`,detail:`Renditions are written under immutable keys so the CDN can cache them forever. The media row becomes READY.`},{from:`app`,to:`post`,label:`POST /posts`,detail:`The user taps Share. The post row is written to the author shard. The author sees the post at once from the local copy.`},{from:`post`,to:`kafka`,label:`post.created`,detail:`Once all media are ready the post is PUBLISHED and an event is produced. Search, notifications and explore also consume it.`},{from:`kafka`,to:`fan`,label:`consume event`,detail:`Fan-out workers look up the author follower count. A normal account with 300 followers gets push fan-out.`},{from:`fan`,to:`cache`,label:`LPUSH feed:uid postId`,tone:`ok`,detail:`The post ID is prepended to each active follower feed list, trimmed to a few hundred entries. Followers see it on next refresh.`}]}),`
`,t.jsx(n.h2,{id:`step-8-home-feed-briefly`,children:`Step 8: Home feed, briefly`}),`
`,t.jsxs(n.p,{children:[`The feed is a list of post IDs per user, built with `,t.jsx(n.strong,{children:`hybrid fan-out`}),` (full detail in `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`Design a News Feed`}),`):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Push (fan-out on write)`}),` for ordinary authors: on publish, append the post ID to each follower's feed list in a cache. Reads are then a single list fetch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pull (fan-out on read)`}),` for `,t.jsx(n.strong,{children:`celebrities`}),` above a follower threshold (say 100K followers): their posts are not pushed; at read time the feed service fetches recent posts from the handful of celebrities the user follows and merges them in.`]}),`
`,t.jsxs(n.li,{children:[`Skip push for `,t.jsx(n.strong,{children:`inactive followers`}),` (no login in 30 days); rebuild their feed on demand when they return.`]}),`
`,t.jsxs(n.li,{children:[`The merged candidate set (a few hundred posts) is `,t.jsx(n.strong,{children:`ranked`}),` by a model predicting engagement (likes, comments, shares, time spent), then `,t.jsx(n.strong,{children:`hydrated`}),`: post metadata, rendition URLs, counters and "liked by you" flags are fetched in batch from caches.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-stories-with-expiry`,children:`Step 9: Stories with expiry`}),`
`,t.jsx(n.p,{children:`Stories reuse the upload and transcode pipeline but differ in reads and lifetime:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage`}),`: a `,t.jsx(n.code,{children:`stories`}),` table partitioned by `,t.jsx(n.code,{children:`author_id`}),` with `,t.jsx(n.code,{children:`expires_at = created_at + 24h`}),`. Use the database's `,t.jsx(n.strong,{children:`native TTL`}),` (Cassandra and DynamoDB both support it) so rows disappear without a cleanup job. Media objects get an object-storage `,t.jsx(n.strong,{children:`lifecycle rule`}),` or are kept longer for the author's private archive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Story tray`}),`: at the top of the app you see followed accounts with active stories, ordered by closeness. Instead of fanning out each story, maintain a small per-user "has active story until" value, and at read time check the accounts the user follows (pull), cached for a short time. Many systems push a lightweight "new story" marker to close friends' trays for freshness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Seen state`}),`: a per-viewer set of story IDs they have seen (a bitmap or set with a 24 h TTL in Redis) so the tray shows unseen rings first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Viewer list`}),`: the author sees who viewed. Append `,t.jsx(n.code,{children:`(story_id, viewer_id, time)`}),` to a wide-column table partitioned by `,t.jsx(n.code,{children:`story_id`}),`; this is a write-heavy, author-only read.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry correctness`}),`: reads must also `,t.jsxs(n.strong,{children:[`filter by `,t.jsx(n.code,{children:`expires_at`})]}),` because TTL deletion is lazy, and CDN cache headers for story media should not outlive the story.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-likes-and-comments-at-scale`,children:`Step 10: Likes and comments at scale`}),`
`,t.jsxs(n.p,{children:[`A single celebrity post can receive millions of likes in an hour. A naive `,t.jsx(n.code,{children:`UPDATE posts SET like_count = like_count + 1`}),` would serialise on one row and lock up the shard. See `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot Keys`}),`.`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Separate the fact from the count:`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`like record`}),` `,t.jsx(n.code,{children:`(post_id, user_id)`}),` is written to a wide-column store with a primary key that makes it idempotent. It answers "did I like this" and "who liked this".`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`count`}),` is derived and approximate-OK.`]}),`
`]}),`
`,t.jsx(n.p,{children:t.jsx(n.strong,{children:`Counter techniques:`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`When`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Redis `,t.jsx(n.code,{children:`INCR`})]}),t.jsx(n.td,{children:`One key per post`}),t.jsx(n.td,{children:`Fine for most posts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sharded counters`}),t.jsxs(n.td,{children:[`N keys per hot post (`,t.jsx(n.code,{children:`likes:p9:0`}),` to `,t.jsx(n.code,{children:`likes:p9:15`}),`), random shard on write, sum on read`]}),t.jsx(n.td,{children:`Viral posts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write batching`}),t.jsxs(n.td,{children:[`Workers consume like events from Kafka, aggregate per post for a second, apply one `,t.jsx(n.code,{children:`INCRBY`})]}),t.jsx(n.td,{children:`Very high rate; smooths spikes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Periodic flush`}),t.jsx(n.td,{children:`Redis counts flushed to the durable post row every few seconds`}),t.jsx(n.td,{children:`Durability and recovery`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Display rounding`}),t.jsx(n.td,{children:`Show "1.2M likes"`}),t.jsx(n.td,{children:`Exact count rarely matters to users`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`// Batch like events: one INCRBY per post per flush instead of one per like.
func (a *Aggregator) Run(events <-chan LikeEvent) {
    pending := map[int64]int64{}
    tick := time.NewTicker(time.Second)
    for {
        select {
        case e := <-events:
            if e.Unlike {
                pending[e.PostID]--
            } else {
                pending[e.PostID]++
            }
        case <-tick.C:
            for postID, delta := range pending {
                shard := rand.Intn(a.shardsFor(postID))
                a.redis.IncrBy(fmt.Sprintf("likes:%d:%d", postID, shard), delta)
            }
            pending = map[int64]int64{}
        }
    }
}
`})}),`
`,t.jsx(n.p,{children:`The like event is only counted after the idempotent insert succeeds (insert returns "already existed" for a double tap), so retries do not inflate counts.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Comments`}),`: stored by `,t.jsx(n.code,{children:`post_id`}),` sorted by time, with the first page of top comments cached. Comment ranking (for example by likes and author relationship) runs asynchronously. For live surges on huge posts, comments can be sampled for display while all are stored; see `,t.jsx(n.a,{href:`#/hld-case-studies/live-comments`,children:`Live Comments`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-11-the-follow-graph`,children:`Step 11: The follow graph`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Store each edge `,t.jsx(n.strong,{children:`twice`}),`: `,t.jsx(n.code,{children:`following[follower_id]`}),` and `,t.jsx(n.code,{children:`followers[followee_id]`}),`, both sorted by time. Writes go to both through an outbox or a transactional event so they converge.`]}),`
`,t.jsxs(n.li,{children:[`Celebrity follower lists are enormous (hundreds of millions of rows), so they must be `,t.jsx(n.strong,{children:`paginated`}),`, never loaded whole; this is another reason celebrities use pull fan-out.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`follower counts`}),` as counters, the same way as likes.`]}),`
`,t.jsxs(n.li,{children:[`Private accounts add a `,t.jsx(n.strong,{children:`follow request`}),` state: pending, accepted, rejected.`]}),`
`,t.jsxs(n.li,{children:[`The graph also feeds recommendations ("people you may know" from friends of friends). See `,t.jsx(n.a,{href:`#/data-storage/graph-databases`,children:`Graph Databases`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-explore-and-recommendations-high-level`,children:`Step 12: Explore and recommendations (high level)`}),`
`,t.jsxs(n.p,{children:[`Explore is a classic `,t.jsx(n.strong,{children:`two-stage recommender`}),`:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Candidate generation`}),`: pull a few thousand posts from many sources: accounts similar to ones you engage with, embedding nearest neighbours (user and post embeddings in a `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`vector index`}),`), trending posts in your region, topics you interact with.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filtering`}),`: remove posts you have seen, blocked accounts, policy-violating or low-quality content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ranking`}),`: a lightweight model narrows thousands to hundreds; a heavier model scores the rest on predicted actions (like, save, share, time spent).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Diversity and business rules`}),`: avoid ten posts from the same author or topic in a row.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Feature data (counts, embeddings, user history) comes from a `,t.jsx(n.strong,{children:`feature store`}),` updated by streaming pipelines. Meta has publicly described this multi-stage approach for Instagram Explore.`]}),`
`,t.jsx(n.h2,{id:`step-13-cdn-and-media-delivery`,children:`Step 13: CDN and media delivery`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Rendition keys are `,t.jsx(n.strong,{children:`content-addressed or versioned and immutable`}),`, so CDN responses use long `,t.jsx(n.code,{children:`Cache-Control`}),` max-age; edits create new keys instead of purging.`]}),`
`,t.jsxs(n.li,{children:[`The client requests the `,t.jsx(n.strong,{children:`rendition that matches its screen width and network`}),` (for example a 320 px thumbnail on the profile grid, 1080 px full screen).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Prefetching`}),`: the app downloads the next few feed images while the user scrolls.`]}),`
`,t.jsxs(n.li,{children:[`Tiny `,t.jsx(n.strong,{children:`blurred placeholders`}),` (a few hundred bytes, embedded in the feed JSON) render instantly while the real image loads.`]}),`
`,t.jsxs(n.li,{children:[`Signed or tokenised URLs protect private-account media. See `,t.jsx(n.a,{href:`#/traffic-edge/cdn`,children:`CDN`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-celebrity-accounts`,children:`Step 14: Celebrity accounts`}),`
`,t.jsx(n.p,{children:`Celebrities break every naive assumption:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fan-out`}),`: pull instead of push (Step 8).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Counters`}),`: sharded counters plus write batching (Step 10).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read hotspots`}),`: the post object is read millions of times; cache it in multiple replicas and in-process on feed servers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comment floods`}),`: rate limits per user, ranking and sampling rather than showing everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notifications`}),`: a celebrity post cannot notify 400M followers instantly; notifications go through a throttled queue. See `,t.jsx(n.a,{href:`#/hld-case-studies/notification-system`,children:`Notification System`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-sharding-and-caching-summary`,children:`Scaling, sharding and caching summary`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Metadata shards by `,t.jsx(n.code,{children:`author_id`})]}),`, using many logical shards mapped to fewer physical hosts so shards can be moved without re-hashing. See `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database Sharding`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caches`}),`: feed lists, post objects, user objects, counters. Use a lease or request coalescing on misses so a viral post does not stampede the DB. See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: reads served from the nearest region; writes for a user go to their home region and replicate asynchronously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Storage tiering`}),`: old, rarely viewed renditions move to cheaper storage classes; originals are kept with erasure coding.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transcoder backlog`}),t.jsx(n.td,{children:`Posts stuck in processing`}),t.jsx(n.td,{children:`Autoscale workers on queue depth; prioritise small images over long video`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload interrupted`}),t.jsx(n.td,{children:`User frustration, wasted bytes`}),t.jsx(n.td,{children:`Chunked resumable uploads, presigned URL refresh`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Feed cache node lost`}),t.jsx(n.td,{children:`Users get empty or stale feeds`}),t.jsx(n.td,{children:`Rebuild from pull path on miss; replicas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counter cache lost`}),t.jsx(n.td,{children:`Counts reset or wrong`}),t.jsx(n.td,{children:`Periodic flush to DB, recompute from like records`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kafka lag`}),t.jsx(n.td,{children:`Followers see new posts late`}),t.jsx(n.td,{children:`Lag alerts, more partitions, author still sees own post`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Celebrity post spike`}),t.jsx(n.td,{children:`Hot keys, overloaded shard`}),t.jsx(n.td,{children:`Pull fan-out, replicated hot cache, sharded counters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CDN region outage`}),t.jsx(n.td,{children:`Slow images`}),t.jsx(n.td,{children:`Multi-CDN, failover to origin shield`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload path`}),t.jsx(n.td,{children:`Presigned direct-to-storage`}),t.jsx(n.td,{children:`Through app servers wastes bandwidth and CPU`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan-out`}),t.jsx(n.td,{children:`Hybrid push and pull`}),t.jsx(n.td,{children:`Pure push explodes for celebrities, pure pull is slow for everyone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Counters`}),t.jsx(n.td,{children:`Approximate, batched, sharded`}),t.jsx(n.td,{children:`Exact transactional counts do not scale on hot posts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Story expiry`}),t.jsx(n.td,{children:`DB TTL plus read-time filter`}),t.jsx(n.td,{children:`Cron delete jobs are slower and error-prone`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata DB`}),t.jsx(n.td,{children:`Sharded SQL by author`}),t.jsx(n.td,{children:`A single global SQL cannot hold the write volume`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Media URLs`}),t.jsx(n.td,{children:`Immutable keys, long TTL`}),t.jsx(n.td,{children:`Mutable keys need CDN purges at scale`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Bytes bypass the app tier, so the API layer stays small and cheap`,`Async transcoding isolates slow video work from user-facing latency`,`Hybrid fan-out keeps reads fast without exploding writes for celebrities`,`Counters and like records are separated, so viral posts do not lock rows`,`Event-driven design makes it easy to add consumers such as search or safety`],cons:[`Many moving parts: queues, workers, caches, ranking, CDN`,`Eventual consistency: followers and counts lag the author by seconds`,`Storage cost grows without bound; needs lifecycle and tiering policies`,`Ranking quality depends on a large ML and feature-store platform`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),` engineering has written publicly about running on sharded `,t.jsx(n.strong,{children:`PostgreSQL`}),` with IDs that embed the shard, about using `,t.jsx(n.strong,{children:`Cassandra`}),` for some high-volume data, and about Explore as a multi-stage recommendation system.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pinterest`}),`, `,t.jsx(n.strong,{children:`Snapchat`}),` and `,t.jsx(n.strong,{children:`TikTok`}),` all use direct-to-object-storage uploads plus async transcoding; Snapchat stories popularised the 24-hour ephemeral format later adopted by Instagram.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter / X`}),` documented the hybrid fan-out approach for timelines with special handling for high-follower accounts.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AVIF and modern codecs`}),` (and AV1 for video) cut image and video bytes noticeably compared with JPEG and H.264, at the cost of more encode CPU.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short-form video dominates`}),` engagement, shifting cost from storage of photos to video transcoding and egress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recommendation-first feeds`}),`: more of the home feed comes from accounts the user does not follow, so the feed looks more like Explore and less like a pure follow graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`On-device processing`}),`: compression, filters and some safety checks run on the phone before upload.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content provenance`}),`: labels for AI-generated media and standards such as C2PA metadata are being added to upload pipelines.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`photo lab with a newspaper delivery route`}),`. You drop film directly in the lab's slot (presigned upload) instead of handing it to the clerk. The lab prints it in several sizes (transcoding) and stocks copies in shops near every reader (CDN). The delivery team slips a note about your new photo into each subscriber's mailbox (push fan-out), except for famous photographers, whose fans just check the shop window when they walk by (pull). Story photos are printed on paper that fades after a day.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why should uploads go directly to object storage instead of through your API servers?`,children:t.jsxs(n.p,{children:[`API servers are sized for small JSON requests. Streaming hundreds of terabytes a day of media through them wastes CPU, memory and network, ties up connections for the duration of slow mobile uploads and makes the app tier the bottleneck. A `,t.jsx(n.strong,{children:`presigned URL`}),` lets the client upload straight to object storage, which is built for massive parallel writes, while the API only issues a short-lived, scoped permission. Storage then emits an event to trigger processing. Add chunked resumable uploads for large videos, size and content-type limits in the signature, and server-side validation after upload because the client cannot be trusted.`]})}),`
`,t.jsx(s,{q:`How does the transcoding pipeline work and how do you keep it reliable?`,children:t.jsxs(n.p,{children:[`An object-created event goes to a queue. Workers pull jobs, validate the file, strip sensitive metadata, run safety checks and write renditions (several image widths and formats, or an adaptive bitrate ladder for video) under immutable keys. The media row moves through states PENDING, UPLOADED, PROCESSING, READY. Jobs are `,t.jsx(n.strong,{children:`idempotent`}),` (output keys derive from the media ID), so a crashed worker's job can be retried safely after a visibility timeout. Use separate queues or priorities so a long 4K video does not block thousands of small photos, autoscale on queue depth, and send poison files to a dead-letter queue.`]})}),`
`,t.jsx(s,{q:`How do you build the home feed for a user who follows several celebrities?`,children:t.jsx(n.p,{children:`Hybrid fan-out. Posts from normal accounts were already pushed into the user's precomputed feed list at write time. Celebrity posts were not pushed, so at read time the feed service fetches the recent posts of the few celebrities the user follows (cheap, because each celebrity's recent posts are hot in cache), merges them with the precomputed list, ranks the merged candidates and hydrates the top results. This keeps writes bounded for accounts with 100M+ followers and reads fast for everyone.`})}),`
`,t.jsx(s,{q:`How would you implement stories that disappear after 24 hours?`,children:t.jsxs(n.p,{children:[`Store each story with `,t.jsx(n.code,{children:`expires_at`}),`. Use native TTL in the store so expired rows are deleted automatically, and `,t.jsx(n.strong,{children:`filter on expires_at at read time`}),` because TTL deletion is lazy. Set CDN cache lifetimes no longer than the remaining story life. The tray is computed mostly by pull: for the accounts a user follows, check who has an active story (a small cached value per author), ordered by closeness, with unseen first using a per-viewer seen set that also has a 24 hour TTL. Viewer lists are a separate table partitioned by story ID. Optionally keep media in a private archive for the author after public expiry.`]})}),`
`,t.jsx(s,{q:`A post goes viral and gets 50K likes per second. What breaks and how do you fix it?`,children:t.jsxs(n.p,{children:[`A single counter row or key becomes a `,t.jsx(n.strong,{children:`hotspot`}),`, and the shard hosting the post gets overloaded. Fixes: store the like record idempotently by `,t.jsx(n.code,{children:`(post_id, user_id)`}),` in a write-scalable store partitioned by post; publish like events to Kafka; aggregate in workers for about a second and apply one increment per post; split the counter into N sharded keys and sum on read; cache the summed value briefly; periodically flush to the durable row. Display rounded counts. Recompute from like records nightly to correct drift.`]})}),`
`,t.jsx(s,{q:`How do you shard the metadata database?`,children:t.jsxs(n.p,{children:[`Shard posts and media by `,t.jsx(n.strong,{children:`author ID`}),`, so a profile page and a user's own posts live on one shard. Use many `,t.jsx(n.strong,{children:`logical shards`}),` (thousands) mapped to fewer physical databases so shards can move as hosts fill. Embed the logical shard in the post ID so any service can route a post lookup without a directory. Likes and comments are partitioned by post ID in a separate store because their access pattern is per post. Follow edges are stored twice, by follower and by followee.`]})}),`
`,t.jsx(s,{q:`How do you make images load fast worldwide?`,children:t.jsxs(n.p,{children:[`Serve every rendition from a `,t.jsx(n.strong,{children:`CDN`}),` with immutable, versioned URLs and long cache lifetimes. Let the client request the right size for its screen and network. Use modern formats (WebP, AVIF) with fallbacks. Embed a tiny blurred placeholder in the feed response. Prefetch upcoming images while scrolling. Use an origin shield layer so CDN misses do not all hit object storage, and multiple CDNs for resilience.`]})}),`
`,t.jsx(s,{q:`How would you design Explore at a high level?`,children:t.jsx(n.p,{children:`A multi-stage recommender. Candidate generation pulls thousands of posts from sources such as embedding nearest neighbours, accounts similar to ones you engage with, and regional trends. Filters remove seen, blocked and unsafe content. A light ranker cuts to hundreds, a heavy ranker predicts engagement actions, and a final pass enforces diversity. Features come from a feature store fed by streaming pipelines, and results are cached per user for a short time so scrolling is smooth.`})}),`
`,t.jsx(s,{q:`How do you guarantee the author sees their own post immediately when fan-out is asynchronous?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Read-your-writes`}),` for the author only. The client inserts the post into its local feed optimistically from the local media copy. On the server, the feed service merges the author's own most recent posts (read from the author's shard, which they just wrote to) into their feed response regardless of fan-out state. Followers can tolerate a few seconds of delay. Route the author's reads to their home region to avoid replication lag.`]})}),`
`,t.jsx(s,{q:`What happens when someone unfollows or deletes a post?`,children:t.jsxs(n.p,{children:[`Deletes are `,t.jsx(n.strong,{children:`soft deletes`}),` on the post row plus a post.deleted event. Fan-out lists are not scrubbed eagerly (that would be another huge fan-out); instead hydration drops IDs whose post is deleted or whose author is now blocked or unfollowed, and the CDN objects are removed or made inaccessible. For unfollow, remove both edge copies and let feed filtering at read time drop the old author's posts; a background job may trim them later. Legal deletion requirements (for example GDPR) are handled by an async pipeline that removes media and backups within the required window.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Instagram = `,t.jsx(n.strong,{children:`direct-to-storage uploads, async transcoding to many renditions, CDN-served immutable media, metadata sharded by author, hybrid fan-out feeds, TTL-based stories and batched sharded counters`}),`. In interviews, lead with the estimates showing media bytes and like writes dominate, keep bytes off the app tier, and explain specifically what you do differently for celebrity accounts.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};