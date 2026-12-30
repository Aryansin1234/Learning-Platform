import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Graph Databases`,summary:`Store data as nodes and relationships so multi-hop queries like friends-of-friends, fraud rings and recommendations stay fast.`,level:`Intermediate`,tags:[`Neo4j`,`Cypher`,`Gremlin`,`property graph`,`RDF`,`SPARQL`,`index-free adjacency`,`GQL`,`Neptune`],order:16};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,KeyNumbers:o,ProsCons:s,QA:c,Walkthrough:l}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`KeyNumbers`,!0),s||a(`ProsCons`,!0),c||a(`QA`,!0),l||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A graph database stores `,t.jsx(n.strong,{children:`nodes`}),` (things) and `,t.jsx(n.strong,{children:`relationships`}),` (how things connect) as first-class data. Instead of computing joins at query time, it follows stored pointers from one node to its neighbours, so a query that walks `,t.jsx(n.strong,{children:`many hops`}),` costs roughly the size of the part of the graph it touches, not the size of the whole dataset. Use it when the `,t.jsx(n.strong,{children:`connections`}),` are the question: social graphs, fraud rings, recommendations, network topology, permissions and knowledge graphs.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`graph database`}),` is a database whose primary data model is a graph:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nodes`}),` (vertices) represent entities such as a person, an account, a device or a product.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relationships`}),` (edges) connect two nodes, have a `,t.jsx(n.strong,{children:`type`}),` and a `,t.jsx(n.strong,{children:`direction`}),`, for example `,t.jsx(n.code,{children:`(alice)-[:FOLLOWS]->(bob)`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Properties`}),` are key-value pairs stored on both nodes and relationships, for example `,t.jsx(n.code,{children:`since: 2021`}),` on a `,t.jsx(n.code,{children:`FOLLOWS`}),` edge.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Labels`}),` group nodes into sets such as `,t.jsx(n.code,{children:`:Person`}),` or `,t.jsx(n.code,{children:`:Account`}),`, which you can index.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`This is the `,t.jsx(n.strong,{children:`labelled property graph`}),` model used by Neo4j, Memgraph, Amazon Neptune (openCypher and Gremlin), TigerGraph and others. The other major model is `,t.jsx(n.strong,{children:`RDF`}),`, which stores everything as subject-predicate-object `,t.jsx(n.strong,{children:`triples`}),` and is queried with `,t.jsx(n.strong,{children:`SPARQL`}),`.`]}),`
`,t.jsx(n.h2,{id:`why-it-matters`,children:`Why it matters`}),`
`,t.jsxs(n.p,{children:[`Relational databases can store a graph as an `,t.jsx(n.code,{children:`edges`}),` table, but every hop is another `,t.jsx(n.strong,{children:`join`}),`. A three-hop question ("which accounts share a device with someone who shares a card with a known fraudster?") becomes three self-joins over very large tables. Each join is an index lookup per row, and the intermediate result can explode.`]}),`
`,t.jsxs(n.p,{children:[`A graph database turns each hop into `,t.jsx(n.strong,{children:`pointer chasing`}),` from a node to its adjacent relationships. The cost depends on how many nodes and edges you actually visit, not on the total number of rows in the table.`]}),`
`,t.jsx(o,{items:[{value:`O(log n) per hop`,label:`Relational join hop using a B-tree index on the edges table`},{value:`O(1) per hop`,label:`Native graph hop using index-free adjacency (pointer to neighbour list)`},{value:`~150 to 300`,label:`Typical friends per user, so 2 hops is tens of thousands of nodes, 3 hops can be millions`},{value:`3 to 6 hops`,label:`Practical depth limit for interactive (sub-second) traversals in most graphs`}]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.strong,{children:`fan-out`}),` number matters most. With an average degree of 200, two hops visit about 40,000 nodes and three hops about 8 million. Graph databases make each hop cheap, but they cannot make an exponential frontier small. Good graph queries bound their depth and filter early.`]}),`
`,t.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,t.jsx(n.h3,{id:`storage-native-versus-non-native`,children:`Storage: native versus non-native`}),`
`,t.jsx(n.p,{children:`There are two ways to build a graph database:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Native graph storage`}),` (Neo4j, Memgraph, TigerGraph): records are laid out for traversal. Each node record points to its first relationship, and each relationship record points to the next relationship of both its start and end node. Walking neighbours means following these pointers. This property is called `,t.jsx(n.strong,{children:`index-free adjacency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Non-native storage`}),` (JanusGraph on Cassandra or HBase, Neptune on its own distributed storage, Apache AGE on PostgreSQL): the graph is mapped onto an underlying store, usually as rows keyed by node id with adjacency lists in columns. A hop is a key lookup. It scales horizontally more easily but each hop has higher constant cost.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A native graph store links records with pointers so traversal avoids index lookups
flowchart LR
  subgraph Nodes["Node store"]
    A["Node Alice"]
    B["Node Bob"]
    C["Node Carol"]
  end
  subgraph Rels["Relationship store"]
    R1["FOLLOWS Alice to Bob"]
    R2["FOLLOWS Alice to Carol"]
  end
  A -->|first rel| R1
  R1 -->|next rel of Alice| R2
  R1 -->|end node| B
  R2 -->|end node| C
  P[("Property store")]
  A -.-> P
  R1 -.-> P
`})}),`
`,t.jsxs(n.p,{children:[`In Neo4j's classic record format, node and relationship records are `,t.jsx(n.strong,{children:`fixed size`}),`, so the record for id `,t.jsx(n.code,{children:`N`}),` lives at offset `,t.jsx(n.code,{children:`N * record_size`}),`. Finding a record is arithmetic, not a search. Properties and labels live in separate stores linked from the record.`]}),`
`,t.jsx(n.h3,{id:`the-same-data-in-a-relational-model`,children:`The same data in a relational model`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The relational version needs a join table for every relationship type
erDiagram
  PERSON ||--o{ FOLLOWS : "follower"
  PERSON ||--o{ FOLLOWS : "followee"
  PERSON ||--o{ PURCHASE : makes
  PRODUCT ||--o{ PURCHASE : "bought in"
  PERSON {
    bigint id
    string name
  }
  FOLLOWS {
    bigint follower_id
    bigint followee_id
    date since
  }
  PRODUCT {
    bigint id
    string title
  }
  PURCHASE {
    bigint person_id
    bigint product_id
    timestamp at
  }
`})}),`
`,t.jsx(n.p,{children:`A "people who follow people I follow also bought" query is a four-way join here. In a graph it is a single path pattern.`}),`
`,t.jsx(n.h3,{id:`query-languages`,children:`Query languages`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Language`}),t.jsx(n.th,{children:`Style`}),t.jsx(n.th,{children:`Used by`}),t.jsx(n.th,{children:`Notes`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cypher / openCypher`}),t.jsx(n.td,{children:`Declarative, ASCII-art patterns`}),t.jsx(n.td,{children:`Neo4j, Memgraph, Neptune, AGE`}),t.jsx(n.td,{children:`Most popular property graph language`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GQL`}),t.jsx(n.td,{children:`Declarative, ISO standard`}),t.jsx(n.td,{children:`Emerging across vendors`}),t.jsx(n.td,{children:`Published as ISO/IEC 39075 in 2024, heavily based on Cypher`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SQL/PGQ`}),t.jsx(n.td,{children:`Graph patterns inside SQL`}),t.jsx(n.td,{children:`Relational engines`}),t.jsx(n.td,{children:`Part of SQL:2023, lets you query tables as a graph`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gremlin`}),t.jsx(n.td,{children:`Imperative traversal steps`}),t.jsx(n.td,{children:`JanusGraph, Neptune, Cosmos DB`}),t.jsx(n.td,{children:`Apache TinkerPop; you describe the walk`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SPARQL`}),t.jsx(n.td,{children:`Triple pattern matching`}),t.jsx(n.td,{children:`RDF stores, Neptune, GraphDB`}),t.jsx(n.td,{children:`W3C standard for RDF and linked data`})]})]})]}),`
`,t.jsx(n.p,{children:`A friends-of-friends recommendation in Cypher:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-cypher`,children:`// People my friends follow, that I do not follow yet, ranked by how many friends follow them
MATCH (me:Person {id: $userId})-[:FOLLOWS]->(friend:Person)-[:FOLLOWS]->(suggestion:Person)
WHERE suggestion <> me
  AND NOT (me)-[:FOLLOWS]->(suggestion)
RETURN suggestion.name, count(DISTINCT friend) AS mutuals
ORDER BY mutuals DESC
LIMIT 10;
`})}),`
`,t.jsx(n.p,{children:`The same idea in SQL needs a self-join and an anti-join:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`SELECT s.followee_id AS suggestion, COUNT(DISTINCT f.followee_id) AS mutuals
FROM follows f
JOIN follows s ON s.follower_id = f.followee_id
WHERE f.follower_id = :user_id
  AND s.followee_id <> :user_id
  AND NOT EXISTS (
    SELECT 1 FROM follows x
    WHERE x.follower_id = :user_id AND x.followee_id = s.followee_id
  )
GROUP BY s.followee_id
ORDER BY mutuals DESC
LIMIT 10;
`})}),`
`,t.jsx(n.p,{children:`And in Gremlin, where you describe the traversal step by step:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-groovy`,children:`g.V().has('Person', 'id', userId).as('me')
  .out('FOLLOWS').aggregate('friends')
  .out('FOLLOWS').where(neq('me'))
  .where(without('friends'))
  .groupCount().by('name')
  .order(local).by(values, desc).limit(local, 10)
`})}),`
`,t.jsx(n.h3,{id:`how-a-traversal-executes`,children:`How a traversal executes`}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Find the anchor node`}),` using an index, for example a unique index on `,t.jsx(n.code,{children:`Person.id`}),`. This is the only index lookup in many queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expand`}),` along relationships of the requested type and direction by following adjacency pointers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filter`}),` on node and relationship properties as you go, pruning the frontier.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Repeat`}),` for each hop in the pattern, keeping track of visited nodes to avoid cycles.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aggregate and return`}),` the matched paths or their projections.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The walkthrough below follows that recommendation query through a native graph engine.`}),`
`,t.jsx(l,{title:`Friends-of-friends query in a native graph database`,height:320,nodes:[{id:`app`,label:`Social API`,sub:`suggestions`,x:12,y:50,kind:`service`},{id:`planner`,label:`Query planner`,sub:`Cypher`,x:40,y:20,kind:`worker`},{id:`idx`,label:`Index`,sub:`Person.id`,x:40,y:80,kind:`cache`},{id:`graph`,label:`Graph store`,sub:`nodes + rels`,x:78,y:50,kind:`db`}],steps:[{from:`app`,to:`planner`,label:`MATCH (me)-[:FOLLOWS*2]->(s)`,detail:`The API sends a parameterised Cypher query asking for accounts followed by the people the user follows.`},{from:`planner`,to:`planner`,label:`plan: seek, expand, expand, filter`,detail:`The planner picks the anchor (the user id has a unique index), then plans two Expand operators and an anti-join filter for accounts already followed.`},{from:`planner`,to:`idx`,label:`seek Person.id = 42`,detail:`The only index lookup in the whole query: find the record id of the starting node.`},{from:`idx`,to:`planner`,label:`node record 9137`,tone:`ok`,detail:`The index returns the internal node id. From now on the engine works with record pointers.`},{from:`planner`,to:`graph`,label:`expand FOLLOWS from 9137`,detail:`The engine reads node 9137, follows its first relationship pointer and walks the chain of FOLLOWS relationships. About 200 friends are found without touching any index.`},{from:`planner`,to:`graph`,label:`expand FOLLOWS from 200 friends`,detail:`Second hop: each friend is expanded the same way. The frontier grows to about 40,000 candidate accounts.`},{from:`graph`,to:`graph`,label:`prune visited and already followed`,tone:`warn`,detail:`Candidates the user already follows, and the user themself, are filtered out. Without depth limits and early filtering this step is where queries blow up.`},{from:`graph`,to:`app`,label:`top 10 by mutual count`,tone:`ok`,detail:`Results are grouped by candidate, counted, sorted and limited. Total work is proportional to the 40,000 visited edges, not to the billions of edges in the graph.`}]}),`
`,t.jsx(n.h3,{id:`graph-algorithms`,children:`Graph algorithms`}),`
`,t.jsx(n.p,{children:`Beyond pattern queries, graph platforms ship analytics libraries (Neo4j Graph Data Science, TigerGraph GSQL library, Neptune Analytics, Spark GraphFrames):`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Question it answers`}),t.jsx(n.th,{children:`Typical use`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`BFS / shortest path`}),t.jsx(n.td,{children:`How are A and B connected?`}),t.jsx(n.td,{children:`Degrees of separation, routing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dijkstra / A*`}),t.jsx(n.td,{children:`Cheapest weighted path`}),t.jsx(n.td,{children:`Logistics, network routing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`PageRank`}),t.jsx(n.td,{children:`Which nodes are most influential?`}),t.jsx(n.td,{children:`Ranking, influencer detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Connected components`}),t.jsx(n.td,{children:`Which nodes form an island?`}),t.jsx(n.td,{children:`Entity resolution, fraud rings`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Louvain / Leiden`}),t.jsx(n.td,{children:`Which communities exist?`}),t.jsx(n.td,{children:`Segmentation, community detection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Node similarity / embeddings`}),t.jsx(n.td,{children:`Which nodes look alike?`}),t.jsx(n.td,{children:`Recommendations, link prediction`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Pattern queries are usually `,t.jsx(n.strong,{children:`OLTP`}),` (small, local, many per second). Whole-graph algorithms are `,t.jsx(n.strong,{children:`OLAP`}),` (touch everything, run in batch or in memory). Many systems use one engine for each.`]}),`
`,t.jsx(n.h2,{id:`types-and-variants`,children:`Types and variants`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Variant`}),t.jsx(n.th,{children:`Model`}),t.jsx(n.th,{children:`Examples`}),t.jsx(n.th,{children:`Best for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Native property graph`}),t.jsx(n.td,{children:`Nodes, edges, properties`}),t.jsx(n.td,{children:`Neo4j, Memgraph, TigerGraph`}),t.jsx(n.td,{children:`Deep traversals, low-latency OLTP`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distributed property graph`}),t.jsx(n.td,{children:`Graph mapped on a wide-column or KV store`}),t.jsx(n.td,{children:`JanusGraph, Neptune, Dgraph`}),t.jsx(n.td,{children:`Very large graphs, horizontal scale`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`RDF triple store`}),t.jsx(n.td,{children:`Subject-predicate-object`}),t.jsx(n.td,{children:`GraphDB, Stardog, Neptune, Virtuoso`}),t.jsx(n.td,{children:`Knowledge graphs, ontologies, linked data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multi-model`}),t.jsx(n.td,{children:`Documents plus graph`}),t.jsx(n.td,{children:`ArangoDB, Cosmos DB (Gremlin API), SurrealDB`}),t.jsx(n.td,{children:`One store for mixed workloads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Graph on relational`}),t.jsx(n.td,{children:`Graph queries over tables`}),t.jsx(n.td,{children:`Apache AGE, SQL/PGQ engines`}),t.jsx(n.td,{children:`Occasional graph queries on existing data`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Graph analytics engine`}),t.jsx(n.td,{children:`In-memory, whole-graph`}),t.jsx(n.td,{children:`Neptune Analytics, GraphFrames, Neo4j GDS`}),t.jsx(n.td,{children:`PageRank, community detection, embeddings`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`App-specific graph store`}),t.jsx(n.td,{children:`Objects and associations on sharded SQL`}),t.jsx(n.td,{children:`Facebook TAO, LinkedIn LIquid`}),t.jsx(n.td,{children:`Huge social graphs with simple, hot queries`})]})]})]}),`
`,t.jsx(n.h3,{id:`property-graph-versus-rdf`,children:`Property graph versus RDF`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The same fact in two models
flowchart LR
  subgraph PG["Property graph"]
    A1(["Alice: Person"]) -->|"WORKS_AT since 2020"| B1(["Acme: Company"])
  end
  subgraph RDF["RDF triples"]
    A2["ex:alice"] -->|"ex:worksAt"| B2["ex:acme"]
    A2 -->|"rdf:type"| T2["ex:Person"]
  end
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Property graph`}),`: edges can carry properties directly. Developer friendly, great for application data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`RDF`}),`: everything is a triple with global URIs. Putting a property on an edge needs reification or RDF-star. Strong for `,t.jsx(n.strong,{children:`merging data from many sources`}),` and for reasoning with ontologies (OWL).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-graphs`,children:`Scaling graphs`}),`
`,t.jsxs(n.p,{children:[`Graphs are hard to shard. A good shard key for a table is easy to find; a good `,t.jsx(n.strong,{children:`partition of a graph`}),` must cut as few edges as possible, and minimum edge-cut partitioning is NP-hard. Every edge that crosses a partition turns a pointer hop into a `,t.jsx(n.strong,{children:`network hop`}),`.`]}),`
`,t.jsx(n.p,{children:`Common approaches:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale up and replicate`}),`: keep the whole graph on one large machine and add read replicas. Neo4j clusters use Raft for the primaries and scale reads with secondaries. Many production graphs fit in a few hundred GB of RAM.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash partitioning`}),` by node id (JanusGraph, Neptune, Dgraph, TAO). Simple and balanced, but most multi-hop queries cross partitions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Domain partitioning`}),`: split by tenant, region or customer when queries rarely cross that boundary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertex-cut partitioning`}),` for analytics: split high-degree nodes across machines so no single machine owns a celebrity.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`the-supernode-problem`,children:`The supernode problem`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`supernode`}),` is a node with a huge number of relationships: a celebrity with 100 million followers, a "country: USA" node, a shared office Wi-Fi IP address in a fraud graph. Expanding it is expensive, and it often adds no signal.`]}),`
`,t.jsxs(n.p,{children:[`Fixes: store relationship-type and direction groups so the engine only scans the edges it needs, add `,t.jsx(n.strong,{children:`intermediate bucketing nodes`}),` (for example per month), cap expansion with `,t.jsx(n.code,{children:`LIMIT`}),` inside the traversal, or model very common values as `,t.jsx(n.strong,{children:`properties`}),` instead of nodes.`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/data-storage/hotspot-keys`,children:`Hotspot Keys`}),` for the same problem in key-value stores.`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Facebook TAO`}),`: the social graph (users, posts, likes, friendships) is stored as objects and associations on sharded MySQL with a large write-through cache tier in front. It serves billions of reads per second for simple one-hop queries.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LinkedIn`}),`: "people you may know" and degree-of-connection badges rely on an in-house distributed graph service (LIquid) built for very high query rates over the member graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fraud detection in banking`}),`: banks and payment companies link accounts, cards, devices, phone numbers and addresses. A ring of accounts that share devices with a known fraudster is a short path query in a graph and a painful set of joins in SQL.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Google Knowledge Graph and Wikidata`}),`: entity graphs that power search info boxes and are queried with SPARQL in the Wikidata case.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`NASA and others`}),`: lessons-learned and engineering knowledge bases built on Neo4j so engineers can find related projects through shared people, parts and failures.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network and IT operations`}),`: dependency graphs of services, hosts and links to compute the blast radius of a failing component.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(s,{pros:[`Multi-hop queries stay fast because each hop is a pointer follow, not a join`,`The model matches how people describe connected domains, so schemas are easy to evolve`,`Pattern queries in Cypher or GQL are far shorter than equivalent recursive SQL`,`Built-in graph algorithms: shortest path, PageRank, community detection`,`Flexible schema: add new relationship types without migrations`],cons:[`Hard to shard: cross-partition edges turn pointer hops into network hops`,`Weak at bulk aggregation and full scans compared with columnar warehouses`,`Supernodes and unbounded depth can make a single query explode`,`Smaller ecosystem, fewer engineers who know Cypher or Gremlin well`,`Often a second store next to the system of record, so data must be synced`]}),`
`,t.jsx(n.h2,{id:`when-to-use-and-when-not-to`,children:`When to use and when not to`}),`
`,t.jsx(n.p,{children:`Use a graph database when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Queries routinely traverse `,t.jsx(n.strong,{children:`3 or more hops`}),` or have `,t.jsx(n.strong,{children:`variable depth`}),` (paths of unknown length).`]}),`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`relationships carry meaning`}),` and properties (weight, time, role).`]}),`
`,t.jsxs(n.li,{children:[`You need `,t.jsx(n.strong,{children:`path`}),` answers, not just rows: "how is this account connected to that one?"`]}),`
`,t.jsx(n.li,{children:`The domain is highly connected and evolving: knowledge graphs, identity graphs, IAM permissions, supply chains.`}),`
`]}),`
`,t.jsx(n.p,{children:`Do not use one when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Access is mostly by `,t.jsx(n.strong,{children:`primary key`}),` or simple filters. A key-value or document store is simpler and faster.`]}),`
`,t.jsxs(n.li,{children:[`The workload is `,t.jsx(n.strong,{children:`aggregations over everything`}),` (revenue by month). Use a warehouse, see `,t.jsx(n.a,{href:`#/data-storage/data-warehouses-lakehouses`,children:`Data Warehouses and Lakehouses`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Relationships are `,t.jsx(n.strong,{children:`one or two hops`}),` and well defined. Joins with good indexes in PostgreSQL are fine; recursive CTEs handle occasional hierarchies.`]}),`
`,t.jsxs(n.li,{children:[`You need massive `,t.jsx(n.strong,{children:`write throughput`}),` on a graph that cannot be partitioned well.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model for the questions`}),` you will ask. Start from the queries, then decide what is a node, a relationship or a property.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Use specific relationship types`}),` (`,t.jsx(n.code,{children:`:PURCHASED`}),`, `,t.jsx(n.code,{children:`:VIEWED`}),`) instead of a generic `,t.jsx(n.code,{children:`:RELATED`}),` with a type property, so traversals skip irrelevant edges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Index the anchors`}),`: unique constraints on ids and indexes on the properties you start traversals from.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bound every traversal`}),`: fixed or maximum depth (`,t.jsx(n.code,{children:`*1..3`}),`), early `,t.jsx(n.code,{children:`WHERE`}),` filters and `,t.jsx(n.code,{children:`LIMIT`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Watch for supernodes`}),` and design around them before they appear in production.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Keep the system of record elsewhere`}),` if needed, and feed the graph with `,t.jsx(n.a,{href:`#/data-storage/change-data-capture`,children:`Change Data Capture`}),` or events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Profile queries`}),` (`,t.jsx(n.code,{children:`PROFILE`}),` and `,t.jsx(n.code,{children:`EXPLAIN`}),` in Cypher) and look at "db hits" and rows per operator.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate OLTP and OLAP`}),`: run heavy algorithms on a replica or a dedicated analytics engine.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`common-pitfalls`,children:`Common pitfalls`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Using a graph as a general-purpose database`}),` for tables that are not connected, then fighting the tool.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded variable-length paths`}),` such as `,t.jsx(n.code,{children:`[:KNOWS*]`}),`, which can visit the entire graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cartesian products`}),` from two disconnected `,t.jsx(n.code,{children:`MATCH`}),` patterns in the same query.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modelling everything as a node`}),`, including values like colours or booleans, which creates artificial supernodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expecting free horizontal scale`}),`: sharding a graph usually costs you query latency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Forgetting direction`}),`: traversing in both directions doubles the work when only one is meaningful.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GQL is an ISO standard`}),`: ISO/IEC 39075 (Graph Query Language) was published in 2024, the first new ISO database query language since SQL. It is largely based on Cypher, and vendors are converging on it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SQL/PGQ`}),`: SQL:2023 added property graph queries to SQL, so relational engines can define a graph over existing tables and query it with `,t.jsx(n.code,{children:`MATCH`}),`-style patterns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`GraphRAG`}),`: retrieval-augmented generation that builds a knowledge graph from documents and retrieves connected entities and community summaries, not just similar text chunks. Microsoft published GraphRAG in 2024, and graph vendors now combine graph traversal with `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`vector search`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vector indexes inside graph databases`}),`: Neo4j and others added native vector indexes so similarity search and traversal can run in one query.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Managed graph analytics`}),`: services such as Amazon Neptune Analytics load a graph into memory for fast algorithms without running a cluster yourself.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsx(i,{items:[{title:`Graph database`,tagline:`Connections are first-class`,points:[`Nodes and typed relationships with properties`,`Each hop is a pointer follow`,`Great for deep and variable-depth traversals`,`Hard to shard, weak at bulk aggregation`]},{title:`Relational database`,tagline:`Rows and joins`,points:[`Tables with foreign keys`,`Each hop is an index join`,`Great for transactions and ad hoc reporting`,`Deep recursive queries get slow and hard to write`]},{title:`Document database`,tagline:`Aggregates as documents`,points:[`Nested JSON per entity`,`Relationships via embedded ids`,`Great for read-by-key and flexible schema`,`Cross-document traversals need many round trips`]}]}),`
`,t.jsxs(n.p,{children:[`Related: `,t.jsx(n.a,{href:`#/data-storage/sql-vs-nosql`,children:`SQL vs NoSQL`}),`, `,t.jsx(n.a,{href:`#/data-storage/db-indexing`,children:`Database Indexing`}),`, `,t.jsx(n.a,{href:`#/data-storage/database-sharding`,children:`Database Sharding`}),`, `,t.jsx(n.a,{href:`#/data-storage/vector-databases`,children:`Vector Databases`}),`.`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A relational database is a `,t.jsx(n.strong,{children:`phone book`}),`: to find who your friend's friends are, you look up each name in the index again, page after page. A graph database is a `,t.jsx(n.strong,{children:`paper map with roads drawn on it`}),`: from any town you just follow the roads leading out of it. Following roads is fast no matter how big the country is, but if one town has ten thousand roads, you still have to look at all of them.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(c,{q:`What is index-free adjacency and why does it matter?`,children:[t.jsx(n.p,{children:`In a native graph store, each node record holds a direct pointer to its relationships, and each relationship points to its start and end nodes and to the next relationship in the chain. Moving from a node to its neighbours is a pointer dereference, O(1) per hop, instead of an index lookup, O(log n) per hop, as in a relational join.`}),t.jsxs(n.p,{children:[`The consequence: traversal cost depends on the size of the `,t.jsx(n.strong,{children:`subgraph visited`}),`, not on the size of the whole database. A 3-hop query on a graph with 10 billion edges costs about the same as on a graph with 10 million edges if the local neighbourhood is the same size.`]})]}),`
`,t.jsxs(c,{q:`When would you choose a graph database over PostgreSQL?`,children:[t.jsxs(n.p,{children:[`Choose a graph database when queries are `,t.jsx(n.strong,{children:`deep or variable-depth traversals`}),` that are central to the product: fraud rings, recommendations over several hops, network impact analysis, permission inheritance, knowledge graphs.`]}),t.jsxs(n.p,{children:[`Stay with PostgreSQL when relationships are one or two hops, when most access is by key, when you need strong transactions with other relational data, or when you need heavy aggregations. Recursive CTEs, the `,t.jsx(n.code,{children:`ltree`}),` extension or Apache AGE handle occasional graph queries without a new system. A common design keeps PostgreSQL as the system of record and streams changes into a graph store for the traversal-heavy features.`]})]}),`
`,t.jsxs(c,{q:`How do you scale a graph database?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Vertically first`}),`: many graphs fit in memory on one large machine. Add read replicas for read scale; primaries replicate with a consensus protocol.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Partition by domain`}),` when queries rarely cross a boundary (per tenant, per region).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hash partition by node id`}),` in distributed graph stores (JanusGraph, Neptune, Dgraph). Balanced, but most traversals become cross-partition network hops.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Smarter partitioning`}),` (graph partitioning algorithms, vertex cuts for supernodes) reduces cross-partition edges, at the cost of rebalancing complexity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cache hot neighbourhoods`}),` and precompute expensive results (for example "people you may know" computed offline).`]}),`
`]}),t.jsx(n.p,{children:`The core issue: minimum edge-cut partitioning is NP-hard, so every distributed graph trades query latency for scale.`})]}),`
`,t.jsxs(c,{q:`What is a supernode and how do you handle it?`,children:[t.jsx(n.p,{children:`A supernode is a node with an enormous number of relationships, such as a celebrity account or a shared IP address. Any traversal that passes through it must consider all of those edges, which kills latency and often adds noise.`}),t.jsx(n.p,{children:`Handling options: model very common values as properties instead of nodes, split edges by type and direction so traversals scan only relevant ones, add intermediate bucket nodes (by time or category), limit expansion per node, skip supernodes explicitly in fraud queries, or precompute results that involve them.`})]}),`
`,t.jsxs(c,{q:`Property graph or RDF: what is the difference?`,children:[t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`property graph`}),` has nodes and relationships that both carry key-value properties; relationships are typed and directed. It is queried with Cypher, GQL or Gremlin and suits application data.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`RDF`}),` represents everything as subject-predicate-object triples with global identifiers (URIs). It is queried with SPARQL and supports ontologies and inference. It shines when merging data from many sources and publishing linked data. Adding properties to an edge is awkward in classic RDF (it needs reification or RDF-star), which is natural in a property graph.`]})]}),`
`,t.jsx(c,{q:`Design a fraud detection feature using a graph.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Model`}),`: nodes for `,t.jsx(n.code,{children:`Account`}),`, `,t.jsx(n.code,{children:`Card`}),`, `,t.jsx(n.code,{children:`Device`}),`, `,t.jsx(n.code,{children:`Phone`}),`, `,t.jsx(n.code,{children:`Address`}),`, `,t.jsx(n.code,{children:`IP`}),`. Relationships such as `,t.jsx(n.code,{children:`USES`}),`, `,t.jsx(n.code,{children:`HAS_CARD`}),`, `,t.jsx(n.code,{children:`LOGGED_IN_FROM`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ingest`}),`: stream signups, logins and payments into the graph via events or CDC from the transactional database.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Online check`}),`: at signup or payment time, run a bounded query (2 to 4 hops) asking whether this account connects to known fraudulent accounts through shared devices, cards or phones. Return a risk score in tens of milliseconds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Offline analytics`}),`: run connected components and community detection nightly to find rings, and feed features (component size, distance to fraud) into an ML model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pitfalls`}),`: shared public IPs and popular devices become supernodes, so exclude or down-weight them.`]}),`
`]})}),`
`,t.jsxs(c,{q:`How would you store a social follow graph for a Twitter-like product?`,children:[t.jsxs(n.p,{children:[`For the core follow graph at very large scale, most companies use a `,t.jsx(n.strong,{children:`sharded key-value or SQL store`}),` with adjacency lists (followers and following lists per user), plus caching, because the hot queries are one hop: "who do I follow" and "who follows me". Facebook TAO and Twitter's earlier FlockDB are examples.`]}),t.jsxs(n.p,{children:[`A graph database becomes useful for the `,t.jsx(n.strong,{children:`multi-hop`}),` features (who to follow, mutual connections, community detection), often running on a replica or offline pipeline. The design point: match the store to the query depth, not to the fact that the data looks like a graph. See `,t.jsx(n.a,{href:`#/hld-case-studies/news-feed`,children:`News Feed`}),`.`]})]}),`
`,t.jsxs(c,{q:`Why can graph queries be slow even in a graph database?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exponential fan-out`}),`: with degree d, depth k visits about d to the power k nodes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unbounded variable-length patterns`}),` that walk huge parts of the graph.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Missing anchor index`}),`, so the query starts with a full node scan.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Supernodes`}),` on the path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cartesian products`}),` from disconnected patterns.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Cross-partition hops`}),` in distributed graphs.`]}),`
`]}),t.jsx(n.p,{children:`Fix by profiling the plan, anchoring on indexed properties, bounding depth, filtering early and modelling around supernodes.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A graph database makes `,t.jsx(n.strong,{children:`relationships first-class`}),` and each hop a cheap pointer follow, so deep and variable-depth queries stay fast. In interviews, justify it by query depth (3 or more hops, path questions), mention index-free adjacency, Cypher or GQL, the supernode problem and why graphs are hard to shard, and say what stays in your system of record.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};