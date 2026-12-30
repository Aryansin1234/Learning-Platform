import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Consensus, Raft & Leader Election`,summary:`How a group of machines agrees on one ordered history, and on one leader, even when some of them crash.`,level:`Advanced`,tags:[`Raft`,`Paxos`,`ZAB`,`quorum`,`leader election`,`etcd`,`ZooKeeper`,`fencing tokens`,`KRaft`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Consensus lets a cluster agree on a single value or an ordered log despite crashes and message delays. `,t.jsx(n.strong,{children:`Raft`}),` does it with one elected `,t.jsx(n.strong,{children:`leader`}),` that appends entries to a log and commits them once a `,t.jsx(n.strong,{children:`majority`}),` has stored them. With `,t.jsx(n.code,{children:`2f + 1`}),` nodes the cluster survives `,t.jsx(n.code,{children:`f`}),` failures. etcd, Consul, CockroachDB, TiKV and Kafka (KRaft) all run on it.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Consensus`}),` is the problem of getting several nodes to agree on a value (or a sequence of values) such that:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Agreement`}),`: no two correct nodes decide different values.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validity`}),`: the decided value was actually proposed by someone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Termination`}),`: every correct node eventually decides.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Integrity`}),`: once decided, the value never changes.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Leader election`}),` is a special case: agree on which node is in charge for a given period.`]}),`
`,t.jsx(n.h2,{id:`why-consensus-matters`,children:`Why consensus matters`}),`
`,t.jsx(n.p,{children:`Most distributed coordination problems reduce to consensus:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicated state machine`}),`: if every replica applies the same commands in the same order, they all end up in the same state. Consensus agrees on that order, the `,t.jsx(n.strong,{children:`log`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leader election`}),`: exactly one primary for a database shard or a Kafka controller.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed locks and leases`}),`: only one worker processes a job.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Configuration and membership`}),`: which nodes are in the cluster, which shard lives where (Kubernetes stores all of this in etcd).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Atomic commit`}),`: agree whether a distributed transaction commits.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Replicated state machine: consensus orders the log, every replica applies it identically
flowchart LR
  C([Client]) -->|"SET x=3"| L["Leader: consensus module"]
  L --> LOG1["Log: 1 SET x=1, 2 DEL y, 3 SET x=3"]
  L -. replicate .-> F1["Follower 1 log"]
  L -. replicate .-> F2["Follower 2 log"]
  LOG1 --> SM1[("State machine x=3")]
  F1 --> SM2[("State machine x=3")]
  F2 --> SM3[("State machine x=3")]
`})}),`
`,t.jsx(n.h3,{id:`flp-impossibility-briefly`,children:`FLP impossibility, briefly`}),`
`,t.jsxs(n.p,{children:[`Fischer, Lynch and Paterson (1985) proved that in a fully `,t.jsx(n.strong,{children:`asynchronous`}),` network, no deterministic algorithm can guarantee consensus if even `,t.jsx(n.strong,{children:`one`}),` node may crash, because you can never tell a crashed node from a very slow one.`]}),`
`,t.jsxs(n.p,{children:[`Real protocols escape this by assuming `,t.jsx(n.strong,{children:`partial synchrony`}),`: they always stay `,t.jsx(n.strong,{children:`safe`}),` (never disagree), and use `,t.jsx(n.strong,{children:`timeouts`}),` to make progress whenever the network behaves reasonably. During bad periods they may stall, but they never return wrong answers.`]}),`
`,t.jsx(n.h2,{id:`quorums`,children:`Quorums`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`quorum`}),` is a majority: `,t.jsx(n.code,{children:`floor(N / 2) + 1`}),` nodes. Any two majorities overlap in at least one node, so a new decision always "sees" the previous one.`]}),`
`,t.jsx(o,{items:[{value:`3 nodes`,label:`quorum 2, tolerates 1 failure`},{value:`5 nodes`,label:`quorum 3, tolerates 2 failures`},{value:`7 nodes`,label:`quorum 4, tolerates 3 failures`},{value:`2f + 1`,label:`nodes needed to survive f crash failures`}]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Why odd numbers?`}),` 4 nodes need a quorum of 3 and still only tolerate 1 failure, the same as 3 nodes, but with more replication traffic. Even sizes also split 2 / 2 in a partition with no majority on either side. Most clusters use 3 or 5 voting members; more voters make every write slower.`]}),`
`,t.jsx(n.h2,{id:`raft`,children:`Raft`}),`
`,t.jsxs(n.p,{children:[`Raft (Ongaro and Ousterhout, 2014) was designed to be `,t.jsx(n.strong,{children:`understandable`}),`. It splits consensus into three parts: `,t.jsx(n.strong,{children:`leader election`}),`, `,t.jsx(n.strong,{children:`log replication`}),` and `,t.jsx(n.strong,{children:`safety`}),`.`]}),`
`,t.jsx(n.h3,{id:`roles-and-terms`,children:`Roles and terms`}),`
`,t.jsxs(n.p,{children:[`Each node is a `,t.jsx(n.strong,{children:`follower`}),`, a `,t.jsx(n.strong,{children:`candidate`}),` or the `,t.jsx(n.strong,{children:`leader`}),`. Time is divided into numbered `,t.jsx(n.strong,{children:`terms`}),`; each term has at most one leader. Every message carries the sender's term, and a node that sees a higher term immediately steps down to follower.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Raft node roles
stateDiagram-v2
  [*] --> Follower
  Follower --> Candidate: election timeout, no heartbeat
  Candidate --> Candidate: split vote, timeout, new term
  Candidate --> Leader: votes from majority
  Candidate --> Follower: sees leader or higher term
  Leader --> Follower: sees higher term
`})}),`
`,t.jsx(n.h3,{id:`leader-election`,children:`Leader election`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Followers expect periodic `,t.jsx(n.strong,{children:`heartbeats`}),` (empty `,t.jsx(n.code,{children:`AppendEntries`}),` calls) from the leader.`]}),`
`,t.jsxs(n.li,{children:[`If a follower hears nothing for its `,t.jsx(n.strong,{children:`election timeout`}),`, it becomes a candidate, increments the term, votes for itself and sends `,t.jsx(n.code,{children:`RequestVote`}),` to all peers.`]}),`
`,t.jsxs(n.li,{children:[`Each node votes for `,t.jsx(n.strong,{children:`at most one candidate per term`}),`, and only for a candidate whose log is `,t.jsx(n.strong,{children:`at least as up-to-date`}),` as its own.`]}),`
`,t.jsxs(n.li,{children:[`A candidate with votes from a `,t.jsx(n.strong,{children:`majority`}),` becomes leader and starts sending heartbeats.`]}),`
`,t.jsx(n.li,{children:`If the vote splits, nobody wins; the term times out and a new election starts.`}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Randomized timeouts`}),` (the paper suggests 150-300 ms) make it unlikely that two followers time out at the same moment, so split votes are rare and resolve quickly. Production systems use larger values; etcd defaults to a 100 ms heartbeat and a 1 s election timeout.`]}),`
`,t.jsx(n.h3,{id:`log-replication`,children:`Log replication`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant C as Client
  participant L as Leader (term 5)
  participant F1 as Follower 1
  participant F2 as Follower 2
  C->>L: SET x = 3
  L->>L: Append entry 8 (term 5) to log
  par replicate
    L->>F1: AppendEntries(entry 8, prev 7)
  and
    L->>F2: AppendEntries(entry 8, prev 7)
  end
  F1-->>L: Success
  Note over L: Majority (leader + F1) has 8, so commitIndex = 8
  L->>L: Apply 8 to state machine
  L-->>C: OK
  F2-->>L: Success (late)
  L->>F1: Next heartbeat carries commitIndex = 8
  L->>F2: Next heartbeat carries commitIndex = 8
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each entry has an `,t.jsx(n.strong,{children:`index`}),` and the `,t.jsx(n.strong,{children:`term`}),` it was created in.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`AppendEntries`}),` includes the index and term of the `,t.jsx(n.strong,{children:`previous`}),` entry. A follower rejects it if its log does not match there; the leader then walks back and overwrites the follower's conflicting suffix. This keeps all logs identical up to any matching point (the `,t.jsx(n.strong,{children:`log matching property`}),`).`]}),`
`,t.jsxs(n.li,{children:[`An entry is `,t.jsx(n.strong,{children:`committed`}),` once stored on a majority. The leader tracks the highest committed index (`,t.jsx(n.code,{children:`commitIndex`}),`) and tells followers in later messages; each node applies committed entries in order.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Put election and replication together: the walkthrough shows a three-node cluster losing its leader, electing a new one and committing the next write.`}),`
`,t.jsx(l,{title:`Leader crash, election, then a committed write`,height:340,nodes:[{id:`client`,label:`Client`,sub:`etcd client`,x:9,y:50,kind:`client`},{id:`n1`,label:`Node 1`,sub:`leader, term 5`,x:42,y:22,kind:`db`},{id:`n2`,label:`Node 2`,sub:`follower`,x:42,y:80,kind:`db`},{id:`n3`,label:`Node 3`,sub:`follower`,x:82,y:50,kind:`db`}],steps:[{from:`n1`,to:`n1`,label:`crash`,tone:`bad`,detail:`The leader of term 5 dies. Its log holds entries 1 to 8, all replicated to a majority.`},{from:`n2`,to:`n2`,label:`timeout, term 6`,tone:`warn`,detail:`No heartbeat for its randomized election timeout. Node 2 times out first, becomes a candidate, moves to term 6 and votes for itself.`},{from:`n2`,to:`n3`,label:`RequestVote(term 6, last 8/5)`,detail:`The vote request carries the index and term of its last log entry, so voters can refuse a candidate with an older log.`},{from:`n3`,to:`n2`,label:`VoteGranted`,tone:`ok`,detail:`Node 3 has not voted in term 6 and node 2’s log is at least as up to date. Two of three votes is a majority.`},{from:`n2`,to:`n3`,label:`AppendEntries heartbeat (t6)`,detail:`Node 2 is now leader and asserts it right away, so node 3 does not start its own election.`},{from:`client`,to:`n2`,label:`PUT x = 4`,detail:`The client timed out talking to node 1 and retries against the new leader.`},{from:`n2`,to:`n3`,label:`AppendEntries(#9, prev 8/5)`,detail:`The leader appends entry 9 in term 6 to its log and sends it with the index and term of the previous entry for the consistency check.`},{from:`n3`,to:`n2`,label:`success, match 9`,tone:`ok`,detail:`Node 3 has entry 8 from term 5, so the check passes and it stores entry 9.`},{from:`n2`,to:`n2`,label:`commitIndex = 9`,tone:`ok`,detail:`Leader plus node 3 is a majority, so entry 9 is committed and applied to the state machine.`},{from:`n2`,to:`client`,label:`OK`,tone:`ok`,detail:`Only a committed write is acknowledged. When node 1 restarts it sees term 6, becomes a follower and catches up.`}]}),`
`,t.jsx(n.h3,{id:`safety`,children:`Safety`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Election restriction`}),`: a node only votes for candidates whose log is at least as up-to-date, so every new leader already holds `,t.jsx(n.strong,{children:`all committed entries`}),` (leader completeness).`]}),`
`,t.jsxs(n.li,{children:[`A leader only counts replicas to commit entries from its `,t.jsx(n.strong,{children:`own term`}),`; older entries become committed indirectly. This avoids a subtle case where a committed-looking entry could be overwritten.`]}),`
`,t.jsx(n.li,{children:`Result: once an entry is committed, it is never lost or changed, even across leader changes.`}),`
`]}),`
`,t.jsx(n.h3,{id:`membership-changes-and-snapshots`,children:`Membership changes and snapshots`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Membership changes`}),`: adding or removing nodes is itself a log entry. Raft uses `,t.jsx(n.strong,{children:`joint consensus`}),` (old and new configuration must both agree during the transition) or, more commonly in practice, `,t.jsx(n.strong,{children:`one server at a time`}),` changes, which can never create two disjoint majorities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshots / log compaction`}),`: the log is periodically truncated after saving a snapshot of the state machine; slow or new followers receive the snapshot via `,t.jsx(n.code,{children:`InstallSnapshot`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Learners / non-voting members`}),`: new nodes catch up before they get a vote, so adding a node does not hurt availability.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`paxos-raft-and-zab`,children:`Paxos, Raft and ZAB`}),`
`,t.jsx(i,{items:[{title:`Paxos / Multi-Paxos`,tagline:`Lamport, the original`,points:[`Proposers, acceptors, learners; prepare and accept phases`,`Multi-Paxos adds a stable leader to skip the prepare phase`,`Proven and flexible, but famously hard to understand and implement`,`Used in Google Chubby and Spanner`]},{title:`Raft`,tagline:`Designed for understandability`,points:[`Strong leader; log entries only flow leader to followers`,`Clear election, replication and membership rules`,`Same fault tolerance as Multi-Paxos (2f + 1)`,`Used in etcd, Consul, CockroachDB, TiKV, Kafka KRaft`]},{title:`ZAB`,tagline:`ZooKeeper Atomic Broadcast`,points:[`Leader-based primary-backup broadcast built for ZooKeeper`,`Discovery, synchronization and broadcast phases`,`Guarantees ordered delivery of state changes from the primary`,`Used by Apache ZooKeeper (Hadoop, HBase, older Kafka)`]}]}),`
`,t.jsxs(n.p,{children:[`All three are `,t.jsx(n.strong,{children:`crash fault tolerant`}),` (CFT): they assume nodes stop, not lie. Tolerating malicious nodes needs `,t.jsx(n.strong,{children:`Byzantine fault tolerant`}),` (BFT) protocols such as PBFT, which require `,t.jsx(n.code,{children:`3f + 1`}),` nodes and are mainly used in blockchains.`]}),`
`,t.jsx(n.h2,{id:`leader-election-in-practice`,children:`Leader election in practice`}),`
`,t.jsxs(n.p,{children:[`Most applications do not implement Raft. They borrow consensus from a coordination service and use `,t.jsx(n.strong,{children:`leases`}),` or `,t.jsx(n.strong,{children:`locks`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`etcd`}),`: create a key with a `,t.jsx(n.strong,{children:`lease`}),` (TTL). The holder keeps it alive with heartbeats; if it dies, the lease expires and another candidate wins. Kubernetes controllers use `,t.jsx(n.code,{children:`Lease`}),` objects in the `,t.jsx(n.code,{children:`coordination.k8s.io`}),` API for exactly this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ZooKeeper`}),`: each candidate creates an `,t.jsx(n.strong,{children:`ephemeral sequential znode`}),`; the lowest sequence number is leader. If the leader's session dies, its znode disappears and the next node takes over.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Consul`}),`: sessions plus key locks.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Databases`}),`: a row lock or advisory lock with a timeout, for simple cases.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`split-brain-and-fencing-tokens`,children:`Split brain and fencing tokens`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Split brain`}),` is when two nodes both believe they are leader, for example after a long GC pause: the old leader's lease expired, a new leader was elected, then the old one wakes up and keeps writing.`]}),`
`,t.jsx(n.p,{children:`Two defences work together:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quorum`}),`: a leader can only be elected (and commit) with a majority, so two leaders cannot both make progress in the same term. A minority partition simply cannot elect anyone.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing tokens`}),`: every time the lock is granted, the lock service returns a `,t.jsx(n.strong,{children:`monotonically increasing number`}),` (etcd revision, ZooKeeper `,t.jsx(n.code,{children:`zxid`}),`). The protected resource (storage, DB) remembers the highest token it has seen and `,t.jsx(n.strong,{children:`rejects writes with a lower one`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant A as Worker A (old leader)
  participant LS as Lock service
  participant B as Worker B
  participant S as Storage
  A->>LS: Acquire lock
  LS-->>A: Granted, token 33
  Note over A: Long GC pause, lease expires
  B->>LS: Acquire lock
  LS-->>B: Granted, token 34
  B->>S: Write (token 34)
  S-->>B: OK, highest token = 34
  Note over A: Wakes up, still thinks it is leader
  A->>S: Write (token 33)
  S-->>A: Rejected, token 33 is older than 34
`})}),`
`,t.jsx(n.p,{children:`Leases alone are not enough, because clocks drift and processes pause. The resource itself must check the token.`}),`
`,t.jsx(n.h2,{id:`logical-clocks-lamport-timestamps-and-vector-clocks`,children:`Logical clocks: Lamport timestamps and vector clocks`}),`
`,t.jsxs(n.p,{children:[`Consensus orders events with a leader. Without one, systems use `,t.jsx(n.strong,{children:`logical clocks`}),` instead of wall clocks.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lamport timestamps`}),`: each node keeps a counter, increments it on every event, attaches it to messages, and on receipt sets `,t.jsx(n.code,{children:`counter = max(local, received) + 1`}),`. If A happened before B, then `,t.jsx(n.code,{children:`L(A)`}),` is less than `,t.jsx(n.code,{children:`L(B)`}),`. The reverse is not true: a smaller timestamp does not prove causality. Good for a consistent `,t.jsx(n.strong,{children:`total order`}),` (break ties by node ID).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector clocks`}),`: each node keeps one counter `,t.jsx(n.strong,{children:`per node`}),`. Comparing two vectors tells you whether one event happened before another or whether they are `,t.jsx(n.strong,{children:`concurrent`}),`. Used to detect conflicts in Dynamo-style stores; cost grows with the number of nodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid logical clocks (HLC)`}),`: physical time plus a logical counter, used by CockroachDB and others to stay close to wall-clock time while preserving causality.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`where-consensus-is-used`,children:`Where consensus is used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`System`}),t.jsx(n.th,{children:`Protocol`}),t.jsx(n.th,{children:`What it agrees on`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`etcd`}),t.jsx(n.td,{children:`Raft`}),t.jsx(n.td,{children:`Kubernetes cluster state, leases for controller leader election`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Consul`}),t.jsx(n.td,{children:`Raft`}),t.jsx(n.td,{children:`Service catalog, KV config, locks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache ZooKeeper`}),t.jsx(n.td,{children:`ZAB`}),t.jsx(n.td,{children:`Config, locks, leader election (HBase, Hadoop, older Kafka)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Apache Kafka (KRaft)`}),t.jsx(n.td,{children:`Raft variant`}),t.jsx(n.td,{children:`Cluster metadata, controller leader; ZooKeeper removed in Kafka 4.0 (2025)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`CockroachDB, TiKV / TiDB, YugabyteDB`}),t.jsx(n.td,{children:`Raft per range or shard`}),t.jsx(n.td,{children:`Replicated data, strongly consistent SQL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Google Spanner, Chubby`}),t.jsx(n.td,{children:`Paxos`}),t.jsx(n.td,{children:`Replicated data per split, lock service`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`MongoDB replica sets`}),t.jsx(n.td,{children:`Raft-inspired protocol`}),t.jsx(n.td,{children:`Primary election, majority-committed writes`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Milestones in practical consensus
timeline
  title Consensus in practice
  1985 : FLP impossibility result
  1998 : Paxos paper The Part-Time Parliament published
  2006 : Google Chubby lock service (Paxos)
  2008 : Apache ZooKeeper (ZAB)
  2013 : etcd released
  2014 : Raft paper published
  2022 : Kafka KRaft marked production ready
  2025 : Kafka 4.0 drops ZooKeeper entirely
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Strong consistency: one agreed history, linearizable reads and writes`,`Automatic failover: a new leader is elected in seconds without humans`,`Tolerates f crash failures with 2f + 1 nodes`,`Mature, battle-tested implementations (etcd, ZooKeeper, Raft libraries)`],cons:[`Every write needs a majority round trip: higher latency, especially across regions`,`Throughput is limited by the single leader`,`Unavailable on the minority side of a partition (CP)`,`Tricky to implement correctly; use a proven library or service`,`Adding voters makes writes slower, not faster`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use, don't build`}),`: rely on etcd, ZooKeeper, Consul or a well-tested Raft library instead of writing your own.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`3 or 5 voters`}),` spread across `,t.jsx(n.strong,{children:`3 availability zones`}),`, so losing one zone keeps a majority.`]}),`
`,t.jsxs(n.li,{children:[`Keep the consensus store for `,t.jsx(n.strong,{children:`small, critical metadata`}),` (config, leaders, locks), not bulk data.`]}),`
`,t.jsxs(n.li,{children:[`Always use `,t.jsx(n.strong,{children:`fencing tokens`}),` when a lease protects an external resource.`]}),`
`,t.jsxs(n.li,{children:[`Tune `,t.jsx(n.strong,{children:`heartbeat and election timeouts`}),` to your network: too short causes needless elections, too long slows failover.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`non-voting learners`}),` to add nodes and to serve reads far away.`]}),`
`,t.jsx(n.li,{children:`Monitor leader changes, commit latency and disk fsync latency; slow disks are a top cause of etcd trouble.`}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0 (March 2025) removed ZooKeeper`}),`: clusters now run only in `,t.jsx(n.strong,{children:`KRaft`}),` mode, where a Raft-based controller quorum stores metadata inside Kafka itself. Migration from ZooKeeper must happen on a 3.x bridge release first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Raft is the default choice`}),` for new systems: distributed SQL (CockroachDB, TiDB, YugabyteDB), Redpanda, ClickHouse Keeper (a ZooKeeper-compatible Raft service) and RabbitMQ quorum queues all use it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes coordinated leader election`}),` (alpha in v1.31, 2024) lets the control plane pick leaders by version during upgrades, building on `,t.jsx(n.code,{children:`Lease`}),` objects in etcd.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leaderless and multi-leader consensus`}),` research (EPaxos-style protocols) and active-active multi-region databases like Aurora DSQL aim to cut the cross-region leader round trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic simulation testing`}),` (popularised by FoundationDB, now offered by companies like Antithesis) and Jepsen analyses are the standard way to find consensus bugs before production does.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`committee with a chairperson`}),`. The chair (leader) proposes each decision and writes it in the minutes (log). A decision is final once a majority of members has signed it. If the chair stops showing up, members wait a random while, then someone calls a vote for a new chair for the next session (term). A rule that every decision needs a majority means two half-rooms can never both elect a chair. An old chair who returns from a long holiday with outdated minutes is ignored, because the session number on the new minutes is higher (fencing).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why do consensus clusters use an odd number of nodes?`,children:t.jsxs(n.p,{children:[`Fault tolerance depends on the majority size: `,t.jsx(n.code,{children:`N`}),` nodes tolerate `,t.jsx(n.code,{children:`floor((N - 1) / 2)`}),` failures. 3 nodes tolerate 1, 4 nodes still tolerate only 1 (quorum is 3), and 5 tolerate 2. An even node adds cost and write latency without extra tolerance, and an even split during a partition can leave `,t.jsx(n.strong,{children:`no`}),` side with a majority. So 3 or 5 voters is standard.`]})}),`
`,t.jsxs(c,{q:`What happens in Raft when the leader dies?`,children:[t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Followers stop receiving heartbeats.`}),`
`,t.jsxs(n.li,{children:[`The first follower whose randomized election timeout fires becomes a `,t.jsx(n.strong,{children:`candidate`}),`, increments the term and requests votes.`]}),`
`,t.jsx(n.li,{children:`Nodes grant their vote only if the candidate's log is at least as up-to-date as theirs.`}),`
`,t.jsxs(n.li,{children:[`With a majority, it becomes `,t.jsx(n.strong,{children:`leader`}),` and starts heartbeats; uncommitted entries from the old leader may be overwritten, but `,t.jsx(n.strong,{children:`committed entries are never lost`}),`.`]}),`
`]}),t.jsx(n.p,{children:`Failover typically takes one election timeout plus one round trip: hundreds of milliseconds to a few seconds. Clients retry against the new leader, so writes should be idempotent.`})]}),`
`,t.jsxs(c,{q:`What is split brain and how do you prevent it?`,children:[t.jsx(n.p,{children:`Split brain is two nodes acting as leader at the same time, for example after a network partition or a long GC pause. Prevent it with:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Majority quorums`}),`: only the side with a majority can elect a leader or commit writes; a minority leader cannot make progress.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Terms / epochs`}),`: nodes reject messages from older terms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing tokens`}),`: the lock service issues increasing tokens and the protected resource rejects writes with an older token.`]}),`
`,t.jsx(n.li,{children:`Avoid two-node clusters without a tie-breaker (witness or arbiter).`}),`
`]})]}),`
`,t.jsx(c,{q:`Raft vs Paxos: what is the difference?`,children:t.jsxs(n.p,{children:[`Both solve the same problem with the same fault tolerance (`,t.jsx(n.code,{children:`2f + 1`}),` nodes for `,t.jsx(n.code,{children:`f`}),` crash failures). `,t.jsx(n.strong,{children:`Paxos`}),` is a minimal single-value protocol; building a replicated log (Multi-Paxos) leaves many details open and is hard to get right. `,t.jsx(n.strong,{children:`Raft`}),` is a complete log-replication design with a strong leader, explicit election rules, log matching and membership changes, specified so that engineers can implement it. Raft is essentially a particular, well-specified form of Multi-Paxos, which is why most new systems choose it.`]})}),`
`,t.jsx(c,{q:`How do Kubernetes and Kafka use consensus?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kubernetes`}),`: all cluster state is stored in `,t.jsx(n.strong,{children:`etcd`}),`, a Raft-replicated KV store, usually 3 or 5 members. Controllers and schedulers run several replicas and use `,t.jsx(n.code,{children:`Lease`}),` objects in etcd for `,t.jsx(n.strong,{children:`leader election`}),`, so only one is active.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka`}),`: in `,t.jsx(n.strong,{children:`KRaft`}),` mode a quorum of controllers runs a Raft variant to replicate cluster metadata (topics, partitions, partition leaders). One controller is active. Since Kafka 4.0 this is the only mode; ZooKeeper is gone. Partition data replication itself uses the separate ISR mechanism, not Raft.`]}),`
`]})}),`
`,t.jsx(c,{q:`What is a fencing token and why are leases alone not enough?`,children:t.jsxs(n.p,{children:[`A lease says "you are leader until time T", but the holder can pause (GC, VM freeze) or its clock can drift, so it may keep acting after the lease expired and a new leader was chosen. A `,t.jsx(n.strong,{children:`fencing token`}),` is a number that increases every time the lock is granted. The client sends it with each write, and the storage rejects any token lower than the highest one it has seen. That makes safety depend on the resource's check, not on timing.`]})}),`
`,t.jsx(c,{q:`What does the FLP impossibility result mean in practice?`,children:t.jsxs(n.p,{children:[`It proves that in a purely asynchronous network no deterministic algorithm can guarantee consensus terminates if even one node can crash, since a slow node is indistinguishable from a dead one. In practice, protocols like Raft and Paxos are always `,t.jsx(n.strong,{children:`safe`}),` and use `,t.jsx(n.strong,{children:`timeouts`}),` (assuming the network is usually timely) to guarantee `,t.jsx(n.strong,{children:`progress`}),` most of the time. Under very bad conditions they may stall, but they never disagree.`]})}),`
`,t.jsxs(c,{q:`Lamport timestamps vs vector clocks: when do you use each?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lamport timestamps`}),`: one counter per node, gives a total order consistent with causality. Cheap, but cannot tell whether two events were concurrent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector clocks`}),`: one counter per node in every timestamp. Can detect `,t.jsx(n.strong,{children:`concurrent`}),` updates, which is what Dynamo-style stores need to find conflicts. Cost grows with the number of nodes.`]}),`
`]}),t.jsx(n.p,{children:`Use Lamport when you need a consistent ordering, vector clocks when you must detect conflicts.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Consensus = `,t.jsx(n.strong,{children:`a majority agrees on one ordered log`}),`. In interviews: explain quorums and why `,t.jsx(n.code,{children:`2f + 1`}),` (odd sizes), walk through Raft election and log replication, explain commit on majority, prevent split brain with quorums and `,t.jsx(n.strong,{children:`fencing tokens`}),`, and name real users: etcd for Kubernetes, Kafka KRaft, CockroachDB.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};