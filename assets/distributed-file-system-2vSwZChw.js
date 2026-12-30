import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Distributed File System (GFS/HDFS)`,summary:`A system design walkthrough for a GFS or HDFS style distributed file system: master metadata, chunk servers, large chunks, replication and rack-aware placement, leases and record append, heartbeats and re-replication, the single-master bottleneck, federation and erasure coding.`,level:`Advanced`,tags:[`HLD`,`distributed file system`,`GFS`,`HDFS`,`NameNode`,`chunk servers`,`replication`,`leases`,`erasure coding`,`federation`],order:31};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A GFS or HDFS style file system stores `,t.jsx(n.strong,{children:`petabytes of huge files`}),` across thousands of commodity machines that fail every day. It splits files into `,t.jsx(n.strong,{children:`large chunks`}),` (64 MB in GFS, 128 MB by default in HDFS), stores each chunk `,t.jsx(n.strong,{children:`three times on different racks`}),`, and keeps all `,t.jsx(n.strong,{children:`metadata in memory on a single master`}),` (the NameNode). Clients ask the master `,t.jsx(n.strong,{children:`where`}),` data is, then read and write `,t.jsx(n.strong,{children:`directly to chunk servers`}),`, so the master is never on the data path. Writes are ordered by a `,t.jsx(n.strong,{children:`lease`}),` granted to a primary replica, failures are detected by `,t.jsx(n.strong,{children:`heartbeats`}),` and repaired by `,t.jsx(n.strong,{children:`re-replication`}),`, and at very large scale the single master is split by `,t.jsx(n.strong,{children:`federation`}),` while cold data moves to `,t.jsx(n.strong,{children:`erasure coding`}),` to cut storage overhead from 3x to about 1.5x.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`distributed file system (DFS)`}),` presents a single file namespace (directories, files, permissions) while storing the bytes across many machines. The `,t.jsx(n.strong,{children:`Google File System`}),` (GFS, described in a 2003 paper) and its open-source descendant `,t.jsx(n.strong,{children:`HDFS`}),` (the Hadoop Distributed File System) were designed for a specific workload: very large files, mostly `,t.jsx(n.strong,{children:`sequential reads`}),` and `,t.jsx(n.strong,{children:`appends`}),`, high aggregate throughput for batch jobs such as MapReduce, and hardware where component failure is normal rather than exceptional.`]}),`
`,t.jsxs(n.p,{children:[`This is different from `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`}),` such as S3, which has a flat key space and whole-object PUTs, and from a sync product like `,t.jsx(n.a,{href:`#/hld-case-studies/dropbox`,children:`Dropbox`}),`, which is about small files and user devices.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Hierarchical namespace: create, delete, rename files and directories; list directories; permissions.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write`}),` large files, typically written once; `,t.jsx(n.strong,{children:`append`}),` to existing files (logs, outputs of many producers).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read`}),` files sequentially at high throughput, plus occasional random reads.`]}),`
`,t.jsxs(n.li,{children:[`Expose `,t.jsx(n.strong,{children:`block locations`}),` so compute (MapReduce, Spark) can run next to the data.`]}),`
`,t.jsx(n.li,{children:`Snapshots of directories (nice to have).`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: no data loss when disks, machines or a whole rack fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High aggregate throughput`}),` over low latency: hundreds of GB/s across the cluster matter more than single-request milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: tens of petabytes, thousands of nodes, hundreds of millions of files.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance as the normal case`}),`: with thousands of disks, some fail every day; recovery must be automatic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commodity hardware`}),`, no expensive RAID or SAN.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`POSIX compliance in full (GFS and HDFS relax it deliberately).`}),`
`,t.jsx(n.li,{children:`Low-latency small-file workloads and in-place random writes (HDFS does not support writing in the middle of a file at all).`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 50 PB of logical data, 128 MB blocks, 3x replication, nodes with 12 disks of 8 TB, average file size 500 MB but with a long tail of small files.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw capacity`}),t.jsx(n.td,{children:`50 PB x 3`}),t.jsx(n.td,{children:`150 PB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Disks`}),t.jsx(n.td,{children:`150 PB / 8 TB`}),t.jsx(n.td,{children:`about 19K disks, about 1,600 nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Blocks`}),t.jsx(n.td,{children:`50 PB / 128 MB`}),t.jsx(n.td,{children:`about 400M blocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Files`}),t.jsx(n.td,{children:`50 PB / 500 MB`}),t.jsx(n.td,{children:`about 100M files`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Master memory`}),t.jsx(n.td,{children:`roughly 150 bytes per file, directory or block object`}),t.jsx(n.td,{children:`(100M + 400M) x 150 B, about 75 GB of heap`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Daily disk failures`}),t.jsx(n.td,{children:`19K disks x 2% annual failure / 365`}),t.jsx(n.td,{children:`about 1 disk per day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Re-replication on node loss`}),t.jsx(n.td,{children:`96 TB node, spread across 1,600 nodes`}),t.jsx(n.td,{children:`each node copies about 60 GB, minutes not hours`})]})]})]}),`
`,t.jsx(o,{items:[{value:`64-128 MB`,label:`chunk or block size (GFS, HDFS default)`},{value:`3x`,label:`default replication factor`},{value:`~150 B`,label:`master memory per file or block object (HDFS rule of thumb)`},{value:`~1.5x`,label:`storage overhead with RS(6,3) erasure coding`},{value:`3 s`,label:`HDFS default DataNode heartbeat interval`}]}),`
`,t.jsxs(n.p,{children:[`The estimates show the two pressure points: `,t.jsx(n.strong,{children:`master memory`}),` scales with the number of files and blocks (not bytes), and `,t.jsx(n.strong,{children:`failures are daily`}),`, so repair must be automatic and parallel.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsxs(n.p,{children:[`The client library exposes a file-like interface; under it are two kinds of RPC: `,t.jsx(n.strong,{children:`metadata RPCs to the master`}),` and `,t.jsx(n.strong,{children:`data RPCs to chunk servers`}),`.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Client-facing API (HDFS FileSystem style)
FSDataOutputStream create(Path p, short replication, long blockSize);
FSDataOutputStream append(Path p);
FSDataInputStream  open(Path p);
boolean            rename(Path src, Path dst);
boolean            delete(Path p, boolean recursive);
FileStatus[]       listStatus(Path dir);
BlockLocation[]    getFileBlockLocations(Path p, long start, long len);

// Internal RPCs
// client -> master : getBlockLocations(path, offset, len), addBlock(path), complete(path)
// client -> chunk  : readBlock(blockId, offset, len), writeBlock(blockId, pipeline, data)
// chunk  -> master : heartbeat(capacity, used, load), blockReport(list of blocks)
// master -> chunk  : commands piggybacked on heartbeat replies: replicate, delete, recover
`})}),`
`,t.jsxs(n.p,{children:[`The key design rule: `,t.jsx(n.strong,{children:`the master hands out locations and leases; bytes never flow through it.`})]}),`
`,t.jsx(n.h2,{id:`step-4-data-model-master-metadata`,children:`Step 4: Data model (master metadata)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`classDiagram
  class Namespace {
    +INode root
    +lookup(path)
    +mkdir(path)
    +rename(src, dst)
  }
  class INodeFile {
    +string name
    +short replication
    +long blockSize
    +List~BlockId~ blocks
    +string owner
    +long mtime
  }
  class INodeDirectory {
    +string name
    +List~INode~ children
  }
  class BlockInfo {
    +long blockId
    +long generationStamp
    +long numBytes
    +List~DataNode~ locations
  }
  class DataNode {
    +string id
    +string rack
    +long capacity
    +long lastHeartbeat
  }
  Namespace --> INodeDirectory
  INodeDirectory --> INodeFile
  INodeFile --> BlockInfo
  BlockInfo --> DataNode
`})}),`
`,t.jsx(n.p,{children:`The master keeps three kinds of state, all in RAM:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`State`}),t.jsx(n.th,{children:`Persisted?`}),t.jsx(n.th,{children:`How`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Namespace (directory tree, file attributes)`}),t.jsx(n.td,{children:`Yes`}),t.jsxs(n.td,{children:[`Write-ahead `,t.jsx(n.strong,{children:`edit log`}),` plus periodic `,t.jsx(n.strong,{children:`checkpoint`}),` (fsimage in HDFS)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`File to block mapping`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Same edit log and checkpoint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Block to replica locations`}),t.jsx(n.td,{children:t.jsx(n.strong,{children:`No`})}),t.jsxs(n.td,{children:[`Rebuilt from `,t.jsx(n.strong,{children:`block reports`}),` sent by chunk servers at start-up and periodically`]})]})]})]}),`
`,t.jsx(n.p,{children:`Not persisting replica locations is a clever simplification from GFS: chunk servers are the source of truth for what they hold, so the master never has to keep the two in sync across failures.`}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`generation stamp`}),` (chunk version number in GFS) is incremented whenever a new lease or pipeline recovery happens, so a replica that missed writes while its server was down is detected as `,t.jsx(n.strong,{children:`stale`}),` and garbage collected.`]}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  C["Client library"]
  subgraph Master["Metadata tier"]
    NN["Active NameNode · namespace in RAM"]
    SB["Standby NameNode"]
    JN[("Journal quorum · edit log")]
    ZK["ZooKeeper · failover"]
  end
  subgraph R1["Rack 1"]
    D1["DataNode"]
    D2["DataNode"]
  end
  subgraph R2["Rack 2"]
    D3["DataNode"]
    D4["DataNode"]
  end
  C -- "metadata RPC" --> NN
  NN --> JN
  JN --> SB
  ZK -.-> NN
  ZK -.-> SB
  C == "data read or write" ==> D1
  D1 == "pipeline" ==> D3
  D3 == "pipeline" ==> D4
  D1 -. "heartbeat, block report" .-> NN
  D3 -. "heartbeat, block report" .-> NN
  D4 -. "heartbeat, block report" .-> SB
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Master / NameNode`}),`: namespace, file-to-block map, block placement, leases, replication management. Single active instance per namespace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Chunk servers / DataNodes`}),`: store blocks as ordinary files on local disks, with checksums. Serve reads and writes directly to clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client library`}),`: caches metadata and block locations, splits files into blocks, runs the write pipeline, retries on other replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HA`}),`: HDFS runs an active and a standby NameNode sharing the edit log through a `,t.jsx(n.strong,{children:`quorum of JournalNodes`}),` (a majority must acknowledge each edit), with ZooKeeper-based failover. DataNodes report to both so the standby is warm.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-why-large-chunks`,children:`Step 6: Deep dive: why large chunks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Effect`}),t.jsx(n.th,{children:`Large chunks (64-128 MB)`}),t.jsx(n.th,{children:`Small blocks (4 KB, like a local FS)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Master metadata`}),t.jsx(n.td,{children:`Few blocks per file, fits in RAM`}),t.jsx(n.td,{children:`Billions of blocks, impossible on one master`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client to master traffic`}),t.jsx(n.td,{children:`One location lookup covers a lot of data`}),t.jsx(n.td,{children:`Constant lookups`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sequential throughput`}),t.jsx(n.td,{children:`Long streaming reads, persistent TCP connections`}),t.jsx(n.td,{children:`Seeks and per-request overhead dominate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Small files`}),t.jsx(n.td,{children:`Each still costs a whole metadata object; tail of small files is the classic HDFS problem`}),t.jsx(n.td,{children:`Fine`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot spots`}),t.jsx(n.td,{children:`A popular small file lives on only 3 servers`}),t.jsx(n.td,{children:`Spread more naturally`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Space is not wasted by large chunks: a 10 MB file uses 10 MB on disk, because the chunk is a normal file on the chunk server that is only as long as its data. The cost of small files is `,t.jsx(n.strong,{children:`metadata objects`}),`, not disk.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Small file problem`}),` fixes: pack small files into container formats (HAR files, SequenceFiles, Parquet), or keep them in a different system. For hot small files (GFS noted executables being read by hundreds of machines), raise their replication factor.`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-replication-and-placement`,children:`Step 7: Deep dive: replication and placement`}),`
`,t.jsx(n.p,{children:`Default HDFS placement for 3 replicas (rack-aware):`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`First replica on the `,t.jsx(n.strong,{children:`writer's node`}),` if it is a DataNode, otherwise a random node.`]}),`
`,t.jsxs(n.li,{children:[`Second replica on a node in a `,t.jsx(n.strong,{children:`different rack`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Third replica on a `,t.jsx(n.strong,{children:`different node in the same rack as the second`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`This survives the loss of a whole rack (top-of-rack switch or power), while sending only one copy across the core network per write. GFS placed replicas across racks for the same reasons.`}),`
`,t.jsxs(n.p,{children:[`The master also balances `,t.jsx(n.strong,{children:`disk utilisation`}),`, avoids nodes with many recent writes (new chunks attract reads soon), and runs a `,t.jsx(n.strong,{children:`balancer`}),` that moves blocks from full to empty nodes in the background.`]}),`
`,t.jsx(n.h3,{id:`heartbeats-and-re-replication`,children:`Heartbeats and re-replication`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Chunk servers send `,t.jsx(n.strong,{children:`heartbeats`}),` (HDFS default every 3 seconds) with capacity and load. The master piggybacks commands on the replies.`]}),`
`,t.jsxs(n.li,{children:[`If heartbeats stop for long enough (HDFS default is about 10 minutes and 30 seconds), the node is declared `,t.jsx(n.strong,{children:`dead`}),`, and every block it held becomes `,t.jsx(n.strong,{children:`under-replicated`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The master keeps a `,t.jsx(n.strong,{children:`priority queue`}),` of under-replicated blocks: a block with one live replica left goes ahead of one with two.`]}),`
`,t.jsxs(n.li,{children:[`Repairs are `,t.jsx(n.strong,{children:`throttled`}),` so recovery traffic does not starve user jobs, but parallel across the cluster: hundreds of nodes each copy a little, so a node's data is restored quickly.`]}),`
`,t.jsxs(n.li,{children:[`The timeout is deliberately long: a node that reboots in two minutes should not trigger copying terabytes. A short timeout causes `,t.jsx(n.strong,{children:`replication storms`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Block reports`}),` (full lists of blocks per node, sent periodically) reconcile the master's view and reveal `,t.jsx(n.strong,{children:`over-replicated`}),` blocks to delete and orphaned blocks to garbage collect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Checksums`}),`: chunk servers store a checksum per small piece (GFS used 32 KB blocks with 32-bit checksums; HDFS checksums every 512 bytes by default) and verify on every read. A corrupt replica is reported, deleted, and re-replicated from a good copy. A background scanner checks idle data too.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Healthy: 3 live replicas
  Healthy --> UnderReplicated: node dead or corrupt replica
  UnderReplicated --> Replicating: scheduled by priority
  Replicating --> Healthy: new copy verified
  UnderReplicated --> Critical: only 1 replica left
  Critical --> Replicating: highest priority
  Critical --> Missing: last replica lost
  Healthy --> OverReplicated: dead node returns
  OverReplicated --> Healthy: extra copy deleted
  Missing --> [*]
`})}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-leases-write-pipeline-and-record-append`,children:`Step 8: Deep dive: leases, write pipeline and record append`}),`
`,t.jsx(n.h3,{id:`leases-and-the-primary`,children:`Leases and the primary`}),`
`,t.jsxs(n.p,{children:[`For each chunk being mutated, the master grants a `,t.jsx(n.strong,{children:`lease`}),` (60 seconds in GFS, renewable via heartbeats) to one replica, the `,t.jsx(n.strong,{children:`primary`}),`. The primary picks a `,t.jsx(n.strong,{children:`serial order`}),` for all mutations to that chunk; the secondaries apply them in the same order. The master is involved only once per lease, not per write. If the primary dies, the master waits for the lease to expire before granting a new one, which prevents two primaries.`]}),`
`,t.jsxs(n.p,{children:[`HDFS uses a related but different idea: a `,t.jsx(n.strong,{children:`single-writer lease per file`}),` held by the client, and a pipeline of DataNodes per block. Only one client can write to a file at a time.`]}),`
`,t.jsx(n.h3,{id:`data-flow-separated-from-control-flow`,children:`Data flow separated from control flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant M as Master
  participant P as Primary
  participant S1 as Secondary A
  participant S2 as Secondary B
  C->>M: who holds lease for chunk 42
  M-->>C: primary P, secondaries A and B
  C->>P: push data
  P->>S1: forward data in pipeline
  S1->>S2: forward data in pipeline
  Note over P,S2: data buffered, not yet applied
  C->>P: write request, apply data
  P->>P: assign serial number and apply
  P->>S1: apply in serial order
  P->>S2: apply in serial order
  S1-->>P: done
  S2-->>P: done
  P-->>C: success
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data is pushed along a chain`}),` of chunk servers, each forwarding to the next nearest one as soon as bytes arrive. Every machine's full outbound bandwidth is used and the transfer is pipelined, so the time to push B bytes to R replicas is roughly B divided by bandwidth plus R times the per-hop latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Control`}),` (the actual "apply" with a serial number) goes from the primary to the secondaries.`]}),`
`,t.jsxs(n.li,{children:[`If any replica fails, the client gets an error and retries. The region may be `,t.jsx(n.strong,{children:`inconsistent`}),` across replicas until the retry succeeds, which is part of GFS's relaxed consistency.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`record-append`,children:`Record append`}),`
`,t.jsxs(n.p,{children:[`Many producers appending to one file (for example logs or merge outputs) is a core GFS workload. With `,t.jsx(n.strong,{children:`record append`}),`, the client gives only the data; the `,t.jsx(n.strong,{children:`primary chooses the offset`}),`, appends at the same offset on all replicas, and returns it.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Semantics are `,t.jsx(n.strong,{children:`at least once, atomically`}),`: each record is written as a contiguous unit at least once, but a retry after a partial failure can leave `,t.jsx(n.strong,{children:`duplicates`}),` and `,t.jsx(n.strong,{children:`padding`}),` in some replicas.`]}),`
`,t.jsx(n.li,{children:`If the record does not fit in the current chunk, the primary pads the chunk and tells the client to retry on the next chunk. Record size is limited (a quarter of the chunk size in GFS) to bound waste.`}),`
`,t.jsxs(n.li,{children:[`Applications cope by putting `,t.jsx(n.strong,{children:`checksums and unique ids`}),` in records, so readers skip padding and de-duplicate. This pushes some complexity to applications in exchange for very high concurrent append throughput.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`HDFS added append later with stricter single-writer semantics and `,t.jsx(n.strong,{children:`hflush`}),` and `,t.jsx(n.strong,{children:`hsync`}),` calls that make written data visible to readers or durable on disk before the file is closed.`]}),`
`,t.jsx(n.h3,{id:`the-consistency-model-in-one-table`,children:`The consistency model in one table`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Operation`}),t.jsx(n.th,{children:`Result after success`}),t.jsx(n.th,{children:`Result after failure`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Namespace change (create, rename)`}),t.jsx(n.td,{children:`Atomic, serialized by the master`}),t.jsx(n.td,{children:`Atomic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Serial write`}),t.jsx(n.td,{children:`Defined and consistent`}),t.jsx(n.td,{children:`Inconsistent region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrent writes`}),t.jsx(n.td,{children:`Consistent but undefined (mixed fragments)`}),t.jsx(n.td,{children:`Inconsistent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Record append`}),t.jsx(n.td,{children:`Defined, possibly interspersed with padding and duplicates`}),t.jsx(n.td,{children:`Inconsistent region, retried elsewhere`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-9-read-flow`,children:`Step 9: Read flow`}),`
`,t.jsx(l,{title:`Reading a 1 GB file from a GFS or HDFS cluster`,height:400,nodes:[{id:`client`,label:`Client`,sub:`Spark task`,x:10,y:50,kind:`client`},{id:`cache`,label:`Location cache`,sub:`in client`,x:10,y:15,kind:`cache`},{id:`master`,label:`NameNode`,sub:`metadata in RAM`,x:45,y:15,kind:`service`},{id:`journal`,label:`Edit log`,sub:`journal quorum`,x:80,y:15,kind:`db`},{id:`dn1`,label:`DataNode A`,sub:`same rack`,x:45,y:82,kind:`db`},{id:`dn2`,label:`DataNode B`,sub:`other rack`,x:80,y:82,kind:`db`}],steps:[{from:`client`,to:`cache`,label:`lookup /logs/day.parquet`,detail:`The client library first checks its own cache of block locations. This is a cold read, so nothing is cached.`},{from:`client`,to:`master`,label:`getBlockLocations(0, 1 GB)`,detail:`The client asks the master for the blocks covering the byte range. One request covers eight 128 MB blocks.`},{from:`master`,to:`master`,label:`resolve path in RAM`,detail:`The master walks the in-memory namespace, checks permissions, and maps the file to its block ids and the live replicas of each, sorted by network distance from the client.`},{from:`master`,to:`client`,label:`blocks + replica lists`,tone:`ok`,detail:`The answer is cached in the client. The master is now out of the picture for the data transfer. Note the edit log is not touched: reads change no metadata.`},{from:`client`,to:`dn1`,label:`readBlock(b1)`,detail:`The client streams block 1 from the closest replica, ideally on the same node or rack. Schedulers place tasks near data to make this local.`},{from:`dn1`,to:`client`,label:`bytes + checksums`,tone:`ok`,detail:`The DataNode sends data with checksums. The client verifies them as it reads.`},{from:`client`,to:`dn2`,label:`checksum fail, retry b1`,tone:`warn`,detail:`If a checksum fails or the node is slow, the client retries the block on another replica and reports the corrupt replica to the master.`},{from:`dn2`,to:`master`,label:`block report`,detail:`Separately, every DataNode sends heartbeats and periodic block reports. The master schedules re-replication of the corrupt block from the good copy.`}]}),`
`,t.jsx(n.h2,{id:`step-10-the-single-master-bottleneck-and-federation`,children:`Step 10: The single-master bottleneck and federation`}),`
`,t.jsx(n.p,{children:`A single master is simple: global knowledge makes placement and replication decisions easy, and namespace operations are trivially serialized. Its limits:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memory`}),`: everything is in RAM, so the number of files and blocks is capped by heap size (roughly a few hundred million objects per NameNode in practice, with large heaps and long garbage collection pauses).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: every open, create and list goes through it. Jobs that open millions of small files can overwhelm it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: when it fails, the whole namespace stalls until failover.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Mitigations, in order:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the master off the data path`}),` (already done) and let clients `,t.jsx(n.strong,{children:`cache`}),` locations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Larger chunks and fewer small files`}),` to reduce object count.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HA`}),`: active and standby with a shared quorum edit log (HDFS JournalNodes) and automatic failover; `,t.jsx(n.strong,{children:`checkpointing`}),` so restart does not replay a huge log.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read from standby or observer`}),` NameNodes for read-only metadata calls (HDFS added observer NameNodes for this).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Federation`}),`: split the namespace across several independent NameNodes, each owning part of the tree (for example `,t.jsx(n.code,{children:`/user`}),` and `,t.jsx(n.code,{children:`/logs`}),`) and its own `,t.jsx(n.strong,{children:`block pool`}),`, while all DataNodes store blocks for all pools. A client-side mount table (ViewFs) or a `,t.jsx(n.strong,{children:`Router-based federation`}),` layer presents one namespace.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed metadata`}),`: the successor designs replace the single master with a sharded, replicated metadata service. Google's `,t.jsx(n.strong,{children:`Colossus`}),` stores file system metadata in Bigtable; other systems put metadata in a distributed database.`]}),`
`]}),`
`,t.jsx(i,{items:[{title:`Single master`,tagline:`GFS, classic HDFS`,points:[`Simple, global view for placement and repair`,`Namespace ops trivially consistent`,`RAM and RPC limits cap file count`,`Failover is the main availability risk`]},{title:`Federation`,tagline:`Multiple NameNodes, shared DataNodes`,points:[`Scales metadata horizontally by subtree`,`Each namespace fails independently`,`Cross-namespace rename is not atomic`,`Need a mount table or router to hide the split`]},{title:`Sharded metadata store`,tagline:`Colossus-style, metadata in a distributed DB`,points:[`Scales to billions of files`,`Metadata durability and HA from the DB`,`Much more complex to build`,`Namespace operations become distributed transactions`]}]}),`
`,t.jsx(n.h2,{id:`step-11-erasure-coding`,children:`Step 11: Erasure coding`}),`
`,t.jsxs(n.p,{children:[`Three-way replication costs `,t.jsx(n.strong,{children:`200% overhead`}),`. Most data in a large cluster is cold: written once, rarely read. `,t.jsx(n.strong,{children:`Erasure coding`}),` (Reed-Solomon) splits data into k data cells and computes m parity cells; any k of the k plus m cells can rebuild the data.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scheme`}),t.jsx(n.th,{children:`Overhead`}),t.jsx(n.th,{children:`Failures tolerated`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3x replication`}),t.jsx(n.td,{children:`200%`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Fast reads and repair, simple`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RS(6,3)`}),t.jsx(n.td,{children:`50%`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Common HDFS policy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RS(10,4)`}),t.jsx(n.td,{children:`40%`}),t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`Lower overhead, more expensive repair`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`XOR(2,1)`}),t.jsx(n.td,{children:`50%`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Cheap, low protection`})]})]})]}),`
`,t.jsx(n.p,{children:`Trade-offs:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repair is expensive`}),`: rebuilding one lost cell with RS(6,3) reads 6 cells across the network instead of copying 1 replica. Locally repairable codes (used by Azure storage) reduce repair reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reads lose locality`}),`: data is striped across many nodes, so a task cannot read a whole block from its own disk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CPU cost`}),` for encoding and decoding, largely offset by hardware-accelerated libraries such as Intel ISA-L.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Writes and appends`}),` are more complex for striped layouts.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Common policy: `,t.jsx(n.strong,{children:`write hot data replicated, convert to erasure coding when it goes cold`}),`, usually per directory (HDFS 3 supports erasure coding policies set on directories).`]}),`
`,t.jsx(n.h2,{id:`scaling-and-operations-summary`,children:`Scaling and operations summary`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: add DataNodes; the balancer spreads blocks onto them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: scales with nodes and disks because clients talk to chunk servers directly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata`}),`: HA pair, observers for reads, federation by subtree, eventually a sharded metadata store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Locality`}),`: schedulers (YARN, Spark) use block locations to run tasks on or near nodes holding the data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Decommissioning`}),`: mark a node as decommissioning; the master copies its blocks away before removal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletes`}),` are lazy: the file is renamed to a trash or hidden name and blocks are garbage collected later via block reports, which is simpler and safer than eager deletion.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshots`}),` use copy-on-write of metadata; GFS duplicated chunks lazily on the first write after a snapshot.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Disk or node failure`}),t.jsx(n.td,{children:`Blocks under-replicated`}),t.jsx(n.td,{children:`Heartbeat timeout, priority re-replication, throttled and parallel`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rack failure`}),t.jsx(n.td,{children:`Many nodes lost at once`}),t.jsx(n.td,{children:`Rack-aware placement keeps a replica elsewhere`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Silent corruption`}),t.jsx(n.td,{children:`Bad data returned`}),t.jsx(n.td,{children:`Per-chunk checksums on read, background scanner, re-replicate from good copy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stale replica after downtime`}),t.jsx(n.td,{children:`Old data served`}),t.jsx(n.td,{children:`Generation stamps or chunk versions, stale replicas deleted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Master crash`}),t.jsx(n.td,{children:`Namespace unavailable`}),t.jsx(n.td,{children:`Standby with shared quorum edit log, ZooKeeper failover, fencing of the old master`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Split brain between masters`}),t.jsx(n.td,{children:`Corrupt metadata`}),t.jsx(n.td,{children:`Quorum journal accepts writes from one epoch only, fencing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication storm after network blip`}),t.jsx(n.td,{children:`Cluster saturated`}),t.jsx(n.td,{children:`Long dead-node timeout, throttles, stale-node state that avoids but does not replicate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Too many small files`}),t.jsx(n.td,{children:`Master out of memory`}),t.jsx(n.td,{children:`Quotas, packing formats, federation`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Metadata`}),t.jsx(n.td,{children:`Single master in RAM`}),t.jsx(n.td,{children:`Distributed metadata is far more complex; needed only at much larger scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chunk size`}),t.jsx(n.td,{children:`64-128 MB`}),t.jsx(n.td,{children:`Small blocks overload the master and hurt streaming`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Durability`}),t.jsx(n.td,{children:`3x replication for hot, erasure coding for cold`}),t.jsx(n.td,{children:`All replication wastes space, all EC slows repair and reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consistency`}),t.jsx(n.td,{children:`Relaxed, with record append at least once`}),t.jsx(n.td,{children:`Strict POSIX semantics would require distributed locking on every write`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Write ordering`}),t.jsx(n.td,{children:`Lease to primary`}),t.jsx(n.td,{children:`Master ordering every write would make it the bottleneck`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replica locations`}),t.jsx(n.td,{children:`Not persisted, rebuilt from block reports`}),t.jsx(n.td,{children:`Persisting them creates a second source of truth to reconcile`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Placement`}),t.jsx(n.td,{children:`Rack-aware`}),t.jsx(n.td,{children:`Random placement can lose all replicas with one rack`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Huge aggregate throughput because data flows directly between clients and chunk servers`,`Single master keeps placement, repair and namespace logic simple`,`Failure is routine: heartbeats, re-replication and checksums repair automatically`,`Runs on commodity hardware and scales capacity by adding nodes`,`Exposes data locality so compute can move to the data`],cons:[`Master memory limits the number of files; small files are a constant problem`,`Relaxed consistency and record-append duplicates push work onto applications`,`Not suited to low-latency or random-write workloads`,`3x replication is costly; erasure coding adds repair and locality costs`,`Failover of the master is still a moment of total unavailability`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GFS`}),` was described in the 2003 SOSP paper by Ghemawat, Gobioff and Leung, and underpinned Google's MapReduce and Bigtable. Google later replaced it with `,t.jsx(n.strong,{children:`Colossus`}),`, which distributes metadata instead of relying on a single master.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HDFS`}),` was created as part of Apache Hadoop, modelled on the GFS paper, and became the storage layer for the Hadoop ecosystem at companies such as Yahoo, Facebook and LinkedIn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HDFS 3`}),` added erasure coding policies, multiple standby NameNodes, and Router-based federation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook`}),` has published work on HDFS RAID and later warm storage systems that use erasure coding to reduce replication overhead for cold data.`]}),`
`,t.jsxs(n.li,{children:[`Many data platforms now use `,t.jsx(n.strong,{children:`object storage`}),` (S3, GCS, Azure Blob) with table formats like Apache Iceberg or Delta Lake instead of running HDFS, see `,t.jsx(n.a,{href:`#/data-storage/data-warehouses-lakehouses`,children:`Data warehouses and lakehouses`}),`.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separation of storage and compute`}),`: cloud data stacks increasingly replace HDFS with object storage and accept the loss of data locality, because networks are fast and elastic compute is cheaper.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HDFS-compatible object stores`}),`: Apache Ozone (from the Hadoop project) scales metadata beyond the NameNode model and offers both file and S3 interfaces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Erasure coding by default`}),` for cold and warm tiers, with locally repairable codes to cut repair traffic.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AI training data pipelines`}),` stress file systems with huge numbers of small files and high parallel read throughput, which has renewed interest in distributed metadata and parallel file systems such as Lustre and newer AI-focused storage.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A DFS is a `,t.jsx(n.strong,{children:`giant library with one head librarian and many warehouses`}),`. The librarian keeps the card catalog in her head (metadata in RAM): which book is split into which volumes and which warehouses hold copies. You ask her once where the volumes are, then drive to the warehouses yourself (direct reads). Each volume is kept in three warehouses, at least two in different towns (racks). Warehouses phone in every few seconds; if one goes silent for ten minutes, she orders new copies from the surviving ones. When the catalog gets too big for one librarian, the library hires one per wing (federation).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why does GFS use a single master, and how does it avoid becoming a bottleneck?`,children:t.jsxs(n.p,{children:[`A single master has a global view, which makes placement, re-replication, garbage collection and namespace operations simple and consistent. It avoids becoming a bottleneck by staying `,t.jsx(n.strong,{children:`off the data path`}),`: clients ask it only for metadata and block locations, then read and write directly to chunk servers. Clients cache locations, one lookup covers a large chunk, metadata lives entirely in RAM, write ordering is delegated to a primary replica through leases, and replica locations are not persisted but rebuilt from block reports. Its real limits are RAM for the file count and RPC throughput for metadata-heavy jobs.`]})}),`
`,t.jsx(c,{q:`Why 64 or 128 MB chunks instead of 4 KB blocks?`,children:t.jsx(n.p,{children:`Large chunks reduce the number of metadata objects so the master can hold everything in memory, reduce client-to-master traffic because one location covers a lot of data, and make reads long sequential streams over persistent connections, which is the target workload. Disk space is not wasted because a chunk file is only as long as its data. The cost is that small files each still consume a metadata object and a popular small file lives on only a few servers, so hot small files get higher replication and small files should be packed into larger container files.`})}),`
`,t.jsx(c,{q:`Walk me through a write in GFS.`,children:t.jsxs(n.p,{children:[`The client asks the master which replica holds the lease for the chunk; the master grants a lease to one replica if needed (the primary) and returns all replica locations. The client `,t.jsx(n.strong,{children:`pushes the data`}),` along a chain of replicas, each forwarding to the next as bytes arrive, where it is buffered. Then the client sends the write request to the primary, which assigns a serial number, applies the mutation and tells the secondaries to apply it in the same order. When all acknowledge, the primary replies success. If any fail, the client retries; the region may be temporarily inconsistent across replicas. Separating data flow from control flow uses network bandwidth efficiently, and leases keep the master out of every write.`]})}),`
`,t.jsx(c,{q:`What is record append and why are its semantics at least once?`,children:t.jsx(n.p,{children:`Record append lets many clients append to the same file concurrently without coordinating offsets: the primary picks the offset and writes the record atomically at that offset on all replicas. If a replica fails mid-way, the client retries, and the retry is written at a new offset, so the earlier partial or complete copy may remain on some replicas. The result is that every successful record appears at least once as a contiguous unit, with possible duplicates and padding. Applications add record ids and checksums to skip padding and de-duplicate. This trades strict semantics for very high concurrent append throughput, ideal for logs and producer-consumer queues.`})}),`
`,t.jsx(c,{q:`How does the system detect and recover from a failed chunk server?`,children:t.jsx(n.p,{children:`Chunk servers heartbeat the master every few seconds. After a timeout (around ten minutes by default in HDFS, deliberately long to avoid storms during reboots), the node is declared dead and its blocks become under-replicated. The master queues them by urgency, blocks with a single remaining replica first, and instructs other servers to copy them, choosing sources and targets across the cluster so repair is parallel and throttled. When the old node returns, block reports reveal over-replicated blocks and stale replicas (detected by generation stamps), which are deleted.`})}),`
`,t.jsx(c,{q:`How are replicas placed and why?`,children:t.jsx(n.p,{children:`HDFS places the first replica on the writer's node, the second on a node in a different rack, and the third on another node in that second rack. This survives a whole-rack failure while sending only one copy across the core network per write, and gives readers a nearby replica. The master also considers free space and current load and runs a background balancer. Placement is a trade-off between durability (spread widely), write cost (fewer cross-rack hops) and read locality.`})}),`
`,t.jsx(c,{q:`How do you make the master highly available?`,children:t.jsxs(n.p,{children:[`Persist every namespace change to an edit log that is replicated to a `,t.jsx(n.strong,{children:`quorum`}),` of journal nodes, and keep a hot `,t.jsx(n.strong,{children:`standby`}),` that tails the log and also receives block reports from all chunk servers, so it already knows replica locations. ZooKeeper-based failover controllers detect the active's failure and promote the standby. `,t.jsx(n.strong,{children:`Fencing`}),` prevents the old active from writing: the journal quorum only accepts writes from the newest epoch. Regular checkpoints keep the log short so recovery is fast. GFS itself used shadow masters with replicated logs for read-only access during master outages.`]})}),`
`,t.jsx(c,{q:`What do you do when one NameNode cannot hold all the metadata?`,children:t.jsxs(n.p,{children:[`First reduce object count: larger blocks, pack small files, enforce quotas. Then offload reads to observer NameNodes. Beyond that, `,t.jsx(n.strong,{children:`federation`}),`: split the namespace by subtree across independent NameNodes, each with its own block pool on shared DataNodes, and use a client mount table or router layer to present one namespace; the cost is that cross-namespace renames are not atomic. The long-term answer is distributed metadata, as in Google's Colossus, which stores metadata in a scalable database so file count is no longer bounded by one machine's memory.`]})}),`
`,t.jsx(c,{q:`When would you use erasure coding instead of replication?`,children:t.jsxs(n.p,{children:[`For `,t.jsx(n.strong,{children:`cold or warm`}),` data where storage cost dominates and reads are infrequent. RS(6,3) tolerates three failures at 50% overhead versus 200% for 3x replication, roughly halving raw storage. The costs are expensive repair (reading k cells to rebuild one), loss of data locality because blocks are striped, extra CPU, and harder appends. A common policy keeps newly written, hot data replicated and converts directories to erasure coding as they age.`]})}),`
`,t.jsx(c,{q:`How does a DFS like HDFS compare with object storage like S3?`,children:t.jsx(n.p,{children:`HDFS offers a hierarchical namespace with atomic renames, appends, and data locality for co-located compute, but it is tied to a cluster you operate, and its single-master metadata limits file counts. Object storage offers a flat key space with immutable whole-object writes, near-unlimited scale, very high durability and pay-per-use, but no true directories (rename is copy plus delete in classic S3) and no locality. Modern lakehouses use object storage plus table formats like Iceberg that handle atomic commits in metadata files, which is why many companies have moved off HDFS.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`GFS and HDFS = `,t.jsx(n.strong,{children:`one metadata master in RAM, many chunk servers holding large replicated chunks, and clients that move data directly`}),`. Know the reasons for large chunks, rack-aware 3x placement, leases that delegate write ordering to a primary, data pipelining separated from control, at-least-once record append, heartbeats with long timeouts and prioritised re-replication, checksums and generation stamps, HA with a quorum edit log, federation for metadata scale, and erasure coding for cold data.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};