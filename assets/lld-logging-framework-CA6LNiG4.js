import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Logging Framework`,summary:`Log levels, a hierarchical logger tree, appenders and layouts, filters as a chain of responsibility, an async appender with a bounded queue, thread safety and configuration.`,level:`Intermediate`,tags:[`LLD`,`logging`,`log4j`,`logback`,`Chain of Responsibility`,`Strategy`,`Observer`,`async`,`bounded queue`,`machine coding`],order:10};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`A logging framework is a pipeline: `,t.jsx(n.strong,{children:`Logger`}),` (named, in a dot-separated hierarchy, with an effective `,t.jsx(n.strong,{children:`Level`}),`) creates an immutable `,t.jsx(n.strong,{children:`LogEvent`}),`, passes it through `,t.jsx(n.strong,{children:`Filters`}),`, then hands it to each attached `,t.jsx(n.strong,{children:`Appender`}),`, which uses a `,t.jsx(n.strong,{children:`Layout`}),` to turn it into text or JSON and writes it to a destination. Appenders inherit up the tree (additivity), which is a `,t.jsx(n.strong,{children:`Chain of Responsibility`}),`. Make the level check nearly free, make events immutable, make appenders thread safe, and put slow I/O behind an `,t.jsx(n.strong,{children:`AsyncAppender`}),` with a bounded queue and an explicit policy for when it is full.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Design a library like Log4j, Logback or Python's `,t.jsx(n.code,{children:`logging`}),` that application code calls as `,t.jsx(n.code,{children:`log.info("order placed", orderId)`}),`. The library decides whether the message is enabled, formats it, and writes it to one or more destinations (console, file, rolling file, network). The interviewer is looking at `,t.jsx(n.strong,{children:`separation of concerns`}),` (what to log, how to format, where to write), `,t.jsx(n.strong,{children:`patterns`}),` (Chain of Responsibility, Strategy, Singleton, Factory, Observer), and `,t.jsx(n.strong,{children:`performance and concurrency`}),` under many threads.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Levels`}),`: TRACE, DEBUG, INFO, WARN, ERROR, FATAL, plus OFF. A message is logged only if its level is at or above the logger's effective level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Named loggers`}),` in a hierarchy: `,t.jsx(n.code,{children:`com.shop.payment`}),` is a child of `,t.jsx(n.code,{children:`com.shop`}),`, which is a child of the root logger. A logger without its own level inherits the nearest ancestor's level.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Appenders`}),` (destinations): console, file, rolling file, and a pluggable interface for others (socket, Kafka, cloud log service).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layouts`}),` (formatters): pattern layout such as `,t.jsx(n.code,{children:`%d [%t] %-5p %c - %m%n`}),`, JSON layout.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Filters`}),`: by level, by marker, by message content, or by rate.`]}),`
`,t.jsxs(n.li,{children:[`Multiple appenders per logger; `,t.jsx(n.strong,{children:`additivity`}),`: events also go to ancestor appenders unless turned off.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Context`}),`: thread name, timestamp, logger name, exception stack trace, and a per-thread `,t.jsx(n.strong,{children:`MDC`}),` map such as request id.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Configuration`}),` from a file or code, and change levels at runtime without restart.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Fast when disabled`}),`: a disabled `,t.jsx(n.code,{children:`debug`}),` call should cost a few nanoseconds and allocate nothing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Thread safe`}),`: many threads log concurrently; lines must never interleave inside one record.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Must not take the app down`}),`: an appender failure (disk full) is reported, not thrown to the caller.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bounded memory`}),`: async buffering never grows without limit.`]}),`
`,t.jsx(n.li,{children:`Extensible: new appenders, layouts and filters are new classes.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsxs(n.p,{children:[`Log shipping and indexing (ELK, Loki), log retention policies at the storage layer, and distributed tracing. Mention them as integrations. See `,t.jsx(n.a,{href:`#/architecture-ops/monitoring`,children:`Monitoring`}),` for the wider picture.`]}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Level`})}),t.jsx(n.td,{children:`Enum with an integer severity; comparison decides enablement`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LogEvent`})}),t.jsx(n.td,{children:`Immutable record: timestamp, level, logger name, thread, message, args, throwable, MDC snapshot`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Logger`})}),t.jsx(n.td,{children:`Named node in the tree: own level (optional), parent, appenders, additivity flag`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LoggerContext`})}),t.jsx(n.td,{children:`Registry and factory: creates loggers by name, wires parents, owns the root, holds configuration`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`LogManager`})}),t.jsxs(n.td,{children:[`Static entry point: `,t.jsx(n.code,{children:`LogManager.getLogger(MyClass.class)`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Appender`})}),t.jsxs(n.td,{children:[`Interface: `,t.jsx(n.code,{children:`append(LogEvent)`}),`; has a layout and filters; `,t.jsx(n.code,{children:`start`}),` and `,t.jsx(n.code,{children:`stop`})]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ConsoleAppender`}),`, `,t.jsx(n.code,{children:`FileAppender`}),`, `,t.jsx(n.code,{children:`RollingFileAppender`})]}),t.jsx(n.td,{children:`Concrete destinations`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`AsyncAppender`})}),t.jsx(n.td,{children:`Decorator around another appender; buffers events in a bounded queue on a background thread`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Layout`})}),t.jsxs(n.td,{children:[`Strategy: `,t.jsx(n.code,{children:`format(LogEvent)`}),` to string or bytes; `,t.jsx(n.code,{children:`PatternLayout`}),`, `,t.jsx(n.code,{children:`JsonLayout`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Filter`})}),t.jsx(n.td,{children:`Returns ACCEPT, DENY or NEUTRAL; chained`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`MDC`})}),t.jsx(n.td,{children:`Thread-local map of contextual key values`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Configurator`})}),t.jsx(n.td,{children:`Reads config and builds loggers, appenders and layouts`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Logger tree, appenders with layouts and filters, async decorator
classDiagram
  direction TB
  class LogManager {
    +getLogger(String) Logger$
  }
  class LoggerContext {
    -ConcurrentMap loggers
    -Logger root
    +getLogger(String) Logger
    +configure(Configuration)
  }
  class Logger {
    -String name
    -Logger parent
    -Level level
    -Level effective
    -CopyOnWriteArrayList~Appender~ appenders
    -boolean additive
    +isEnabled(Level) boolean
    +info(String, Object...)
    +log(Level, String, Throwable, Object...)
    -callAppenders(LogEvent)
  }
  class Level {
    <<enumeration>>
    TRACE
    DEBUG
    INFO
    WARN
    ERROR
    FATAL
    OFF
  }
  class LogEvent {
    <<record>>
    Instant time
    Level level
    String loggerName
    String thread
    String message
    Throwable error
    Map mdc
  }
  class Appender {
    <<interface>>
    +append(LogEvent)
    +start()
    +stop()
  }
  class AbstractAppender {
    <<abstract>>
    -Layout layout
    -Filter filter
    +append(LogEvent)
    #write(bytes)*
  }
  class ConsoleAppender
  class FileAppender
  class RollingFileAppender
  class AsyncAppender {
    -BlockingQueue~LogEvent~ queue
    -Appender delegate
    -OverflowPolicy policy
  }
  class Layout {
    <<interface>>
    +format(LogEvent) String
  }
  class PatternLayout
  class JsonLayout
  class Filter {
    <<interface>>
    +decide(LogEvent) Decision
  }
  class LevelFilter
  class RateLimitFilter
  LogManager --> LoggerContext
  LoggerContext "1" *-- "many" Logger
  Logger --> Logger : parent
  Logger "1" o-- "many" Appender
  Logger ..> LogEvent : creates
  Logger --> Level
  Appender <|.. AbstractAppender
  AbstractAppender <|-- ConsoleAppender
  AbstractAppender <|-- FileAppender
  FileAppender <|-- RollingFileAppender
  Appender <|.. AsyncAppender
  AsyncAppender o-- Appender : delegate
  AbstractAppender o-- Layout
  AbstractAppender o-- Filter
  Layout <|.. PatternLayout
  Layout <|.. JsonLayout
  Filter <|.. LevelFilter
  Filter <|.. RateLimitFilter
`})}),`
`,t.jsx(n.h2,{id:`step-4-the-logger-hierarchy`,children:`Step 4: The logger hierarchy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Level inheritance and appender additivity
flowchart TD
  R["root: level INFO, appender Console"]
  C["com.shop: no level, inherits INFO"]
  P["com.shop.payment: level DEBUG, appender PaymentFile"]
  O["com.shop.order: no level, inherits INFO"]
  G["com.shop.payment.gateway: inherits DEBUG"]
  R --> C
  C --> P
  C --> O
  P --> G
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Effective level`}),`: walk up from the logger until one has a level set. `,t.jsx(n.code,{children:`com.shop.payment.gateway`}),` has none, so it uses DEBUG from `,t.jsx(n.code,{children:`com.shop.payment`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Additivity`}),`: a DEBUG event from `,t.jsx(n.code,{children:`gateway`}),` goes to `,t.jsx(n.code,{children:`PaymentFile`}),` (from its parent) and then to `,t.jsx(n.code,{children:`Console`}),` (from root). Set `,t.jsx(n.code,{children:`additive = false`}),` on `,t.jsx(n.code,{children:`com.shop.payment`}),` to keep payment logs out of the console.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),`: computing the effective level on every call is a tree walk. Cache it in a `,t.jsx(n.code,{children:`volatile`}),` field on each logger and recompute for the subtree whenever configuration changes. The hot path is then one field read and one integer comparison.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Note the order of checks. The logger's effective level is a gate checked `,t.jsx(n.strong,{children:`once`}),`, at the logger that receives the call. Ancestors' levels are not re-checked while walking up for appenders; only appender filters apply. This matches Log4j and Logback and is a common interview trick question.`]}),`
`,t.jsx(n.h2,{id:`step-5-key-flows`,children:`Step 5: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% log.debug from a request thread, through filters and an async file appender
sequenceDiagram
  autonumber
  participant T as Request thread
  participant L as Logger com.shop.payment.gateway
  participant PL as Logger com.shop.payment
  participant AA as AsyncAppender
  participant Q as Bounded queue
  participant W as Writer thread
  participant F as RollingFileAppender
  participant RT as Root Logger
  T->>L: debug("charge ok id={}", id)
  L->>L: effective DEBUG, enabled
  L->>L: build LogEvent with MDC snapshot
  L->>PL: callAppenders, walk up
  PL->>AA: append(event)
  AA->>Q: offer(event)
  Q-->>AA: accepted
  PL->>RT: additive is false, stop here
  Note over W,F: asynchronously
  W->>Q: take()
  W->>F: append(event)
  F->>F: filter, layout.format, write bytes
`})}),`
`,t.jsx(s,{title:`One debug call: level gate, event, hierarchy walk, async write`,height:360,nodes:[{id:`app`,label:`PaymentService`,sub:`request thread`,x:8,y:50,kind:`client`},{id:`lg`,label:`Logger gateway`,sub:`effective DEBUG`,x:30,y:22,kind:`service`},{id:`lp`,label:`Logger payment`,sub:`additive=false`,x:30,y:78,kind:`service`},{id:`async`,label:`AsyncAppender`,sub:`capacity 8192`,x:56,y:50,kind:`queue`},{id:`writer`,label:`Writer thread`,sub:`daemon`,x:78,y:22,kind:`worker`},{id:`file`,label:`RollingFileAppender`,sub:`PatternLayout`,x:92,y:70,kind:`db`}],steps:[{from:`app`,to:`lg`,label:`debug("charge ok id={}", id)`,detail:`The call reaches the gateway logger with a message template and an argument. No string has been built yet.`},{from:`lg`,to:`lg`,label:`DEBUG >= effective DEBUG: enabled`,tone:`ok`,detail:`One volatile read and an integer compare. If the level were INFO, the method would return here with no allocation.`},{from:`lg`,to:`lg`,label:`new LogEvent(time, thread, MDC copy)`,detail:`The event captures everything that depends on the calling thread now: thread name, timestamp and a snapshot of the MDC map, because the writer thread runs later and elsewhere.`},{from:`lg`,to:`lp`,label:`callAppenders: walk to parent`,detail:`The gateway logger has no appenders of its own, so the walk moves up to com.shop.payment.`},{from:`lp`,to:`async`,label:`append(event)`,detail:`The payment logger appender is an AsyncAppender wrapping the rolling file. Because additivity is false, the walk stops here and root never sees the event.`},{from:`async`,to:`async`,label:`queue.offer(event): accepted`,tone:`ok`,detail:`A bounded ArrayBlockingQueue. If it were full, the overflow policy decides: block, drop DEBUG and INFO, or drop the oldest. The request thread returns in under a microsecond.`},{from:`writer`,to:`async`,label:`queue.take()`,detail:`The background writer drains events, often in batches with drainTo, so file writes are amortised.`},{from:`writer`,to:`file`,label:`append: filter, format, write`,tone:`ok`,detail:`The file appender runs its filters, formats the line with PatternLayout and writes bytes under its own lock. Only this thread writes the file, so lines never interleave.`}]}),`
`,t.jsx(n.h2,{id:`step-6-filters-as-a-chain-of-responsibility`,children:`Step 6: Filters as a chain of responsibility`}),`
`,t.jsx(n.p,{children:`Each filter returns one of three answers, and the chain stops at the first definite answer:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Meaning`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ACCEPT`})}),t.jsx(n.td,{children:`Log it, skip the remaining filters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DENY`})}),t.jsx(n.td,{children:`Drop it, skip the remaining filters`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`NEUTRAL`})}),t.jsx(n.td,{children:`No opinion, ask the next filter; if all are neutral, log it`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Example chain on an appender: `,t.jsx(n.code,{children:`MarkerFilter(AUDIT) → ACCEPT`}),`, then `,t.jsx(n.code,{children:`LevelFilter(min WARN) → DENY below WARN`}),`, then `,t.jsx(n.code,{children:`RateLimitFilter(100 per second)`}),`. Audit events are always kept; everything else must be WARN or above and is rate limited. The logger tree is a second chain of responsibility: an event is offered to each logger's appenders, walking up until additivity is false or the root is reached.`]}),`
`,t.jsx(n.h2,{id:`step-7-patterns-used`,children:`Step 7: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chain of Responsibility`}),t.jsx(n.td,{children:`Filters; logger to parent walk with additivity`}),t.jsx(n.td,{children:`Each link decides or passes on; easy to add or reorder links`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Layout`}),`, `,t.jsx(n.code,{children:`OverflowPolicy`}),`, rolling `,t.jsx(n.code,{children:`TriggeringPolicy`})]}),t.jsx(n.td,{children:`Format and policies vary independently of destination`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decorator`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`AsyncAppender`}),` wraps any appender`]}),t.jsx(n.td,{children:`Adds buffering without changing the wrapped class`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Template Method`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`AbstractAppender.append`}),` calls filter, format, then abstract `,t.jsx(n.code,{children:`write`})]}),t.jsx(n.td,{children:`Common steps in one place, subclasses supply only the I/O`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Singleton`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`LoggerContext`}),` per application (or per classloader)`]}),t.jsxs(n.td,{children:[`One registry so `,t.jsx(n.code,{children:`getLogger("x")`}),` returns the same instance`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`LogManager.getLogger`}),`, appender factories from config`]}),t.jsx(n.td,{children:`Callers never construct loggers; config names map to classes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:`Logger notifies its appenders; config reload listeners`}),t.jsx(n.td,{children:`Appenders subscribe to events, loggers do not know their type`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Flyweight`}),t.jsxs(n.td,{children:[`One `,t.jsx(n.code,{children:`Logger`}),` per name shared by all callers`]}),t.jsx(n.td,{children:`No per-call or per-instance logger objects`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/low-level-design/design-patterns`,children:`Design patterns`}),` for the general forms.`]}),`
`,t.jsx(n.h2,{id:`step-8-core-code`,children:`Step 8: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum Level {
    TRACE(0), DEBUG(10), INFO(20), WARN(30), ERROR(40), FATAL(50), OFF(Integer.MAX_VALUE);

    private final int severity;
    Level(int severity) { this.severity = severity; }
    public boolean isAtLeast(Level other) { return severity >= other.severity; }
}

public record LogEvent(Instant time, Level level, String loggerName, String thread,
                       String template, Object[] args, Throwable error, Map<String, String> mdc) {

    /** Lazy formatting: the {} placeholders are filled only when an appender needs the text. */
    public String message() {
        if (args == null || args.length == 0) return template;
        StringBuilder sb = new StringBuilder(template.length() + 32);
        int argIdx = 0, i = 0;
        while (i < template.length()) {
            int j = template.indexOf("{}", i);
            if (j < 0 || argIdx >= args.length) { sb.append(template, i, template.length()); break; }
            sb.append(template, i, j).append(args[argIdx++]);
            i = j + 2;
        }
        return sb.toString();
    }
}

public final class MDC {
    private static final ThreadLocal<Map<String, String>> CTX = ThreadLocal.withInitial(HashMap::new);
    public static void put(String k, String v) { CTX.get().put(k, v); }
    public static void remove(String k)        { CTX.get().remove(k); }
    public static void clear()                 { CTX.get().clear(); }
    static Map<String, String> snapshot()      { return Map.copyOf(CTX.get()); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Logger {
    private final String name;
    private final Logger parent;
    private volatile Level level;                 // null means inherit
    private volatile Level effective;             // cached, recomputed on config change
    private volatile boolean additive = true;
    private final List<Appender> appenders = new CopyOnWriteArrayList<>();
    private final List<Logger> children = new CopyOnWriteArrayList<>();

    Logger(String name, Logger parent) {
        this.name = name;
        this.parent = parent;
        this.effective = parent == null ? Level.INFO : parent.effective;
        if (parent != null) parent.children.add(this);
    }

    public boolean isEnabled(Level l) { return l.isAtLeast(effective); }

    public void trace(String msg, Object... args) { log(Level.TRACE, msg, null, args); }
    public void debug(String msg, Object... args) { log(Level.DEBUG, msg, null, args); }
    public void info(String msg, Object... args)  { log(Level.INFO, msg, null, args); }
    public void warn(String msg, Object... args)  { log(Level.WARN, msg, null, args); }
    public void error(String msg, Throwable t, Object... args) { log(Level.ERROR, msg, t, args); }

    public void log(Level l, String msg, Throwable t, Object... args) {
        if (!isEnabled(l)) return;                // hot path: one read, one compare
        LogEvent e = new LogEvent(Instant.now(), l, name, Thread.currentThread().getName(),
                                  msg, args, t, MDC.snapshot());
        callAppenders(e);
    }

    private void callAppenders(LogEvent e) {
        for (Logger lg = this; lg != null; lg = lg.parent) {
            for (Appender a : lg.appenders) {
                try {
                    a.append(e);
                } catch (RuntimeException ex) {
                    ErrorHandler.report(a, ex);   // never propagate to application code
                }
            }
            if (!lg.additive) break;
        }
    }

    public void setLevel(Level l) { this.level = l; recompute(); }

    private void recompute() {
        Level inherited = parent == null ? Level.INFO : parent.effective;
        effective = level != null ? level : inherited;
        children.forEach(Logger::recompute);       // push the change down the subtree
    }

    public void addAppender(Appender a)  { appenders.add(a); }
    public void setAdditive(boolean b)   { additive = b; }
    public String name()                 { return name; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class LoggerContext {
    private static final LoggerContext INSTANCE = new LoggerContext();
    private final Logger root = new Logger("", null);
    private final ConcurrentMap<String, Logger> loggers = new ConcurrentHashMap<>();

    public static LoggerContext get() { return INSTANCE; }

    public Logger root() { return root; }

    /** Same name always returns the same Logger. Parents are created on demand. */
    public Logger getLogger(String name) {
        if (name.isEmpty()) return root;
        return loggers.computeIfAbsent(name, n -> {
            int dot = n.lastIndexOf('.');
            Logger parent = dot < 0 ? root : getLogger(n.substring(0, dot));
            return new Logger(n, parent);
        });
    }
}

public final class LogManager {
    private LogManager() { }
    public static Logger getLogger(String name)  { return LoggerContext.get().getLogger(name); }
    public static Logger getLogger(Class<?> c)   { return getLogger(c.getName()); }
}
`})}),`
`,t.jsxs(n.p,{children:[`Note: `,t.jsx(n.code,{children:`computeIfAbsent`}),` must not modify the same map recursively for a different key in `,t.jsx(n.code,{children:`ConcurrentHashMap`}),`; that can throw or deadlock. A safer version creates the parent first, outside the lambda: `,t.jsx(n.code,{children:`Logger parent = parentOf(name); return loggers.computeIfAbsent(name, n -> new Logger(n, parent));`}),`. Mentioning this shows real-world care.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface Filter {
    enum Decision { ACCEPT, DENY, NEUTRAL }
    Decision decide(LogEvent e);
}

public final class LevelFilter implements Filter {
    private final Level min;
    public LevelFilter(Level min) { this.min = min; }
    public Decision decide(LogEvent e) { return e.level().isAtLeast(min) ? Decision.NEUTRAL : Decision.DENY; }
}

public interface Layout { String format(LogEvent e); }

/** Supports a fixed subset: %d time, %t thread, %p level, %c logger, %m message, %X{key} MDC, %n newline. */
public final class PatternLayout implements Layout {
    private final String pattern;
    private final DateTimeFormatter fmt = DateTimeFormatter.ISO_INSTANT;
    public PatternLayout(String pattern) { this.pattern = pattern; }

    public String format(LogEvent e) {
        StringBuilder sb = new StringBuilder(128);
        for (int i = 0; i < pattern.length(); i++) {
            char ch = pattern.charAt(i);
            if (ch != '%' || i + 1 == pattern.length()) { sb.append(ch); continue; }
            char k = pattern.charAt(++i);
            switch (k) {
                case 'd' -> sb.append(fmt.format(e.time()));
                case 't' -> sb.append(e.thread());
                case 'p' -> sb.append(e.level());
                case 'c' -> sb.append(e.loggerName());
                case 'm' -> sb.append(e.message());
                case 'n' -> sb.append(System.lineSeparator());
                case 'X' -> {
                    int close = pattern.indexOf('}', i);
                    String key = pattern.substring(i + 2, close);
                    sb.append(e.mdc().getOrDefault(key, ""));
                    i = close;
                }
                default -> sb.append('%').append(k);
            }
        }
        if (e.error() != null) {
            StringWriter sw = new StringWriter();
            e.error().printStackTrace(new PrintWriter(sw));
            sb.append(sw);
        }
        return sb.toString();
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface Appender {
    void append(LogEvent e);
    default void start() { }
    default void stop()  { }
}

/** Template method: filter, format, then the subclass writes bytes. */
public abstract class AbstractAppender implements Appender {
    private final Layout layout;
    private final List<Filter> filters;
    private final ReentrantLock lock = new ReentrantLock();

    protected AbstractAppender(Layout layout, List<Filter> filters) {
        this.layout = layout; this.filters = List.copyOf(filters);
    }

    public final void append(LogEvent e) {
        for (Filter f : filters) {
            Filter.Decision d = f.decide(e);
            if (d == Filter.Decision.DENY) return;
            if (d == Filter.Decision.ACCEPT) break;
        }
        byte[] bytes = layout.format(e).getBytes(StandardCharsets.UTF_8);   // format outside the lock
        lock.lock();
        try {
            write(bytes);                                                    // one record, never interleaved
        } finally {
            lock.unlock();
        }
    }

    protected abstract void write(byte[] bytes);
}

public final class ConsoleAppender extends AbstractAppender {
    public ConsoleAppender(Layout l, List<Filter> f) { super(l, f); }
    protected void write(byte[] b) { System.out.write(b, 0, b.length); System.out.flush(); }
}

public class FileAppender extends AbstractAppender {
    protected OutputStream out;
    protected final Path path;

    public FileAppender(Path path, Layout l, List<Filter> f) throws IOException {
        super(l, f);
        this.path = path;
        this.out = new BufferedOutputStream(Files.newOutputStream(path, CREATE, APPEND), 64 * 1024);
    }

    protected void write(byte[] b) {
        try { out.write(b); }
        catch (IOException e) { ErrorHandler.report(this, e); }
    }

    public void stop() {
        try { out.flush(); out.close(); } catch (IOException ignored) { }
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum OverflowPolicy { BLOCK, DROP_NEW, DROP_BELOW_WARN }

/** Decorator: buffers events and writes them on one background thread. */
public final class AsyncAppender implements Appender {
    private final Appender delegate;
    private final BlockingQueue<LogEvent> queue;
    private final OverflowPolicy policy;
    private final AtomicLong dropped = new AtomicLong();
    private final Thread worker;
    private volatile boolean running = true;

    public AsyncAppender(Appender delegate, int capacity, OverflowPolicy policy) {
        this.delegate = delegate;
        this.queue = new ArrayBlockingQueue<>(capacity);
        this.policy = policy;
        this.worker = new Thread(this::drainLoop, "log-async-writer");
        this.worker.setDaemon(true);
    }

    public void start() { worker.start(); }

    public void append(LogEvent e) {
        boolean keep = policy == OverflowPolicy.BLOCK
            || policy == OverflowPolicy.DROP_NEW
            || e.level().isAtLeast(Level.WARN)
            || queue.remainingCapacity() > queue.size() / 4;   // drop low levels when 80 percent full
        if (!keep) { dropped.incrementAndGet(); return; }

        if (policy == OverflowPolicy.BLOCK) {
            try { queue.put(e); }                               // back-pressure on the caller
            catch (InterruptedException ie) { Thread.currentThread().interrupt(); }
        } else if (!queue.offer(e)) {
            dropped.incrementAndGet();
        }
    }

    private void drainLoop() {
        List<LogEvent> batch = new ArrayList<>(256);
        while (running || !queue.isEmpty()) {
            try {
                LogEvent first = queue.poll(100, TimeUnit.MILLISECONDS);
                if (first == null) continue;
                batch.add(first);
                queue.drainTo(batch, 255);
                for (LogEvent e : batch) delegate.append(e);
            } catch (InterruptedException ie) {
                Thread.currentThread().interrupt();
                return;
            } catch (RuntimeException ex) {
                ErrorHandler.report(delegate, ex);
            } finally {
                batch.clear();
            }
        }
    }

    /** Called from a shutdown hook: stop accepting, drain what is left, then close the delegate. */
    public void stop() {
        running = false;
        try { worker.join(5_000); } catch (InterruptedException ie) { Thread.currentThread().interrupt(); }
        delegate.stop();
        if (dropped.get() > 0) System.err.println("log: dropped " + dropped.get() + " events");
    }
}
`})}),`
`,t.jsx(n.p,{children:`A usage example ties it together:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`Logger root = LoggerContext.get().root();
root.addAppender(new ConsoleAppender(new PatternLayout("%d [%t] %p %c - %m%n"), List.of()));

Logger payment = LogManager.getLogger("com.shop.payment");
payment.setLevel(Level.DEBUG);
payment.setAdditive(false);
Appender file = new FileAppender(Path.of("payment.log"),
        new PatternLayout("%d %p [%X{requestId}] %m%n"), List.of(new LevelFilter(Level.DEBUG)));
AsyncAppender async = new AsyncAppender(file, 8192, OverflowPolicy.DROP_BELOW_WARN);
async.start();
payment.addAppender(async);
Runtime.getRuntime().addShutdownHook(new Thread(async::stop));

MDC.put("requestId", "r-91");
LogManager.getLogger("com.shop.payment.gateway").debug("charge ok id={}", 4711);
`})}),`
`,t.jsx(n.h2,{id:`step-9-concurrency-and-performance`,children:`Step 9: Concurrency and performance`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Level check without locks`}),`: `,t.jsx(n.code,{children:`effective`}),` is `,t.jsx(n.code,{children:`volatile`}),`; a reconfiguration is visible to all threads on their next call. No lock on the hot path.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Immutable events`}),`: once built, a `,t.jsx(n.code,{children:`LogEvent`}),` can be passed to any thread. The MDC is `,t.jsx(n.strong,{children:`copied`}),` at creation, because the request thread clears it after the request.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lazy formatting`}),`: `,t.jsx(n.code,{children:`{}`}),` placeholders mean `,t.jsx(n.code,{children:`log.debug("x={}", obj)`}),` never calls `,t.jsx(n.code,{children:`obj.toString()`}),` if DEBUG is off. String concatenation in the call site defeats this.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Appender lock`}),`: each appender serialises its own `,t.jsx(n.code,{children:`write`}),`, so two records never interleave. Formatting happens `,t.jsx(n.strong,{children:`before`}),` taking the lock to keep the critical section short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Copy-on-write appender lists`}),`: appenders change rarely and are iterated on every event, the ideal case for `,t.jsx(n.code,{children:`CopyOnWriteArrayList`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async appender`}),`: a bounded `,t.jsx(n.code,{children:`ArrayBlockingQueue`}),` decouples request threads from disk latency. The queue size and the overflow policy are explicit trade-offs: blocking protects completeness but can stall the app; dropping protects latency but loses data. A common compromise is dropping TRACE, DEBUG and INFO when the queue is nearly full but always keeping WARN and above. See `,t.jsx(n.a,{href:`#/communication/backpressure`,children:`Backpressure`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shutdown`}),`: a shutdown hook drains the queue and flushes buffers, otherwise the last (often most important) lines before a crash are lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High end`}),`: Log4j 2 uses the LMAX Disruptor ring buffer and garbage-free reusable events to log millions of events per second.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/low-level-design/concurrency-basics`,children:`Concurrency basics`}),` for the primitives used here.`]}),`
`,t.jsx(n.h2,{id:`step-10-configuration`,children:`Step 10: Configuration`}),`
`,t.jsxs(n.p,{children:[`Configuration is a declarative description that a `,t.jsx(n.code,{children:`Configurator`}),` turns into objects using factories:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-yaml`,children:`appenders:
  console: { type: console, layout: "%d [%t] %p %c - %m%n" }
  payFile:
    type: rollingFile
    path: logs/payment.log
    policy: { maxSize: 100MB, maxFiles: 10 }
    layout: json
    async: { capacity: 8192, overflow: DROP_BELOW_WARN }
loggers:
  root: { level: INFO, appenders: [console] }
  com.shop.payment: { level: DEBUG, appenders: [payFile], additive: false }
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Each `,t.jsx(n.code,{children:`type`}),` maps to an appender factory (`,t.jsx(n.code,{children:`AppenderFactory`}),` registry), so a new appender is a new class plus a registry entry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot reload`}),`: a file watcher rebuilds the configuration, then swaps it in by updating levels (which recompute the subtree) and atomically replacing appender lists. Old appenders are stopped after the swap so no events are lost.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Runtime control`}),`: expose `,t.jsx(n.code,{children:`setLevel(loggerName, level)`}),` over an admin endpoint or JMX to turn on DEBUG for one package during an incident.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`extensions`,children:`Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Rolling policies`}),`: a `,t.jsx(n.code,{children:`TriggeringPolicy`}),` (size, time) and a `,t.jsx(n.code,{children:`RolloverStrategy`}),` (rename, compress, delete old) plugged into `,t.jsx(n.code,{children:`RollingFileAppender`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Structured logging`}),`: `,t.jsx(n.code,{children:`JsonLayout`}),` plus key-value arguments, so logs are queryable fields, not regex targets.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Network appenders`}),`: Kafka or HTTP, always behind an `,t.jsx(n.code,{children:`AsyncAppender`}),` with retries and a fallback file.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Markers`}),`: tag events such as AUDIT or SECURITY and route them with filters.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sampling and rate limiting`}),`: a `,t.jsx(n.code,{children:`RateLimitFilter`}),` with a token bucket per logger, see `,t.jsx(n.a,{href:`#/low-level-design/lld-rate-limiter`,children:`Rate limiter`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Redaction`}),`: a layout decorator that masks card numbers and tokens before writing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trace correlation`}),`: put trace id and span id in the MDC automatically from the tracing library.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`testing-approach`,children:`Testing approach`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`An `,t.jsxs(n.strong,{children:[`in-memory `,t.jsx(n.code,{children:`ListAppender`})]}),` records events; attach it to a logger and assert on level, message and MDC.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hierarchy tests`}),`: set DEBUG on `,t.jsx(n.code,{children:`a.b`}),`, assert `,t.jsx(n.code,{children:`a.b.c`}),` is enabled for DEBUG and `,t.jsx(n.code,{children:`a`}),` is not; flip additivity and assert root no longer receives events.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Layout tests`}),`: fixed `,t.jsx(n.code,{children:`Instant`}),` and thread name, exact expected strings for each pattern token, including stack traces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Async tests`}),`: a slow fake delegate with a latch; fill the queue and assert the overflow policy (blocked, dropped count, WARN kept). Assert `,t.jsx(n.code,{children:`stop()`}),` drains everything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency test`}),`: 32 threads each log 10,000 lines to a file; assert line count equals 320,000 and every line parses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Micro-benchmark`}),` with JMH: a disabled `,t.jsx(n.code,{children:`debug`}),` call should be a few nanoseconds with zero allocation.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsx(i,{pros:[`Clear separation: logger decides whether, layout decides how, appender decides where`,`Hierarchy gives per-package control with very little configuration`,`Cached effective level makes disabled logging nearly free`,`Async decorator removes disk and network latency from request threads`,`New appenders, layouts and filters are new classes plus a factory entry`],cons:[`Additivity surprises people: duplicate lines when a child and root share an appender`,`Async logging can lose events on crash or when the queue overflows`,`Thread-local MDC does not follow work across thread pools or async code without help`,`A global LoggerContext singleton makes isolated testing harder`]}),`
`,t.jsx(r,{type:`tip`,title:`How to pace this in an interview`,children:t.jsxs(n.p,{children:[`Start with the three questions every log call answers: is it enabled (level), how does it look (layout), where does it go (appender). Draw the logger tree next and explain level inheritance and additivity with one concrete example. Then write `,t.jsx(n.code,{children:`Logger.log`}),`, `,t.jsx(n.code,{children:`AbstractAppender.append`}),` and the async appender. Spend the remaining time on thread safety and the queue-full policy, because that is where senior candidates stand out.`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`company mailroom`}),`. Every employee (logger) has a rank threshold: notes below it go in the bin at the desk, before anyone walks anywhere (level check). A note that passes is put in a sealed envelope with the date and sender stamped on it (immutable event). The envelope travels up the management chain (hierarchy); each manager has their own outboxes (appenders), and some managers say "do not send copies further up" (additivity off). Each outbox has a clerk who types the note in the house style (layout) and files it. For the busy outboxes, notes go into a tray of fixed size and a runner files them later (async appender); when the tray is full, routine memos are thrown away but urgent ones are kept.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`How does a logger decide its effective level, and how do you keep that fast?`,children:t.jsxs(n.p,{children:[`If the logger has its own level, that is the effective level; otherwise it is the nearest ancestor's. Walking the tree on every call would be wasteful, so each logger caches its effective level in a `,t.jsx(n.code,{children:`volatile`}),` field. When configuration changes, the changed logger recomputes and pushes the new value to its subtree. The hot path is then one volatile read and one integer comparison, and a disabled call returns before any allocation.`]})}),`
`,t.jsx(o,{q:`What is additivity and what problem can it cause?`,children:t.jsxs(n.p,{children:[`Additivity means an event logged on a logger is also passed to the appenders of all its ancestors, up to root. It is how a single console appender on root catches everything. The common problem is duplicates: if you attach a console appender to `,t.jsx(n.code,{children:`com.shop`}),` and root also has one, each event from `,t.jsx(n.code,{children:`com.shop`}),` prints twice. The fix is to attach appenders in one place, or set `,t.jsx(n.code,{children:`additive = false`}),` on the child. Note that the ancestors' levels are not re-checked during this walk, only the original logger's level and appender filters.`]})}),`
`,t.jsx(o,{q:`Where is the Chain of Responsibility in this design?`,children:t.jsx(n.p,{children:`Twice. First in filters: each filter returns ACCEPT, DENY or NEUTRAL, and the chain stops at the first definite answer, so you can combine rules such as always keep audit markers, otherwise require WARN, otherwise rate limit. Second in the logger tree: the event is offered to each logger's appenders while walking from child to parent, and additivity false ends the chain. Both let you add behaviour by adding a link rather than editing a big conditional.`})}),`
`,t.jsx(o,{q:`How do you make the framework thread safe without slowing every log call?`,children:t.jsxs(n.p,{children:[`Keep the hot path lock free: the level check reads a volatile field, appender lists are `,t.jsx(n.code,{children:`CopyOnWriteArrayList`}),` because they rarely change, and `,t.jsx(n.code,{children:`LogEvent`}),` is immutable so it can be shared across threads. The only lock is inside each appender around the actual write, so one record is written atomically and lines never interleave. Format the message before taking that lock. For slow destinations, the async appender moves even that lock off the request thread.`]})}),`
`,t.jsx(o,{q:`How would you design the async appender and what happens when the queue is full?`,children:t.jsxs(n.p,{children:[`Wrap any appender in a decorator that owns a bounded `,t.jsx(n.code,{children:`ArrayBlockingQueue`}),` and one background thread that drains it in batches and calls the delegate. Bounded is essential: an unbounded queue turns a slow disk into an out-of-memory crash. When full, there are three policies: `,t.jsx(n.strong,{children:`block`}),` the caller (no loss, but logging can stall requests), `,t.jsx(n.strong,{children:`drop new`}),` events (no stall, loss), or `,t.jsx(n.strong,{children:`drop by level`}),` (discard DEBUG and INFO when nearly full but keep WARN and ERROR). Count drops and report them. On shutdown, stop accepting, drain the queue and flush, with a timeout.`]})}),`
`,t.jsx(o,{q:`Why use placeholders instead of string concatenation in log calls?`,children:t.jsxs(n.p,{children:[`With `,t.jsx(n.code,{children:`log.debug("user " + user + " cart " + cart)`}),` the strings are built and `,t.jsx(n.code,{children:`toString`}),` is called even when DEBUG is off, which wastes CPU and allocates garbage on every call. With `,t.jsx(n.code,{children:`log.debug("user {} cart {}", user, cart)`}),` the logger checks the level first and only formats when the event will actually be written, often on the writer thread. For very expensive arguments, use a supplier lambda or guard with `,t.jsx(n.code,{children:`if (log.isDebugEnabled())`}),`.`]})}),`
`,t.jsx(o,{q:`How does MDC work, and what goes wrong with thread pools?`,children:t.jsxs(n.p,{children:[`MDC is a `,t.jsx(n.code,{children:`ThreadLocal`}),` map of context such as request id and user id. A filter at the start of each request puts values in, every event copies a snapshot, and the layout prints them with `,t.jsx(n.code,{children:`%X{requestId}`}),`. Problems: thread pools reuse threads, so you must clear the MDC at the end of each request or values leak into the next one; and work handed to another thread (executor, CompletableFuture) does not see the caller's MDC. Fix this by wrapping tasks so they capture the MDC on submit and restore it on run, or use context propagation from the tracing library.`]})}),`
`,t.jsx(o,{q:`What should happen if an appender throws, for example because the disk is full?`,children:t.jsx(n.p,{children:`Logging must never break the application. The logger catches exceptions from each appender, reports them to an internal error handler (stderr, rate limited so it does not flood), and continues with the next appender. A file appender can switch to a fallback appender or keep a failure flag and retry periodically. Callers never see a logging exception.`})}),`
`,t.jsx(o,{q:`How would you support changing log levels at runtime?`,children:t.jsxs(n.p,{children:[`Levels live in volatile fields and the effective level is pushed down the subtree when it changes, so a call to `,t.jsx(n.code,{children:`setLevel("com.shop.payment", DEBUG)`}),` takes effect for all threads on their next log call with no restart. Expose it through an admin endpoint, JMX, or a watched config file. For file-based reload, build the new configuration completely, then swap levels and appender lists, then stop the old appenders, so there is no window where events have nowhere to go.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Logging framework LLD = `,t.jsx(n.strong,{children:`logger tree + immutable events + appenders with layouts and filters`}),`. Gate on a cached volatile effective level before allocating anything, snapshot MDC into the event, walk up the hierarchy with additivity as a chain of responsibility, serialise writes per appender, and put slow I/O behind a bounded async appender with an explicit overflow policy and a draining shutdown hook.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};