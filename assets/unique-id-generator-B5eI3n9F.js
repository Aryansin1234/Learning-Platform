import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Unique ID Generator`,summary:`Generate unique IDs across many machines without a bottleneck: UUIDv4 versus UUIDv7 and ULID, Snowflake bit layout with code, ticket servers, range allocation, clock skew handling, and why sortable IDs matter for index locality.`,level:`Intermediate`,tags:[`HLD`,`unique ID`,`Snowflake`,`UUIDv7`,`ULID`,`ticket server`,`clock skew`,`B-tree locality`],order:20};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Every distributed system needs IDs that are `,t.jsx(n.strong,{children:`unique without asking anyone`}),`, and often `,t.jsx(n.strong,{children:`roughly sortable by time`}),` so database indexes stay compact. The main answers: `,t.jsx(n.strong,{children:`random UUIDv4`}),` (simple, unsortable, 128 bits), `,t.jsx(n.strong,{children:`UUIDv7 or ULID`}),` (timestamp prefix plus randomness, sortable, 128 bits), `,t.jsx(n.strong,{children:`Snowflake`}),` (64 bits: timestamp, machine id, sequence; needs machine-id assignment and clock discipline), and `,t.jsx(n.strong,{children:`central allocation`}),` (ticket servers or leased ranges; compact and dense, but a dependency). Choose by size, sortability, guessability and how much coordination you can tolerate.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`unique ID generator`}),` produces identifiers for rows, events, messages or requests such that no two are ever the same, across every server, data centre and restart. Unlike a single database's auto-increment, it must work when writes happen on hundreds of machines at once.`]}),`
`,t.jsxs(n.p,{children:[`Related reading: `,t.jsx(n.a,{href:`#/foundations/clocks-and-ordering`,children:`Clocks and ordering`}),` for why wall clocks are unreliable, `,t.jsx(n.a,{href:`#/data-storage/db-indexing`,children:`DB indexing`}),` for B-tree page splits, and `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database sharding`}),` for why auto-increment breaks once data is split.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Return a new ID on request, in-process or via a service.`}),`
`,t.jsxs(n.li,{children:[`IDs are `,t.jsx(n.strong,{children:`globally unique`}),`.`]}),`
`,t.jsxs(n.li,{children:[`IDs are `,t.jsx(n.strong,{children:`roughly ordered by creation time`}),` (k-sortable): an ID made a second later should compare greater, though IDs made in the same millisecond on different machines may interleave.`]}),`
`,t.jsxs(n.li,{children:[`Optionally: fit in a `,t.jsx(n.strong,{children:`64-bit integer`}),` (fast to index and compare, fits a `,t.jsx(n.code,{children:`BIGINT`}),`).`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Throughput`}),`: 10K to 1M+ IDs per second across the fleet, low single-digit microseconds per ID.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: ID generation must never be the reason writes fail.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No single point of failure`}),` and minimal coordination.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Not trivially guessable`}),` when IDs are exposed publicly (to prevent enumeration).`]}),`
`,t.jsx(n.li,{children:`Lifetime of decades before the scheme runs out.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Human-friendly short codes (see `,t.jsx(n.a,{href:`#/hld-case-studies/url-shortener`,children:`URL shortener`}),`), though we will note how to derive them.`]}),`
`,t.jsx(n.li,{children:`Strict global ordering of all events (that is a consensus or sequencer problem, not an ID problem).`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-estimates`,children:`Step 2: Estimates`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Reasoning`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak IDs per second`}),t.jsx(n.td,{children:`50 services, busiest at 200K writes per second`}),t.jsx(n.td,{children:`plan for 1M per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snowflake sequence space`}),t.jsx(n.td,{children:`12 bits`}),t.jsx(n.td,{children:`4,096 IDs per millisecond per worker, about 4M per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Workers`}),t.jsx(n.td,{children:`10 bits`}),t.jsx(n.td,{children:`1,024 generators`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Timestamp range`}),t.jsx(n.td,{children:`41 bits of milliseconds`}),t.jsx(n.td,{children:`about 69.7 years from the chosen epoch`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UUIDv4 collision`}),t.jsx(n.td,{children:`122 random bits`}),t.jsx(n.td,{children:`about 2.7 x 10^18 IDs for a 50% chance of one collision`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Index size`}),t.jsx(n.td,{children:`1B rows, 8 B vs 16 B key`}),t.jsx(n.td,{children:`8 GB vs 16 GB per index, before page overhead`})]})]})]}),`
`,t.jsx(i,{items:[{value:`64 bits`,label:`Snowflake: 1 sign + 41 time + 10 worker + 12 sequence`},{value:`~69 years`,label:`span of 41 bits of milliseconds`},{value:`4,096`,label:`IDs per millisecond per Snowflake worker`},{value:`128 bits`,label:`UUID and ULID size`},{value:`48 bits`,label:`millisecond timestamp prefix in UUIDv7 and ULID`}]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsxs(n.p,{children:[`Most designs are a `,t.jsx(n.strong,{children:`library`}),` that runs in-process; a service is only needed for central allocation.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-typescript`,children:`// In-process generator (Snowflake, UUIDv7, ULID): no network call.
interface IdGenerator {
  next(): bigint;                 // or string for 128-bit IDs
  nextBatch(n: number): bigint[];
}

// Central allocator (ticket server or range lease), called rarely.
// POST /v1/ranges   { "namespace": "orders", "size": 100000 }
// 200 { "start": 4200000, "end": 4300000, "leaseExpiresAt": "2027-01-01T00:10:00Z" }
`})}),`
`,t.jsx(n.p,{children:`A decode helper is valuable for debugging: given a Snowflake ID, print its timestamp, worker and sequence.`}),`
`,t.jsx(n.h2,{id:`step-4-data-model-of-the-id-options`,children:`Step 4: Data model of the ID options`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Scheme`}),t.jsx(n.th,{children:`Size`}),t.jsx(n.th,{children:`Sortable`}),t.jsx(n.th,{children:`Coordination`}),t.jsx(n.th,{children:`Guessable`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DB auto-increment`}),t.jsx(n.td,{children:`64-bit`}),t.jsx(n.td,{children:`Yes, strictly`}),t.jsx(n.td,{children:`Single DB`}),t.jsx(n.td,{children:`Yes, sequential`}),t.jsx(n.td,{children:`Breaks with sharding`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UUIDv4`}),t.jsx(n.td,{children:`128-bit`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Random inserts hurt B-trees`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`UUIDv7`}),t.jsx(n.td,{children:`128-bit`}),t.jsx(n.td,{children:`Yes, by ms`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Partly (time visible)`}),t.jsx(n.td,{children:`Standard RFC 9562`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ULID`}),t.jsx(n.td,{children:`128-bit`}),t.jsx(n.td,{children:`Yes, by ms`}),t.jsx(n.td,{children:`None`}),t.jsx(n.td,{children:`Partly`}),t.jsx(n.td,{children:`26-char Crockford base32 text`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snowflake`}),t.jsx(n.td,{children:`64-bit`}),t.jsx(n.td,{children:`Yes, by ms`}),t.jsx(n.td,{children:`Worker id assignment`}),t.jsx(n.td,{children:`Somewhat`}),t.jsx(n.td,{children:`Needs sane clocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ticket server`}),t.jsx(n.td,{children:`64-bit`}),t.jsx(n.td,{children:`Yes, roughly`}),t.jsx(n.td,{children:`Central DB per request`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Simple, a dependency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Range lease`}),t.jsx(n.td,{children:`64-bit`}),t.jsx(n.td,{children:`Roughly, per server`}),t.jsx(n.td,{children:`Central store per range`}),t.jsx(n.td,{children:`Yes`}),t.jsx(n.td,{children:`Very fast, gaps on crash`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-5-random-and-time-ordered-uuids`,children:`Step 5: Random and time-ordered UUIDs`}),`
`,t.jsx(n.h3,{id:`uuidv4`,children:`UUIDv4`}),`
`,t.jsxs(n.p,{children:[`122 random bits plus version and variant bits. Generate anywhere with a good random source; collisions are not a practical concern. The problem is `,t.jsx(n.strong,{children:`index locality`}),`: consecutive inserts land at random positions in a B-tree primary key, so nearly every insert touches a different leaf page. Once the index exceeds memory, inserts cause random disk reads, page splits leave pages half full, and write amplification climbs. In clustered-index engines (MySQL InnoDB, SQL Server) the whole row is placed by primary key, which makes it worse.`]}),`
`,t.jsx(n.h3,{id:`uuidv7`,children:`UUIDv7`}),`
`,t.jsx(n.p,{children:`Standardised in RFC 9562 (2024): the first 48 bits are a Unix timestamp in milliseconds, then version bits, then about 74 bits of randomness (some implementations use part of it as a counter to guarantee ordering within a millisecond). New IDs are always near the right edge of the index, like auto-increment, so inserts hit a few hot pages that stay in memory.`}),`
`,t.jsx(n.h3,{id:`ulid`,children:`ULID`}),`
`,t.jsx(n.p,{children:`Same idea, slightly older and not an IETF standard: 48-bit millisecond timestamp plus 80 random bits, encoded as 26 characters of Crockford base32, which sort lexicographically in time order. Useful when IDs are stored as text.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`import os, time

def uuid7() -> str:
    ms = time.time_ns() // 1_000_000
    rand = int.from_bytes(os.urandom(10), "big")          # 80 random bits
    value = (ms & ((1 << 48) - 1)) << 80 | rand
    value &= ~(0xF << 76); value |= 0x7 << 76             # version 7
    value &= ~(0x3 << 62); value |= 0x2 << 62             # RFC variant 10
    h = f"{value:032x}"
    return f"{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}"
`})}),`
`,t.jsx(n.p,{children:`Many languages and databases now ship UUIDv7 generators, so prefer a maintained library over hand-rolled code in production.`}),`
`,t.jsx(n.h2,{id:`step-6-snowflake`,children:`Step 6: Snowflake`}),`
`,t.jsx(n.p,{children:`Twitter introduced Snowflake in 2010 to replace MySQL auto-increment as it sharded. A 64-bit signed integer is split:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  S["1 bit · sign, always 0"] --> T["41 bits · ms since custom epoch"]
  T --> W["10 bits · worker id, often 5 DC + 5 machine"]
  W --> Q["12 bits · sequence within the ms"]
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Timestamp first`}),`, so numeric order is time order and IDs are k-sortable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Custom epoch`}),` (for example 2020-01-01) rather than 1970, to spend the 69 years on the future.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Worker id`}),` makes concurrent generators disjoint.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sequence`}),` counts IDs inside one millisecond; on overflow, wait for the next millisecond.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Snowflake {
    private static final long EPOCH = 1577836800000L;      // 2020-01-01T00:00:00Z
    private static final int WORKER_BITS = 10, SEQ_BITS = 12;
    private static final long MAX_SEQ = (1L << SEQ_BITS) - 1;
    private static final long MAX_BACKWARD_MS = 5;

    private final long workerId;
    private long lastMs = -1L;
    private long seq = 0L;

    public Snowflake(long workerId) {
        if (workerId < 0 || workerId >= (1L << WORKER_BITS)) throw new IllegalArgumentException("worker id");
        this.workerId = workerId;
    }

    public synchronized long nextId() {
        long now = System.currentTimeMillis();
        if (now < lastMs) {
            long drift = lastMs - now;
            if (drift > MAX_BACKWARD_MS) throw new IllegalStateException("clock moved back " + drift + " ms");
            now = waitUntil(lastMs);                       // small step back: wait it out
        }
        if (now == lastMs) {
            seq = (seq + 1) & MAX_SEQ;
            if (seq == 0) now = waitUntil(lastMs + 1);     // 4096 used this ms
        } else {
            seq = 0;
        }
        lastMs = now;
        return ((now - EPOCH) << (WORKER_BITS + SEQ_BITS)) | (workerId << SEQ_BITS) | seq;
    }

    private static long waitUntil(long target) {
        long t;
        while ((t = System.currentTimeMillis()) < target) Thread.onSpinWait();
        return t;
    }

    public static String decode(long id) {
        long ms = (id >>> (WORKER_BITS + SEQ_BITS)) + EPOCH;
        long worker = (id >>> SEQ_BITS) & ((1L << WORKER_BITS) - 1);
        return java.time.Instant.ofEpochMilli(ms) + " worker=" + worker + " seq=" + (id & MAX_SEQ);
    }
}
`})}),`
`,t.jsx(n.p,{children:`Variants adjust the split to the need: Discord uses Snowflake-format IDs with its own epoch; Instagram described generating IDs inside PostgreSQL with a stored function using 41 bits of time, 13 bits of logical shard id and 10 bits of sequence, so the shard is encoded in the ID itself; Sonyflake uses 10 ms units and a larger machine id field for a longer lifetime.`}),`
`,t.jsx(n.h2,{id:`step-7-assigning-worker-ids`,children:`Step 7: Assigning worker ids`}),`
`,t.jsxs(n.p,{children:[`Snowflake's uniqueness rests entirely on `,t.jsx(n.strong,{children:`no two live generators sharing a worker id`}),`. Options:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Static config`}),` per host: simple for small fleets, error-prone with autoscaling.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coordination service`}),`: on startup, claim an ephemeral sequential node or a lease in ZooKeeper or etcd; the lease is released when the process dies. Renew periodically; if the lease cannot be renewed, stop generating.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Database lease table`}),`: `,t.jsx(n.code,{children:`UPDATE workers SET owner=?, expires=? WHERE id=? AND expires less than now()`}),` with a heartbeat.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Derive from the environment`}),`: Kubernetes StatefulSet ordinal or part of the IP address. Cheap, but IP reuse can create duplicates if two pods briefly share an address range.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  autonumber
  participant P as New pod
  participant E as etcd
  participant G as Generator
  P->>E: grant lease ttl 30s
  E-->>P: lease 7a1
  loop try ids 0 to 1023
    P->>E: txn create workers/17 if absent, lease 7a1
    E-->>P: success
  end
  P->>G: start with worker 17
  loop every 10s
    P->>E: keepalive lease 7a1
  end
  Note over P,E: if keepalive fails past ttl, stop issuing ids
`})}),`
`,t.jsx(n.h2,{id:`step-8-clock-skew-and-clocks-moving-backwards`,children:`Step 8: Clock skew and clocks moving backwards`}),`
`,t.jsx(n.p,{children:`Snowflake trusts the local clock. NTP corrections, VM migration and leap-second handling can move it backwards. If the clock goes back and the same worker reissues a timestamp it already used, IDs can collide. Defences:`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Remember the last timestamp`}),` and never issue below it (as in the code above).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Small backward jumps`}),`: wait until the clock catches up (a few milliseconds of stall).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Large jumps`}),`: refuse to generate and alert, or switch to a "logical clock" mode that keeps incrementing from the last timestamp until real time overtakes it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Persist a high-water mark`}),` periodically, so a restarted process with a wrong clock does not reuse old timestamps.`]}),`
`,t.jsxs(n.li,{children:[`Run NTP or chrony in `,t.jsx(n.strong,{children:`slew`}),` mode so the clock is sped up or slowed rather than stepped.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Clock skew `,t.jsx(n.strong,{children:`between`}),` machines does not threaten uniqueness (worker ids differ), but it means IDs from different machines are only approximately ordered. Never use Snowflake order as proof of causality; use `,t.jsx(n.a,{href:`#/foundations/clocks-and-ordering`,children:`logical clocks`}),` or a sequencer for that.`]}),`
`,t.jsx(n.h2,{id:`step-9-central-allocation-ticket-servers-and-ranges`,children:`Step 9: Central allocation: ticket servers and ranges`}),`
`,t.jsx(n.h3,{id:`ticket-server`,children:`Ticket server`}),`
`,t.jsxs(n.p,{children:[`Flickr described a "ticket server" design: a dedicated MySQL table using `,t.jsx(n.code,{children:`REPLACE INTO`}),` to bump an auto-increment and `,t.jsx(n.code,{children:`LAST_INSERT_ID()`}),` to read it. Two servers avoid a single point of failure by using different offsets: one hands out odd numbers, the other even (`,t.jsx(n.code,{children:`auto_increment_increment = 2`}),` with offsets 1 and 2). The IDs are compact and dense; the cost is a network round trip per ID and an operational dependency.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- On ticket server A: auto_increment_increment = 2, auto_increment_offset = 1
CREATE TABLE tickets64 (
  id   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  stub CHAR(1) NOT NULL UNIQUE
);
REPLACE INTO tickets64 (stub) VALUES ('a');
SELECT LAST_INSERT_ID();
`})}),`
`,t.jsx(n.h3,{id:`range-segment-allocation`,children:`Range (segment) allocation`}),`
`,t.jsxs(n.p,{children:[`Each app server leases a `,t.jsx(n.strong,{children:`block`}),` of IDs, for example 100,000, by atomically advancing a counter in a database or etcd, then hands them out from memory. The allocator is hit once per block, so it is not a bottleneck. Refinements: `,t.jsx(n.strong,{children:`double buffering`}),` (fetch the next block when 10 to 20% of the current one remains, so a slow allocator never stalls requests), and adaptive block size based on consumption rate. Meituan's open-source Leaf project documents both a segment mode like this and a Snowflake mode.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`-- Lease the next block atomically. Optimistic version prevents two servers taking the same block.
UPDATE id_ranges
SET    next_start = next_start + 100000, version = version + 1
WHERE  namespace = 'orders' AND version = 41;
-- If one row updated: this server owns [old next_start, old next_start + 100000)
`})}),`
`,t.jsxs(n.p,{children:[`Crashes leave `,t.jsx(n.strong,{children:`gaps`}),` (the unused part of a block), which is fine unless you need gapless numbers like invoice numbers, which are a different, transactional problem.`]}),`
`,t.jsx(n.h2,{id:`step-10-architecture`,children:`Step 10: Architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart TB
  subgraph App["Each service instance"]
    LIB["ID library · Snowflake or UUIDv7"]
    BUF["Range buffer · current + next block"]
  end
  subgraph Coord["Coordination"]
    ETCD[("etcd · worker id leases")]
    RDB[("Range table · next_start per namespace")]
  end
  subgraph Obs["Observability"]
    MET["Metrics · clock drift, seq overflow, lease renewals"]
  end
  LIB -- "claim worker id at startup" --> ETCD
  BUF -- "lease block when low" --> RDB
  LIB --> MET
  NTP["NTP or chrony · slew mode"] -.-> LIB
`})}),`
`,t.jsxs(n.p,{children:[`The point to make in the interview: `,t.jsx(n.strong,{children:`the hot path has no network call`}),`. Coordination happens at startup (worker id) or once per block (ranges).`]}),`
`,t.jsx(c,{title:`Life of a Snowflake generator, including a clock step back`,height:380,nodes:[{id:`pod`,label:`Order service pod`,sub:`just started`,x:12,y:50,kind:`service`},{id:`etcd`,label:`etcd`,sub:`worker id leases`,x:45,y:15,kind:`db`},{id:`gen`,label:`Snowflake lib`,sub:`in-process`,x:45,y:60,kind:`worker`},{id:`ntp`,label:`NTP`,sub:`time source`,x:80,y:15,kind:`external`},{id:`db`,label:`Orders DB`,sub:`BIGINT primary key`,x:80,y:75,kind:`db`}],steps:[{from:`pod`,to:`etcd`,label:`claim free worker id`,detail:`The pod creates a lease with a 30 second TTL and atomically claims the first free id, say 17, bound to that lease.`},{from:`etcd`,to:`pod`,label:`worker 17 granted`,tone:`ok`,detail:`No other live process can hold 17 while the lease is alive. A keepalive renews it every 10 seconds.`},{from:`pod`,to:`gen`,label:`init(worker=17, epoch=2020)`,detail:`The generator loads its last persisted timestamp high-water mark so that even a restart with a wrong clock cannot reissue old timestamps.`},{from:`gen`,to:`gen`,label:`next(): ts, 17, seq 0..4095`,tone:`ok`,detail:`Each call reads the clock, bumps the sequence within the millisecond and shifts the three fields together. About a microsecond, no network.`},{from:`gen`,to:`db`,label:`INSERT order id=…`,tone:`ok`,detail:`New ids are larger than recent ones, so the B-tree insert lands on the rightmost leaf page, which is already in memory.`},{from:`ntp`,to:`gen`,label:`clock stepped back 3 ms`,tone:`warn`,detail:`An NTP correction moves wall time backwards. The generator notices now is less than lastMs.`},{from:`gen`,to:`gen`,label:`wait 3 ms, then continue`,tone:`ok`,detail:`Because the step is under the 5 ms limit, it spins until the clock passes lastMs. A larger step would raise an alert and refuse rather than risk duplicates.`},{from:`pod`,to:`etcd`,label:`keepalive fails`,tone:`warn`,detail:`If the pod is partitioned from etcd longer than the TTL, it must stop issuing ids, because another pod may now be given worker 17.`}]}),`
`,t.jsx(n.h2,{id:`step-11-why-sortable-ids-matter-for-databases`,children:`Step 11: Why sortable IDs matter for databases`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`B-tree locality`}),`: time-ordered keys append to the right edge, keeping the working set small and pages full. Random keys spread writes across the whole index.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Range queries by time for free`}),`: "orders since yesterday" becomes a primary-key range scan when the ID encodes time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pagination`}),`: cursor pagination with `,t.jsx(n.code,{children:`WHERE id greater than :last`}),` is stable and cheap.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`But: hot partitions`}),`. In range-partitioned stores (Bigtable, HBase, Spanner, DynamoDB sort keys) monotonically increasing keys send all writes to the last range. There, prefer a hash or random leading component, or bit-reverse the ID. Spanner's documentation explicitly warns against monotonically increasing primary keys for this reason.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The same property is good or bad depending on the storage engine. Say which one you are using.`}),`
`,t.jsx(n.h2,{id:`step-12-exposing-ids-publicly`,children:`Step 12: Exposing IDs publicly`}),`
`,t.jsx(n.p,{children:`Sequential and time-based IDs leak information: how many orders you take per day, when an account was created. Options: expose a separate random public ID (UUIDv4) while using a Snowflake internally; encrypt the internal ID with a small block cipher or format-preserving scheme for display; or use UUIDv7 and accept the timestamp leak. Never rely on ID unguessability for authorization; always check access. Base62-encode 64-bit IDs (about 11 characters) when you need URL-friendly strings.`}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Two processes share a worker id`}),t.jsx(n.td,{children:`Duplicate IDs`}),t.jsx(n.td,{children:`Lease-based assignment, stop on lease loss`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Clock moves backwards`}),t.jsx(n.td,{children:`Duplicate IDs on one worker`}),t.jsx(n.td,{children:`Last-timestamp guard, wait or refuse, slewing NTP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sequence overflow in a ms`}),t.jsx(n.td,{children:`Brief stall`}),t.jsx(n.td,{children:`Wait for next ms, more sequence bits, more workers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Epoch exhausted`}),t.jsx(n.td,{children:`Overflow after about 69 years`}),t.jsx(n.td,{children:`Choose a recent custom epoch, document it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ticket server down`}),t.jsx(n.td,{children:`Writes fail`}),t.jsx(n.td,{children:`Two servers with odd and even offsets, or ranges`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Range allocator down`}),t.jsx(n.td,{children:`Stall once buffer runs out`}),t.jsx(n.td,{children:`Double buffering, large blocks`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Random keys on large table`}),t.jsx(n.td,{children:`Insert throughput drops`}),t.jsx(n.td,{children:`Switch to UUIDv7 or Snowflake`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Need`}),t.jsx(n.th,{children:`Best fit`}),t.jsx(n.th,{children:`Why not the others`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zero coordination, opaque`}),t.jsx(n.td,{children:`UUIDv4`}),t.jsx(n.td,{children:`Snowflake needs worker ids`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zero coordination, sortable`}),t.jsx(n.td,{children:`UUIDv7 or ULID`}),t.jsx(n.td,{children:`v4 is unsortable`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`64-bit, sortable, fast`}),t.jsx(n.td,{children:`Snowflake`}),t.jsx(n.td,{children:`UUIDs are 128-bit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dense, compact, simple`}),t.jsx(n.td,{children:`Range allocation`}),t.jsx(n.td,{children:`Snowflake has bigger, sparse numbers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Range-partitioned DB`}),t.jsx(n.td,{children:`Hash-prefixed or random keys`}),t.jsx(n.td,{children:`Monotonic keys create a hot partition`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-snowflake-style-ids`,children:`Advantages and disadvantages of Snowflake-style IDs`}),`
`,t.jsx(o,{pros:[`Fits in a 64-bit integer, cheap to store and index`,`Time-ordered, so B-tree inserts are append-like and time ranges are key ranges`,`Generated in-process in about a microsecond with no network call`,`Decodable: timestamp and worker are visible for debugging`],cons:[`Depends on correct worker id assignment`,`Vulnerable to clocks moving backwards`,`Leaks creation time and rough volume`,`Only roughly ordered across machines, not a causality guarantee`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Twitter`}),` announced Snowflake in 2010; the 64-bit timestamp, worker and sequence layout became the template for many systems.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Discord`}),` message and user ids are Snowflakes with a Discord-specific epoch, and its API docs show how to extract the timestamp.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Instagram`}),` described generating 64-bit ids inside sharded PostgreSQL with a PL/pgSQL function encoding time, logical shard and a per-shard sequence.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Flickr`}),` described a pair of MySQL ticket servers using odd and even auto-increment offsets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`MongoDB ObjectId`}),` is a 12-byte id with a 4-byte timestamp prefix, another time-ordered design.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RFC 9562`}),` (2024) standardised UUID versions 6, 7 and 8, making UUIDv7 the default recommendation for new time-ordered UUIDs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native UUIDv7 support`}),` is arriving in languages and databases; for example PostgreSQL 18 added a built-in `,t.jsx(n.code,{children:`uuidv7()`}),` function.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hybrid logical clocks`}),` (used by CockroachDB and others) combine wall time with a logical counter, giving ordering that survives small skews, a related idea for transaction timestamps.`]}),`
`,t.jsxs(n.li,{children:[`Teams increasingly separate `,t.jsx(n.strong,{children:`internal sortable ids`}),` from `,t.jsx(n.strong,{children:`public opaque ids`}),` to avoid leaking business volume.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`deli ticket machine`}),` that cannot be shared across a city of shops. Snowflake gives every shop its own number prefix (worker id), and each ticket is stamped with the time and a counter for that minute, so tickets never clash and sort roughly by time. Range allocation is like head office mailing each shop a roll of 100,000 pre-numbered tickets. UUIDv4 is everyone picking a random 37-digit number and trusting the odds.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Walk me through the Snowflake bit layout and its limits.`,children:t.jsx(n.p,{children:`64 bits: 1 unused sign bit so the value stays positive in signed types, 41 bits of milliseconds since a custom epoch (about 69.7 years), 10 bits of worker id (1,024 generators, sometimes split into data centre and machine), and 12 bits of sequence (4,096 IDs per millisecond per worker, about 4M per second). Limits: when the sequence overflows, the worker waits for the next millisecond; the 41 bits run out 69 years after the epoch; worker ids must be unique among live processes; and a clock that moves backwards can produce duplicates unless guarded. You can rebalance the bits for your needs, for example fewer worker bits and more sequence bits.`})}),`
`,t.jsx(s,{q:`How do you handle the clock moving backwards?`,children:t.jsx(n.p,{children:`Keep the last timestamp used. If the current time is lower, the clock went back. For small steps, wait until real time passes the last timestamp. For large steps, refuse to generate and alert, or continue on a logical clock that increments from the last timestamp until wall time catches up. Persist a high-water mark so a restart cannot reuse old timestamps. Prevent it upstream by configuring NTP or chrony to slew rather than step, and monitor clock offset.`})}),`
`,t.jsx(s,{q:`Why is UUIDv4 bad as a primary key in MySQL or PostgreSQL, and what fixes it?`,children:t.jsx(n.p,{children:`Random keys insert at random places in the B-tree. Once the index is larger than memory, each insert needs a different page read, pages split and stay half full, and write amplification and cache misses rise sharply. In InnoDB the table itself is clustered on the primary key, so rows scatter too. Time-ordered IDs such as UUIDv7, ULID or Snowflake append near the right edge, keeping inserts on a few hot pages. A 64-bit ID also halves index size compared with 128 bits.`})}),`
`,t.jsx(s,{q:`UUIDv7 or Snowflake: which would you pick?`,children:t.jsxs(n.p,{children:[`UUIDv7 needs no coordination at all, is a standard with library support, and has enough randomness that collisions are negligible; it costs 128 bits. Snowflake fits in a `,t.jsx(n.code,{children:`BIGINT`}),`, which is smaller and faster, and encodes the worker for debugging, but it needs worker id assignment and careful clock handling. Choose UUIDv7 when simplicity and zero coordination matter and storage is not tight; choose Snowflake when 64-bit keys matter at very high scale and you already run a coordination service.`]})}),`
`,t.jsx(s,{q:`How do you assign worker ids in an autoscaling Kubernetes fleet?`,children:t.jsx(n.p,{children:`Use leases. At startup each pod claims a free id from etcd, ZooKeeper or a database table, bound to a lease or ephemeral node with a TTL, and renews it with heartbeats. When the pod dies, the lease expires and the id becomes free. Crucially, if a pod cannot renew its lease, it must stop issuing IDs before the TTL passes, because the id may be reassigned. StatefulSet ordinals are a simpler alternative when the fleet size is fixed.`})}),`
`,t.jsx(s,{q:`What is range allocation and when is it better than Snowflake?`,children:t.jsx(n.p,{children:`A central store holds a counter per namespace. Each server atomically advances it by a block size and then hands out IDs from that block in memory, fetching the next block in the background before the current one runs out. It produces compact, dense, increasing numbers, needs no clock and no worker ids, and hits the store once per block. It is better when you want small numbers (for short codes) or have no reliable clocks; the costs are a dependency on the store, gaps after crashes, and ordering only within each server's block.`})}),`
`,t.jsx(s,{q:`Are time-sortable IDs always good for databases?`,children:t.jsx(n.p,{children:`No. In B-tree databases on a single node they are great. In range-partitioned distributed stores such as Bigtable, HBase or Spanner, monotonically increasing keys direct every insert to the last range, a hot spot that one server must absorb. There you want a hashed or random leading component, a shard prefix, or bit-reversed IDs. The right answer depends on whether the store partitions by hash or by range.`})}),`
`,t.jsx(s,{q:`Can you use these IDs to order events across services?`,children:t.jsx(n.p,{children:`Only approximately. Snowflake and UUIDv7 order by the generating machine's wall clock, and clocks across machines differ by milliseconds or more, so an ID from machine A can be smaller than an ID from machine B created slightly earlier. Within one worker they are strictly increasing. For causal ordering use logical or hybrid logical clocks, or route events through a single sequencer such as a Kafka partition.`})}),`
`,t.jsx(s,{q:`How do you avoid leaking business information through IDs?`,children:t.jsx(n.p,{children:`Time-based and sequential IDs reveal creation time and volume. Keep a sortable internal ID for storage and expose a random public ID or an encrypted form of the internal one. Do not use IDs as a security boundary: always authorize access to the referenced object, since unguessable IDs only slow enumeration.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsx(n.p,{children:`Pick the ID scheme by four questions: how big may it be (64 or 128 bits), must it be time-sortable, how much coordination can you afford, and may it be guessable. UUIDv7 is the zero-coordination sortable default; Snowflake wins for 64-bit keys with lease-assigned worker ids and a clock guard; range allocation gives dense, compact numbers. Keep the hot path free of network calls, and remember that sortable keys help B-trees but can hot-spot range-partitioned stores.`})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};