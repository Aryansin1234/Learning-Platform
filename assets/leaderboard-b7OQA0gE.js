import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Real-time Leaderboard`,summary:`A full system design walkthrough for a real-time game leaderboard: Redis sorted sets, rank and around-me queries, sharding a global board, friend leaderboards, daily and weekly boards, tie-breaking, persistence and recovery.`,level:`Intermediate`,tags:[`HLD`,`leaderboard`,`Redis`,`sorted sets`,`skip list`,`ranking`,`sharding`,`tie-breaking`,`Kafka`,`gaming`],order:22};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A leaderboard answers three questions fast: `,t.jsx(n.strong,{children:`what is my rank`}),`, `,t.jsx(n.strong,{children:`who is in the top N`}),`, and `,t.jsx(n.strong,{children:`who is around me`}),`. The classic answer is a `,t.jsx(n.strong,{children:`Redis sorted set`}),` (`,t.jsx(n.code,{children:`ZADD`}),`, `,t.jsx(n.code,{children:`ZINCRBY`}),`, `,t.jsx(n.code,{children:`ZREVRANK`}),`, `,t.jsx(n.code,{children:`ZREVRANGE`}),`), which keeps members ordered by score in a skip list so every operation is O(log N). The hard parts are what happens past one machine: `,t.jsx(n.strong,{children:`sharding a global board`}),` while still answering exact rank, `,t.jsx(n.strong,{children:`friend boards`}),` computed on read, `,t.jsx(n.strong,{children:`time-windowed boards`}),` as separate keys with TTLs, `,t.jsx(n.strong,{children:`deterministic tie-breaking`}),` encoded into the score, and `,t.jsx(n.strong,{children:`durability`}),` by treating Redis as a rebuildable index over a durable score log in a database or Kafka.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`real-time leaderboard`}),` ranks users (players, sellers, learners) by a score that changes continuously and shows the ranking with low latency right after each score update. Here we design the leaderboard for a popular mobile game: every finished match updates a player's score, and players can see the global top 100, their own rank, the players just above and below them, a friends-only board, and daily, weekly and all-time boards.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Submit score`}),`: after a match, add points to a player (incremental) or record a new best (max score), depending on game mode.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top N`}),`: return the top 10 or top 100 players with scores, for the global board and per region.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`My rank`}),`: return a player's exact rank and score, for example "you are 1,204,551st".`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Around me`}),`: return the 5 players above and below a given player.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Friends board`}),`: rank a player among their friends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Time windows`}),`: daily, weekly and all-time (or per-season) boards; windows reset on schedule.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`History`}),`: final standings of past seasons are kept for rewards and audit.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Freshness`}),`: a score update shows up on the board within about a second.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: p99 under 50 ms for top N and my-rank reads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale`}),`: 100M players, 10M daily active, peaks during events and season ends.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Correctness`}),`: no lost score updates, deterministic ordering for ties, no double counting on retries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: reads should keep working, possibly slightly stale, during partial failures.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Matchmaking and the game logic that computes a match result.`}),`
`,t.jsx(n.li,{children:`Anti-cheat in depth (we assume a server-authoritative score and a fraud check hook).`}),`
`,t.jsx(n.li,{children:`Reward distribution beyond producing final standings.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10M DAU, 10 matches per DAU per day, each match is one score update, reads are 5x writes (players open the board after every match and in the lobby), sorted set entry about 100 bytes in Redis including overhead.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Score updates`}),t.jsx(n.td,{children:`10M x 10 / 86,400 s`}),t.jsx(n.td,{children:`about 1,200 per second, peak 10x: about 12K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Board reads`}),t.jsx(n.td,{children:`5 x updates`}),t.jsx(n.td,{children:`about 6K per second, peak about 60K`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`All-time board memory`}),t.jsx(n.td,{children:`100M x 100 B`}),t.jsx(n.td,{children:`about 10 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Daily and weekly boards`}),t.jsx(n.td,{children:`only active players, 10M and about 30M`}),t.jsx(n.td,{children:`about 1 GB and 3 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Per-region boards`}),t.jsx(n.td,{children:`same members split across regions`}),t.jsx(n.td,{children:`adds about the same again`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis single-node capacity`}),t.jsx(n.td,{children:`roughly 100K or more simple ops per second`}),t.jsx(n.td,{children:`one primary can hold the load; sharding is for memory and headroom`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~12K/s`,label:`peak score updates`},{value:`~60K/s`,label:`peak board reads`},{value:`~10 GB`,label:`all-time board for 100M players`},{value:`O(log N)`,label:`sorted set update and rank`},{value:`under 1 s`,label:`update to visible on board`}]}),`
`,t.jsxs(n.p,{children:[`The numbers are small for Redis. The interview is less about raw throughput and more about `,t.jsx(n.strong,{children:`exact rank across shards`}),`, `,t.jsx(n.strong,{children:`windows`}),`, `,t.jsx(n.strong,{children:`ties`}),` and `,t.jsx(n.strong,{children:`what happens when Redis loses data`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-http`,children:`# Game server -> leaderboard (players never submit scores directly)
POST /v1/scores
Idempotency-Key: match_88123-player_42
{ "playerId": "p_42", "matchId": "m_88123", "delta": 35, "mode": "ranked", "ts": 1798675200 }

GET /v1/boards/{boardId}/top?limit=100
GET /v1/boards/{boardId}/players/{playerId}            # rank and score
GET /v1/boards/{boardId}/players/{playerId}/around?n=5  # neighbours
GET /v1/boards/{boardId}/friends/{playerId}             # friends board

# boardId examples: global:alltime, global:daily:2026-12-31, eu:weekly:2026-W53, season:12
200 OK
{ "playerId": "p_42", "rank": 1204551, "score": 18420, "board": "global:alltime" }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Scores come from `,t.jsx(n.strong,{children:`game servers`}),`, not clients, so a player cannot post a fake score.`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.code,{children:`Idempotency-Key`}),` is the match and player, so a retried submission is not counted twice.`]}),`
`,t.jsxs(n.li,{children:[`Ranks are `,t.jsx(n.strong,{children:`1-based`}),` for display; Redis ranks are 0-based.`]}),`
`,t.jsxs(n.li,{children:[`A board ID encodes `,t.jsx(n.strong,{children:`scope and window`}),`, which maps directly to a storage key.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Store`}),t.jsx(n.th,{children:`Key`}),t.jsx(n.th,{children:`Value`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis sorted set`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`lb:global:alltime`})}),t.jsxs(n.td,{children:[`member `,t.jsx(n.code,{children:`p_42`}),`, score `,t.jsx(n.code,{children:`18420`})]}),t.jsx(n.td,{children:`Ordered index for rank and range queries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis sorted set`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`lb:global:daily:2026-12-31`})}),t.jsx(n.td,{children:`member, score`}),t.jsx(n.td,{children:`TTL of a few days after the window closes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis hash`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`player:p_42`})}),t.jsx(n.td,{children:`name, avatar, country`}),t.jsx(n.td,{children:`Profile data to decorate the top N`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SQL or wide-column`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`score_events`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(player_id, match_id)`}),` PK, delta, ts`]}),t.jsx(n.td,{children:`Durable source of truth, idempotent on key`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SQL or wide-column`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`player_scores`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`(board_id, player_id)`}),` PK, score, updated_at`]}),t.jsx(n.td,{children:`Durable current totals, used for rebuilds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object storage`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`seasons/12/final.parquet`})}),t.jsx(n.td,{children:`final standings`}),t.jsx(n.td,{children:`Snapshot when a season closes`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`erDiagram
  PLAYER ||--o{ SCORE_EVENT : "earns"
  PLAYER ||--o{ PLAYER_SCORE : "has"
  BOARD ||--o{ PLAYER_SCORE : "ranks"
  PLAYER ||--o{ FRIENDSHIP : "follows"
  PLAYER {
    string player_id
    string name
    string region
  }
  SCORE_EVENT {
    string player_id
    string match_id
    int delta
    bigint ts
  }
  PLAYER_SCORE {
    string board_id
    string player_id
    bigint score
    bigint updated_at
  }
  BOARD {
    string board_id
    string scope
    string window
    bigint resets_at
  }
  FRIENDSHIP {
    string player_id
    string friend_id
  }
`})}),`
`,t.jsx(n.h2,{id:`step-5-why-a-sorted-set-and-why-not-sql`,children:`Step 5: Why a sorted set, and why not SQL`}),`
`,t.jsx(n.p,{children:`The naive SQL query for rank is:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT COUNT(*) + 1 AS rank
FROM player_scores
WHERE board_id = 'global:alltime' AND score > (SELECT score FROM player_scores WHERE board_id = 'global:alltime' AND player_id = 'p_42');
`})}),`
`,t.jsxs(n.p,{children:[`With an index on `,t.jsx(n.code,{children:`(board_id, score)`}),` this is still a range count over potentially millions of rows for players in the middle of the board, run thousands of times a second while the index is being updated thousands of times a second. It works for small boards and for `,t.jsx(n.strong,{children:`top N`}),` (an index scan of 100 rows), but `,t.jsx(n.strong,{children:`rank in the middle`}),` is the expensive query.`]}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`Redis sorted set`}),` stores members in a `,t.jsx(n.strong,{children:`skip list`}),` plus a hash table. The skip list keeps span counts on its links, so it can compute a member's rank while walking down, in O(log N). The hash gives O(1) score lookup by member.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-bash`,children:`ZINCRBY lb:global:alltime 35 p_42          # add points, O(log N)
ZADD lb:global:alltime GT 18420 p_42       # keep max score only (Redis 6.2+ GT flag)
ZREVRANK lb:global:alltime p_42            # 0-based rank, highest first
ZSCORE lb:global:alltime p_42
ZREVRANGE lb:global:alltime 0 99 WITHSCORES                 # top 100
ZREVRANGE lb:global:alltime 1204545 1204555 WITHSCORES      # around me
ZCARD lb:global:alltime                    # total players, for percentiles
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Operation`}),t.jsx(n.th,{children:`SQL with index`}),t.jsx(n.th,{children:`Redis sorted set`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Update score`}),t.jsx(n.td,{children:`O(log N) index update, row lock`}),t.jsx(n.td,{children:`O(log N)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Top N`}),t.jsx(n.td,{children:`O(N) small index scan, fast`}),t.jsx(n.td,{children:`O(log N + N)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rank of a middle player`}),t.jsx(n.td,{children:`O(rank) range count, slow`}),t.jsx(n.td,{children:`O(log N)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Around me`}),t.jsx(n.td,{children:`rank query then offset scan`}),t.jsx(n.td,{children:`O(log N + k)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Durability`}),t.jsx(n.td,{children:`strong`}),t.jsx(n.td,{children:`depends on AOF, replication, rebuild`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-high-level-architecture`,children:`Step 6: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`flowchart LR
  subgraph Clients
    APP(["Game client"])
    GS["Game servers"]
  end
  subgraph Write["Write path"]
    API["Score API · idempotency"]
    K[["Kafka · score-events"]]
    UPD["Board updater workers"]
  end
  subgraph Read["Read path"]
    RAPI["Leaderboard read API"]
    TOPC["Top N cache · 1 s TTL"]
  end
  subgraph Storage
    R[("Redis cluster · sorted sets")]
    DB[("Score DB · source of truth")]
    PROF[("Profile store")]
    SOC["Social graph service"]
    S3[("Object storage · season snapshots")]
  end
  GS --> API
  API --> DB
  API --> K
  K --> UPD
  UPD --> R
  APP --> RAPI
  RAPI --> TOPC
  TOPC --> R
  RAPI --> R
  RAPI --> PROF
  RAPI --> SOC
  DB -- "rebuild" --> R
  R -- "season close" --> S3
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Score API`}),` validates the game server's request, writes the event to the durable score DB idempotently, and publishes to Kafka.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Board updater workers`}),` consume events and apply them to every relevant board: all-time, daily, weekly, regional, season. One event fans out to about four or five `,t.jsx(n.code,{children:`ZINCRBY`}),` calls, pipelined.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read API`}),` serves top N (from a tiny cache), rank and around-me (directly from Redis), and decorates player IDs with names and avatars.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Score DB`}),` is the source of truth, so Redis can be rebuilt. See `,t.jsx(n.a,{href:`#/communication/kafka-deep-dive`,children:`Kafka deep dive`}),` for the log.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-7-key-flow-submit-a-score-and-read-my-rank`,children:`Step 7: Key flow: submit a score and read my rank`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`sequenceDiagram
  participant G as Game server
  participant A as Score API
  participant D as Score DB
  participant K as Kafka
  participant W as Updater
  participant R as Redis
  participant C as Client
  G->>A: POST /scores m_88123 p_42 +35
  A->>D: INSERT score_event ON CONFLICT DO NOTHING
  D-->>A: inserted
  A->>K: publish ScoreAdded key p_42
  A-->>G: 202 accepted
  K->>W: ScoreAdded
  W->>R: pipeline ZINCRBY on alltime, daily, weekly, region
  C->>R: ZREVRANK and ZSCORE via read API
  R-->>C: rank 1204551, score 18420
`})}),`
`,t.jsxs(n.p,{children:[`Partitioning Kafka by `,t.jsx(n.code,{children:`player_id`}),` keeps one player's updates in order, which matters for max-score modes and for audit.`]}),`
`,t.jsx(n.h2,{id:`step-8-walkthrough-a-match-ends-and-the-board-moves`,children:`Step 8: Walkthrough: a match ends and the board moves`}),`
`,t.jsx(c,{title:`Score update fans out to several boards`,height:380,nodes:[{id:`gs`,label:`Game server`,sub:`match result`,x:9,y:50,kind:`service`},{id:`api`,label:`Score API`,sub:`idempotent`,x:30,y:22,kind:`service`},{id:`db`,label:`Score DB`,sub:`source of truth`,x:30,y:80,kind:`db`},{id:`k`,label:`Kafka`,sub:`score-events`,x:52,y:50,kind:`queue`},{id:`w`,label:`Updater`,sub:`fan-out`,x:72,y:22,kind:`worker`},{id:`r`,label:`Redis`,sub:`sorted sets`,x:90,y:50,kind:`cache`},{id:`c`,label:`Player app`,sub:`board screen`,x:72,y:82,kind:`client`}],steps:[{from:`gs`,to:`api`,label:`POST score p_42 +35`,detail:`The authoritative game server reports the result with key match_88123-player_42. The client never reports its own score.`},{from:`api`,to:`db`,label:`INSERT score_event`,detail:`The unique key on player and match makes a retried request a no-op. The event is durable before anything else happens.`},{from:`api`,to:`k`,label:`publish ScoreAdded`,detail:`Keyed by player_id so updates for one player stay ordered on one partition.`},{from:`k`,to:`w`,label:`consume batch`,detail:`Workers read batches of events and group them by board key to reduce round trips.`},{from:`w`,to:`r`,label:`ZINCRBY x4 pipelined`,tone:`ok`,detail:`One event updates all-time, daily, weekly and regional boards. A Lua script can also record the applied event offset so replays do not double count.`},{from:`c`,to:`r`,label:`ZREVRANK p_42`,detail:`The read API asks for the 0-based rank and adds one. Cost is O(log N), about 27 levels for 100M members.`},{from:`r`,to:`c`,label:`rank 1204551`,tone:`ok`,detail:`The player sees the new rank within about a second of the match ending.`},{from:`c`,to:`r`,label:`ZREVRANGE rank-5 rank+5`,detail:`The around-me view is a second range query using the rank just returned. Names and avatars come from the profile store.`}]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-sharding-a-global-leaderboard`,children:`Step 9: Deep dive: sharding a global leaderboard`}),`
`,t.jsx(n.p,{children:`A 10 GB sorted set fits on one Redis node, and a single primary with replicas handles the load in our estimates. But interviewers usually push: "What if it is 1B players, or 500K updates per second?" A single sorted set cannot be split across Redis Cluster slots, because one key lives on one node. Options:`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Option A: Shard by player (hash).`}),` Each shard holds a sorted set for a subset of players.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Updates scale linearly.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top N`}),`: ask every shard for its top N and merge, an exact scatter-gather of shards x N entries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact rank`}),` of a player: ask every shard `,t.jsx(n.code,{children:`ZCOUNT key (score +inf`}),` and sum the counts. That is one O(log N) call per shard, which is fine for tens of shards.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Option B: Shard by score range.`}),` Shard 1 holds scores 0 to 999, shard 2 holds 1,000 to 4,999, and so on.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Rank = count of players in all higher shards (cached totals) plus rank inside your shard.`}),`
`,t.jsx(n.li,{children:`Top N touches only the highest shard.`}),`
`,t.jsx(n.li,{children:`Problems: score distribution is skewed and drifts, so ranges need rebalancing, and a player whose score crosses a boundary must move between shards atomically.`}),`
`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Option C: Approximate rank for the long tail.`}),` Keep exact sorted sets for the top tier (say top 100K, where people care about exact positions), and for everyone else compute rank from a `,t.jsx(n.strong,{children:`score histogram`}),`: buckets of score ranges with counts, updated on each write. A player at score 1,830 gets "rank about 1.2M, top 14%". Most games show percentiles past a threshold anyway.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`def approx_rank(score, buckets):
    # buckets: list of (low, high, count) sorted by low descending
    higher = 0
    for low, high, count in buckets:
        if score >= high:
            break
        if score >= low:
            # assume uniform spread inside the bucket
            frac = (high - score) / (high - low)
            return higher + int(frac * count) + 1
        higher += count
    return higher + 1
`})}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`Top N`}),t.jsx(n.th,{children:`Exact rank`}),t.jsx(n.th,{children:`Rebalancing`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Single sorted set + replicas`}),t.jsx(n.td,{children:`O(log N + N)`}),t.jsx(n.td,{children:`yes`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`up to roughly hundreds of millions of members`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hash shards`}),t.jsx(n.td,{children:`scatter-gather merge`}),t.jsx(n.td,{children:`sum of ZCOUNT per shard`}),t.jsx(n.td,{children:`easy`}),t.jsx(n.td,{children:`very high write rates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Score-range shards`}),t.jsx(n.td,{children:`one shard`}),t.jsx(n.td,{children:`yes, with cached shard totals`}),t.jsx(n.td,{children:`hard, skew`}),t.jsx(n.td,{children:`stable score distributions`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exact top tier + histogram`}),t.jsx(n.td,{children:`exact`}),t.jsx(n.td,{children:`approximate below threshold`}),t.jsx(n.td,{children:`none`}),t.jsx(n.td,{children:`huge casual player bases`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database sharding`}),` and `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot keys`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-10-deep-dive-friend-leaderboards`,children:`Step 10: Deep dive: friend leaderboards`}),`
`,t.jsx(n.p,{children:`Friend boards are personal: each of 100M players has a different set. Precomputing a sorted set per player and updating it on every friend's score change is a fan-out-on-write problem (a popular player with 5,000 friends would trigger 5,000 writes per match).`}),`
`,t.jsxs(n.p,{children:[`Better: `,t.jsx(n.strong,{children:`compute on read`}),`. A typical player has under a few hundred friends.`]}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsx(n.li,{children:`Fetch friend IDs from the social graph (cached).`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ZMSCORE lb:global:weekly f1 f2 f3 ...`}),` to get all their scores in one call.`]}),`
`,t.jsx(n.li,{children:`Sort in the read API and return.`}),`
`]}),`
`,t.jsxs(n.p,{children:[`For a few hundred friends this is one round trip and a tiny in-memory sort. Alternatively, copy the friend set into a temporary key and use `,t.jsx(n.code,{children:`ZINTERSTORE`}),` with weights, but that is heavier. Cache the result for a few seconds per player. If the platform caps friend counts (many games do), this stays bounded.`]}),`
`,t.jsx(n.h2,{id:`step-11-deep-dive-time-windowed-boards`,children:`Step 11: Deep dive: time-windowed boards`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`one key per window`}),`: `,t.jsx(n.code,{children:`lb:global:daily:2026-12-31`}),`, `,t.jsx(n.code,{children:`lb:global:weekly:2026-W53`}),`. A new window simply starts writing to a new key; nothing needs to be "reset".`]}),`
`,t.jsxs(n.li,{children:[`Set a `,t.jsx(n.strong,{children:`TTL`}),` (`,t.jsx(n.code,{children:`EXPIRE`}),`) of a few days on closed windows so memory is reclaimed automatically.`]}),`
`,t.jsxs(n.li,{children:[`Decide the `,t.jsx(n.strong,{children:`window time zone`}),` explicitly (UTC, or per region), and assign events by the event timestamp, not arrival time, so a late event lands in the right window.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Season close`}),`: freeze the key (stop writes), snapshot `,t.jsx(n.code,{children:`ZREVRANGE 0 -1 WITHSCORES`}),` in chunks to object storage, compute rewards from the snapshot, not from a live key.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rolling windows`}),` (last 24 hours, not calendar day) are harder: keep hourly buckets and combine the last 24 with `,t.jsx(n.code,{children:`ZUNIONSTORE`}),`, cached for a minute. This is the same idea as sliding windows in `,t.jsx(n.a,{href:`#/hld-case-studies/top-k-heavy-hitters`,children:`Top-K trending`}),`.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`stateDiagram-v2
  [*] --> Open
  Open --> Closing: window end reached
  Closing --> Frozen: late events grace period over
  Frozen --> Snapshotted: standings written to object storage
  Snapshotted --> Expired: TTL removes Redis key
  Expired --> [*]
`})}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-ties`,children:`Step 12: Deep dive: ties`}),`
`,t.jsxs(n.p,{children:[`Sorted sets order equal scores `,t.jsx(n.strong,{children:`lexicographically by member`}),`, which is deterministic but unfair (player "aaron" beats "zoe"). Common rules: the player who reached the score `,t.jsx(n.strong,{children:`first`}),` ranks higher. Encode that into the score:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-python`,children:`MAX_TS = 2**32  # seconds, good until 2106

def composite(points: int, reached_at: int) -> float:
    # higher points first, then earlier time first
    return points * MAX_TS + (MAX_TS - 1 - reached_at)
`})}),`
`,t.jsxs(n.p,{children:[`Watch out: Redis scores are `,t.jsx(n.strong,{children:`IEEE 754 doubles`}),`, exact for integers only up to 2^53. With 32 bits for time, points can go up to about 2^21 (2 million) before precision is lost. Options when points are larger: use a coarser time unit (minutes), store a smaller relative timestamp from season start, or use dense ranking where equal scores share a rank and show "tied for 5th".`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Tie policy`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Member name order`}),t.jsx(n.td,{children:`default`}),t.jsx(n.td,{children:`deterministic but arbitrary`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`First to reach score wins`}),t.jsx(n.td,{children:`composite score with inverted time`}),t.jsx(n.td,{children:`needs precision budget`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared rank`}),t.jsxs(n.td,{children:[`rank = count of strictly higher scores + 1, via `,t.jsx(n.code,{children:`ZCOUNT`})]}),t.jsx(n.td,{children:`standard in sports`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Secondary stat`}),t.jsx(n.td,{children:`encode second metric in low bits`}),t.jsx(n.td,{children:`for example fewer deaths wins`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-13-persistence-and-recovery`,children:`Step 13: Persistence and recovery`}),`
`,t.jsxs(n.p,{children:[`Treat Redis as a `,t.jsx(n.strong,{children:`fast, rebuildable index`}),`, not the system of record.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Source of truth`}),`: `,t.jsx(n.code,{children:`score_events`}),` and `,t.jsx(n.code,{children:`player_scores`}),` in a durable database (PostgreSQL, Cassandra, DynamoDB). Kafka retains events for replay.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis durability`}),`: AOF with `,t.jsx(n.code,{children:`everysec`}),` fsync plus replicas loses at most about a second of writes on a crash; replicas are asynchronous, so failover can lose a few writes too.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent application`}),`: updater workers commit Kafka offsets after Redis writes. On a crash, events are replayed. To avoid double `,t.jsx(n.code,{children:`ZINCRBY`}),`, either write `,t.jsx(n.strong,{children:`absolute totals`}),` from the DB (`,t.jsx(n.code,{children:`ZADD key total member`}),` is idempotent) or keep a per-partition applied offset in Redis and skip older events in a Lua script.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rebuild`}),`: scan `,t.jsx(n.code,{children:`player_scores`}),` and `,t.jsx(n.code,{children:`ZADD`}),` in pipelines of thousands. 100M members at roughly 1M adds per second per pipelined node takes minutes. Serve stale replica data or a "board updating" message meanwhile.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reconciliation`}),`: a nightly job compares DB totals with Redis for a sample and repairs drift.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-and-caching`,children:`Scaling and caching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Top N cache`}),`: the global top 100 is read by everyone. Cache it in the read API or a CDN for 1 second; at 60K reads per second that removes nearly all load from the hot key. See `,t.jsx(n.a,{href:`#/data-storage/caching`,children:`Caching`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read replicas`}),` serve rank and around-me queries; they are a few milliseconds behind the primary, which is acceptable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Write batching`}),`: updaters group many `,t.jsx(n.code,{children:`ZINCRBY`}),` calls into pipelines, cutting round trips dramatically.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot key`}),`: the all-time board key is one hot key on one node. Replicas for reads plus batching for writes is usually enough; beyond that, hash-shard as in Step 9.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Real-time push`}),`: for live tournament boards, push top N changes over `,t.jsx(n.a,{href:`#/communication/websockets`,children:`WebSockets`}),` instead of polling, throttled to one update per second per viewer.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Duplicate score submission`}),t.jsx(n.td,{children:`Double points`}),t.jsx(n.td,{children:`Idempotency key on player and match, unique constraint`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Redis primary crash`}),t.jsx(n.td,{children:`Seconds of lost updates, failover`}),t.jsx(n.td,{children:`AOF, replicas, replay from Kafka, write absolute totals`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Full Redis data loss`}),t.jsx(n.td,{children:`No board`}),t.jsx(n.td,{children:`Rebuild from score DB, show stale snapshot meanwhile`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Updater lag`}),t.jsx(n.td,{children:`Board stale by minutes`}),t.jsx(n.td,{children:`Autoscale consumers, alert on consumer lag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hot key overload at season end`}),t.jsx(n.td,{children:`Slow reads`}),t.jsx(n.td,{children:`Top N cache, read replicas, CDN`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Late event after window close`}),t.jsx(n.td,{children:`Score in wrong window`}),t.jsx(n.td,{children:`Assign by event time, grace period before freeze`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cheated scores`}),t.jsx(n.td,{children:`Unfair board`}),t.jsxs(n.td,{children:[`Server-authoritative scores, anomaly checks, removal with `,t.jsx(n.code,{children:`ZREM`}),` and audit`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Float precision overflow in composite score`}),t.jsx(n.td,{children:`Wrong order for top scores`}),t.jsx(n.td,{children:`Precision budget, relative timestamps`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ranking index`}),t.jsx(n.td,{children:`Redis sorted set`}),t.jsx(n.td,{children:`SQL rank counts are slow for middle ranks under heavy writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Source of truth`}),t.jsx(n.td,{children:`Durable DB plus Kafka log`}),t.jsx(n.td,{children:`Redis alone risks data loss on failover`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Update path`}),t.jsx(n.td,{children:`Async via Kafka`}),t.jsx(n.td,{children:`Synchronous Redis writes from the API couple game servers to Redis health`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Friend boards`}),t.jsx(n.td,{children:`Compute on read`}),t.jsx(n.td,{children:`Precomputed per-player boards explode on write fan-out`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Windows`}),t.jsx(n.td,{children:`Key per window with TTL`}),t.jsx(n.td,{children:`Resetting a key in place races with in-flight writes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Huge boards`}),t.jsx(n.td,{children:`Exact top tier plus histogram`}),t.jsx(n.td,{children:`Exact rank for everyone requires scatter-gather or range shards`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ties`}),t.jsx(n.td,{children:`Composite score`}),t.jsx(n.td,{children:`Default member ordering is arbitrary`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`O(log N) rank, top N and around-me queries for hundreds of millions of members`,`Redis is rebuildable from a durable event log, so losing it is an inconvenience, not data loss`,`New boards and windows are just new keys`,`Idempotent score submission prevents double counting`,`Friend boards stay cheap by computing them on read`],cons:[`Memory cost: every board copy lives in RAM`,`One sorted set is one hot key on one node; very large boards need sharding with harder rank queries`,`Asynchronous updates mean a short staleness window`,`Composite tie-break scores need care with double precision`,`Extra components: Kafka, updaters, rebuild and reconciliation jobs`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redis documentation`}),` presents leaderboards as a canonical sorted set use case, and the `,t.jsx(n.code,{children:`ZADD`}),` `,t.jsx(n.code,{children:`GT`}),` and `,t.jsx(n.code,{children:`LT`}),` flags exist for exactly the keep-the-best-score pattern.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`AWS`}),` publishes reference designs for game leaderboards using Amazon ElastiCache for Redis sorted sets, with DynamoDB as the durable store.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Game platforms`}),` such as Steam, Xbox and PlayStation offer leaderboard services to game developers with global, friends and time-scoped boards, which mirrors the API in this design.`]}),`
`,t.jsx(n.li,{children:`Fitness and learning apps (for example weekly leagues in language-learning apps) use small, bucketed leaderboards of a few dozen users, which sidesteps the global rank problem entirely.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Valkey`}),`, the open-source fork of Redis created in 2024 under the Linux Foundation, supports the same sorted set commands, and several cloud providers now offer it as a managed option.`]}),`
`,t.jsxs(n.li,{children:[`Managed Redis-compatible services with `,t.jsx(n.strong,{children:`multi-region replication`}),` make region-local reads of a global board easier, while writes still need a single home per key.`]}),`
`,t.jsxs(n.li,{children:[`Live events and streaming integrations push leaderboards toward `,t.jsx(n.strong,{children:`WebSocket or server-sent events`}),` delivery with server-side throttling instead of client polling.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`marathon results board`}),`. Runners cross timing mats (score events), and the timing system writes every chip read to a durable log before updating the big screen (Redis). The screen shows the top finishers, and anyone can type their bib number to see their place and the runners just ahead and behind. Each race day has its own board (time windows). If the screen crashes, it is rebuilt from the chip log. When two runners finish in the same second, the official rule decides who is ahead (tie-breaking), not the alphabet.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why use a Redis sorted set instead of a SQL ORDER BY query?`,children:t.jsxs(n.p,{children:[`Top N with an index is fine in SQL, but `,t.jsx(n.strong,{children:`rank for a middle player`}),` means counting every row with a higher score, which is O(rank) and gets slow for millions of rows under thousands of updates per second. A sorted set keeps a skip list with span counts, so `,t.jsx(n.code,{children:`ZREVRANK`}),`, `,t.jsx(n.code,{children:`ZINCRBY`}),` and range queries are all O(log N), served from memory in well under a millisecond. Keep SQL or another durable store as the source of truth and use Redis as the ranking index.`]})}),`
`,t.jsx(s,{q:`How do you get a player's exact rank if the board is sharded by player ID?`,children:t.jsxs(n.p,{children:[`Get the player's score, then send `,t.jsx(n.code,{children:`ZCOUNT key (score +inf`}),` to every shard in parallel and sum the counts, then add one. Each call is O(log N) on its shard, so the cost is one parallel round trip to S shards. Top N is also scatter-gather: take the top N from each shard and merge. This is fine for tens of shards. If that is too expensive, use score-range sharding with cached totals per shard, or exact ranks only for the top tier and a histogram-based approximate rank for the rest.`]})}),`
`,t.jsx(s,{q:`How do you implement daily and weekly leaderboards?`,children:t.jsxs(n.p,{children:[`One sorted set per window, named with the window, such as `,t.jsx(n.code,{children:`lb:daily:2026-12-31`}),`. Each score event updates the all-time key and the current window keys in one pipeline. A new day just starts writing to a new key, so no reset is needed. Closed windows get a TTL and are snapshotted to object storage for rewards. Events are assigned by event timestamp in a defined time zone, with a short grace period for late events before freezing.`]})}),`
`,t.jsx(s,{q:`How do you break ties fairly?`,children:t.jsx(n.p,{children:`Decide the business rule first, commonly whoever reached the score first ranks higher. Encode it into the score as points times a large factor plus an inverted timestamp, so higher points win and then earlier time wins. Because Redis scores are doubles with 53 bits of integer precision, budget bits carefully, using a relative or coarser timestamp if points are large. Alternatively, show shared ranks computed as the count of strictly higher scores plus one.`})}),`
`,t.jsx(s,{q:`How would you build a friends leaderboard?`,children:t.jsxs(n.p,{children:[`Compute it on read. Fetch the friend list from the social graph (cached), call `,t.jsx(n.code,{children:`ZMSCORE`}),` on the relevant board for all friend IDs in one round trip, sort in memory and return, with a short per-user cache. Precomputing a board per user would require fanning out each score update to every friend's board, which explodes for popular players. With friend lists in the hundreds, read-time computation is cheap.`]})}),`
`,t.jsx(s,{q:`What happens if Redis loses data?`,children:t.jsxs(n.p,{children:[`Redis is not the source of truth. Score events and totals are stored durably in a database and Kafka. For small losses during failover, replaying recent Kafka events restores the missing updates, provided application is idempotent, for example by writing absolute totals with `,t.jsx(n.code,{children:`ZADD`}),` or by tracking applied offsets. For total loss, rebuild the sorted sets by bulk-loading totals from the database in pipelines, which takes minutes, while serving a replica or a recent snapshot.`]})}),`
`,t.jsx(s,{q:`How do you prevent double counting when a score submission is retried?`,children:t.jsx(n.p,{children:`Make submission idempotent with a key derived from the match and player. The score API inserts the event with a unique constraint and ignores duplicates. Downstream, Kafka delivers at least once, so the updater must also be idempotent: either set absolute totals from the database or store the last applied offset per partition and skip older events in an atomic Lua script.`})}),`
`,t.jsx(s,{q:`How do you handle the hot key of the global top 100 at a season finale?`,children:t.jsx(n.p,{children:`Cache the top 100 response for about one second in the read API or at the CDN, because everyone sees the same list. Serve rank and around-me queries from read replicas. Batch writes into pipelines. For live tournaments, push throttled updates over WebSockets instead of letting millions of clients poll. If writes alone overwhelm one node, shard the board and merge top N across shards.`})}),`
`,t.jsx(s,{q:`How would you show a rank to a player ranked 80 millionth?`,children:t.jsx(n.p,{children:`Exactness rarely matters that deep, and many games show percentiles. Keep an exact sorted set for the top tier and maintain a histogram of score buckets with counts for everyone. Approximate rank is the count in all higher buckets plus an interpolated position within the player's bucket. It costs one small lookup and avoids keeping or querying a giant structure for casual players.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Leaderboard = `,t.jsx(n.strong,{children:`sorted sets for O(log N) rank and range, a durable event log behind them, and keys per board and window`}),`. In interviews: separate the source of truth from the ranking index, make score submission idempotent, fan out each event to every board asynchronously, compute friend boards on read, use one key per time window with TTL and snapshots, encode tie-break rules into the score within double precision, cache the top N for the hot key, and explain exact versus approximate rank when the board outgrows one node.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};