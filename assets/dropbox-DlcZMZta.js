import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Dropbox`,summary:`A full system design walkthrough for a file sync and sharing service: fixed and content-defined chunking, deduplication, block store vs metadata database, the sync protocol with change journals and notifications, conflicts, sharing and versioning.`,level:`Advanced`,tags:[`HLD`,`Dropbox`,`file sync`,`chunking`,`content-defined chunking`,`deduplication`,`block storage`,`metadata`,`long polling`,`conflicts`,`versioning`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A file sync service splits every file into `,t.jsx(n.strong,{children:`blocks`}),` (Dropbox uses 4 MB), names each block by the `,t.jsx(n.strong,{children:`hash of its content`}),`, and stores blocks once in an immutable `,t.jsx(n.strong,{children:`block store`}),` (object storage). A file is just a `,t.jsx(n.strong,{children:`blocklist`}),` in a strongly consistent `,t.jsx(n.strong,{children:`metadata database`}),`, and every change is appended to a per-folder `,t.jsx(n.strong,{children:`change journal`}),`. Clients upload only blocks the server does not already have (`,t.jsx(n.strong,{children:`deduplication`}),` and `,t.jsx(n.strong,{children:`delta sync`}),`), commit the new blocklist with the revision they started from (`,t.jsx(n.strong,{children:`optimistic concurrency`}),`), and other devices learn about changes through a `,t.jsx(n.strong,{children:`long-poll notification`}),` channel, then pull the journal from their cursor. Concurrent edits to the same file become a `,t.jsx(n.strong,{children:`conflicted copy`}),`. Old blocklists give `,t.jsx(n.strong,{children:`version history`}),`; unreferenced blocks are garbage-collected.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`file hosting and sync service`}),` like Dropbox, Google Drive, OneDrive or iCloud Drive keeps a folder identical across all of a user's devices and the web, lets users share files and folders with others, and keeps history so files can be restored. It must be `,t.jsx(n.strong,{children:`efficient`}),` (do not re-upload a 2 GB video because one byte changed), `,t.jsx(n.strong,{children:`durable`}),` (never lose a file), and `,t.jsx(n.strong,{children:`correct`}),` (never silently overwrite someone's edit).`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Upload and download`}),` files of any size (up to tens of GB), resumable after interruptions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automatic sync`}),`: a change on one device appears on the user's other devices within seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline`}),`: edit locally while offline and sync on reconnect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharing`}),`: share folders with other users (they see it in their own tree) and create public or password-protected `,t.jsx(n.strong,{children:`links`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version history`}),`: restore earlier versions and deleted files for a retention window (for example 30 or 180 days).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conflict handling`}),` when two devices edit the same file concurrently.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Web and mobile access`}),`, including previews and on-demand download (do not sync everything to a phone).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: effectively never lose data (target 11 nines for stored blocks).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consistency of metadata`}),`: a folder must never show a file whose blocks are missing, and a commit is atomic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bandwidth efficiency`}),`: transfer only changed data; dedupe identical content.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sync latency`}),`: a few seconds from save to appearing on another online device.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: hundreds of millions of users, exabytes of data, hundreds of billions of files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Security`}),`: encryption in transit and at rest, strict access control on shared content.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Real-time co-editing inside documents (see `,t.jsx(n.a,{href:`#/hld-case-studies/google-docs`,children:`Google Docs`}),`).`]}),`
`,t.jsx(n.li,{children:`Full-text search and AI features over file contents.`}),`
`,t.jsx(n.li,{children:`Desktop file-system driver details beyond the sync logic.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 500M registered users, 100M daily active, average 10 GB stored per user, 1,000 files per user on average, each active user changes 10 files a day, average change uploads 1 MB of new blocks after dedup and delta sync, 4 MB blocks.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logical data stored`}),t.jsx(n.td,{children:`500M x 10 GB`}),t.jsx(n.td,{children:`about 5 EB before dedup, times replication or erasure coding overhead`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Files (metadata rows)`}),t.jsx(n.td,{children:`500M x 1,000`}),t.jsx(n.td,{children:`about 500B file entries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`File commits`}),t.jsx(n.td,{children:`100M x 10 / 86,400 s`}),t.jsx(n.td,{children:`about 12K per second, peak about 40K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload bandwidth`}),t.jsx(n.td,{children:`100M x 10 x 1 MB`}),t.jsx(n.td,{children:`about 1 PB per day, about 12 GB/s average`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blocks written`}),t.jsx(n.td,{children:`1 PB / 4 MB`}),t.jsx(n.td,{children:`about 250M new blocks per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Download bandwidth`}),t.jsx(n.td,{children:`each change synced to about 2 other devices`}),t.jsx(n.td,{children:`about 2 PB per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Notification connections`}),t.jsx(n.td,{children:`100M DAU x about 1.5 devices online`}),t.jsx(n.td,{children:`about 150M long-poll connections`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata size`}),t.jsx(n.td,{children:`500B entries x 500 B`}),t.jsx(n.td,{children:`about 250 TB of metadata, plus journal history`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~5 EB`,label:`logical data before dedup`},{value:`4 MB`,label:`block size used by Dropbox`},{value:`~12K/s`,label:`average file commits`},{value:`~1 PB/day`,label:`new data uploaded`},{value:`~150M`,label:`open notification connections`}]}),`
`,t.jsxs(n.p,{children:[`The split is clear: `,t.jsx(n.strong,{children:`block data is huge but simple`}),` (immutable, content-addressed blobs), `,t.jsx(n.strong,{children:`metadata is smaller but needs strong consistency and transactions`}),`. They get different storage systems.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# 1. Ask which blocks the server is missing (dedup check)
POST /v1/blocks/check
{ "hashes": ["sha256:9f2c...", "sha256:41ab...", "sha256:d07e..."] }
200 OK
{ "missing": ["sha256:d07e..."] }

# 2. Upload only the missing blocks (resumable, one request per block)
PUT /v1/blocks/sha256:d07e...
Content-Type: application/octet-stream
<4 MB of bytes>
201 Created

# 3. Commit the new file version atomically
POST /v1/files/commit
{ "namespaceId": "ns_12", "path": "/Reports/q3.xlsx",
  "blocklist": ["sha256:9f2c...", "sha256:41ab...", "sha256:d07e..."],
  "size": 10485760, "parentRev": "r_881", "clientMtime": 1767117731 }
200 OK   { "rev": "r_902", "journalId": 554301 }
409      { "error": "conflict", "currentRev": "r_899" }

# 4. Sync: list changes since a cursor, and wait for new ones
GET  /v1/changes?namespaceId=ns_12&cursor=554300&limit=500
     -> { "entries": [ ... ], "cursor": 554301, "hasMore": false }
POST /v1/notify/longpoll  { "cursors": { "ns_12": 554301, "ns_40": 9921 }, "timeout": 60 }
     -> { "changed": ["ns_12"] }   or after 60 s { "changed": [] }

# 5. Download blocks, sharing, history
GET  /v1/blocks/sha256:9f2c...
POST /v1/shares          { "path": "/Reports", "with": "bob@example.com", "role": "editor" }
POST /v1/links           { "path": "/Reports/q3.xlsx", "expires": "2027-01-31" }
GET  /v1/files/revisions?path=/Reports/q3.xlsx
POST /v1/files/restore   { "path": "/Reports/q3.xlsx", "rev": "r_881" }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Blocks are addressed by `,t.jsx(n.strong,{children:`content hash`}),`, so uploads are naturally idempotent: uploading the same block twice is harmless.`]}),`
`,t.jsxs(n.li,{children:[`The commit carries `,t.jsx(n.code,{children:`parentRev`}),`, the version the client edited. If the server has moved on, the commit returns `,t.jsx(n.strong,{children:`409`}),` and the client creates a conflicted copy.`]}),`
`,t.jsx(n.li,{children:`The server verifies every uploaded block's hash before accepting it, and verifies that all blocks in a blocklist exist before accepting a commit.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key / schema`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block store (object storage, or an in-house system like Magic Pocket)`}),t.jsxs(n.td,{children:[`key `,t.jsx(n.code,{children:`sha256(block)`}),`, value: compressed, encrypted bytes`]}),t.jsx(n.td,{children:`Immutable, content-addressed, erasure coded across zones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block index`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`blocks(hash, size, storage_location, refcount, created_at)`})}),t.jsx(n.td,{children:`Answers "do we already have this block?"`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Namespaces`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`namespaces(ns_id, owner, type)`})}),t.jsx(n.td,{children:`A user's root folder and every shared folder is a namespace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mounts`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`mounts(user_id, ns_id, mount_path)`})}),t.jsx(n.td,{children:`Where a shared namespace appears in each member's tree`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`File journal`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`journal(ns_id, journal_id, path, rev, blocklist, size, deleted, author, ts)`})}),t.jsx(n.td,{children:`Append-only, one row per change, ordered per namespace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latest file state`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`files(ns_id, path, latest_rev, blocklist, size, mtime)`})}),t.jsx(n.td,{children:`Current view, updated in the same transaction as the journal`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sharing ACL`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`members(ns_id, principal, role)`}),`, `,t.jsx(n.code,{children:`links(token, ns_id, path, expires, password_hash)`})]}),t.jsx(n.td,{children:`Checked on every metadata and block access`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Device cursors`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`devices(device_id, user_id, cursors)`})}),t.jsx(n.td,{children:`Mostly kept on the client, optionally mirrored`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  USER ||--o{ MOUNT : "has"
  NAMESPACE ||--o{ MOUNT : "mounted as"
  NAMESPACE ||--o{ JOURNAL_ENTRY : "records"
  NAMESPACE ||--o{ FILE : "contains"
  NAMESPACE ||--o{ MEMBER : "shared with"
  FILE ||--o{ BLOCK_REF : "blocklist"
  BLOCK ||--o{ BLOCK_REF : "referenced by"
  NAMESPACE {
    string ns_id
    string owner
  }
  MOUNT {
    string user_id
    string ns_id
    string mount_path
  }
  JOURNAL_ENTRY {
    string ns_id
    bigint journal_id
    string path
    string rev
    bool deleted
  }
  FILE {
    string ns_id
    string path
    string latest_rev
    bigint size
  }
  MEMBER {
    string ns_id
    string principal
    string role
  }
  BLOCK {
    string hash
    int size
    int refcount
  }
  BLOCK_REF {
    string rev
    int position
    string hash
  }
`})}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`namespace`}),` is the unit of sharing, sync and sharding. A shared folder is one namespace mounted into many users' trees, so a change is written once and every member syncs it from the same journal.`]}),`
`,t.jsx(n.h2,{id:`step-5-deep-dive-chunking`,children:`Step 5: Deep dive: chunking`}),`
`,t.jsxs(n.p,{children:[`Splitting files into blocks gives resumable uploads, parallel transfer, dedup and delta sync. The question is `,t.jsx(n.strong,{children:`where to cut`}),`.`]}),`
`,t.jsx(n.h3,{id:`fixed-size-chunking`,children:`Fixed-size chunking`}),`
`,t.jsx(n.p,{children:`Cut every 4 MB. Simple and fast, and it is what Dropbox does. It works well for files that change in place (databases, VM images, many office formats that rewrite regions) and for appends.`}),`
`,t.jsxs(n.p,{children:[`Its weakness is the `,t.jsx(n.strong,{children:`boundary-shift problem`}),`: insert one byte at the start of a file and every block boundary moves by one byte, so every block hash changes and the whole file is re-uploaded.`]}),`
`,t.jsx(n.h3,{id:`content-defined-chunking-cdc`,children:`Content-defined chunking (CDC)`}),`
`,t.jsxs(n.p,{children:[`Cut where the `,t.jsx(n.strong,{children:`content`}),` says so: slide a small window (say 48 bytes) over the data, compute a rolling hash, and declare a boundary when the hash matches a pattern (for example its low 20 bits are zero, giving about 1 MB average chunks). An insertion only changes the chunks around it; boundaries after it re-align because they depend on local content, not on offsets.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`# Content-defined chunking with a gear-style rolling hash (FastCDC family)
MASK = (1 << 20) - 1            # about 1 MB average chunk
MIN, MAX = 256 * 1024, 4 * 1024 * 1024

def chunks(data, gear):         # gear: 256 random 64-bit integers
    start, h = 0, 0
    for i, byte in enumerate(data):
        h = ((h << 1) + gear[byte]) & 0xFFFFFFFFFFFFFFFF
        size = i - start + 1
        if size < MIN:
            continue
        if (h & MASK) == 0 or size >= MAX:
            yield data[start:i + 1]   # boundary found by content, or forced at MAX
            start, h = i + 1, 0
    if start < len(data):
        yield data[start:]
`})}),`
`,t.jsx(i,{items:[{title:`Fixed-size blocks`,tagline:`Cut every N bytes`,points:[`Trivial to compute, block N is at offset N x size`,`Random access and range reads are easy`,`One inserted byte shifts every later boundary`,`Great for in-place edits and appends`,`Used by Dropbox with 4 MB blocks`]},{title:`Content-defined chunks`,tagline:`Cut where a rolling hash matches`,points:[`Insertions only affect nearby chunks`,`Better dedup across similar files and versions`,`Variable sizes need min and max limits`,`Costs CPU for the rolling hash`,`Used by backup tools such as restic and Borg, and by LBFS originally`]}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Block size trade-off`}),`: small blocks give better dedup and smaller re-uploads but more hashes, more metadata rows and more requests; large blocks the opposite. 1 to 4 MB is a common sweet spot. Within a changed block, a further `,t.jsx(n.strong,{children:`delta`}),` (rsync-style rolling checksum against the old block) can send only the changed bytes.`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-deduplication`,children:`Step 6: Deep dive: deduplication`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Content addressing`}),`: a block's ID is `,t.jsx(n.code,{children:`SHA-256(bytes)`}),`. Two identical blocks anywhere get the same ID and are stored once. Before uploading, the client asks `,t.jsx(n.code,{children:`blocks/check`}),` and skips blocks the server already has.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scope`}),`: dedup can be `,t.jsx(n.strong,{children:`per user`}),`, `,t.jsx(n.strong,{children:`per namespace`}),` or `,t.jsx(n.strong,{children:`global`}),`. Global dedup saves the most (the same popular installer or video uploaded by millions) but leaks information: if a "check" says a block exists, an attacker learns that someone has that file. It also enabled abuse in the past, when knowing a hash was enough to fetch a file.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Safe global dedup`}),`: never let a hash alone grant access. The client must actually `,t.jsx(n.strong,{children:`upload the bytes`}),` (or prove possession) before a block is linked to its account; the server can then dedupe silently on the storage side. Per-user or per-namespace dedup for the client-visible check, global dedup inside the block store, is a common compromise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Encryption interaction`}),`: if blocks are encrypted with per-user keys, identical content produces different ciphertext and global dedup disappears. Server-side encryption with keys managed by the service (encrypt after dedup) keeps dedup; end-to-end encrypted products give it up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reference counting`}),`: each block tracks how many blocklists reference it, or the system runs periodic mark-and-sweep over all live blocklists. Blocks with no references after the retention window are deleted.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-block-store-vs-metadata-database`,children:`Step 7: Deep dive: block store vs metadata database`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two very different stores: immutable blobs vs transactional metadata
flowchart LR
  subgraph Blocks["Block store · huge, simple"]
    BS[("Object storage · content-addressed")]
    EC["Erasure coding across zones"]
  end
  subgraph Meta["Metadata · smaller, transactional"]
    MDB[("Sharded SQL · by namespace")]
    JR["Journal per namespace"]
  end
  C(["Client"]) -- "PUT block by hash" --> BS
  C -- "commit blocklist" --> MDB
  MDB --> JR
  BS --> EC
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Property`}),t.jsx(n.th,{children:`Block store`}),t.jsx(n.th,{children:`Metadata database`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Size`}),t.jsx(n.td,{children:`Exabytes`}),t.jsx(n.td,{children:`Hundreds of TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Data shape`}),t.jsx(n.td,{children:`Opaque immutable blobs keyed by hash`}),t.jsx(n.td,{children:`Rows: paths, revisions, blocklists, ACLs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Writes`}),t.jsx(n.td,{children:`Write once, never update`}),t.jsx(n.td,{children:`Transactions, conditional updates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Read after write for a key is enough`}),t.jsx(n.td,{children:`Strong: atomic commits, ordered journal`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Technology`}),t.jsx(n.td,{children:`S3-style object storage, or Magic Pocket at Dropbox`}),t.jsx(n.td,{children:`Sharded MySQL or PostgreSQL, Spanner, or a store like Dropbox Edgestore`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scaling`}),t.jsx(n.td,{children:`Add disks and nodes, erasure coding`}),t.jsx(n.td,{children:`Shard by namespace ID`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write order matters`}),`: blocks are uploaded `,t.jsx(n.strong,{children:`first`}),`, the commit `,t.jsx(n.strong,{children:`second`}),`. The commit checks that every referenced block exists. So metadata never points at missing data, and a crashed upload leaves only orphan blocks that GC removes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability for blocks`}),` comes from erasure coding (for example data split into fragments plus parity across zones) rather than three full copies, which cuts storage cost sharply at exabyte scale. See `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`Object storage`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-high-level-architecture`,children:`Step 8: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Clients talk to block, metadata and notification services separately
flowchart LR
  subgraph Devices
    D1(["Laptop · sync client"])
    D2(["Phone"])
    WEB(["Web browser"])
  end
  subgraph Edge
    LB{{"Load balancers"}}
    CDN["CDN · shared links, previews"]
  end
  subgraph Services
    BLK["Block service · check, put, get"]
    META["Metadata service · commit, list"]
    NOTIF["Notification service · long poll"]
    SHARE["Sharing and ACL service"]
    PREV["Preview workers"]
  end
  subgraph Storage
    OBJ[("Block store · erasure coded")]
    BIDX[("Block index")]
    MDB[("Metadata DB · sharded by namespace")]
    CACHE[("Metadata cache")]
  end
  K[["Change events"]]
  D1 --> LB
  D2 --> LB
  WEB --> LB
  WEB --> CDN
  LB --> BLK
  LB --> META
  LB --> NOTIF
  BLK --> OBJ
  BLK --> BIDX
  META --> MDB
  META --> CACHE
  META --> SHARE
  MDB --> K
  K --> NOTIF
  K --> PREV
  PREV --> OBJ
  CDN --> BLK
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Block service`}),` handles hash checks, uploads (verifying hashes, compressing, encrypting) and downloads. It is stateless and scales with bandwidth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata service`}),` handles commits, listing, history, moves and deletes, with all ACL checks. It writes the journal and the latest-file view in one transaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notification service`}),` holds long-lived connections and tells devices "namespace X changed"; it carries no file data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Change events`}),` (from the metadata DB change stream) drive notifications, previews, search indexing and audit logs.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-key-flow-syncing-an-edited-file`,children:`Step 9: Key flow: syncing an edited file`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Laptop edits a file, phone receives it
sequenceDiagram
  participant L as Laptop client
  participant B as Block service
  participant M as Metadata service
  participant N as Notification service
  participant P as Phone client
  P->>N: long poll cursors ns_12 at 554300
  L->>L: file watcher sees change, chunk and hash
  L->>B: check 3 hashes
  B-->>L: missing d07e
  L->>B: PUT block d07e
  B-->>L: 201 stored
  L->>M: commit blocklist, parentRev r_881
  M->>M: verify blocks exist, append journal 554301
  M-->>L: rev r_902
  M->>N: ns_12 changed
  N-->>P: changed ns_12
  P->>M: list changes since 554300
  M-->>P: q3.xlsx r_902 with blocklist
  P->>B: GET missing blocks only
  P->>P: assemble file, atomic rename into place
`})}),`
`,t.jsx(l,{title:`Edit on laptop, appear on phone: dedup, commit, notify, pull`,height:400,nodes:[{id:`laptop`,label:`Laptop`,sub:`sync client`,x:9,y:25,kind:`client`},{id:`blk`,label:`Block service`,sub:`check, put, get`,x:36,y:15,kind:`service`},{id:`obj`,label:`Block store`,sub:`content-addressed`,x:66,y:12,kind:`db`},{id:`meta`,label:`Metadata service`,sub:`commit, journal`,x:36,y:72,kind:`service`},{id:`mdb`,label:`Metadata DB`,sub:`shard of ns_12`,x:66,y:88,kind:`db`},{id:`notif`,label:`Notification`,sub:`long poll`,x:66,y:50,kind:`service`},{id:`phone`,label:`Phone`,sub:`sync client`,x:91,y:30,kind:`client`}],steps:[{from:`laptop`,to:`laptop`,label:`chunk + SHA-256 q3.xlsx`,detail:`The file watcher notices the save. The client splits the 10 MB file into three blocks and hashes each. Only the last block actually changed.`},{from:`laptop`,to:`blk`,label:`check [9f2c, 41ab, d07e]`,detail:`The client asks which of these blocks the server is missing. Two already exist from the previous version, so they will not be sent again.`},{from:`laptop`,to:`blk`,label:`PUT block d07e`,detail:`Only the changed block is uploaded, compressed. The block service verifies the hash matches the bytes before accepting it.`},{from:`blk`,to:`obj`,label:`store d07e, erasure coded`,tone:`ok`,detail:`The block is written durably across zones and recorded in the block index. It is immutable from now on.`},{from:`laptop`,to:`meta`,label:`commit parentRev=r_881`,detail:`The client commits the new blocklist for /Reports/q3.xlsx, stating the revision it edited from.`},{from:`meta`,to:`mdb`,label:`append journal 554301, rev r_902`,tone:`ok`,detail:`In one transaction on the ns_12 shard: check that latest_rev is still r_881 and all blocks exist, append the journal entry and update the latest-file row.`},{from:`meta`,to:`notif`,label:`ns_12 changed`,detail:`A change event tells the notification service that namespace ns_12 has a new journal entry.`},{from:`notif`,to:`phone`,label:`long poll returns: ns_12`,detail:`The phone had a long poll open with its cursor. It returns immediately with the changed namespace, carrying no file data.`},{from:`phone`,to:`meta`,label:`list ns_12 since 554300`,tone:`ok`,detail:`The phone pulls the journal from its cursor, sees the new blocklist, downloads only the block it lacks (or nothing, if the file is on-demand), and updates its cursor.`}]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-the-sync-protocol`,children:`Step 10: Deep dive: the sync protocol`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Journal plus cursor`}),` is the core idea. Each namespace has an ordered, append-only journal. A device remembers, per namespace, the last `,t.jsx(n.code,{children:`journal_id`}),` it has applied. "What changed?" is always `,t.jsx(n.code,{children:`list since cursor`}),`, which is cheap, resumable and never misses a change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notifications are hints, not data.`}),` The long poll (or WebSocket) only says "namespace X changed". The device then pulls the journal. A lost notification is harmless because the next poll or a periodic list catches up.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Long polling`}),` suits this well: the client sends its cursors and the server holds the request for up to about 60 seconds; it returns early on a change. It works through proxies and is cheap per connection on an event-loop server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client state`}),`: the client tracks three trees: `,t.jsx(n.strong,{children:`remote`}),` (what the server says), `,t.jsx(n.strong,{children:`local`}),` (what is on disk) and `,t.jsx(n.strong,{children:`synced`}),` (the last state both agreed on). Comparing them tells it whether a difference is a local change to upload, a remote change to download, or a conflict. Dropbox described this three-tree model when it rewrote its sync engine (Nucleus) in Rust.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atomic local apply`}),`: download blocks to a temp file, verify hashes, then atomically rename into place, so a half-written file never appears.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ordering and moves`}),`: apply journal entries in order. Moves and renames are their own operations so a renamed 10 GB folder is not re-downloaded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LAN sync`}),`: devices on the same network can fetch blocks from each other by hash, saving internet bandwidth (Dropbox offers this).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Selective and on-demand sync`}),`: the client may keep only placeholders and fetch blocks when a file is opened.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-conflicts`,children:`Step 11: Deep dive: conflicts`}),`
`,t.jsxs(n.p,{children:[`Two devices edit `,t.jsx(n.code,{children:`q3.xlsx`}),` from `,t.jsx(n.code,{children:`r_881`}),` while one is offline.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Device A commits first with `,t.jsx(n.code,{children:`parentRev = r_881`}),` and gets `,t.jsx(n.code,{children:`r_902`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Device B commits with `,t.jsx(n.code,{children:`parentRev = r_881`}),`. The server's latest is `,t.jsx(n.code,{children:`r_902`}),`, so the conditional commit fails with `,t.jsx(n.strong,{children:`409`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Device B downloads `,t.jsx(n.code,{children:`r_902`}),` as the main file and saves its own version as `,t.jsx(n.strong,{children:t.jsx(n.code,{children:`q3 (Bob's conflicted copy 2026-12-31).xlsx`})}),`, then commits that as a new file.`]}),`
`,t.jsx(n.li,{children:`Both versions are preserved; the user merges them.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`Why not merge automatically? A sync service does not understand the formats of arbitrary binary files, and a wrong automatic merge silently corrupts data. `,t.jsx(n.strong,{children:`Never lose a write`}),` is the rule, so keep both and let the human decide. Folder-level conflicts (both devices create the same path, one deletes a folder the other edits) follow similar rules: deletes lose to edits, and same-path creates get renamed.`]}),`
`,t.jsxs(n.p,{children:[`This is `,t.jsx(n.strong,{children:`optimistic concurrency control`}),`: no locks, a version check at commit time. See `,t.jsx(n.a,{href:`#/foundations/consistency-models`,children:`Consistency models`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-12-sharing-permissions-and-links`,children:`Step 12: Sharing, permissions and links`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`shared folder is a namespace`}),` with members and roles. Each member has a `,t.jsx(n.strong,{children:`mount`}),` placing it at some path in their own tree; the content is stored and journaled once.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every request checks access`}),`: metadata reads and writes check the member role; block downloads check that the block belongs to a file the requester can read (the block service gets a short-lived signed grant from the metadata service, never access by hash alone).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared links`}),` are random, unguessable tokens mapped to a namespace and path, with optional expiry, password and download limits. Popular public links are served through the `,t.jsx(n.strong,{children:`CDN`}),` with signed URLs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revoking access`}),` removes the member row; the next sync shows the folder gone on their devices, and new block grants are refused.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Team spaces`}),` for businesses add admin policies, audit logs and legal holds on top of the same model.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-versioning-deletes-and-garbage-collection`,children:`Step 13: Versioning, deletes and garbage collection`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Every commit is a version.`}),` The journal keeps old revisions with their blocklists, so restoring is a new commit that points at an old blocklist: no data copy, just metadata.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deleted files`}),` are journal entries with `,t.jsx(n.code,{children:`deleted = true`}),`; they can be restored until the retention window passes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Retention`}),`: after the window (for example 30 days on basic plans, longer on paid ones), old revisions are pruned from the journal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Garbage collection`}),` of blocks: decrement reference counts when revisions are pruned, or run a periodic mark-and-sweep over all live blocklists. A block becomes deletable only after a grace period, because a client may be in the middle of uploading a commit that references it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compliance`}),`: legal holds pause pruning for specific namespaces; account deletion must eventually delete blocks that only that account referenced.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`storage-and-sharding`,children:`Storage and sharding`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata`}),` is sharded by `,t.jsx(n.strong,{children:`namespace ID`}),`. All of a namespace's journal and files live on one shard, so a commit is a single-shard transaction and the journal has one total order. A user's root namespace plus their shared namespaces may live on different shards; the client syncs each independently with its own cursor. See `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database sharding`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Huge namespaces`}),` (a company-wide shared folder with millions of files) can become hot shards; give them dedicated capacity, and keep journals compact.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Block store`}),` is partitioned by hash, which spreads load uniformly by construction (`,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`consistent hashing`}),` or a placement service). Erasure coding across zones gives durability at about 1.5x overhead instead of 3x.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cold data`}),` (blocks not read for months) moves to denser, cheaper storage tiers.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`caching`,children:`Caching`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`What`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blocks`}),t.jsx(n.td,{children:`Client local cache, LAN peers, CDN for shared links`}),t.jsx(n.td,{children:`Avoid re-downloading content the device or network already has`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block existence (hash index)`}),t.jsx(n.td,{children:`In-memory filter or cache in front of the block index`}),t.jsx(n.td,{children:`Every upload starts with a check`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latest file state and folder listings`}),t.jsx(n.td,{children:`Metadata cache, invalidated by commits`}),t.jsx(n.td,{children:`Web and mobile browse folders constantly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ACLs and mounts`}),t.jsx(n.td,{children:`Metadata service cache with short TTL plus invalidation`}),t.jsx(n.td,{children:`Checked on every request`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Previews and thumbnails`}),t.jsx(n.td,{children:`Object storage plus CDN`}),t.jsx(n.td,{children:`Generated once by workers, read many times`})]})]})]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bottleneck`}),t.jsx(n.th,{children:`Why it hurts`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload bandwidth`}),t.jsx(n.td,{children:`About 12 GB/s average`}),t.jsx(n.td,{children:`Dedup, delta sync, compression, parallel block uploads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Notification connections`}),t.jsx(n.td,{children:`About 150M open`}),t.jsx(n.td,{children:`Event-loop servers, long poll with jitter, hints only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata write rate`}),t.jsx(n.td,{children:`About 40K commits per second at peak`}),t.jsx(n.td,{children:`Shard by namespace, small transactions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot shared namespace`}),t.jsx(n.td,{children:`One shard takes all writes and reads`}),t.jsx(n.td,{children:`Dedicated shards, caching listings, rate limits per namespace`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Large file uploads`}),t.jsx(n.td,{children:`Tens of GB over flaky networks`}),t.jsx(n.td,{children:`Per-block resumable uploads, retry only failed blocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Reconnect storms`}),t.jsx(n.td,{children:`Notification server restart`}),t.jsx(n.td,{children:`Clients back off with jitter, resume from cursors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Garbage collection`}),t.jsx(n.td,{children:`Billions of blocks to scan`}),t.jsx(n.td,{children:`Incremental refcounts plus periodic sweep, grace periods`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Upload interrupted mid-file`}),t.jsx(n.td,{children:`Partial data`}),t.jsx(n.td,{children:`Blocks are independent; resume by re-checking hashes; commit only after all blocks exist`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Commit after blocks lost to GC`}),t.jsx(n.td,{children:`Metadata points at missing blocks`}),t.jsx(n.td,{children:`Commit verifies block existence; GC grace period; refcount updates in the commit transaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent edits`}),t.jsx(n.td,{children:`Overwritten work`}),t.jsx(n.td,{children:`Conditional commit on parentRev, conflicted copy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lost notification`}),t.jsx(n.td,{children:`Device does not sync promptly`}),t.jsx(n.td,{children:`Notifications are hints; periodic list since cursor catches up`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata shard down`}),t.jsx(n.td,{children:`Some namespaces cannot commit`}),t.jsx(n.td,{children:`Replicated shard with automatic failover; clients queue changes locally`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Corrupted block on disk`}),t.jsx(n.td,{children:`Wrong file contents`}),t.jsx(n.td,{children:`Hash verified on read and by background scrubbing; rebuild from erasure-coded fragments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client bug deletes files locally`}),t.jsx(n.td,{children:`Deletes propagate everywhere`}),t.jsx(n.td,{children:`Version history and deleted-file restore; mass-delete detection and confirmation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash collision`}),t.jsx(n.td,{children:`Two different blocks with the same ID`}),t.jsx(n.td,{children:`Practically impossible with SHA-256; optionally also compare size`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chunking`}),t.jsx(n.td,{children:`Fixed 4 MB blocks`}),t.jsx(n.td,{children:`CDC dedups better after insertions but costs CPU and complexity`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block identity`}),t.jsx(n.td,{children:`Content hash`}),t.jsx(n.td,{children:`Random IDs lose dedup and idempotent uploads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage split`}),t.jsx(n.td,{children:`Object store for blocks, SQL for metadata`}),t.jsx(n.td,{children:`One store cannot be both exabyte-cheap and transactional`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Change discovery`}),t.jsx(n.td,{children:`Journal with cursors plus long-poll hints`}),t.jsx(n.td,{children:`Full tree diffing on every sync is too slow at scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency`}),t.jsx(n.td,{children:`Optimistic commit with conflicted copies`}),t.jsx(n.td,{children:`Locks fail offline; automatic merges corrupt binary files`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dedup scope`}),t.jsx(n.td,{children:`Server-side global, client-visible per user`}),t.jsx(n.td,{children:`Client-visible global dedup leaks file existence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Durability`}),t.jsx(n.td,{children:`Erasure coding across zones`}),t.jsx(n.td,{children:`Triple replication costs about 2x more storage`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sharding`}),t.jsx(n.td,{children:`By namespace`}),t.jsx(n.td,{children:`By user splits shared folders across shards`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Only changed blocks travel, so edits to large files sync fast`,`Content addressing makes uploads idempotent and enables dedup`,`Metadata never points at missing data because blocks are written first`,`Journals with cursors make sync resumable and impossible to miss changes`,`Version history and restore are cheap metadata operations`],cons:[`Fixed-size blocks re-upload a lot after insertions near the start of a file`,`Conflicted copies push merging onto users`,`Garbage collection of shared, deduplicated blocks is complex and must be very careful`,`Global dedup raises privacy questions and clashes with end-to-end encryption`,`Huge shared namespaces create hot metadata shards`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dropbox`}),` splits files into `,t.jsx(n.strong,{children:`4 MB blocks`}),` hashed with `,t.jsx(n.strong,{children:`SHA-256`}),`; its public API exposes a content hash built the same way. In 2016 it described moving most user data from Amazon S3 into `,t.jsx(n.strong,{children:`Magic Pocket`}),`, its own exabyte-scale block storage system with erasure coding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dropbox Edgestore`}),` is its metadata store built on top of sharded MySQL, and in 2020 Dropbox described rewriting its desktop sync engine, `,t.jsx(n.strong,{children:`Nucleus`}),`, in Rust around a model of remote, local and synced trees.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dropbox Broccoli`}),` (2020) is a modified Brotli compression format that lets blocks be compressed in parallel and concatenated, reducing upload bandwidth.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`rsync`}),` introduced the rolling checksum approach for sending only changed parts of a file; `,t.jsx(n.strong,{children:`LBFS`}),` (2001) introduced content-defined chunking for network file systems, now used by backup tools such as `,t.jsx(n.strong,{children:`restic`}),` and `,t.jsx(n.strong,{children:`Borg`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Drive, OneDrive and iCloud Drive`}),` follow the same broad split of blob storage plus a metadata service, with on-demand placeholder files on desktops.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OS-level cloud file APIs`}),`: Dropbox moved its macOS app to Apple's `,t.jsx(n.strong,{children:`File Provider`}),` framework, placing files under the system CloudStorage location, and OneDrive uses the `,t.jsx(n.strong,{children:`Windows Cloud Files API`}),` for Files On-Demand. Sync clients increasingly let the OS manage placeholders and hydration.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FastCDC`}),` and its successors made content-defined chunking fast enough to be a default in modern backup and dedup systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High-density drives`}),`: Dropbox has written about using SMR (shingled magnetic recording) drives in Magic Pocket to lower cost per terabyte for immutable block data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client-side encryption options`}),` are spreading in consumer cloud storage (for example Apple's Advanced Data Protection for iCloud, launched in 2022), trading server-side features such as global dedup and previews for privacy.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`library of identical pages`}),`. Every book (file) is cut into pages (blocks), and each page is filed under a fingerprint of its text. If two books share a page, the library keeps one copy. A book itself is just an index card listing page fingerprints in order (blocklist), kept in a card catalogue with a numbered ledger of every change (journal). When you revise a book, you bring only the new pages and a new index card. Branch libraries (your other devices) get a short phone call saying "shelf 12 changed" (notification) and then read the ledger from where they left off. If two people revised the same book from the same edition, the library keeps both index cards and labels one "conflicted copy".`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why split files into blocks instead of storing whole files?`,children:t.jsxs(n.p,{children:[`Blocks make uploads `,t.jsx(n.strong,{children:`resumable`}),` (retry only the failed block), `,t.jsx(n.strong,{children:`parallel`}),` (several blocks at once), `,t.jsx(n.strong,{children:`deduplicated`}),` (identical blocks stored once) and `,t.jsx(n.strong,{children:`incremental`}),` (when a file changes, only changed blocks are uploaded). They also bound the size of each request and let the block store spread data evenly by hash. The cost is more metadata: each file version becomes a list of block hashes.`]})}),`
`,t.jsx(c,{q:`What is content-defined chunking and when is it better than fixed-size blocks?`,children:t.jsxs(n.p,{children:[`Fixed-size chunking cuts every N bytes, so inserting one byte near the start shifts every later boundary and changes every block hash. `,t.jsx(n.strong,{children:`Content-defined chunking`}),` slides a rolling hash over the data and cuts wherever the hash matches a pattern, so boundaries depend on local content; after an insertion they re-align and only nearby chunks change. It is better for files edited by insertion (text, archives, backups of similar data) and for dedup across similar files. It costs CPU and produces variable chunk sizes that need min and max limits. Fixed blocks remain simpler and work well for in-place edits and appends.`]})}),`
`,t.jsx(c,{q:`How does deduplication work, and what are its security risks?`,children:t.jsxs(n.p,{children:[`Each block is named by its SHA-256 hash. Before uploading, the client sends hashes and uploads only those the server lacks; identical content anywhere is stored once. The risk with `,t.jsx(n.strong,{children:`global, client-visible`}),` dedup is information leakage (a fast upload reveals that someone already has that file) and the possibility that a hash alone grants access to content. Mitigations: never grant access by hash, require the client to upload the bytes or prove possession, keep client-visible dedup per user or namespace and do global dedup silently inside the block store. Per-user encryption keys remove cross-user dedup entirely.`]})}),`
`,t.jsx(c,{q:`Why separate the block store from the metadata database?`,children:t.jsxs(n.p,{children:[`They have opposite needs. Blocks are `,t.jsx(n.strong,{children:`exabytes of immutable blobs`}),` that need cheap, durable storage and simple key lookups, ideal for object storage with erasure coding. Metadata is `,t.jsx(n.strong,{children:`much smaller but transactional`}),`: atomic commits, ordered journals, conditional updates for conflicts, ACL checks and listings, ideal for a sharded relational database. Keeping them apart lets each scale on its own. Upload blocks first and commit metadata second, verifying all blocks exist, so metadata never references missing data.`]})}),`
`,t.jsx(c,{q:`How does a device find out that something changed, and what does it download?`,children:t.jsxs(n.p,{children:[`Each namespace has an append-only `,t.jsx(n.strong,{children:`journal`}),`; each device keeps a `,t.jsx(n.strong,{children:`cursor`}),` per namespace. The device holds a `,t.jsx(n.strong,{children:`long poll`}),` to the notification service with its cursors; when a commit lands, the service returns "namespace X changed" (a hint, no data). The device calls `,t.jsx(n.code,{children:`list changes since cursor`}),`, gets the new journal entries with blocklists, downloads only blocks it does not already have, assembles files in a temp location, verifies hashes, renames them into place and advances its cursor. A lost notification is harmless because the cursor-based list always catches up.`]})}),`
`,t.jsx(c,{q:`Two devices edited the same file offline. What happens?`,children:t.jsxs(n.p,{children:[`Both commits carry `,t.jsx(n.code,{children:`parentRev`}),`, the version they started from. The first commit succeeds and becomes the new latest revision. The second fails the conditional check with a conflict. That device downloads the winner as the main file and saves its own version as a `,t.jsx(n.strong,{children:`conflicted copy`}),` with the device or user name and date, uploaded as a separate file. No write is lost; the user merges. Automatic merging is avoided because the service does not understand arbitrary binary formats and a bad merge silently corrupts data.`]})}),`
`,t.jsx(c,{q:`How do you implement sharing so a shared folder syncs for everyone?`,children:t.jsxs(n.p,{children:[`Make a shared folder its own `,t.jsx(n.strong,{children:`namespace`}),` with a member list and roles. Each member gets a `,t.jsx(n.strong,{children:`mount`}),` that places the namespace at a path in their tree. The namespace has one journal, so a change by any member is written once and every member's devices sync it with their own cursor on that namespace. Access is checked on every metadata call and block download (via short-lived grants from the metadata service). Removing a member deletes the mount and membership, and their devices remove the folder on next sync. Shared links are random tokens mapped to a path with expiry and optional password, served via CDN for popular files.`]})}),`
`,t.jsx(c,{q:`How do you implement version history and safely delete old data?`,children:t.jsxs(n.p,{children:[`Every commit appends a journal entry with its blocklist, so each version is just metadata pointing at immutable blocks. Restore is a new commit pointing at an old blocklist. Deletes are journal entries with a deleted flag, restorable until the retention window ends. When old revisions are pruned, block reference counts are decremented (or a periodic mark-and-sweep finds unreferenced blocks), and blocks are removed only after a `,t.jsx(n.strong,{children:`grace period`}),`, because an in-flight commit might reference a block that looks unreferenced. Legal holds pause pruning.`]})}),`
`,t.jsx(c,{q:`How would you upload a 20 GB file over an unreliable connection?`,children:t.jsx(n.p,{children:`Chunk and hash it locally, ask the server which blocks are missing, then upload missing blocks in parallel, each as an independent, idempotent request keyed by its hash. If the connection drops, re-run the check and upload only what is still missing. Throttle bandwidth to keep the device usable. Commit the blocklist only after all blocks are stored; the server verifies they exist. Until the commit, other devices see the old version, so a half-uploaded file never appears anywhere.`})}),`
`,t.jsx(c,{q:`How do you shard the metadata, and what goes wrong with very large shared folders?`,children:t.jsxs(n.p,{children:[`Shard by `,t.jsx(n.strong,{children:`namespace ID`}),`, so one namespace's journal and file rows live on one shard and every commit is a single-shard transaction with one total order. Users with several shared folders simply sync several namespaces, possibly on different shards. The problem case is a huge, busy namespace (a company-wide folder with millions of files and thousands of members): it becomes a hot shard for writes, listings and notifications. Mitigations are dedicated shard capacity, caching folder listings, per-namespace rate limits, paginated listings and, in extreme cases, splitting the folder into several namespaces.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Dropbox = `,t.jsx(n.strong,{children:`content-addressed blocks in a cheap durable store, plus a transactional metadata journal per namespace`}),`. In interviews: chunk files (fixed 4 MB, or content-defined to survive insertions), hash blocks and upload only missing ones, upload blocks before committing the blocklist, commit with a parent revision for optimistic concurrency and conflicted copies, sync with journals, cursors and long-poll hints, model shared folders as namespaces, get versioning almost free from the journal, and garbage-collect unreferenced blocks carefully with a grace period.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};