import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design Google Docs`,summary:`A full system design walkthrough for a real-time collaborative editor: operational transformation vs CRDTs, document session servers, presence and cursors, op log plus snapshots, version history, offline editing and permissions.`,level:`Advanced`,tags:[`HLD`,`Google Docs`,`collaborative editing`,`OT`,`CRDT`,`WebSocket`,`op log`,`snapshots`,`presence`,`version history`,`offline`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A collaborative editor turns every keystroke into a small `,t.jsx(n.strong,{children:`operation`}),` (insert "a" at position 42, delete 3 characters at 17). Each open document is owned by exactly one `,t.jsx(n.strong,{children:`document session server`}),`, which gives every operation a `,t.jsx(n.strong,{children:`revision number`}),`, `,t.jsx(n.strong,{children:`transforms`}),` concurrent operations against each other so all copies converge (`,t.jsx(n.strong,{children:`operational transformation`}),`, or OT), appends them to a durable `,t.jsx(n.strong,{children:`op log`}),`, and broadcasts them to every editor over `,t.jsx(n.strong,{children:`WebSockets`}),`. Periodic `,t.jsx(n.strong,{children:`snapshots`}),` keep loading fast, the op log doubles as `,t.jsx(n.strong,{children:`version history`}),`, and `,t.jsx(n.strong,{children:`presence`}),` (cursors, selections) is ephemeral state that never touches the database. `,t.jsx(n.strong,{children:`CRDTs`}),` are the alternative that removes the need for a central transformer and makes offline and peer-to-peer editing natural, at the cost of more metadata.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`real-time collaborative editor`}),` like Google Docs, Microsoft Word for the web, Notion or Dropbox Paper lets several people edit the same document at the same time, see each other's changes within a fraction of a second, see each other's cursors, and end up with `,t.jsx(n.strong,{children:`exactly the same document`}),` on every screen, even when edits happen concurrently, arrive out of order or are made offline.`]}),`
`,t.jsxs(n.p,{children:[`The hard part is not storing text. It is `,t.jsx(n.strong,{children:`convergence`}),`: two people typing at the same spot at the same moment must not corrupt the document or end up with different versions.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Create, open, edit and delete rich-text documents (text, formatting, headings, lists, tables, images).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time co-editing`}),`: changes from other editors appear within about 100 to 300 ms.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Presence`}),`: see who is in the document, their cursor and selection, with a colour per user.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comments and suggestions`}),` anchored to ranges of text that move as the text changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version history`}),`: browse past versions, see who changed what, restore an old version, name versions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline editing`}),`: keep editing without a connection and merge on reconnect.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharing and permissions`}),`: owner, editor, commenter, viewer; share with users, groups or "anyone with the link".`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Convergence`}),`: all replicas end in the same state once they have seen the same operations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intention preservation`}),`: an edit should mean what the user meant (typing inside a word stays inside that word even if text before it changed).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Low latency`}),`: local edits apply instantly (optimistic), remote edits visible in under 300 ms in-region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Durability`}),`: an acknowledged edit is never lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High availability`}),`: a server crash costs at most a reconnect, never data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: hundreds of millions of documents, millions open at once; up to about 100 simultaneous editors per document (Google Docs documents this limit) and many more viewers.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`The rendering engine and layout (pagination, fonts).`}),`
`,t.jsx(n.li,{children:`Spreadsheets and slides (same ideas, different operation types).`}),`
`,t.jsx(n.li,{children:`Full-text search across documents (an indexing pipeline fed from snapshots).`}),`
`,t.jsx(n.li,{children:`Spell check, grammar and AI writing features.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 1B total documents, 100M daily active users, 10M documents open at peak, 3M of them actively being edited, clients batch keystrokes every 100 to 200 ms, so an active editor sends about 1 to 2 operations per second while typing. Average document 50 KB of content, average operation 100 bytes including metadata.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Operations per second`}),t.jsx(n.td,{children:`3M active docs x 1.5 editors typing x 1 op/s`}),t.jsxs(n.td,{children:[`about `,t.jsx(n.strong,{children:`4.5M ops per second`}),` at peak`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Broadcast messages`}),t.jsx(n.td,{children:`each op sent to about 2 other participants`}),t.jsx(n.td,{children:`about 9M outbound messages per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Op log growth`}),t.jsx(n.td,{children:`4.5M x 100 B`}),t.jsx(n.td,{children:`about 450 MB/s, about 40 TB per day before compaction`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snapshot storage`}),t.jsx(n.td,{children:`1B docs x 50 KB`}),t.jsx(n.td,{children:`about 50 TB of current content`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Open WebSocket connections`}),t.jsx(n.td,{children:`10M docs x about 2.5 clients`}),t.jsx(n.td,{children:`about 25M connections`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session servers`}),t.jsx(n.td,{children:`10M open docs / 20K docs per server`}),t.jsx(n.td,{children:`about 500 servers, plus headroom`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Presence updates`}),t.jsx(n.td,{children:`cursor moves throttled to about 5 per second per user`}),t.jsx(n.td,{children:`about 20M tiny ephemeral messages per second, never stored`})]})]})]}),`
`,t.jsx(o,{items:[{value:`~4.5M/s`,label:`operations at peak`},{value:`~25M`,label:`open WebSocket connections`},{value:`under 300 ms`,label:`remote edit visible to others`},{value:`~100`,label:`simultaneous editors per document`},{value:`~40 TB/day`,label:`raw op log before snapshots and compaction`}]}),`
`,t.jsxs(n.p,{children:[`The numbers show two things. Per document, the load is tiny (a few ops per second), so `,t.jsx(n.strong,{children:`one server per document`}),` is easy. In aggregate it is huge, so the system must `,t.jsx(n.strong,{children:`partition by document`}),` and keep the op log compact.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.p,{children:`Editing traffic runs over one WebSocket per open document tab. REST is used for everything that is not real time.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# REST: documents, history, sharing
POST   /v1/docs                              { "title": "Q3 plan" }  -> { "docId": "d_81" }
GET    /v1/docs/{docId}                      -> { "snapshot": {...}, "rev": 5120, "acl": {...} }
GET    /v1/docs/{docId}/revisions?before=5120&limit=50
POST   /v1/docs/{docId}/revisions/{rev}:restore
POST   /v1/docs/{docId}/permissions          { "principal": "group:eng", "role": "commenter" }
POST   /v1/docs/{docId}/comments             { "anchor": { "start": 120, "end": 140, "rev": 5120 }, "text": "..." }

# WebSocket: real-time session
GET /v1/docs/{docId}/session
Upgrade: websocket

# client -> server
{ "type": "JOIN", "lastRev": 5120, "clientId": "c_77" }
{ "type": "OP", "clientId": "c_77", "seq": 14, "baseRev": 5120,
  "ops": [ { "retain": 42 }, { "insert": "a", "attrs": { "bold": true } } ] }
{ "type": "CURSOR", "anchor": 43, "head": 43 }

# server -> client
{ "type": "ACK", "clientId": "c_77", "seq": 14, "rev": 5121 }
{ "type": "REMOTE_OP", "rev": 5122, "author": "u_9", "ops": [ { "retain": 10 }, { "delete": 3 } ] }
{ "type": "PRESENCE", "users": [ { "user": "u_9", "color": "#2f6db5", "anchor": 12, "head": 12 } ] }
{ "type": "CATCH_UP", "fromRev": 5121, "ops": [ ... ] }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`baseRev`}),` is the last server revision the client had seen when it created the op. The server uses it to know which concurrent ops to transform against.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`(clientId, seq)`}),` makes every op `,t.jsx(n.strong,{children:`idempotent`}),`: a resend after a dropped connection is recognised and acknowledged again, not applied twice.`]}),`
`,t.jsxs(n.li,{children:[`Operations use a `,t.jsx(n.strong,{children:`retain, insert, delete`}),` format (as in the ot.js and Quill Delta formats): walk the document, keep N characters, insert text, delete N characters.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key / schema`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Document metadata (Spanner, PostgreSQL)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`docs(doc_id, owner_id, title, created_at, latest_rev, latest_snapshot_rev, deleted_at)`})}),t.jsx(n.td,{children:`Small, strongly consistent`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Op log (Bigtable, Cassandra, Spanner)`}),t.jsxs(n.td,{children:[`partition `,t.jsx(n.code,{children:`doc_id`}),`, clustering `,t.jsx(n.code,{children:`rev`}),`; `,t.jsx(n.code,{children:`author`}),`, `,t.jsx(n.code,{children:`client_id`}),`, `,t.jsx(n.code,{children:`client_seq`}),`, `,t.jsx(n.code,{children:`ops`}),`, `,t.jsx(n.code,{children:`server_ts`})]}),t.jsx(n.td,{children:`Append-only, the source of truth for edits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snapshots (object storage or blob column)`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`snapshots(doc_id, rev, blob)`})}),t.jsx(n.td,{children:`Full document state at a revision, taken every N ops`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Named versions`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`versions(doc_id, rev, name, created_by)`})}),t.jsx(n.td,{children:`Pointers into the op log, cheap`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ACL`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`acl(doc_id, principal, role)`}),` plus link-sharing setting`]}),t.jsx(n.td,{children:`Cached at the session server`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Comments`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`comments(doc_id, comment_id, anchor_start, anchor_end, anchor_rev, thread)`})}),t.jsx(n.td,{children:`Anchors are transformed like cursors`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Presence`}),t.jsx(n.td,{children:`in memory on the session server`}),t.jsx(n.td,{children:`Ephemeral, rebuilt on reconnect`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  DOC ||--o{ OP : "has"
  DOC ||--o{ SNAPSHOT : "has"
  DOC ||--o{ ACL_ENTRY : "grants"
  DOC ||--o{ COMMENT : "has"
  DOC ||--o{ VERSION : "names"
  DOC {
    string doc_id
    string owner_id
    string title
    int latest_rev
  }
  OP {
    string doc_id
    int rev
    string author
    string client_id
    int client_seq
    blob ops
  }
  SNAPSHOT {
    string doc_id
    int rev
    blob state
  }
  ACL_ENTRY {
    string doc_id
    string principal
    string role
  }
  COMMENT {
    string doc_id
    string comment_id
    int anchor_start
    int anchor_end
  }
  VERSION {
    string doc_id
    int rev
    string name
  }
`})}),`
`,t.jsx(n.p,{children:`Loading a document is "latest snapshot plus the ops after it". With a snapshot every 500 ops, a load never replays more than 500 small ops.`}),`
`,t.jsx(n.h2,{id:`step-5-deep-dive-why-naive-syncing-breaks`,children:`Step 5: Deep dive: why naive syncing breaks`}),`
`,t.jsxs(n.p,{children:[`Alice and Bob both see `,t.jsx(n.code,{children:`"cat"`}),` at revision 10.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Alice inserts `,t.jsx(n.code,{children:`"s"`}),` at position 3, intending `,t.jsx(n.code,{children:`"cats"`}),`.`]}),`
`,t.jsxs(n.li,{children:[`At the same moment Bob deletes position 0 (the `,t.jsx(n.code,{children:`"c"`}),`), intending `,t.jsx(n.code,{children:`"at"`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`If each side applies the other's op `,t.jsx(n.strong,{children:`as sent`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Alice: `,t.jsx(n.code,{children:`"cats"`}),` then delete position 0 gives `,t.jsx(n.code,{children:`"ats"`}),`. Correct.`]}),`
`,t.jsxs(n.li,{children:[`Bob: `,t.jsx(n.code,{children:`"at"`}),` then insert `,t.jsx(n.code,{children:`"s"`}),` at position 3 fails (the string has only 2 characters) or appends in the wrong place.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`The positions in an op are only valid against the state it was created on. Locking the document or sending the whole document on every keystroke would work but kills latency and collaboration. Last-writer-wins on the whole document loses edits. The two real solutions are `,t.jsx(n.strong,{children:`OT`}),` and `,t.jsx(n.strong,{children:`CRDTs`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-operational-transformation-ot`,children:`Step 6: Deep dive: operational transformation (OT)`}),`
`,t.jsxs(n.p,{children:[`OT keeps operations position-based but `,t.jsx(n.strong,{children:`transforms`}),` an incoming op against every concurrent op it has not seen, shifting positions so it still means what the author intended.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-js`,children:`// transform(a, b): rewrite op a so it applies after op b (both made on the same state)
function transform(a, b) {
  if (a.type === 'insert' && b.type === 'insert') {
    // tie-break on equal positions so every replica picks the same order
    if (a.pos < b.pos || (a.pos === b.pos && a.client < b.client)) return a;
    return { ...a, pos: a.pos + b.text.length };
  }
  if (a.type === 'insert' && b.type === 'delete') {
    if (a.pos <= b.pos) return a;
    return { ...a, pos: Math.max(b.pos, a.pos - b.len) };
  }
  if (a.type === 'delete' && b.type === 'insert') {
    if (a.pos >= b.pos) return { ...a, pos: a.pos + b.text.length };
    return a; // a real implementation also splits a delete that spans the insert point
  }
  // delete vs delete: shrink a by the overlap so text is not deleted twice
  // ...
}
`})}),`
`,t.jsxs(n.p,{children:[`In the example, Bob's server transforms Alice's `,t.jsx(n.code,{children:`insert("s", 3)`}),` against his `,t.jsx(n.code,{children:`delete(0, 1)`}),` and gets `,t.jsx(n.code,{children:`insert("s", 2)`}),`: `,t.jsx(n.code,{children:`"at"`}),` becomes `,t.jsx(n.code,{children:`"ats"`}),`. Both converge.`]}),`
`,t.jsx(n.h3,{id:`server-centric-ot-the-jupiter-model`,children:`Server-centric OT (the Jupiter model)`}),`
`,t.jsxs(n.p,{children:[`Peer-to-peer OT, where every client transforms against every other client, is notoriously hard to get right (many published algorithms were later shown to diverge in corner cases). Google Docs, like Google Wave before it, uses a `,t.jsx(n.strong,{children:`central server that defines one total order`}),`, based on the Jupiter system from Xerox PARC (1995):`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`server`}),` is the single source of order. It holds the history `,t.jsx(n.code,{children:`op[1..rev]`}),`. An incoming op with `,t.jsx(n.code,{children:`baseRev = 10`}),` when the server is at 12 is transformed against ops 11 and 12, then stored as revision 13 and broadcast.`]}),`
`,t.jsxs(n.li,{children:[`Each `,t.jsx(n.strong,{children:`client`}),` has three states: the server-confirmed document, one `,t.jsx(n.strong,{children:`in-flight`}),` op awaiting ACK, and a `,t.jsx(n.strong,{children:`buffer`}),` of local ops not yet sent. It sends only one op at a time and composes new keystrokes into the buffer.`]}),`
`,t.jsx(n.li,{children:`When a remote op arrives, the client transforms it against its in-flight and buffered ops before applying it, and transforms its own pending ops against the remote op.`}),`
`,t.jsx(n.li,{children:`Only two-way transforms are ever needed (client against server history), which is far easier to prove correct than general peer-to-peer OT.`}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Client-side OT state: one op in flight, the rest buffered
stateDiagram-v2
  [*] --> Synchronized
  Synchronized --> AwaitingAck: local edit, send op
  AwaitingAck --> AwaitingWithBuffer: more local edits, compose into buffer
  AwaitingAck --> Synchronized: ACK received
  AwaitingWithBuffer --> AwaitingAck: ACK received, send buffer
  AwaitingWithBuffer --> AwaitingWithBuffer: remote op, transform both
  AwaitingAck --> AwaitingAck: remote op, transform in-flight op
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Rich text`}),` makes transform functions grow: formatting (bold a range), embedded objects, tables, lists. Each pair of op types needs a rule, and the number of pairs grows quadratically. This is the main engineering cost of OT.`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-crdts-as-the-alternative`,children:`Step 7: Deep dive: CRDTs as the alternative`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`CRDT`}),` (conflict-free replicated data type) avoids positions altogether. Every character gets a `,t.jsx(n.strong,{children:`globally unique, immutable ID`}),` (for example `,t.jsx(n.code,{children:`(clientId, counter)`}),`), and an insert says "put this character after the character with ID X". Deletes mark a character as a `,t.jsx(n.strong,{children:`tombstone`}),` instead of removing it. Because IDs never shift, operations `,t.jsx(n.strong,{children:`commute`}),`: any replica can apply them in any order and still converge, without a server to transform anything. See `,t.jsx(n.a,{href:`#/foundations/crdts-local-first`,children:`CRDTs and local-first software`}),` for the theory.`]}),`
`,t.jsx(i,{items:[{title:`Operational transformation`,tagline:`Positions plus a central transformer`,points:[`Ops are small: position plus text`,`Needs a central server to define order (in practice)`,`Transform rules per op pair, hard to get right for rich text`,`No per-character metadata, no tombstones`,`Long offline periods mean large transforms on reconnect`,`Used by Google Docs and many classic editors`]},{title:`CRDT`,tagline:`Unique IDs per element, ops commute`,points:[`No central authority needed: peer-to-peer and offline friendly`,`Convergence is a mathematical property of the type`,`Every character carries an ID; tombstones grow the document`,`Modern libraries (Yjs, Automerge, Loro) compress metadata well`,`Interleaving of concurrent inserts needs care (Fugue addresses it)`,`Used by Zed, many local-first apps, and Yjs-based editors`]}]}),`
`,t.jsxs(n.p,{children:[`A server is still useful with CRDTs, for authentication, persistence, permissions and fan-out, but it becomes a `,t.jsx(n.strong,{children:`relay and storage node`}),`, not an authority that must transform every op. Many products choose a hybrid: a server-ordered log of CRDT updates.`]}),`
`,t.jsxs(n.p,{children:[`For this design we use `,t.jsx(n.strong,{children:`server-centric OT`}),`, matching Google Docs, and note where a CRDT would change things.`]}),`
`,t.jsx(n.h2,{id:`step-8-high-level-architecture`,children:`Step 8: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Each open document lives on exactly one session server; edits flow through it
flowchart LR
  subgraph Clients
    A(["Alice browser"])
    B(["Bob browser"])
    V(["Viewers"])
  end
  subgraph Edge
    LB{{"L7 load balancer · WebSocket"}}
    GW["Connection gateways"]
  end
  subgraph Realtime["Realtime tier"]
    RT["Session router"]
    S1["Doc session server 1"]
    S2["Doc session server 2"]
    CO[("Lease store · etcd / Chubby")]
  end
  subgraph Storage
    OPS[("Op log · Bigtable / Spanner")]
    SNAP[("Snapshots · object storage")]
    META[("Doc metadata + ACL")]
  end
  subgraph Async
    K[["Change stream"]]
    SNW["Snapshot workers"]
    IDX["Search indexer"]
    NOT["Notifications · comments, mentions"]
  end
  A --> LB
  B --> LB
  V --> LB
  LB --> GW
  GW --> RT
  RT --> S1
  RT --> S2
  RT --> CO
  S1 --> OPS
  S1 --> META
  S1 --> SNAP
  OPS --> K
  K --> SNW
  K --> IDX
  K --> NOT
  SNW --> SNAP
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Connection gateways`}),` terminate TLS and WebSockets and forward frames; they are stateless apart from sockets.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`session router`}),` maps `,t.jsx(n.code,{children:`doc_id`}),` to the session server that currently owns it, using consistent hashing plus a `,t.jsx(n.strong,{children:`lease`}),` in a coordination service so that exactly one server owns each document.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`document session server`}),` is the heart: it loads the snapshot and recent ops, holds the document in memory, transforms incoming ops, assigns revisions, persists, broadcasts, and tracks presence.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`op log`}),` is append-only and partitioned by `,t.jsx(n.code,{children:`doc_id`}),`. A change stream feeds snapshotting, search indexing and notifications asynchronously.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-9-key-flow-a-concurrent-edit`,children:`Step 9: Key flow: a concurrent edit`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Alice and Bob edit concurrently from revision 10. The server orders and transforms.
sequenceDiagram
  participant A as Alice client
  participant S as Session server
  participant L as Op log
  participant B as Bob client
  A->>S: OP insert s at 3, baseRev 10
  B->>S: OP delete 0..1, baseRev 10
  S->>L: append rev 11 (Alice insert at 3)
  S-->>A: ACK rev 11
  S-->>B: REMOTE_OP rev 11 insert s at 3
  Note over S: Bob op based on 10, server at 11. Transform against rev 11.
  S->>L: append rev 12 (Bob delete 0..1)
  S-->>B: ACK rev 12
  S-->>A: REMOTE_OP rev 12 delete 0..1
  Note over B: Bob had already applied his delete locally. He transforms rev 11 against his in-flight op and gets insert s at 2.
  Note over A,B: Both now show ats at rev 12
`})}),`
`,t.jsx(l,{title:`One keystroke: optimistic apply, transform, persist, broadcast`,height:400,nodes:[{id:`alice`,label:`Alice`,sub:`browser editor`,x:9,y:25,kind:`client`},{id:`gw`,label:`Gateway`,sub:`WebSocket`,x:30,y:25,kind:`lb`},{id:`router`,label:`Session router`,sub:`doc to owner`,x:30,y:78,kind:`service`},{id:`sess`,label:`Session server`,sub:`owns d_81`,x:55,y:50,kind:`service`},{id:`log`,label:`Op log`,sub:`Bigtable`,x:80,y:85,kind:`db`},{id:`bob`,label:`Bob`,sub:`browser editor`,x:91,y:25,kind:`client`}],steps:[{from:`alice`,to:`alice`,label:`apply insert locally`,detail:`Alice types a letter. Her editor applies it immediately so typing never waits for the network, and puts the op in flight with baseRev 5120.`},{from:`alice`,to:`gw`,label:`OP c_77 seq=14 baseRev=5120`,detail:`The op travels over the already open WebSocket. It carries clientId and seq so a resend can be recognised.`},{from:`gw`,to:`router`,label:`who owns d_81?`,detail:`The gateway looks up (and caches) the owning session server for this document. The router answers from its lease table.`},{from:`gw`,to:`sess`,label:`forward op to owner`,detail:`All ops for one document go to one server, which gives a single total order without distributed locking.`},{from:`sess`,to:`sess`,label:`transform vs rev 5121`,tone:`warn`,detail:`Bob committed rev 5121 a moment earlier. The server transforms Alice’s op against it so the position still points at the same spot in the text.`},{from:`sess`,to:`log`,label:`append rev 5122`,detail:`The transformed op is appended to the op log with a conditional write on the next revision. The ACK waits for this to be durable.`},{from:`sess`,to:`gw`,label:`ACK seq=14 rev=5122`,tone:`ok`,detail:`Alice’s client learns its op is rev 5122 and sends the next buffered op, if any.`},{from:`sess`,to:`bob`,label:`REMOTE_OP rev 5122`,tone:`ok`,detail:`Bob’s client transforms the op against any of his own unacknowledged ops, applies it, and moves Alice’s coloured cursor accordingly.`}]}),`
`,t.jsx(n.h3,{id:`opening-a-document-and-catching-up`,children:`Opening a document and catching up`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[`Client calls `,t.jsx(n.code,{children:`GET /v1/docs/d_81`}),`, gets the latest snapshot (often from a cache) at, say, rev 5000.`]}),`
`,t.jsxs(n.li,{children:[`It opens the WebSocket with `,t.jsx(n.code,{children:`JOIN lastRev=5000`}),`.`]}),`
`,t.jsxs(n.li,{children:[`The session server checks the ACL, sends `,t.jsx(n.code,{children:`CATCH_UP`}),` with ops 5001 to current, and the current presence list.`]}),`
`,t.jsx(n.li,{children:`From then on the client receives live ops.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`A reconnecting client does the same with its own `,t.jsx(n.code,{children:`lastRev`}),` plus a resend of its unacknowledged ops; the server dedupes on `,t.jsx(n.code,{children:`(clientId, seq)`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-10-document-session-servers-and-ownership`,children:`Step 10: Document session servers and ownership`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One owner per document.`}),` The router hashes `,t.jsx(n.code,{children:`doc_id`}),` onto the ring of session servers, and the chosen server takes a `,t.jsx(n.strong,{children:`lease`}),` in etcd, ZooKeeper or Chubby. Other servers refuse ops for documents they do not own.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fencing`}),`: every op log append is a conditional write on `,t.jsx(n.code,{children:`rev = latest + 1`}),` (or includes the lease epoch). If an old owner was paused and wakes up after losing its lease, its writes fail instead of forking history.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Load`}),`: a session server holds thousands of documents in memory. A hot document (a company all-hands doc with 100 editors and 5,000 viewers) is still a modest load for one server, because each op is tiny.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Viewers at scale`}),`: viewers do not send ops, so the owner can publish to a `,t.jsx(n.strong,{children:`fan-out tier`}),` (pub/sub relays) instead of holding every viewer socket itself.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idle documents`}),` are evicted from memory after a few minutes with no connected clients; the next open reloads snapshot plus tail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Migration`}),`: for deploys or rebalancing, the owner stops accepting ops, flushes, releases the lease, and clients reconnect to the new owner and catch up from their `,t.jsx(n.code,{children:`lastRev`}),`.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-11-presence-cursors-and-comments`,children:`Step 11: Presence, cursors and comments`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Presence is ephemeral.`}),` The session server keeps a map of connected users, colours and cursor ranges in memory and broadcasts changes. Nothing is written to a database, so a crash only means clients re-announce themselves.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throttle and coalesce`}),`: cursor moves are sent at most every 100 to 200 ms, and the server merges several updates into one broadcast.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cursors must be transformed too.`}),` A cursor is a position; when text is inserted before it, it moves. Each client transforms remote cursors with every op it applies, just like an op.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Comments and suggestions`}),` have anchors stored with the revision they were created at. When rendering, the anchor is transformed forward through later ops (or stored as stable character IDs with a CRDT). Suggestions are ops that are kept in a pending layer until accepted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Typing indicators and "Bob is viewing"`}),` follow the same ephemeral path.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-12-storage-snapshots-and-version-history`,children:`Step 12: Storage, snapshots and version history`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Op log is the truth.`}),` It is append-only, partitioned by `,t.jsx(n.code,{children:`doc_id`}),` and ordered by `,t.jsx(n.code,{children:`rev`}),`, which suits Bigtable, Cassandra or Spanner. A single document's log is written by a single owner, so there are no write conflicts at the storage level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshots`}),` are taken every N ops (say 500) or every few minutes by snapshot workers reading the change stream, never on the hot path. A snapshot is the full document state at a revision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Compaction`}),`: ops older than the retention window for fine-grained history are folded into snapshots. Consecutive ops by the same author within a few seconds are composed into one op (typing "hello" becomes one insert), which shrinks the log a lot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Version history UI`}),` groups ops by author and time window ("Alice, 10:42 to 10:58"). Showing an old version means loading the nearest snapshot at or before it and replaying ops to the target revision. Named versions are just pointers to a revision.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Restore`}),` is not a rewrite of history. It creates a `,t.jsx(n.strong,{children:`new op`}),` at the head that transforms the current document into the old one, so collaborators see it as a normal edit and nothing is lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding`}),`: everything is keyed by `,t.jsx(n.code,{children:`doc_id`}),`, so metadata, op log and snapshots shard the same way. Hot documents do not create hot partitions in practice because each op is small and a document's write rate is bounded by human typing speed.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-offline-editing`,children:`Step 13: Offline editing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The client stores the snapshot, its `,t.jsx(n.code,{children:`lastRev`}),` and every unacknowledged op in `,t.jsx(n.strong,{children:`IndexedDB`}),` (or app storage on mobile).`]}),`
`,t.jsx(n.li,{children:`While offline, ops are applied locally and composed in the buffer.`}),`
`,t.jsxs(n.li,{children:[`On reconnect, the client sends its buffered ops with `,t.jsx(n.code,{children:`baseRev = lastRev`}),`. The server transforms them against every op committed since, which may be thousands. This is where OT is weakest: long divergence means a large transform and a higher chance of surprising merges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Guard rails`}),`: cap how long a document can stay offline-editable, warn when a large merge happened, and if the gap is too large, fall back to saving the offline copy as a separate version for the user to compare.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`With a CRDT`}),`, offline is natural: the client and server exchange the updates each is missing (using version vectors) and merge in any order.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-permissions-and-sharing`,children:`Step 14: Permissions and sharing`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`ACL`}),` is checked on `,t.jsx(n.code,{children:`JOIN`}),`, and the role (editor, commenter, viewer) is attached to the session. Every incoming op is checked against that role: a viewer's op is rejected, a commenter may only create comment and suggestion ops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Revocation`}),`: when a permission is removed, the metadata service publishes an event; the session server re-checks and disconnects or downgrades the affected sessions within seconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Link sharing`}),` ("anyone with the link can view") is a special principal in the ACL; the link carries the doc ID, and access is still checked server-side.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Domain policies`}),` (only share inside the company, no downloads) are enforced in the same check.`]}),`
`,t.jsxs(n.li,{children:[`See `,t.jsx(n.a,{href:`#/security/authn-authz`,children:`Authentication and authorization`}),` for the general patterns.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`caching`,children:`Caching`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`What`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Open document state`}),t.jsx(n.td,{children:`Session server memory`}),t.jsx(n.td,{children:`Every op needs it; no database read on the hot path`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latest snapshot`}),t.jsx(n.td,{children:`Regional cache (Memcached) and CDN for published docs`}),t.jsx(n.td,{children:`Opening a doc is the most common read`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ACL and user profile (name, avatar colour)`}),t.jsx(n.td,{children:`Session server, short TTL plus invalidation events`}),t.jsx(n.td,{children:`Checked on every join and needed for presence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Doc to owner mapping`}),t.jsx(n.td,{children:`Gateway local cache, refreshed on miss or redirect`}),t.jsx(n.td,{children:`Avoids a router call per op`})]})]})]}),`
`,t.jsx(n.h2,{id:`scaling-and-bottlenecks`,children:`Scaling and bottlenecks`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Bottleneck`}),t.jsx(n.th,{children:`Why it hurts`}),t.jsx(n.th,{children:`Fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connection count`}),t.jsx(n.td,{children:`About 25M WebSockets`}),t.jsx(n.td,{children:`Event-loop gateways, separate from session servers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Many viewers on one doc`}),t.jsx(n.td,{children:`One owner cannot hold thousands of sockets cheaply`}),t.jsx(n.td,{children:`Pub/sub fan-out tier for read-only clients`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Many editors on one doc`}),t.jsx(n.td,{children:`Transform cost grows with concurrency`}),t.jsx(n.td,{children:`Cap simultaneous editors (about 100), extra users join read-only`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Huge documents`}),t.jsx(n.td,{children:`Snapshot load and memory per doc`}),t.jsx(n.td,{children:`Chunk the document model, lazy-load sections, size limits`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Op log size`}),t.jsx(n.td,{children:`40 TB per day raw`}),t.jsx(n.td,{children:`Compose consecutive ops, snapshot and compact old history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rebalancing owners`}),t.jsx(n.td,{children:`Clients must reconnect`}),t.jsxs(n.td,{children:[`Graceful handoff, clients resume from `,t.jsx(n.code,{children:`lastRev`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-region teams`}),t.jsx(n.td,{children:`Owner in one region adds latency for others`}),t.jsx(n.td,{children:`Place the owner near most editors; optimistic local apply hides latency`})]})]})]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Session server crash`}),t.jsx(n.td,{children:`Editors disconnected for a few seconds`}),t.jsx(n.td,{children:`Lease expires, new owner loads snapshot plus op log tail, clients reconnect and resend unacked ops`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Two servers think they own a doc`}),t.jsx(n.td,{children:`Forked history`}),t.jsxs(n.td,{children:[`Lease plus fencing: conditional append on next `,t.jsx(n.code,{children:`rev`}),` lets only one succeed`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Client sends an op twice`}),t.jsx(n.td,{children:`Duplicate text`}),t.jsxs(n.td,{children:[`Dedupe on `,t.jsx(n.code,{children:`(clientId, seq)`}),`, return the original ACK`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Op log write slow`}),t.jsx(n.td,{children:`Edits not acknowledged`}),t.jsx(n.td,{children:`Clients keep editing locally and buffer; ACK only after durable write`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transform bug causes divergence`}),t.jsx(n.td,{children:`Users see different text`}),t.jsx(n.td,{children:`Clients send periodic checksums of their state at a revision; mismatch triggers a full reload from server`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snapshot worker lagging`}),t.jsx(n.td,{children:`Slow document opens`}),t.jsx(n.td,{children:`Replay more ops on load; snapshots are an optimisation, never the truth`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Long offline edit`}),t.jsx(n.td,{children:`Large or surprising merge`}),t.jsx(n.td,{children:`Limit offline window, keep the offline copy as a version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Permission revoked mid-session`}),t.jsx(n.td,{children:`Unauthorized edits`}),t.jsx(n.td,{children:`Revocation events, server-side role check on every op`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency control`}),t.jsx(n.td,{children:`Server-centric OT`}),t.jsx(n.td,{children:`CRDT is better offline and peer-to-peer but carries per-character metadata; locks kill collaboration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsx(n.td,{children:`One owner per document assigns revisions`}),t.jsx(n.td,{children:`Distributed consensus per op is slow and unnecessary for one document's tiny write rate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Transport`}),t.jsx(n.td,{children:`WebSocket per open doc`}),t.jsx(n.td,{children:`Polling adds latency and load; WebRTC peer-to-peer complicates auth and persistence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Persistence`}),t.jsx(n.td,{children:`Append-only op log plus periodic snapshots`}),t.jsx(n.td,{children:`Saving the full document on every edit wastes bandwidth and loses history`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Presence`}),t.jsx(n.td,{children:`In memory only`}),t.jsx(n.td,{children:`Persisting cursors adds write load for data nobody needs later`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Restore`}),t.jsx(n.td,{children:`New op at head`}),t.jsx(n.td,{children:`Rewriting history breaks other clients and audit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Local edits`}),t.jsx(n.td,{children:`Optimistic apply`}),t.jsx(n.td,{children:`Waiting for the server makes typing feel laggy`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(s,{pros:[`Typing is instant thanks to optimistic local apply`,`One owner per document gives a simple total order without distributed locks`,`The op log provides durability, version history and audit for free`,`Presence is cheap because it never touches storage`,`Partitioning by document scales horizontally`],cons:[`OT transform functions for rich text are complex and bug-prone`,`The owner of a document is a single point of serialization and a failover hop`,`Offline editing over long periods produces large, sometimes surprising merges`,`Op log grows fast and needs compaction and snapshot workers`,`A cap on simultaneous editors is needed to keep transforms cheap`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Docs`}),` uses operational transformation with a central server, an approach that came from `,t.jsx(n.strong,{children:`Google Wave`}),` and earlier work on the `,t.jsx(n.strong,{children:`Jupiter`}),` system at Xerox PARC. Google documents that up to 100 people can edit a document at the same time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Microsoft Fluid Framework`}),` (behind Microsoft Loop) uses an `,t.jsx(n.strong,{children:`ordering service`}),` that stamps every op with a sequence number and broadcasts it; clients merge using distributed data structures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Figma`}),` described its multiplayer system in 2019: a central server per document, with properties merged last-writer-wins, inspired by CRDTs but simplified because the server is authoritative.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Zed`}),`, the code editor, uses a CRDT for collaborative editing, as described on its engineering blog.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Yjs`}),` and `,t.jsx(n.strong,{children:`Automerge`}),` are widely used open-source CRDT libraries; editors such as ProseMirror, Tiptap and Lexical have Yjs bindings.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eg-walker`}),` (Gentle and Kleppmann, EuroSys 2025) combines ideas from OT and CRDTs: it stores a simple op log like OT but merges branches with CRDT-style reasoning, with low memory use in the common case.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fugue`}),` (Weidner and Kleppmann, 2023) is a sequence CRDT designed to avoid interleaving characters when two users type concurrently at the same position.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Automerge 2`}),` moved to a Rust core compiled to WebAssembly, with large gains in speed and memory, and `,t.jsx(n.strong,{children:`Loro`}),` reached 1.0 as another Rust-based CRDT library.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Local-first software`}),` has become a popular design direction: the app works fully offline on local data and syncs in the background, with CRDTs as the main building block.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`meeting with one note-taker at the whiteboard`}),`. Everyone shouts changes from their seat and also scribbles them on their own copy right away (optimistic apply). The note-taker (session server) hears the requests in some order, numbers each one, adjusts each request to the current board ("you said line 3, but someone just added a line above it, so that is now line 4": transformation), writes it in the official minutes (op log) and reads it out to the room (broadcast). Every so often a clean photo of the whiteboard is taken (snapshot) so latecomers do not have to replay the whole meeting.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(c,{q:`Why can't you just send the whole document on every change, or lock the document while someone edits?`,children:t.jsxs(n.p,{children:[`Sending the whole document is wasteful (50 KB per keystroke at millions of ops per second) and still needs a rule for concurrent saves, which in practice becomes last-writer-wins and `,t.jsx(n.strong,{children:`loses edits`}),`. Locking the whole document, or even a paragraph, makes real collaboration impossible: people block each other and a disconnected client holding a lock freezes everyone. Small operations plus a convergence algorithm (OT or CRDT) let everyone edit anywhere at once with instant local feedback and no lost work.`]})}),`
`,t.jsx(c,{q:`Explain operational transformation with an example.`,children:t.jsxs(n.p,{children:[`Two users start from `,t.jsx(n.code,{children:`cat`}),`. Alice inserts `,t.jsx(n.code,{children:`s`}),` at position 3, Bob deletes position 0. If Bob applies Alice's op as sent, position 3 no longer exists in `,t.jsx(n.code,{children:`at`}),`. OT defines `,t.jsx(n.code,{children:`transform(a, b)`}),` that rewrites op `,t.jsx(n.code,{children:`a`}),` to apply after concurrent op `,t.jsx(n.code,{children:`b`}),`: an insert after a deleted range shifts left by the deleted length, so Alice's insert becomes position 2 for Bob. Ties at the same position are broken deterministically (for example by client ID). With a central server that orders all ops, each client only transforms its pending ops against the server's ops, and every replica converges to `,t.jsx(n.code,{children:`ats`}),`.`]})}),`
`,t.jsx(c,{q:`OT or CRDT: which would you choose and why?`,children:t.jsxs(n.p,{children:[`For a centrally hosted editor like Google Docs, `,t.jsx(n.strong,{children:`server-centric OT`}),` is proven, keeps ops tiny and has no per-character metadata, and a central server is needed anyway for auth, storage and permissions. A `,t.jsx(n.strong,{children:`CRDT`}),` is the better choice when offline editing is a first-class feature, when you want peer-to-peer or edge sync, or when you do not want correctness to depend on a central transformer. Its costs are a unique ID per element, tombstones and more complex storage, although libraries like Yjs and Automerge compress this well. Many modern systems combine them: a server-ordered log of CRDT updates.`]})}),`
`,t.jsx(c,{q:`How do you make sure all edits to one document are ordered consistently?`,children:t.jsxs(n.p,{children:[`Route every op for a document to `,t.jsx(n.strong,{children:`one session server`}),` that owns it. The router uses consistent hashing on `,t.jsx(n.code,{children:`doc_id`}),`, and the owner holds a `,t.jsx(n.strong,{children:`lease`}),` in a coordination service. The owner assigns a monotonically increasing revision to each op and appends it with a `,t.jsx(n.strong,{children:`conditional write`}),` on the next revision, which acts as a fencing token: if a stale owner tries to write after losing its lease, the write fails. A document's write rate is bounded by human typing, so one owner is plenty.`]})}),`
`,t.jsx(c,{q:`A session server crashes. What happens to the editors?`,children:t.jsxs(n.p,{children:[`Their WebSockets drop. Clients keep editing locally and buffer ops. The lease of the dead server expires within seconds; the router assigns the document to another server, which loads the latest snapshot and replays the op log tail to the current revision. Clients reconnect with their `,t.jsx(n.code,{children:`lastRev`}),` and resend unacknowledged ops; the new owner dedupes by `,t.jsx(n.code,{children:`(clientId, seq)`}),`, transforms them against anything they missed and sends a catch-up. Because ACKs were only sent after durable writes, no acknowledged edit is lost.`]})}),`
`,t.jsx(c,{q:`How do you implement version history and restore?`,children:t.jsxs(n.p,{children:[`The append-only `,t.jsx(n.strong,{children:`op log`}),` is the history. Snapshots every N ops make it cheap to reconstruct any revision: load the nearest snapshot at or before the target and replay forward. The history UI groups ops by author and time window, and named versions are just pointers to revisions. Old fine-grained ops are compacted into snapshots after a retention period. `,t.jsx(n.strong,{children:`Restore`}),` creates a new op at the head that turns the current state into the old one, so history is never rewritten and collaborators see it as an ordinary edit.`]})}),`
`,t.jsx(c,{q:`How are remote cursors and comment anchors kept in the right place while text changes?`,children:t.jsxs(n.p,{children:[`They are positions, so they are `,t.jsx(n.strong,{children:`transformed like ops`}),`. When a client applies a remote insert before a cursor, the cursor shifts right by the inserted length; a delete around it collapses it to the delete position. Comment anchors are stored with the revision they were created at and transformed forward through later ops when displayed (or, with a CRDT, stored as stable character IDs that never move). Cursor updates themselves are ephemeral, throttled to a few per second, and never persisted.`]})}),`
`,t.jsx(c,{q:`How does offline editing work, and what are its risks?`,children:t.jsxs(n.p,{children:[`The client persists the snapshot, `,t.jsx(n.code,{children:`lastRev`}),` and unacknowledged ops locally (IndexedDB). Edits continue against the local copy. On reconnect it sends the buffered ops with their base revision, and the server transforms them against everything committed since. The risk with OT is a `,t.jsx(n.strong,{children:`long divergence`}),`: thousands of transforms and merges that are technically convergent but surprising to users. Mitigations are a limited offline window, a notice after large merges, and keeping the offline copy as a named version. CRDTs handle this more gracefully because updates commute and can be merged in any order.`]})}),`
`,t.jsx(c,{q:`How would you support a document with 100 editors and 10,000 viewers?`,children:t.jsxs(n.p,{children:[`Editors connect to the document owner, which transforms and orders their ops; cap simultaneous editors (about 100) so transform work stays small, and move extra users to view or comment mode. Viewers never send ops, so the owner publishes each committed op once to a `,t.jsx(n.strong,{children:`pub/sub fan-out tier`}),`, and relay servers push it to thousands of viewer sockets. Viewers load the snapshot from a cache or CDN rather than from the owner. Presence for viewers is aggregated ("and 9,800 others") instead of showing every cursor.`]})}),`
`,t.jsx(c,{q:`How do you enforce permissions in a real-time session?`,children:t.jsxs(n.p,{children:[`Check the ACL on `,t.jsx(n.code,{children:`JOIN`}),` and attach the role to the session. Validate every incoming op against the role on the server: viewers cannot send edit ops, commenters can only create comment and suggestion ops. When sharing changes, the metadata service emits an event and the session server re-checks affected sessions, downgrading or disconnecting them within seconds. Never rely on the client UI hiding the edit button; the server is the enforcement point.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Collaborative editing = `,t.jsx(n.strong,{children:`small operations, one ordering authority per document, and an algorithm that guarantees convergence`}),`. In interviews: apply edits optimistically on the client, route each document to one session server with a lease and fencing, transform concurrent ops (OT) or use unique-ID CRDTs, persist an append-only op log with periodic snapshots, build version history and restore on top of the log, keep presence ephemeral and transform cursors like ops, and explain why OT suits a central server while CRDTs suit offline and peer-to-peer.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};