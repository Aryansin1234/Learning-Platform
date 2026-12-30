import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`CRDTs & Local-first Sync`,summary:`Data types that merge concurrent edits automatically and always converge, the foundation of offline-capable, collaborative, local-first apps.`,level:`Advanced`,tags:[`CRDT`,`local-first`,`Automerge`,`Yjs`,`OR-Set`,`G-Counter`,`strong eventual consistency`,`sync engine`,`collaborative editing`],order:12};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`CRDT`}),` (Conflict-free Replicated Data Type) is a data structure that can be copied to many devices, edited independently on each one, even offline, and then `,t.jsx(n.strong,{children:`merged automatically`}),` so every copy ends up in the same state, with no coordination and no manual conflict resolution. The trick is a merge function that is `,t.jsx(n.strong,{children:`commutative, associative and idempotent`}),`. CRDTs power `,t.jsx(n.strong,{children:`local-first`}),` software, where the primary copy of the data lives on the user's device and the server is just a sync relay and backup.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`Conflict-free Replicated Data Type`}),` is a replicated data type whose operations or states are designed so that replicas which have seen the same set of updates are in the same state, regardless of the order in which they saw them. This guarantee is called `,t.jsx(n.strong,{children:`strong eventual consistency (SEC)`}),`.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Plain `,t.jsx(n.a,{href:`#/foundations/eventual-consistency`,children:`eventual consistency`}),` says replicas converge `,t.jsx(n.strong,{children:`eventually`}),`, often by throwing away some writes (last-write-wins).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strong`}),` eventual consistency adds: as soon as two replicas have received the same updates, they are `,t.jsx(n.strong,{children:`identical`}),`, and no update is lost silently.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Local-first software`}),` is an architecture (named in Ink and Switch's 2019 essay "Local-first software: you own your data, in spite of the cloud") in which:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The app reads and writes a `,t.jsx(n.strong,{children:`local database`}),` on the device, so every interaction is instant and works offline.`]}),`
`,t.jsxs(n.li,{children:[`Changes `,t.jsx(n.strong,{children:`sync in the background`}),` to other devices and collaborators through a server or peer-to-peer.`]}),`
`,t.jsxs(n.li,{children:[`The server is no longer the source of truth; it is a `,t.jsx(n.strong,{children:`relay, backup and coordinator`}),` for things that truly need one.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zero-latency UI`}),`: a write is a local function call. No spinner, no round trip.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline by default`}),`: planes, subways and flaky mobile networks stop being edge cases.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time collaboration`}),`: Google Docs-style multi-user editing without a central lock or a single ordering server.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-region and edge writes`}),`: databases such as Redis Enterprise Active-Active and Riak use CRDTs so every region can accept writes and still converge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simpler backend`}),`: the sync server does not need to understand business conflicts; the data type itself defines how to merge.`]}),`
`]}),`
`,t.jsx(o,{items:[{value:`0 RTT`,label:`network round trips on the write path of a local-first app`},{value:`16 ms`,label:`frame budget at 60 fps that a local write easily fits in`},{value:`3 laws`,label:`merge must be commutative, associative and idempotent`},{value:`1 entry / replica`,label:`state size of a G-Counter grows with the number of writers`}]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`the-core-idea-a-merge-that-cannot-disagree`,children:`The core idea: a merge that cannot disagree`}),`
`,t.jsxs(n.p,{children:[`A state-based CRDT defines a `,t.jsx(n.strong,{children:`merge`}),` function over states. If merge is:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commutative`}),`: `,t.jsx(n.code,{children:`merge(a, b) = merge(b, a)`}),`, so order of arrival does not matter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Associative`}),`: `,t.jsx(n.code,{children:`merge(merge(a, b), c) = merge(a, merge(b, c))`}),`, so grouping does not matter.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent`}),`: `,t.jsx(n.code,{children:`merge(a, a) = a`}),`, so receiving the same update twice is harmless.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`then replicas can exchange states in `,t.jsx(n.strong,{children:`any order, any number of times, over any unreliable network`}),`, and still converge. Mathematically the states form a `,t.jsx(n.strong,{children:`join semilattice`}),` and merge computes the least upper bound. Every local update must only move the state "upwards" in that order (for example, counters only grow, sets only gain elements).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two replicas diverge offline, then exchange state and both compute the same merge
flowchart LR
  S0["Initial state"] --> A1["Replica A: local edits"]
  S0 --> B1["Replica B: local edits"]
  A1 --> M1["A merges state from B"]
  B1 -->|"send state or ops"| M1
  B1 --> M2["B merges state from A"]
  A1 -->|"send state or ops"| M2
  M1 --> C["Identical state on both"]
  M2 --> C
`})}),`
`,t.jsx(n.h3,{id:`state-based-op-based-and-delta-state`,children:`State-based, op-based and delta-state`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Flavour`}),t.jsx(n.th,{children:`What is sent`}),t.jsx(n.th,{children:`Network needs`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State-based (CvRDT)`}),t.jsx(n.td,{children:`The whole state`}),t.jsx(n.td,{children:`Any channel; duplicates and reordering are fine`}),t.jsx(n.td,{children:`Very robust, simple to reason about`}),t.jsx(n.td,{children:`Large payloads for big objects`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Op-based (CmRDT)`}),t.jsx(n.td,{children:`Individual operations`}),t.jsx(n.td,{children:`Reliable, exactly-once, usually causal delivery`}),t.jsx(n.td,{children:`Small messages`}),t.jsx(n.td,{children:`Needs a delivery layer that tracks causality and dedupes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Delta-state`}),t.jsx(n.td,{children:`Only the part of the state that changed`}),t.jsx(n.td,{children:`Any channel, like state-based`}),t.jsx(n.td,{children:`Small and robust`}),t.jsx(n.td,{children:`More implementation complexity`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Most production libraries are effectively `,t.jsx(n.strong,{children:`op-based with causal metadata`}),`: Automerge and Yjs exchange compact binary change sets plus a version vector or state vector so each side can ask "what do you have that I do not".`]}),`
`,t.jsx(n.h3,{id:`causality-metadata`,children:`Causality metadata`}),`
`,t.jsxs(n.p,{children:[`To merge correctly, CRDTs need to know whether two updates are `,t.jsx(n.strong,{children:`concurrent`}),` or one `,t.jsx(n.strong,{children:`happened before`}),` the other. They use the tools from `,t.jsx(n.a,{href:`#/foundations/clocks-and-ordering`,children:`clocks and ordering`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unique IDs per operation`}),`: typically `,t.jsx(n.code,{children:`(replicaId, counter)`}),`, a Lamport-style pair.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version vectors`}),`: one counter per replica, used to compute what is missing during sync.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dots and causal contexts`}),`: compact summaries of "which operations I have seen", used by OR-Sets to tell an old add from a concurrent one.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sync-protocol`,children:`Sync protocol`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Typical sync exchange: compare version vectors, send only missing changes
sequenceDiagram
  autonumber
  participant A as Device A
  participant S as Sync server
  participant B as Device B
  A->>A: edit offline, store changes locally
  B->>B: edit offline, store changes locally
  A->>S: hello, my version vector
  S-->>A: changes you are missing
  A->>S: my changes the server lacks
  S->>S: append to durable log
  B->>S: hello, my version vector
  S-->>B: A changes plus anything else missing
  B->>B: merge, UI re-renders
  B->>S: B changes
  S--)A: push B changes over WebSocket
  A->>A: merge, both now identical
`})}),`
`,t.jsx(n.p,{children:`The server never resolves a conflict. It stores and forwards changes, and may compact them. Because merge is idempotent, sending a change twice is safe, so the protocol can be very simple.`}),`
`,t.jsx(n.h2,{id:`common-crdt-types`,children:`Common CRDT types`}),`
`,t.jsx(n.h3,{id:`counters`,children:`Counters`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`G-Counter`}),` (grow-only): a map from replica id to count. Increment your own entry. Value is the sum. Merge takes the `,t.jsx(n.strong,{children:`per-replica maximum`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`PN-Counter`}),`: two G-Counters, one for increments (P) and one for decrements (N). Value is `,t.jsx(n.code,{children:`P - N`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`type GCounter = Record<string, number>;

export function increment(c: GCounter, replica: string, by = 1): GCounter {
  return { ...c, [replica]: (c[replica] ?? 0) + by };
}

export function value(c: GCounter): number {
  return Object.values(c).reduce((a, b) => a + b, 0);
}

// Per-replica max: commutative, associative, idempotent.
export function merge(a: GCounter, b: GCounter): GCounter {
  const out: GCounter = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] ?? 0, v);
  return out;
}
`})}),`
`,t.jsx(n.p,{children:`Why not just send "+1"? Because if the message is duplicated, a plain counter double-counts. The per-replica max makes duplicates harmless.`}),`
`,t.jsx(n.h3,{id:`registers`,children:`Registers`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LWW-Register`}),`: keeps the value with the highest `,t.jsx(n.code,{children:`(timestamp, replicaId)`}),`. Simple and small, but concurrent writes lose all but one. Fine for "title of a document" or "user avatar".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MV-Register`}),` (multi-value): keeps `,t.jsx(n.strong,{children:`all concurrent values`}),` as siblings and lets the app or user pick. Used by Riak and by Automerge for conflicting map keys (Automerge picks a deterministic winner but exposes the conflicts).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sets`,children:`Sets`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Set type`}),t.jsx(n.th,{children:`Add after remove?`}),t.jsx(n.th,{children:`How remove works`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`G-Set`}),t.jsx(n.td,{children:`No removes`}),t.jsx(n.td,{children:`Not supported`}),t.jsx(n.td,{children:`Union merge, the simplest CRDT`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2P-Set`}),t.jsx(n.td,{children:`Never: removed is removed forever`}),t.jsx(n.td,{children:`Tombstone set`}),t.jsx(n.td,{children:`Element cannot be re-added`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LWW-Element-Set`}),t.jsx(n.td,{children:`Yes, by timestamp`}),t.jsx(n.td,{children:`Compare add and remove timestamps`}),t.jsx(n.td,{children:`Depends on clocks; ties need a bias`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OR-Set (Observed-Remove)`}),t.jsx(n.td,{children:`Yes`}),t.jsxs(n.td,{children:[`Remove deletes only the add-tags it has `,t.jsx(n.strong,{children:`observed`})]}),t.jsx(n.td,{children:`Add wins over a concurrent remove; most practical`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`OR-Set`}),` gives each add a unique tag. A remove deletes exactly the tags the remover has seen. A concurrent add on another replica has a new tag the remover never saw, so it survives. This is the "add-wins" semantics people usually want for things like a shopping cart or a set of tags.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-ts`,children:`// Observed-Remove Set (simplified, without tombstone compaction)
type Tag = string;                       // e.g. \`\${replicaId}:\${counter}\`
type ORSet<T> = { adds: Map<T, Set<Tag>>; removed: Set<Tag> };

export function add<T>(s: ORSet<T>, el: T, tag: Tag) {
  if (!s.adds.has(el)) s.adds.set(el, new Set());
  s.adds.get(el)!.add(tag);
}

export function remove<T>(s: ORSet<T>, el: T) {
  for (const t of s.adds.get(el) ?? []) s.removed.add(t); // only observed tags
}

export function has<T>(s: ORSet<T>, el: T): boolean {
  return [...(s.adds.get(el) ?? [])].some((t) => !s.removed.has(t));
}

export function merge<T>(a: ORSet<T>, b: ORSet<T>): ORSet<T> {
  const adds = new Map(a.adds);
  for (const [el, tags] of b.adds) adds.set(el, new Set([...(adds.get(el) ?? []), ...tags]));
  return { adds, removed: new Set([...a.removed, ...b.removed]) };
}
`})}),`
`,t.jsx(n.h3,{id:`maps-and-json-documents`,children:`Maps and JSON documents`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`CRDT map`}),` holds a CRDT per key (registers, counters, nested maps, lists). Nesting these gives a full `,t.jsx(n.strong,{children:`JSON CRDT`}),`, which is what Automerge exposes: you mutate a plain-looking JavaScript object and the library records operations underneath.`]}),`
`,t.jsx(n.h3,{id:`sequences-and-text`,children:`Sequences and text`}),`
`,t.jsxs(n.p,{children:[`Text is the hardest case. Each character gets a `,t.jsx(n.strong,{children:`unique, ordered ID`}),` instead of an integer index, so inserting "x" at position 5 on one device and deleting position 3 on another still refer to the right characters after merge.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Used by`}),t.jsx(n.th,{children:`Idea`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RGA (Replicated Growable Array)`}),t.jsx(n.td,{children:`Automerge (variant)`}),t.jsx(n.td,{children:`Each insert references the ID of the character to its left`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`YATA`}),t.jsx(n.td,{children:`Yjs`}),t.jsx(n.td,{children:`Each insert stores left and right origins; deterministic tie-break by client id`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Logoot / LSEQ`}),t.jsx(n.td,{children:`Research, some editors`}),t.jsx(n.td,{children:`Dense position identifiers between neighbours`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fugue`}),t.jsx(n.td,{children:`Research (2023), adopted by some newer libraries`}),t.jsx(n.td,{children:`Designed to minimise interleaving of concurrent inserts`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Interleaving anomaly`}),`: if two users type words at the same position concurrently, a naive algorithm can interleave their characters ("hweolrllod"). Good sequence CRDTs keep each user's run together.`]}),`
`,t.jsx(n.h2,{id:`a-worked-example-two-devices-offline`,children:`A worked example: two devices offline`}),`
`,t.jsx(n.p,{children:`The walkthrough follows a to-do list stored as an OR-Set plus a PN-Counter for "items done", edited on a laptop and a phone while both are offline.`}),`
`,t.jsx(l,{title:`Offline edits on two devices, then automatic merge`,height:360,nodes:[{id:`laptop`,label:`Laptop`,sub:`replica A`,x:12,y:25,kind:`client`},{id:`ldb`,label:`Local store A`,sub:`IndexedDB`,x:12,y:80,kind:`db`},{id:`sync`,label:`Sync server`,sub:`relay + log`,x:50,y:50,kind:`service`},{id:`phone`,label:`Phone`,sub:`replica B`,x:88,y:25,kind:`client`},{id:`pdb`,label:`Local store B`,sub:`SQLite`,x:88,y:80,kind:`db`}],steps:[{from:`laptop`,to:`ldb`,label:`add "milk" tag A:1`,detail:`Offline, the laptop adds milk. The OR-Set records the element with a unique tag A:1 and the change is saved to local storage. The UI updates instantly.`},{from:`phone`,to:`pdb`,label:`add "milk" tag B:1`,detail:`Also offline, the phone adds milk too, with its own tag B:1. Then it also adds eggs with tag B:2.`},{from:`laptop`,to:`ldb`,label:`remove "milk" (A:1)`,tone:`warn`,detail:`The laptop user removes milk. The remove only tombstones the tag it has observed, A:1. It knows nothing about B:1.`},{from:`laptop`,to:`sync`,label:`push ops, VV A:2`,detail:`The laptop comes online and sends its operations together with its version vector, so the server knows what it already has.`},{from:`sync`,to:`laptop`,label:`nothing new yet`,detail:`The phone has not synced, so the server has no unseen operations for the laptop. It stores the laptop ops in its durable log.`},{from:`phone`,to:`sync`,label:`push ops, VV B:2`,detail:`The phone reconnects and uploads its two adds.`},{from:`sync`,to:`phone`,label:`send A ops`,detail:`The server sends the laptop ops the phone is missing. The phone merges: milk has tags A:1 and B:1, only A:1 is removed, so milk stays. Eggs is added.`},{from:`sync`,to:`laptop`,label:`send B ops`,detail:`The server forwards the phone ops to the laptop over its open WebSocket. The laptop merges the same operations.`},{from:`laptop`,to:`ldb`,label:`state: milk, eggs`,tone:`ok`,detail:`Both devices now show milk and eggs. The concurrent add beat the remove (add-wins), nobody was asked to resolve a conflict, and no edit was lost.`}]}),`
`,t.jsx(n.h2,{id:`local-first-architecture`,children:`Local-first architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Local-first: UI reads and writes local state, sync happens in the background
flowchart TB
  subgraph DEV["Each device"]
    UI["UI"] <--> DOC["CRDT document in memory"]
    DOC <--> LS[("Local storage: IndexedDB, SQLite, OPFS")]
  end
  DOC <-->|"WebSocket or WebRTC"| SRV["Sync server"]
  SRV --> LOG[("Durable change log")]
  SRV --> SNAP[("Compacted snapshots")]
  SRV --> AUTH["Auth and access control"]
  PEER["Other devices"] <-->|"changes"| SRV
`})}),`
`,t.jsx(n.p,{children:`Key pieces of a local-first system:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local database`}),` on the device: SQLite (mobile, desktop, or in the browser via WebAssembly and OPFS) or IndexedDB.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sync engine`}),`: computes what each side is missing, ships changes, and applies remote ones.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server`}),`: authentication, authorization, a durable copy, fan-out to collaborators, and compaction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Presence and awareness`}),`: cursors and "who is online" are ephemeral and usually sent outside the CRDT.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`sync-states-of-a-document`,children:`Sync states of a document`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> LocalOnly
  LocalOnly --> Syncing: network available
  Syncing --> InSync: all changes exchanged
  InSync --> Syncing: local or remote change
  InSync --> Offline: connection lost
  Syncing --> Offline: connection lost
  Offline --> Syncing: reconnect
  Offline --> Offline: keep editing locally
`})}),`
`,t.jsx(n.h3,{id:`not-every-sync-engine-is-a-crdt`,children:`Not every sync engine is a CRDT`}),`
`,t.jsxs(n.p,{children:[`Many modern "sync engines" give a local-first experience but use a `,t.jsx(n.strong,{children:`server-authoritative`}),` model instead of pure CRDTs: the client applies changes optimistically, the server orders them and may reject or rebase them.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`Conflict handling`}),t.jsx(n.th,{children:`Good for`}),t.jsx(n.th,{children:`Examples`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Pure CRDT`}),t.jsx(n.td,{children:`Merge function, no server needed`}),t.jsx(n.td,{children:`Rich text, peer-to-peer, offline-heavy`}),t.jsx(n.td,{children:`Automerge, Yjs, Loro`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Server-ordered with optimistic client`}),t.jsx(n.td,{children:`Server is authority; client rebases pending mutations`}),t.jsx(n.td,{children:`Apps with permissions and business rules`}),t.jsx(n.td,{children:`Replicache and Zero (Rocicorp), Linear-style sync`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database replication to client`}),t.jsx(n.td,{children:`Server DB is the source, partial replicas on devices`}),t.jsx(n.td,{children:`Existing Postgres apps`}),t.jsx(n.td,{children:`ElectricSQL, PowerSync`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operational Transformation (OT)`}),t.jsx(n.td,{children:`Central server transforms concurrent ops`}),t.jsx(n.td,{children:`Classic collaborative editors`}),t.jsx(n.td,{children:`Google Docs`})]})]})]}),`
`,t.jsx(n.h2,{id:`costs-and-hard-problems`,children:`Costs and hard problems`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Metadata overhead`}),`: every character in a text CRDT needs an ID. Modern libraries compress runs of consecutive inserts heavily, but documents still carry history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Tombstones`}),`: deleted items often must be remembered so late-arriving concurrent operations merge correctly. Garbage collection requires knowing that `,t.jsx(n.strong,{children:`every`}),` replica has seen the delete, which is hard when devices can stay offline for months.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Semantic conflicts`}),`: CRDTs guarantee convergence, not `,t.jsx(n.strong,{children:`correctness`}),`. Two users can each book the last seat, or a merged document can be grammatically wrong. Invariants such as "balance never below zero" need coordination (see `,t.jsx(n.a,{href:`#/foundations/consensus-raft`,children:`consensus`}),`).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Authorization`}),`: in a peer-to-peer CRDT anyone with the document can write anything. Real apps validate changes on the server or use signed operations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Schema migration`}),`: old clients may stay offline for weeks and then sync changes in an old format. You need versioned schemas and lenses or migrations that run on merge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Undo`}),`: undo in a multi-user CRDT means generating inverse operations for only your own changes, which libraries must support explicitly.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Figma`}),`: multiplayer editing inspired by CRDTs, with a central server that orders changes and uses last-writer-wins per object property, described in their engineering blog.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis Enterprise Active-Active`}),` and `,t.jsx(n.strong,{children:`Riak`}),`: CRDT-based data types (counters, sets, maps) let every region accept writes and converge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zed editor`}),`: built-in collaborative editing based on CRDTs for its text buffers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Yjs ecosystem`}),`: used by many collaborative editors through bindings for ProseMirror, Tiptap, CodeMirror, Monaco and Quill.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automerge`}),`: a JSON CRDT with a Rust core compiled to WebAssembly, developed with Ink and Switch for local-first apps.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Instant UI: writes are local and never wait on the network`,`Works offline and on bad networks without special code paths`,`No lost updates: concurrent edits merge deterministically`,`Coordination-free: no leader, no locks, any replica can accept writes`,`Sync protocol is simple because duplicates and reordering are harmless`],cons:[`Metadata and tombstones grow with history and need compaction`,`Converged state may still break business rules (no invariants without coordination)`,`Hard to enforce permissions and validation in pure peer-to-peer setups`,`Schema changes across long-offline clients are tricky`,`Debugging merges and history is harder than reading a row in a database`]}),`
`,t.jsx(n.h2,{id:`when-to-use-it-and-when-not`,children:`When to use it (and when not)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Good fit`}),`: collaborative documents and whiteboards, note-taking apps, design tools, to-do lists, field-work apps used offline, multi-region counters and sets, presence-free shared state in games, edge caches that accept writes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bad fit`}),`: money movement, inventory reservation, unique username claims, seat booking, anything with a global invariant. Use a single leader or consensus for those paths, possibly alongside CRDTs for the rest of the app.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Middle ground`}),`: a server-authoritative sync engine when you want local-first UX but also need server-side validation and permissions.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pick the right type per field`}),`: LWW-Register for scalar settings, counter for counts, OR-Set for collections, text CRDT for prose. Do not model everything as LWW.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep ephemeral state out`}),`: cursors, selections and typing indicators belong in an awareness channel, not the persistent document.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compact regularly`}),`: store snapshots plus recent changes on the server; let clients load the snapshot first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate on the server`}),`: the relay should reject changes the user is not allowed to make, even if CRDTs could merge them.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version your schema`}),` and design changes to be additive so old and new clients can merge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Split large data into many documents`}),` (one per board, page or project) so sync and load stay fast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Test with randomized concurrency`}),`: fuzz tests that apply random operations on several replicas in random orders and assert identical final states.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Assuming convergence means `,t.jsx(n.strong,{children:`correctness`}),`; a merged state can still violate domain rules.`]}),`
`,t.jsxs(n.li,{children:[`Using wall-clock `,t.jsx(n.strong,{children:`LWW everywhere`}),`, which silently drops concurrent edits and depends on device clocks.`]}),`
`,t.jsxs(n.li,{children:[`Forgetting `,t.jsx(n.strong,{children:`tombstone growth`}),` in long-lived documents.`]}),`
`,t.jsxs(n.li,{children:[`Sending the `,t.jsx(n.strong,{children:`whole state`}),` on every change for large documents instead of deltas or ops.`]}),`
`,t.jsxs(n.li,{children:[`Treating the sync server as `,t.jsx(n.strong,{children:`dumb`}),` and skipping access control.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local-first as a movement`}),`: since Ink and Switch's 2019 essay, the idea has grown into a community with its own conference (Local-First Conf, first held in 2024) and many new sync engines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automerge 2.0`}),` (2023) rewrote the core in Rust with a compact binary format, making large documents much faster and smaller than the original JavaScript version.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-authoritative sync engines`}),` such as Rocicorp's Zero, ElectricSQL and PowerSync bring local-first UX to apps built on Postgres, without making every field a CRDT.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Better text algorithms`}),`: research such as Fugue (2023) targets the interleaving problem, and newer libraries like Loro implement modern sequence CRDTs with rich-text support.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SQLite everywhere`}),`: SQLite running in the browser through WebAssembly and the Origin Private File System makes a real local database practical for web apps.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`CRDTs`,tagline:`Merge is built into the data type`,points:[`No central server required`,`Works peer-to-peer and offline`,`Metadata overhead per element`,`Examples: Automerge, Yjs, Riak data types`]},{title:`Operational Transformation`,tagline:`Transform concurrent ops against each other`,points:[`Usually needs a central server to order ops`,`Small document size, mature for text`,`Correctness proofs are notoriously hard`,`Example: Google Docs`]},{title:`Last-write-wins replication`,tagline:`Highest timestamp wins`,points:[`Simplest and smallest`,`Silently drops concurrent writes`,`Depends on clock quality`,`Examples: Cassandra cells, DynamoDB global tables`]}]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`A shared grocery list on the fridge, but every family member carries a photocopy.`}),` Each person adds and crosses out items on their own copy while out shopping. When they get home, they combine copies using fixed rules everyone agreed on in advance: anything anyone added is kept unless the person crossing it out had actually seen that exact entry. No matter who gets home first or how many times copies are compared, everyone ends up with the same list, and nobody had to phone home to ask permission.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`What is a CRDT and what guarantee does it provide?`,children:t.jsxs(n.p,{children:[`A Conflict-free Replicated Data Type is a data structure designed so replicas can be updated independently and concurrently without coordination, and any two replicas that have received the same set of updates are guaranteed to be in the same state. That guarantee is `,t.jsx(n.strong,{children:`strong eventual consistency`}),`: convergence is automatic and deterministic, and no update is silently discarded the way last-write-wins does.`]})}),`
`,t.jsxs(c,{q:`Why must the merge function be commutative, associative and idempotent?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Commutative`}),`: updates can arrive in any order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Associative`}),`: replicas can merge in any grouping, for example A with B first or B with C first.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent`}),`: duplicates are harmless, so the network can redeliver.`]}),`
`]}),t.jsxs(n.p,{children:[`Together they mean the final state depends only on `,t.jsx(n.strong,{children:`which`}),` updates were seen, not on order, grouping or repetition. That removes the need for exactly-once, ordered delivery and for any coordinator.`]})]}),`
`,t.jsxs(c,{q:`Explain state-based vs operation-based CRDTs.`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State-based (CvRDT)`}),`: replicas ship their full state and merge with a join function. Works over any unreliable channel but payloads can be large. Delta-state CRDTs send only the changed fragment to fix this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operation-based (CmRDT)`}),`: replicas broadcast operations. Messages are small, but the delivery layer must deliver each op exactly once and usually in causal order.`]}),`
`]}),t.jsx(n.p,{children:`Practical libraries combine ideas: they send ops or deltas and use version vectors to request only what is missing.`})]}),`
`,t.jsx(c,{q:`How does a G-Counter work, and how do you support decrements?`,children:t.jsxs(n.p,{children:[`A G-Counter keeps one count per replica. A replica only increments its own slot. The value is the sum of all slots, and merge takes the per-replica maximum, so duplicates and reordering cannot over-count. For decrements, a `,t.jsx(n.strong,{children:`PN-Counter`}),` keeps two G-Counters, one for increments and one for decrements, and reports their difference. State size grows with the number of replicas that ever wrote.`]})}),`
`,t.jsx(c,{q:`What is an OR-Set and why is it preferred over a 2P-Set or LWW-Element-Set?`,children:t.jsxs(n.p,{children:[`An Observed-Remove Set tags every add with a unique id. A remove deletes only the tags the remover has observed. A concurrent add elsewhere carries a new tag, so it survives the remove: `,t.jsx(n.strong,{children:`add wins`}),`. A `,t.jsx(n.strong,{children:`2P-Set`}),` never allows re-adding a removed element, and an `,t.jsx(n.strong,{children:`LWW-Element-Set`}),` depends on timestamps and clock skew. The OR-Set gives intuitive behaviour without clocks, at the cost of storing tags and tombstones.`]})}),`
`,t.jsx(c,{q:`How do collaborative text CRDTs handle insert positions?`,children:t.jsxs(n.p,{children:[`Integer indexes shift when others insert or delete, so text CRDTs give each character a `,t.jsx(n.strong,{children:`unique, immutable id`}),` and define order relative to neighbours. RGA links each insert to the id of the character on its left. Yjs's YATA stores both left and right origins and breaks ties by client id. Deletes become tombstones. Good algorithms also avoid `,t.jsx(n.strong,{children:`interleaving`}),` of two users typing at the same spot concurrently. Implementations compress runs of consecutive characters so the overhead stays manageable.`]})}),`
`,t.jsxs(c,{q:`CRDT vs Operational Transformation: which would you choose for a collaborative editor?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OT`}),` transforms concurrent operations against each other and usually relies on a central server to order them. It is mature (Google Docs) and keeps documents compact, but correct transformation functions are hard to get right.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CRDTs`}),` do not need a central orderer, support offline and peer-to-peer naturally, and are easier to prove correct, at the cost of metadata.`]}),`
`]}),t.jsx(n.p,{children:`For a new product that needs offline editing or edge and peer sync, a CRDT library like Yjs or Automerge is the common choice. If you already have a central server and only online editing, either works.`})]}),`
`,t.jsx(c,{q:`What can CRDTs not do?`,children:t.jsxs(n.p,{children:[`They cannot enforce `,t.jsx(n.strong,{children:`global invariants`}),` that require agreement: unique usernames, non-negative balances, not overselling stock, booking a seat exactly once. They guarantee convergence, not that the converged state satisfies business rules. Those operations need coordination such as a single leader, a lock, consensus or an escrow scheme. CRDTs also do not solve authorization or schema evolution by themselves.`]})}),`
`,t.jsx(c,{q:`Design a local-first note-taking app. What are the main components?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Client`}),`: UI bound to a CRDT document per note, persisted in IndexedDB or SQLite so the app opens and edits instantly offline.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sync engine`}),`: on connect, exchange version vectors, send missing changes, then stream live changes over a WebSocket.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server`}),`: authentication, per-document access control that validates incoming changes, a durable append-only change log, periodic snapshot compaction, and fan-out to other connected devices.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Awareness channel`}),` for cursors and presence, not persisted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Operations`}),`: schema versioning for old clients, tombstone compaction, metrics on sync lag and document size.`]}),`
`]})}),`
`,t.jsx(c,{q:`How do you garbage collect tombstones in a CRDT?`,children:t.jsxs(n.p,{children:[`A tombstone can be removed only when every replica that might still send a concurrent operation has seen the delete. Approaches: track a `,t.jsx(n.strong,{children:`causal stability`}),` frontier (the minimum version vector across known replicas) and drop anything below it; let the server snapshot and `,t.jsx(n.strong,{children:`rebase`}),` the document, forcing clients that were offline too long to reload; or bound the set of replicas by expiring inactive devices. In practice, libraries compress tombstones heavily and servers compact history with snapshots.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`CRDT = `,t.jsx(n.strong,{children:`data type with a merge that always converges`}),`. In interviews, state the three merge properties, name concrete types (G-Counter, PN-Counter, LWW-Register, OR-Set, sequence CRDTs for text), explain state-based vs op-based, describe a local-first architecture (local DB, sync engine, relay server with auth and compaction), and be clear about the limit: `,t.jsx(n.strong,{children:`convergence is not correctness`}),`, so invariants still need coordination.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};