import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Blob & Object Storage`,summary:`Store files of any size as objects in a flat, practically unlimited namespace, and keep the metadata and access rules in your own system.`,level:`Core`,tags:[`S3`,`blob`,`presigned URL`,`multipart upload`,`storage classes`,`lifecycle`,`erasure coding`,`CDN`,`GCS`,`Azure Blob`],order:10};function r(e){let n={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Object storage`}),` (Amazon S3, Google Cloud Storage, Azure Blob Storage, Cloudflare R2, MinIO) stores data as `,t.jsx(n.strong,{children:`objects`}),`: bytes plus metadata, addressed by a key in a bucket, over HTTP. It is cheap, extremely durable and scales almost without limit, which makes it the default home for images, videos, backups, logs and data lakes. Keep the `,t.jsx(n.strong,{children:`bytes`}),` in object storage, the `,t.jsx(n.strong,{children:`searchable metadata`}),` in a database, and put a `,t.jsx(n.strong,{children:`CDN`}),` in front for reads.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`An `,t.jsx(n.strong,{children:`object`}),` is an immutable blob of bytes (a photo, a video, a Parquet file) plus `,t.jsx(n.strong,{children:`metadata`}),` (content type, size, custom headers, ETag) stored under a `,t.jsx(n.strong,{children:`key`}),` inside a `,t.jsx(n.strong,{children:`bucket`}),`. You read and write whole objects through an HTTP API: `,t.jsx(n.code,{children:`PUT`}),`, `,t.jsx(n.code,{children:`GET`}),`, `,t.jsx(n.code,{children:`HEAD`}),`, `,t.jsx(n.code,{children:`DELETE`}),`, `,t.jsx(n.code,{children:`LIST`}),`. There are no real directories: `,t.jsx(n.code,{children:`photos/2026/cat.jpg`}),` is just one key whose name contains slashes, and consoles show prefixes as folders.`]}),`
`,t.jsxs(n.p,{children:[`"Blob storage" is the same idea; Azure calls objects `,t.jsx(n.strong,{children:`blobs`}),` and buckets `,t.jsx(n.strong,{children:`containers`}),`.`]}),`
`,t.jsx(n.h2,{id:`block-vs-file-vs-object-storage`,children:`Block vs file vs object storage`}),`
`,t.jsx(i,{items:[{title:`Block storage`,tagline:`A raw disk`,points:[`Fixed-size blocks, the OS puts a filesystem on top`,`Lowest latency, attached to one server at a time (mostly)`,`Databases and VM boot disks`,`AWS EBS, Azure Managed Disks, GCP Persistent Disk`]},{title:`File storage`,tagline:`A shared filesystem`,points:[`Directories, POSIX permissions, file locking`,`Many servers mount the same tree over NFS or SMB`,`Shared home folders, legacy apps, some ML training`,`AWS EFS, Azure Files, FSx, NetApp`]},{title:`Object storage`,tagline:`Keys over HTTP`,points:[`Flat namespace, whole-object reads and writes`,`Virtually unlimited size, very cheap per GB, very durable`,`No in-place edits or renames; higher latency than disk`,`Amazon S3, GCS, Azure Blob, Cloudflare R2, MinIO`]}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Who talks to what
flowchart LR
  VM["App server"] -->|"read/write blocks"| EBS[("Block volume")]
  VM -->|"NFS mount"| NFS[("File share")]
  VM -->|"HTTPS PUT / GET"| S3[("Object storage")]
  BROWSER(["Browser"]) -->|"HTTPS GET via CDN"| S3
`})}),`
`,t.jsx(n.h2,{id:`s3-semantics-worth-knowing`,children:`S3 semantics worth knowing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bucket`}),`: a globally named container in one region, with its own policies, versioning and lifecycle rules.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Key`}),`: any UTF-8 string up to 1,024 bytes. Choose keys like `,t.jsx(n.code,{children:`users/42/avatars/9f1c.jpg`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object size`}),`: up to `,t.jsx(n.strong,{children:`5 TB`}),`. A single `,t.jsx(n.code,{children:`PUT`}),` can upload up to 5 GB; beyond that you must use multipart upload (and it is recommended well before).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency`}),`: since `,t.jsx(n.strong,{children:`December 2020`}),`, S3 gives `,t.jsx(n.strong,{children:`strong read-after-write consistency`}),` for all `,t.jsx(n.code,{children:`PUT`}),`, `,t.jsx(n.code,{children:`DELETE`}),` and `,t.jsx(n.code,{children:`LIST`}),` operations at no extra cost. A successful write is immediately visible to every reader, and listings include new objects at once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No partial updates`}),`: changing one byte means writing the whole object again. There are no in-place appends in standard S3 and no atomic rename.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrent writes`}),`: last writer wins, unless you use `,t.jsx(n.strong,{children:`conditional writes`}),` (`,t.jsx(n.code,{children:`If-None-Match: *`}),` to create only if absent, `,t.jsx(n.code,{children:`If-Match`}),` with an ETag for compare-and-swap).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Versioning`}),` keeps every version of a key; `,t.jsx(n.strong,{children:`Object Lock`}),` makes versions undeletable for a retention period (WORM, for compliance).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: S3 supports at least 3,500 writes and 5,500 reads per second `,t.jsx(n.strong,{children:`per prefix`}),`, and scales by spreading load across prefixes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: S3 is designed for 99.999999999% (11 nines) durability by storing data across multiple availability zones.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`5 TB`,label:`max object size`},{value:`5 MB to 5 GB`,label:`multipart part size (last part can be smaller)`},{value:`10,000`,label:`max parts per multipart upload`},{value:`11 nines`,label:`S3 designed durability`}]}),`
`,t.jsx(n.h2,{id:`multipart-upload`,children:`Multipart upload`}),`
`,t.jsxs(n.p,{children:[`Large files are split into parts that upload `,t.jsx(n.strong,{children:`in parallel`}),`, can be `,t.jsx(n.strong,{children:`retried individually`}),`, and are stitched together at the end.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant S as S3
  C->>S: CreateMultipartUpload (key videos/7.mp4)
  S-->>C: UploadId
  par parts in parallel
    C->>S: UploadPart 1 (100 MB)
    C->>S: UploadPart 2 (100 MB)
    C->>S: UploadPart 3 (40 MB)
  end
  S-->>C: ETag for each part
  C->>S: CompleteMultipartUpload (list of part numbers and ETags)
  S-->>C: 200 OK, object visible
  Note over C,S: Failed parts are retried alone. Abort or a lifecycle rule cleans up unfinished uploads.
`})}),`
`,t.jsxs(n.p,{children:[`Unfinished multipart uploads keep their parts (and you pay for them) until aborted, so always add a lifecycle rule `,t.jsx(n.code,{children:`AbortIncompleteMultipartUpload`}),`.`]}),`
`,t.jsx(n.h2,{id:`presigned-urls-and-direct-uploads`,children:`Presigned URLs and direct uploads`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`presigned URL`}),` is a normal S3 URL with a signature, expiry and allowed operation in the query string, created with your server's credentials. Anyone holding it can perform exactly that operation until it expires, without AWS credentials of their own.`]}),`
`,t.jsxs(n.p,{children:[`Why it matters: `,t.jsx(n.strong,{children:`file bytes never pass through your API servers`}),`. Your app only authorises the upload; S3 absorbs the bandwidth.`]}),`
`,t.jsx(l,{title:`Direct browser upload with a presigned URL`,height:380,nodes:[{id:`browser`,label:`Browser`,sub:`profile page`,x:9,y:50,kind:`client`},{id:`api`,label:`Media API`,sub:`AWS SDK`,x:36,y:18,kind:`service`},{id:`db`,label:`PostgreSQL`,sub:`media table`,x:36,y:84,kind:`db`},{id:`s3`,label:`S3 bucket`,sub:`acme-media`,x:62,y:50,kind:`db`},{id:`queue`,label:`SQS queue`,sub:`media-events`,x:89,y:18,kind:`queue`},{id:`worker`,label:`Thumbnail worker`,sub:`container`,x:89,y:84,kind:`worker`}],steps:[{from:`browser`,to:`api`,label:`POST /uploads (cat.jpg, image/jpeg)`,detail:`The signed-in user asks to upload a photo. The API checks auth, file type and size limits first.`},{from:`api`,to:`db`,label:`INSERT media ... status='pending'`,detail:`The API reserves a record with a server-chosen key, uploads/u42/7c9e.jpg, so the client cannot pick or overwrite arbitrary paths.`},{from:`api`,to:`browser`,label:`200 presigned PUT URL (15 min)`,detail:`The API signs a PUT for exactly that key and content type, valid for 15 minutes. Signing is a local computation; S3 is not called.`},{from:`browser`,to:`s3`,label:`PUT /uploads/u42/7c9e.jpg?X-Amz-...`,detail:`The browser uploads the bytes straight to S3. The bucket CORS policy must allow PUT from the site origin. Large files would use presigned multipart parts instead.`},{from:`s3`,to:`browser`,label:`200 OK ETag`,tone:`ok`,detail:`S3 verifies the signature and expiry and stores the object. Thanks to strong consistency it is readable immediately.`},{from:`s3`,to:`queue`,label:`s3:ObjectCreated:Put event`,detail:`An event notification on the uploads/ prefix sends the bucket and key to SQS. Delivery is at least once, so the worker must be idempotent.`},{from:`queue`,to:`worker`,label:`ReceiveMessage`,detail:`A worker picks up the event. If it crashes, the message becomes visible again after the visibility timeout.`},{from:`worker`,to:`s3`,label:`GET original, PUT thumbs/7c9e_256.jpg`,detail:`The worker downloads the original, resizes it and writes the thumbnail under a different prefix so it does not trigger itself again.`},{from:`worker`,to:`db`,label:`UPDATE media SET status='ready' ...`,tone:`ok`,detail:`Size, dimensions and thumbnail key are saved. The app now lists the photo from the database, never by listing the bucket, and serves it through the CDN.`}]}),`
`,t.jsxs(n.p,{children:[`Security notes: keep the bucket `,t.jsx(n.strong,{children:`private`}),` (Block Public Access on), keep expiry short, sign the exact key and content type, and use a `,t.jsx(n.strong,{children:`presigned POST`}),` with a `,t.jsx(n.code,{children:`content-length-range`}),` condition if you must enforce a maximum size.`]}),`
`,t.jsx(n.h2,{id:`storage-classes-and-lifecycle`,children:`Storage classes and lifecycle`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Class (S3)`}),t.jsx(n.th,{children:`Use it for`}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Standard`}),t.jsx(n.td,{children:`Hot data, served often`}),t.jsx(n.td,{children:`Highest storage price, no retrieval fee`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Intelligent-Tiering`}),t.jsx(n.td,{children:`Unknown or changing access patterns`}),t.jsx(n.td,{children:`Small monitoring fee per object, moves data between tiers automatically`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Standard-IA / One Zone-IA`}),t.jsx(n.td,{children:`Read less than about once a month`}),t.jsx(n.td,{children:`Retrieval fee, 30-day minimum; One Zone keeps data in one AZ only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Glacier Instant Retrieval`}),t.jsx(n.td,{children:`Archives that still need millisecond reads`}),t.jsx(n.td,{children:`Higher retrieval cost, 90-day minimum`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Glacier Flexible Retrieval / Deep Archive`}),t.jsx(n.td,{children:`Backups and compliance archives`}),t.jsx(n.td,{children:`Retrieval takes minutes to hours (Deep Archive within 12 to 48 hours), very cheap storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Express One Zone`}),t.jsx(n.td,{children:`Very low latency, high request rates (ML, analytics scratch)`}),t.jsx(n.td,{children:`Single AZ, higher storage price`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Lifecycle rules`}),` automate moves and deletes, for example:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-json`,children:`{
  "Rules": [{
    "ID": "logs-tiering",
    "Filter": { "Prefix": "logs/" },
    "Status": "Enabled",
    "Transitions": [
      { "Days": 30, "StorageClass": "STANDARD_IA" },
      { "Days": 180, "StorageClass": "DEEP_ARCHIVE" }
    ],
    "Expiration": { "Days": 730 },
    "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }
  }]
}
`})}),`
`,t.jsx(n.p,{children:`GCS (Standard, Nearline, Coldline, Archive) and Azure Blob (Hot, Cool, Cold, Archive) have equivalent tiers.`}),`
`,t.jsx(n.h2,{id:`durability-replication-vs-erasure-coding`,children:`Durability: replication vs erasure coding`}),`
`,t.jsx(n.p,{children:`Object stores never keep just one copy. Two ways to survive disk, server and zone failures:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% 3x replication vs a 6+3 erasure code for the same object
flowchart TB
  subgraph R ["3x replication: 200% overhead"]
    O1["object"] --> C1[("copy 1")]
    O1 --> C2[("copy 2")]
    O1 --> C3[("copy 3")]
  end
  subgraph E ["Erasure coding 6+3: 50% overhead"]
    O2["object"] --> D["split into 6 data chunks"]
    D --> PAR["compute 3 parity chunks"]
    PAR --> SP[("9 chunks on 9 disks or racks")]
  end
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Replication (3 copies)`}),t.jsx(n.th,{children:`Erasure coding (e.g. 6 data + 3 parity)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage overhead`}),t.jsx(n.td,{children:`3x`}),t.jsx(n.td,{children:`1.5x`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failures tolerated`}),t.jsx(n.td,{children:`Any 2 copies lost`}),t.jsx(n.td,{children:`Any 3 of 9 chunks lost`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read cost`}),t.jsx(n.td,{children:`Read one copy`}),t.jsx(n.td,{children:`Read several chunks (reconstruct on failure)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repair cost`}),t.jsx(n.td,{children:`Copy one replica`}),t.jsx(n.td,{children:`Read many chunks, recompute (CPU and network)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Used for`}),t.jsx(n.td,{children:`Hot, small data; HDFS default`}),t.jsx(n.td,{children:`Most large-scale object storage (S3, Azure LRC, Ceph EC pools, MinIO)`})]})]})]}),`
`,t.jsx(n.p,{children:`Erasure coding is why object storage can be both very durable and cheap. Small objects are often replicated instead, because splitting them is not worth it.`}),`
`,t.jsx(n.h2,{id:`architecture-metadata-db-plus-cdn`,children:`Architecture: metadata DB plus CDN`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Bytes in S3, facts in a database, reads through a CDN
flowchart LR
  U(["User"]) -->|"GET image"| CDN["CDN (CloudFront)"]
  CDN -->|"cache miss, signed by OAC"| S3[("S3 private bucket")]
  U -->|"GET /api/albums/5"| API["App API"]
  API --> DB[("Metadata DB: owner, key, size, status, tags")]
  API -->|"CDN URLs in response"| U
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata database`}),`: object stores cannot search by owner, tag or date efficiently, and `,t.jsx(n.code,{children:`LIST`}),` is slow and paginated. Store `,t.jsx(n.code,{children:`owner_id`}),`, `,t.jsx(n.code,{children:`key`}),`, `,t.jsx(n.code,{children:`content_type`}),`, `,t.jsx(n.code,{children:`size`}),`, `,t.jsx(n.code,{children:`status`}),`, `,t.jsx(n.code,{children:`created_at`}),` in a database and query that.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDN in front`}),`: cache public or signed-URL content at the edge. On AWS, CloudFront with `,t.jsx(n.strong,{children:`Origin Access Control (OAC)`}),` reads from a private bucket, so users can never bypass the CDN.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable keys`}),`: write a new key for each version (`,t.jsx(n.code,{children:`7c9e_v2.jpg`}),`) instead of overwriting, so CDN caches never serve stale content and you can set long cache lifetimes.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Practically unlimited capacity, pay only for what you store`,`Very high durability through multi-AZ erasure coding`,`Cheap tiers for cold data, automated by lifecycle rules`,`HTTP API works from anywhere, presigned URLs offload uploads and downloads`],cons:[`Higher latency than local disk (tens of milliseconds for first byte is normal)`,`No in-place edits, appends (outside special classes) or atomic renames`,`LIST is slow and paginated; you need your own metadata index`,`Egress and per-request charges can dominate cost at scale`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Keep buckets `,t.jsx(n.strong,{children:`private`}),`; grant access through presigned URLs or a CDN with OAC.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`presigned uploads`}),` so large files skip your API servers; use `,t.jsx(n.strong,{children:`multipart`}),` for anything over about 100 MB.`]}),`
`,t.jsxs(n.li,{children:[`Generate keys on the `,t.jsx(n.strong,{children:`server`}),` and spread hot traffic across prefixes.`]}),`
`,t.jsxs(n.li,{children:[`Store searchable metadata in a `,t.jsx(n.strong,{children:`database`}),`; never treat `,t.jsx(n.code,{children:`LIST`}),` as a query engine.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`versioning`}),` for important data, and `,t.jsx(n.strong,{children:`Object Lock`}),` for compliance or ransomware protection.`]}),`
`,t.jsxs(n.li,{children:[`Add `,t.jsx(n.strong,{children:`lifecycle rules`}),` for tiering, expiry and aborting incomplete multipart uploads.`]}),`
`,t.jsxs(n.li,{children:[`Make event consumers `,t.jsx(n.strong,{children:`idempotent`}),`; S3 notifications are at-least-once and can arrive out of order.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Netflix`}),` stores its media masters and encoded video files in S3 and serves viewers through its own CDN, Open Connect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dropbox`}),` built its own exabyte-scale object store, `,t.jsx(n.strong,{children:`Magic Pocket`}),`, using erasure coding, after moving most data off S3.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data lakes and lakehouses`}),` (Snowflake, Databricks, Athena) keep table data as Parquet files in S3, GCS or Azure Blob.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backups`}),`: database snapshots and WAL archives (pgBackRest, WAL-G) commonly go to object storage.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conditional writes in S3`}),` (2024): `,t.jsx(n.code,{children:`If-None-Match`}),` support arrived in August 2024 and `,t.jsx(n.code,{children:`If-Match`}),` in November 2024, enabling safe create-if-absent and compare-and-swap without an external lock.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`S3 Tables and S3 Metadata`}),` (re:Invent 2024): managed Apache Iceberg tables inside S3, and automatically maintained, queryable metadata tables for objects.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`S3 Express One Zone`}),` (launched late 2023) gained support for appending data to existing objects in 2024.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`S3 Vectors`}),` (preview in 2025): vector storage and similarity search built into S3 for low-cost embedding storage.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-egress providers`}),` such as Cloudflare R2 and object stores built for AI training data have pushed egress pricing into architecture decisions. MinIO trimmed features from its open-source edition in 2025, pushing some self-hosters toward alternatives such as Ceph.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Object storage`}),t.jsx(n.th,{children:`CDN`}),t.jsx(n.th,{children:`Database`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Role`}),t.jsx(n.td,{children:`Durable source of truth for bytes`}),t.jsx(n.td,{children:`Edge cache for fast reads`}),t.jsx(n.td,{children:`Source of truth for structured facts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Access`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`GET`}),`/`,t.jsx(n.code,{children:`PUT`}),` whole objects by key`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`GET`}),` by URL`]}),t.jsx(n.td,{children:`Queries, indexes, transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency`}),t.jsx(n.td,{children:`Tens of milliseconds`}),t.jsx(n.td,{children:`A few milliseconds near users`}),t.jsx(n.td,{children:`Milliseconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Store here`}),t.jsx(n.td,{children:`Images, video, backups, Parquet`}),t.jsx(n.td,{children:`Cached copies of public objects`}),t.jsx(n.td,{children:`Who owns which object, status, tags`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`Object storage is a `,t.jsx(n.strong,{children:`giant valet warehouse`}),`. You hand over a box and get a claim ticket (the key); you cannot open a box on the shelf and swap one item, you hand in a whole new box. The warehouse never loses anything, but it is not quick at answering "which boxes belong to Asha?", so you keep your own `,t.jsx(n.strong,{children:`ledger`}),` (the metadata database). A `,t.jsx(n.strong,{children:`presigned URL`}),` is a one-time pass that lets a courier drop off one specific box without being a member, and the `,t.jsx(n.strong,{children:`CDN`}),` is a set of small local lockers holding copies of the most popular boxes.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`How would you design image upload for a social app?`,children:t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Client asks the API for an upload. The API authenticates, validates type and size, creates a `,t.jsx(n.code,{children:`pending`}),` metadata row and returns a `,t.jsx(n.strong,{children:`presigned PUT`}),` (or presigned multipart URLs for big files) for a server-chosen key.`]}),`
`,t.jsx(n.li,{children:`Client uploads directly to object storage.`}),`
`,t.jsxs(n.li,{children:[`An `,t.jsx(n.strong,{children:`object-created event`}),` goes to a queue; idempotent workers create thumbnails and other sizes, scan content, and mark the row `,t.jsx(n.code,{children:`ready`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Reads go through a `,t.jsx(n.strong,{children:`CDN`}),` in front of a private bucket, using immutable keys so caches can live for a long time.`]}),`
`,t.jsx(n.li,{children:`Lifecycle rules tier old originals to cheaper classes and clean up abandoned uploads.`}),`
`]})}),`
`,t.jsx(c,{q:`What are presigned URLs and what are their security risks?`,children:t.jsx(n.p,{children:`A presigned URL embeds a signature, expiry and permitted operation, generated with server credentials, so the holder can perform that one operation without credentials. Risks: anyone with the URL can use it until expiry (leaks via logs or referrers), a long expiry widens the window, and an unconstrained PUT lets users upload huge or wrong-type files. Mitigate with short expiries, server-chosen keys, signed content type, presigned POST with size conditions, and a private bucket.`})}),`
`,t.jsx(c,{q:`Block, file and object storage: when do you use each?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Block`}),`: a raw disk for one machine, lowest latency, used for databases and VM disks. `,t.jsx(n.strong,{children:`File`}),`: a shared POSIX filesystem mounted by many machines, for legacy apps and shared directories. `,t.jsx(n.strong,{children:`Object`}),`: whole files over HTTP in a flat namespace, cheapest and most scalable, for media, backups, logs and data lakes. A typical system uses block for its database, object for user files, and file storage only when software needs a shared filesystem.`]})}),`
`,t.jsx(c,{q:`Why use erasure coding instead of replication?`,children:t.jsx(n.p,{children:`Erasure coding splits an object into k data chunks and m parity chunks; any k of the k plus m chunks rebuild it. A 6+3 scheme survives 3 lost chunks at 1.5x storage, versus 3x for triple replication that survives 2 lost copies. The costs are CPU for encoding, reads that touch several nodes, and expensive repair traffic. It suits large, cold or warm objects; replication suits small, hot data.`})}),`
`,t.jsx(c,{q:`Is S3 strongly consistent?`,children:t.jsxs(n.p,{children:[`Yes. Since December 2020 S3 provides strong read-after-write consistency for `,t.jsx(n.code,{children:`PUT`}),`s of new and overwritten objects, `,t.jsx(n.code,{children:`DELETE`}),`s, and `,t.jsx(n.code,{children:`LIST`}),` results, automatically and at no cost. Two caveats: concurrent writers to the same key still follow last-writer-wins unless you use conditional writes, and caches in front of S3 (a CDN, your own cache) can still serve old content.`]})}),`
`,t.jsx(c,{q:`Why should you not rely on LIST to find a user's files?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`LIST`}),` returns keys in lexicographic order, 1,000 at a time, filtered only by prefix. It cannot filter by owner, tag, date or status, it is slow over millions of objects, and every call costs money. Keep a metadata table in a database indexed by what you query (owner, album, created date) and treat the bucket as a key-to-bytes store.`]})}),`
`,t.jsx(c,{q:`How do you upload a 50 GB file reliably?`,children:t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`multipart upload`}),`: create the upload, split the file into parts (for example 100 MB each, at most 10,000 parts), upload parts in parallel and retry failed parts individually, then complete with the list of part ETags. For browsers, have the server presign each part. Add an `,t.jsx(n.code,{children:`AbortIncompleteMultipartUpload`}),` lifecycle rule and optionally S3 Transfer Acceleration for long-distance uploads.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Object storage = `,t.jsx(n.strong,{children:`cheap, durable, flat key-to-bytes storage over HTTP`}),`. Keep bytes in the bucket, facts in a database, and reads behind a CDN. In interviews, mention presigned direct uploads, multipart for large files, event-driven processing, lifecycle tiers, and S3's strong read-after-write consistency.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};