import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Clocks, Lamport & Vector Clocks`,summary:`Why machine clocks cannot order events in a distributed system, and the logical, hybrid and bounded clocks that can.`,level:`Advanced`,tags:[`clock skew`,`NTP`,`PTP`,`Lamport timestamps`,`vector clocks`,`HLC`,`TrueTime`,`last-write-wins`,`CockroachDB`,`Spanner`],order:10};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Wall clocks on different machines drift apart and can even jump backwards, so comparing timestamps from two servers does not tell you which event came first. `,t.jsx(n.strong,{children:`Lamport timestamps`}),` give a cheap order consistent with cause and effect. `,t.jsx(n.strong,{children:`Vector clocks`}),` go further and detect when two events are `,t.jsx(n.strong,{children:`concurrent`}),`. `,t.jsx(n.strong,{children:`Hybrid logical clocks`}),` (CockroachDB) mix physical time with a logical counter, and `,t.jsx(n.strong,{children:`TrueTime`}),` (Spanner) exposes the clock error as an interval and waits it out.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsx(n.p,{children:`In a distributed system there is no shared clock. Each machine has its own quartz oscillator and its own idea of "now". Ordering then means one of three things:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Physical time`}),`: what the machine clock says (time of day, synchronised by NTP or PTP).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Logical time`}),`: counters that capture the `,t.jsx(n.strong,{children:`happened-before`}),` relation (Lamport, 1978) without caring about real seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid or bounded time`}),`: physical time plus extra information (a logical counter, or an explicit error bound) so it can be both close to real time and safe for ordering.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Happened-before`}),` (written `,t.jsx(n.code,{children:`a → b`}),`) holds when a and b are on the same process and a came first, or a is the sending of a message and b is its receipt, or there is a chain of these. If neither `,t.jsx(n.code,{children:`a → b`}),` nor `,t.jsx(n.code,{children:`b → a`}),`, the events are `,t.jsx(n.strong,{children:`concurrent`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-wall-clocks-lie`,children:`Why wall clocks lie`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drift`}),`: quartz clocks typically drift by tens of parts per million, which is a few seconds per day if left unsynchronised.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Skew between machines`}),`: NTP over the public internet usually keeps clocks within a few to tens of milliseconds; inside a data centre often within a millisecond. Under load or misconfiguration it can be far worse.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jumps`}),`: when NTP corrects a large offset it can `,t.jsx(n.strong,{children:`step`}),` the clock, including backwards. A VM resumed after migration can be seconds off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leap seconds`}),`: a 61-second minute broke software in 2012 (Linux kernel livelocks hit several large sites) and in 2017 (a DNS provider outage caused by time appearing to go backwards). Large providers now `,t.jsx(n.strong,{children:`smear`}),` the leap second over many hours instead.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monotonic vs wall clock`}),`: `,t.jsx(n.code,{children:`CLOCK_MONOTONIC`}),` (or `,t.jsx(n.code,{children:`performance.now()`}),`, `,t.jsx(n.code,{children:`System.nanoTime()`}),`) never goes backwards and is right for measuring durations, but its value means nothing on another machine.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% NTP hierarchy: accuracy degrades with each stratum and with network delay
flowchart TB
  GPS["Stratum 0: GPS / atomic clock"] --> S1["Stratum 1: time server"]
  S1 --> S2a["Stratum 2: data centre NTP"]
  S1 --> S2b["Stratum 2: cloud time service"]
  S2a --> H1["App server, offset about 1 ms"]
  S2a --> H2["App server, offset about 3 ms"]
  S2b --> H3["DB node, offset in microseconds with PTP"]
`})}),`
`,t.jsx(o,{items:[{value:`about 10 to 100 ppm`,label:`typical quartz drift, seconds per day if unsynced`},{value:`about 1 ms`,label:`typical NTP skew inside one data centre`},{value:`10s of ms`,label:`NTP skew over the public internet`},{value:`500 ms`,label:`CockroachDB default maximum clock offset`}]}),`
`,t.jsx(n.h2,{id:`types-of-clocks`,children:`Types of clocks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Clock`}),t.jsx(n.th,{children:`What it gives`}),t.jsx(n.th,{children:`Detects concurrency?`}),t.jsx(n.th,{children:`Size`}),t.jsx(n.th,{children:`Used by`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wall clock (NTP)`}),t.jsx(n.td,{children:`Approximate real time`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`8 bytes`}),t.jsx(n.td,{children:`Logs, TTLs, Cassandra write timestamps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lamport timestamp`}),t.jsx(n.td,{children:`Total order consistent with causality`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`1 integer`}),t.jsx(n.td,{children:`Ordering in some consensus and mutual-exclusion algorithms`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Vector clock`}),t.jsx(n.td,{children:`Exact happened-before`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`1 counter per node`}),t.jsx(n.td,{children:`Riak, Dynamo-style conflict detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Version vector / dotted version vector`}),t.jsx(n.td,{children:`Per-object causality between replicas`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`1 counter per replica`}),t.jsx(n.td,{children:`Riak, CRDT libraries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hybrid logical clock (HLC)`}),t.jsx(n.td,{children:`Causal order close to real time`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`physical time + counter`}),t.jsx(n.td,{children:`CockroachDB, YugabyteDB, MongoDB cluster time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`TrueTime`}),t.jsxs(n.td,{children:[`Interval `,t.jsx(n.code,{children:`[earliest, latest]`}),` around real time`]}),t.jsx(n.td,{children:`Not needed: orders by real time`}),t.jsx(n.td,{children:`2 timestamps`}),t.jsx(n.td,{children:`Google Spanner`})]})]})]}),`
`,t.jsx(n.h2,{id:`lamport-timestamps`,children:`Lamport timestamps`}),`
`,t.jsx(n.h3,{id:`algorithm`,children:`Algorithm`}),`
`,t.jsxs(n.p,{children:[`Every process keeps an integer counter `,t.jsx(n.code,{children:`C`}),`, starting at 0.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Before any local event, `,t.jsx(n.code,{children:`C = C + 1`}),`.`]}),`
`,t.jsxs(n.li,{children:[`When sending a message, increment `,t.jsx(n.code,{children:`C`}),` and attach it to the message.`]}),`
`,t.jsxs(n.li,{children:[`On receiving a message with timestamp `,t.jsx(n.code,{children:`t`}),`, set `,t.jsx(n.code,{children:`C = max(C, t) + 1`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Guarantee: if `,t.jsx(n.code,{children:`a → b`}),` then `,t.jsx(n.code,{children:`L(a) < L(b)`}),`. The converse is `,t.jsx(n.strong,{children:`not`}),` true: a smaller timestamp does not prove an event happened earlier, it may just be concurrent. Break ties with the process id to get a `,t.jsx(n.strong,{children:`total order`}),` `,t.jsx(n.code,{children:`(C, pid)`}),`.`]}),`
`,t.jsx(l,{title:`Lamport clocks across three processes`,height:320,nodes:[{id:`p1`,label:`Process P1`,sub:`order service`,x:14,y:50,kind:`service`},{id:`p2`,label:`Process P2`,sub:`payment service`,x:50,y:18,kind:`service`},{id:`p3`,label:`Process P3`,sub:`shipping service`,x:86,y:50,kind:`service`}],steps:[{from:`p1`,to:`p1`,label:`event a: C 0 to 1`,detail:`P1 records a local event (order created). It increments its counter before the event, so a has timestamp 1.`},{from:`p1`,to:`p2`,label:`send m1, C=2, ts=2`,detail:`P1 increments to 2 and sends m1 (charge card) carrying timestamp 2.`},{from:`p3`,to:`p3`,label:`event x: C 0 to 1`,detail:`Meanwhile P3 does unrelated local work. Its counter goes to 1. Nothing links x to a.`},{from:`p2`,to:`p2`,label:`recv m1: max(0, 2)+1 = 3`,tone:`ok`,detail:`P2 had counter 0. On receipt it takes the max of its own value and the message timestamp, plus one. Now C = 3, so the receipt is ordered after the send.`},{from:`p2`,to:`p3`,label:`send m2, C=4, ts=4`,detail:`Payment succeeded. P2 increments to 4 and tells P3 to ship, attaching timestamp 4.`},{from:`p3`,to:`p3`,label:`recv m2: max(1, 4)+1 = 5`,tone:`ok`,detail:`P3 jumps from 1 to 5. Its clock now reflects that it has heard, indirectly, about everything up to P1 event a.`},{from:`p3`,to:`p1`,label:`send m3, C=6, ts=6`,detail:`P3 confirms shipment to P1 with timestamp 6.`},{from:`p1`,to:`p1`,label:`recv m3: max(2, 6)+1 = 7`,tone:`ok`,detail:`P1 jumps from 2 to 7. The whole causal chain a, m1, m2, m3 has strictly increasing timestamps.`},{from:`p1`,to:`p1`,label:`a=1 vs x=1: concurrent?`,tone:`warn`,detail:`Events a on P1 and x on P3 both have timestamp 1. Lamport clocks cannot tell whether they are concurrent; ties are broken by process id, giving an arbitrary but consistent order.`}]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The same run as a timeline. Numbers are Lamport timestamps.
sequenceDiagram
  participant P1
  participant P2
  participant P3
  Note over P1: a, C=1
  Note over P3: x, C=1
  P1->>P2: m1 ts=2
  Note over P2: recv, C=3
  P2->>P3: m2 ts=4
  Note over P3: recv, C=5
  P3->>P1: m3 ts=6
  Note over P1: recv, C=7
`})}),`
`,t.jsx(n.h2,{id:`vector-clocks`,children:`Vector clocks`}),`
`,t.jsxs(n.p,{children:[`A vector clock keeps `,t.jsx(n.strong,{children:`one counter per process`}),`. Process `,t.jsx(n.code,{children:`i`}),` increments only its own entry; on receive it takes the element-wise maximum, then increments its own entry.`]}),`
`,t.jsxs(n.p,{children:[`Comparing two vectors `,t.jsx(n.code,{children:`V`}),` and `,t.jsx(n.code,{children:`W`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`V ≤ W`}),` if every entry of V is less than or equal to the matching entry of W. Then V happened before (or equals) W.`]}),`
`,t.jsxs(n.li,{children:[`If neither `,t.jsx(n.code,{children:`V ≤ W`}),` nor `,t.jsx(n.code,{children:`W ≤ V`}),`, the events are `,t.jsx(n.strong,{children:`concurrent`}),`: a real conflict that the application must resolve.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// Vector clock as a plain object: { nodeId: counter }
function tick(clock, nodeId) {
  return { ...clock, [nodeId]: (clock[nodeId] || 0) + 1 };
}

function merge(local, remote, nodeId) {
  const merged = { ...local };
  for (const [node, count] of Object.entries(remote)) {
    merged[node] = Math.max(merged[node] || 0, count);
  }
  // receiving is itself an event on this node
  return tick(merged, nodeId);
}

function compare(a, b) {
  let aBigger = false;
  let bBigger = false;
  const nodes = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const node of nodes) {
    const x = a[node] || 0;
    const y = b[node] || 0;
    if (x > y) aBigger = true;
    if (y > x) bBigger = true;
  }
  if (aBigger && bBigger) return 'concurrent';
  if (aBigger) return 'after';
  if (bBigger) return 'before';
  return 'equal';
}

// Two replicas edit the same cart without seeing each other
let a = tick({}, 'A');          // { A: 1 }
let b = merge({}, a, 'B');      // { A: 1, B: 1 }  B saw A's write
a = tick(a, 'A');               // { A: 2 }        A writes again
b = tick(b, 'B');               // { A: 1, B: 2 }  B writes again

compare(a, b);                  // 'concurrent' -> keep both siblings, resolve later
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Vector clocks detect the conflict that Lamport clocks would hide
sequenceDiagram
  participant A as Replica A
  participant B as Replica B
  participant C as Client
  Note over A: put cart=[milk], A:1
  A->>B: replicate, A:1
  Note over B: A:1 B:1
  Note over A: put cart=[milk, eggs], A:2
  Note over B: put cart=[milk, bread], A:1 B:2
  C->>A: get cart
  C->>B: get cart
  Note over C: A:2 vs A:1 B:2, neither dominates, concurrent
  Note over C: return both siblings, app merges to milk, eggs, bread
`})}),`
`,t.jsx(n.p,{children:`Costs and fixes:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Vectors grow with the number of writers. Riak moved from per-client to per-replica (vnode) clocks and later to `,t.jsx(n.strong,{children:`dotted version vectors`}),` to keep them small and avoid false conflicts.`]}),`
`,t.jsx(n.li,{children:`Pruning old entries can cause false "concurrent" results, never false "ordered" ones, so it is safe but noisy.`}),`
`]}),`
`,t.jsx(n.h2,{id:`hybrid-logical-clocks-hlc`,children:`Hybrid logical clocks (HLC)`}),`
`,t.jsxs(n.p,{children:[`An HLC timestamp is `,t.jsx(n.code,{children:`(l, c)`}),`: `,t.jsx(n.code,{children:`l`}),` is the largest physical time seen so far, `,t.jsx(n.code,{children:`c`}),` is a counter that breaks ties when physical time has not advanced.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`On a local or send event: `,t.jsx(n.code,{children:`l' = max(l, now)`}),`; if `,t.jsx(n.code,{children:`l'`}),` equals the old `,t.jsx(n.code,{children:`l`}),`, increment `,t.jsx(n.code,{children:`c`}),`, otherwise reset `,t.jsx(n.code,{children:`c`}),` to 0.`]}),`
`,t.jsxs(n.li,{children:[`On receive of `,t.jsx(n.code,{children:`(lm, cm)`}),`: `,t.jsx(n.code,{children:`l' = max(l, lm, now)`}),`, and set `,t.jsx(n.code,{children:`c`}),` based on which of the three won.`]}),`
`]}),`
`,t.jsx(n.p,{children:`Properties: respects happened-before like Lamport, stays within the clock skew bound of real time, fits in 64 bits, and never goes backwards even if NTP steps the wall clock.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`CockroachDB`}),` stamps every transaction with an HLC timestamp. Because clocks may be off by up to `,t.jsx(n.code,{children:`max-offset`}),` (500 ms by default), a read at time `,t.jsx(n.code,{children:`t`}),` that finds a value written in `,t.jsx(n.code,{children:`(t, t + max-offset]`}),` cannot be sure it is in the past, so the transaction `,t.jsx(n.strong,{children:`restarts at a higher timestamp`}),` (an uncertainty restart). A node whose clock drifts too far from its peers shuts itself down rather than risk serving inconsistent data.`]}),`
`,t.jsx(n.h2,{id:`truetime-and-commit-wait-spanner`,children:`TrueTime and commit wait (Spanner)`}),`
`,t.jsxs(n.p,{children:[`Google's TrueTime API returns an `,t.jsx(n.strong,{children:`interval`}),`, `,t.jsx(n.code,{children:`TT.now() = [earliest, latest]`}),`, guaranteed to contain the true time. GPS receivers and atomic clocks in each data centre keep the uncertainty `,t.jsx(n.code,{children:`ε`}),` small (the 2012 Spanner paper reported it was usually under 7 ms).`]}),`
`,t.jsx(n.p,{children:`To commit a read-write transaction:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`The Paxos leader picks commit timestamp `,t.jsx(n.code,{children:`s = TT.now().latest`}),`.`]}),`
`,t.jsx(n.li,{children:`It replicates the commit through Paxos.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commit wait`}),`: it does not release locks or acknowledge until `,t.jsx(n.code,{children:`TT.now().earliest > s`}),`, so `,t.jsx(n.code,{children:`s`}),` is definitely in the past everywhere.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Result: if transaction T2 starts after T1 finished in real time, T2 gets a larger timestamp. That is `,t.jsx(n.strong,{children:`external consistency`}),` without any cross-shard message to agree on time. The price is roughly `,t.jsx(n.code,{children:`2ε`}),` of extra latency per write, which is why tight clock bounds matter.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Spanner commit wait: wait out the clock uncertainty before acknowledging
sequenceDiagram
  autonumber
  participant C as Client
  participant L as Paxos leader
  participant F as Followers
  C->>L: commit transaction
  Note over L: s = TT.now().latest
  L->>F: Paxos accept with timestamp s
  F-->>L: majority accepted
  Note over L: commit wait until TT.now().earliest is greater than s
  L-->>C: committed at s
  Note over C: any later transaction gets timestamp greater than s
`})}),`
`,t.jsx(n.h2,{id:`last-write-wins-pitfalls`,children:`Last-write-wins pitfalls`}),`
`,t.jsx(n.p,{children:`Last-write-wins (LWW) keeps the value with the highest timestamp. Cassandra and DynamoDB global tables (in the default multi-Region mode) resolve conflicts this way.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lost updates on skew`}),`: if node A's clock is 2 seconds ahead, its older write beats a genuinely newer write from node B. The newer write is silently discarded and no error is raised.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrent writes look ordered`}),`: two users editing at the same moment; one edit vanishes. LWW cannot tell concurrent from sequential.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deletes resurrect or vanish`}),`: a tombstone with a skewed timestamp can delete a newer insert or be overridden by an older one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Mitigations`}),`: use LWW only for data where losing a concurrent update is fine (presence, last-seen); use conditional writes or Paxos LWT for read-modify-write; use version vectors or CRDTs when merges matter; monitor clock offset and alert on it.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Logical clocks need no clock synchronisation at all`,`Vector clocks detect real conflicts instead of silently dropping data`,`HLCs give causal order and near-real timestamps in 64 bits`,`TrueTime-style bounds enable strict serializability without extra coordination messages`],cons:[`Lamport clocks cannot detect concurrency`,`Vector clocks grow with the number of nodes or writers`,`HLC systems still depend on a maximum offset assumption and must restart uncertain reads`,`TrueTime needs specialised time infrastructure and adds commit wait latency`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Never use wall clock time to order events across machines`}),` unless the system bounds the error explicitly.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`monotonic clocks for timeouts and durations`}),`, wall clocks only for display and coarse TTLs.`]}),`
`,t.jsxs(n.li,{children:[`Run `,t.jsx(n.strong,{children:`chrony`}),` (or the cloud provider's time service) everywhere, and `,t.jsx(n.strong,{children:`alert on clock offset`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`version vectors or CRDTs`}),` over LWW for user data that can be edited concurrently.`]}),`
`,t.jsxs(n.li,{children:[`For leases and locks, do not rely on synchronised clocks alone; add `,t.jsx(n.strong,{children:`fencing tokens`}),` (see Quorums & Split Brain).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Spanner`}),`: TrueTime and commit wait for globally consistent transactions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CockroachDB and YugabyteDB`}),`: hybrid logical clocks with a configured maximum clock offset.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB`}),`: a hybrid logical cluster time, gossiped between nodes and drivers, powers causally consistent sessions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Riak`}),`: dotted version vectors and sibling values for conflicting writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cassandra`}),`: per-cell write timestamps with last-write-wins, which is why clock sync matters so much there.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsecond cloud clocks.`}),` AWS announced microsecond-accurate time through Amazon Time Sync Service on supported EC2 instances in late 2023, and the open-source `,t.jsx(n.strong,{children:`ClockBound`}),` daemon exposes the current error bound, a TrueTime-like interval. Amazon Aurora DSQL (generally available in 2025) builds on this kind of bounded clock.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PTP replacing NTP in large fleets.`}),` Meta has publicly described moving its data centres to Precision Time Protocol for much tighter synchronisation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Leap seconds are going away.`}),` In 2022 the General Conference on Weights and Measures voted to stop inserting leap seconds by 2035, removing a classic source of clock bugs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`HLCs are the default in new distributed SQL engines`}),`, combined with tighter offset bounds as better clocks become available.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Lamport timestamp`,tagline:`One integer`,points:[`If a happened before b, L(a) is smaller`,`Smaller does not imply happened before`,`Cheap total order with pid tie-break`]},{title:`Vector clock`,tagline:`One counter per node`,points:[`Exact happened-before test`,`Detects concurrent writes`,`Metadata grows with writers`]},{title:`HLC / TrueTime`,tagline:`Physical time with safety`,points:[`Close to real time`,`HLC: causal, bounded by max offset`,`TrueTime: interval plus commit wait`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsx(n.p,{children:`Each office has its own wall clock, and none quite agree, so "who emailed first" by clock time is unreliable. Lamport clocks are like numbering every letter one higher than the highest number you have received. Vector clocks are like each letter carrying a list of how many letters you have read from every office, so you can tell when two people wrote without seeing each other. TrueTime is saying "it is between 10:00:01 and 10:00:03" and waiting until 10:00:03 has surely passed before announcing your decision.`})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why can you not use server timestamps to decide which of two writes happened first?`,children:t.jsx(n.p,{children:`Clocks on different machines are only loosely synchronised. NTP skew is milliseconds at best and can be seconds after a VM pause, a misconfigured server or a clock step. A write on a server whose clock runs ahead will look newer than a write that really came later. With last-write-wins that newer write is silently lost. Use logical clocks, version vectors, conditional writes or a single ordering authority (a leader, a sequencer) instead.`})}),`
`,t.jsxs(c,{q:`Explain the Lamport clock algorithm and its limitation.`,children:[t.jsxs(n.p,{children:[`Each process keeps a counter. Increment it before every local event and send; attach it to messages; on receive set it to `,t.jsx(n.code,{children:`max(local, received) + 1`}),`. This guarantees that if a happened before b, a has a smaller timestamp, and with a process-id tie-break you get a total order.`]}),t.jsx(n.p,{children:`The limitation: the converse does not hold. A smaller timestamp does not prove causality, so Lamport clocks cannot detect concurrent events. For that you need vector clocks.`})]}),`
`,t.jsx(c,{q:`How do vector clocks detect a conflict?`,children:t.jsxs(n.p,{children:[`Each node keeps a counter per node. Compare two vectors entry by entry. If one is less than or equal to the other in every entry, it happened before. If each vector is larger in at least one entry, neither saw the other: the writes are `,t.jsx(n.strong,{children:`concurrent`}),`, a true conflict. Dynamo-style stores then keep both versions (siblings) and let the application or a CRDT merge them.`]})}),`
`,t.jsxs(c,{q:`What is a hybrid logical clock and why does CockroachDB use one?`,children:[t.jsx(n.p,{children:`An HLC is a pair: the highest physical time seen so far plus a logical counter. It never goes backwards, respects causality like a Lamport clock, and stays close to wall-clock time, so timestamps are meaningful for MVCC and time-travel queries.`}),t.jsxs(n.p,{children:[`CockroachDB uses it to timestamp transactions without specialised hardware. Because it assumes clocks are within `,t.jsx(n.code,{children:`max-offset`}),`, reads that see values inside that uncertainty window restart at a higher timestamp, and nodes with too much offset shut down.`]})]}),`
`,t.jsx(c,{q:`What is Spanner commit wait and why is it needed?`,children:t.jsxs(n.p,{children:[`TrueTime returns an interval guaranteed to contain the real time. The leader picks commit timestamp `,t.jsx(n.code,{children:`s = TT.now().latest`}),`, then waits until `,t.jsx(n.code,{children:`TT.now().earliest > s`}),` before acknowledging. After the wait, every clock in the system agrees `,t.jsx(n.code,{children:`s`}),` is in the past, so any transaction that starts later in real time gets a larger timestamp. That gives `,t.jsx(n.strong,{children:`external consistency`}),` across data centres. The cost is about twice the clock uncertainty in extra write latency.`]})}),`
`,t.jsx(c,{q:`What goes wrong with last-write-wins and how do you mitigate it?`,children:t.jsx(n.p,{children:`LWW silently drops one of two concurrent writes, and with clock skew it can drop the genuinely newer write. Deletes can also resurrect data. Mitigate by keeping LWW to data where loss is acceptable, using conditional writes or lightweight transactions for read-modify-write, using version vectors or CRDTs for mergeable data, and monitoring clock offset.`})}),`
`,t.jsx(c,{q:`Wall clock vs monotonic clock: which do you use for a request timeout?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`monotonic`}),` clock. The wall clock can jump forward or backward when NTP corrects it, which could make a timeout fire instantly or never. A monotonic clock only moves forward at a steady rate, so differences between two readings on the same machine are reliable durations. Its absolute value is meaningless across machines.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Physical clocks drift and jump, so they cannot order events across machines on their own. `,t.jsx(n.strong,{children:`Lamport`}),` clocks give causal order, `,t.jsx(n.strong,{children:`vector clocks`}),` detect concurrency, `,t.jsx(n.strong,{children:`HLCs`}),` add near-real time, and `,t.jsx(n.strong,{children:`TrueTime`}),` bounds the error and waits it out. In interviews, call out last-write-wins as data loss waiting to happen when clocks skew.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};