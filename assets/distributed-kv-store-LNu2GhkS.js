import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Distributed Key-Value Store`,summary:`A Dynamo-style key-value store from first principles: consistent-hash partitioning, leaderless replication, tunable quorums, vector clocks and conflicts, hinted handoff, Merkle-tree anti-entropy, gossip membership and an LSM storage engine.`,level:`Advanced`,tags:[`HLD`,`key-value store`,`Dynamo`,`Cassandra`,`consistent hashing`,`quorum`,`vector clocks`,`Merkle trees`,`gossip`,`LSM tree`],order:18};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A distributed key-value store spreads `,t.jsx(n.code,{children:`get(key)`}),` and `,t.jsx(n.code,{children:`put(key, value)`}),` across hundreds of machines so it never runs out of space or throughput and keeps working when machines die. The classic Dynamo answer: `,t.jsx(n.strong,{children:`consistent hashing with virtual nodes`}),` to partition, `,t.jsx(n.strong,{children:`N replicas`}),` on the next nodes of the ring, `,t.jsx(n.strong,{children:`tunable quorums`}),` (R + W greater than N) instead of a single leader, `,t.jsx(n.strong,{children:`version vectors`}),` to detect concurrent writes, `,t.jsx(n.strong,{children:`hinted handoff`}),` for short outages, `,t.jsx(n.strong,{children:`Merkle-tree anti-entropy`}),` for long ones, `,t.jsx(n.strong,{children:`gossip`}),` for membership, and an `,t.jsx(n.strong,{children:`LSM tree`}),` on each node for fast writes.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`key-value store`}),` is a database whose only primitive is a map: you store an opaque value under a key and read it back by that key. There are no joins and usually no secondary indexes. A `,t.jsx(n.strong,{children:`distributed`}),` key-value store runs that map across many nodes, handling partitioning, replication, failure detection and repair itself.`]}),`
`,t.jsxs(n.p,{children:[`The design here follows the shape of Amazon's Dynamo paper (2007) and its descendants, Apache Cassandra, Riak and ScyllaDB. The managed service DynamoDB shares the name and the goals but uses a different internal design (leader-based replication per partition). This interview question is mostly about the `,t.jsx(n.strong,{children:`leaderless, AP-leaning`}),` design, and a strong answer also explains when you would choose a leader-based, CP design instead.`]}),`
`,t.jsxs(n.p,{children:[`Concepts this page leans on without re-teaching: `,t.jsx(n.a,{href:`#/data-storage/consistent-hashing`,children:`Consistent hashing`}),`, `,t.jsx(n.a,{href:`#/data-storage/replication`,children:`Replication`}),`, `,t.jsx(n.a,{href:`#/foundations/quorums-and-split-brain`,children:`Quorums and split brain`}),`, `,t.jsx(n.a,{href:`#/foundations/clocks-and-ordering`,children:`Clocks and ordering`}),`, `,t.jsx(n.a,{href:`#/foundations/gossip-protocols`,children:`Gossip protocols`}),`, `,t.jsx(n.a,{href:`#/data-storage/storage-engines`,children:`Storage engines`}),`, `,t.jsx(n.a,{href:`#/data-storage/bloom-filters`,children:`Bloom filters`}),` and the `,t.jsx(n.a,{href:`#/foundations/cap-theorem`,children:`CAP theorem`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`put(key, value)`}),` and `,t.jsx(n.code,{children:`get(key)`}),`, plus `,t.jsx(n.code,{children:`delete(key)`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Keys up to a few hundred bytes, values up to about 1 MB (larger blobs belong in `,t.jsx(n.a,{href:`#/data-storage/object-storage`,children:`object storage`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Optional per-key `,t.jsx(n.strong,{children:`TTL`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Per-request `,t.jsx(n.strong,{children:`consistency level`}),`: the caller can choose fast-and-eventual or slower-and-stronger.`]}),`
`,t.jsx(n.li,{children:`Optional conditional write (compare-and-set) for callers that need it.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Always writable`}),`: a put should succeed even when some replicas are unreachable (the shopping cart requirement from the Dynamo paper).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low latency`}),`: single-digit millisecond p99 for reads and writes inside one region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Horizontal scale`}),`: add nodes to grow capacity linearly; no single coordinator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: no acknowledged write is lost when one node or one availability zone fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tunable consistency`}),` with eventual consistency as the default.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Incremental, automatic operation`}),`: nodes join, leave and fail without manual resharding.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Multi-key transactions and secondary indexes (mention them as extensions).`}),`
`,t.jsx(n.li,{children:`Range scans across the whole key space (hash partitioning makes them expensive; note the trade-off).`}),`
`,t.jsx(n.li,{children:`Cross-region strong consistency.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10 billion keys, average value 1 KB, 1M reads per second and 300K writes per second at peak, replication factor 3, node with 4 TB of usable SSD and about 50K operations per second of comfortable capacity.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Raw data`}),t.jsx(n.td,{children:`10B x 1 KB`}),t.jsx(n.td,{children:`about 10 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`With replication`}),t.jsx(n.td,{children:`10 TB x 3`}),t.jsx(n.td,{children:`about 30 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`With LSM overhead`}),t.jsx(n.td,{children:`about 1.5x for compaction headroom and tombstones`}),t.jsx(n.td,{children:`about 45 TB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nodes for storage`}),t.jsx(n.td,{children:`45 TB / 4 TB, keep disks 60% full`}),t.jsx(n.td,{children:`about 20 nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replica operations`}),t.jsx(n.td,{children:`1M reads at R=2 plus 300K writes x 3 replicas`}),t.jsx(n.td,{children:`about 2.9M per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nodes for throughput`}),t.jsx(n.td,{children:`2.9M / 50K`}),t.jsx(n.td,{children:`about 60 nodes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Virtual nodes`}),t.jsx(n.td,{children:`60 nodes x 256 tokens`}),t.jsx(n.td,{children:`about 15K ring positions`})]})]})]}),`
`,t.jsx(n.p,{children:`Throughput, not storage, decides the cluster size here. That is common for small-value stores and is why interviewers like you to compute both.`}),`
`,t.jsx(i,{items:[{value:`N = 3`,label:`typical replication factor, one copy per availability zone`},{value:`R = W = 2`,label:`quorum reads and writes, R + W greater than N`},{value:`~60 nodes`,label:`throughput-bound cluster size for 1.3M ops per second`},{value:`~1 s`,label:`gossip round interval, cluster converges in a few rounds`},{value:`1-10 ms`,label:`p99 for a quorum op inside one region`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// Client library surface. The context is an opaque version token (encoded version vector).
interface KVClient {
  get(key: string, opts?: { consistency?: 'ONE' | 'QUORUM' | 'ALL' }):
    Promise<{ values: Uint8Array[]; context: string }>;   // more than one value = siblings

  put(key: string, value: Uint8Array, opts?: {
    context?: string;                 // version you read; lets the store know what you overwrite
    consistency?: 'ONE' | 'QUORUM' | 'ALL';
    ttlSeconds?: number;
  }): Promise<{ context: string }>;

  delete(key: string, opts?: { context?: string; consistency?: 'ONE' | 'QUORUM' | 'ALL' }): Promise<void>;
}
`})}),`
`,t.jsxs(n.p,{children:[`Two details matter. First, `,t.jsx(n.code,{children:`get`}),` can return `,t.jsx(n.strong,{children:`several values`}),` (siblings) when concurrent writes happened; the client must merge them and write the merged value back with the combined context. Second, `,t.jsx(n.code,{children:`put`}),` takes the `,t.jsx(n.strong,{children:`context`}),` of what you read so the store can tell "this write replaces version X" from "this write is concurrent with X". Cassandra hides this by using last-write-wins timestamps; Riak exposes it. Explain both.`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsx(n.p,{children:`Each node stores rows like this inside its local storage engine:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Field`}),t.jsx(n.th,{children:`Purpose`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`key`})}),t.jsx(n.td,{children:`Opaque bytes, hashed to place the row on the ring`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`value`})}),t.jsx(n.td,{children:`Opaque bytes, or several sibling values`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`version`})}),t.jsx(n.td,{children:`Version vector, a list of (node id, counter) pairs; or a single timestamp for LWW`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`tombstone`})}),t.jsx(n.td,{children:`Marks a delete so it can replicate and win over older values`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`expires_at`})}),t.jsx(n.td,{children:`Optional TTL`})]})]})]}),`
`,t.jsx(n.p,{children:`Cluster metadata, spread by gossip rather than stored centrally:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  NODE ||--o{ TOKEN : owns
  TOKEN ||--|| RANGE : "starts"
  RANGE ||--|{ REPLICA : "placed on"
  NODE ||--o{ REPLICA : hosts
  NODE {
    string node_id
    string address
    string zone
    string status
    int heartbeat
  }
  TOKEN {
    long position
    string node_id
  }
  RANGE {
    long start_token
    long end_token
  }
  REPLICA {
    string node_id
    int rank
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-partitioning-with-consistent-hashing`,children:`Step 5: Partitioning with consistent hashing`}),`
`,t.jsxs(n.p,{children:[`Hash each key (for example with Murmur3 or MD5) onto a ring of 2^64 positions. Each physical node owns many `,t.jsx(n.strong,{children:`virtual nodes`}),` (tokens) scattered around the ring; a key belongs to the first token clockwise from its hash. Virtual nodes give three benefits: load spreads evenly, a joining node takes a little from everyone instead of a lot from one neighbour, and heterogeneous hardware can own more or fewer tokens.`]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`preference list`}),` for a key is the first N distinct physical nodes clockwise, skipping tokens that belong to a node already chosen. A rack- or zone-aware placement strategy also skips nodes in a zone already used, so the three copies sit in three zones.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import bisect, hashlib

class Ring:
    def __init__(self, vnodes_per_node=256):
        self.vnodes = vnodes_per_node
        self.tokens = []          # sorted ring positions
        self.owner = {}           # token -> (node_id, zone)

    def _h(self, s: str) -> int:
        return int.from_bytes(hashlib.md5(s.encode()).digest()[:8], "big")

    def add_node(self, node_id: str, zone: str):
        for i in range(self.vnodes):
            t = self._h(f"{node_id}#{i}")
            bisect.insort(self.tokens, t)
            self.owner[t] = (node_id, zone)

    def preference_list(self, key: str, n: int = 3):
        i = bisect.bisect(self.tokens, self._h(key))
        nodes, zones = [], set()
        for step in range(len(self.tokens)):
            node, zone = self.owner[self.tokens[(i + step) % len(self.tokens)]]
            if node in nodes or zone in zones:
                continue
            nodes.append(node); zones.add(zone)
            if len(nodes) == n:
                break
        return nodes
`})}),`
`,t.jsxs(n.p,{children:[`Hash partitioning kills range scans, because adjacent keys land on unrelated nodes. Cassandra's answer is a `,t.jsx(n.strong,{children:`compound key`}),`: hash the partition key, then keep rows sorted by a clustering key inside the partition. That gives cheap scans within one partition (all messages of one chat) while still spreading partitions. See `,t.jsx(n.a,{href:`#/data-storage/partitioning`,children:`Partitioning`}),` and `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot keys`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-6-replication-and-tunable-quorums`,children:`Step 6: Replication and tunable quorums`}),`
`,t.jsxs(n.p,{children:[`There is no leader. Any node can act as the `,t.jsx(n.strong,{children:`coordinator`}),` for a request (usually the first healthy node on the preference list, or whichever node the client hit). The coordinator forwards the operation to all N replicas and waits for:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`W`}),` acknowledgements before telling the client a write succeeded.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`R`}),` responses before answering a read.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`If `,t.jsx(n.strong,{children:`R + W is greater than N`}),`, every read set overlaps every write set in at least one replica, so a read sees the latest acknowledged write (with caveats below). The knobs give a menu:`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Setting (N=3)`}),t.jsx(n.th,{children:`Behaviour`}),t.jsx(n.th,{children:`Use for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W=1, R=1`}),t.jsx(n.td,{children:`Fastest, eventual consistency, stale reads common`}),t.jsx(n.td,{children:`Metrics, caches, session data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W=2, R=2`}),t.jsx(n.td,{children:`Quorum, overlap guaranteed, tolerates 1 replica down`}),t.jsx(n.td,{children:`Default for most data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W=3, R=1`}),t.jsx(n.td,{children:`Fast reads, writes fail if any replica is down`}),t.jsx(n.td,{children:`Read-heavy, rarely written config`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`W=1, R=3`}),t.jsx(n.td,{children:`Writes never block, reads slow and fragile`}),t.jsx(n.td,{children:`Rare; write-heavy logging`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LOCAL_QUORUM`}),t.jsx(n.td,{children:`Quorum inside the local data centre only`}),t.jsx(n.td,{children:`Multi-region without WAN latency`})]})]})]}),`
`,t.jsxs(n.p,{children:[`What a strong candidate adds: quorum overlap is `,t.jsx(n.strong,{children:`not linearizability`}),`. Sloppy quorums, concurrent writes, last-write-wins clock skew and a failed partial write (it reached one replica, the client saw an error, a later read may still return it) all break the "latest value" intuition. If you need compare-and-set, use a consensus round on the key's replicas: Cassandra's lightweight transactions use Paxos for exactly this. See `,t.jsx(n.a,{href:`#/foundations/consistency-models`,children:`Consistency models`}),` and `,t.jsx(n.a,{href:`#/foundations/consensus-raft`,children:`Consensus and Raft`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-7-versioning-and-conflict-resolution`,children:`Step 7: Versioning and conflict resolution`}),`
`,t.jsx(n.p,{children:`Without a leader, two clients can write the same key at the same time through different coordinators. The store must detect that and decide what to do.`}),`
`,t.jsx(n.h3,{id:`last-write-wins-lww`,children:`Last-write-wins (LWW)`}),`
`,t.jsxs(n.p,{children:[`Attach a timestamp to every write and keep the largest. Simple, needs no client cooperation, and is what Cassandra does per column. The cost: `,t.jsx(n.strong,{children:`silent data loss`}),` when clocks drift or when two writes really were concurrent. A node whose clock runs 2 seconds fast will win every race for 2 seconds.`]}),`
`,t.jsx(n.h3,{id:`version-vectors`,children:`Version vectors`}),`
`,t.jsxs(n.p,{children:[`Each value carries a vector of (node, counter) pairs. The coordinator increments its own counter on write. Comparing two vectors gives one of three answers: A happened before B (discard A), B before A (discard B), or `,t.jsx(n.strong,{children:`concurrent`}),` (keep both as siblings and return both to the reader).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-go`,children:`type VV map[string]uint64

// Compare returns -1 if a happened before b, 1 if after, 0 if equal, 2 if concurrent.
func Compare(a, b VV) int {
	aLess, bLess := false, false
	for k := range union(a, b) {
		if a[k] < b[k] {
			aLess = true
		} else if a[k] > b[k] {
			bLess = true
		}
	}
	switch {
	case aLess && bLess:
		return 2
	case aLess:
		return -1
	case bLess:
		return 1
	}
	return 0
}
`})}),`
`,t.jsxs(n.p,{children:[`The reader merges siblings with application logic (Dynamo's cart took the union of items) and writes back with the merged context, collapsing the siblings. Vectors grow with the number of coordinators that touched a key, so implementations bound them (prune the oldest entries) or use `,t.jsx(n.strong,{children:`dotted version vectors`}),`, which Riak adopted to avoid sibling explosion. For data types with natural merges (counters, sets, maps), `,t.jsx(n.a,{href:`#/foundations/crdts-local-first`,children:`CRDTs`}),` remove the need for application merge code entirely.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Single: put v1
  Single --> Single: put with current context
  Single --> Siblings: concurrent puts
  Siblings --> Siblings: another concurrent put
  Siblings --> Single: read, merge, put with merged context
  Single --> Tombstone: delete
  Tombstone --> Single: newer put
  Tombstone --> [*]: gc after grace period
`})}),`
`,t.jsx(n.h2,{id:`step-8-handling-failures`,children:`Step 8: Handling failures`}),`
`,t.jsx(n.p,{children:`Three mechanisms work at three timescales.`}),`
`,t.jsx(n.h3,{id:`temporary-failure-sloppy-quorum-and-hinted-handoff`,children:`Temporary failure: sloppy quorum and hinted handoff`}),`
`,t.jsxs(n.p,{children:[`If a replica on the preference list is down, the coordinator writes to the `,t.jsx(n.strong,{children:`next healthy node`}),` on the ring instead and attaches a `,t.jsx(n.strong,{children:`hint`}),`: "this belongs to node C". When gossip reports C back up, the stand-in node replays the hinted writes to C and deletes them. This is what makes the store "always writable". The trade-off: the W acknowledgements may not include the real owners, so R + W greater than N no longer guarantees overlap during the outage. Hints also have a time limit (Cassandra's default window is three hours); beyond it the node must be repaired by anti-entropy.`]}),`
`,t.jsx(n.h3,{id:`read-repair`,children:`Read repair`}),`
`,t.jsx(n.p,{children:`On every quorum read, the coordinator compares versions from the replicas it heard from. If one is stale, it sends the newest value back to that replica, in the background or before replying. Hot keys therefore heal themselves quickly.`}),`
`,t.jsx(n.h3,{id:`permanent-drift-anti-entropy-with-merkle-trees`,children:`Permanent drift: anti-entropy with Merkle trees`}),`
`,t.jsxs(n.p,{children:[`Cold keys may never be read, so a background process compares replicas. Comparing every key over the network would be absurd, so each node builds a `,t.jsx(n.strong,{children:`Merkle tree`}),` per token range: leaves are hashes of small key buckets, parents hash their children, the root summarises the whole range. Two replicas exchange roots; if they match, the range is in sync. If not, they walk down only the differing branches and stream just the keys in mismatching leaves.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph A["Replica A, range 0 to 1000"]
    RA["root a91f"] --> A1["0-500 · 3c2e"]
    RA --> A2["500-1000 · 77d0"]
    A2 --> A3["500-750 · 19ab"]
    A2 --> A4["750-1000 · e402"]
  end
  subgraph B["Replica B, same range"]
    RB["root 5b08"] --> B1["0-500 · 3c2e"]
    RB --> B2["500-1000 · 0c9d"]
    B2 --> B3["500-750 · 19ab"]
    B2 --> B4["750-1000 · f6a1"]
  end
  A4 -. "mismatch: stream only these keys" .- B4
`})}),`
`,t.jsxs(n.p,{children:[`Building trees means reading data, so repair is scheduled and throttled. Cassandra requires running repair more often than the tombstone grace period (`,t.jsx(n.code,{children:`gc_grace_seconds`}),`, 10 days by default), otherwise a deleted value can come back to life when a replica that missed the delete returns.`]}),`
`,t.jsx(n.h3,{id:`deletes-and-tombstones`,children:`Deletes and tombstones`}),`
`,t.jsx(n.p,{children:`A delete is a write of a tombstone with a version. Tombstones must live long enough to reach every replica, then compaction removes them. Too short and deletes resurrect; too long and reads slow down scanning tombstones. This is a frequently reported production pain point in Cassandra.`}),`
`,t.jsx(n.h2,{id:`step-9-membership-and-failure-detection-with-gossip`,children:`Step 9: Membership and failure detection with gossip`}),`
`,t.jsxs(n.p,{children:[`Every second, each node picks a few random peers and exchanges its view of the cluster: node ids, tokens, status and a heartbeat counter per node. News spreads to every node in about log(N) rounds with no central registry. Failure detection is local and probabilistic: Cassandra uses the `,t.jsx(n.strong,{children:`phi accrual detector`}),`, which turns heartbeat arrival gaps into a suspicion level instead of a fixed timeout, so slow networks do not cause flapping.`]}),`
`,t.jsx(n.p,{children:`Two subtleties interviewers probe:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failure detection is not membership change.`}),` A node that misses heartbeats is marked down for routing purposes, but its tokens are not reassigned. Permanently removing a node or adding one is an explicit administrative action, because automatic reassignment on every network blip would cause storms of data movement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Seed nodes`}),` are a few well-known addresses that new nodes contact first, and that help prevent the cluster from splitting into two gossip islands.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`When a node joins, it picks tokens, announces them by gossip, and `,t.jsx(n.strong,{children:`streams`}),` the ranges it now owns from the current replicas before taking reads. Virtual nodes spread that streaming across many sources.`]}),`
`,t.jsx(n.h2,{id:`step-10-the-storage-engine-on-each-node`,children:`Step 10: The storage engine on each node`}),`
`,t.jsxs(n.p,{children:[`Writes must be cheap because every write lands on N nodes. An `,t.jsx(n.strong,{children:`LSM tree`}),` fits:`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Append the write to a `,t.jsx(n.strong,{children:`commit log`}),` (sequential disk write, fsync in batches) for durability.`]}),`
`,t.jsxs(n.li,{children:[`Insert into the `,t.jsx(n.strong,{children:`memtable`}),`, a sorted in-memory structure.`]}),`
`,t.jsxs(n.li,{children:[`When the memtable fills, flush it to an immutable sorted file, an `,t.jsx(n.strong,{children:`SSTable`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Background `,t.jsx(n.strong,{children:`compaction`}),` merges SSTables, drops overwritten values and expired tombstones.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Reads check the memtable, then SSTables newest first. Per-SSTable `,t.jsx(n.a,{href:`#/data-storage/bloom-filters`,children:`Bloom filters`}),` skip files that cannot hold the key, and a sparse index plus block cache finds the block. Compaction strategy is the main tuning knob: size-tiered favours write throughput, leveled favours read latency and space. RocksDB is the common embedded engine choice. The full mechanics are on `,t.jsx(n.a,{href:`#/data-storage/storage-engines`,children:`Storage engines`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-11-high-level-architecture`,children:`Step 11: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  C([Client app]) --> CL["Smart client · token-aware"]
  subgraph Ring["Cluster ring · 3 zones"]
    subgraph ZA["Zone A"]
      N1["Node 1"]
      N4["Node 4"]
    end
    subgraph ZB["Zone B"]
      N2["Node 2"]
      N5["Node 5"]
    end
    subgraph ZC["Zone C"]
      N3["Node 3"]
      N6["Node 6"]
    end
  end
  CL --> N1
  N1 -- "replicate" --> N2
  N1 -- "replicate" --> N3
  N1 <-. "gossip" .-> N5
  N2 <-. "gossip" .-> N6
  subgraph Node["Inside one node"]
    CO["Coordinator"] --> SE["Storage engine · commit log, memtable, SSTables"]
    CO --> HH[("Hint store")]
    AE["Anti-entropy · Merkle trees"] --> SE
    GS["Gossip and failure detector"]
  end
`})}),`
`,t.jsxs(n.p,{children:[`Every node runs the same code: coordinator, storage engine, hint store, repair, and gossip. A `,t.jsx(n.strong,{children:`token-aware client`}),` keeps a copy of the ring and sends each request straight to a replica, saving a network hop; a simple client hits any node, which forwards.`]}),`
`,t.jsx(n.h2,{id:`step-12-key-flows`,children:`Step 12: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant Cl as Client
  participant Co as Coordinator A
  participant B as Replica B
  participant C as Replica C
  participant D as Stand-in D
  Cl->>Co: put k, v, context
  Co->>Co: increment version vector, local write
  par to replicas
    Co->>B: write k, v, vv
    Co->>C: write k, v, vv
  end
  B-->>Co: ack
  Note over Co: W=2 met with A and B
  Co-->>Cl: ok, new context
  C--xCo: timeout, C is down
  Co->>D: write k with hint for C
  Note over D: later, gossip says C is up
  D->>C: replay hinted write
`})}),`
`,t.jsx(n.p,{children:`The read path, step by step, including a stale replica and read repair:`}),`
`,t.jsx(c,{title:`Quorum read with read repair (N=3, R=2)`,height:400,nodes:[{id:`client`,label:`Client`,sub:`token-aware driver`,x:9,y:50,kind:`client`},{id:`coord`,label:`Node A`,sub:`coordinator, replica`,x:38,y:50,kind:`service`},{id:`b`,label:`Node B`,sub:`replica, zone B`,x:72,y:18,kind:`db`},{id:`c`,label:`Node C`,sub:`replica, zone C`,x:72,y:82,kind:`db`},{id:`disk`,label:`LSM on A`,sub:`memtable + SSTables`,x:38,y:88,kind:`db`}],steps:[{from:`client`,to:`coord`,label:`get cart:42 QUORUM`,detail:`The driver hashes the key, looks up the preference list A, B, C in its cached ring and sends the request directly to A, a replica, saving a hop.`},{from:`coord`,to:`disk`,label:`local read`,detail:`A checks its memtable, then uses Bloom filters to skip SSTables that cannot contain the key, and reads the matching block. Version vector A:5, B:3.`},{from:`coord`,to:`b`,label:`read cart:42`,detail:`A asks B for the full value. Some systems ask the remaining replicas for a digest only, to save bandwidth.`},{from:`coord`,to:`c`,label:`digest cart:42`,detail:`A also sends a digest request to C. With R=2 it needs only one of B or C, but asking both hides tail latency (speculative read).`},{from:`b`,to:`coord`,label:`value, A:5 B:3`,tone:`ok`,detail:`B matches A. Two matching responses satisfy R=2, so A can answer now.`},{from:`coord`,to:`client`,label:`value, context`,tone:`ok`,detail:`The client gets the value and an opaque context to pass back on its next write.`},{from:`c`,to:`coord`,label:`digest is A:4 B:3`,tone:`warn`,detail:`C arrives late with an older version: it missed one write, maybe during a brief outage after its hints expired.`},{from:`coord`,to:`c`,label:`read repair: write A:5 B:3`,tone:`ok`,detail:`A pushes the newest version to C in the background. Frequently read keys converge this way; cold keys rely on Merkle-tree anti-entropy.`}]}),`
`,t.jsx(n.h2,{id:`step-13-scaling-and-operations`,children:`Step 13: Scaling and operations`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Adding capacity`}),`: new node takes about 1/N of each existing node's data via virtual nodes. Throttle streaming so it does not hurt foreground latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot keys`}),`: consistent hashing spreads keys, not load. A single celebrity key still hits N nodes. Mitigate with a `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`cache`}),` in front, client-side caching, or key salting for write-heavy counters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region`}),`: place N replicas per data centre (for example 3 plus 3), use `,t.jsx(n.code,{children:`LOCAL_QUORUM`}),` for latency, and replicate asynchronously across regions. Conflicts across regions are resolved with the same versioning rules. See `,t.jsx(n.a,{href:`#/architecture-ops/multi-region`,children:`Multi-region`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tail latency`}),`: speculative retries (send to another replica if the first is slower than its p99) and token-aware routing keep p99 flat.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Backpressure`}),`: when a node falls behind on compaction, it should shed or slow writes rather than run out of disk. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`What happens`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One node down for minutes`}),t.jsx(n.td,{children:`Writes go to stand-ins with hints`}),t.jsx(n.td,{children:`Hinted handoff replays on recovery`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Node down for days`}),t.jsx(n.td,{children:`Hints expire, replica drifts`}),t.jsx(n.td,{children:`Anti-entropy repair, or replace the node and stream`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Whole zone down`}),t.jsx(n.td,{children:`One of three replicas missing`}),t.jsx(n.td,{children:`Zone-aware placement keeps quorum with 2 zones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Network partition`}),t.jsx(n.td,{children:`Both sides accept writes (sloppy quorum)`}),t.jsx(n.td,{children:`Version vectors detect conflicts, merge on read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clock skew with LWW`}),t.jsx(n.td,{children:`Newer write loses to skewed older one`}),t.jsx(n.td,{children:`NTP monitoring, version vectors or CRDTs for critical data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Deleted data reappears`}),t.jsx(n.td,{children:`Replica missed tombstone, grace expired`}),t.jsx(n.td,{children:`Run repair within the grace period`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Disk fills from compaction`}),t.jsx(n.td,{children:`Node stops accepting writes`}),t.jsx(n.td,{children:`Keep disks under 60 to 70% full, alert on pending compactions`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice here`}),t.jsx(n.th,{children:`Alternative and when it wins`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication`}),t.jsx(n.td,{children:`Leaderless, quorum`}),t.jsx(n.td,{children:`Leader per partition with Raft (TiKV, etcd, DynamoDB) when you need linearizable writes and CAS`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Conflict handling`}),t.jsx(n.td,{children:`Version vectors with siblings`}),t.jsx(n.td,{children:`LWW timestamps when losing a concurrent write is acceptable and simplicity matters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Partitioning`}),t.jsx(n.td,{children:`Hash with virtual nodes`}),t.jsx(n.td,{children:`Range partitioning (Bigtable, CockroachDB) when range scans matter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage engine`}),t.jsx(n.td,{children:`LSM tree`}),t.jsx(n.td,{children:`B-tree when reads dominate and writes are modest`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Membership`}),t.jsx(n.td,{children:`Gossip`}),t.jsx(n.td,{children:`Central coordinator (ZooKeeper, etcd) when the cluster is small and you want simple, authoritative metadata`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repair`}),t.jsx(n.td,{children:`Read repair plus Merkle trees`}),t.jsx(n.td,{children:`Leader-based log replication makes repair mostly unnecessary`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`No single point of failure: every node is identical and can coordinate`,`Writes stay available through node, zone and even network-partition failures`,`Linear horizontal scale; adding a node is an online operation`,`Consistency is a per-request knob, so one cluster serves many workloads`],cons:[`Eventual consistency by default pushes conflict handling to developers`,`No cheap range scans or multi-key transactions`,`Operational load: repairs, tombstones, compaction tuning`,`Quorum overlap is easy to misread as strong consistency`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Dynamo`}),` (the 2007 paper) introduced this combination for the shopping cart: sloppy quorum, hinted handoff, vector clocks and Merkle-tree anti-entropy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apache Cassandra`}),` combines Dynamo's ring and gossip with a Bigtable-style data model and LSM engine, and uses last-write-wins per cell instead of vector clocks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Riak`}),` stayed closest to Dynamo, exposing siblings and adding dotted version vectors and built-in CRDT data types.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ScyllaDB`}),` is a Cassandra-compatible rewrite in C++ with a shard-per-core architecture.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DynamoDB`}),` (the managed service) uses leader-based replication per partition with Paxos, showing that the same API can sit on a CP-leaning core.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leader-per-range designs`}),` with Raft (TiKV, CockroachDB, FoundationDB-style systems) have become the default for new strongly consistent KV stores; leaderless designs remain popular for availability-first workloads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra's newer releases`}),` add features such as storage-attached secondary indexes and work on general-purpose transactions (the Accord protocol), narrowing the gap with CP systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Disaggregated storage`}),`: compute nodes over shared object storage or a distributed log, so scaling and recovery do not require copying whole replicas.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tiered storage`}),`: cold SSTables moved to object storage to cut cost per terabyte.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A chain of `,t.jsx(n.strong,{children:`libraries with no head office`}),`. Every book is shelved in three branches chosen by its catalogue number. Any librarian can take your request and phone two of the three branches; if both agree, you get the answer. If a branch is closed, a neighbour holds the returned book with a sticky note saying where it belongs (hinted handoff). Once a month, branches compare checksummed inventory lists section by section and only recount the shelves that disagree (Merkle trees). Librarians learn which branches are open by chatting with a few colleagues each morning (gossip).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why use consistent hashing with virtual nodes instead of hash mod N?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`hash(key) mod N`}),`, changing N moves almost every key, which would mean re-copying nearly all data on every scale event. Consistent hashing moves only the keys between the new node's position and its predecessor, about 1/N of the data. Virtual nodes fix the remaining problems: a single token per node gives very uneven ranges and makes a joining node pull all its data from one neighbour; hundreds of tokens per node average out the load, spread rebuild traffic across the whole cluster, and let bigger machines own more tokens.`]})}),`
`,t.jsx(s,{q:`Explain R, W and N. Does R + W greater than N give strong consistency?`,children:t.jsxs(n.p,{children:[`N is the number of replicas, W the acknowledgements required for a write, R the responses required for a read. If R + W is greater than N, any read quorum intersects any write quorum, so at least one replica in the read has the latest acknowledged write. It is `,t.jsx(n.strong,{children:`not`}),` linearizability: with sloppy quorums the writes may have gone to stand-in nodes; a write that failed after reaching one replica may appear later; concurrent writes still need conflict resolution; and with LWW, clock skew can order them wrongly. For true compare-and-set you need consensus on the key, as Cassandra does with Paxos-based lightweight transactions.`]})}),`
`,t.jsx(s,{q:`What is hinted handoff and what are its limits?`,children:t.jsx(n.p,{children:`When a target replica is unreachable, the coordinator writes to another healthy node with a hint naming the intended owner. When the owner comes back, the hint holder replays the writes. It keeps writes available during short outages. Limits: hints are only kept for a bounded window and bounded size, so longer outages need full repair; the stand-in may not count toward a strict quorum, so consistency guarantees weaken; and if the hint holder also dies before replaying, the write survives only on the other replicas.`})}),`
`,t.jsx(s,{q:`How do Merkle trees make anti-entropy efficient?`,children:t.jsx(n.p,{children:`Each replica builds a hash tree over a token range: leaves hash small buckets of keys, parents hash their children. Comparing two replicas starts at the root; equal roots mean the whole range matches, so in the common case one hash is exchanged. When roots differ, you recurse only into differing children, and finally stream just the keys in the mismatched leaves. Transfer is proportional to the amount of divergence, not the size of the data. The cost is CPU and disk I/O to build the trees, which is why repair is scheduled and throttled.`})}),`
`,t.jsx(s,{q:`Vector clocks versus last-write-wins: when do you choose each?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`LWW`}),` keeps the value with the highest timestamp. It is simple and needs no client logic, but concurrent writes silently lose data and clock skew can make an older write win. Good for idempotent overwrites such as user profile fields or cache-like data. `,t.jsx(n.strong,{children:`Version vectors`}),` detect concurrency precisely and return siblings so the application can merge, so no write is silently lost, at the cost of client complexity and metadata growth. Choose them when concurrent updates are common and losing one is unacceptable (carts, collaborative state), or use CRDTs when the data type has a natural merge.`]})}),`
`,t.jsx(s,{q:`How does a new node join without downtime?`,children:t.jsx(n.p,{children:`The operator starts the node with seed addresses. It contacts the seeds, learns the ring, chooses its tokens and announces them by gossip as joining. Existing replicas keep serving reads while they stream the affected ranges to the new node; writes for those ranges go to both old and new owners during the transition. When streaming finishes, the node is marked normal, takes over its ranges, and the old owners clean up data they no longer own. Virtual nodes mean dozens of peers stream in parallel, and throttling keeps foreground latency stable.`})}),`
`,t.jsx(s,{q:`Why do deleted values sometimes come back, and how do you prevent it?`,children:t.jsx(n.p,{children:`A delete is written as a tombstone. If one replica was down and missed it, and compaction on the other replicas removes the tombstone before that replica is repaired, the old value on the lagging replica has nothing to lose against. Anti-entropy then copies it back: a resurrection. Prevent it by keeping tombstones for a grace period longer than your maximum repair interval and maximum node downtime, running repair within that window, and replacing (not re-adding) nodes that were down longer than the grace period.`})}),`
`,t.jsx(s,{q:`How would you handle a hot key in this design?`,children:t.jsxs(n.p,{children:[`Consistent hashing balances keys, not traffic, so one popular key overloads its N replicas. For reads: add a cache tier or client-side cache with a short TTL, read from any replica with R=1 for that key class, or replicate hot keys more widely. For writes: split the key into sub-keys (counter sharding with `,t.jsx(n.code,{children:`key#0`}),` to `,t.jsx(n.code,{children:`key#15`}),`) and aggregate on read, or buffer and batch writes. Detect hot keys with per-partition metrics or sampling. See the Hotspot keys topic.`]})}),`
`,t.jsx(s,{q:`When would you choose a leader-based design instead of leaderless?`,children:t.jsx(n.p,{children:`When the application needs linearizable reads, compare-and-set, or multi-key transactions, and can accept that a partition loses write availability on the minority side. A leader per range (Raft or Multi-Paxos) orders all writes for that range, so there are no siblings and no read repair; failover takes a leader election, typically a few seconds or less. Leaderless wins when write availability during failures matters more than strict ordering and when conflicts are rare or mergeable.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`A Dynamo-style KV store is a ring plus a set of repair mechanisms. Partition with consistent hashing and virtual nodes, replicate to N zone-aware nodes, tune R and W per request, version writes to detect conflicts, and layer three repairs by timescale: hinted handoff for minutes, read repair for hot keys, Merkle-tree anti-entropy for everything else. Use gossip for membership, an LSM engine on each node, and be precise that quorum overlap is not linearizability.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};