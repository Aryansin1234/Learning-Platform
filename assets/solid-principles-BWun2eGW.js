import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`SOLID & OOP Principles`,summary:`The object-oriented basics and the five SOLID principles that interviewers expect you to apply when designing classes.`,level:`Core`,tags:[`OOP`,`SOLID`,`SRP`,`OCP`,`LSP`,`ISP`,`DIP`,`composition`,`LLD interview`],order:1};function r(e){let n={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Good low-level design means classes that are `,t.jsx(n.strong,{children:`easy to change without breaking`}),`. The four OOP pillars give you the tools (encapsulation, abstraction, inheritance, polymorphism); `,t.jsx(n.strong,{children:`SOLID`}),` tells you how to use them: one reason to change per class, extend without modifying, honour contracts in subtypes, keep interfaces small, and depend on abstractions.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Object-oriented programming (OOP)`}),` models a system as objects that bundle state and behaviour and interact through well-defined interfaces.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SOLID`}),` is a set of five design principles, collected by Robert C. Martin, for keeping object-oriented code maintainable: `,t.jsx(n.strong,{children:`S`}),`ingle responsibility, `,t.jsx(n.strong,{children:`O`}),`pen/closed, `,t.jsx(n.strong,{children:`L`}),`iskov substitution, `,t.jsx(n.strong,{children:`I`}),`nterface segregation, `,t.jsx(n.strong,{children:`D`}),`ependency inversion.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`the-four-oop-pillars`,children:`The four OOP pillars`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pillar`}),t.jsx(n.th,{children:`Idea`}),t.jsx(n.th,{children:`Java mechanism`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Encapsulation`}),t.jsx(n.td,{children:`Hide internal state; expose behaviour`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`private`}),` fields, methods that enforce invariants`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`account.withdraw(50)`}),` checks balance; no public `,t.jsx(n.code,{children:`balance`}),` field`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Abstraction`}),t.jsx(n.td,{children:`Show what, hide how`}),t.jsx(n.td,{children:`Interfaces, abstract classes`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`PaymentGateway.charge()`}),` hides Stripe vs PayPal details`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inheritance`}),t.jsx(n.td,{children:`Reuse and specialise a base type`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`extends`}),`, `,t.jsx(n.code,{children:`implements`})]}),t.jsx(n.td,{children:t.jsx(n.code,{children:`Car extends Vehicle`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Polymorphism`}),t.jsx(n.td,{children:`One interface, many implementations, chosen at runtime`}),t.jsx(n.td,{children:`Overriding, interface dispatch`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`List<Shape>`}),` where each `,t.jsx(n.code,{children:`shape.area()`}),` runs its own code`]})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public class BankAccount {
    private long balanceCents;                 // encapsulated: no direct access

    public void withdraw(long cents) {
        if (cents <= 0 || cents > balanceCents) throw new IllegalArgumentException("invalid amount");
        balanceCents -= cents;                 // invariant: balance never negative
    }
}
`})}),`
`,t.jsx(n.h2,{id:`the-solid-principles`,children:`The SOLID principles`}),`
`,t.jsx(n.h3,{id:`s-single-responsibility-principle`,children:`S: Single Responsibility Principle`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsxs(n.p,{children:[`A class should have `,t.jsx(n.strong,{children:`one reason to change`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`A "reason to change" is an actor or concern: business rules, persistence, formatting. Mixing them means a change to the report format can break the tax calculation.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Bad: three reasons to change in one class
class Invoice {
    double total() { /* pricing rules */ return 0; }
    void saveToDb() { /* SQL */ }
    String toPdf() { /* layout */ return ""; }
}

// Good: each class has one job
class Invoice { double total() { return 0; } }
class InvoiceRepository { void save(Invoice i) { } }
class InvoicePdfRenderer { byte[] render(Invoice i) { return new byte[0]; } }
`})}),`
`,t.jsx(n.h3,{id:`o-openclosed-principle`,children:`O: Open/Closed Principle`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsxs(n.p,{children:[`Software entities should be `,t.jsx(n.strong,{children:`open for extension, closed for modification`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`Add new behaviour by adding new code (a new class), not by editing existing, tested code. The usual tool is polymorphism instead of `,t.jsx(n.code,{children:`if`}),`/`,t.jsx(n.code,{children:`switch`}),` on type.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Bad: every new shipping method means editing this method
double cost(Order o, String method) {
    if (method.equals("STANDARD")) return 5;
    else if (method.equals("EXPRESS")) return 15;
    throw new IllegalArgumentException();
}

// Good: new methods are new classes; ShippingService never changes
interface ShippingPolicy { double cost(Order o); }
class StandardShipping implements ShippingPolicy { public double cost(Order o) { return 5; } }
class ExpressShipping  implements ShippingPolicy { public double cost(Order o) { return 15; } }

class ShippingService {
    double quote(Order o, ShippingPolicy policy) { return policy.cost(o); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% OCP: ShippingService depends on the interface; new policies plug in without edits
classDiagram
  class ShippingService {
    +quote(Order, ShippingPolicy) double
  }
  class ShippingPolicy {
    <<interface>>
    +cost(Order) double
  }
  class StandardShipping
  class ExpressShipping
  class DroneShipping
  ShippingService ..> ShippingPolicy : uses
  ShippingPolicy <|.. StandardShipping
  ShippingPolicy <|.. ExpressShipping
  ShippingPolicy <|.. DroneShipping
`})}),`
`,t.jsx(n.h3,{id:`l-liskov-substitution-principle`,children:`L: Liskov Substitution Principle`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsxs(n.p,{children:[`Objects of a subtype must be usable wherever the base type is expected, `,t.jsx(n.strong,{children:`without breaking correctness`}),`.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`A subtype may not strengthen preconditions, weaken postconditions or break invariants of the parent. The classic violation is `,t.jsx(n.code,{children:`Square extends Rectangle`}),`:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class Rectangle {
    protected int w, h;
    void setWidth(int w)  { this.w = w; }
    void setHeight(int h) { this.h = h; }
    int area() { return w * h; }
}
class Square extends Rectangle {
    @Override void setWidth(int w)  { this.w = w; this.h = w; }  // silently changes height
    @Override void setHeight(int h) { this.w = h; this.h = h; }
}

void resize(Rectangle r) {
    r.setWidth(5);
    r.setHeight(4);
    assert r.area() == 20;   // fails for Square: area is 16
}
`})}),`
`,t.jsxs(n.p,{children:[`Fix: do not model "is-a" from geometry; model by behaviour. Make both implement a `,t.jsx(n.code,{children:`Shape`}),` interface with `,t.jsx(n.code,{children:`area()`}),`, and make them immutable if needed.`]}),`
`,t.jsxs(n.p,{children:[`Other common LSP smells: a subclass that throws `,t.jsx(n.code,{children:`UnsupportedOperationException`}),` for an inherited method (e.g. a read-only list's `,t.jsx(n.code,{children:`add`}),`), or an override that silently does nothing.`]}),`
`,t.jsx(n.h3,{id:`i-interface-segregation-principle`,children:`I: Interface Segregation Principle`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsx(n.p,{children:`Clients should not be forced to depend on methods they do not use.`}),`
`]}),`
`,t.jsx(n.p,{children:`Prefer several small, role-based interfaces over one fat one.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Bad: a basic printer must implement fax and scan
interface Machine { void print(Doc d); void scan(Doc d); void fax(Doc d); }

// Good: role interfaces, combine as needed
interface Printer { void print(Doc d); }
interface Scanner { void scan(Doc d); }
interface Fax     { void fax(Doc d); }

class BasicPrinter implements Printer { public void print(Doc d) { } }
class OfficeMachine implements Printer, Scanner, Fax {
    public void print(Doc d) { } public void scan(Doc d) { } public void fax(Doc d) { }
}
`})}),`
`,t.jsx(n.h3,{id:`d-dependency-inversion-principle`,children:`D: Dependency Inversion Principle`}),`
`,t.jsxs(n.blockquote,{children:[`
`,t.jsxs(n.p,{children:[`High-level modules should not depend on low-level modules; `,t.jsx(n.strong,{children:`both should depend on abstractions`}),`.`]}),`
`]}),`
`,t.jsx(n.p,{children:`The business logic owns the interface; infrastructure implements it. Then you can swap MySQL for DynamoDB, or use an in-memory fake in tests, without touching the business code.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Bad: business logic hard-wired to a concrete class
class OrderService {
    private final MySqlOrderRepository repo = new MySqlOrderRepository();
}

// Good: depend on an abstraction, receive the implementation (constructor injection)
interface OrderRepository { void save(Order o); }

class OrderService {
    private final OrderRepository repo;
    OrderService(OrderRepository repo) { this.repo = repo; }
    void place(Order o) { repo.save(o); }
}
class MySqlOrderRepository implements OrderRepository { public void save(Order o) { } }
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% DIP: the arrow of source-code dependency points from infrastructure to the abstraction
classDiagram
  direction LR
  class OrderService {
    -OrderRepository repo
    +place(Order)
  }
  class OrderRepository {
    <<interface>>
    +save(Order)
  }
  class MySqlOrderRepository
  class InMemoryOrderRepository
  OrderService --> OrderRepository
  OrderRepository <|.. MySqlOrderRepository
  OrderRepository <|.. InMemoryOrderRepository
`})}),`
`,t.jsxs(n.p,{children:[`Here is the same idea at runtime with a payment dependency. `,t.jsx(n.code,{children:`OrderService`}),` only knows the `,t.jsx(n.code,{children:`PaymentGateway`}),` interface; the composition root decides that the real object behind it is a `,t.jsx(n.code,{children:`StripeGateway`}),`.`]}),`
`,t.jsx(s,{title:`DIP at runtime: OrderService calls an interface, not Stripe`,height:320,nodes:[{id:`main`,label:`AppConfig`,sub:`composition root`,x:12,y:18,kind:`client`},{id:`svc`,label:`OrderService`,sub:`business logic`,x:12,y:74,kind:`service`},{id:`port`,label:`PaymentGateway`,sub:`interface`,x:48,y:74,kind:`lb`},{id:`impl`,label:`StripeGateway`,sub:`implements it`,x:84,y:74,kind:`worker`},{id:`stripe`,label:`Stripe API`,sub:`external`,x:84,y:18,kind:`external`}],steps:[{from:`main`,to:`impl`,label:`new StripeGateway(apiKey)`,detail:`At startup the composition root (or Spring) builds the concrete low-level object.`},{from:`main`,to:`svc`,label:`new OrderService(gateway)`,detail:`The gateway is injected through the constructor typed as PaymentGateway. OrderService never says new StripeGateway.`},{from:`svc`,to:`port`,label:`gateway.charge(orderId, 4999)`,detail:`Business code calls the abstraction it owns. It compiles against the interface only.`},{from:`port`,to:`impl`,label:`dynamic dispatch: charge(...)`,detail:`The JVM routes the call to whatever implementation was injected, here StripeGateway.`},{from:`impl`,to:`stripe`,label:`POST /v1/payment_intents`,detail:`Only the low-level class knows HTTP, API keys and Stripe-specific fields.`},{from:`stripe`,to:`impl`,label:`200 pi_3Nx... succeeded`,tone:`ok`,detail:`Stripe confirms the charge.`},{from:`impl`,to:`svc`,label:`PaymentResult.success(txnId)`,tone:`ok`,detail:`The result comes back as a domain type, not a Stripe DTO, so nothing Stripe-specific leaks upward.`},{from:`svc`,to:`svc`,label:`order.markPaid(); repo.save()`,detail:`In tests you inject a FakePaymentGateway instead and this flow runs with no network at all.`}]}),`
`,t.jsx(n.h3,{id:`solid-at-a-glance`,children:`SOLID at a glance`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Principle`}),t.jsx(n.th,{children:`One-line rule`}),t.jsx(n.th,{children:`Smell when violated`}),t.jsx(n.th,{children:`Typical fix`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SRP`}),t.jsx(n.td,{children:`One reason to change`}),t.jsx(n.td,{children:`God class, huge files, unrelated methods`}),t.jsx(n.td,{children:`Split by responsibility`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`OCP`}),t.jsx(n.td,{children:`Extend, do not modify`}),t.jsxs(n.td,{children:[`Growing `,t.jsx(n.code,{children:`switch`}),` on type`]}),t.jsx(n.td,{children:`Polymorphism, Strategy`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`LSP`}),t.jsx(n.td,{children:`Subtypes keep the contract`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`instanceof`}),` checks, `,t.jsx(n.code,{children:`UnsupportedOperationException`})]}),t.jsx(n.td,{children:`Rethink hierarchy, composition`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`ISP`}),t.jsx(n.td,{children:`Small, focused interfaces`}),t.jsx(n.td,{children:`Empty or throwing method stubs`}),t.jsx(n.td,{children:`Split into role interfaces`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DIP`}),t.jsx(n.td,{children:`Depend on abstractions`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`new ConcreteThing()`}),` inside business logic`]}),t.jsx(n.td,{children:`Interfaces plus injection`})]})]})]}),`
`,t.jsx(n.h2,{id:`other-principles-worth-naming`,children:`Other principles worth naming`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DRY (Don't Repeat Yourself)`}),`: every piece of knowledge has one authoritative place. Duplicate code is fine if it represents different knowledge that may diverge; do not merge things that only look alike.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`KISS (Keep It Simple)`}),`: the simplest design that meets the requirements wins. Complexity must earn its place.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`YAGNI (You Aren't Gonna Need It)`}),`: do not build for hypothetical future requirements. Leave extension points, not extensions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Composition over inheritance`}),`: build behaviour by holding references to other objects (has-a) rather than extending classes (is-a). It avoids fragile base classes and deep hierarchies and lets you swap behaviour at runtime.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Law of Demeter ("talk to friends, not strangers")`}),`: a method should call methods on itself, its fields, its parameters and objects it creates, not on objects returned by them. `,t.jsx(n.code,{children:`order.getCustomer().getAddress().getCity()`}),` couples you to three classes; prefer `,t.jsx(n.code,{children:`order.shippingCity()`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`High cohesion, low coupling`}),`: cohesion is how strongly a class's members belong together (want high); coupling is how much classes depend on each other's internals (want low). Most of SOLID is a recipe for this.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`// Composition: behaviour is plugged in, not inherited
interface FlyBehavior { void fly(); }
class Duck {
    private FlyBehavior flyBehavior;
    Duck(FlyBehavior fb) { this.flyBehavior = fb; }
    void setFlyBehavior(FlyBehavior fb) { this.flyBehavior = fb; }  // change at runtime
    void performFly() { flyBehavior.fly(); }
}
`})}),`
`,t.jsx(n.h2,{id:`how-to-approach-an-lld-interview`,children:`How to approach an LLD interview`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% A repeatable order for any machine-coding or LLD round
flowchart TD
  A["1 Clarify requirements · scope, actors, must-haves"] --> B["2 Identify entities · nouns become classes"]
  B --> C["3 Define relationships · class diagram"]
  C --> D["4 Define APIs and interfaces · verbs become methods"]
  D --> E["5 Apply patterns · Strategy, Factory, Observer, State"]
  E --> F["6 Handle concurrency · locks, atomic ops, thread-safe collections"]
  F --> G["7 Discuss extensibility · new types, new rules, scale"]
`})}),`
`,t.jsxs(n.ol,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clarify requirements`}),`: list functional requirements, agree what is out of scope, ask about scale and concurrency.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Identify entities`}),`: underline the nouns (Parking lot, Spot, Vehicle, Ticket). Separate entities (have identity) from value objects (Money, Address).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Relationships`}),`: association, aggregation, composition, inheritance. Sketch a class diagram with multiplicities.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Interfaces and APIs`}),`: the verbs become methods. Define interfaces for anything likely to vary.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Patterns`}),`: apply only where they solve a stated problem (pricing varies → Strategy; object lifecycle → State).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Concurrency`}),`: identify shared mutable state and how you protect it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extensibility`}),`: show how a new requirement is a new class, not an edit (OCP).`]}),`
`]}),`
`,t.jsx(n.p,{children:`Write compilable, clean code for the core flow; leave getters and boilerplate out.`}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages`,children:`Advantages and disadvantages`}),`
`,t.jsx(i,{pros:[`Changes stay local: new features become new classes`,`Testable: dependencies on interfaces can be faked`,`Readable: small classes with clear names and one job`,`Common vocabulary for design discussions and reviews`],cons:[`Over-application creates many tiny classes and indirection`,`Abstractions introduced too early often guess the wrong axis of change`,`Interfaces with a single implementation can be noise`,`Principles conflict at times (DRY vs decoupling); judgement still required`]}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Apply principles `,t.jsx(n.strong,{children:`when the change arrives or is clearly expected`}),`, not speculatively (YAGNI).`]}),`
`,t.jsxs(n.li,{children:[`Make fields `,t.jsx(n.code,{children:`private final`}),` by default; prefer `,t.jsx(n.strong,{children:`immutable`}),` value objects (Java `,t.jsx(n.code,{children:`record`}),`).`]}),`
`,t.jsxs(n.li,{children:[`Inject dependencies through `,t.jsx(n.strong,{children:`constructors`}),`; avoid static singletons in business logic.`]}),`
`,t.jsxs(n.li,{children:[`Prefer `,t.jsx(n.strong,{children:`interfaces for roles`}),` and composition for reuse; use inheritance for true, stable is-a relationships.`]}),`
`,t.jsxs(n.li,{children:[`Name classes after responsibilities (`,t.jsx(n.code,{children:`InvoicePdfRenderer`}),`), not vague roles (`,t.jsx(n.code,{children:`InvoiceManager`}),`).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Spring Framework`}),` is built on DIP: your services depend on interfaces, and the container injects implementations.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`JDBC`}),` is DIP plus OCP: code depends on `,t.jsx(n.code,{children:`java.sql.Connection`}),`; each database vendor ships a driver implementation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Java Collections`}),` show ISP and LSP: `,t.jsx(n.code,{children:`List`}),`, `,t.jsx(n.code,{children:`Set`}),` and `,t.jsx(n.code,{children:`Queue`}),` are separate role interfaces, while `,t.jsx(n.code,{children:`Collections.unmodifiableList`}),` throwing on `,t.jsx(n.code,{children:`add`}),` is a well-known LSP compromise.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Servlet filters and Spring interceptors`}),` extend request handling by adding new classes, not editing the dispatcher (OCP).`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Records`}),` (Java 16) make immutable value objects one line, encouraging encapsulated, side-effect-free data.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sealed interfaces`}),` (Java 17) plus `,t.jsx(n.strong,{children:`pattern matching for switch`}),` (Java 21) let you model closed hierarchies explicitly. For a fixed set of types, an exhaustive `,t.jsx(n.code,{children:`switch`}),` is now a valid alternative to OCP-style polymorphism; for open sets, interfaces still win.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Data-oriented programming`}),` in Java (records, sealed types, pattern matching) is pushing some designs away from deep class hierarchies toward plain data plus functions.`]}),`
`,t.jsxs(n.li,{children:[`Interviewers increasingly accept `,t.jsx(n.strong,{children:`functional interfaces and lambdas`}),` as lightweight strategies instead of a full class per behaviour.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`comparison-with-related-concepts`,children:`Comparison with related concepts`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{}),t.jsx(n.th,{children:`Interface`}),t.jsx(n.th,{children:`Abstract class`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsx(n.td,{children:`Constants only (no instance fields)`}),t.jsx(n.td,{children:`Can hold instance fields`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Methods`}),t.jsxs(n.td,{children:[`Abstract, `,t.jsx(n.code,{children:`default`}),`, `,t.jsx(n.code,{children:`static`}),`, `,t.jsx(n.code,{children:`private`})]}),t.jsx(n.td,{children:`Abstract and concrete`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Constructors`}),t.jsx(n.td,{children:`No`}),t.jsx(n.td,{children:`Yes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multiple inheritance`}),t.jsx(n.td,{children:`A class can implement many`}),t.jsx(n.td,{children:`A class can extend only one`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Use for`}),t.jsxs(n.td,{children:[`A role or capability (`,t.jsx(n.code,{children:`Comparable`}),`, `,t.jsx(n.code,{children:`Payable`}),`)`]}),t.jsx(n.td,{children:`A shared base with common state and code (template)`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`kitchen`}),`. SRP: the chef cooks, the dishwasher washes, the cashier takes money. OCP: adding a pizza oven does not require rebuilding the stove. LSP: any "oven" you buy must actually heat food, not just look like one. ISP: the toaster does not come with a fax button. DIP: appliances plug into a `,t.jsx(n.strong,{children:`standard wall socket`}),` (the abstraction), not wired straight into the power plant.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`Explain each SOLID principle with a one-line example.`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`SRP`}),`: `,t.jsx(n.code,{children:`Invoice`}),` calculates totals; `,t.jsx(n.code,{children:`InvoiceRepository`}),` saves; `,t.jsx(n.code,{children:`InvoicePdfRenderer`}),` formats. Each has one reason to change.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`OCP`}),`: adding drone delivery means adding `,t.jsx(n.code,{children:`DroneShipping implements ShippingPolicy`}),`, not editing a `,t.jsx(n.code,{children:`switch`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LSP`}),`: any `,t.jsx(n.code,{children:`PaymentMethod`}),` subtype must complete `,t.jsx(n.code,{children:`pay()`}),` with the same contract; a `,t.jsx(n.code,{children:`GiftCard`}),` that silently ignores amounts over its balance breaks callers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ISP`}),`: split `,t.jsx(n.code,{children:`Machine`}),` into `,t.jsx(n.code,{children:`Printer`}),`, `,t.jsx(n.code,{children:`Scanner`}),`, `,t.jsx(n.code,{children:`Fax`}),` so a basic printer does not stub out fax.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`DIP`}),`: `,t.jsx(n.code,{children:`OrderService`}),` depends on an `,t.jsx(n.code,{children:`OrderRepository`}),` interface; MySQL and in-memory implementations are injected.`]}),`
`]})}),`
`,t.jsxs(o,{q:`Give an example of a Liskov Substitution violation and how to fix it.`,children:[t.jsxs(n.p,{children:[t.jsx(n.code,{children:`Square extends Rectangle`}),`. Rectangle's contract is that width and height are independent. Square overrides `,t.jsx(n.code,{children:`setWidth`}),` to also set height, so code like `,t.jsx(n.code,{children:`r.setWidth(5); r.setHeight(4); assert r.area() == 20`}),` fails for a Square (area 16). Square cannot substitute for Rectangle.`]}),t.jsxs(n.p,{children:[`Fixes: do not inherit; have both implement a `,t.jsx(n.code,{children:`Shape`}),` interface with `,t.jsx(n.code,{children:`area()`}),`; or make shapes immutable so there are no setters whose contract can be broken. The lesson: inheritance must follow `,t.jsx(n.strong,{children:`behavioural`}),` compatibility, not real-world taxonomy.`]})]}),`
`,t.jsxs(o,{q:`Composition vs inheritance: when do you prefer each?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Inheritance`}),` (is-a) gives code reuse and polymorphism but couples the subclass tightly to the parent's implementation. Changes in the base class can break subclasses (fragile base class), hierarchies get deep, and behaviour is fixed at compile time.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Composition`}),` (has-a) assembles behaviour from smaller objects behind interfaces. It is looser, testable, and behaviour can be swapped at runtime (the Strategy pattern).`]}),t.jsx(n.p,{children:`Prefer composition by default. Use inheritance when there is a true, stable is-a relationship and the subclass honours the full contract (LSP), or for framework template classes designed for extension.`})]}),`
`,t.jsxs(o,{q:`Interface vs abstract class in Java: how do you choose?`,children:[t.jsxs(n.p,{children:[`Use an `,t.jsx(n.strong,{children:`interface`}),` to define a capability or role that unrelated classes can share, especially when a class may need several (`,t.jsx(n.code,{children:`Comparable`}),`, `,t.jsx(n.code,{children:`Runnable`}),`, `,t.jsx(n.code,{children:`PaymentGateway`}),`). Since Java 8 interfaces can have `,t.jsx(n.code,{children:`default`}),` methods, but they cannot hold instance state.`]}),t.jsxs(n.p,{children:[`Use an `,t.jsx(n.strong,{children:`abstract class`}),` when subclasses share `,t.jsx(n.strong,{children:`state and implementation`}),`, for example a template method with common fields and a constructor. A class can extend only one.`]}),t.jsxs(n.p,{children:[`A common combination: an interface for the contract plus an optional abstract base class that implements the boilerplate (`,t.jsx(n.code,{children:`List`}),` and `,t.jsx(n.code,{children:`AbstractList`}),`).`]})]}),`
`,t.jsxs(o,{q:`What is the difference between the Dependency Inversion Principle and dependency injection?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`DIP`}),` is a design principle about the `,t.jsx(n.strong,{children:`direction of dependencies`}),`: high-level policy and low-level details both depend on an abstraction, and the abstraction belongs to the high-level module.`]}),t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Dependency injection`}),` is a technique for `,t.jsx(n.strong,{children:`supplying`}),` dependencies from outside (constructor, setter, or a container like Spring or Guice) instead of the class creating them with `,t.jsx(n.code,{children:`new`}),`.`]}),t.jsx(n.p,{children:`DI is the usual way to achieve DIP, but they are independent: you can inject a concrete class (DI without DIP), or use a factory or service locator to get an interface implementation (DIP without DI).`})]}),`
`,t.jsxs(o,{q:`What are coupling and cohesion, and how does SOLID relate to them?`,children:[t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Cohesion`}),` measures how closely the responsibilities within one module belong together; `,t.jsx(n.strong,{children:`coupling`}),` measures how much one module depends on others. Good designs have `,t.jsx(n.strong,{children:`high cohesion and low coupling`}),`, so changes stay local.`]}),t.jsx(n.p,{children:`SRP and ISP raise cohesion (each class or interface has one focused purpose). DIP, OCP and the Law of Demeter lower coupling (depend on abstractions and immediate collaborators only). LSP keeps polymorphism safe so low coupling via interfaces actually works.`})]}),`
`,t.jsx(o,{q:`How do you structure your answer in an LLD interview?`,children:t.jsx(n.p,{children:`Clarify requirements and scope first, then identify entities from the nouns, draw a class diagram with relationships and multiplicities, define interfaces and method signatures from the verbs, apply design patterns where a requirement varies, address concurrency on shared state, and finish by showing how a new requirement (a new vehicle type, a new pricing rule) is added with a new class rather than edits. Code the core flow cleanly and explain trade-offs as you go.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`SOLID is about `,t.jsx(n.strong,{children:`managing change`}),`: keep responsibilities separate, extend through abstractions, keep subtypes honest, keep interfaces small and point dependencies at interfaces. In interviews, name the principle, show a small bad-vs-good example, and justify each abstraction with a real requirement.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};