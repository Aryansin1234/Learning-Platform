import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Design an LRU Cache`,summary:`A fixed-size cache that evicts the least recently used entry, with O(1) get and put using a hash map plus a doubly linked list.`,level:`Intermediate`,tags:[`LLD`,`LRU`,`cache`,`doubly linked list`,`HashMap`,`LinkedHashMap`,`LFU`,`TTL`,`machine coding`],order:5};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An LRU cache holds at most `,t.jsx(n.strong,{children:`capacity`}),` entries and, when full, throws out the one `,t.jsx(n.strong,{children:`used longest ago`}),`. The standard answer combines a `,t.jsx(n.strong,{children:`HashMap`}),` (key to node, O(1) lookup) with a `,t.jsx(n.strong,{children:`doubly linked list`}),` (recency order, O(1) move and remove). Every `,t.jsx(n.code,{children:`get`}),` or `,t.jsx(n.code,{children:`put`}),` moves the node to the head; eviction removes the tail. Then discuss thread safety, TTL and the LFU variant.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`cache`}),` keeps a small, fast copy of data that is expensive to fetch. Because memory is limited, it needs an `,t.jsx(n.strong,{children:`eviction policy`}),`. `,t.jsx(n.strong,{children:`LRU (least recently used)`}),` bets that what you touched recently you will touch again soon, so it evicts the entry whose last access is the oldest.`]}),`
`,t.jsxs(n.p,{children:[`The interview version: implement `,t.jsx(n.code,{children:`get(key)`}),` and `,t.jsx(n.code,{children:`put(key, value)`}),` in `,t.jsx(n.strong,{children:`O(1)`}),` time.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`get(key)`}),` returns the value or empty if missing, and marks the key as `,t.jsx(n.strong,{children:`most recently used`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`put(key, value)`}),` inserts or updates and marks the key most recently used.`]}),`
`,t.jsxs(n.li,{children:[`If an insert makes size exceed `,t.jsx(n.strong,{children:`capacity`}),`, evict the `,t.jsx(n.strong,{children:`least recently used`}),` key.`]}),`
`,t.jsx(n.li,{children:`Fixed capacity, set at construction, greater than zero.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`get`}),` and `,t.jsx(n.code,{children:`put`}),` in `,t.jsx(n.strong,{children:`O(1)`}),` average time.`]}),`
`,t.jsx(n.li,{children:`Generic keys and values.`}),`
`,t.jsxs(n.li,{children:[`Optional: thread-safe, per-entry `,t.jsx(n.strong,{children:`TTL`}),`, eviction listener, hit and miss stats.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Cache`}),` (interface)`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`get`}),`, `,t.jsx(n.code,{children:`put`}),`, `,t.jsx(n.code,{children:`size`}),`; lets callers swap LRU for LFU or a library cache`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LRUCache`})}),t.jsx(n.td,{children:`Implements the policy; owns the map and the list`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Node`})}),t.jsxs(n.td,{children:[`Key, value, `,t.jsx(n.code,{children:`prev`}),`, `,t.jsx(n.code,{children:`next`}),` pointers`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DoublyLinkedList`})}),t.jsxs(n.td,{children:[`Head is most recent, tail is least recent; `,t.jsx(n.code,{children:`addFirst`}),`, `,t.jsx(n.code,{children:`remove`}),`, `,t.jsx(n.code,{children:`removeLast`})]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`EvictionListener`}),` (optional)`]}),t.jsx(n.td,{children:`Callback when an entry is evicted`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Why both structures? A map alone has no order. A list alone needs O(n) search. A `,t.jsx(n.strong,{children:`singly`}),` linked list cannot unlink a node in O(1) because you need its predecessor. The node stores its `,t.jsx(n.strong,{children:`key`}),` so that when the tail is evicted you can also remove it from the map.`]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Map gives O(1) lookup, the doubly linked list gives O(1) recency updates
classDiagram
  direction LR
  class Cache~K~ {
    <<interface>>
    +get(K) Optional
    +put(K, V)
    +size() int
  }
  class LRUCache {
    -int capacity
    -Map map
    -Node head
    -Node tail
    +get(K) Optional
    +put(K, V)
    -moveToFront(Node)
    -addFirst(Node)
    -unlink(Node)
    -evictLast()
  }
  class Node {
    K key
    V value
    Node prev
    Node next
  }
  class EvictionListener {
    <<interface>>
    +onEvict(K, V)
  }
  Cache <|.. LRUCache
  LRUCache "1" *-- "many" Node
  LRUCache o-- EvictionListener
  Node --> Node : prev / next
`})}),`
`,t.jsxs(n.p,{children:[`Use `,t.jsx(n.strong,{children:`sentinel`}),` head and tail nodes (dummies that are never removed). Every real node then always has a non-null `,t.jsx(n.code,{children:`prev`}),` and `,t.jsx(n.code,{children:`next`}),`, which removes all the null checks.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Sentinels at both ends; most recent next to head
flowchart LR
  H[head sentinel] <--> N4["key 4 (MRU)"] <--> N1[key 1] <--> N3["key 3 (LRU)"] <--> T[tail sentinel]
`})}),`
`,t.jsx(n.h2,{id:`step-4-key-flows`,children:`Step 4: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% put on a full cache: update order, then evict the tail
sequenceDiagram
  autonumber
  participant C as Caller
  participant L as LRUCache
  participant M as HashMap
  participant D as Linked list
  C->>L: put(4, D)
  L->>M: get(4)
  M-->>L: null, new key
  L->>D: addFirst(node4)
  L->>M: put(4, node4)
  Note over L: size 4 is over capacity 3
  L->>D: removeLast()
  D-->>L: node2
  L->>M: remove(2)
`})}),`
`,t.jsx(n.p,{children:`Follow a capacity-3 cache that already holds keys 1, 2 and 3 (3 is most recent). The labels show the list from most to least recent.`}),`
`,t.jsx(s,{title:`get and put on an LRU cache of capacity 3`,height:320,nodes:[{id:`client`,label:`Caller`,sub:`service code`,x:10,y:50,kind:`client`},{id:`cache`,label:`LRUCache`,sub:`capacity 3`,x:40,y:50,kind:`service`},{id:`map`,label:`HashMap`,sub:`key → Node`,x:78,y:18,kind:`cache`},{id:`list`,label:`Doubly linked list`,sub:`MRU ... LRU`,x:78,y:82,kind:`db`}],steps:[{from:`client`,to:`cache`,label:`get(1)`,detail:`The list is 3, 2, 1. Key 1 is the least recently used right now.`},{from:`cache`,to:`map`,label:`map.get(1) → node1`,detail:`O(1) lookup gives a direct pointer to the node, no list scan.`},{from:`cache`,to:`list`,label:`moveToFront(node1): 1 3 2`,detail:`Unlink node1 using its prev and next, then insert it after the head sentinel. Key 2 is now least recent.`},{from:`cache`,to:`client`,label:`Optional[A] (hit)`,tone:`ok`,detail:`The value is returned. A read changed the order, which matters later for thread safety.`},{from:`client`,to:`cache`,label:`put(4, D)`,detail:`A new key while the cache is full.`},{from:`cache`,to:`list`,label:`addFirst(node4): 4 1 3 2`,detail:`Create the node and put it at the front.`},{from:`cache`,to:`map`,label:`map.put(4, node4)`,detail:`Size is now 4, one over capacity.`},{from:`cache`,to:`list`,label:`removeLast() → node2`,tone:`warn`,detail:`The node just before the tail sentinel is the LRU entry.`},{from:`cache`,to:`map`,label:`map.remove(2)`,tone:`bad`,detail:`The node stored its key, so the map entry can be removed too. Key 2 is evicted.`},{from:`cache`,to:`client`,label:`done: list 4 1 3`,tone:`ok`,detail:`Every step was a constant number of pointer and map operations: O(1).`}]}),`
`,t.jsx(n.h2,{id:`step-5-patterns-used`,children:`Step 5: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Cache`}),` interface with `,t.jsx(n.code,{children:`LRUCache`}),`, `,t.jsx(n.code,{children:`LFUCache`})]}),t.jsx(n.td,{children:`Swap the eviction policy without touching callers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`EvictionListener`})}),t.jsx(n.td,{children:`Metrics, write-back to disk or logging on eviction without coupling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decorator`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SynchronizedCache`}),`, `,t.jsx(n.code,{children:`TtlCache`}),`, `,t.jsx(n.code,{children:`StatsCache`}),` wrapping a `,t.jsx(n.code,{children:`Cache`})]}),t.jsx(n.td,{children:`Add thread safety, expiry or metrics as layers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Proxy / cache-aside`}),t.jsxs(n.td,{children:[`A `,t.jsx(n.code,{children:`CachingUserRepository`}),` in front of the real repository`]}),t.jsx(n.td,{children:`Callers do not know a cache exists`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-core-code`,children:`Step 6: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface Cache<K, V> {
    Optional<V> get(K key);
    void put(K key, V value);
    int size();
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class LRUCache<K, V> implements Cache<K, V> {

    private static final class Node<K, V> {
        final K key;
        V value;
        Node<K, V> prev, next;
        Node(K key, V value) { this.key = key; this.value = value; }
    }

    private final int capacity;
    private final Map<K, Node<K, V>> map;
    private final Node<K, V> head = new Node<>(null, null);   // sentinel: most recent side
    private final Node<K, V> tail = new Node<>(null, null);   // sentinel: least recent side

    public LRUCache(int capacity) {
        if (capacity <= 0) throw new IllegalArgumentException("capacity must be positive");
        this.capacity = capacity;
        this.map = new HashMap<>(capacity * 2);
        head.next = tail;
        tail.prev = head;
    }

    @Override
    public Optional<V> get(K key) {
        Node<K, V> node = map.get(key);
        if (node == null) return Optional.empty();
        moveToFront(node);
        return Optional.of(node.value);
    }

    @Override
    public void put(K key, V value) {
        Node<K, V> node = map.get(key);
        if (node != null) {                  // update existing
            node.value = value;
            moveToFront(node);
            return;
        }
        node = new Node<>(key, value);
        map.put(key, node);
        addFirst(node);
        if (map.size() > capacity) {
            Node<K, V> lru = tail.prev;
            unlink(lru);
            map.remove(lru.key);
        }
    }

    @Override
    public int size() { return map.size(); }

    private void moveToFront(Node<K, V> n) { unlink(n); addFirst(n); }

    private void addFirst(Node<K, V> n) {
        n.prev = head;
        n.next = head.next;
        head.next.prev = n;
        head.next = n;
    }

    private void unlink(Node<K, V> n) {
        n.prev.next = n.next;
        n.next.prev = n.prev;
    }
}
`})}),`
`,t.jsx(n.h3,{id:`the-linkedhashmap-shortcut`,children:`The LinkedHashMap shortcut`}),`
`,t.jsxs(n.p,{children:[`Java already ships this structure. With `,t.jsx(n.code,{children:`accessOrder = true`}),`, `,t.jsx(n.code,{children:`LinkedHashMap`}),` moves an entry to the end on every access, and `,t.jsx(n.code,{children:`removeEldestEntry`}),` is called after each insert.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class LinkedLRU<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    public LinkedLRU(int capacity) {
        super(16, 0.75f, true);          // true = access order, not insertion order
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}
`})}),`
`,t.jsx(n.p,{children:`Mention it in the interview to show you know the library, then write the manual version, because that is what is being tested.`}),`
`,t.jsx(n.h2,{id:`step-7-concurrency`,children:`Step 7: Concurrency`}),`
`,t.jsxs(n.p,{children:[`The trap: `,t.jsxs(n.strong,{children:[t.jsx(n.code,{children:`get`}),` is a write`]}),`. It reorders the list. So a `,t.jsx(n.code,{children:`ReadWriteLock`}),` with `,t.jsx(n.code,{children:`get`}),` under the read lock is `,t.jsx(n.strong,{children:`wrong`}),`; two readers would corrupt the pointers at the same time.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Option`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`synchronized`}),` on `,t.jsx(n.code,{children:`get`}),` and `,t.jsx(n.code,{children:`put`})]}),t.jsx(n.td,{children:`One monitor for the whole cache`}),t.jsx(n.td,{children:`Correct and simple; all callers serialise. Fine for moderate traffic`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ReentrantLock`})}),t.jsxs(n.td,{children:[`Same, with `,t.jsx(n.code,{children:`tryLock`}),` timeouts`]}),t.jsx(n.td,{children:`Same contention; more control`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Collections.synchronizedMap(new LinkedLRU(...))`})}),t.jsx(n.td,{children:`Library wrapper`}),t.jsx(n.td,{children:`Quick; same single-lock limit`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lock striping`}),t.jsxs(n.td,{children:[`N independent LRU segments, `,t.jsx(n.code,{children:`segment = hash(key) % N`}),`, one lock each`]}),t.jsx(n.td,{children:`Scales with cores; LRU becomes per segment, so approximate globally`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Buffered recency (Caffeine style)`}),t.jsx(n.td,{children:`Reads go to the map lock-free; access events are written to a ring buffer and replayed in batches under a lock`}),t.jsx(n.td,{children:`Near lock-free reads, best throughput; much more complex`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class SynchronizedCache<K, V> implements Cache<K, V> {
    private final Cache<K, V> delegate;
    public SynchronizedCache(Cache<K, V> delegate) { this.delegate = delegate; }

    public synchronized Optional<V> get(K key)   { return delegate.get(key); }
    public synchronized void put(K key, V value) { delegate.put(key, value); }
    public synchronized int size()               { return delegate.size(); }
}
`})}),`
`,t.jsxs(n.p,{children:[`In production on the JVM, use `,t.jsx(n.strong,{children:`Caffeine`}),` rather than writing your own concurrent cache.`]}),`
`,t.jsx(n.h2,{id:`step-8-extensions`,children:`Step 8: Extensions`}),`
`,t.jsx(n.h3,{id:`ttl-time-to-live`,children:`TTL (time to live)`}),`
`,t.jsxs(n.p,{children:[`Store an expiry time in each node and inject a `,t.jsx(n.code,{children:`Clock`}),` so tests can move time forward.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// inside Node: long expiresAtMillis;

public Optional<V> get(K key) {
    Node<K, V> node = map.get(key);
    if (node == null) return Optional.empty();
    if (clock.millis() >= node.expiresAtMillis) {   // lazy expiry on read
        unlink(node);
        map.remove(key);
        return Optional.empty();
    }
    moveToFront(node);
    return Optional.of(node.value);
}
`})}),`
`,t.jsxs(n.p,{children:[`Lazy expiry alone leaves dead entries taking space until they reach the tail or are read. Add a background sweeper (`,t.jsx(n.code,{children:`ScheduledExecutorService`}),`) or keep a second structure ordered by expiry (a `,t.jsx(n.code,{children:`PriorityQueue`}),` or timer wheel) to purge them actively.`]}),`
`,t.jsx(n.h3,{id:`lfu-least-frequently-used`,children:`LFU (least frequently used)`}),`
`,t.jsxs(n.p,{children:[`LFU evicts the key with the `,t.jsx(n.strong,{children:`lowest access count`}),`, breaking ties by least recent. O(1) design:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`Map<K, Node>`}),` for values and counts.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`Map<Integer, LinkedHashSet<K>>`}),` from frequency to keys in recency order.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`int minFreq`}),`, the smallest frequency currently present.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`On access: remove the key from its frequency set, add it to `,t.jsx(n.code,{children:`freq + 1`}),`, and if the old set was `,t.jsx(n.code,{children:`minFreq`}),` and is now empty, increment `,t.jsx(n.code,{children:`minFreq`}),`. On insert of a new key, `,t.jsx(n.code,{children:`minFreq = 1`}),`. On eviction, remove the first key of the `,t.jsx(n.code,{children:`minFreq`}),` set.`]}),`
`,t.jsx(i,{items:[{title:`LRU`,tagline:`Evict the oldest access`,points:[`Simple, O(1) with map + list`,`Adapts fast to changing patterns`,`A one-off scan can flush hot keys`,`Default choice: Redis allkeys-lru, CPU caches`]},{title:`LFU`,tagline:`Evict the least used`,points:[`Protects long-term hot keys`,`O(1) needs frequency buckets`,`Old popular keys can linger: add count decay`,`Redis allkeys-lfu uses a decaying counter`]},{title:`W-TinyLFU`,tagline:`Admission filter + LRU`,points:[`Small LRU window plus frequency sketch decides admission`,`Scan resistant and adaptive`,`Used by Caffeine`,`Hard to write in an interview`]}]}),`
`,t.jsx(n.h3,{id:`more-extensions`,children:`More extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Size-aware eviction`}),`: capacity in bytes, each entry has a weight; evict until under the limit.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Eviction listener`}),`: notify on evict for write-back caches or metrics.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Stats`}),`: hit and miss counters with `,t.jsx(n.code,{children:`LongAdder`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed`}),`: shard keys across nodes with consistent hashing; each node runs its own LRU.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Benefit`}),t.jsx(n.th,{children:`Cost`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Manual map + list`}),t.jsx(n.td,{children:`Full control, shows understanding`}),t.jsx(n.td,{children:`More code, easy to get pointers wrong`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LinkedHashMap`})}),t.jsx(n.td,{children:`Ten lines, battle tested`}),t.jsx(n.td,{children:`Not thread-safe; less control over TTL`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One global lock`}),t.jsx(n.td,{children:`Correct, simple`}),t.jsx(n.td,{children:`Throughput capped by one lock`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Striped segments`}),t.jsx(n.td,{children:`Scales with cores`}),t.jsx(n.td,{children:`LRU is only approximate across segments`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Caffeine`}),t.jsx(n.td,{children:`Best hit rate and throughput`}),t.jsx(n.td,{children:`Library dependency; nothing to show in an interview`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`desk with room for three books`}),`. Whenever you read a book you put it on top of the pile. When a fourth book arrives and the desk is full, the one at the bottom (untouched longest) goes back to the shelf. The index card box telling you exactly where each book sits in the pile is the hash map.`]})}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsx(r,{type:`tip`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`sentinel nodes`}),`; they remove most edge-case bugs.`]}),`
`,t.jsxs(n.li,{children:[`Store the `,t.jsx(n.strong,{children:`key in the node`}),` so eviction can clean the map.`]}),`
`,t.jsxs(n.li,{children:[`Treat `,t.jsx(n.code,{children:`get`}),` as a mutation when choosing locks.`]}),`
`,t.jsxs(n.li,{children:[`Inject a `,t.jsx(n.strong,{children:`Clock`}),` for TTL so tests do not sleep.`]}),`
`,t.jsx(n.li,{children:`Test: capacity 1, updating an existing key, getting a missing key, eviction order after mixed gets and puts.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`Why do you need both a hash map and a doubly linked list?`,children:t.jsxs(n.p,{children:[`The map gives O(1) lookup from key to node, but has no notion of order. The list keeps recency order and lets you move or remove a node in O(1), but finding a node in a list is O(n). Together: the map finds the node, the list reorders it. It must be `,t.jsx(n.strong,{children:`doubly`}),` linked because unlinking a node needs its predecessor, and the node must store its `,t.jsx(n.strong,{children:`key`}),` so evicting the tail can also delete the map entry.`]})}),`
`,t.jsx(o,{q:`Can you protect get with a read lock and put with a write lock?`,children:t.jsxs(n.p,{children:[`No. In an LRU cache `,t.jsx(n.code,{children:`get`}),` `,t.jsx(n.strong,{children:`moves the node to the front`}),`, which rewrites `,t.jsx(n.code,{children:`prev`}),` and `,t.jsx(n.code,{children:`next`}),` pointers. Two threads holding the read lock would modify the list concurrently and corrupt it. Both operations need exclusive access (a single lock), or you need a design where reads only record the access in a buffer and a single thread applies reorderings later, as Caffeine does.`]})}),`
`,t.jsx(o,{q:`How would you implement it with LinkedHashMap?`,children:t.jsxs(n.p,{children:[`Extend `,t.jsx(n.code,{children:`LinkedHashMap`}),` and call the constructor with `,t.jsx(n.code,{children:`accessOrder = true`}),` so every `,t.jsx(n.code,{children:`get`}),` moves the entry to the end. Override `,t.jsx(n.code,{children:`removeEldestEntry`}),` to return `,t.jsx(n.code,{children:`size() > capacity`}),`; the map calls it after each `,t.jsx(n.code,{children:`put`}),` and removes the eldest entry when it returns true. It is about ten lines and has the same O(1) behaviour, but it is not thread-safe.`]})}),`
`,t.jsx(o,{q:`How would you add a TTL per entry?`,children:t.jsxs(n.p,{children:[`Store `,t.jsx(n.code,{children:`expiresAt`}),` in each node and inject a `,t.jsx(n.code,{children:`Clock`}),`. On `,t.jsx(n.code,{children:`get`}),`, if the entry has expired, remove it from list and map and report a miss (lazy expiry). Because unread expired entries would otherwise occupy space, add active cleanup: a scheduled task that walks from the tail, or a min-heap or timer wheel keyed by expiry. Eviction still follows LRU when the cache is full of live entries.`]})}),`
`,t.jsx(o,{q:`How does LFU differ, and how do you make it O(1)?`,children:t.jsxs(n.p,{children:[`LFU evicts the key with the fewest accesses instead of the oldest access. For O(1): a map from key to (value, frequency), a map from frequency to an insertion-ordered set of keys, and a `,t.jsx(n.code,{children:`minFreq`}),` variable. Access moves a key from bucket f to f + 1 and bumps `,t.jsx(n.code,{children:`minFreq`}),` if the old bucket was the minimum and became empty. A new key goes into bucket 1 and resets `,t.jsx(n.code,{children:`minFreq`}),` to 1. Evict the oldest key in the `,t.jsx(n.code,{children:`minFreq`}),` bucket. Mention `,t.jsx(n.strong,{children:`decay`}),` or aging, otherwise once-popular keys never leave.`]})}),`
`,t.jsxs(o,{q:`How would you scale this cache to many threads or many machines?`,children:[t.jsxs(n.p,{children:[`On one machine: `,t.jsx(n.strong,{children:`lock striping`}),`. Split into N segments by key hash, each with its own LRU and lock; contention drops roughly N times, at the cost of LRU being per segment. Or use Caffeine, which buffers read events and gets near lock-free reads.`]}),t.jsxs(n.p,{children:[`Across machines: partition keys with `,t.jsx(n.strong,{children:`consistent hashing`}),` so each node owns a slice and runs a local LRU (this is how Memcached clusters work), or use Redis with `,t.jsx(n.code,{children:`maxmemory-policy allkeys-lru`}),`. Add replication if losing a node's cache would overload the database.`]})]}),`
`,t.jsx(o,{q:`What edge cases would you test?`,children:t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Capacity 1: every new key evicts the previous one.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`put`}),` of an existing key updates the value, moves it to the front and does `,t.jsx(n.strong,{children:`not`}),` evict.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`get`}),` of a missing key returns empty and does not change order.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.code,{children:`get`}),` saves a key from eviction (get 1, then insert, then key 2 is evicted, not 1).`]}),`
`,t.jsx(n.li,{children:`Null keys or values: reject or document.`}),`
`,t.jsx(n.li,{children:`Capacity zero or negative: constructor throws.`}),`
`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`LRU = `,t.jsx(n.strong,{children:`HashMap for lookup + doubly linked list for recency`}),`, both O(1). Move to front on every access, evict from the tail, keep the key inside the node and use sentinels. Remember that `,t.jsx(n.code,{children:`get`}),` mutates, so it needs the same lock as `,t.jsx(n.code,{children:`put`}),`; mention `,t.jsx(n.code,{children:`LinkedHashMap`}),`, TTL with an injected clock, LFU with frequency buckets, and Caffeine for production.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};