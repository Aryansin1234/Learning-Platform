import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Design an Elevator System`,summary:`Controller, cars, hall and car calls, the State pattern for car behaviour and pluggable dispatch and stop-ordering strategies such as LOOK and nearest car.`,level:`Advanced`,tags:[`LLD`,`elevator`,`State pattern`,`Strategy`,`SCAN`,`LOOK`,`scheduling`,`concurrency`,`machine coding`],order:7};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Split the problem in two decisions. The `,t.jsx(n.strong,{children:`ElevatorController`}),` decides `,t.jsx(n.strong,{children:`which car`}),` answers a hall call (a `,t.jsx(n.code,{children:`DispatchStrategy`}),`, for example nearest car). Each `,t.jsx(n.strong,{children:`Elevator`}),` decides `,t.jsx(n.strong,{children:`in what order`}),` it visits its stops (LOOK: keep going in one direction while stops remain ahead, then reverse). Model car behaviour with the `,t.jsx(n.strong,{children:`State pattern`}),` (Idle, Moving, DoorsOpen, Maintenance), drive it with a periodic `,t.jsx(n.code,{children:`tick()`}),`, and never call listeners while holding a car's lock.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Design the software that runs a bank of elevators in a building: it takes `,t.jsx(n.strong,{children:`hall calls`}),` (up or down buttons on a floor), `,t.jsx(n.strong,{children:`car calls`}),` (floor buttons inside a car), assigns calls to cars, moves cars, opens and closes doors and updates displays. The interviewer looks at `,t.jsx(n.strong,{children:`object modelling, the State pattern, scheduling as a Strategy and concurrency`}),` between buttons and the movement loop.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A building has `,t.jsx(n.strong,{children:`N floors`}),` and `,t.jsx(n.strong,{children:`M elevator cars`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Each floor has a `,t.jsx(n.strong,{children:`hall panel`}),` with up and down buttons (only up on the ground floor, only down on the top floor).`]}),`
`,t.jsxs(n.li,{children:[`Each car has a `,t.jsx(n.strong,{children:`car panel`}),` with floor buttons, door open and close, and an alarm.`]}),`
`,t.jsx(n.li,{children:`The controller assigns each hall call to one car; the car stops there and opens its doors.`}),`
`,t.jsxs(n.li,{children:[`Cars show current floor and direction on `,t.jsx(n.strong,{children:`displays`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Cars can be put into `,t.jsx(n.strong,{children:`maintenance`}),` and excluded from dispatch.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Minimise average `,t.jsx(n.strong,{children:`waiting time`}),`, and avoid `,t.jsx(n.strong,{children:`starvation`}),` (no call waits forever).`]}),`
`,t.jsx(n.li,{children:`Safe: doors never open while moving; door hold and obstruction are honoured.`}),`
`,t.jsx(n.li,{children:`Easy to change dispatch algorithm per building or per time of day.`}),`
`,t.jsx(n.li,{children:`Thread-safe: buttons are pressed while cars move.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsx(n.p,{children:`Motor control and physics (acceleration, exact timing), weight sensors (mention as an extension) and building-wide fire integration beyond an emergency state.`}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ElevatorController`})}),t.jsx(n.td,{children:`Facade for the building: receives calls, asks the strategy, assigns stops, runs the tick loop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Elevator`})}),t.jsx(n.td,{children:`One car: current floor, direction, stop set, door, current state`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ElevatorState`})}),t.jsxs(n.td,{children:[`State interface: `,t.jsx(n.code,{children:`onTick(elevator)`}),` returns the next state`]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`IdleState`}),`, `,t.jsx(n.code,{children:`MovingState`}),`, `,t.jsx(n.code,{children:`DoorsOpenState`}),`, `,t.jsx(n.code,{children:`MaintenanceState`})]}),t.jsx(n.td,{children:`Concrete states`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Direction`})}),t.jsx(n.td,{children:`Enum: UP, DOWN, IDLE`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`HallCall`}),` / `,t.jsx(n.code,{children:`CarCall`})]}),t.jsx(n.td,{children:`Requests: floor plus direction, or car id plus floor`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DispatchStrategy`})}),t.jsxs(n.td,{children:[`Picks a car for a hall call: `,t.jsx(n.code,{children:`NearestCarStrategy`}),`, `,t.jsx(n.code,{children:`ZoneStrategy`})]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`HallPanel`}),` / `,t.jsx(n.code,{children:`CarPanel`})]}),t.jsx(n.td,{children:`Input devices that submit calls and show lamps`})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Door`}),`, `,t.jsx(n.code,{children:`Display`})]}),t.jsxs(n.td,{children:[`Output devices; `,t.jsx(n.code,{children:`Display`}),` observes the car`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ElevatorListener`})}),t.jsxs(n.td,{children:[`Observer callback: `,t.jsx(n.code,{children:`onArrived(car, floor)`})]})]})]})]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Controller as facade, strategy for dispatch, state pattern inside each car
classDiagram
  direction TB
  class ElevatorController {
    -List~Elevator~ cars
    -DispatchStrategy strategy
    -Map assigned
    +submitHallCall(HallCall)
    +submitCarCall(int carId, int floor)
    +onArrived(Elevator, int)
    +start()
  }
  class Elevator {
    -int id
    -int floor
    -Direction direction
    -ElevatorState state
    -TreeSet~Integer~ stops
    -Door door
    +addStop(int)
    +tick()
    -nextStop() Integer
    -arrive() ElevatorState
  }
  class ElevatorState {
    <<interface>>
    +onTick(Elevator) ElevatorState
    +acceptsCalls() boolean
  }
  class IdleState
  class MovingState
  class DoorsOpenState
  class MaintenanceState
  class DispatchStrategy {
    <<interface>>
    +select(List~Elevator~, HallCall) Optional
  }
  class NearestCarStrategy
  class ZoneStrategy
  class HallCall {
    <<record>>
    int floor
    Direction direction
  }
  class Direction {
    <<enumeration>>
    UP
    DOWN
    IDLE
  }
  class HallPanel
  class CarPanel
  class Door
  class ElevatorListener {
    <<interface>>
    +onArrived(Elevator, int)
  }
  ElevatorController "1" *-- "many" Elevator
  ElevatorController o-- DispatchStrategy
  ElevatorController ..|> ElevatorListener
  Elevator --> ElevatorState
  Elevator *-- Door
  Elevator *-- CarPanel
  Elevator --> ElevatorListener : notifies
  ElevatorState <|.. IdleState
  ElevatorState <|.. MovingState
  ElevatorState <|.. DoorsOpenState
  ElevatorState <|.. MaintenanceState
  DispatchStrategy <|.. NearestCarStrategy
  DispatchStrategy <|.. ZoneStrategy
  HallPanel --> ElevatorController : submitHallCall
  ElevatorController ..> HallCall
  Elevator --> Direction
`})}),`
`,t.jsx(n.h2,{id:`step-4-states-of-one-car`,children:`Step 4: States of one car`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Car lifecycle; Moving carries a direction
stateDiagram-v2
  [*] --> Idle
  Idle --> MovingUp: next stop above
  Idle --> MovingDown: next stop below
  Idle --> DoorsOpen: call at current floor
  MovingUp --> DoorsOpen: reached a stop
  MovingDown --> DoorsOpen: reached a stop
  DoorsOpen --> DoorsOpen: door hold or obstruction
  DoorsOpen --> MovingUp: closed, stops ahead above
  DoorsOpen --> MovingDown: closed, stops below
  DoorsOpen --> Idle: closed, no stops
  Idle --> Maintenance: taken out of service
  Maintenance --> Idle: back in service
  MovingUp --> Emergency: fire alarm
  MovingDown --> Emergency: fire alarm
  Emergency --> DoorsOpen: recalled to lobby
`})}),`
`,t.jsxs(n.p,{children:[`In code `,t.jsx(n.code,{children:`MovingUp`}),` and `,t.jsx(n.code,{children:`MovingDown`}),` are one `,t.jsx(n.code,{children:`MovingState`}),` that reads the car's direction. Each state answers one question: given this tick, what should the car do and what state comes next? That keeps rules such as "doors never open while moving" in one place instead of in `,t.jsx(n.code,{children:`if`}),` chains spread across the car.`]}),`
`,t.jsx(n.h2,{id:`step-5-key-flows`,children:`Step 5: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Hall call on floor 7 while car A is at 3 going up and car B is at 12 going down
sequenceDiagram
  autonumber
  actor P as Passenger
  participant HP as HallPanel F7
  participant C as ElevatorController
  participant S as NearestCarStrategy
  participant A as Elevator A
  participant D as Door A
  P->>HP: press UP
  HP->>C: submitHallCall(7, UP)
  C->>S: select(cars, call)
  S-->>C: Elevator A (cost 4)
  C->>A: addStop(7)
  loop every tick
    A->>A: MovingState: floor + 1
  end
  A->>A: floor 7 is a stop, arrive()
  A->>D: open()
  A-->>C: onArrived(A, 7)
  C-->>HP: clear UP lamp
`})}),`
`,t.jsx(s,{title:`Hall call on floor 7: dispatch, move, stop, doors open`,height:360,nodes:[{id:`panel`,label:`HallPanel F7`,sub:`UP pressed`,x:10,y:50,kind:`user`},{id:`ctrl`,label:`ElevatorController`,sub:`facade`,x:36,y:50,kind:`lb`},{id:`strat`,label:`NearestCarStrategy`,sub:`DispatchStrategy`,x:36,y:14,kind:`worker`},{id:`a`,label:`Elevator A`,sub:`F3, moving up`,x:66,y:26,kind:`service`},{id:`b`,label:`Elevator B`,sub:`F12, moving down`,x:66,y:82,kind:`service`},{id:`door`,label:`Door A`,sub:`actuator`,x:90,y:54,kind:`edge`}],steps:[{from:`panel`,to:`ctrl`,label:`submitHallCall(7, UP)`,detail:`A passenger presses UP on floor 7. The panel lights its lamp and sends a HallCall record to the controller.`},{from:`ctrl`,to:`strat`,label:`select(cars, HallCall(7, UP))`,detail:`The controller does not hard-code the choice; it asks the injected dispatch strategy.`},{from:`strat`,to:`strat`,label:`cost A = 4, cost B = 5 + 20`,detail:`A is 4 floors below and moving up, so floor 7 is on its way. B is closer in floors but moving away, so it gets a penalty.`},{from:`strat`,to:`ctrl`,label:`Elevator A`,tone:`ok`,detail:`Lowest cost wins. Cars in maintenance were filtered out before scoring.`},{from:`ctrl`,to:`a`,label:`addStop(7)`,detail:`assigned.putIfAbsent(call, A) first, so pressing the button again does not dispatch a second car.`},{from:`a`,to:`a`,label:`tick(): MovingState, F4 F5 F6`,detail:`The tick loop calls tick() each second. MovingState moves one floor and checks whether the new floor is a stop.`},{from:`a`,to:`a`,label:`F7 in stops → arrive()`,tone:`ok`,detail:`Floor 7 is in the TreeSet of stops. The car removes it and switches to DoorsOpenState.`},{from:`a`,to:`door`,label:`door.open()`,tone:`ok`,detail:`Only DoorsOpenState opens doors, so a moving car can never open them.`},{from:`a`,to:`ctrl`,label:`onArrived(A, 7)`,detail:`The observer callback is fired after the car releases its lock, so the controller can take its own locks safely.`},{from:`ctrl`,to:`panel`,label:`clearLamp(UP), chime`,tone:`ok`,detail:`The assignment is removed and the hall lamp turns off. After 3 ticks the doors close and LOOK picks the next stop.`}]}),`
`,t.jsx(n.h2,{id:`step-6-scheduling-strategies`,children:`Step 6: Scheduling strategies`}),`
`,t.jsx(n.p,{children:`There are two separate algorithms. Keep them apart in the design.`}),`
`,t.jsx(n.h3,{id:`stop-ordering-inside-one-car`,children:`Stop ordering inside one car`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Algorithm`}),t.jsx(n.th,{children:`Rule`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FCFS`}),t.jsx(n.td,{children:`Serve calls in arrival order`}),t.jsx(n.td,{children:`Trivial`}),t.jsx(n.td,{children:`Zig-zags, very poor throughput`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SSTF (nearest stop)`}),t.jsx(n.td,{children:`Always go to the closest stop`}),t.jsx(n.td,{children:`Short trips`}),t.jsx(n.td,{children:`Starves far floors under load`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`SCAN`}),t.jsx(n.td,{children:`Sweep to the last floor, then reverse`}),t.jsx(n.td,{children:`No starvation`}),t.jsx(n.td,{children:`Travels to the end even with no calls there`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`LOOK`})}),t.jsx(n.td,{children:`Sweep while stops remain ahead, then reverse`}),t.jsx(n.td,{children:`No starvation, no wasted travel`}),t.jsx(n.td,{children:`Slightly more logic; what real elevators do`})]})]})]}),`
`,t.jsx(n.h3,{id:`dispatch-across-cars`,children:`Dispatch across cars`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`Rule`}),t.jsx(n.th,{children:`Good for`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Nearest car`}),t.jsx(n.td,{children:`Minimise a cost: distance, plus a penalty if the car moves away or must reverse`}),t.jsx(n.td,{children:`General default`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zoning`}),t.jsx(n.td,{children:`Car groups serve floor ranges (low rise, high rise)`}),t.jsx(n.td,{children:`Tall buildings, express cars`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Load balancing`}),t.jsx(n.td,{children:`Prefer the car with fewest assigned stops`}),t.jsx(n.td,{children:`Busy periods`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Destination dispatch`}),t.jsx(n.td,{children:`Passengers enter their destination in the lobby; group people going to nearby floors`}),t.jsx(n.td,{children:`Office morning peaks; fewer stops per trip`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Time-of-day`}),t.jsx(n.td,{children:`Swap strategies: up-peak in the morning, down-peak in the evening`}),t.jsx(n.td,{children:`Offices`})]})]})]}),`
`,t.jsx(n.p,{children:`Because both are behind interfaces, switching from nearest car to destination dispatch is a configuration change.`}),`
`,t.jsx(n.h2,{id:`step-7-patterns-used`,children:`Step 7: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ElevatorState`}),` and its implementations`]}),t.jsx(n.td,{children:`Behaviour depends on state; legal transitions in one place; easy to add Emergency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`DispatchStrategy`}),`, stop ordering`]}),t.jsx(n.td,{children:`Scheduling varies by building and time of day`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ElevatorListener`}),`, displays, hall lamps`]}),t.jsx(n.td,{children:`Car does not know who reacts to its arrival`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Command`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`HallCall`}),`, `,t.jsx(n.code,{children:`CarCall`}),` records`]}),t.jsx(n.td,{children:`Requests are objects: queue, log, dedupe and replay them`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Facade`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ElevatorController`})}),t.jsx(n.td,{children:`One entry point for panels and admin tools`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Singleton (per bank, via DI)`}),t.jsx(n.td,{children:`One controller per elevator bank`}),t.jsx(n.td,{children:`One source of truth for assignments`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-8-core-code`,children:`Step 8: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum Direction { UP, DOWN, IDLE }

public record HallCall(int floor, Direction direction) { }

public interface ElevatorListener { void onArrived(Elevator car, int floor); }

public interface ElevatorState {
    ElevatorState onTick(Elevator car);
    default boolean acceptsCalls() { return true; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Elevator {
    private final int id;
    private volatile int floor;                         // read by the dispatcher thread
    private volatile Direction direction = Direction.IDLE;
    private ElevatorState state = new IdleState();
    private final TreeSet<Integer> stops = new TreeSet<>();
    private final Door door = new Door();
    private final List<ElevatorListener> listeners = new CopyOnWriteArrayList<>();
    private Integer arrivedAt;                          // set during a tick, published after it

    public Elevator(int id, int startFloor) { this.id = id; this.floor = startFloor; }

    public synchronized void addStop(int f) { stops.add(f); }

    public void tick() {
        Integer arrived;
        synchronized (this) {
            state = state.onTick(this);
            arrived = arrivedAt;
            arrivedAt = null;
        }
        if (arrived != null) listeners.forEach(l -> l.onArrived(this, arrived));   // outside the lock
    }

    /** LOOK: continue in the current direction while stops remain ahead, else reverse. */
    Integer nextStop() {
        if (stops.isEmpty()) return null;
        if (direction == Direction.DOWN) {
            Integer below = stops.floor(floor);
            return below != null ? below : stops.ceiling(floor);
        }
        Integer above = stops.ceiling(floor);
        return above != null ? above : stops.floor(floor);
    }

    void moveOneFloor()      { floor += direction == Direction.UP ? 1 : -1; }
    boolean isStopHere()     { return stops.contains(floor); }
    void setDirection(Direction d) { direction = d; }

    ElevatorState arrive() {
        stops.remove(floor);
        door.open();
        arrivedAt = floor;
        return new DoorsOpenState();
    }

    public int floor()           { return floor; }
    public Direction direction() { return direction; }
    public synchronized boolean inService() { return state.acceptsCalls(); }
    public void addListener(ElevatorListener l) { listeners.add(l); }
    public int id()              { return id; }
    Door door()                  { return door; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class IdleState implements ElevatorState {
    public ElevatorState onTick(Elevator car) {
        Integer target = car.nextStop();
        if (target == null) { car.setDirection(Direction.IDLE); return this; }
        if (target == car.floor()) return car.arrive();
        car.setDirection(target > car.floor() ? Direction.UP : Direction.DOWN);
        return new MovingState();
    }
}

public final class MovingState implements ElevatorState {
    public ElevatorState onTick(Elevator car) {
        car.moveOneFloor();
        return car.isStopHere() ? car.arrive() : this;
    }
}

public final class DoorsOpenState implements ElevatorState {
    private int ticksLeft = 3;

    public ElevatorState onTick(Elevator car) {
        if (--ticksLeft > 0 || car.door().isObstructed()) return this;
        car.door().close();
        return new IdleState().onTick(car);             // decide the next move right away
    }
}

public final class MaintenanceState implements ElevatorState {
    public ElevatorState onTick(Elevator car) { return this; }
    public boolean acceptsCalls() { return false; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface DispatchStrategy {
    Optional<Elevator> select(List<Elevator> cars, HallCall call);
}

public final class NearestCarStrategy implements DispatchStrategy {
    private static final int WRONG_WAY_PENALTY = 20;

    public Optional<Elevator> select(List<Elevator> cars, HallCall call) {
        return cars.stream()
            .filter(Elevator::inService)
            .min(Comparator.comparingInt(car -> cost(car, call)));
    }

    static int cost(Elevator car, HallCall call) {
        int distance = Math.abs(car.floor() - call.floor());
        Direction d = car.direction();
        if (d == Direction.IDLE) return distance;
        boolean onTheWay =
            (d == Direction.UP && call.direction() == Direction.UP && call.floor() >= car.floor()) ||
            (d == Direction.DOWN && call.direction() == Direction.DOWN && call.floor() <= car.floor());
        return onTheWay ? distance : distance + WRONG_WAY_PENALTY;
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class ElevatorController implements ElevatorListener {
    private final List<Elevator> cars;
    private final DispatchStrategy strategy;
    private final Map<HallCall, Elevator> assigned = new ConcurrentHashMap<>();
    private final ScheduledExecutorService ticker = Executors.newSingleThreadScheduledExecutor();

    public ElevatorController(List<Elevator> cars, DispatchStrategy strategy) {
        this.cars = List.copyOf(cars);
        this.strategy = strategy;
        this.cars.forEach(c -> c.addListener(this));
    }

    public void start() {
        ticker.scheduleAtFixedRate(() -> cars.forEach(Elevator::tick), 0, 1, TimeUnit.SECONDS);
    }

    public void submitHallCall(HallCall call) {
        if (assigned.containsKey(call)) return;                         // already being served
        Elevator car = strategy.select(cars, call)
            .orElseThrow(() -> new IllegalStateException("no car in service"));
        if (assigned.putIfAbsent(call, car) == null) car.addStop(call.floor());
    }

    public void submitCarCall(int carId, int floor) { cars.get(carId).addStop(floor); }

    @Override
    public void onArrived(Elevator car, int floor) {
        assigned.remove(new HallCall(floor, Direction.UP), car);
        assigned.remove(new HallCall(floor, Direction.DOWN), car);
        // notify the hall panel on this floor to clear its lamps
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Simplification to mention: the stop set ignores the `,t.jsx(n.strong,{children:`direction`}),` of a hall call, so a car going up also stops for someone on floor 7 who pressed DOWN. A production version keeps separate up-stops and down-stops sets and only serves a hall call when the car travels in the requested direction.`]}),`
`,t.jsx(n.h2,{id:`step-9-concurrency`,children:`Step 9: Concurrency`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Threads involved`}),`: panel threads (button presses), the tick thread, and admin calls (maintenance). They share each car's stop set, floor and direction.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-car lock`}),`: `,t.jsx(n.code,{children:`addStop`}),`, `,t.jsx(n.code,{children:`tick`}),` and `,t.jsx(n.code,{children:`inService`}),` synchronise on the car, so a stop added mid-tick is never lost and the stop set is never corrupted.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Visibility`}),`: `,t.jsx(n.code,{children:`floor`}),` and `,t.jsx(n.code,{children:`direction`}),` are `,t.jsx(n.code,{children:`volatile`}),` so the dispatcher can read them without taking every car's lock. A slightly stale read only makes the cost estimate a little off, which is acceptable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No foreign calls under a lock`}),`: `,t.jsx(n.code,{children:`tick()`}),` publishes arrival events `,t.jsx(n.strong,{children:`after`}),` leaving the synchronized block. Otherwise car lock then controller map would be one order, and `,t.jsx(n.code,{children:`submitHallCall`}),` (map then car) the opposite: a deadlock risk.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deduplication`}),`: `,t.jsx(n.code,{children:`assigned.putIfAbsent`}),` makes repeated presses of the same button idempotent.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Alternative, actor style`}),`: give each car a `,t.jsx(n.code,{children:`BlockingQueue`}),` of commands and a single thread that owns all its state. No locks inside the car at all, and the order of events is easy to reason about. This scales nicely with virtual threads (one per car).`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-extensions`,children:`Step 10: Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Up and down stop sets`}),` with direction-aware hall calls, as described above.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Capacity`}),`: a weight sensor; a full car skips hall calls (they are reassigned) but still serves car calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Destination dispatch`}),`: lobby keypads submit (from, to); the strategy groups passengers by destination and tells each one which car to take.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reassignment`}),`: if an assigned car is delayed (door held, maintenance), the controller re-runs dispatch for its pending hall calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Emergency and fire service`}),`: an `,t.jsx(n.code,{children:`EmergencyState`}),` recalls all cars to the lobby and ignores calls; firefighter mode allows only car calls.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Energy saving`}),`: park idle cars at busy floors (lobby in the morning), or put cars to sleep off-peak.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Monitoring`}),`: publish state changes to displays and a building management system through the same listener.`]}),`
`]}),`
`,t.jsx(r,{type:`tip`,title:`How to pace this in an interview`,children:t.jsxs(n.p,{children:[`Clarify floors, cars and call types first. Then draw the controller, the car and the two strategies, and say out loud that `,t.jsx(n.strong,{children:`dispatch`}),` (which car) and `,t.jsx(n.strong,{children:`stop ordering`}),` (which floor next) are different problems. Show the state diagram before code. Leave the cost function simple and say how you would tune it with real traffic data.`]})}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsx(i,{pros:[`State pattern keeps door and movement safety rules in one place per state`,`Dispatch is a Strategy, so buildings and time of day can use different algorithms`,`LOOK gives no starvation and no wasted travel`,`Tick-driven simulation is deterministic and easy to unit test`],cons:[`Many small state classes for what looks like a simple machine`,`A fixed tick abstracts away real motor timing and acceleration`,`The greedy cost function is not globally optimal under heavy load`,`Per-car locks plus a shared map need care with lock ordering`]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`taxi dispatcher with a fleet of buses on one long road`}),`. The dispatcher (controller) hears a passenger waving at stop 7 and picks the bus that will pass there soonest and is already heading that way. Each bus driver (car state) keeps driving in one direction while anyone on board or waiting ahead needs a stop, then turns around. The driver never opens the doors while the bus is rolling.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`Why use the State pattern instead of a status enum and if statements?`,children:t.jsxs(n.p,{children:[`Car behaviour changes completely with state: in Moving, a tick moves a floor; in DoorsOpen it counts down and checks the door sensor; in Maintenance it ignores calls. With an enum, every method grows a `,t.jsx(n.code,{children:`switch`}),` on status, and adding a state (Emergency) means editing all of them. With State, each class contains only the rules for its own state and returns the next state, so transitions are explicit, testable one by one, and a new state is a new class. Safety rules such as never opening doors while moving become structural: only `,t.jsx(n.code,{children:`DoorsOpenState`}),` opens doors.`]})}),`
`,t.jsx(o,{q:`How do SCAN and LOOK differ, and why do real elevators use LOOK?`,children:t.jsxs(n.p,{children:[`Both sweep in one direction and then reverse, which prevents starvation. `,t.jsx(n.strong,{children:`SCAN`}),` always travels to the last floor before reversing, even if nobody needs it. `,t.jsx(n.strong,{children:`LOOK`}),` reverses as soon as there are no more stops ahead in the current direction. LOOK saves travel time and energy with the same fairness, which is why the elevator algorithm in practice is LOOK. In code it is a `,t.jsx(n.code,{children:`TreeSet`}),` of stops: `,t.jsx(n.code,{children:`ceiling(floor)`}),` going up, `,t.jsx(n.code,{children:`floor(floor)`}),` going down, and reverse when that returns null.`]})}),`
`,t.jsx(o,{q:`How does the controller choose which car answers a hall call?`,children:t.jsxs(n.p,{children:[`It asks a `,t.jsx(n.code,{children:`DispatchStrategy`}),`. A good default scores each in-service car: distance to the call, zero penalty if the car is idle or already moving towards the floor in the requested direction, and a big penalty if it is moving away or would have to reverse. Refinements add the number of stops already assigned, car load, and expected door time per stop. Big buildings use zoning or destination dispatch. Because it is a Strategy, you can switch to an up-peak strategy at 9 am without touching the cars.`]})}),`
`,t.jsx(o,{q:`What happens if two people press the same hall button at the same time?`,children:t.jsxs(n.p,{children:[`The second press must not dispatch a second car. The controller keeps a `,t.jsx(n.code,{children:`ConcurrentHashMap`}),` of hall call to assigned car and claims with `,t.jsx(n.code,{children:`putIfAbsent`}),`; only the winner calls `,t.jsx(n.code,{children:`addStop`}),`. Adding a floor to a car's `,t.jsx(n.code,{children:`TreeSet`}),` is also idempotent. When the car arrives, it removes both the stop and the map entry, so a later press on the same floor creates a new call.`]})}),`
`,t.jsx(o,{q:`Where are the race conditions and how do you avoid deadlock?`,children:t.jsxs(n.p,{children:[`Shared state is each car's stop set, floor and direction, touched by panel threads and the tick thread. Each car synchronises on itself for `,t.jsx(n.code,{children:`addStop`}),` and `,t.jsx(n.code,{children:`tick`}),`; floor and direction are volatile for cheap reads by the dispatcher. The deadlock risk is lock ordering: `,t.jsx(n.code,{children:`submitHallCall`}),` touches the controller map then a car, while an arrival event goes from a car to the controller. The fix is to fire listeners `,t.jsx(n.strong,{children:`after`}),` releasing the car lock (collect the event inside, publish outside). An alternative is the actor model: each car owns its state on one thread and receives commands through a queue.`]})}),`
`,t.jsx(o,{q:`How would you test this design?`,children:t.jsxs(n.p,{children:[`Drive it with a manual tick instead of the scheduler. Create a controller with two cars, submit calls, call `,t.jsx(n.code,{children:`tick()`}),` N times and assert floors, states and door status. Unit test each state (DoorsOpen stays open while obstructed, Moving stops exactly at a stop floor), the LOOK order (car at 5 going up with stops 2, 7, 9 visits 7, 9, 2) and the cost function in isolation. Inject a fake strategy to test the controller without scheduling logic. Simulate a morning rush with random calls and measure average wait as a regression metric.`]})}),`
`,t.jsx(o,{q:`How would you add destination dispatch?`,children:t.jsxs(n.p,{children:[`Change the input, not the cars. Lobby keypads send a `,t.jsx(n.code,{children:`DestinationCall(from, to)`}),`. A `,t.jsx(n.code,{children:`DestinationDispatchStrategy`}),` groups calls with nearby destinations into the same car and returns the car id immediately, which the keypad shows to the passenger ('take car C'). The controller adds both `,t.jsx(n.code,{children:`from`}),` and `,t.jsx(n.code,{children:`to`}),` as stops to that car. The `,t.jsx(n.code,{children:`Elevator`}),`, its states and LOOK are unchanged; only a new Command type and a new Strategy are added, which is the payoff of keeping dispatch separate from movement.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Elevator LLD = `,t.jsx(n.strong,{children:`controller facade + cars with the State pattern + two strategies`}),`: dispatch decides which car, LOOK decides which floor next. Model calls as command records, drive cars with a tick, guard each car with its own lock, publish arrival events outside the lock, dedupe hall calls with `,t.jsx(n.code,{children:`putIfAbsent`}),`, and show that destination dispatch or an emergency mode is a new class, not a rewrite.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};