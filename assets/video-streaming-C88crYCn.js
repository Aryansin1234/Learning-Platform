import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design YouTube / Netflix`,summary:`A full system design walkthrough for a video platform: resumable uploads, a parallel transcoding pipeline, HLS and DASH packaging, CDN distribution with ISP-embedded caches, adaptive bitrate playback, view counting and recommendations.`,level:`Advanced`,tags:[`HLD`,`video streaming`,`YouTube`,`Netflix`,`transcoding`,`HLS`,`DASH`,`adaptive bitrate`,`CDN`,`Open Connect`,`S3`,`Kafka`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A video platform has two very different halves. The `,t.jsx(n.strong,{children:`upload side`}),` accepts huge files with `,t.jsx(n.strong,{children:`resumable multipart uploads`}),` to object storage, then runs a `,t.jsx(n.strong,{children:`transcoding DAG`}),` that splits the video into chunks, encodes them `,t.jsx(n.strong,{children:`in parallel`}),` into a ladder of resolutions, bitrates and codecs, and packages them as `,t.jsx(n.strong,{children:`HLS and DASH`}),` segments. The `,t.jsx(n.strong,{children:`playback side`}),` is almost entirely a `,t.jsx(n.strong,{children:`CDN problem`}),`: segments are served from caches close to viewers (Netflix even places `,t.jsx(n.strong,{children:`Open Connect`}),` appliances inside ISPs), and the player uses `,t.jsx(n.strong,{children:`adaptive bitrate`}),` logic to switch quality segment by segment. Metadata, view counts and recommendations sit beside these paths.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`video streaming platform`}),` lets creators or studios upload video and lets viewers watch it on any device with fast start-up and no buffering. YouTube is user-generated, upload-heavy and long-tail; Netflix is a curated catalogue with fewer titles but enormous, predictable viewing. The same building blocks serve both.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upload`}),` videos of up to several hours and many gigabytes, resumable on bad connections.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Process`}),` uploads into streamable formats for phones, browsers and TVs, with thumbnails and captions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch`}),` videos with seeking, quality selection and fast start.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Video page`}),`: title, description, channel, view count, likes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recommendations`}),` and a home page of suggested videos.`]}),`
`,t.jsx(n.li,{children:`Out of scope: comments, live streaming, monetisation, search ranking details.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast start`}),`: playback begins within about 2 seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smooth playback`}),`: rebuffering on a tiny fraction of play time, quality adapted to the network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Massive egress`}),`: tens to hundreds of terabits per second at peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),` of originals and processed outputs; no lost uploads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),` of playback over freshness of metadata; a view count that lags a few minutes is fine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cost efficiency`}),`: storage, encoding compute and bandwidth dominate the bill.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 500 hours of video uploaded per minute (the figure YouTube has publicly used), 1B hours watched per day, about 3 Mbps average streaming bitrate, about 20 GB stored per hour of video across the original and all renditions.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload volume`}),t.jsx(n.td,{children:`500 h x 1,440 min`}),t.jsx(n.td,{children:`about 720K hours of new video per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`New storage`}),t.jsx(n.td,{children:`720K h x 20 GB`}),t.jsx(n.td,{children:`about 14 PB per day (before replication)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average concurrent viewers`}),t.jsx(n.td,{children:`1B h / 24 h`}),t.jsx(n.td,{children:`about 42M streams at once`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average egress`}),t.jsx(n.td,{children:`42M x 3 Mbps`}),t.jsx(n.td,{children:`about 125 Tbps (peak 2 to 3x)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transcoding compute`}),t.jsx(n.td,{children:`720K h x about 50 CPU-hours per video hour`}),t.jsx(n.td,{children:`about 36M CPU-hours per day, roughly 1.5M cores busy all day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Video page views`}),t.jsx(n.td,{children:`5B views per day / 86,400 s`}),t.jsx(n.td,{children:`about 58K metadata reads per second`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~720K h/day`,label:`new video uploaded`},{value:`~14 PB/day`,label:`new storage across renditions`},{value:`~125 Tbps`,label:`average egress, served by CDN`},{value:`~1.5M cores`,label:`transcoding around the clock`},{value:`under 2 s`,label:`target time to first frame`}]}),`
`,t.jsxs(n.p,{children:[`Two conclusions: egress at this scale `,t.jsx(n.strong,{children:`must`}),` come from caches near viewers, and transcoding is a large, embarrassingly parallel batch workload.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`POST /v1/uploads
Authorization: Bearer <token>
{ "fileName": "trip.mov", "sizeBytes": 7340032000, "contentType": "video/quicktime", "sha256": "9f2c..." }

201 Created
{ "uploadId": "up_51a", "partSizeBytes": 16777216,
  "parts": [ { "partNumber": 1, "url": "https://raw-uploads.s3.amazonaws.com/up_51a?partNumber=1&X-Amz-Signature=..." } ] }

PUT <pre-signed part URL>          (repeat per part, in parallel; retry failed parts only)
200 OK  ETag: "a54f..."

GET /v1/uploads/up_51a             -> which parts are already received (used to resume)

POST /v1/uploads/up_51a/complete
{ "parts": [ { "partNumber": 1, "etag": "a54f..." } ], "title": "Trip to Goa", "visibility": "public" }
202 Accepted
{ "videoId": "v123", "status": "PROCESSING" }

GET /v1/videos/v123                -> metadata, status, thumbnails, view count

GET /v1/playback/v123?device=tv&codecs=av1,hevc,h264
200 OK
{ "manifestUrl": "https://oca-17.isp-mumbai.example.net/v123/master.m3u8?token=...",
  "fallbackHosts": ["oca-04.ixp-mumbai.example.net", "cdn.example.com"],
  "drmLicenseUrl": "https://license.example.com/widevine" }

POST /v1/events                    -> playback heartbeats: position, bitrate, rebuffer events
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Uploads go `,t.jsx(n.strong,{children:`directly to object storage`}),` using pre-signed part URLs; the upload service only tracks the session.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`complete`}),` returns `,t.jsx(n.strong,{children:`202 Accepted`}),` because processing takes minutes.`]}),`
`,t.jsxs(n.li,{children:[`The playback API returns `,t.jsx(n.strong,{children:`where`}),` to stream from (a short, ranked list of cache hosts), not the video itself.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key / schema`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Videos (MySQL sharded with Vitess, or Spanner)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`video_id`}),` PK; `,t.jsx(n.code,{children:`channel_id`}),`, `,t.jsx(n.code,{children:`title`}),`, `,t.jsx(n.code,{children:`description`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`duration_s`}),`, `,t.jsx(n.code,{children:`created_at`})]}),t.jsx(n.td,{children:`Small rows, read-heavy, cached in Memcached or Redis`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Renditions`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(video_id, codec, height)`}),`; `,t.jsx(n.code,{children:`bitrate`}),`, `,t.jsx(n.code,{children:`manifest_path`}),`, `,t.jsx(n.code,{children:`segment_count`})]}),t.jsx(n.td,{children:`Tells the playback API what exists for a device`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload sessions`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`upload_id`}),`; `,t.jsx(n.code,{children:`user_id`}),`, `,t.jsx(n.code,{children:`size`}),`, `,t.jsx(n.code,{children:`parts_received`}),`, `,t.jsx(n.code,{children:`expires_at`})]}),t.jsx(n.td,{children:`Lets clients resume; abandoned sessions are cleaned up`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object storage (S3, GCS)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`raw/<videoId>/original`}),` and `,t.jsx(n.code,{children:`vod/<videoId>/<codec>/<height>/seg_00042.m4s`})]}),t.jsx(n.td,{children:`Originals kept for re-encoding with future codecs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`View counts`}),t.jsxs(n.td,{children:[`counters per `,t.jsx(n.code,{children:`video_id`}),` in Bigtable, Cassandra or Redis, fed by a stream job`]}),t.jsx(n.td,{children:`Approximate, eventually consistent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Watch history`}),t.jsxs(n.td,{children:[`partition `,t.jsx(n.code,{children:`user_id`}),`, clustering `,t.jsx(n.code,{children:`watched_at DESC`}),` (Cassandra)`]}),t.jsx(n.td,{children:`Resume position and input to recommendations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Events`}),t.jsxs(n.td,{children:[`Kafka topics `,t.jsx(n.code,{children:`playback.events`}),`, `,t.jsx(n.code,{children:`video.uploaded`}),`, `,t.jsx(n.code,{children:`video.ready`})]}),t.jsx(n.td,{children:`Decouple pipelines`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Upload and processing on top, playback through the CDN below, analytics on the side
flowchart LR
  CR([Creator]) --> UP["Upload service"]
  CR -.->|"multipart PUT"| RAW[("S3 · raw uploads")]
  UP -- "video.uploaded" --> K[["Kafka"]]
  K --> ORCH["Transcoding orchestrator · DAG"]
  ORCH --> WK["Encoder workers · autoscaled"]
  WK --> RAW
  WK --> VOD[("S3 · packaged segments")]
  ORCH --> META[("Metadata DB · Vitess")]
  ORCH -- "video.ready" --> K
  K --> IDX["Search indexer"]
  VOD --> ORIGIN["Origin / mid-tier cache"]
  ORIGIN --> EDGE["CDN edge · ISP caches"]
  V([Viewer]) --> PB["Playback API · steering"]
  PB --> META
  V --> EDGE
  V -- "heartbeats" --> EV["Events API"]
  EV --> K
  K --> FL["Flink · views, QoE"]
  FL --> CNT[("View counters")]
  K --> REC["Recommendation service"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control plane`}),` (upload, metadata, playback API, recommendations) runs in a cloud region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data plane`}),` (segments) is served from `,t.jsx(n.strong,{children:`CDN or ISP-embedded caches`}),`; the origin should see only a tiny share of requests.`]}),`
`,t.jsx(n.li,{children:`Kafka connects the stages, so a slow indexer or analytics job never blocks publishing.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-upload-transcode-and-publish`,children:`Step 6: Upload, transcode and publish`}),`
`,t.jsx(s,{title:`Upload, transcode and publish a video`,height:380,nodes:[{id:`creator`,label:`Creator app`,sub:`7 GB .mov`,x:9,y:50,kind:`client`},{id:`upload`,label:`Upload service`,sub:`sessions`,x:30,y:20,kind:`service`},{id:`s3`,label:`Object storage`,sub:`raw + segments`,x:30,y:80,kind:`db`},{id:`kafka`,label:`Kafka`,sub:`video.uploaded`,x:52,y:50,kind:`queue`},{id:`orch`,label:`Orchestrator`,sub:`transcode DAG`,x:70,y:20,kind:`service`},{id:`workers`,label:`Encoder workers`,sub:`thousands of pods`,x:70,y:80,kind:`worker`},{id:`meta`,label:`Metadata DB`,sub:`Vitess / MySQL`,x:91,y:50,kind:`db`}],steps:[{from:`creator`,to:`upload`,label:`POST /v1/uploads (7 GB)`,detail:`The app starts an upload session with the file size and checksum. Nothing heavy goes through this service.`},{from:`upload`,to:`creator`,label:`uploadId + pre-signed part URLs`,detail:`The file is split into 16 MB parts, each with its own signed URL that expires after a few hours.`},{from:`creator`,to:`s3`,label:`PUT part 1..438 (parallel)`,detail:`Parts upload in parallel straight to object storage. If the network drops, the app asks which parts arrived and resends only the missing ones.`},{from:`creator`,to:`upload`,label:`POST /v1/uploads/up_51a/complete`,detail:`Object storage stitches the parts into one object. The service creates the video row with status PROCESSING and returns 202.`},{from:`upload`,to:`kafka`,label:`produce video.uploaded v123`,detail:`One event kicks off processing. Other consumers can react too, for example a copyright scanner.`},{from:`kafka`,to:`orch`,label:`consume video.uploaded`,detail:`The orchestrator probes the file (codec, resolution, frame rate, duration) and builds a DAG of tasks for this video.`},{from:`orch`,to:`workers`,label:`encode 150 chunks x 8 renditions`,detail:`The source is split at keyframes into about 4-second chunks. Each chunk and rendition pair is an independent task, so a 10-minute video is encoded in about the time of one chunk.`},{from:`workers`,to:`s3`,label:`PUT vod/v123/h264/1080/seg_00042.m4s`,detail:`Workers write encoded, packaged CMAF segments. The orchestrator tracks completion and retries any failed task on another worker.`},{from:`orch`,to:`s3`,label:`PUT master.m3u8 + manifest.mpd`,detail:`Once every rendition is done and verified, the HLS and DASH manifests are written. They list every rendition and segment.`},{from:`orch`,to:`meta`,label:`UPDATE videos SET status=READY`,tone:`ok`,detail:`The video becomes watchable. A video.ready event notifies subscribers, the search indexer and the CDN pre-warming job.`}]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-the-transcoding-pipeline`,children:`Step 7: Deep dive: the transcoding pipeline`}),`
`,t.jsx(n.p,{children:`Raw uploads come in every format imaginable. Transcoding turns each one into a standard set of outputs, and it is the most compute-hungry part of the system.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Transcoding DAG: split once, encode in parallel, join, package
flowchart LR
  SRC["Source file in S3"] --> PROBE["Probe and validate"]
  PROBE --> SPLIT["Split at keyframes · 4 s chunks"]
  PROBE --> AUD["Audio encode · AAC, Opus"]
  PROBE --> THUMB["Thumbnails"]
  PROBE --> ASR["Speech to text · captions"]
  SPLIT --> E1["Encode chunk x 1080p H.264"]
  SPLIT --> E2["Encode chunk x 720p H.264"]
  SPLIT --> E3["Encode chunk x 1080p AV1"]
  SPLIT --> EN["... every chunk x rendition"]
  E1 --> QC["Join and quality check · VMAF"]
  E2 --> QC
  E3 --> QC
  EN --> QC
  AUD --> PKG["Package CMAF · HLS and DASH manifests"]
  QC --> PKG
  PKG --> DRM["Encrypt · Widevine, FairPlay, PlayReady"]
  DRM --> PUB["Publish · status READY"]
  THUMB --> PUB
  ASR --> PUB
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chunking`}),` at keyframe (GOP) boundaries makes each chunk independently decodable, so chunks can be encoded on different machines and joined without glitches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encoding ladder`}),`: each video is produced at several resolution and bitrate steps so the player can switch. A typical ladder:`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Rendition`}),t.jsx(n.th,{children:`Resolution`}),t.jsx(n.th,{children:`H.264 bitrate`}),t.jsx(n.th,{children:`AV1 bitrate (about)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`240p`}),t.jsx(n.td,{children:`426 x 240`}),t.jsx(n.td,{children:`0.3 Mbps`}),t.jsx(n.td,{children:`0.2 Mbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`360p`}),t.jsx(n.td,{children:`640 x 360`}),t.jsx(n.td,{children:`0.7 Mbps`}),t.jsx(n.td,{children:`0.45 Mbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`480p`}),t.jsx(n.td,{children:`854 x 480`}),t.jsx(n.td,{children:`1.2 Mbps`}),t.jsx(n.td,{children:`0.8 Mbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`720p`}),t.jsx(n.td,{children:`1280 x 720`}),t.jsx(n.td,{children:`3 Mbps`}),t.jsx(n.td,{children:`1.8 Mbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1080p`}),t.jsx(n.td,{children:`1920 x 1080`}),t.jsx(n.td,{children:`5 to 6 Mbps`}),t.jsx(n.td,{children:`3 Mbps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4K`}),t.jsx(n.td,{children:`3840 x 2160`}),t.jsx(n.td,{children:`15 to 20 Mbps`}),t.jsx(n.td,{children:`8 to 10 Mbps`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple codecs`}),`: H.264 plays everywhere; VP9, HEVC and AV1 save 30 to 50% bandwidth but cost far more compute to encode and only work on newer devices. Encode expensive codecs first for `,t.jsx(n.strong,{children:`popular`}),` videos, where the bandwidth saving pays for the compute.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-title and per-shot encoding`}),`: instead of a fixed ladder, analyse the content. A cartoon needs far fewer bits than a grainy action film for the same visual quality. Netflix described per-title encoding in 2015 and shot-based optimisation later.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Packaging`}),`: `,t.jsx(n.strong,{children:`CMAF`}),` (fragmented MP4) segments can be shared by `,t.jsx(n.strong,{children:`HLS`}),` (Apple) and `,t.jsx(n.strong,{children:`DASH`}),` (everyone else), so you store segments once and write two manifests.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DRM`}),`: studio content is encrypted, with keys issued by license servers for Widevine (Android, Chrome), FairPlay (Apple) and PlayReady (Windows, many TVs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Orchestration`}),`: a workflow engine (Temporal, Netflix Conductor or a custom DAG scheduler) tracks tasks, retries failures, and uses `,t.jsx(n.strong,{children:`priority queues`}),` so a popular creator's upload or a new release does not wait behind a backlog. Spot or preemptible instances cut cost because tasks are short and retryable.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-playback-and-adaptive-bitrate`,children:`Step 8: Playback and adaptive bitrate`}),`
`,t.jsxs(n.p,{children:[`The player never downloads "the video". It downloads a `,t.jsx(n.strong,{children:`manifest`}),`, then a sequence of small `,t.jsx(n.strong,{children:`segments`}),` (2 to 6 seconds each), choosing the quality of each one based on current conditions.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360,CODECS="avc1.4d401e,mp4a.40.2"
360p/index.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=3200000,RESOLUTION=1280x720,CODECS="avc1.4d401f,mp4a.40.2"
720p/index.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=6000000,RESOLUTION=1920x1080,CODECS="avc1.640028,mp4a.40.2"
1080p/index.m3u8
`})}),`
`,t.jsx(s,{title:`Playback start: manifest fetch and ABR switching`,height:360,nodes:[{id:`player`,label:`Player`,sub:`smart TV app`,x:9,y:50,kind:`client`},{id:`api`,label:`Playback API`,sub:`steering + DRM`,x:36,y:15,kind:`service`},{id:`oca`,label:`ISP cache`,sub:`Open Connect / edge`,x:40,y:82,kind:`edge`},{id:`origin`,label:`Origin`,sub:`S3 + mid-tier`,x:76,y:82,kind:`db`},{id:`events`,label:`Events API`,sub:`to Kafka`,x:76,y:15,kind:`queue`}],steps:[{from:`player`,to:`api`,label:`GET /v1/playback/v123`,detail:`The player sends its device type and supported codecs. The API checks entitlement and picks renditions this device can decode.`},{from:`api`,to:`player`,label:`manifest URL + 3 cache hosts`,tone:`ok`,detail:`Steering returns a ranked list of nearby healthy caches that hold this title, plus a signed token and the DRM license URL.`},{from:`player`,to:`oca`,label:`GET /v123/master.m3u8`,detail:`The player fetches the master manifest from the first cache, which sits inside the viewer’s ISP network a few milliseconds away.`},{from:`oca`,to:`player`,label:`master playlist: 8 renditions`,detail:`The manifest lists every rendition with its bitrate, resolution and codec, and the URL of each rendition playlist.`},{from:`player`,to:`player`,label:`start at 720p (est. 5 Mbps)`,detail:`With no history, the player starts at a moderate quality so the first frame shows fast, then adjusts.`},{from:`player`,to:`oca`,label:`GET /v123/720p/seg_00001.m4s`,tone:`ok`,detail:`The first segments download quickly and playback starts. The player measures download speed for each segment.`},{from:`player`,to:`player`,label:`buffer 30 s, 18 Mbps: step up`,detail:`The buffer is healthy and measured throughput is well above the 1080p bitrate, so the ABR logic switches up at the next segment boundary.`},{from:`player`,to:`oca`,label:`GET /v123/1080p/seg_00008.m4s`,detail:`Segments of every rendition start on aligned keyframes, so switching quality is seamless.`},{from:`oca`,to:`origin`,label:`MISS: fill 1080p/seg_00008`,tone:`warn`,detail:`For a long-tail video the cache may not have this segment yet. It fetches it from the origin once and serves every later viewer locally.`},{from:`player`,to:`events`,label:`POST /v1/events heartbeat`,detail:`Every few seconds the player reports position, bitrate and any rebuffering. These feed view counts, resume points and quality monitoring.`}]}),`
`,t.jsx(n.h3,{id:`abr-algorithms`,children:`ABR algorithms`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput-based`}),`: estimate bandwidth from recent segment downloads (with smoothing) and pick the highest rendition below it with a safety margin.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Buffer-based`}),` (for example BBA from Netflix research, or BOLA): choose quality from how full the buffer is. A full buffer means you can afford a higher bitrate; a draining buffer means step down. This avoids over-reacting to noisy bandwidth estimates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid`}),` in practice: use throughput at start-up (no buffer yet), then mainly buffer level, with rules against switching too often because quality oscillation annoys viewers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Start-up tricks`}),`: begin at a lower rendition, use short first segments, prefetch the first segments of likely next videos, and pick the cache with the best recent performance.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Buffer-driven ABR: quality follows buffer health
stateDiagram-v2
  [*] --> Startup
  Startup --> Steady: buffer above 10 s
  Steady --> StepUp: buffer above 25 s and throughput above next rung
  StepUp --> Steady: switch at next segment
  Steady --> StepDown: buffer below 8 s
  StepDown --> Steady: buffer recovers
  StepDown --> Rebuffer: buffer empty
  Rebuffer --> Startup: refill
`})}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-cdn-and-open-connect`,children:`Step 9: Deep dive: CDN and Open Connect`}),`
`,t.jsx(n.p,{children:`At about 125 Tbps average, serving from a few data centres is impossible and transit costs would be enormous. Video is pushed as close to viewers as possible.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Netflix-style delivery: control plane in the cloud, bytes from caches inside ISPs
flowchart TB
  subgraph AWS ["Cloud region · control plane"]
    PAPI["Playback API · steering"]
    FILL["Fill planner · popularity forecast"]
  end
  subgraph ISP ["Viewer ISP network"]
    OCA1["Embedded cache appliance"]
    OCA2["Embedded cache appliance"]
  end
  IXP["Cache cluster at internet exchange"] --> OCA1
  IXP --> OCA2
  ORG[("Origin · S3")] --> IXP
  FILL -.->|"nightly fill list"| IXP
  FILL -.-> OCA1
  V([Viewer TV]) --> PAPI
  PAPI -- "ranked cache URLs" --> V
  V --> OCA1
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix Open Connect`}),`: Netflix gives ISPs dedicated cache servers (Open Connect Appliances) to install inside their networks, free of charge, and also runs larger caches at internet exchange points. The control plane (steering, accounts, recommendations) runs on AWS, while video bytes come from these appliances.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Proactive fill`}),`: Netflix's catalogue is relatively small and viewing is predictable, so it forecasts what will be popular in each region and `,t.jsx(n.strong,{children:`pre-loads content during off-peak hours`}),`. During the evening peak almost all bytes are served from within the ISP.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube`}),` has a huge long tail, so it relies more on `,t.jsx(n.strong,{children:`pull-through caching`}),`: Google's edge network plus Google Global Cache nodes inside ISPs, filling on demand and keeping popular segments hot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered caching`}),`: edge, then regional mid-tier, then origin. Each miss is collapsed so that thousands of viewers asking for a new segment cause one origin fetch.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Steering`}),`: the playback API picks caches based on the viewer's network, cache health and load, and which caches hold the title. Clients fail over to the next host on errors.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Segments are immutable`}),` and named by content, so they cache forever; only manifests for live streams change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-CDN`}),`: many services use several commercial CDNs (Akamai, Cloudflare, Fastly, CloudFront) and switch per region based on real-time quality data.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-view-counting-and-recommendations`,children:`Step 10: View counting and recommendations`}),`
`,t.jsx(n.h3,{id:`view-counting`,children:`View counting`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The player sends heartbeats; a `,t.jsx(n.strong,{children:`view`}),` is counted only when a rule is met (for example watched at least about 30 seconds), not on page load.`]}),`
`,t.jsxs(n.li,{children:[`Events go to Kafka; a `,t.jsx(n.strong,{children:`Flink`}),` job filters bots and replays (per user and IP rate limits, known fraud patterns), deduplicates, and aggregates counts per video per minute.`]}),`
`,t.jsx(n.li,{children:`Aggregates are added to a counter store (Bigtable, Cassandra counters or Redis) in batches, so a viral video does not create one write per view.`}),`
`,t.jsxs(n.li,{children:[`The displayed count is `,t.jsx(n.strong,{children:`eventually consistent`}),` and may be held back briefly for validation on very fresh, fast-growing videos. YouTube famously used to freeze counts near 300 for this reason.`]}),`
`,t.jsx(n.li,{children:`The raw event stream also feeds creator analytics, watch-time metrics and the recommendation models.`}),`
`]}),`
`,t.jsx(n.h3,{id:`recommendations-at-a-high-level`,children:`Recommendations at a high level`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two stages`}),`: `,t.jsx(n.strong,{children:`candidate generation`}),` narrows millions of videos to a few hundred (embedding similarity, co-watch, subscriptions), then a `,t.jsx(n.strong,{children:`ranking model`}),` scores them using watch history, context and predicted watch time. YouTube's 2016 paper on deep neural networks for recommendations describes exactly this split.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Features`}),` come from a feature store fed by the same playback events; models are retrained frequently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` also personalises `,t.jsx(n.strong,{children:`artwork`}),`, picking which thumbnail to show each member for the same title.`]}),`
`,t.jsx(n.li,{children:`Results are precomputed for the home page and refreshed by events, with a cheaper popular-in-your-region fallback.`}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bottleneck`}),t.jsx(n.th,{children:`Why it hurts`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Egress bandwidth`}),t.jsx(n.td,{children:`Hundreds of Tbps`}),t.jsx(n.td,{children:`ISP-embedded caches, tiered CDN, efficient codecs (AV1)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transcoding compute`}),t.jsx(n.td,{children:`Millions of CPU-hours per day`}),t.jsx(n.td,{children:`Chunk-parallel encoding, spot instances, hardware encoders (GPUs, custom chips), expensive codecs only for popular titles`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage growth`}),t.jsx(n.td,{children:`About 14 PB per day`}),t.jsx(n.td,{children:`Tiered storage: cold originals in archive classes, drop rarely used renditions of unpopular videos and re-encode on demand`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Viral video`}),t.jsx(n.td,{children:`Sudden demand for one title`}),t.jsxs(n.td,{children:[`Request collapsing at caches, pre-warming on `,t.jsx(n.code,{children:`video.ready`}),` for big channels`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata reads`}),t.jsx(n.td,{children:`Every page and playback start`}),t.jsx(n.td,{children:`Cache video rows in Memcached, shard with Vitess, read replicas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`View counter hot keys`}),t.jsx(n.td,{children:`Millions of increments on one video`}),t.jsx(n.td,{children:`Pre-aggregate in the stream job, batch writes, sharded counters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload spikes`}),t.jsx(n.td,{children:`Events and new releases`}),t.jsx(n.td,{children:`Queue-based processing with priorities, autoscaling workers`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload connection drops`}),t.jsx(n.td,{children:`Large uploads restart from zero`}),t.jsx(n.td,{children:`Resumable multipart upload; resend missing parts only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encoder task fails`}),t.jsx(n.td,{children:`Video stuck in processing`}),t.jsx(n.td,{children:`Idempotent tasks, retries on other workers, dead-letter queue and alerting`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bad encode (corruption)`}),t.jsx(n.td,{children:`Viewers see glitches`}),t.jsx(n.td,{children:`Automated quality checks (VMAF, decode test) before publish`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cache appliance down`}),t.jsx(n.td,{children:`Viewers in that ISP lose their local cache`}),t.jsx(n.td,{children:`Steering returns several hosts; client fails over to the next one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Origin overload on misses`}),t.jsx(n.td,{children:`Slow start for long-tail videos`}),t.jsx(n.td,{children:`Mid-tier caches, request collapsing, origin shield`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Playback API region down`}),t.jsx(n.td,{children:`No new playback can start`}),t.jsx(n.td,{children:`Multi-region control plane; cached manifest URLs keep current streams running`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Event pipeline lag`}),t.jsx(n.td,{children:`View counts and resume points stale`}),t.jsx(n.td,{children:`Kafka buffering; counts are allowed to lag; playback unaffected`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload`}),t.jsx(n.td,{children:`Resumable multipart to object storage`}),t.jsx(n.td,{children:`Single PUT through API servers fails on big files and wastes bandwidth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encoding`}),t.jsx(n.td,{children:`Chunk-parallel, per-title ladder`}),t.jsx(n.td,{children:`Whole-file encoding is simpler but far slower; fixed ladders waste bits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Codecs`}),t.jsx(n.td,{children:`H.264 for all, AV1 or VP9 for popular titles`}),t.jsx(n.td,{children:`AV1 for everything costs too much compute on long-tail uploads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Packaging`}),t.jsx(n.td,{children:`CMAF segments with HLS and DASH manifests`}),t.jsx(n.td,{children:`Separate HLS and DASH segment sets double storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delivery`}),t.jsx(n.td,{children:`CDN plus ISP-embedded caches`}),t.jsx(n.td,{children:`Serving from a few data centres is impossibly expensive`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Caching policy`}),t.jsx(n.td,{children:`Proactive fill (Netflix) or pull-through (YouTube)`}),t.jsx(n.td,{children:`Depends on catalogue size and predictability`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata`}),t.jsx(n.td,{children:`Sharded SQL (Vitess) plus cache`}),t.jsx(n.td,{children:`NoSQL works too, but relational fits channels, playlists and admin queries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`View counts`}),t.jsx(n.td,{children:`Async, aggregated, eventually consistent`}),t.jsx(n.td,{children:`Synchronous increments create hot keys and slow playback`})]})]})]}),`
`,t.jsx(n.h2,{id:`how-real-companies-do-it`,children:`How real companies do it`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` runs its control plane on `,t.jsx(n.strong,{children:`AWS`}),` and delivers video through `,t.jsx(n.strong,{children:`Open Connect`}),`, its own CDN of appliances placed inside ISPs and at exchange points, filled proactively during off-peak hours. It has written about per-title and shot-based encoding, its Cosmos media processing platform, and streaming AV1 to many devices.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube`}),` created `,t.jsx(n.strong,{children:`Vitess`}),` to shard MySQL for its metadata, and serves video from Google's edge network and Google Global Cache nodes in ISPs. Google announced its own video transcoding chip, the `,t.jsx(n.strong,{children:`Argos VCU`}),`, in 2021 to handle encoding at YouTube's scale.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YouTube's recommendation system`}),` was described in a 2016 paper with separate candidate generation and ranking neural networks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitch`}),` and other live platforms run the same ABR and CDN ideas with much shorter segments and stricter latency targets.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AV1 adoption`}),`: hardware AV1 decoding is now common in phones, TVs and laptops, so large services stream AV1 widely; the Alliance for Open Media has announced its successor, AV2.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low-latency streaming`}),`: Low-Latency HLS and chunked CMAF bring live latency down to a few seconds, and Netflix has been expanding live events on the same Open Connect network.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI in the pipeline`}),`: automatic captions and dubbing, scene detection for chapters and thumbnails, and machine-learned encoding decisions per shot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hardware encoding`}),` on custom chips and GPUs to cut the cost and energy of transcoding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content provenance`}),`: C2PA metadata and labels for AI-generated or altered video are increasingly attached during upload processing.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`publishing house with corner shops`}),`. An author hands in a manuscript in any format (upload). The publisher splits it into chapters and has many translators work in parallel to produce editions in large print, pocket size and audiobook (transcoding into renditions). Copies are stocked in shops in every neighbourhood before demand peaks (Open Connect fill). A reader picks up one chapter at a time and switches to the pocket edition when their bag is full (adaptive bitrate).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`How do you upload a 10 GB video reliably from a phone on a bad network?`,children:t.jsxs(n.p,{children:[`Use a `,t.jsx(n.strong,{children:`resumable multipart upload`}),`. The client creates an upload session, gets a part size and pre-signed URLs, and uploads parts (for example 16 MB) `,t.jsx(n.strong,{children:`directly to object storage`}),` in parallel. Each successful part returns an ETag. If the connection drops, the client asks the upload service which parts are already stored and resends only the missing ones. A final `,t.jsx(n.code,{children:`complete`}),` call stitches the parts and triggers processing. API servers never carry the bytes, and a checksum verifies the assembled file.`]})}),`
`,t.jsx(o,{q:`How do you make transcoding fast for a long video?`,children:t.jsxs(n.p,{children:[`Split the source at keyframe boundaries into short chunks (a few seconds each) and encode every chunk and rendition pair as an `,t.jsx(n.strong,{children:`independent task`}),` on a large worker pool, then join and verify. A two-hour film becomes thousands of small tasks, so wall-clock time is close to the time to encode one chunk plus overhead. A DAG orchestrator handles dependencies (probe, split, encode, join, package, DRM, publish), retries failed tasks and prioritises important uploads. Publish lower renditions first so the video becomes watchable sooner, and add expensive codecs like AV1 later for popular videos.`]})}),`
`,t.jsx(o,{q:`What is adaptive bitrate streaming and how does the player decide which quality to fetch?`,children:t.jsxs(n.p,{children:[`The video is encoded at several bitrates and cut into aligned segments of 2 to 6 seconds. A manifest (HLS `,t.jsx(n.code,{children:`.m3u8`}),` or DASH `,t.jsx(n.code,{children:`.mpd`}),`) lists the renditions. For every segment, the player chooses a rendition: `,t.jsx(n.strong,{children:`throughput-based`}),` logic picks the highest bitrate below the measured bandwidth with a margin, `,t.jsx(n.strong,{children:`buffer-based`}),` logic steps up when the buffer is full and down when it drains. Real players combine both, start at a modest quality for fast start-up, and avoid frequent switches. Because segments align on keyframes, switching is seamless.`]})}),`
`,t.jsx(o,{q:`Why does Netflix put servers inside ISPs, and how does it decide what to store there?`,children:t.jsxs(n.p,{children:[`Video is the majority of evening internet traffic. Serving it from inside the ISP removes transit and peering costs for both sides, avoids congested links and cuts latency, so start-up is faster and quality higher. Netflix's catalogue is bounded and viewing is predictable, so it `,t.jsx(n.strong,{children:`forecasts popularity per region`}),` and fills appliances during off-peak hours, meaning peak traffic rarely leaves the ISP. The steering service in the cloud tells each player which nearby appliances hold the title. A long-tail platform like YouTube relies more on pull-through caching instead.`]})}),`
`,t.jsx(o,{q:`How would you count views for a video that gets 10 million views in an hour?`,children:t.jsxs(n.p,{children:[`Never increment a database row per view. Players send heartbeats to an events API that writes to `,t.jsx(n.strong,{children:`Kafka`}),`. A `,t.jsx(n.strong,{children:`stream job`}),` (Flink) applies the view rule (for example 30 seconds watched), filters bots and repeated views per user, and aggregates counts per video per time window. It writes `,t.jsx(n.strong,{children:`batched increments`}),` to a counter store, possibly sharded counters for the hottest videos. The displayed number is eventually consistent and may be validated before being shown for suspiciously fast growth. Raw events are kept for audits and creator analytics.`]})}),`
`,t.jsx(o,{q:`How do you choose which codecs and renditions to produce for each video?`,children:t.jsxs(n.p,{children:[`Everything gets `,t.jsx(n.strong,{children:`H.264`}),` at a standard ladder because every device can play it. Newer codecs (VP9, HEVC, AV1) save 30 to 50% bandwidth but cost several times more to encode, so produce them for videos that are, or are predicted to be, `,t.jsx(n.strong,{children:`popular`}),`, where bandwidth savings outweigh the compute. Use `,t.jsx(n.strong,{children:`per-title or per-shot analysis`}),` to shape the ladder to the content, and quality metrics like VMAF to stop adding bitrate where viewers cannot see a difference. Keep the original so you can re-encode when better codecs arrive.`]})}),`
`,t.jsx(o,{q:`A cache appliance serving thousands of viewers fails mid-stream. What happens?`,children:t.jsxs(n.p,{children:[`The player's next segment request fails or times out. The playback API originally returned a `,t.jsx(n.strong,{children:`ranked list of hosts`}),`, so the player retries the same segment from the next cache (another appliance in the ISP, an exchange-point cluster, or a commercial CDN). Its buffer (often tens of seconds) covers the switch, so most viewers see no interruption. Health checks remove the failed appliance from steering, and new sessions are routed elsewhere.`]})}),`
`,t.jsx(o,{q:`How do you keep start-up time under 2 seconds?`,children:t.jsxs(n.p,{children:[`Return the manifest location and DRM license URL in one playback API call; steer to the `,t.jsx(n.strong,{children:`closest healthy cache`}),` that holds the title; start with a modest rendition and short initial segments; keep manifests and first segments hot in the cache; reuse warm connections (HTTP/2 or QUIC) to the cache; prefetch the first seconds of the next likely video (autoplay, hover on TV rows); and cache the DRM license where policy allows. Measure time to first frame per device and network as a key QoE metric.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Video platform = `,t.jsx(n.strong,{children:`parallel transcoding pipeline plus a CDN problem`}),`. In interviews, size egress (about 125 Tbps) and storage (about 14 PB a day), use resumable multipart uploads to object storage, split and encode chunks in parallel into a bitrate ladder across codecs, package CMAF for HLS and DASH, serve segments from caches inside ISPs with a steering service, let the player run adaptive bitrate, and keep view counts and recommendations asynchronous via Kafka.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};