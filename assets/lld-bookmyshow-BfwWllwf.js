import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: BookMyShow`,summary:`Movies, theatres, screens, shows and seats, with time-limited seat holds, safe concurrent booking, payment timeouts and pluggable pricing.`,level:`Intermediate`,tags:[`LLD`,`BookMyShow`,`movie ticket booking`,`seat hold`,`locking`,`Strategy`,`State pattern`,`concurrency`,`machine coding`],order:9};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Model the catalogue (`,t.jsx(n.strong,{children:`Movie`}),`, `,t.jsx(n.strong,{children:`Theatre`}),`, `,t.jsx(n.strong,{children:`Screen`}),`, `,t.jsx(n.strong,{children:`Seat`}),`) separately from the sellable inventory (`,t.jsx(n.strong,{children:`Show`}),` and one `,t.jsx(n.strong,{children:`ShowSeat`}),` per seat per show). Booking is two phases: `,t.jsx(n.strong,{children:`hold`}),` the chosen seats for a few minutes (all or nothing, under a lock), then `,t.jsx(n.strong,{children:`confirm`}),` after payment or `,t.jsx(n.strong,{children:`release`}),` on timeout. The one rule that matters: a seat can never be sold twice. Get that with per-show locking or optimistic versioning in memory, and with a conditional update or unique constraint in a database. Price with a `,t.jsx(n.code,{children:`PricingStrategy`}),` so weekend, premium and surge rules are new classes.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Design the core of a movie ticket booking system like BookMyShow or Fandango: users browse movies playing in a city, pick a show, see the seat map, select seats, pay, and get a ticket. The interviewer is testing `,t.jsx(n.strong,{children:`domain modelling`}),` (what is a show and what is a seat), `,t.jsx(n.strong,{children:`seat inventory as a state machine`}),`, and above all `,t.jsx(n.strong,{children:`concurrency`}),`: hundreds of people opening the same seat map for a Friday night premiere.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`city`}),` has many `,t.jsx(n.strong,{children:`theatres`}),`; a theatre has several `,t.jsx(n.strong,{children:`screens`}),`; a screen has a fixed `,t.jsx(n.strong,{children:`seat layout`}),` (rows, seat numbers, seat categories such as Silver, Gold, Recliner).`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`movie`}),` can have many `,t.jsx(n.strong,{children:`shows`}),`: a show is one movie on one screen at one start time.`]}),`
`,t.jsxs(n.li,{children:[`Users can `,t.jsx(n.strong,{children:`search`}),` shows by city, movie and date, and view the `,t.jsx(n.strong,{children:`seat map`}),` with availability.`]}),`
`,t.jsxs(n.li,{children:[`Users `,t.jsx(n.strong,{children:`select seats`}),` (up to a limit, say 10) and the system `,t.jsx(n.strong,{children:`holds`}),` them for a fixed time, for example 8 minutes.`]}),`
`,t.jsxs(n.li,{children:[`Users `,t.jsx(n.strong,{children:`pay`}),` within the hold window. On success the booking is `,t.jsx(n.strong,{children:`confirmed`}),` and a ticket is issued. On failure or timeout the seats are `,t.jsx(n.strong,{children:`released`}),`.`]}),`
`,t.jsxs(n.li,{children:[`Users can `,t.jsx(n.strong,{children:`cancel`}),` a confirmed booking before the show, according to a refund policy.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pricing`}),` depends on seat category, and may vary by day, time and demand.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No double booking`}),`, ever, even under heavy contention.`]}),`
`,t.jsx(n.li,{children:`Seat map reads are frequent and must be fast; slightly stale availability on the map is acceptable, a stale decision at booking time is not.`}),`
`,t.jsx(n.li,{children:`Holds must expire reliably even if the user closes the browser.`}),`
`,t.jsx(n.li,{children:`Easy to add seat categories, pricing rules, payment methods and offers.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsx(n.p,{children:`Search ranking, reviews, food and beverage add-ons, real payment gateway integration, and the distributed version across many servers. Mention the database-level locking approach as the bridge to the high-level design.`}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Movie`})}),t.jsx(n.td,{children:`Id, title, duration, language, certificate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Theatre`})}),t.jsx(n.td,{children:`Id, name, city, list of screens`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Screen`})}),t.jsx(n.td,{children:`Id, name, physical seat layout`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Seat`})}),t.jsxs(n.td,{children:[`Physical seat: id, row, number, `,t.jsx(n.code,{children:`SeatCategory`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Show`})}),t.jsx(n.td,{children:`One movie on one screen at a start time; owns the seat inventory for that show`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ShowSeat`})}),t.jsx(n.td,{children:`One seat for one show: status (AVAILABLE, HELD, BOOKED), holder, hold expiry, version`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SeatHold`})}),t.jsx(n.td,{children:`A temporary lock on a set of show seats for one user, with an expiry time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Booking`})}),t.jsx(n.td,{children:`User, show, seats, amount, status (PENDING, CONFIRMED, CANCELLED, EXPIRED)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Payment`})}),t.jsx(n.td,{children:`Amount, method, status, gateway reference`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PricingStrategy`})}),t.jsx(n.td,{children:`Computes the price of each seat for a show`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`BookingService`})}),t.jsx(n.td,{children:`Facade: hold, confirm, cancel; coordinates locking, pricing and payment`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`HoldExpiryScheduler`})}),t.jsx(n.td,{children:`Releases holds whose time is up`})]})]})]}),`
`,t.jsxs(n.p,{children:[`The key modelling insight is the split between `,t.jsx(n.code,{children:`Seat`}),` and `,t.jsx(n.code,{children:`ShowSeat`}),`. A seat is a piece of furniture that exists for years. Availability belongs to a seat `,t.jsx(n.strong,{children:`at a specific show`}),`, so the inventory unit is `,t.jsx(n.code,{children:`ShowSeat`}),`. Putting a status field on `,t.jsx(n.code,{children:`Seat`}),` is the most common mistake in this question.`]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Catalogue on the left, per-show inventory and booking on the right
classDiagram
  direction TB
  class Movie {
    -String id
    -String title
    -Duration duration
  }
  class Theatre {
    -String id
    -String city
    -List~Screen~ screens
  }
  class Screen {
    -String id
    -List~Seat~ seats
  }
  class Seat {
    <<record>>
    String id
    String row
    int number
    SeatCategory category
  }
  class Show {
    -String id
    -Movie movie
    -Screen screen
    -Instant startTime
    -Map seats
    +availableSeats() List~ShowSeat~
    +hold(List, String userId, Instant expiry) SeatHold
    +confirm(SeatHold)
    +release(SeatHold)
  }
  class ShowSeat {
    -Seat seat
    -SeatStatus status
    -String holdId
    -Instant holdExpiry
    -long version
  }
  class SeatStatus {
    <<enumeration>>
    AVAILABLE
    HELD
    BOOKED
  }
  class SeatHold {
    <<record>>
    String id
    String showId
    String userId
    List~String~ seatIds
    Instant expiresAt
  }
  class Booking {
    -String id
    -SeatHold hold
    -long amountCents
    -BookingStatus status
  }
  class PricingStrategy {
    <<interface>>
    +price(Show, Seat) long
  }
  class CategoryPricing
  class WeekendPricing
  class SurgePricing
  class BookingService {
    -ShowRepository shows
    -PricingStrategy pricing
    -PaymentGateway gateway
    +holdSeats(showId, seatIds, userId) Booking
    +confirm(bookingId, PaymentMethod) Booking
    +cancel(bookingId)
    +expire(holdId)
  }
  class HoldExpiryScheduler
  Theatre "1" *-- "many" Screen
  Screen "1" *-- "many" Seat
  Show --> Movie
  Show --> Screen
  Show "1" *-- "many" ShowSeat
  ShowSeat --> Seat
  ShowSeat --> SeatStatus
  Booking --> SeatHold
  BookingService --> Show
  BookingService o-- PricingStrategy
  BookingService ..> Booking
  PricingStrategy <|.. CategoryPricing
  PricingStrategy <|.. WeekendPricing
  PricingStrategy <|.. SurgePricing
  SurgePricing o-- PricingStrategy : wraps
  HoldExpiryScheduler --> BookingService : expire
`})}),`
`,t.jsx(n.h2,{id:`step-4-lifecycles`,children:`Step 4: Lifecycles`}),`
`,t.jsx(n.p,{children:`A show seat has three states. The transitions are the whole correctness story: every change must check the current state first.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% ShowSeat lifecycle for one seat at one show
stateDiagram-v2
  [*] --> Available
  Available --> Held: hold succeeds
  Held --> Booked: payment confirmed before expiry
  Held --> Available: hold expired
  Held --> Available: user abandons or payment fails
  Booked --> Available: booking cancelled
  Booked --> [*]: show starts
`})}),`
`,t.jsx(n.p,{children:`The booking has its own lifecycle that drives the seats:`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Booking lifecycle
stateDiagram-v2
  [*] --> Pending: seats held
  Pending --> Confirmed: payment success
  Pending --> Expired: hold timeout
  Pending --> Failed: payment declined
  Confirmed --> Cancelled: user cancels before show
  Expired --> [*]
  Failed --> [*]
  Cancelled --> [*]
  Confirmed --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Note the race hidden in the diagram: `,t.jsx(n.code,{children:`Held --> Booked`}),` and `,t.jsx(n.code,{children:`Held --> Available`}),` (expiry) can fire at the same moment if payment succeeds in the last second. Both transitions must go through the same lock or the same versioned compare-and-set, and the loser must back off. If the payment captured money but the seats were lost to expiry, the booking service refunds automatically.`]}),`
`,t.jsx(n.h2,{id:`step-5-key-flows`,children:`Step 5: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Select seats, hold, pay, confirm
sequenceDiagram
  autonumber
  actor U as User
  participant BS as BookingService
  participant SH as Show
  participant PR as PricingStrategy
  participant PG as PaymentGateway
  participant EX as HoldExpiryScheduler
  U->>BS: holdSeats(show42, [F7, F8], u1)
  BS->>SH: hold(seats, u1, now + 8 min)
  SH->>SH: lock show, check all AVAILABLE
  SH-->>BS: SeatHold H1
  BS->>PR: price(show, seat) per seat
  PR-->>BS: 2 x 34500 cents
  BS->>EX: schedule expire(H1) at expiry
  BS-->>U: Booking B1 PENDING, pay 69000
  U->>BS: confirm(B1, CARD)
  BS->>PG: charge(69000, idempotency key B1)
  PG-->>BS: success
  BS->>SH: confirm(H1)
  SH->>SH: lock, check held by H1 and not expired
  SH-->>BS: seats BOOKED
  BS-->>U: ticket for F7, F8
`})}),`
`,t.jsx(s,{title:`Two users race for seat F7; one holds, pays and confirms`,height:380,nodes:[{id:`u1`,label:`User Asha`,sub:`selects F7, F8`,x:10,y:22,kind:`user`},{id:`u2`,label:`User Ben`,sub:`selects F7`,x:10,y:78,kind:`user`},{id:`svc`,label:`BookingService`,sub:`facade`,x:38,y:50,kind:`service`},{id:`show`,label:`Show 42`,sub:`ReentrantLock`,x:66,y:50,kind:`db`},{id:`price`,label:`PricingStrategy`,sub:`category + weekend`,x:66,y:12,kind:`worker`},{id:`pay`,label:`PaymentGateway`,sub:`external`,x:90,y:22,kind:`external`},{id:`exp`,label:`HoldExpiryScheduler`,sub:`delay queue`,x:90,y:82,kind:`queue`}],steps:[{from:`u1`,to:`svc`,label:`holdSeats(42, [F7, F8])`,detail:`Asha and Ben both see F7 as available on a seat map that was rendered a few seconds ago. Both click at almost the same time.`},{from:`svc`,to:`show`,label:`hold: lock, all AVAILABLE?`,tone:`ok`,detail:`Show 42 takes its lock, checks that every requested seat is AVAILABLE, and marks them HELD with hold id H1 and an expiry 8 minutes from now. All or nothing.`},{from:`u2`,to:`svc`,label:`holdSeats(42, [F7])`,detail:`Ben request arrives a moment later and waits for the same show lock.`},{from:`show`,to:`svc`,label:`SeatUnavailableException(F7)`,tone:`bad`,detail:`Inside the lock Ben sees F7 is HELD, so his hold fails and nothing changes. The UI refreshes his seat map and asks him to pick another seat.`},{from:`svc`,to:`price`,label:`price(show, seat) x 2`,detail:`Gold seats at 30000 cents, plus a 1.15 weekend multiplier, gives 34500 each. Prices are computed and frozen at hold time, so the user pays what was shown.`},{from:`svc`,to:`exp`,label:`schedule expire(H1) at +8 min`,detail:`A DelayQueue entry or scheduled task will release H1 if it is still pending at expiry. Reads also treat expired holds as available, so a late scheduler is not a correctness problem.`},{from:`svc`,to:`pay`,label:`charge(69000, key=B1)`,detail:`Asha pays. The booking id is the idempotency key, so a retried request never charges twice.`},{from:`svc`,to:`show`,label:`confirm(H1): still held by H1?`,tone:`ok`,detail:`Under the lock: every seat must still be HELD by H1 and not expired. Only then do the seats become BOOKED. If not, the service refunds the payment.`},{from:`svc`,to:`u1`,label:`Booking B1 CONFIRMED, ticket`,tone:`ok`,detail:`The expiry task for H1 will later find the booking confirmed and do nothing.`}]}),`
`,t.jsx(n.h2,{id:`step-6-locking-strategies`,children:`Step 6: Locking strategies`}),`
`,t.jsx(n.p,{children:`The heart of the interview. Present the options and pick one with a reason.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Strategy`}),t.jsx(n.th,{children:`How`}),t.jsx(n.th,{children:`Pros`}),t.jsx(n.th,{children:`Cons`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[`Global `,t.jsx(n.code,{children:`synchronized`})]}),t.jsx(n.td,{children:`One lock for all bookings`}),t.jsx(n.td,{children:`Trivially correct`}),t.jsx(n.td,{children:`Serialises every show in the city`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.strong,{children:`Lock per show`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ReentrantLock`}),` inside `,t.jsx(n.code,{children:`Show`}),`; hold and confirm take it`]}),t.jsx(n.td,{children:`Simple, correct for multi-seat all-or-nothing, shows do not block each other`}),t.jsx(n.td,{children:`A blockbuster show is one hot lock; fine because each critical section is microseconds`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lock per seat`}),t.jsxs(n.td,{children:[`One lock per `,t.jsx(n.code,{children:`ShowSeat`}),`, acquired in sorted seat id order`]}),t.jsx(n.td,{children:`More parallelism inside a show`}),t.jsx(n.td,{children:`Must sort to avoid deadlock; partial failure needs rollback`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Optimistic (CAS or version)`}),t.jsx(n.td,{children:`Read version, write only if unchanged; retry on conflict`}),t.jsx(n.td,{children:`No blocking; great when conflicts are rare`}),t.jsx(n.td,{children:`Under a premiere rush, many retries`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DB pessimistic`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SELECT ... FOR UPDATE`}),` on the show seat rows`]}),t.jsx(n.td,{children:`Works across servers`}),t.jsx(n.td,{children:`Holds DB row locks; keep transactions short`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`DB conditional update`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`UPDATE show_seat SET status='HELD' WHERE id IN (...) AND status='AVAILABLE'`}),`, check rows affected`]}),t.jsx(n.td,{children:`Atomic, no explicit lock, scales well`}),t.jsx(n.td,{children:`All-or-nothing needs a transaction and a row count check`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Distributed lock`}),t.jsxs(n.td,{children:[`Redis `,t.jsx(n.code,{children:`SET key NX PX 480000`}),` per seat`]}),t.jsx(n.td,{children:`Natural expiry for holds`}),t.jsx(n.td,{children:`Lock service is another dependency; still verify in DB`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A good answer for the machine-coding round: `,t.jsx(n.strong,{children:`lock per show`}),` in memory, because a hold touches several seats of the same show and must be atomic across them. Then say how it maps to a database: a single transaction with a conditional update on all requested rows, and a unique constraint on (show id, seat id) in the booked-seats table as a last line of defence.`]}),`
`,t.jsx(n.h2,{id:`step-7-patterns-used`,children:`Step 7: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Facade`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`BookingService`})}),t.jsx(n.td,{children:`One entry point for controllers; hides locking, pricing, payment`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`PricingStrategy`}),`, `,t.jsx(n.code,{children:`PaymentMethod`}),`, `,t.jsx(n.code,{children:`RefundPolicy`})]}),t.jsx(n.td,{children:`Rules vary by theatre, day and campaign`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Decorator`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SurgePricing`}),`, `,t.jsx(n.code,{children:`CouponPricing`}),` wrapping a base strategy`]}),t.jsx(n.td,{children:`Stack modifiers without subclass explosion`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`State`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SeatStatus`}),`, `,t.jsx(n.code,{children:`BookingStatus`}),` with guarded transitions`]}),t.jsx(n.td,{children:`Illegal transitions such as BOOKED to HELD are rejected in one place`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:`Seat map listeners, notification on confirm`}),t.jsx(n.td,{children:`Live seat map updates and emails without coupling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repository`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`ShowRepository`}),`, `,t.jsx(n.code,{children:`BookingRepository`})]}),t.jsx(n.td,{children:`Swap in-memory maps for a database later`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Builder`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Show.builder()`}),` from a screen layout`]}),t.jsx(n.td,{children:`Many fields; seat inventory generated from the layout`})]})]})]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/low-level-design/design-patterns`,children:`Design patterns`}),` for the general forms.`]}),`
`,t.jsx(n.h2,{id:`step-8-core-code`,children:`Step 8: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum SeatCategory { SILVER, GOLD, RECLINER }
public enum SeatStatus { AVAILABLE, HELD, BOOKED }
public enum BookingStatus { PENDING, CONFIRMED, EXPIRED, FAILED, CANCELLED }

public record Movie(String id, String title, Duration duration) { }
public record Seat(String id, String row, int number, SeatCategory category) { }
public record Screen(String id, String name, List<Seat> seats) { }
public record Theatre(String id, String name, String city, List<Screen> screens) { }

public record SeatHold(String id, String showId, String userId,
                       List<String> seatIds, Instant expiresAt) {
    public boolean isExpired(Instant now) { return !now.isBefore(expiresAt); }
}

public class SeatUnavailableException extends RuntimeException {
    public SeatUnavailableException(String seatId) { super("Seat not available: " + seatId); }
}
public class HoldExpiredException extends RuntimeException {
    public HoldExpiredException(String holdId) { super("Hold expired or lost: " + holdId); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`/** One seat for one show. Mutated only while the owning Show's lock is held. */
final class ShowSeat {
    private final Seat seat;
    private SeatStatus status = SeatStatus.AVAILABLE;
    private String holdId;
    private Instant holdExpiry;

    ShowSeat(Seat seat) { this.seat = seat; }

    /** An expired hold counts as available, so a late expiry job is never a correctness bug. */
    boolean isAvailable(Instant now) {
        return status == SeatStatus.AVAILABLE
            || (status == SeatStatus.HELD && !now.isBefore(holdExpiry));
    }

    boolean isHeldBy(String id, Instant now) {
        return status == SeatStatus.HELD && id.equals(holdId) && now.isBefore(holdExpiry);
    }

    void hold(String id, Instant expiry) { status = SeatStatus.HELD; holdId = id; holdExpiry = expiry; }
    void book()                          { status = SeatStatus.BOOKED; holdExpiry = null; }
    void release()                       { status = SeatStatus.AVAILABLE; holdId = null; holdExpiry = null; }

    Seat seat()            { return seat; }
    SeatStatus status()    { return status; }
    String holdId()        { return holdId; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Show {
    private final String id;
    private final Movie movie;
    private final Screen screen;
    private final Instant startTime;
    private final Map<String, ShowSeat> seats;          // seatId -> inventory
    private final ReentrantLock lock = new ReentrantLock();
    private final Clock clock;

    public Show(String id, Movie movie, Screen screen, Instant startTime, Clock clock) {
        this.id = id; this.movie = movie; this.screen = screen;
        this.startTime = startTime; this.clock = clock;
        Map<String, ShowSeat> m = new LinkedHashMap<>();
        for (Seat s : screen.seats()) m.put(s.id(), new ShowSeat(s));
        this.seats = Collections.unmodifiableMap(m);
    }

    /** All or nothing: either every requested seat becomes HELD by this hold, or none does. */
    public SeatHold hold(List<String> seatIds, String userId, Duration ttl) {
        lock.lock();
        try {
            Instant now = clock.instant();
            if (!now.isBefore(startTime)) throw new IllegalStateException("show already started");
            for (String sid : seatIds) {
                ShowSeat s = seats.get(sid);
                if (s == null || !s.isAvailable(now)) throw new SeatUnavailableException(sid);
            }
            SeatHold h = new SeatHold(UUID.randomUUID().toString(), id, userId,
                                      List.copyOf(seatIds), now.plus(ttl));
            for (String sid : seatIds) seats.get(sid).hold(h.id(), h.expiresAt());
            return h;
        } finally {
            lock.unlock();
        }
    }

    /** Succeeds only if every seat is still held by this hold and the hold has not expired. */
    public void confirm(SeatHold h) {
        lock.lock();
        try {
            Instant now = clock.instant();
            for (String sid : h.seatIds()) {
                if (!seats.get(sid).isHeldBy(h.id(), now)) throw new HoldExpiredException(h.id());
            }
            h.seatIds().forEach(sid -> seats.get(sid).book());
        } finally {
            lock.unlock();
        }
    }

    /** Idempotent: releases only seats still held by this hold. */
    public void release(SeatHold h) {
        lock.lock();
        try {
            for (String sid : h.seatIds()) {
                ShowSeat s = seats.get(sid);
                if (s.status() == SeatStatus.HELD && h.id().equals(s.holdId())) s.release();
            }
        } finally {
            lock.unlock();
        }
    }

    public void cancelBooked(List<String> seatIds) {
        lock.lock();
        try {
            seatIds.forEach(sid -> seats.get(sid).release());
        } finally {
            lock.unlock();
        }
    }

    /** Seat map read. Takes the lock briefly to get a consistent snapshot. */
    public Map<String, SeatStatus> seatMap() {
        lock.lock();
        try {
            Instant now = clock.instant();
            Map<String, SeatStatus> view = new LinkedHashMap<>();
            seats.forEach((sid, s) -> view.put(sid, s.isAvailable(now) ? SeatStatus.AVAILABLE : s.status()));
            return view;
        } finally {
            lock.unlock();
        }
    }

    public Seat seat(String seatId) { return seats.get(seatId).seat(); }
    public String id()              { return id; }
    public Instant startTime()      { return startTime; }
    public Movie movie()            { return movie; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface PricingStrategy { long priceCents(Show show, Seat seat); }

public final class CategoryPricing implements PricingStrategy {
    private final Map<SeatCategory, Long> base;
    public CategoryPricing(Map<SeatCategory, Long> base) { this.base = Map.copyOf(base); }
    public long priceCents(Show show, Seat seat) { return base.get(seat.category()); }
}

/** Decorator: adds a percentage on Friday to Sunday shows. */
public final class WeekendPricing implements PricingStrategy {
    private final PricingStrategy inner;
    private final int percentUp;
    private final ZoneId zone;

    public WeekendPricing(PricingStrategy inner, int percentUp, ZoneId zone) {
        this.inner = inner; this.percentUp = percentUp; this.zone = zone;
    }

    public long priceCents(Show show, Seat seat) {
        long p = inner.priceCents(show, seat);
        DayOfWeek d = show.startTime().atZone(zone).getDayOfWeek();
        boolean weekend = d == DayOfWeek.FRIDAY || d == DayOfWeek.SATURDAY || d == DayOfWeek.SUNDAY;
        return weekend ? p * (100 + percentUp) / 100 : p;
    }
}

/** Decorator: raises price as occupancy grows, capped. */
public final class SurgePricing implements PricingStrategy {
    private final PricingStrategy inner;
    private final ToDoubleFunction<Show> occupancy;     // 0.0 to 1.0

    public SurgePricing(PricingStrategy inner, ToDoubleFunction<Show> occupancy) {
        this.inner = inner; this.occupancy = occupancy;
    }

    public long priceCents(Show show, Seat seat) {
        double occ = occupancy.applyAsDouble(show);
        int pct = occ > 0.9 ? 30 : occ > 0.7 ? 15 : 0;
        return inner.priceCents(show, seat) * (100 + pct) / 100;
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Booking {
    private final String id;
    private final SeatHold hold;
    private final long amountCents;
    private BookingStatus status = BookingStatus.PENDING;

    Booking(String id, SeatHold hold, long amountCents) {
        this.id = id; this.hold = hold; this.amountCents = amountCents;
    }

    /** CAS-style guarded transition; returns false if the booking was not in the expected state. */
    synchronized boolean transition(BookingStatus from, BookingStatus to) {
        if (status != from) return false;
        status = to;
        return true;
    }

    public synchronized BookingStatus status() { return status; }
    public String id()          { return id; }
    public SeatHold hold()      { return hold; }
    public long amountCents()   { return amountCents; }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class BookingService {
    private static final Duration HOLD_TTL = Duration.ofMinutes(8);
    private static final int MAX_SEATS = 10;

    private final Map<String, Show> shows;
    private final Map<String, Booking> bookings = new ConcurrentHashMap<>();
    private final PricingStrategy pricing;
    private final PaymentGateway gateway;
    private final ScheduledExecutorService expiry = Executors.newSingleThreadScheduledExecutor();

    public BookingService(Map<String, Show> shows, PricingStrategy pricing, PaymentGateway gateway) {
        this.shows = Map.copyOf(shows); this.pricing = pricing; this.gateway = gateway;
    }

    public Booking holdSeats(String showId, List<String> seatIds, String userId) {
        if (seatIds.isEmpty() || seatIds.size() > MAX_SEATS) throw new IllegalArgumentException("1 to 10 seats");
        if (new HashSet<>(seatIds).size() != seatIds.size()) throw new IllegalArgumentException("duplicate seat");
        Show show = shows.get(showId);
        SeatHold hold = show.hold(seatIds, userId, HOLD_TTL);       // throws if any seat is taken
        long amount = seatIds.stream().mapToLong(s -> pricing.priceCents(show, show.seat(s))).sum();
        Booking b = new Booking(UUID.randomUUID().toString(), hold, amount);
        bookings.put(b.id(), b);
        expiry.schedule(() -> expire(b.id()), HOLD_TTL.toMillis(), TimeUnit.MILLISECONDS);
        return b;
    }

    public Booking confirm(String bookingId, PaymentMethod method) {
        Booking b = bookings.get(bookingId);
        if (b == null || b.status() != BookingStatus.PENDING) throw new IllegalStateException("not pending");
        PaymentResult r = gateway.charge(b.amountCents(), method, b.id());   // id = idempotency key
        if (!r.success()) {
            if (b.transition(BookingStatus.PENDING, BookingStatus.FAILED)) shows.get(b.hold().showId()).release(b.hold());
            throw new PaymentFailedException(r.reason());
        }
        try {
            shows.get(b.hold().showId()).confirm(b.hold());           // re-checks hold under the show lock
        } catch (HoldExpiredException e) {
            gateway.refund(r.reference());                            // paid too late: give money back
            b.transition(BookingStatus.PENDING, BookingStatus.EXPIRED);
            throw e;
        }
        b.transition(BookingStatus.PENDING, BookingStatus.CONFIRMED);
        return b;
    }

    void expire(String bookingId) {
        Booking b = bookings.get(bookingId);
        if (b != null && b.transition(BookingStatus.PENDING, BookingStatus.EXPIRED)) {
            shows.get(b.hold().showId()).release(b.hold());           // only seats still held by this hold
        }
    }

    public void cancel(String bookingId) {
        Booking b = bookings.get(bookingId);
        if (b == null || !b.transition(BookingStatus.CONFIRMED, BookingStatus.CANCELLED)) {
            throw new IllegalStateException("only confirmed bookings can be cancelled");
        }
        shows.get(b.hold().showId()).cancelBooked(b.hold().seatIds());
        // refund according to a RefundPolicy strategy (full, partial, none)
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Why `,t.jsx(n.code,{children:`confirm`}),` is safe against the expiry race: both `,t.jsx(n.code,{children:`Show.confirm`}),` and `,t.jsx(n.code,{children:`Show.release`}),` take the show lock, and `,t.jsx(n.code,{children:`release`}),` frees only seats still held by that hold id. If expiry wins, `,t.jsx(n.code,{children:`confirm`}),` sees the seats are no longer held by H1 and refunds. If confirm wins, the seats are BOOKED and `,t.jsx(n.code,{children:`release`}),` skips them. There is one more edge case: expiry can mark the booking EXPIRED while the payment is in flight. Then the `,t.jsx(n.code,{children:`PENDING`}),` to `,t.jsx(n.code,{children:`CONFIRMED`}),` transition fails. A production version checks that return value and refunds, or keeps the booking in a PAYING state that the expiry job skips.`]}),`
`,t.jsx(n.h2,{id:`step-9-concurrency`,children:`Step 9: Concurrency`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared state`}),`: seat inventory per show, the bookings map, and booking status. Touched by user request threads and the expiry thread.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Per-show lock`}),`: hold, confirm, release and seat map reads all lock the show. Multi-seat holds are all or nothing inside one critical section, which a per-seat lock cannot give you without ordered locking and rollback.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No slow work under the lock`}),`: pricing, payment and scheduling happen outside. The critical section is a loop over at most 10 seats.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry is double-guarded`}),`: the scheduler releases seats, and `,t.jsx(n.code,{children:`isAvailable`}),` also treats an expired hold as free. A delayed or crashed scheduler can never leave seats stuck.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Booking state transitions`}),` use a guarded compare-and-set (`,t.jsx(n.code,{children:`transition(from, to)`}),`), so expiry, payment callback and cancel cannot both succeed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotent payment`}),`: the booking id is the idempotency key; see `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Across servers`}),`: move inventory to a database. Hold with one transaction:`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-sql`,children:`UPDATE show_seat
SET status = 'HELD', hold_id = :hold, hold_expiry = now() + interval '8 minutes'
WHERE show_id = :show AND seat_id IN (:seats)
  AND (status = 'AVAILABLE' OR (status = 'HELD' AND hold_expiry < now()));
-- commit only if rows affected = number of seats requested, else roll back
`})}),`
`,t.jsxs(n.p,{children:[`This is a conditional update, so two transactions cannot both claim the same row. See `,t.jsx(n.a,{href:`#/foundations/acid-vs-base`,children:`ACID vs BASE`}),` and `,t.jsx(n.a,{href:`#/low-level-design/concurrency-basics`,children:`Concurrency basics`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-10-extensions`,children:`Step 10: Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Seat map live updates`}),`: publish seat status changes to a WebSocket channel per show (Observer).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Waitlist`}),`: when a hold expires, offer seats to the first user waiting for that show.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Coupons and offers`}),`: a `,t.jsx(n.code,{children:`CouponPricing`}),` decorator, or a separate discount step after pricing so the receipt shows both.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Refund policy`}),`: a `,t.jsx(n.code,{children:`RefundPolicy`}),` strategy (full refund up to 2 hours before, 50 percent after).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gap rule`}),`: reject selections that leave a single empty seat between booked seats; a `,t.jsx(n.code,{children:`SeatSelectionRule`}),` chain checked before hold.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Virtual queue`}),` for blockbuster releases: admit users to the seat map in batches to cap lock contention.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple screens, shows and theatres`}),` are already supported; for scale, partition inventory by show id.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`testing-approach`,children:`Testing approach`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsxs(n.strong,{children:[`Inject a `,t.jsx(n.code,{children:`Clock`})]}),` so tests can move time forward: hold, advance 8 minutes, assert the seat map shows AVAILABLE and confirm throws `,t.jsx(n.code,{children:`HoldExpiredException`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`All or nothing`}),`: hold F7, then try to hold F7 and F8 as another user; assert F8 is still AVAILABLE.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Race test`}),`: 100 threads try to hold the same seat with a `,t.jsx(n.code,{children:`CountDownLatch`}),` start gate; assert exactly one succeeds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Expiry versus confirm`}),`: confirm at expiry minus 1 ms succeeds; at expiry plus 1 ms it refunds. Use a fake `,t.jsx(n.code,{children:`PaymentGateway`}),` that records charges and refunds.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pricing`}),` in isolation with fixed shows on a Saturday and a Tuesday, and stacked decorators.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),`: call confirm twice with the same booking id; the gateway sees one charge.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsx(i,{pros:[`Seat versus ShowSeat split keeps the physical layout reusable across all shows`,`Two-phase hold then confirm lets users pay without anyone else grabbing their seats`,`Per-show lock gives simple all-or-nothing multi-seat holds`,`Expired holds are treated as available on read, so expiry never depends on a timer firing on time`,`Pricing as decorated strategies supports weekend, surge and coupon rules without edits`],cons:[`A per-show lock is a hot spot for a single premiere show with thousands of buyers`,`In-memory inventory needs a database and conditional updates to survive restarts and scale out`,`Holds lock seats for minutes that may never be paid for, reducing sell-through`,`Payment and inventory are separate steps, so late payments need refunds`]}),`
`,t.jsx(r,{type:`tip`,title:`How to pace this in an interview`,children:t.jsxs(n.p,{children:[`Spend 5 minutes on requirements and say the hold window out loud. Draw the catalogue and the `,t.jsx(n.code,{children:`Show`}),` to `,t.jsx(n.code,{children:`ShowSeat`}),` split first, because everything else depends on it. Then go straight to the state diagram and the race between two users on one seat. Write `,t.jsx(n.code,{children:`hold`}),` and `,t.jsx(n.code,{children:`confirm`}),` in full; pricing can be one class plus a sentence about decorators. Finish with the SQL conditional update to show you know how this works beyond one JVM.`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`restaurant with a reservation book`}),`. The tables are the seats and they never change. Each evening slot (the show) has its own page in the book. When you call, the host pencils your name next to a table for that slot and says "confirm within ten minutes or I give it away" (the hold). When you pay the deposit, the pencil becomes ink (booked). There is one book and one host per evening, so two callers never get the same table (the show lock).`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`Why do you need both Seat and ShowSeat?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`Seat`}),` is the physical seat: row F, number 7, Gold category. It is the same for every show on that screen for years. Availability is not a property of the seat; it is a property of the seat `,t.jsx(n.strong,{children:`at a given show`}),`. If status lived on `,t.jsx(n.code,{children:`Seat`}),`, the 3 pm and 9 pm shows would share one status and you could not sell F7 for both. So `,t.jsx(n.code,{children:`Show`}),` creates one `,t.jsx(n.code,{children:`ShowSeat`}),` per `,t.jsx(n.code,{children:`Seat`}),` from the screen layout, and all booking logic works on `,t.jsx(n.code,{children:`ShowSeat`}),`. In a database this is the `,t.jsx(n.code,{children:`show_seat`}),` table keyed by (show id, seat id).`]})}),`
`,t.jsx(o,{q:`How do you prevent two users from booking the same seat?`,children:t.jsxs(n.p,{children:[`Make check-and-claim atomic. In memory, `,t.jsx(n.code,{children:`Show.hold`}),` takes the show lock, verifies every requested seat is available and marks them held, all inside one critical section. Anyone arriving later sees HELD and fails. In a database, one transaction runs a conditional update `,t.jsx(n.code,{children:`WHERE status = 'AVAILABLE'`}),` on all requested rows and commits only if the row count matches the request. A unique constraint on (show id, seat id) in the booked seats table is the final safety net. Checking availability in one call and booking in a second call without a lock or condition is the classic bug.`]})}),`
`,t.jsx(o,{q:`Why hold seats before payment instead of booking straight away?`,children:t.jsx(n.p,{children:`Payment takes time: entering card details, OTP, a bank redirect. Without a hold, a user could pay and then discover their seats were sold meanwhile. A hold reserves the seats for a short window so the payment step is safe. The cost is that abandoned holds keep seats off sale for a few minutes, so the window is short (5 to 10 minutes) and expired holds are released automatically. Some systems also limit how many active holds one user can have to stop seat hoarding.`})}),`
`,t.jsx(o,{q:`How do holds expire reliably?`,children:t.jsxs(n.p,{children:[`Two mechanisms. A scheduler (a `,t.jsx(n.code,{children:`ScheduledExecutorService`}),`, `,t.jsx(n.code,{children:`DelayQueue`}),`, or a Redis key TTL in a distributed setup) releases the hold when its time is up. Independently, every read and every new hold treats a HELD seat with a past expiry as available. The second rule means correctness never depends on the scheduler being on time or even running. The scheduler becomes a cleanup job, and the expiry check under the lock is the source of truth.`]})}),`
`,t.jsx(o,{q:`What if payment succeeds just after the hold expired?`,children:t.jsxs(n.p,{children:[t.jsx(n.code,{children:`confirm`}),` re-checks, under the show lock, that every seat is still held by this hold and the hold has not expired. If another user already took a seat, confirmation fails and the service issues a refund through the gateway using the stored payment reference. To reduce how often this happens, the hold expiry shown to the user can be a minute shorter than the real one, or the booking moves to a PAYING state when the user is sent to the gateway, which the expiry job extends once.`]})}),`
`,t.jsx(o,{q:`Pessimistic or optimistic locking: which would you choose and why?`,children:t.jsx(n.p,{children:`It depends on contention. For a normal show with low contention, optimistic locking (a version column or a conditional update) is cheap and never blocks. For a premiere where thousands target the same few rows, optimistic locking causes retry storms, and a short pessimistic lock or a single-writer queue per show is more predictable. The conditional update is a good middle ground: it is atomic like a lock but does not hold locks across user think time. Whatever you pick, never hold a lock while waiting for the user or for the payment gateway.`})}),`
`,t.jsx(o,{q:`How would you design pricing so that new rules do not change booking code?`,children:t.jsxs(n.p,{children:[`Put pricing behind `,t.jsx(n.code,{children:`PricingStrategy.priceCents(show, seat)`}),`. A base `,t.jsx(n.code,{children:`CategoryPricing`}),` maps categories to prices. Modifiers are decorators: `,t.jsx(n.code,{children:`WeekendPricing`}),`, `,t.jsx(n.code,{children:`SurgePricing`}),` by occupancy, `,t.jsx(n.code,{children:`MorningShowDiscount`}),`. Compose them in configuration per theatre or city. Compute prices at hold time and store them on the booking, so the user pays exactly what was shown even if surge changes a second later. Keep money as integer cents.`]})}),`
`,t.jsx(o,{q:`How does this design change for a distributed system?`,children:t.jsxs(n.p,{children:[`Inventory moves to a database partitioned by show id, so each show's seats live on one shard and a hold is a single-shard transaction. Holds become rows with an expiry column (or Redis keys with TTL for speed, then written to the database at confirm). Seat map reads come from a cache refreshed on change, since slight staleness is fine there. Payments use the booking id as idempotency key and the confirm step is guarded by the conditional update. For huge launches, a virtual waiting room limits how many users reach the booking step at once. See `,t.jsx(n.a,{href:`#/architecture-ops/distributed-transactions`,children:`Distributed transactions`}),` for the payment and inventory coordination.`]})}),`
`,t.jsx(o,{q:`How would you stop a user from leaving a single empty seat between bookings?`,children:t.jsxs(n.p,{children:[`Add a validation step before hold: a list of `,t.jsx(n.code,{children:`SeatSelectionRule`}),` objects checked in order (a simple Chain of Responsibility). A `,t.jsx(n.code,{children:`NoSingleGapRule`}),` looks at the row, simulates the selection, and rejects it if it would leave an isolated empty seat. Other rules include a maximum seat count and wheelchair seats being reserved for accessible bookings. Rules are independent classes, so theatres can turn them on or off.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`BookMyShow LLD = `,t.jsx(n.strong,{children:`catalogue versus per-show inventory + two-phase hold and confirm + atomic claims`}),`. Split `,t.jsx(n.code,{children:`Seat`}),` from `,t.jsx(n.code,{children:`ShowSeat`}),`, hold seats all or nothing under a per-show lock, treat expired holds as available on read, re-check the hold when payment returns and refund if it was lost, price with decorated strategies, and map it all to a conditional `,t.jsx(n.code,{children:`UPDATE ... WHERE status = 'AVAILABLE'`}),` once inventory lives in a database.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};