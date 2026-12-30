import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`Design Patterns`,summary:`The Gang of Four patterns that show up most in interviews and real code: what each solves, when to use it, and compact Java examples.`,level:`Intermediate`,tags:[`GoF`,`Singleton`,`Builder`,`Factory`,`Strategy`,`Observer`,`Decorator`,`State`,`Chain of Responsibility`],order:2};function r(e){let n={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Design patterns are `,t.jsx(n.strong,{children:`named, reusable solutions to recurring design problems`}),`. They fall into three families: `,t.jsx(n.strong,{children:`creational`}),` (how objects are made), `,t.jsx(n.strong,{children:`structural`}),` (how objects are composed) and `,t.jsx(n.strong,{children:`behavioral`}),` (how objects collaborate). In interviews, the winners are Strategy, Observer, Factory, Builder, Singleton, Decorator, State and Chain of Responsibility. Always start from the problem, then name the pattern.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`design pattern`}),` is a general, reusable solution to a commonly occurring problem in software design. It is a template for structuring classes and objects, not finished code. The 23 classic patterns were catalogued in `,t.jsx(n.em,{children:`Design Patterns`}),` (1994) by Gamma, Helm, Johnson and Vlissides, the "Gang of Four" (GoF).`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The three GoF families and the patterns covered here
flowchart TB
  DP([Design patterns]) --> C[Creational]
  DP --> S[Structural]
  DP --> B[Behavioral]
  C --> C1["Singleton · Factory Method · Abstract Factory · Builder"]
  S --> S1["Adapter · Decorator · Facade · Proxy · Composite"]
  B --> B1["Strategy · Observer · Command · State · Chain of Responsibility · Template Method · Iterator"]
`})}),`
`,t.jsx(n.h2,{id:`creational-patterns`,children:`Creational patterns`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Intent`}),t.jsx(n.th,{children:`Use when`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Singleton`}),t.jsx(n.td,{children:`Exactly one instance with a global access point`}),t.jsx(n.td,{children:`Shared resource such as config, a registry or a connection pool (use sparingly)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory Method`}),t.jsx(n.td,{children:`Let subclasses or a method decide which concrete class to create`}),t.jsx(n.td,{children:`Callers should not know concrete types; creation logic varies`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Abstract Factory`}),t.jsxs(n.td,{children:[`Create `,t.jsx(n.strong,{children:`families`}),` of related objects without naming concrete classes`]}),t.jsx(n.td,{children:`Swappable product families: UI themes, cloud providers, DB drivers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Builder`}),t.jsx(n.td,{children:`Construct a complex object step by step`}),t.jsx(n.td,{children:`Many optional parameters; immutable objects; avoid telescoping constructors`})]})]})]}),`
`,t.jsx(n.h3,{id:`singleton-thread-safe`,children:`Singleton (thread-safe)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Option 1: initialization-on-demand holder. Lazy and thread-safe via class loading, no locks.
public final class Config {
    private Config() { }
    private static class Holder { static final Config INSTANCE = new Config(); }
    public static Config getInstance() { return Holder.INSTANCE; }
}

// Option 2: enum singleton. Also safe against reflection and serialization attacks.
public enum IdGenerator {
    INSTANCE;
    private final AtomicLong next = new AtomicLong();
    public long nextId() { return next.incrementAndGet(); }
}
`})}),`
`,t.jsxs(n.p,{children:[`Double-checked locking also works, but only with a `,t.jsx(n.code,{children:`volatile`}),` field; the holder idiom or enum is simpler.`]}),`
`,t.jsx(n.h3,{id:`factory-method`,children:`Factory Method`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`interface Notification { void send(String msg); }
class EmailNotification implements Notification { public void send(String m) { } }
class SmsNotification   implements Notification { public void send(String m) { } }

class NotificationFactory {
    static Notification create(Channel channel) {
        return switch (channel) {
            case EMAIL -> new EmailNotification();
            case SMS   -> new SmsNotification();
        };
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Strictly, the GoF Factory Method uses a subclass overriding a creation method; the static version above is often called a `,t.jsx(n.strong,{children:`simple factory`}),`. Both hide concrete classes from callers.`]}),`
`,t.jsx(n.h3,{id:`abstract-factory`,children:`Abstract Factory`}),`
`,t.jsxs(n.p,{children:[`An interface with several creation methods that return related products: `,t.jsx(n.code,{children:`GuiFactory`}),` with `,t.jsx(n.code,{children:`createButton()`}),` and `,t.jsx(n.code,{children:`createCheckbox()`}),`, implemented by `,t.jsx(n.code,{children:`MacFactory`}),` and `,t.jsx(n.code,{children:`WindowsFactory`}),`. Switching the factory switches the whole family consistently.`]}),`
`,t.jsx(n.h3,{id:`builder`,children:`Builder`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class HttpRequest {
    private final String url, method;
    private final Map<String, String> headers;
    private final Duration timeout;

    private HttpRequest(Builder b) {
        url = b.url; method = b.method; headers = Map.copyOf(b.headers); timeout = b.timeout;
    }
    public static Builder builder(String url) { return new Builder(url); }

    public static final class Builder {
        private final String url;
        private String method = "GET";
        private final Map<String, String> headers = new HashMap<>();
        private Duration timeout = Duration.ofSeconds(10);

        private Builder(String url) { this.url = Objects.requireNonNull(url); }
        public Builder method(String m)              { this.method = m; return this; }
        public Builder header(String k, String v)    { headers.put(k, v); return this; }
        public Builder timeout(Duration t)           { this.timeout = t; return this; }
        public HttpRequest build()                   { return new HttpRequest(this); }
    }
}

HttpRequest req = HttpRequest.builder("https://api.example.com")
    .method("POST").header("Auth", "token").timeout(Duration.ofSeconds(2)).build();
`})}),`
`,t.jsx(n.h2,{id:`structural-patterns`,children:`Structural patterns`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Intent`}),t.jsx(n.th,{children:`Use when`}),t.jsx(n.th,{children:`Real example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Adapter`}),t.jsx(n.td,{children:`Convert one interface into another that clients expect`}),t.jsx(n.td,{children:`Integrating a third-party or legacy API`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`InputStreamReader`}),` adapts bytes to chars`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decorator`}),t.jsx(n.td,{children:`Add behaviour by wrapping an object with the same interface`}),t.jsx(n.td,{children:`Optional, stackable features without subclass explosion`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`BufferedInputStream(new FileInputStream(...))`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Facade`}),t.jsx(n.td,{children:`Provide one simple interface over a complex subsystem`}),t.jsx(n.td,{children:`Hide many classes behind one entry point`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`OrderFacade.placeOrder()`}),` calling inventory, payment, shipping`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Proxy`}),t.jsx(n.td,{children:`A stand-in that controls access to the real object`}),t.jsx(n.td,{children:`Lazy loading, access control, caching, remote calls`}),t.jsx(n.td,{children:`Spring AOP proxies, Hibernate lazy entities`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Composite`}),t.jsx(n.td,{children:`Treat individual objects and groups uniformly as a tree`}),t.jsx(n.td,{children:`Part-whole hierarchies`}),t.jsx(n.td,{children:`File system folders and files, UI component trees`})]})]})]}),`
`,t.jsx(n.h3,{id:`decorator`,children:`Decorator`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`interface DataSource { String read(); }

class FileDataSource implements DataSource {
    public String read() { return "raw data"; }
}

abstract class DataSourceDecorator implements DataSource {
    protected final DataSource inner;
    DataSourceDecorator(DataSource inner) { this.inner = inner; }
}

class DecryptingSource extends DataSourceDecorator {
    DecryptingSource(DataSource d) { super(d); }
    public String read() { return decrypt(inner.read()); }
    private String decrypt(String s) { return s; }
}

class DecompressingSource extends DataSourceDecorator {
    DecompressingSource(DataSource d) { super(d); }
    public String read() { return decompress(inner.read()); }
    private String decompress(String s) { return s; }
}

// Stack behaviours at runtime, in any order
DataSource src = new DecompressingSource(new DecryptingSource(new FileDataSource()));
`})}),`
`,t.jsxs(n.p,{children:[`Decorator vs Proxy: same structure (wrap and delegate), different intent. Decorator `,t.jsx(n.strong,{children:`adds`}),` behaviour chosen by the client; Proxy `,t.jsx(n.strong,{children:`controls access`}),` to the real object, usually transparently.`]}),`
`,t.jsx(n.h2,{id:`behavioral-patterns`,children:`Behavioral patterns`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Intent`}),t.jsx(n.th,{children:`Use when`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsx(n.td,{children:`Encapsulate interchangeable algorithms behind one interface`}),t.jsx(n.td,{children:`Pricing rules, sorting, routing, payment methods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:`Notify many dependents when one object's state changes`}),t.jsx(n.td,{children:`Event listeners, UI updates, domain events`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Command`}),t.jsx(n.td,{children:`Turn a request into an object`}),t.jsx(n.td,{children:`Undo/redo, queues of jobs, macro recording`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsx(n.td,{children:`Change an object's behaviour when its internal state changes`}),t.jsx(n.td,{children:`Order lifecycle, vending machine, TCP connection`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chain of Responsibility`}),t.jsx(n.td,{children:`Pass a request along handlers until one handles it`}),t.jsx(n.td,{children:`Middleware, logging levels, approval workflows, validation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Template Method`}),t.jsx(n.td,{children:`Fix an algorithm's skeleton; let subclasses fill in steps`}),t.jsxs(n.td,{children:[`Frameworks with hooks (`,t.jsx(n.code,{children:`AbstractList`}),`, JUnit lifecycle)`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Iterator`}),t.jsx(n.td,{children:`Traverse a collection without exposing its internals`}),t.jsxs(n.td,{children:[`Any custom collection (`,t.jsx(n.code,{children:`Iterable`}),`, `,t.jsx(n.code,{children:`Iterator`}),`)`]})]})]})]}),`
`,t.jsx(n.h3,{id:`strategy`,children:`Strategy`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`interface PricingStrategy { double price(double base); }

class RegularPricing implements PricingStrategy { public double price(double b) { return b; } }
class SalePricing implements PricingStrategy {
    private final double discount;
    SalePricing(double discount) { this.discount = discount; }
    public double price(double b) { return b * (1 - discount); }
}

class Checkout {
    private PricingStrategy strategy;
    Checkout(PricingStrategy s) { this.strategy = s; }
    void setStrategy(PricingStrategy s) { this.strategy = s; }
    double total(double base) { return strategy.price(base); }
}

// With lambdas, simple strategies need no class at all
PricingStrategy blackFriday = b -> b * 0.5;
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Strategy: the context holds a reference to an interchangeable algorithm
classDiagram
  class Checkout {
    -PricingStrategy strategy
    +setStrategy(PricingStrategy)
    +total(double) double
  }
  class PricingStrategy {
    <<interface>>
    +price(double) double
  }
  class RegularPricing
  class SalePricing {
    -double discount
  }
  class MemberPricing
  Checkout o-- PricingStrategy
  PricingStrategy <|.. RegularPricing
  PricingStrategy <|.. SalePricing
  PricingStrategy <|.. MemberPricing
`})}),`
`,t.jsx(n.h3,{id:`observer`,children:`Observer`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`interface OrderListener { void onOrderPlaced(Order order); }

class OrderService {
    private final List<OrderListener> listeners = new CopyOnWriteArrayList<>();
    void subscribe(OrderListener l)   { listeners.add(l); }
    void unsubscribe(OrderListener l) { listeners.remove(l); }

    void place(Order order) {
        // ... persist order ...
        listeners.forEach(l -> l.onOrderPlaced(order));
    }
}

orderService.subscribe(order -> emailService.sendConfirmation(order));
orderService.subscribe(order -> analytics.track("order_placed", order.id()));
`})}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`CopyOnWriteArrayList`}),` lets listeners be added or removed safely while notifications are in progress.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Observer: the subject knows only the listener interface, not concrete observers
classDiagram
  class OrderService {
    -List~OrderListener~ listeners
    +subscribe(OrderListener)
    +unsubscribe(OrderListener)
    +place(Order)
  }
  class OrderListener {
    <<interface>>
    +onOrderPlaced(Order)
  }
  class EmailNotifier
  class AnalyticsTracker
  class InventoryUpdater
  OrderService "1" o-- "many" OrderListener
  OrderListener <|.. EmailNotifier
  OrderListener <|.. AnalyticsTracker
  OrderListener <|.. InventoryUpdater
`})}),`
`,t.jsxs(n.p,{children:[`Follow one `,t.jsx(n.code,{children:`place(order)`}),` call to see how a single event fans out to every subscribed listener without the subject knowing who they are.`]}),`
`,t.jsx(s,{title:`Observer: one order event, three listeners`,height:360,nodes:[{id:`api`,label:`OrderController`,sub:`POST /orders`,x:10,y:50,kind:`client`},{id:`svc`,label:`OrderService`,sub:`subject`,x:40,y:50,kind:`service`},{id:`email`,label:`EmailNotifier`,sub:`listener`,x:82,y:15,kind:`worker`},{id:`analytics`,label:`AnalyticsTracker`,sub:`listener`,x:82,y:50,kind:`worker`},{id:`inv`,label:`InventoryUpdater`,sub:`listener`,x:82,y:85,kind:`worker`}],steps:[{from:`api`,to:`svc`,label:`place(order #812)`,detail:`The controller calls the subject. It does not know any listeners exist.`},{from:`svc`,to:`svc`,label:`repo.save(order)`,detail:`The subject does its own job first: persist the order.`},{from:`svc`,to:`email`,label:`onOrderPlaced(order)`,detail:`The subject loops over its CopyOnWriteArrayList of OrderListener and calls each one.`},{from:`email`,to:`email`,label:`sendConfirmation(order)`,tone:`ok`,detail:`The email listener sends the receipt.`},{from:`svc`,to:`analytics`,label:`onOrderPlaced(order)`,detail:`Same call, same interface, different behaviour.`},{from:`analytics`,to:`analytics`,label:`track(order_placed, 812)`,tone:`ok`,detail:`Analytics records the event.`},{from:`svc`,to:`inv`,label:`onOrderPlaced(order)`,detail:`Inventory listener reserves stock. Adding a fourth listener needs only a new subscribe call.`},{from:`inv`,to:`svc`,label:`throws StockException`,tone:`bad`,detail:`A failing listener must not break the others or the order. Wrap each call in try/catch, or dispatch asynchronously.`},{from:`svc`,to:`api`,label:`201 Created`,tone:`ok`,detail:`The order is placed. For durable, cross-service listeners, publish to Kafka instead of calling in-process.`}]}),`
`,t.jsx(n.h3,{id:`state`,children:`State`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`interface OrderState {
    OrderState pay(Order o);
    OrderState ship(Order o);
    OrderState cancel(Order o);
}

class Created implements OrderState {
    public OrderState pay(Order o)    { return new Paid(); }
    public OrderState ship(Order o)   { throw new IllegalStateException("Pay first"); }
    public OrderState cancel(Order o) { return new Cancelled(); }
}
class Paid implements OrderState {
    public OrderState pay(Order o)    { throw new IllegalStateException("Already paid"); }
    public OrderState ship(Order o)   { return new Shipped(); }
    public OrderState cancel(Order o) { o.refund(); return new Cancelled(); }
}
// Shipped and Cancelled reject further transitions in the same way

class Order {
    private OrderState state = new Created();
    void pay()    { state = state.pay(this); }
    void ship()   { state = state.ship(this); }
    void cancel() { state = state.cancel(this); }
    void refund() { }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% The order lifecycle the State pattern encodes
stateDiagram-v2
  [*] --> Created
  Created --> Paid: pay
  Created --> Cancelled: cancel
  Paid --> Shipped: ship
  Paid --> Cancelled: cancel and refund
  Shipped --> [*]
  Cancelled --> [*]
`})}),`
`,t.jsx(n.h3,{id:`chain-of-responsibility`,children:`Chain of Responsibility`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`abstract class Handler {
    private Handler next;
    Handler linkWith(Handler next) { this.next = next; return next; }

    boolean handle(Request req) {
        return next == null || next.handle(req);   // pass along by default
    }
}

class AuthHandler extends Handler {
    @Override boolean handle(Request r) {
        if (r.token() == null) return false;        // stop the chain
        return super.handle(r);
    }
}
class RateLimitHandler extends Handler {
    @Override boolean handle(Request r) {
        if (!limiter.tryAcquire(r.clientId())) return false;
        return super.handle(r);
    }
}

Handler chain = new AuthHandler();
chain.linkWith(new RateLimitHandler()).linkWith(new ValidationHandler());
boolean ok = chain.handle(request);
`})}),`
`,t.jsx(n.p,{children:`This is exactly how servlet filters, Spring Security's filter chain and Express or Netty pipelines work.`}),`
`,t.jsx(n.h3,{id:`command-template-method-and-iterator-in-one-line-each`,children:`Command, Template Method and Iterator in one line each`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Command`}),`: `,t.jsx(n.code,{children:`interface Command { void execute(); void undo(); }`}),`; an editor pushes executed commands on a stack to support undo.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Template Method`}),`: an abstract `,t.jsx(n.code,{children:`DataImporter.importFile()`}),` calls `,t.jsx(n.code,{children:`read()`}),`, `,t.jsx(n.code,{children:`parse()`}),`, `,t.jsx(n.code,{children:`save()`}),` in fixed order; subclasses override `,t.jsx(n.code,{children:`parse()`}),` for CSV or JSON.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Iterator`}),`: implement `,t.jsx(n.code,{children:`Iterable<T>`}),` and return an `,t.jsx(n.code,{children:`Iterator<T>`}),` so callers can use for-each without knowing your internal structure.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`problem-to-pattern-cheat-sheet`,children:`Problem to pattern cheat sheet`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Problem`}),t.jsx(n.th,{children:`Pattern`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Algorithm or rule varies (pricing, routing, spot allocation)`}),t.jsx(n.td,{children:`Strategy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Behaviour depends on lifecycle status`}),t.jsx(n.td,{children:`State`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Many components must react to an event`}),t.jsx(n.td,{children:`Observer`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Object has many optional parameters`}),t.jsx(n.td,{children:`Builder`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Hide which concrete class gets created`}),t.jsx(n.td,{children:`Factory Method`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Create consistent families of objects`}),t.jsx(n.td,{children:`Abstract Factory`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Exactly one shared instance`}),t.jsx(n.td,{children:`Singleton (or one instance managed by DI)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Add features to an object at runtime, stackable`}),t.jsx(n.td,{children:`Decorator`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Make an incompatible interface fit`}),t.jsx(n.td,{children:`Adapter`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Simplify a complex subsystem`}),t.jsx(n.td,{children:`Facade`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lazy load, cache or guard access to an object`}),t.jsx(n.td,{children:`Proxy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tree of items where leaves and groups behave alike`}),t.jsx(n.td,{children:`Composite`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Request passes through a series of checks`}),t.jsx(n.td,{children:`Chain of Responsibility`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Undo/redo or queue requests`}),t.jsx(n.td,{children:`Command`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fixed steps with customisable parts`}),t.jsx(n.td,{children:`Template Method`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Proven solutions to common problems; fewer design mistakes`,`Shared vocabulary: saying Strategy explains a design in one word`,`Encourage OCP and loose coupling through interfaces and composition`,`Make extension points explicit`],cons:[`Overuse adds layers and indirection for problems you do not have`,`Some patterns work around missing language features (lambdas, sealed types)`,`Singleton and heavy inheritance-based patterns can hurt testability`,`Learning the name is easy; knowing when not to use it is the hard part`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Start from the `,t.jsx(n.strong,{children:`problem and the axis of change`}),`, then pick the pattern; never the other way round.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`composition-based patterns`}),` (Strategy, Decorator) over inheritance-based ones (Template Method) when either fits.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`lambdas`}),` for single-method strategies, commands and observers.`]}),`
`,t.jsxs(n.li,{children:[`Replace hand-rolled Singletons with a `,t.jsx(n.strong,{children:`single instance managed by your DI container`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Keep observers `,t.jsx(n.strong,{children:`fast or asynchronous`}),`; a slow listener blocks the subject.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Java I/O`}),` streams are Decorators: `,t.jsx(n.code,{children:`new BufferedReader(new InputStreamReader(new FileInputStream(f)))`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:t.jsx(n.code,{children:`java.util.Comparator`})}),` is a Strategy passed to `,t.jsx(n.code,{children:`Collections.sort`}),` and `,t.jsx(n.code,{children:`List.sort`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spring`}),`: beans are singletons by default (container-managed), `,t.jsx(n.code,{children:`@Transactional`}),` works through Proxies, `,t.jsx(n.code,{children:`JdbcTemplate`}),` is a Template Method, `,t.jsx(n.code,{children:`ApplicationEventPublisher`}),` is Observer.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Servlet filters and Spring Security`}),` form a Chain of Responsibility.`]}),`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Lombok `,t.jsx(n.code,{children:`@Builder`})]}),` and Java's `,t.jsx(n.code,{children:`HttpClient.newBuilder()`}),` and `,t.jsx(n.code,{children:`HttpRequest.newBuilder()`}),` are Builders.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kafka and other pub/sub systems`}),` are the Observer idea distributed across a network.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Records`}),` (Java 16) make immutable value classes trivial; a Builder is now mostly needed only for many optional fields.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sealed interfaces`}),` (Java 17) with `,t.jsx(n.strong,{children:`pattern matching for switch and record patterns`}),` (Java 21) give exhaustive, type-safe dispatch over a closed set of types. This replaces many uses of the `,t.jsx(n.strong,{children:`Visitor`}),` pattern, and the compiler warns when a case is missing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual threads`}),` (Java 21) make blocking code cheap, reducing the need for callback-heavy async patterns and complex thread-pool juggling. Note that pinning while holding a `,t.jsx(n.code,{children:`synchronized`}),` lock was largely removed in Java 24.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Lambdas and functional interfaces`}),` have turned Strategy, Command and Observer into one-liners in most modern codebases.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`State`}),t.jsx(n.th,{children:`Decorator`}),t.jsx(n.th,{children:`Proxy`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Who chooses the behaviour`}),t.jsx(n.td,{children:`The client`}),t.jsx(n.td,{children:`The object itself, as it transitions`}),t.jsx(n.td,{children:`The client, by wrapping`}),t.jsx(n.td,{children:`The proxy, transparently`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Objects know each other`}),t.jsx(n.td,{children:`Strategies are independent`}),t.jsx(n.td,{children:`States know the next state`}),t.jsx(n.td,{children:`Wraps one inner object`}),t.jsx(n.td,{children:`Wraps one real subject`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Typical purpose`}),t.jsx(n.td,{children:`Swap algorithm`}),t.jsx(n.td,{children:`Model lifecycle`}),t.jsx(n.td,{children:`Add responsibilities`}),t.jsx(n.td,{children:`Control access`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`coffee shop`}),`. `,t.jsx(n.strong,{children:`Builder`}),`: you order step by step: large, oat milk, extra shot, then "build". `,t.jsx(n.strong,{children:`Decorator`}),`: each add-on wraps the coffee and adds to the price. `,t.jsx(n.strong,{children:`Strategy`}),`: the cashier applies a regular, student or happy-hour pricing rule. `,t.jsx(n.strong,{children:`Observer`}),`: your buzzer goes off when the order is ready. `,t.jsx(n.strong,{children:`State`}),`: the order moves from placed to brewing to ready, and what you can do (cancel, pick up) depends on where it is. `,t.jsx(n.strong,{children:`Chain of Responsibility`}),`: a complaint goes to the barista, then the manager, then head office, until someone resolves it.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsxs(o,{q:`Strategy vs State: they look the same, so what is the difference?`,children:[t.jsxs(n.p,{children:[`Both have a context delegating to an interface with several implementations. The difference is `,t.jsx(n.strong,{children:`who switches`}),` and `,t.jsx(n.strong,{children:`why`}),`:`]}),t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strategy`}),`: the `,t.jsx(n.strong,{children:`client`}),` picks the algorithm (pricing rule, sort order). Strategies are independent and usually do not know about each other.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State`}),`: the `,t.jsx(n.strong,{children:`object transitions itself`}),` as events happen. Each state knows which state comes next (Created → Paid → Shipped) and what actions are legal.`]}),`
`]}),t.jsxs(n.p,{children:[`Strategy is about choosing `,t.jsx(n.em,{children:`how`}),` to do something; State is about behaviour changing with `,t.jsx(n.em,{children:`where the object is in its lifecycle`}),`.`]})]}),`
`,t.jsx(o,{q:`Why use Decorator instead of inheritance?`,children:t.jsxs(n.p,{children:[`With inheritance, every combination of features needs its own subclass: `,t.jsx(n.code,{children:`EncryptedCompressedFile`}),`, `,t.jsx(n.code,{children:`BufferedEncryptedFile`}),` and so on, an explosion of classes fixed at compile time. `,t.jsx(n.strong,{children:`Decorator`}),` wraps an object with another of the same interface, so features stack in any combination and order `,t.jsx(n.strong,{children:`at runtime`}),`, and each decorator has a single responsibility. It follows OCP (new feature = new decorator) and composition over inheritance. The cost is many small objects and stack traces through several wrappers.`]})}),`
`,t.jsxs(o,{q:`Why is Singleton sometimes considered an anti-pattern?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`It is `,t.jsx(n.strong,{children:`global mutable state`}),` in disguise: hidden dependencies, order-dependent bugs.`]}),`
`,t.jsxs(n.li,{children:[`It `,t.jsx(n.strong,{children:`hurts testability`}),`: callers use `,t.jsx(n.code,{children:`getInstance()`}),` directly, so you cannot inject a fake.`]}),`
`,t.jsxs(n.li,{children:[`It violates `,t.jsx(n.strong,{children:`SRP`}),` (manages its own lifecycle plus its job) and `,t.jsx(n.strong,{children:`DIP`}),` (callers depend on a concrete class).`]}),`
`,t.jsx(n.li,{children:`In multi-classloader or distributed setups, "one instance" is per classloader or per JVM, not per system.`}),`
`,t.jsx(n.li,{children:`Naive lazy implementations are not thread-safe.`}),`
`]}),t.jsx(n.p,{children:`Better: make a normal class and let the DI container create one instance and inject it. If you need a true Singleton, use the holder idiom or an enum.`})]}),`
`,t.jsxs(o,{q:`Factory Method vs Abstract Factory?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Factory Method`}),` creates `,t.jsx(n.strong,{children:`one product`}),`, letting a subclass or a method decide the concrete type (`,t.jsx(n.code,{children:`NotificationFactory.create(EMAIL)`}),`).`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Abstract Factory`}),` is an interface for creating `,t.jsx(n.strong,{children:`families of related products`}),` that must be used together (`,t.jsx(n.code,{children:`GuiFactory`}),` creating buttons, checkboxes and menus that all match the Mac or Windows look). Abstract factories are often implemented with several factory methods. Use Abstract Factory when consistency across a set of products matters.`]})]}),`
`,t.jsxs(o,{q:`Where does the Observer pattern appear in real systems?`,children:[t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`UI and event listeners`}),`: button click handlers, JavaScript `,t.jsx(n.code,{children:`addEventListener`}),`, Android listeners.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Frameworks`}),`: Spring `,t.jsx(n.code,{children:`ApplicationEvent`}),` and `,t.jsx(n.code,{children:`@EventListener`}),`, Java `,t.jsx(n.code,{children:`PropertyChangeListener`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reactive streams`}),`: RxJava, Project Reactor, the `,t.jsx(n.code,{children:`java.util.concurrent.Flow`}),` API.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Distributed pub/sub`}),`: Kafka, SNS, Redis pub/sub and webhooks are Observer across processes, with a broker decoupling publisher and subscribers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Databases`}),`: change data capture and triggers notify downstream consumers.`]}),`
`]}),t.jsx(n.p,{children:`The key benefit is that the subject does not know concrete subscribers, so new reactions are added without touching it.`})]}),`
`,t.jsx(o,{q:`When would you use Chain of Responsibility?`,children:t.jsx(n.p,{children:`When a request should pass through a sequence of independent handlers, each of which can process it, modify it, or stop it, and the set or order of handlers should be configurable. Examples: HTTP middleware (auth, rate limit, logging, validation), servlet filters, expense approval (manager, director, VP by amount), and logging frameworks passing events up appender chains. It keeps each check small and single-purpose, and new handlers are added without changing the others.`})}),`
`,t.jsx(o,{q:`How do modern Java features change the way you apply patterns?`,children:t.jsxs(n.p,{children:[`Lambdas make single-method patterns (Strategy, Command, Observer) one-liners. Records remove boilerplate for immutable value objects, reducing the need for Builders for small types. Sealed interfaces plus pattern matching for `,t.jsx(n.code,{children:`switch`}),` give exhaustive dispatch over closed hierarchies, often replacing Visitor. Virtual threads let you write simple blocking code at high concurrency instead of complex async callbacks. The patterns' ideas remain; their implementation gets lighter.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Know the `,t.jsx(n.strong,{children:`problem each pattern solves`}),`, not just its diagram. In interviews, reach first for Strategy (varying rules), State (lifecycles), Observer (events), Factory and Builder (creation), Decorator (stackable features) and Chain of Responsibility (pipelines), and justify each with a concrete requirement.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};