import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Quorums & Split Brain`,summary:`How overlapping majorities keep replicas agreeing, and how fencing, leases and witnesses stop two leaders from both accepting writes.`,level:`Advanced`,tags:[`quorum`,`N R W`,`sloppy quorum`,`hinted handoff`,`Raft`,`split brain`,`fencing token`,`STONITH`,`witness`,`lease`],order:11};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`quorum`}),` is the minimum number of replicas that must take part in an operation so that any two operations overlap. With `,t.jsx(n.code,{children:`N`}),` replicas, reads from `,t.jsx(n.code,{children:`R`}),` and writes to `,t.jsx(n.code,{children:`W`}),` overlap when `,t.jsx(n.code,{children:`R + W > N`}),`; leader elections need a strict `,t.jsx(n.strong,{children:`majority`}),` so at most one side of a network split can win. `,t.jsx(n.strong,{children:`Split brain`}),` is when two nodes both believe they are the leader and both accept writes. Prevent it with majority quorums, `,t.jsx(n.strong,{children:`fencing tokens`}),`, `,t.jsx(n.strong,{children:`leases`}),`, `,t.jsx(n.strong,{children:`STONITH`}),` and `,t.jsx(n.strong,{children:`witness`}),` nodes, and use odd cluster sizes.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Quorum`}),`: a subset of nodes large enough that any two such subsets share at least one node. That shared node carries information from one operation to the other.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Majority quorum`}),`: more than half of the voting members, `,t.jsx(n.code,{children:`floor(N/2) + 1`}),`. Two majorities of the same cluster always intersect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Split brain`}),`: after a network partition or a stalled node, two parts of the cluster each act as the authority. Both accept writes, the data diverges, and merging it later is often impossible without loss.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Quorums are how replicated databases stay correct `,t.jsx(n.strong,{children:`without every node being up`}),`: 3 of 5 is enough.`]}),`
`,t.jsx(n.li,{children:`Split brain is one of the most damaging failures in practice: duplicated orders, overwritten rows, two primaries replicating conflicting data, hours of manual reconciliation.`}),`
`,t.jsx(n.li,{children:`The failure modes are subtle: a long GC pause, a VM freeze or an asymmetric network link can create a "zombie" leader that does not know it was replaced.`}),`
`]}),`
`,t.jsx(n.h2,{id:`quorum-math-n-r-w`,children:`Quorum math: N, R, W`}),`
`,t.jsxs(n.p,{children:[`In Dynamo-style leaderless stores, each key lives on `,t.jsx(n.code,{children:`N`}),` replicas. A write waits for `,t.jsx(n.code,{children:`W`}),` acknowledgements, a read waits for `,t.jsx(n.code,{children:`R`}),` responses.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`R + W > N`}),`: every read set overlaps every write set, so a read sees at least one copy of the latest acknowledged write.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`W > N / 2`}),`: two concurrent writes overlap, so they cannot both be acknowledged by disjoint replicas.`]}),`
`,t.jsxs(n.li,{children:[`Tolerance: writes keep working with `,t.jsx(n.code,{children:`N - W`}),` replicas down, reads with `,t.jsx(n.code,{children:`N - R`}),` down.`]}),`
`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`N`}),t.jsx(n.th,{children:`W`}),t.jsx(n.th,{children:`R`}),t.jsx(n.th,{children:`Overlap?`}),t.jsx(n.th,{children:`Write survives`}),t.jsx(n.th,{children:`Read survives`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Yes, 4 > 3`}),t.jsx(n.td,{children:`1 down`}),t.jsx(n.td,{children:`1 down`}),t.jsxs(n.td,{children:[`Default strong-ish setting (Cassandra `,t.jsx(n.code,{children:`QUORUM`}),`)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Yes, 4 > 3`}),t.jsx(n.td,{children:`0 down`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`Read-heavy, rare writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Yes, 4 > 3`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`0 down`}),t.jsx(n.td,{children:`Write-heavy, rare reads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`No, 2 is not more than 3`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`Lowest latency, eventual only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Yes, 6 > 5`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`2 down`}),t.jsx(n.td,{children:`Higher durability`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% N = 5, W = 3, R = 3: any read set shares at least one node with the write set
flowchart LR
  subgraph WS ["Write set W = 3"]
    A["Node A: v2"]
    B["Node B: v2"]
    C["Node C: v2"]
  end
  D["Node D: v1"]
  E["Node E: v1"]
  RS(["Read set R = 3: C, D, E"]) --> C
  RS --> D
  RS --> E
  C -. "overlap returns v2" .-> RS
`})}),`
`,t.jsxs(n.p,{children:[`Caveats even when `,t.jsx(n.code,{children:`R + W > N`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Concurrent writes, failed partial writes and clock-based last-write-wins can still return surprising results, so quorum reads are `,t.jsx(n.strong,{children:`not automatically linearizable`}),`.`]}),`
`,t.jsx(n.li,{children:`Read repair and anti-entropy are needed to bring the remaining replicas up to date.`}),`
`]}),`
`,t.jsx(n.h2,{id:`sloppy-quorums-and-hinted-handoff`,children:`Sloppy quorums and hinted handoff`}),`
`,t.jsxs(n.p,{children:[`The original Amazon `,t.jsx(n.strong,{children:`Dynamo`}),` paper (2007) relaxed the quorum for availability:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`If some of the key's home replicas are unreachable, the coordinator writes to `,t.jsx(n.strong,{children:`other healthy nodes`}),` further along the hash ring until it has `,t.jsx(n.code,{children:`W`}),` acks. That is a `,t.jsx(n.strong,{children:`sloppy quorum`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Each stand-in stores a `,t.jsx(n.strong,{children:`hint`}),` naming the real owner. When the owner comes back, the hint is replayed to it (`,t.jsx(n.strong,{children:`hinted handoff`}),`) and deleted.`]}),`
`,t.jsxs(n.li,{children:[`Trade-off: writes stay available during failures, but `,t.jsx(n.code,{children:`R + W > N`}),` no longer guarantees overlap, because the read may hit the home replicas while the write sits on stand-ins.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Cassandra uses hinted handoff to speed up recovery, but `,t.jsx(n.strong,{children:`hints do not count toward the consistency level`}),` (except `,t.jsx(n.code,{children:`ANY`}),`), so its quorums remain strict.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Sloppy quorum: home replica B is down, node D holds a hint and hands it back later
sequenceDiagram
  autonumber
  participant Co as Coordinator
  participant A as Node A (home)
  participant B as Node B (home, down)
  participant C as Node C (home)
  participant D as Node D (stand-in)
  Co->>A: put k=v
  Co->>B: put k=v
  Note over B: unreachable
  Co->>C: put k=v
  Co->>D: put k=v with hint for B
  A-->>Co: ack
  D-->>Co: ack
  Note over Co: W = 2 met, success
  Note over B: B recovers
  D->>B: hinted handoff k=v
  B-->>D: ack, D deletes hint
`})}),`
`,t.jsx(n.h2,{id:`majority-quorums-in-raft`,children:`Majority quorums in Raft`}),`
`,t.jsx(n.p,{children:`Raft (and Paxos, ZAB) use majorities for both decisions:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Election`}),`: a candidate needs votes from a majority, and each node votes once per term. Two majorities intersect, so at most one leader per term.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commit`}),`: an entry is committed once a majority stores it. Any future leader must have won a majority vote, and voters reject candidates with less up-to-date logs, so committed entries survive.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CheckQuorum`}),`: a leader that has not heard from a majority within an election timeout steps down, so the old leader on the minority side stops claiming leadership.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PreVote`}),`: a node first checks it could win before bumping the term, so a node that was briefly cut off does not disrupt a healthy leader when it reconnects.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`even-vs-odd-cluster-sizes`,children:`Even vs odd cluster sizes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Nodes`}),t.jsx(n.th,{children:`Majority`}),t.jsx(n.th,{children:`Failures tolerated`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`No redundancy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`Worse than 1: either node down stops writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Smallest useful cluster`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Same tolerance as 3, slower commits, and a 2/2 split leaves no majority`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`5`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Common for etcd, ZooKeeper, Kafka KRaft controllers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`7`}),t.jsx(n.td,{children:`4`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`Rarely worth the extra write latency`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Adding a 4th node buys nothing for fault tolerance, and an even split leaves `,t.jsx(n.strong,{children:`neither`}),` side with a majority, so the whole cluster stops. Use odd numbers, or add a lightweight `,t.jsx(n.strong,{children:`witness`}),` to break ties.`]}),`
`,t.jsx(n.h2,{id:`what-causes-split-brain`,children:`What causes split brain`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network partition`}),` between data centres or racks, where each side can still reach clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Asymmetric links`}),`: A can reach B but B cannot reach A, so each side's failure detector disagrees.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Process pauses`}),`: a stop-the-world GC, VM migration or swapping freezes the leader for longer than its lease. It wakes up and keeps writing as if nothing happened.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Failover tooling without quorum`}),`: a script or orchestrator promotes a replica when it cannot reach the primary, while the primary is in fact alive and serving another group of clients.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Two-node clusters`}),` where each node decides the other is dead.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A typical incident pattern: a brief cross-region network blip triggers automatic database failover to the other region. Some application servers keep writing to the old primary, others write to the new one. When the network heals, both primaries hold writes the other does not have, and replication cannot simply resume. Teams then spend hours reconciling rows by hand. The lesson is the same each time: failover must be decided by a quorum, and the old primary must be `,t.jsx(n.strong,{children:`fenced`}),` before the new one takes writes.`]}),`
`,t.jsx(n.h2,{id:`how-to-prevent-split-brain`,children:`How to prevent split brain`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Technique`}),t.jsx(n.th,{children:`How it works`}),t.jsx(n.th,{children:`Examples`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Majority quorum`}),t.jsx(n.td,{children:`Only the side with more than half of the voters may elect a leader or commit`}),t.jsx(n.td,{children:`Raft in etcd, Consul, CockroachDB; ZooKeeper ZAB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fencing tokens`}),t.jsx(n.td,{children:`Every new leader or lock holder gets a strictly increasing number; storage rejects requests with an older number`}),t.jsx(n.td,{children:`Raft term, ZooKeeper zxid, etcd lease revision, Kafka controller epoch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Leases`}),t.jsx(n.td,{children:`Leadership is valid only until a time limit; the leader must stop before it expires and others wait longer than it to take over`}),t.jsx(n.td,{children:`Kubernetes Lease objects, Chubby, Spanner leader leases`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`STONITH`}),t.jsx(n.td,{children:`Shoot The Other Node In The Head: power off or isolate the old node through an out-of-band channel before promoting`}),t.jsx(n.td,{children:`Pacemaker fencing via IPMI, cloud API instance stop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Witness / arbiter`}),t.jsx(n.td,{children:`A small voting member with no data that breaks ties between two data nodes or two sites`}),t.jsx(n.td,{children:`MongoDB arbiter, Windows Server cluster witness, Aurora DSQL witness Region`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Storage-level fencing`}),t.jsx(n.td,{children:`Revoke the old node's access at the storage layer`}),t.jsx(n.td,{children:`SCSI persistent reservations, revoking IAM credentials, conditional writes on object storage`})]})]})]}),`
`,t.jsx(n.h3,{id:`fencing-tokens-in-detail`,children:`Fencing tokens in detail`}),`
`,t.jsxs(n.p,{children:[`A lease or lock alone is not enough: a paused process cannot know its lease expired. So the `,t.jsx(n.strong,{children:`resource itself`}),` must check.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Each time leadership changes, the lock service hands out a higher token (for Raft, the term number).`}),`
`,t.jsx(n.li,{children:`The leader sends the token with every write to storage.`}),`
`,t.jsxs(n.li,{children:[`Storage remembers the highest token it has seen and `,t.jsx(n.strong,{children:`rejects any lower one`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The zombie leader's writes now fail loudly instead of corrupting data.`}),`
`,t.jsx(n.h2,{id:`walkthrough-a-partition-in-a-five-node-cluster`,children:`Walkthrough: a partition in a five-node cluster`}),`
`,t.jsxs(n.p,{children:[`A five-node Raft cluster. Node n1 is leader in term 3. A network partition separates `,t.jsx(n.code,{children:`n1, n2`}),` from `,t.jsx(n.code,{children:`n3, n4, n5`}),`. The leader also writes to an external object store, which checks a fencing token equal to the Raft term.`]}),`
`,t.jsx(c,{title:`Partition: majority elects, minority steps down, stale write fenced`,height:400,nodes:[{id:`n1`,label:`n1`,sub:`leader, term 3`,x:10,y:22,kind:`service`},{id:`n2`,label:`n2`,sub:`follower`,x:10,y:74,kind:`service`},{id:`n3`,label:`n3`,sub:`follower`,x:46,y:14,kind:`service`},{id:`n4`,label:`n4`,sub:`follower`,x:46,y:50,kind:`service`},{id:`n5`,label:`n5`,sub:`follower`,x:46,y:86,kind:`service`},{id:`store`,label:`Object store`,sub:`highest token: 3`,x:84,y:50,kind:`db`}],steps:[{from:`n1`,to:`n3`,label:`AppendEntries term=3 (dropped)`,tone:`bad`,detail:`The partition cuts n1 and n2 off from n3, n4 and n5. Heartbeats from n1 never arrive on the other side.`},{from:`n3`,to:`n3`,label:`election timeout, term=4`,tone:`warn`,detail:`n3 hears no heartbeat for its randomised timeout, becomes a candidate, increments the term to 4 and votes for itself.`},{from:`n3`,to:`n4`,label:`RequestVote term=4`,detail:`n3 asks the nodes it can reach for votes. Its log is as up to date as theirs, so they can grant.`},{from:`n5`,to:`n3`,label:`VoteGranted (3 of 5)`,tone:`ok`,detail:`n4 and n5 both vote yes. With its own vote n3 has 3 of 5, a majority. n3 is leader for term 4.`},{from:`n3`,to:`store`,label:`PUT /ledger token=4`,tone:`ok`,detail:`The new leader writes to the object store with its term as fencing token. The store records 4 as the highest token seen.`},{from:`n1`,to:`n2`,label:`AppendEntries term=3`,tone:`warn`,detail:`n1 still thinks it is leader and tries to replicate a client write. Only n2 acknowledges: 2 of 5 is not a majority, so the entry can never commit.`},{from:`n1`,to:`store`,label:`PUT /ledger token=3`,tone:`bad`,detail:`Before noticing it lost quorum, n1 sends a side-effect write to the store with its old token. This is the dangerous zombie write.`},{from:`store`,to:`n1`,label:`409 Conflict: token 3 below 4`,tone:`bad`,detail:`The store compares tokens and rejects the stale write. Data stays consistent even though two nodes briefly both believed they were leader.`},{from:`n1`,to:`n1`,label:`CheckQuorum failed: step down`,tone:`warn`,detail:`n1 has not heard from a majority within an election timeout, so it steps down to follower and stops accepting client requests.`},{from:`n3`,to:`n1`,label:`partition heals: term=4`,tone:`ok`,detail:`When the network recovers, n1 and n2 see the higher term, accept n3 as leader and discard their uncommitted term 3 entry.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The same partition as a state view: only one side can reach 3 votes
flowchart LR
  subgraph MIN ["Minority side: 2 of 5"]
    N1["n1: old leader, term 3"]
    N2["n2"]
  end
  subgraph MAJ ["Majority side: 3 of 5"]
    N3["n3: new leader, term 4"]
    N4["n4"]
    N5["n5"]
  end
  N1 -. "cannot commit, steps down" .-> N2
  N3 --> N4
  N3 --> N5
  MIN -. "partition" .- MAJ
`})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-strict-quorums`,children:`Advantages and disadvantages of strict quorums`}),`
`,t.jsx(o,{pros:[`Mathematically guarantees at most one leader per term and no lost committed writes`,`Survives f failures with 2f + 1 nodes, automatically`,`Tunable R and W let you trade read latency against write latency`,`Combined with fencing, even zombie leaders cannot corrupt data`],cons:[`Minority side cannot serve writes during a partition`,`Every write waits for the slowest node in the fastest majority, often cross-zone`,`Even-sized clusters waste a node and can deadlock on a tie`,`Sloppy quorums restore availability but give up the overlap guarantee`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`3 or 5 voters`}),`, spread across `,t.jsx(n.strong,{children:`3 failure domains`}),` (zones or regions). With only two sites, place a `,t.jsx(n.strong,{children:`witness`}),` in a third.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never promote a replica on "cannot reach primary" alone.`}),` Require a quorum decision from a coordinator such as etcd, ZooKeeper or Consul.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fence before you promote`}),`: revoke the old primary's access (STONITH, storage reservation, credentials) or make every downstream check a fencing token.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.strong,{children:`lease durations longer than clock drift plus pause time`}),` and have leaders stop work before their lease ends.`]}),`
`,t.jsxs(n.li,{children:[`Enable `,t.jsx(n.strong,{children:`CheckQuorum and PreVote`}),` in Raft deployments.`]}),`
`,t.jsxs(n.li,{children:[`Test with `,t.jsx(n.strong,{children:`partition and pause injection`}),` (Jepsen, chaos tooling), not just node kills.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`etcd and Kubernetes`}),`: a 3 or 5 member etcd cluster stores all cluster state; controllers use Lease objects for leader election.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka KRaft`}),`: a quorum of controllers runs Raft for metadata, and the controller epoch fences stale controllers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB replica sets`}),`: elections need a majority of voting members; an arbiter can supply the tie-breaking vote; a primary that loses contact with a majority steps down.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra and DynamoDB-style stores`}),`: tunable N, R, W per request with hinted handoff for recovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pacemaker clusters`}),`: STONITH fencing through power controllers before moving a shared-disk service.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka 4.0 (March 2025) removed ZooKeeper entirely`}),`; all clusters now use KRaft, a Raft-based controller quorum.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Witness Regions in managed databases.`}),` Amazon Aurora DSQL multi-Region clusters (generally available in 2025) use two peered Regions plus a witness Region that takes part in the quorum, so either full Region can fail without split brain.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conditional writes on object storage.`}),` Amazon S3 added `,t.jsx(n.code,{children:`If-None-Match`}),` (August 2024) and `,t.jsx(n.code,{children:`If-Match`}),` (November 2024) conditional writes, making it practical to build leader election and fencing directly on top of S3.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Raft safety features by default.`}),` Production Raft libraries increasingly ship with PreVote and CheckQuorum enabled, reducing disruptive elections after partitions.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Strict quorum`,tagline:`Fixed home replicas, R + W > N`,points:[`Overlap guaranteed`,`Fails writes when too many home replicas are down`,`Cassandra QUORUM, Raft majority`]},{title:`Sloppy quorum`,tagline:`Any N healthy nodes`,points:[`Always writable while enough nodes are up`,`Overlap not guaranteed`,`Dynamo paper, hinted handoff`]},{title:`Single leader without quorum`,tagline:`Failover by timeout or script`,points:[`Simple and fast`,`Split brain on partitions or pauses`,`Needs external fencing to be safe`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`board of five directors`}),` can act only when three agree. If the board is split across two rooms with no phone line, the room with three people can still make decisions and the room with two cannot, so there is never a second set of conflicting decisions. Fencing tokens are numbered company stamps: the bank only accepts documents with the newest stamp number, so an old director who has not heard the news cannot sign anything that counts.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(s,{q:`What does R + W > N guarantee, and what does it not?`,children:[t.jsxs(n.p,{children:[`It guarantees every read quorum overlaps every write quorum, so at least one replica in the read set has the latest `,t.jsx(n.strong,{children:`acknowledged`}),` write, and the reader can pick it by version.`]}),t.jsxs(n.p,{children:[`It does not guarantee linearizability: concurrent writes, partially failed writes that reached fewer than `,t.jsx(n.code,{children:`W`}),` replicas, last-write-wins with skewed clocks and sloppy quorums can all produce stale or inconsistent reads. Read repair and conditional writes are still needed.`]})]}),`
`,t.jsx(s,{q:`What is a sloppy quorum and hinted handoff?`,children:t.jsxs(n.p,{children:[`When some home replicas for a key are down, a `,t.jsx(n.strong,{children:`sloppy quorum`}),` accepts writes on other healthy nodes so that `,t.jsx(n.code,{children:`W`}),` acks are still reached. Each stand-in keeps a `,t.jsx(n.strong,{children:`hint`}),` naming the intended owner and replays the write when the owner returns (`,t.jsx(n.strong,{children:`hinted handoff`}),`). This keeps writes available during failures, but a read on the home replicas may miss the write, so the `,t.jsx(n.code,{children:`R + W > N`}),` overlap no longer holds.`]})}),`
`,t.jsx(s,{q:`Why should a consensus cluster have an odd number of nodes?`,children:t.jsx(n.p,{children:`Fault tolerance depends on the majority size. 3 nodes tolerate 1 failure; 4 nodes need 3 for a majority and still tolerate only 1, while adding latency and cost. Worse, an even cluster can split 2/2, leaving neither side with a majority and stopping writes. With an odd count one side always has the majority, or you add a lightweight witness to break ties.`})}),`
`,t.jsx(s,{q:`What is split brain and what typically causes it?`,children:t.jsx(n.p,{children:`Two nodes both believe they are the leader or primary and both accept writes, so the data diverges. Causes: network partitions where both sides still reach clients, asymmetric links, long GC or VM pauses that outlast a lease, failover scripts that promote a replica without a quorum decision, and two-node clusters where each assumes the other died.`})}),`
`,t.jsx(s,{q:`How do fencing tokens work and why is a lease alone not enough?`,children:t.jsxs(n.p,{children:[`A process holding a lease cannot tell if it paused past the expiry; when it resumes it may write as if it still held the lease. With `,t.jsx(n.strong,{children:`fencing tokens`}),`, each new lease or leader gets a strictly increasing number, every write carries it, and the storage rejects any token lower than the highest it has seen. The zombie's write fails. The check must happen at the resource, not in the client.`]})}),`
`,t.jsx(s,{q:`What is STONITH and when would you use it instead of fencing tokens?`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Shoot The Other Node In The Head`}),`: before promoting a standby, forcibly power off or isolate the old primary through an out-of-band path (IPMI, PDU, cloud API). Use it when the shared resource cannot check tokens, for example a shared disk, a legacy database or a floating IP. It guarantees the old node cannot write because it is not running.`]})}),`
`,t.jsxs(s,{q:`You run a primary in region A and a standby in region B. How do you make failover safe?`,children:[t.jsx(n.p,{children:`Two sites cannot form a safe majority on their own, so:`}),t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Put a `,t.jsx(n.strong,{children:`witness or quorum service`}),` (etcd, ZooKeeper, a cloud witness) in a third location. Failover requires a majority of the three.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fence`}),` the old primary before promotion: revoke its credentials, detach storage or stop it via the cloud API.`]}),`
`,t.jsxs(n.li,{children:[`Make clients discover the primary through the quorum service, and have writes carry a `,t.jsx(n.strong,{children:`fencing epoch`}),`.`]}),`
`,t.jsx(n.li,{children:`Accept that if region A is cut off but alive, it must stop taking writes; that is the price of avoiding split brain.`}),`
`]})]}),`
`,t.jsx(s,{q:`In a five-node Raft cluster partitioned 2/3, what happens on each side?`,children:t.jsx(n.p,{children:`The 3-node side times out, elects a new leader with a higher term (3 votes is a majority) and keeps committing writes. On the 2-node side, the old leader can still receive requests but can never get a majority to commit them; with CheckQuorum it steps down after an election timeout. When the partition heals, the old nodes see the higher term, become followers and discard their uncommitted entries. No committed write is lost.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Quorums work because `,t.jsx(n.strong,{children:`two majorities always overlap`}),`: `,t.jsx(n.code,{children:`R + W > N`}),` for reads and writes, `,t.jsx(n.code,{children:`floor(N/2) + 1`}),` for elections. Split brain happens when something decides leadership without a quorum or when a zombie leader keeps writing. Prevent it with odd cluster sizes or witnesses, quorum-based failover, leases and, above all, `,t.jsx(n.strong,{children:`fencing at the resource`}),`.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};