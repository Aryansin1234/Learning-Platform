import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Design a Parking Lot`,summary:`A complete low-level design walkthrough: requirements, classes, allocation and pricing strategies, concurrency and extensions.`,level:`Intermediate`,tags:[`LLD`,`parking lot`,`class diagram`,`Strategy`,`Factory`,`concurrency`,`machine coding`],order:3};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`The parking lot is the classic LLD warm-up. A strong answer clarifies scope, models `,t.jsx(n.strong,{children:`ParkingLot → Floor → Spot`}),`, `,t.jsx(n.strong,{children:`Vehicle`}),`, `,t.jsx(n.strong,{children:`Ticket`}),` and `,t.jsx(n.strong,{children:`Payment`}),`, plugs in `,t.jsx(n.strong,{children:`Strategy`}),` for spot allocation and pricing, uses `,t.jsx(n.strong,{children:`atomic spot claiming`}),` so two cars never get the same spot, and shows that new vehicle types or pricing rules are new classes, not edits.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Design the object model and core code for a multi-floor parking lot that issues tickets at entry gates, assigns a suitable spot, and charges a fee at exit. The interviewer is testing `,t.jsx(n.strong,{children:`object modelling, SOLID, patterns and concurrency`}),`, not distributed systems.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The lot has multiple `,t.jsx(n.strong,{children:`floors`}),`; each floor has spots of different `,t.jsx(n.strong,{children:`types`}),`: compact, regular, large, motorcycle, EV.`]}),`
`,t.jsxs(n.li,{children:[`Vehicles: `,t.jsx(n.strong,{children:`motorcycle, car, truck`}),` (extensible). Each vehicle type can park in certain spot types.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Entry gate`}),`: identify vehicle, find a free compatible spot, issue a `,t.jsx(n.strong,{children:`ticket`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exit gate`}),`: scan ticket, compute `,t.jsx(n.strong,{children:`fee`}),` by duration and vehicle type, accept `,t.jsx(n.strong,{children:`payment`}),` (cash, card, UPI), free the spot.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Display boards`}),` show free spots per type on each floor.`]}),`
`,t.jsxs(n.li,{children:[`Several entry and exit gates operate `,t.jsx(n.strong,{children:`concurrently`}),`.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`No double allocation of a spot, even with simultaneous entries.`}),`
`,t.jsx(n.li,{children:`Allocation in constant or near-constant time.`}),`
`,t.jsx(n.li,{children:`Easy to add spot types, vehicle types, pricing rules and payment methods.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsx(n.p,{children:`Reservations, online booking and multi-lot management (discuss as extensions), and hardware integration such as camera number-plate recognition.`}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ParkingLot`})}),t.jsx(n.td,{children:`Root aggregate; holds floors and gates; entry point for park and unpark (one instance per lot)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ParkingFloor`})}),t.jsx(n.td,{children:`Holds spots grouped by type; tracks availability for its display board`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ParkingSpot`})}),t.jsx(n.td,{children:`One spot with an id, type and occupancy; claimed atomically`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SpotType`})}),t.jsx(n.td,{children:`Enum: MOTORCYCLE, COMPACT, REGULAR, LARGE, EV`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Vehicle`})}),t.jsxs(n.td,{children:[`Plate number and `,t.jsx(n.code,{children:`VehicleType`}),`; knows which spot types fit`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Ticket`})}),t.jsx(n.td,{children:`Ticket id, vehicle, spot, entry time, status`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`EntryGate`}),` / `,t.jsx(n.code,{children:`ExitGate`})]}),t.jsx(n.td,{children:`Issue tickets / close tickets and take payment`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SpotAllocationStrategy`})}),t.jsx(n.td,{children:`Picks a spot (nearest, by floor, by type)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PricingStrategy`})}),t.jsx(n.td,{children:`Computes the fee from ticket and exit time`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Payment`}),` / `,t.jsx(n.code,{children:`PaymentProcessor`})]}),t.jsx(n.td,{children:`Payment record and pluggable payment methods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DisplayBoard`})}),t.jsx(n.td,{children:`Observer that shows free counts`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Core model: composition from lot down to spot, strategies plugged into the lot
classDiagram
  direction TB
  class ParkingLot {
    -List~ParkingFloor~ floors
    -SpotAllocationStrategy allocation
    -PricingStrategy pricing
    -Map activeTickets
    +park(Vehicle) Ticket
    +unpark(String ticketId, PaymentMethod) Payment
  }
  class ParkingFloor {
    -int number
    -Map spotsByType
    +spotsOf(SpotType) List~ParkingSpot~
    +freeCount(SpotType) int
  }
  class ParkingSpot {
    -String id
    -SpotType type
    -AtomicReference~Vehicle~ occupant
    +tryOccupy(Vehicle) boolean
    +release()
  }
  class Vehicle {
    <<abstract>>
    -String plate
    +allowedSpots() Set~SpotType~
  }
  class Car
  class Motorcycle
  class Truck
  class Ticket {
    -String id
    -Vehicle vehicle
    -ParkingSpot spot
    -Instant entryTime
    -TicketStatus status
  }
  class SpotAllocationStrategy {
    <<interface>>
    +allocate(List~ParkingFloor~, Vehicle) Optional~ParkingSpot~
  }
  class PricingStrategy {
    <<interface>>
    +fee(Ticket, Instant) Money
  }
  class EntryGate
  class ExitGate
  class DisplayBoard
  ParkingLot "1" *-- "many" ParkingFloor
  ParkingFloor "1" *-- "many" ParkingSpot
  ParkingLot o-- SpotAllocationStrategy
  ParkingLot o-- PricingStrategy
  ParkingLot "1" *-- "many" EntryGate
  ParkingLot "1" *-- "many" ExitGate
  ParkingFloor --> DisplayBoard : notifies
  Vehicle <|-- Car
  Vehicle <|-- Motorcycle
  Vehicle <|-- Truck
  Ticket --> Vehicle
  Ticket --> ParkingSpot
`})}),`
`,t.jsx(n.h2,{id:`step-4-core-flow`,children:`Step 4: Core flow`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Entry, park, exit and pay
sequenceDiagram
  autonumber
  actor D as Driver
  participant EG as EntryGate
  participant L as ParkingLot
  participant S as AllocationStrategy
  participant P as ParkingSpot
  participant XG as ExitGate
  participant PR as PricingStrategy
  D->>EG: arrive with vehicle
  EG->>L: park(vehicle)
  L->>S: allocate(floors, vehicle)
  S->>P: tryOccupy(vehicle) via CAS
  P-->>S: true
  S-->>L: spot F2-R17
  L-->>EG: Ticket T123
  EG-->>D: print ticket
  Note over D,P: some hours later
  D->>XG: scan T123
  XG->>L: unpark(T123, CARD)
  L->>PR: fee(ticket, now)
  PR-->>L: amount
  L->>L: charge payment
  L->>P: release()
  L-->>XG: Payment receipt
  XG-->>D: gate opens
`})}),`
`,t.jsx(n.p,{children:`The same flow as an animation, from the car arriving at the entry gate to the exit gate opening after payment.`}),`
`,t.jsx(s,{title:`Park and unpark: entry, spot claim, ticket, fee, payment`,height:360,nodes:[{id:`entry`,label:`EntryGate`,sub:`gate E1`,x:10,y:20,kind:`client`},{id:`lot`,label:`ParkingLot`,sub:`aggregate root`,x:40,y:50,kind:`service`},{id:`alloc`,label:`NearestSpotStrategy`,sub:`allocation`,x:72,y:15,kind:`worker`},{id:`spot`,label:`ParkingSpot F2-R17`,sub:`AtomicReference`,x:90,y:50,kind:`db`},{id:`exit`,label:`ExitGate`,sub:`gate X1`,x:10,y:80,kind:`client`},{id:`price`,label:`HourlyPricing`,sub:`pricing`,x:72,y:85,kind:`worker`}],steps:[{from:`entry`,to:`lot`,label:`park(Vehicle KA01, CAR)`,detail:`The entry gate reads the plate and asks the lot for a spot.`},{from:`lot`,to:`alloc`,label:`allocate(floors, vehicle)`,detail:`The lot delegates the choice to the injected strategy.`},{from:`alloc`,to:`spot`,label:`tryOccupy(v): CAS null to v`,tone:`ok`,detail:`The strategy scans compatible spots and claims one atomically. If the CAS fails, another gate won and it tries the next spot.`},{from:`lot`,to:`entry`,label:`Ticket T123 (F2-R17, 09:05)`,tone:`ok`,detail:`The lot stores the ticket in a ConcurrentHashMap and the gate prints it.`},{from:`exit`,to:`lot`,label:`unpark(T123, CARD)`,detail:`Hours later the driver scans the ticket. activeTickets.remove(T123) makes sure it can exit only once.`},{from:`lot`,to:`price`,label:`feeCents(ticket, 12:40)`,detail:`3 h 35 min rounds up to 4 hours at the car rate.`},{from:`price`,to:`lot`,label:`8000 cents`,detail:`Money stays as integer cents.`},{from:`lot`,to:`lot`,label:`method.pay(8000)`,tone:`ok`,detail:`The PaymentMethod strategy charges the card and returns a Payment record.`},{from:`lot`,to:`spot`,label:`release()`,detail:`The spot goes back to free and the floor display board is notified.`},{from:`lot`,to:`exit`,label:`Payment receipt, open gate`,tone:`ok`,detail:`The exit gate opens.`}]}),`
`,t.jsx(n.h2,{id:`step-5-patterns-used`,children:`Step 5: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SpotAllocationStrategy`}),`, `,t.jsx(n.code,{children:`PricingStrategy`}),`, `,t.jsx(n.code,{children:`PaymentMethod`})]}),t.jsxs(n.td,{children:[`Rules vary by lot and change over time; swap without editing `,t.jsx(n.code,{children:`ParkingLot`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`VehicleFactory.create(type, plate)`}),`, `,t.jsx(n.code,{children:`SpotFactory`})]}),t.jsx(n.td,{children:`Gates should not depend on concrete vehicle classes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Singleton (or DI-managed single instance)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ParkingLot`}),` per physical lot`]}),t.jsx(n.td,{children:`One shared source of truth for all gates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`DisplayBoard`}),` listens to spot changes`]}),t.jsx(n.td,{children:`Boards update without the floor knowing their details`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Ticket`}),` status, `,t.jsx(n.code,{children:`ParkingSpot`}),` status`]}),t.jsx(n.td,{children:`Explicit lifecycle and legal transitions`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-key-java-code`,children:`Step 6: Key Java code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum SpotType { MOTORCYCLE, COMPACT, REGULAR, LARGE, EV }

public enum VehicleType {
    MOTORCYCLE(EnumSet.of(SpotType.MOTORCYCLE, SpotType.COMPACT)),
    CAR(EnumSet.of(SpotType.COMPACT, SpotType.REGULAR)),
    TRUCK(EnumSet.of(SpotType.LARGE));

    private final Set<SpotType> allowed;
    VehicleType(Set<SpotType> allowed) { this.allowed = allowed; }
    public Set<SpotType> allowedSpots() { return allowed; }
}

public record Vehicle(String plate, VehicleType type) { }

public record Ticket(String id, Vehicle vehicle, ParkingSpot spot, Instant entryTime) { }

public final class ParkingFloor {
    private final int number;
    private final Map<SpotType, List<ParkingSpot>> spotsByType;

    public ParkingFloor(int number, Map<SpotType, List<ParkingSpot>> spotsByType) {
        this.number = number; this.spotsByType = Map.copyOf(spotsByType);
    }
    public List<ParkingSpot> spotsOf(SpotType t) { return spotsByType.getOrDefault(t, List.of()); }
}

public final class ParkingSpot {
    private final String id;
    private final SpotType type;
    private final AtomicReference<Vehicle> occupant = new AtomicReference<>();

    public ParkingSpot(String id, SpotType type) { this.id = id; this.type = type; }

    /** Atomic claim: only one thread can move this spot from free to occupied. */
    public boolean tryOccupy(Vehicle v) { return occupant.compareAndSet(null, v); }
    public void release()               { occupant.set(null); }
    public boolean isFree()             { return occupant.get() == null; }
    public SpotType type()              { return type; }
    public String id()                  { return id; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface SpotAllocationStrategy {
    Optional<ParkingSpot> allocate(List<ParkingFloor> floors, Vehicle v);
}

/** Lowest floor first, then the first spot type in the vehicle's preference order. */
public final class NearestSpotStrategy implements SpotAllocationStrategy {
    public Optional<ParkingSpot> allocate(List<ParkingFloor> floors, Vehicle v) {
        for (ParkingFloor floor : floors) {
            for (SpotType type : v.type().allowedSpots()) {
                for (ParkingSpot spot : floor.spotsOf(type)) {
                    if (spot.isFree() && spot.tryOccupy(v)) return Optional.of(spot);
                }
            }
        }
        return Optional.empty();
    }
}

public interface PricingStrategy { long feeCents(Ticket t, Instant exit); }

/** First hour flat, then a per-hour rate by vehicle type, rounded up. */
public final class HourlyPricing implements PricingStrategy {
    private final Map<VehicleType, Long> hourlyCents;
    public HourlyPricing(Map<VehicleType, Long> hourlyCents) { this.hourlyCents = hourlyCents; }

    public long feeCents(Ticket t, Instant exit) {
        long minutes = Duration.between(t.entryTime(), exit).toMinutes();
        long hours = Math.max(1, (minutes + 59) / 60);
        return hours * hourlyCents.get(t.vehicle().type());
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class ParkingLot {
    private final List<ParkingFloor> floors;
    private final SpotAllocationStrategy allocation;
    private final PricingStrategy pricing;
    private final Map<String, Ticket> activeTickets = new ConcurrentHashMap<>();

    public ParkingLot(List<ParkingFloor> floors, SpotAllocationStrategy a, PricingStrategy p) {
        this.floors = List.copyOf(floors); this.allocation = a; this.pricing = p;
    }

    public Ticket park(Vehicle v) {
        ParkingSpot spot = allocation.allocate(floors, v)
            .orElseThrow(() -> new LotFullException(v.type()));
        Ticket t = new Ticket(UUID.randomUUID().toString(), v, spot, Instant.now());
        activeTickets.put(t.id(), t);
        return t;
    }

    public Payment unpark(String ticketId, PaymentMethod method) {
        Ticket t = activeTickets.remove(ticketId);          // atomic: a ticket can exit only once
        if (t == null) throw new InvalidTicketException(ticketId);
        long fee = pricing.feeCents(t, Instant.now());
        Payment p = method.pay(fee);
        t.spot().release();
        return p;
    }
}
`})}),`
`,t.jsx(n.h2,{id:`step-7-concurrency`,children:`Step 7: Concurrency`}),`
`,t.jsx(n.p,{children:`The critical race: two entry gates find the same free spot at the same moment.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Compare-and-set lets exactly one gate win the spot
sequenceDiagram
  participant G1 as Entry gate 1
  participant S as Spot R17
  participant G2 as Entry gate 2
  G1->>S: isFree? yes
  G2->>S: isFree? yes
  G1->>S: compareAndSet(null, car A)
  S-->>G1: true, spot is A's
  G2->>S: compareAndSet(null, car B)
  S-->>G2: false
  Note over G2: move on to next candidate spot
`})}),`
`,t.jsx(n.p,{children:`Options, from simplest to most scalable:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Approach`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Trade-off`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`synchronized park()`}),` on the lot`]}),t.jsx(n.td,{children:`One lock around allocation`}),t.jsx(n.td,{children:`Correct and simple, but serialises all gates`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lock per floor or per spot type`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ReentrantLock`}),` per floor`]}),t.jsx(n.td,{children:`Less contention; must avoid lock ordering bugs`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`CAS per spot`})}),t.jsx(n.td,{children:t.jsx(n.code,{children:`AtomicReference.compareAndSet(null, v)`})}),t.jsx(n.td,{children:`Lock-free; losers just try the next spot. Preferred`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Free-spot queues`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ConcurrentLinkedQueue<ParkingSpot>`}),` per type per floor; `,t.jsx(n.code,{children:`poll()`}),` is atomic`]}),t.jsx(n.td,{children:`O(1) allocation, no scanning; push back on release`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Database`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`UPDATE spot SET vehicle=? WHERE id=? AND vehicle IS NULL`}),`, check rows affected`]}),t.jsx(n.td,{children:`Needed when gates run on separate machines`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Also: `,t.jsx(n.code,{children:`ConcurrentHashMap`}),` for active tickets, `,t.jsx(n.code,{children:`remove(ticketId)`}),` so the same ticket cannot be paid twice, and `,t.jsx(n.code,{children:`AtomicInteger`}),` counters per floor for display boards.`]}),`
`,t.jsx(n.h2,{id:`step-8-lifecycles`,children:`Step 8: Lifecycles`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Ticket lifecycle; spots move between Free, Occupied and OutOfService
stateDiagram-v2
  [*] --> Active: vehicle enters
  Active --> PaymentPending: ticket scanned at exit
  PaymentPending --> Paid: payment succeeds
  PaymentPending --> Active: payment fails, retry
  Paid --> Closed: gate opens and spot released
  Active --> Lost: ticket lost
  Lost --> Paid: lost-ticket fee charged
  Closed --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`A spot has a simpler lifecycle: `,t.jsx(n.code,{children:`FREE → OCCUPIED → FREE`}),`, plus `,t.jsx(n.code,{children:`OUT_OF_SERVICE`}),` for maintenance (allocation skips it) and `,t.jsx(n.code,{children:`RESERVED`}),` if reservations are added.`]}),`
`,t.jsx(n.h2,{id:`extensions`,children:`Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`New vehicle type`}),` (e.g. bus): add an enum constant with its allowed spot types, or a new `,t.jsx(n.code,{children:`Vehicle`}),` subclass, and a rate in the pricing config. Allocation and lot code do not change (OCP).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`EV charging`}),`: `,t.jsx(n.code,{children:`EV`}),` spot type plus a `,t.jsx(n.code,{children:`ChargingSession`}),` attached to the ticket; pricing becomes a `,t.jsx(n.strong,{children:`composite`}),` strategy: parking fee plus energy fee per kWh.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reservations`}),`: a `,t.jsx(n.code,{children:`Reservation`}),` with time window; spots get a `,t.jsx(n.code,{children:`RESERVED`}),` state; allocation strategy skips reserved spots unless the ticket matches.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Dynamic pricing`}),`: `,t.jsx(n.code,{children:`SurgePricing`}),` decorates another `,t.jsx(n.code,{children:`PricingStrategy`}),` and multiplies by occupancy level (Decorator).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple lots`}),`: a `,t.jsx(n.code,{children:`ParkingLotService`}),` keyed by lot id; each lot keeps its own state. Across machines, move spot state to a database or Redis and claim with a conditional update.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monthly passes, discounts`}),`: another pricing strategy or decorator checked before the hourly one.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(i,{pros:[`Strategies make allocation, pricing and payment swappable without editing core classes`,`Lock-free spot claiming scales with many gates`,`Enum-based compatibility keeps vehicle-to-spot rules in one place`,`Clear aggregate root (ParkingLot) simplifies reasoning about state`],cons:[`Scanning floors for a free spot is linear; free-spot queues are faster at the cost of more bookkeeping`,`In-memory state is lost on restart; a real system needs persistence`,`A single ParkingLot object is a contention point if it holds coarse locks`]}),`
`,t.jsx(n.h2,{id:`best-practices-for-the-interview`,children:`Best practices for the interview`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Spend the first 5 minutes on `,t.jsx(n.strong,{children:`requirements and scope`}),`; write them down.`]}),`
`,t.jsxs(n.li,{children:[`Draw the `,t.jsx(n.strong,{children:`class diagram before code`}),`, with multiplicities.`]}),`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`enums`}),` for closed sets (spot types) and `,t.jsx(n.strong,{children:`interfaces`}),` for rules that vary.`]}),`
`,t.jsxs(n.li,{children:[`Store money as `,t.jsx(n.strong,{children:`integer cents`}),` or `,t.jsx(n.code,{children:`BigDecimal`}),`, never `,t.jsx(n.code,{children:`double`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Call out concurrency `,t.jsx(n.strong,{children:`explicitly`}),` and pick one approach with justification.`]}),`
`,t.jsxs(n.li,{children:[`End with `,t.jsx(n.strong,{children:`extensions`}),` to show the design is open for change.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Airport and mall garages`}),` use per-level sensors feeding display boards, exactly the Observer flow above.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Apps such as SpotHero and ParkMobile`}),` add reservations and dynamic pricing on top of this core model.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Number-plate recognition (ANPR)`}),` systems replace paper tickets: the plate becomes the ticket key.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Ticketless parking`}),` with ANPR cameras and app or tap-to-pay at exit is now common, so the "ticket" becomes a session keyed by plate number.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`EV charging bays`}),` with per-kWh billing and idle fees mean pricing is often a composite of time and energy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modern Java`}),` keeps this design short: `,t.jsx(n.code,{children:`record`}),` for `,t.jsx(n.code,{children:`Vehicle`}),` and `,t.jsx(n.code,{children:`Ticket`}),`, `,t.jsx(n.code,{children:`sealed`}),` interfaces for vehicle hierarchies, and virtual threads (Java 21) for handling many gate connections with simple blocking code.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`hotel front desk`}),`. The lot is the hotel, floors are floors, spots are rooms with types (single, double, suite) and vehicles are guests whose party size decides which rooms fit. The ticket is the key card. Two receptionists must never hand out the same room, so the booking system marks a room taken atomically. Room pricing changes by season without rebuilding the hotel: that is the pricing strategy.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`How do you handle two cars trying to take the same spot at the same time?`,children:t.jsxs(n.p,{children:[`Make the claim `,t.jsx(n.strong,{children:`atomic`}),`. Each `,t.jsx(n.code,{children:`ParkingSpot`}),` holds an `,t.jsx(n.code,{children:`AtomicReference`}),` to its occupant, and allocation calls `,t.jsx(n.code,{children:`compareAndSet(null, vehicle)`}),`. Only one thread succeeds; the loser moves to the next candidate. Alternatives: a `,t.jsx(n.code,{children:`ConcurrentLinkedQueue`}),` of free spots per type where `,t.jsx(n.code,{children:`poll()`}),` atomically removes one, a lock per floor, or a single synchronised method (simplest, but serialises all gates). If gates run on different machines, the spot state must move to a database and be claimed with a conditional update (`,t.jsx(n.code,{children:`WHERE vehicle IS NULL`}),`) and a check of rows affected.`]})}),`
`,t.jsx(o,{q:`Which design patterns did you use and why?`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Strategy`}),` for spot allocation, pricing and payment methods, because these rules differ by lot and change over time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Factory`}),` to create vehicles and spots from input, so gates do not depend on concrete classes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Singleton`}),` (or a single DI-managed instance) for the `,t.jsx(n.code,{children:`ParkingLot`}),`, the shared source of truth for all gates.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Observer`}),` so display boards update when spot availability changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`State`}),` for the ticket and spot lifecycles.`]}),`
`,t.jsxs(n.li,{children:[`Optionally `,t.jsx(n.strong,{children:`Decorator`}),` for surge pricing or discounts layered on a base price.`]}),`
`]})}),`
`,t.jsx(o,{q:`How would you add a new vehicle type, for example an electric bus?`,children:t.jsxs(n.p,{children:[`Add `,t.jsx(n.code,{children:`BUS`}),` to `,t.jsx(n.code,{children:`VehicleType`}),` with its allowed spot types (say `,t.jsx(n.code,{children:`LARGE`}),` and a new `,t.jsx(n.code,{children:`BUS`}),` spot type if needed), and add its hourly rate to the pricing configuration. The `,t.jsx(n.code,{children:`ParkingLot`}),`, gates and allocation strategy are unchanged because they work with `,t.jsx(n.code,{children:`allowedSpots()`}),` and the `,t.jsx(n.code,{children:`PricingStrategy`}),` interface. That is the Open/Closed Principle in action. If buses need special behaviour (such as charging), add a dedicated subclass or a capability interface rather than `,t.jsx(n.code,{children:`if`}),` checks scattered through the code.`]})}),`
`,t.jsx(o,{q:`How would you make fee calculation flexible?`,children:t.jsxs(n.p,{children:[`Put it behind a `,t.jsx(n.code,{children:`PricingStrategy`}),` interface: `,t.jsx(n.code,{children:`feeCents(ticket, exitTime)`}),`. Implement `,t.jsx(n.code,{children:`HourlyPricing`}),`, `,t.jsx(n.code,{children:`FlatDailyPricing`}),`, `,t.jsx(n.code,{children:`WeekendPricing`}),` and so on, and inject the right one per lot. Layer modifiers as `,t.jsx(n.strong,{children:`decorators`}),` (`,t.jsx(n.code,{children:`SurgePricing`}),` wraps a base strategy and multiplies by occupancy; `,t.jsx(n.code,{children:`DiscountPricing`}),` applies a pass). Combine time and energy for EV spots with a composite strategy that sums parts. Keep money in integer cents and make the clock injectable (`,t.jsx(n.code,{children:`java.time.Clock`}),`) so pricing can be unit-tested.`]})}),`
`,t.jsx(o,{q:`How would you find a free spot in constant time instead of scanning?`,children:t.jsxs(n.p,{children:[`Maintain a `,t.jsx(n.strong,{children:`free-spot pool per (floor, spot type)`}),`, for example a `,t.jsx(n.code,{children:`ConcurrentLinkedQueue`}),` or a `,t.jsx(n.code,{children:`ConcurrentSkipListSet`}),` ordered by distance from the entrance. Allocation polls from the pools in preference order; release offers the spot back. `,t.jsx(n.code,{children:`poll()`}),` is atomic, so it also solves the double-allocation race. The cost is keeping the pools consistent with spot status (out-of-service spots must be removed).`]})}),`
`,t.jsx(o,{q:`What changes if the system has many lots and gates on different servers?`,children:t.jsxs(n.p,{children:[`State can no longer live in one JVM. Store spots and tickets in a database (or Redis), and claim spots with an atomic conditional update or a Redis `,t.jsx(n.code,{children:`SET NX`}),` style operation. Partition data by lot id so each lot's traffic stays on its own shard. A `,t.jsx(n.code,{children:`ParkingLotService`}),` exposes APIs to gates. Add idempotency to exit payments (ticket id as the idempotency key) so retries do not double charge, and publish spot change events to a message broker for display boards and analytics.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Parking lot = `,t.jsx(n.strong,{children:`clean object model plus pluggable rules plus safe concurrency`}),`. Clarify scope, draw ParkingLot → Floor → Spot with Vehicle and Ticket, use Strategy for allocation and pricing, claim spots atomically with CAS, and show that a new vehicle type or pricing rule is a new class or enum value, not a rewrite.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};