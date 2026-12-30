import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Consistent Hashing`,summary:`Spread keys across nodes so that adding or removing a node moves only a small share of keys, not almost all of them.`,level:`Intermediate`,tags:[`hash ring`,`virtual nodes`,`ketama`,`Cassandra`,`Dynamo`,`Maglev`,`rendezvous hashing`,`sharding`],order:6};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,HashRing:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`HashRing`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Consistent hashing places nodes and keys on the same circular hash space; each key belongs to the first node clockwise from it. When a node joins or leaves, only the keys next to it move, about `,t.jsx(n.code,{children:`1/N`}),` of the total, instead of nearly all keys as with `,t.jsx(n.code,{children:`hash(key) % N`}),`. `,t.jsx(n.strong,{children:`Virtual nodes`}),` smooth out the load, and `,t.jsx(n.strong,{children:`replicating to the next R nodes`}),` gives fault tolerance.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Consistent hashing`}),` is a technique for distributing keys (cache entries, rows, sessions, requests) across a set of nodes so that when nodes are `,t.jsx(n.strong,{children:`added or removed, only a minimal number of keys move`}),`. It was introduced by Karger et al. in 1997 for distributed web caching and is now a building block of distributed caches, databases, load balancers and CDNs.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters-the-problem-with-modulo-hashing`,children:`Why it matters: the problem with modulo hashing`}),`
`,t.jsxs(n.p,{children:[`The naive way to pick a node is `,t.jsx(n.code,{children:`node = hash(key) % N`}),`. It spreads keys evenly, but it breaks badly when `,t.jsx(n.code,{children:`N`}),` changes.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Key hash`}),t.jsxs(n.th,{children:[t.jsx(n.code,{children:`% 4`}),` (4 nodes)`]}),t.jsxs(n.th,{children:[t.jsx(n.code,{children:`% 5`}),` (5 nodes)`]}),t.jsx(n.th,{children:`Moved?`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`11`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`12`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`21`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`22`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`2`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`23`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`3`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`25`}),t.jsx(n.td,{children:`1`}),t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`Yes`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Across all keys, going from 4 to 5 nodes remaps about `,t.jsx(n.strong,{children:`80%`}),` of them. For a cache, that means a sudden wave of misses that hammers the database; for a database, it means moving most of the data over the network. Consistent hashing moves only about `,t.jsx(n.strong,{children:`20%`}),` in the same case (the share the new node takes over).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Adding a fifth node: modulo reshuffles almost everything, a ring moves only one slice
flowchart LR
  subgraph MOD ["hash(key) % N, N from 4 to 5"]
    M1["~80% of keys change node"] --> M2["Mass cache misses / data migration"]
  end
  subgraph RING ["Consistent hashing, 4 to 5 nodes"]
    R1["~20% of keys move, all to the new node"] --> R2["Other nodes untouched"]
  end
`})}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Pick a hash space, for example `,t.jsx(n.strong,{children:`0 to 2^32 - 1`}),`, and treat it as a `,t.jsx(n.strong,{children:`ring`}),` where the largest value wraps to 0.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash each node`}),` (by its ID or IP) to a position on the ring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash each key`}),` to a position on the same ring.`]}),`
`,t.jsxs(n.li,{children:[`A key belongs to the `,t.jsx(n.strong,{children:`first node clockwise`}),` from its position (its successor).`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Keys walk clockwise to the next node on the ring
flowchart LR
  A(("Node A · pos 100")) --> k1["key x · pos 150"]
  k1 --> B(("Node B · pos 300"))
  B --> k2["key y · pos 420"]
  k2 --> C(("Node C · pos 600"))
  C --> k3["key z · pos 900"]
  k3 -->|wraps around| A
`})}),`
`,t.jsxs(n.p,{children:[`Here `,t.jsx(n.code,{children:`key x`}),` belongs to Node B, `,t.jsx(n.code,{children:`key y`}),` to Node C, and `,t.jsx(n.code,{children:`key z`}),` wraps around to Node A.`]}),`
`,t.jsx(n.h3,{id:`adding-and-removing-nodes`,children:`Adding and removing nodes`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add node D`}),` between A and B: only keys between A and D (D's predecessor and D) move from B to D. Everything else stays put.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remove node B`}),`: only B's keys move, to its successor C. A and C's existing keys are untouched.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`On average a change moves about `,t.jsx(n.strong,{children:`K / N keys`}),` (K keys, N nodes).`]}),`
`,t.jsx(n.p,{children:`Walk through one lookup with a ketama-style client, then watch what happens to that key when Node D joins at position 220.`}),`
`,t.jsx(l,{title:`Key lookup on the ring, then a node joins`,height:360,nodes:[{id:`client`,label:`App`,sub:`ketama client`,x:10,y:50,kind:`service`},{id:`a`,label:`Node A`,sub:`pos 100`,x:38,y:16,kind:`cache`},{id:`d`,label:`Node D (new)`,sub:`pos 220`,x:64,y:16,kind:`cache`},{id:`b`,label:`Node B`,sub:`pos 300`,x:88,y:50,kind:`cache`},{id:`c`,label:`Node C`,sub:`pos 600`,x:52,y:84,kind:`cache`}],steps:[{from:`client`,to:`client`,label:`hash(user:77) = 150`,detail:`The client hashes the key onto the same ring as the nodes.`},{from:`client`,to:`client`,label:`successor(150) → Node B @300`,detail:`A binary search over the sorted node positions finds the first node clockwise from 150. Node D is not on the ring yet, so that is B.`},{from:`client`,to:`b`,label:`GET user:77`,detail:`The request goes straight to Node B. No central lookup service is needed.`},{from:`b`,to:`client`,label:`VALUE user:77`,tone:`ok`,detail:`B owns every key between A (100) and B (300).`},{from:`d`,to:`d`,label:`join ring at pos 220`,tone:`warn`,detail:`Node D is added. Its position falls between A and B, so it takes over the range from 100 to 220.`},{from:`b`,to:`d`,label:`move keys in range (100, 220]`,detail:`Only keys in that slice move, and only from D’s successor B. user:77 at 150 is one of them. A and C keep all their keys.`},{from:`client`,to:`client`,label:`ring updated: successor(150) → D`,detail:`The client gets the new membership and recomputes. Keys between 220 and 300 still map to B.`},{from:`client`,to:`d`,label:`GET user:77`,detail:`The same key now goes to Node D. With modulo hashing, most keys would have changed node instead of one slice.`},{from:`d`,to:`client`,label:`VALUE user:77`,tone:`ok`,detail:`Roughly K / N keys moved. In a pure cache the moved keys are simply misses that refill; in a database the data is streamed before ownership switches.`}]}),`
`,t.jsx(n.p,{children:`Try it. Add and remove nodes, change the number of virtual nodes, and compare how many keys move on the ring versus with modulo hashing.`}),`
`,t.jsx(o,{}),`
`,t.jsx(n.h2,{id:`key-features`,children:`Key features`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Minimal disruption`}),`: a membership change only affects neighbouring ranges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scalability`}),`: nodes can be added one at a time without a global reshuffle.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancing with virtual nodes`}),`: each physical node appears many times on the ring, so its share of keys evens out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fault tolerance through replication`}),`: store each key on its owner `,t.jsx(n.strong,{children:`and the next R - 1 distinct nodes clockwise`}),`. If the owner dies, the next replica already has the data (Dynamo, Cassandra).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`virtual-nodes`,children:`Virtual nodes`}),`
`,t.jsxs(n.p,{children:[`With only a few nodes, random positions leave `,t.jsx(n.strong,{children:`uneven gaps`}),`: one node might own 50% of the ring. Virtual nodes (vnodes) fix this by hashing each physical node to `,t.jsx(n.strong,{children:`many positions`}),` (for example `,t.jsx(n.code,{children:`A#0`}),`, `,t.jsx(n.code,{children:`A#1`}),`, ... `,t.jsx(n.code,{children:`A#149`}),`).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical ring share with 3 physical nodes and no virtual nodes
pie showData
  title "Ring share without virtual nodes"
  "Node A" : 52
  "Node B" : 31
  "Node C" : 17
`})}),`
`,t.jsxs(n.p,{children:[`With 100-200 vnodes per node, each node's share usually lands within a few percent of the fair `,t.jsx(n.code,{children:`1/N`}),`. Vnodes also help when a node fails: its many small ranges are spread over `,t.jsx(n.strong,{children:`all`}),` remaining nodes instead of dumping everything on one neighbour. You can give `,t.jsx(n.strong,{children:`bigger machines more vnodes`}),` to weight them.`]}),`
`,t.jsx(n.h3,{id:`hotspot-keys`,children:`Hotspot keys`}),`
`,t.jsxs(n.p,{children:[`Virtual nodes balance the `,t.jsx(n.strong,{children:`number of keys`}),`, not their `,t.jsx(n.strong,{children:`popularity`}),`. A single very hot key still lands on one node. Fixes: `,t.jsx(n.strong,{children:`replicate the hot key`}),` to several nodes and read from any of them, add a local cache in front, or split the key (`,t.jsx(n.code,{children:`item:42#1`}),` ... `,t.jsx(n.code,{children:`item:42#8`}),`).`]}),`
`,t.jsx(n.h2,{id:`implementation`,children:`Implementation`}),`
`,t.jsxs(n.p,{children:[`A ring is just a `,t.jsx(n.strong,{children:`sorted array of positions`}),`; a lookup is a `,t.jsx(n.strong,{children:`binary search`}),` for the first position at or after the key's hash.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`import crypto from 'node:crypto';

const hash = (s) => crypto.createHash('md5').update(s).digest().readUInt32BE(0);

class HashRing {
  constructor(vnodes = 150) {
    this.vnodes = vnodes;
    this.ring = [];            // sorted [{ pos, node }]
  }

  addNode(node) {
    for (let i = 0; i < this.vnodes; i++) {
      this.ring.push({ pos: hash(\`\${node}#\${i}\`), node });
    }
    this.ring.sort((a, b) => a.pos - b.pos);
  }

  removeNode(node) {
    this.ring = this.ring.filter((v) => v.node !== node);
  }

  getNode(key) {
    if (!this.ring.length) return null;
    const h = hash(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {                     // bisect: first pos >= h
      const mid = (lo + hi) >> 1;
      if (this.ring[mid].pos < h) lo = mid + 1; else hi = mid;
    }
    return this.ring[lo % this.ring.length].node;   // wrap around
  }
}

const ring = new HashRing();
['cache-a', 'cache-b', 'cache-c'].forEach((n) => ring.addNode(n));
ring.getNode('user:123');   // e.g. 'cache-b'
`})}),`
`,t.jsxs(n.p,{children:[`Lookup is `,t.jsx(n.strong,{children:`O(log(N · V))`}),` for N nodes and V vnodes each. Adding a node costs O(V log(N · V)) to insert and re-sort.`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Only about 1/N of keys move when a node joins or leaves`,`Nodes can be added or removed incrementally`,`Virtual nodes give even load and support weighted nodes`,`Natural replication: the next R nodes on the ring hold copies`],cons:[`Uneven distribution without enough virtual nodes`,`Does not fix hot keys: popularity is not balanced`,`More complex than modulo; clients must share the same ring view`,`Lookups are O(log N), and many vnodes use more memory`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memcached clients`}),`: the `,t.jsx(n.strong,{children:`ketama`}),` algorithm (from Last.fm) is a client-side consistent hashing scheme used by many Memcached libraries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Dynamo and Apache Cassandra`}),`: the 2007 Dynamo paper popularised a ring with virtual nodes and replication to the next N nodes; Cassandra, Riak and ScyllaDB follow the same token-ring model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancers`}),`: Nginx (`,t.jsx(n.code,{children:`hash ... consistent`}),`), HAProxy and Envoy (`,t.jsx(n.code,{children:`RING_HASH`}),` and `,t.jsx(n.code,{children:`MAGLEV`}),` policies) use consistent hashing for sticky routing to caches and stateful backends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDNs`}),`: route a URL to the same cache server within a point of presence so each object is stored once, not on every server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Related, not a ring`}),`: `,t.jsx(n.strong,{children:`Redis Cluster`}),` uses a fixed set of `,t.jsx(n.strong,{children:`16384 hash slots`}),` (`,t.jsx(n.code,{children:`CRC16(key) mod 16384`}),`). Slots are assigned to nodes, and rebalancing moves whole slots. It gets the same "move only a little" benefit with a simpler, explicit mapping.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bounded-load consistent hashing`}),` is now a standard proxy feature: HAProxy (`,t.jsx(n.code,{children:`hash-balance-factor`}),`) and Envoy (`,t.jsx(n.code,{children:`hash_balance_factor`}),`) cap how far above average any backend can go, spilling extra keys to the next node.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Maglev hashing`}),` is a first-class load-balancing policy in Envoy and is used in eBPF-based L4 balancers such as Cilium, giving fast table lookups and near-perfect balance.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash slot models`}),` keep gaining ground for operability: Redis Cluster and Valkey use 16384 slots, and recent Valkey releases (9.0, 2025) improved slot migration so resharding is safer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache-aware routing for LLM inference`}),`: inference gateways route requests with the same prompt prefix to the same model server so its KV cache is reused, using consistent-hash or prefix-aware routing.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(n.h3,{id:`modulo-vs-consistent-hashing`,children:`Modulo vs consistent hashing`}),`
`,t.jsx(i,{items:[{title:`Modulo hashing`,tagline:"`hash(key) % N`",points:[`O(1) lookup, trivial to implement`,`Perfectly even with a good hash`,`Changing N remaps almost every key`,`Fine when N never changes`]},{title:`Consistent hashing`,tagline:`Hash ring with successors`,points:[`O(log N) lookup with binary search`,`Even only with virtual nodes`,`Changing N moves about 1/N of keys`,`Built for clusters that grow, shrink and fail`]}]}),`
`,t.jsx(n.h3,{id:`sharding-vs-consistent-hashing`,children:`Sharding vs consistent hashing`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Sharding`}),` is the goal: split data across machines. `,t.jsx(n.strong,{children:`Consistent hashing`}),` is one `,t.jsx(n.strong,{children:`strategy`}),` for deciding which shard a key goes to. Other strategies are range sharding (by ID or date range), directory or lookup-table sharding, and fixed hash slots (Redis Cluster). Consistent hashing is chosen when the shard count changes often and you want minimal data movement.`]}),`
`,t.jsx(n.h3,{id:`alternatives`,children:`Alternatives`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Idea`}),t.jsx(n.th,{children:`Strengths`}),t.jsx(n.th,{children:`Trade-offs`}),t.jsx(n.th,{children:`Used by`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rendezvous (HRW) hashing`}),t.jsxs(n.td,{children:[`For each key, score every node with `,t.jsx(n.code,{children:`hash(key, node)`}),`; highest score wins`]}),t.jsx(n.td,{children:`Even, minimal movement, no ring, easy weighting`}),t.jsx(n.td,{children:`O(N) per lookup`}),t.jsx(n.td,{children:`Some CDNs, distributed caches, Apache Ignite`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Jump consistent hash (Google, 2014)`}),t.jsx(n.td,{children:`Short arithmetic loop maps a key to bucket 0..N-1`}),t.jsx(n.td,{children:`No memory, very even, fast`}),t.jsx(n.td,{children:`Buckets must be numbered; can only add or remove at the end`}),t.jsx(n.td,{children:`Sharded storage with numbered shards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Maglev hashing (Google, 2016)`}),t.jsx(n.td,{children:`Builds a fixed-size lookup table from node preferences`}),t.jsx(n.td,{children:`O(1) lookup, near-perfect balance`}),t.jsx(n.td,{children:`Slightly more disruption than a ring on changes`}),t.jsx(n.td,{children:`Google Maglev, Envoy, Cilium`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bounded loads (Google, 2017)`}),t.jsx(n.td,{children:`Ring hashing, but a node above a load cap passes the key on`}),t.jsx(n.td,{children:`Caps hotspots while staying mostly consistent`}),t.jsx(n.td,{children:`Some keys move when load shifts`}),t.jsx(n.td,{children:`Vimeo (via HAProxy), HAProxy, Envoy`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Books on shelves around a circular room`}),`. Each book goes on the first shelf clockwise from where its title lands. When you add a new shelf, you only move the books between it and the shelf before it; every other shelf is untouched. With modulo hashing, adding one shelf would mean renumbering and moving almost every book in the room. Virtual nodes are like giving each librarian several small shelf sections spread around the room, so nobody ends up with all the popular aisles.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is consistent hashing and why is it better than modulo hashing?`,children:t.jsxs(n.p,{children:[`Consistent hashing maps both nodes and keys onto a ring; each key goes to the first node clockwise. With modulo hashing, `,t.jsx(n.code,{children:`hash(key) % N`}),` changes for almost every key when N changes, causing mass cache misses or data migration. With consistent hashing, only the keys in the affected range move, about `,t.jsx(n.code,{children:`1/N`}),` of them, so the system can scale and recover from failures with minimal disruption.`]})}),`
`,t.jsx(c,{q:`How does consistent hashing handle node failures?`,children:t.jsxs(n.p,{children:[`When a node fails, its range is taken over by the `,t.jsx(n.strong,{children:`next node clockwise`}),`, and only that node's keys are affected. To avoid losing data, each key is `,t.jsx(n.strong,{children:`replicated to the next R - 1 distinct nodes`}),` on the ring, so a replica already holds it. With `,t.jsx(n.strong,{children:`virtual nodes`}),`, the failed node's many small ranges are spread across all remaining nodes, so no single neighbour is overloaded.`]})}),`
`,t.jsxs(c,{q:`What are virtual nodes and why are they used?`,children:[t.jsx(n.p,{children:`Virtual nodes are multiple ring positions for one physical node (for example 150 per server). They:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Even out load`}),`, since many small random ranges average out.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spread recovery`}),`: a failed node's keys go to many nodes, not one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Support weighting`}),`: a bigger machine gets more vnodes.`]}),`
`]}),t.jsx(n.p,{children:`The cost is more memory for the ring and slightly slower lookups.`})]}),`
`,t.jsxs(c,{q:`Which real-world systems use consistent hashing?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Amazon Dynamo`}),`, `,t.jsx(n.strong,{children:`Cassandra`}),`, `,t.jsx(n.strong,{children:`Riak`}),`, `,t.jsx(n.strong,{children:`ScyllaDB`}),`: token rings with vnodes and replication.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Memcached clients`}),` using ketama.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load balancers and proxies`}),`: Nginx, HAProxy, Envoy (ring hash, Maglev).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CDNs`}),` for mapping URLs to cache servers.`]}),`
`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Redis Cluster`}),` is a related approach: 16384 fixed hash slots assigned to nodes rather than a ring.`]})]}),`
`,t.jsx(c,{q:`What is the time complexity of a consistent hashing lookup?`,children:t.jsxs(n.p,{children:[`The ring is stored as a `,t.jsx(n.strong,{children:`sorted array (or balanced tree)`}),` of node positions. A lookup hashes the key and `,t.jsx(n.strong,{children:`binary searches`}),` for the first position at or after it, so it is `,t.jsx(n.strong,{children:`O(log N)`}),`, or O(log(N · V)) with V virtual nodes per node. Adding or removing a node is O(V log(N · V)) to update the sorted structure.`]})}),`
`,t.jsx(c,{q:`What happens when a new node is added to the ring?`,children:t.jsxs(n.p,{children:[`The new node is hashed to a position. Only the keys `,t.jsx(n.strong,{children:`between its predecessor and itself`}),` move to it, all taken from its successor. On average that is about `,t.jsx(n.strong,{children:`K / N`}),` keys (K total keys, N nodes after the change). Every other node keeps its keys. With vnodes, the new node takes small slices from many nodes, so the load it pulls is spread evenly.`]})}),`
`,t.jsxs(c,{q:`How do you deal with hotspot keys in a consistent hashing setup?`,children:[t.jsx(n.p,{children:`Virtual nodes balance key counts, not traffic. For a key that is extremely popular:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Replicate`}),` it to several nodes and read from any replica.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Split`}),` it into sub-keys (`,t.jsx(n.code,{children:`key#1`}),` ... `,t.jsx(n.code,{children:`key#N`}),`) and pick one at random on read.`]}),`
`,t.jsxs(n.li,{children:[`Add a `,t.jsx(n.strong,{children:`local in-process cache`}),` in front of the cluster.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`consistent hashing with bounded loads`}),`, which sends overflow to the next node when one exceeds a load cap.`]}),`
`]})]}),`
`,t.jsx(c,{q:`Consistent hashing vs rendezvous hashing vs jump hash: when would you pick each?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ring consistent hashing`}),`: general purpose, nodes join and leave arbitrarily, supports replication along the ring.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rendezvous (HRW)`}),`: small node sets where O(N) per lookup is fine; very even and simple, no vnodes needed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Jump consistent hash`}),`: numbered shards that only grow or shrink at the end; zero memory and very fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Maglev`}),`: high-throughput load balancers needing O(1) lookups and tight balance.`]}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Consistent hashing = `,t.jsx(n.strong,{children:`a ring where keys go to the next node clockwise`}),`, so membership changes move only about `,t.jsx(n.code,{children:`1/N`}),` of keys. In interviews, explain the modulo problem, the ring, virtual nodes for balance, replication to the next R nodes, O(log N) lookups, and mention alternatives like hash slots, rendezvous and Maglev.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};