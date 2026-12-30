import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Concurrency for LLD`,summary:`Threads, locks, atomics, visibility, deadlocks, queues, thread pools and virtual threads: the concurrency toolkit every machine-coding round expects.`,level:`Intermediate`,tags:[`LLD`,`concurrency`,`threads`,`locks`,`CAS`,`volatile`,`deadlock`,`ExecutorService`,`virtual threads`,`Java`],order:4};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Compare:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`Compare`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Almost every LLD question (parking lot, booking system, rate limiter, cache) ends with "now make it thread-safe". You need to spot the `,t.jsx(n.strong,{children:`shared mutable state`}),`, name the `,t.jsx(n.strong,{children:`race`}),` (check-then-act, read-modify-write), and pick the lightest tool that fixes it: `,t.jsx(n.strong,{children:`immutability`}),`, `,t.jsx(n.strong,{children:`atomics and CAS`}),`, `,t.jsx(n.strong,{children:`locks`}),`, or `,t.jsx(n.strong,{children:`concurrent collections`}),`. Then avoid `,t.jsx(n.strong,{children:`deadlocks`}),`, bound your `,t.jsx(n.strong,{children:`thread pools`}),` and know where `,t.jsx(n.strong,{children:`virtual threads`}),` (Java 21) change the picture.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Concurrency`}),` is structuring a program so several tasks make progress in overlapping time. `,t.jsx(n.strong,{children:`Parallelism`}),` is actually running them at the same instant on several cores. A web server handling 1,000 requests on 8 cores is concurrent and parallel; a single-core event loop is concurrent but not parallel.`]}),`
`,t.jsxs(n.p,{children:[`In LLD interviews, concurrency means one thing in practice: `,t.jsx(n.strong,{children:`several threads touching the same objects`}),`, and your design must stay correct when they do.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements-what-the-interviewer-checks`,children:`Step 1: Requirements (what the interviewer checks)`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`You can `,t.jsx(n.strong,{children:`identify shared mutable state`}),` in your design (spot occupancy, seat count, cache map, token count).`]}),`
`,t.jsxs(n.li,{children:[`You can `,t.jsx(n.strong,{children:`name the race`}),`: lost update, check-then-act, or stale read.`]}),`
`,t.jsxs(n.li,{children:[`You pick a `,t.jsx(n.strong,{children:`correct and proportionate fix`}),` and can say what it costs (contention, latency, complexity).`]}),`
`,t.jsxs(n.li,{children:[`You know how to run work in the background `,t.jsx(n.strong,{children:`safely`}),`: bounded pools, queues, timeouts, shutdown.`]}),`
`,t.jsxs(n.li,{children:[`You know what changes when state moves `,t.jsx(n.strong,{children:`out of one JVM`}),` (database, Redis), because locks no longer help.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-building-blocks`,children:`Step 2: Building blocks`}),`
`,t.jsx(n.h3,{id:`threads-vs-processes`,children:`Threads vs processes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Process`}),t.jsx(n.th,{children:`Platform thread`}),t.jsx(n.th,{children:`Virtual thread (Java 21)`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Memory`}),t.jsx(n.td,{children:`Own address space`}),t.jsx(n.td,{children:`Shares the process heap`}),t.jsx(n.td,{children:`Shares the heap; stack lives on the heap`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cost to create`}),t.jsx(n.td,{children:`High (fork, page tables)`}),t.jsx(n.td,{children:`About 1 MB stack, OS scheduled`}),t.jsx(n.td,{children:`A few hundred bytes to KBs, JVM scheduled`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Communication`}),t.jsx(n.td,{children:`IPC: pipes, sockets, shared memory`}),t.jsx(n.td,{children:`Shared objects (needs synchronisation)`}),t.jsx(n.td,{children:`Same as platform threads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Failure isolation`}),t.jsx(n.td,{children:`A crash stays inside the process`}),t.jsx(n.td,{children:`One bad thread can corrupt shared state`}),t.jsx(n.td,{children:`Same as platform threads`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical count`}),t.jsx(n.td,{children:`Tens`}),t.jsx(n.td,{children:`Hundreds to a few thousand`}),t.jsx(n.td,{children:`Millions`})]})]})]}),`
`,t.jsx(n.p,{children:`Threads are cheaper and share memory, which is exactly why they are dangerous: two threads can read and write the same field.`}),`
`,t.jsx(n.h3,{id:`the-two-kinds-of-race`,children:`The two kinds of race`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Read-modify-write`}),`: `,t.jsx(n.code,{children:`count++`}),` is really read, add one, write. Two threads both read 5 and both write 6. One increment is lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Check-then-act`}),`: `,t.jsx(n.code,{children:`if (seat.isFree()) seat.book(user)`}),`. Both threads see free, both book. The check is stale by the time you act.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`visibility`,children:`Visibility`}),`
`,t.jsxs(n.p,{children:[`Even without a race on the same step, one thread may `,t.jsx(n.strong,{children:`not see`}),` another thread's write. CPUs cache values in registers and core caches, and the JIT may reorder or hoist reads. The Java Memory Model only guarantees visibility across a `,t.jsx(n.strong,{children:`happens-before`}),` edge: unlocking a monitor, writing a `,t.jsx(n.code,{children:`volatile`}),`, starting or joining a thread, or completing a `,t.jsx(n.code,{children:`Future`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-3-the-toolkit-as-a-class-diagram`,children:`Step 3: The toolkit as a class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The java.util.concurrent types you will reach for most often
classDiagram
  direction TB
  class Lock {
    <<interface>>
    +lock()
    +tryLock(long, TimeUnit) boolean
    +unlock()
  }
  class ReentrantLock
  class ReadWriteLock {
    <<interface>>
    +readLock() Lock
    +writeLock() Lock
  }
  class ReentrantReadWriteLock
  class AtomicInteger {
    +get() int
    +compareAndSet(int, int) boolean
    +incrementAndGet() int
  }
  class BlockingQueue~E~ {
    <<interface>>
    +put(E)
    +take() E
    +offer(E, long, TimeUnit) boolean
  }
  class ArrayBlockingQueue~E~
  class ExecutorService {
    <<interface>>
    +submit(Callable) Future
    +shutdown()
    +close()
  }
  class ThreadPoolExecutor
  class CompletableFuture~T~ {
    +supplyAsync(Supplier, Executor)$
    +thenCombine(other, fn)
    +orTimeout(long, TimeUnit)
    +join() T
  }
  Lock <|.. ReentrantLock
  ReadWriteLock <|.. ReentrantReadWriteLock
  ReentrantReadWriteLock ..> Lock : provides two
  BlockingQueue <|.. ArrayBlockingQueue
  ExecutorService <|.. ThreadPoolExecutor
  ThreadPoolExecutor --> BlockingQueue : work queue
  ExecutorService ..> CompletableFuture : runs stages
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Java thread lifecycle (Thread.State)
stateDiagram-v2
  [*] --> NEW
  NEW --> RUNNABLE: start()
  RUNNABLE --> BLOCKED: waiting for a monitor
  BLOCKED --> RUNNABLE: monitor acquired
  RUNNABLE --> WAITING: wait() / join() / park()
  WAITING --> RUNNABLE: notify() / unpark()
  RUNNABLE --> TIMED_WAITING: sleep(ms) / wait(ms)
  TIMED_WAITING --> RUNNABLE: timeout or notify
  RUNNABLE --> TERMINATED: run() returns
  TERMINATED --> [*]
`})}),`
`,t.jsx(n.h2,{id:`step-4-key-flows`,children:`Step 4: Key flows`}),`
`,t.jsx(n.h3,{id:`a-lost-update-step-by-step`,children:`A lost update, step by step`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Two threads run count++ at the same time: one update vanishes
sequenceDiagram
  participant T1 as Thread 1
  participant M as count field
  participant T2 as Thread 2
  T1->>M: read count = 5
  T2->>M: read count = 5
  T1->>T1: compute 5 + 1
  T2->>T2: compute 5 + 1
  T1->>M: write 6
  T2->>M: write 6
  Note over M: expected 7, got 6
`})}),`
`,t.jsx(n.h3,{id:`two-threads-booking-the-last-seat`,children:`Two threads booking the last seat`}),`
`,t.jsx(n.p,{children:`The same problem in a booking system, first broken, then fixed with compare-and-set in memory and with an optimistic lock in the database.`}),`
`,t.jsx(s,{title:`Last seat: race, then CAS and optimistic locking`,height:340,nodes:[{id:`a`,label:`Thread A`,sub:`user Asha`,x:12,y:22,kind:`client`},{id:`b`,label:`Thread B`,sub:`user Ben`,x:12,y:78,kind:`client`},{id:`seat`,label:`Seat 14C`,sub:`AtomicReference`,x:50,y:50,kind:`cache`},{id:`db`,label:`seats table`,sub:`version column`,x:86,y:50,kind:`db`}],steps:[{from:`a`,to:`seat`,label:`isFree() → true`,detail:`Broken version. Thread A checks the seat and sees it free.`},{from:`b`,to:`seat`,label:`isFree() → true`,tone:`warn`,detail:`Thread B checks a moment later, before A has written anything. It also sees free.`},{from:`a`,to:`seat`,label:`holder = Asha`,detail:`A acts on its check and writes itself as holder.`},{from:`b`,to:`seat`,label:`holder = Ben (overwrites)`,tone:`bad`,detail:`B acts on its stale check and overwrites A. Both users were told they got the seat: a classic check-then-act race.`},{from:`a`,to:`seat`,label:`compareAndSet(null, Asha)`,detail:`Fixed version. Check and write become one atomic CPU instruction: set the holder only if it is still null.`},{from:`seat`,to:`a`,label:`true`,tone:`ok`,detail:`A wins. The seat now holds Asha.`},{from:`b`,to:`seat`,label:`compareAndSet(null, Ben)`,detail:`B tries the same atomic operation.`},{from:`seat`,to:`b`,label:`false → sold out`,tone:`bad`,detail:`The expected value null no longer matches, so the CAS fails. B tells Ben the seat is gone. No lock was ever taken.`},{from:`a`,to:`db`,label:`UPDATE … WHERE version = 7`,detail:`Across many app servers an in-memory CAS is not enough. The same idea in SQL: update only if the row version is unchanged.`},{from:`db`,to:`a`,label:`1 row updated (B gets 0)`,tone:`ok`,detail:`Exactly one request sees one affected row. The other sees zero rows and retries or fails. That is optimistic locking.`}]}),`
`,t.jsx(n.h2,{id:`step-5-patterns-and-idioms`,children:`Step 5: Patterns and idioms`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`What it is`}),t.jsx(n.th,{children:`Use when`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Immutability`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`record`}),`s and final fields, no setters`]}),t.jsx(n.td,{children:`Value objects (Money, Ticket). Immutable objects are thread-safe for free`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Thread confinement`}),t.jsx(n.td,{children:`Only one thread ever touches the object`}),t.jsxs(n.td,{children:[`Per-request objects, `,t.jsx(n.code,{children:`ThreadLocal`}),`, actor-style owners`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Monitor object`}),t.jsxs(n.td,{children:[`All access through `,t.jsx(n.code,{children:`synchronized`}),` methods of one object`]}),t.jsx(n.td,{children:`Small objects with simple invariants`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Producer-consumer`}),t.jsxs(n.td,{children:[`Producers `,t.jsx(n.code,{children:`put`}),` into a bounded queue, consumers `,t.jsx(n.code,{children:`take`})]}),t.jsx(n.td,{children:`Decoupling rates, background jobs, backpressure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Thread pool`}),t.jsx(n.td,{children:`Fixed set of workers pulling from a queue`}),t.jsx(n.td,{children:`Reusing threads, capping concurrency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Optimistic concurrency`}),t.jsx(n.td,{children:`Read version, write only if unchanged, retry`}),t.jsx(n.td,{children:`Low contention; distributed state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Actor / single writer`}),t.jsx(n.td,{children:`One thread owns the state; others send messages`}),t.jsx(n.td,{children:`Elevator car, order book, game loop`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-core-code`,children:`Step 6: Core code`}),`
`,t.jsx(n.h3,{id:`mutual-exclusion-synchronized-and-reentrantlock`,children:`Mutual exclusion: synchronized and ReentrantLock`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class Counter {
    private int count;
    void incrementBroken() { count++; }              // read, add, write: not atomic
    synchronized void increment() { count++; }       // one thread at a time; also gives visibility
    synchronized int get() { return count; }         // reads must be synchronized too
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class Account {
    private final ReentrantLock lock = new ReentrantLock();
    private long balanceCents;

    boolean withdraw(long cents) throws InterruptedException {
        if (!lock.tryLock(100, TimeUnit.MILLISECONDS)) return false;   // give up instead of waiting forever
        try {
            if (balanceCents < cents) return false;
            balanceCents -= cents;
            return true;
        } finally {
            lock.unlock();                                              // always in finally
        }
    }
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`ReentrantLock`}),` adds what `,t.jsx(n.code,{children:`synchronized`}),` lacks: `,t.jsx(n.code,{children:`tryLock`}),` with timeout, interruptible waits, optional fairness and several `,t.jsx(n.code,{children:`Condition`}),` objects. Use `,t.jsx(n.code,{children:`synchronized`}),` by default; reach for `,t.jsx(n.code,{children:`ReentrantLock`}),` when you need one of those.`]}),`
`,t.jsx(n.h3,{id:`many-readers-few-writers-readwritelock`,children:`Many readers, few writers: ReadWriteLock`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class RouteTable {
    private final ReadWriteLock rw = new ReentrantReadWriteLock();
    private final Map<String, String> routes = new HashMap<>();

    String lookup(String path) {
        rw.readLock().lock();
        try { return routes.get(path); } finally { rw.readLock().unlock(); }
    }

    void update(String path, String target) {
        rw.writeLock().lock();
        try { routes.put(path, target); } finally { rw.writeLock().unlock(); }
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Readers run in parallel; a writer waits for all readers to leave. It only pays off when reads clearly dominate and the read section is not trivial. For simple maps, `,t.jsx(n.code,{children:`ConcurrentHashMap`}),` is usually faster.`]}),`
`,t.jsx(n.h3,{id:`atomics-and-cas`,children:`Atomics and CAS`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class SeatInventory {
    private final AtomicInteger seatsLeft;
    SeatInventory(int seats) { this.seatsLeft = new AtomicInteger(seats); }

    boolean book() {
        while (true) {
            int current = seatsLeft.get();
            if (current == 0) return false;                           // sold out
            if (seatsLeft.compareAndSet(current, current - 1)) return true;
            // another thread changed it first: loop and re-read
        }
    }
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`CAS`}),` (compare-and-set) says: "write the new value only if the field still holds what I last read". It is a single hardware instruction, so it never blocks. Under heavy contention the retry loop spins, which is why `,t.jsx(n.code,{children:`LongAdder`}),` (striped counters) beats `,t.jsx(n.code,{children:`AtomicLong`}),` for hot counters such as metrics.`]}),`
`,t.jsx(n.h3,{id:`visibility-volatile`,children:`Visibility: volatile`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class Poller implements Runnable {
    private volatile boolean running = true;        // without volatile the loop may never see false

    public void run() { while (running) poll(); }
    void stop()       { running = false; }
}
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`volatile`}),` guarantees `,t.jsx(n.strong,{children:`visibility and ordering`}),`, not atomicity. `,t.jsx(n.code,{children:`volatile int count; count++`}),` is still a race. Use it for flags and for safely publishing an immutable object reference.`]}),`
`,t.jsx(n.h3,{id:`deadlock-and-how-to-prevent-it`,children:`Deadlock and how to prevent it`}),`
`,t.jsxs(n.p,{children:[`A deadlock needs all four `,t.jsx(n.strong,{children:`Coffman conditions`}),` at once: mutual exclusion, hold and wait, no preemption, circular wait. Break any one and deadlock is impossible. The usual fix is to break `,t.jsx(n.strong,{children:`circular wait`}),` with a global lock order:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`void transfer(Account from, Account to, long cents) {
    Account first  = from.id() < to.id() ? from : to;   // always lock the lower id first
    Account second = first == from ? to : from;
    synchronized (first) {
        synchronized (second) {
            from.debit(cents);
            to.credit(cents);
        }
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Other options: `,t.jsx(n.code,{children:`tryLock`}),` with timeout and back off (breaks hold and wait), a single coarse lock, or avoid holding a lock while calling foreign code (listeners, network).`]}),`
`,t.jsx(n.h3,{id:`producer-consumer-with-blockingqueue`,children:`Producer-consumer with BlockingQueue`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`BlockingQueue<Order> queue = new ArrayBlockingQueue<>(1_000);   // bounded = backpressure

Runnable producer = () -> {
    for (Order o : incomingOrders()) queue.put(o);              // blocks when full
};

Runnable consumer = () -> {
    while (!Thread.currentThread().isInterrupted()) {
        Order o = queue.take();                                 // blocks when empty
        process(o);
    }
};
`})}),`
`,t.jsxs(n.p,{children:[`(`,t.jsx(n.code,{children:`put`}),` and `,t.jsx(n.code,{children:`take`}),` throw `,t.jsx(n.code,{children:`InterruptedException`}),`; handle it by restoring the interrupt flag and exiting.)`]}),`
`,t.jsx(n.h3,{id:`thread-pools-and-executorservice`,children:`Thread pools and ExecutorService`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`ExecutorService pool = new ThreadPoolExecutor(
    8, 8, 0L, TimeUnit.MILLISECONDS,
    new ArrayBlockingQueue<>(500),                   // bounded work queue
    new ThreadPoolExecutor.CallerRunsPolicy());      // when full, slow the caller down

Future<Report> f = pool.submit(() -> buildReport(accountId));
Report r = f.get(2, TimeUnit.SECONDS);               // never wait without a timeout

pool.shutdown();
pool.awaitTermination(10, TimeUnit.SECONDS);
`})}),`
`,t.jsxs(n.p,{children:[`Avoid `,t.jsx(n.code,{children:`Executors.newFixedThreadPool`}),` and `,t.jsx(n.code,{children:`newCachedThreadPool`}),` in production code reviews: the first has an `,t.jsx(n.strong,{children:`unbounded queue`}),` (memory grows forever under load), the second creates `,t.jsx(n.strong,{children:`unbounded threads`}),`.`]}),`
`,t.jsx(n.h3,{id:`composing-async-work-completablefuture`,children:`Composing async work: CompletableFuture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`CompletableFuture<User> user =
    CompletableFuture.supplyAsync(() -> userClient.get(id), ioPool);
CompletableFuture<List<Order>> orders =
    CompletableFuture.supplyAsync(() -> orderClient.recent(id), ioPool);

Profile profile = user.thenCombine(orders, Profile::new)     // run both in parallel, then merge
    .orTimeout(500, TimeUnit.MILLISECONDS)
    .exceptionally(ex -> Profile.empty(id))                  // fallback on error or timeout
    .join();
`})}),`
`,t.jsxs(n.p,{children:[`Pass your own executor. Without it, stages run on the shared `,t.jsx(n.code,{children:`ForkJoinPool.commonPool()`}),`, and a blocking call there starves everything else.`]}),`
`,t.jsx(n.h3,{id:`virtual-threads-java-21`,children:`Virtual threads (Java 21)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`try (ExecutorService exec = Executors.newVirtualThreadPerTaskExecutor()) {
    for (String url : urls) {
        exec.submit(() -> httpClient.send(request(url), BodyHandlers.ofString()));
    }
}   // close() waits for all tasks to finish
`})}),`
`,t.jsxs(n.p,{children:[`A virtual thread `,t.jsx(n.strong,{children:`unmounts`}),` from its carrier OS thread whenever it blocks on I/O, so you can write simple blocking code and still run a million concurrent tasks. Rules of thumb: one virtual thread per task, never pool them, and limit access to scarce resources (a DB with 50 connections) with a `,t.jsx(n.code,{children:`Semaphore`}),`, not with pool size. They help `,t.jsx(n.strong,{children:`I/O-bound`}),` work; CPU-bound work still needs about one thread per core.`]}),`
`,t.jsx(n.h3,{id:`concurrenthashmap-use-the-atomic-methods`,children:`ConcurrentHashMap: use the atomic methods`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
hits.computeIfAbsent(path, k -> new LongAdder()).increment();   // atomic create + increment

if (!sessions.containsKey(id)) sessions.put(id, s);   // race: two calls, not atomic
sessions.putIfAbsent(id, s);                          // atomic

wordCounts.merge(word, 1, Integer::sum);              // atomic read-modify-write
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`ConcurrentHashMap`}),` locks per bin, so different keys rarely contend, and reads take no lock at all. Keep the lambdas passed to `,t.jsx(n.code,{children:`compute`}),` short and side-effect free: they run while the bin is locked.`]}),`
`,t.jsx(n.h2,{id:`step-7-choosing-the-right-tool`,children:`Step 7: Choosing the right tool`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Situation`}),t.jsx(n.th,{children:`Reach for`}),t.jsx(n.th,{children:`Why not something heavier`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Shared value object`}),t.jsxs(n.td,{children:[`Immutability (`,t.jsx(n.code,{children:`record`}),`)`]}),t.jsx(n.td,{children:`No locks needed at all`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`One counter or reference`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`AtomicInteger`}),`, `,t.jsx(n.code,{children:`AtomicReference`}),`, `,t.jsx(n.code,{children:`LongAdder`})]}),t.jsx(n.td,{children:`Lock-free, no blocking`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Invariant across several fields`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`synchronized`}),` or `,t.jsx(n.code,{children:`ReentrantLock`})]}),t.jsx(n.td,{children:`Atomics cannot update two fields together`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Read-heavy shared map`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ConcurrentHashMap`})}),t.jsx(n.td,{children:`Per-bin locking beats one big lock`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hand work to other threads`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`BlockingQueue`}),` + `,t.jsx(n.code,{children:`ExecutorService`})]}),t.jsx(n.td,{children:`Built-in blocking and backpressure`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fan out I/O calls`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`CompletableFuture`}),` or virtual threads`]}),t.jsx(n.td,{children:`Parallel waits without callback spaghetti`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State shared across servers`}),t.jsx(n.td,{children:`DB conditional update, Redis Lua, distributed lock`}),t.jsx(n.td,{children:`In-JVM locks do not cross processes`})]})]})]}),`
`,t.jsx(i,{items:[{title:`Pessimistic locking`,tagline:`Lock first, then work`,points:["`synchronized`, `ReentrantLock`, `SELECT … FOR UPDATE`",`No wasted work, simple reasoning`,`Threads block; risk of deadlock`,`Best under high contention`]},{title:`Optimistic concurrency`,tagline:`Work first, verify at write`,points:[`CAS, version columns, ETags`,`Never blocks; scales with readers`,`Retries waste work when contention is high`,`Best when conflicts are rare`]}]}),`
`,t.jsx(n.h2,{id:`step-8-extensions`,children:`Step 8: Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured concurrency`}),`: treat a group of subtasks as one unit that succeeds, fails or is cancelled together (`,t.jsx(n.code,{children:`StructuredTaskScope`}),`, preview in recent JDKs).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoped values`}),`: an immutable, cheaper replacement for `,t.jsx(n.code,{children:`ThreadLocal`}),` that works well with millions of virtual threads.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed locks`}),`: Redis `,t.jsx(n.code,{children:`SET key value NX PX 30000`}),` with a fencing token, or ZooKeeper / etcd leases, when several services share a resource.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock-free data structures`}),`: `,t.jsx(n.code,{children:`ConcurrentLinkedQueue`}),`, `,t.jsx(n.code,{children:`ConcurrentSkipListMap`}),`, disruptor-style ring buffers for very low latency.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual threads`}),` (final in Java 21) make thread-per-request cheap again. Java 24 removed the main pitfall: `,t.jsx(n.code,{children:`synchronized`}),` blocks no longer `,t.jsx(n.strong,{children:`pin`}),` a virtual thread to its carrier, so old code with monitors scales properly.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scoped values`}),` were finalised in Java 25, and `,t.jsx(n.strong,{children:`structured concurrency`}),` keeps maturing as a preview API, so fan-out code can cancel siblings automatically on failure.`]}),`
`,t.jsx(n.li,{children:`Frameworks (Spring Boot, Helidon, Quarkus) can now run request handling on virtual threads with one config switch, which moves the bottleneck from thread count to downstream limits such as DB connections.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`shared kitchen`}),`. Cooks are threads, the fridge is shared memory. Two cooks both seeing one egg left and both planning an omelette is check-then-act. A lock is a key to the fridge: safe, but cooks queue. CAS is grabbing the egg only if it is still there, and picking something else if not. A deadlock is two cooks each holding the pan the other one needs. A thread pool is a fixed kitchen staff working through an order rail (the blocking queue).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(o,{q:`What is the difference between synchronized and ReentrantLock?`,children:[t.jsx(n.p,{children:`Both give mutual exclusion and the same memory visibility guarantees, and both are reentrant (the same thread can lock again).`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`synchronized`}),` is a language keyword: block-structured, released automatically even on exceptions, impossible to forget to unlock.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`ReentrantLock`}),` is a class: you must `,t.jsx(n.code,{children:`unlock()`}),` in `,t.jsx(n.code,{children:`finally`}),`, but you gain `,t.jsx(n.code,{children:`tryLock()`}),` with a timeout, `,t.jsx(n.code,{children:`lockInterruptibly()`}),`, optional fairness and multiple `,t.jsx(n.code,{children:`Condition`}),` queues.`]}),`
`]}),t.jsxs(n.p,{children:[`Default to `,t.jsx(n.code,{children:`synchronized`}),`. Choose `,t.jsx(n.code,{children:`ReentrantLock`}),` when you need timeouts (to avoid deadlocks), interruptibility or several wait conditions, such as separate notFull and notEmpty conditions in a bounded buffer.`]})]}),`
`,t.jsx(o,{q:`What does volatile guarantee, and why does volatile count++ still break?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`volatile`}),` guarantees that every read sees the latest write by any thread, and it stops the compiler and CPU from reordering memory operations around it. It does `,t.jsx(n.strong,{children:`not`}),` make compound actions atomic. `,t.jsx(n.code,{children:`count++`}),` is a read, an add and a write; two threads can both read 5 and both write 6. Use `,t.jsx(n.code,{children:`AtomicInteger.incrementAndGet()`}),`, `,t.jsx(n.code,{children:`LongAdder`}),`, or a lock for that. Good uses of `,t.jsx(n.code,{children:`volatile`}),`: a stop flag, or publishing a reference to an immutable object.`]})}),`
`,t.jsxs(o,{q:`What is CAS, and what is the ABA problem?`,children:[t.jsx(n.p,{children:`Compare-and-set atomically writes a new value only if the current value equals an expected value; it returns whether it succeeded. Lock-free algorithms read, compute, then CAS and retry on failure.`}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`ABA`}),`: a thread reads A, another thread changes it to B and back to A, and the first thread's CAS succeeds even though the state changed in between. It matters for pointer-based structures (a node freed and reused). Fix it with a version stamp alongside the value: `,t.jsx(n.code,{children:`AtomicStampedReference`}),`, or a version column in the database.`]})]}),`
`,t.jsxs(o,{q:`What are the conditions for deadlock, and how do you prevent it in a design?`,children:[t.jsxs(n.p,{children:[`All four must hold: `,t.jsx(n.strong,{children:`mutual exclusion`}),`, `,t.jsx(n.strong,{children:`hold and wait`}),`, `,t.jsx(n.strong,{children:`no preemption`}),` and `,t.jsx(n.strong,{children:`circular wait`}),`. Prevention breaks one:`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lock ordering`}),` (break circular wait): always acquire locks in a global order, for example by account id.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`tryLock with timeout`}),` (break hold and wait): release everything and retry with backoff if you cannot get the second lock.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coarser lock or single owner`}),`: one lock or one thread owns the state.`]}),`
`,t.jsx(n.li,{children:`Never call out to unknown code (listeners, remote services) while holding a lock.`}),`
`]}),t.jsxs(n.p,{children:[`Detect in production with thread dumps (`,t.jsx(n.code,{children:`jstack`}),`), which report found deadlocks.`]})]}),`
`,t.jsxs(o,{q:`How would you size a thread pool?`,children:[t.jsx(n.p,{children:`It depends on what the tasks do:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CPU-bound`}),`: about the number of cores (`,t.jsx(n.code,{children:`Runtime.getRuntime().availableProcessors()`}),`), maybe plus one.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`I/O-bound`}),`: cores × (1 + wait time / compute time). A task that waits 90 ms and computes 10 ms on 8 cores gives about 80 threads.`]}),`
`]}),t.jsxs(n.p,{children:[`Always use a `,t.jsx(n.strong,{children:`bounded queue`}),` and an explicit `,t.jsx(n.strong,{children:`rejection policy`}),` so overload is visible instead of becoming an out-of-memory error. Keep separate pools for different workloads (bulkheads) so slow calls to one dependency cannot starve the rest. With Java 21, I/O-bound work is often better on virtual threads with a `,t.jsx(n.code,{children:`Semaphore`}),` guarding the scarce resource.`]})]}),`
`,t.jsxs(o,{q:`When would you use virtual threads, and when not?`,children:[t.jsxs(n.p,{children:[`Use them for `,t.jsx(n.strong,{children:`high-concurrency, I/O-bound`}),` work: request handlers, calling several services, database or file I/O. They let you keep simple blocking code instead of reactive pipelines.`]}),t.jsxs(n.p,{children:[`They do not help `,t.jsx(n.strong,{children:`CPU-bound`}),` work (still limited by cores), and they should not be pooled. Watch for limits that move elsewhere: a million virtual threads can still exhaust a 50-connection DB pool, so guard with a `,t.jsx(n.code,{children:`Semaphore`}),`. Avoid heavy `,t.jsx(n.code,{children:`ThreadLocal`}),` caches per thread; prefer scoped values. On Java 21 to 23, long blocking inside `,t.jsx(n.code,{children:`synchronized`}),` pinned the carrier thread; Java 24 fixed that.`]})]}),`
`,t.jsx(o,{q:`Is ConcurrentHashMap enough to make my class thread-safe?`,children:t.jsxs(n.p,{children:[`Only if every invariant lives inside a `,t.jsx(n.strong,{children:`single atomic map operation`}),`. Each call is thread-safe, but a sequence of calls is not: `,t.jsx(n.code,{children:`if (!map.containsKey(k)) map.put(k, v)`}),` is still a race. Use the atomic compound methods (`,t.jsx(n.code,{children:`putIfAbsent`}),`, `,t.jsx(n.code,{children:`computeIfAbsent`}),`, `,t.jsx(n.code,{children:`compute`}),`, `,t.jsx(n.code,{children:`merge`}),`). If an invariant spans two maps or a map plus a counter (for example an LRU map plus a linked list), you need a lock around both, or a different design.`]})}),`
`,t.jsxs(o,{q:`How do you prevent double booking when the app runs on several servers?`,children:[t.jsx(n.p,{children:`In-memory locks and CAS only protect one JVM. Push the atomic step to the shared store:`}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conditional update`}),`: `,t.jsx(n.code,{children:`UPDATE seats SET holder = ? WHERE id = ? AND holder IS NULL`}),` and check that exactly one row changed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Optimistic locking`}),`: a version column; JPA `,t.jsx(n.code,{children:`@Version`}),` does this for you.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Unique constraint`}),`: a unique index on (show_id, seat_id) in the bookings table; the second insert fails.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Short hold with expiry`}),`: Redis `,t.jsx(n.code,{children:`SET seat:14C user NX EX 300`}),` while the user pays, then confirm in the database.`]}),`
`]}),t.jsx(n.p,{children:`Add an idempotency key per request so client retries do not create a second booking.`})]}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Find the `,t.jsx(n.strong,{children:`shared mutable state`}),`, name the race (`,t.jsx(n.strong,{children:`read-modify-write`}),` or `,t.jsx(n.strong,{children:`check-then-act`}),`), and use the lightest fix: immutability, then atomics and CAS, then locks, then concurrent collections and queues. Bound every pool and queue, order your locks to avoid deadlock, use virtual threads for I/O-heavy work, and move the atomic step into the database once state spans more than one server.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};