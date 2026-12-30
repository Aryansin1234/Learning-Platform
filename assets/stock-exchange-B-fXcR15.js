import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`HLD: Design a Stock Exchange`,summary:`A full system design walkthrough for an electronic stock exchange: order types, the matching engine and order book with price-time priority, a single-threaded sequencer, event sourcing with deterministic replay, low-latency networking, multicast market data, pre-trade risk checks and hot standby failover.`,level:`Advanced`,tags:[`HLD`,`stock exchange`,`matching engine`,`order book`,`sequencer`,`event sourcing`,`low latency`,`multicast`,`market data`,`risk checks`,`failover`,`determinism`],order:26};function r(e){let n={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,KeyNumbers:i,ProsCons:o,QA:s,Walkthrough:c}=n;return r||a(`Callout`,!0),i||a(`KeyNumbers`,!0),o||a(`ProsCons`,!0),s||a(`QA`,!0),c||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`An exchange accepts `,t.jsx(n.strong,{children:`orders`}),` from brokers, keeps one `,t.jsx(n.strong,{children:`order book`}),` per symbol, and `,t.jsx(n.strong,{children:`matches`}),` buyers with sellers using `,t.jsx(n.strong,{children:`price-time priority`}),`: best price first, and at the same price, whoever arrived first. The heart is a `,t.jsx(n.strong,{children:`single-threaded matching engine`}),` fed by a `,t.jsx(n.strong,{children:`sequencer`}),` that stamps every inbound message with a gap-free sequence number. Because the engine is deterministic, the sequenced input log `,t.jsx(n.em,{children:`is`}),` the database: `,t.jsx(n.strong,{children:`event sourcing`}),` lets a `,t.jsx(n.strong,{children:`hot standby`}),` replay the same log and stay in lockstep, and recovery is just replay. Everything around the core is about latency and fairness: colocation, kernel-bypass networking, binary protocols, in-memory state, pre-trade `,t.jsx(n.strong,{children:`risk checks`}),` on the gateway, and `,t.jsx(n.strong,{children:`UDP multicast`}),` market data with sequence numbers and gap recovery. Throughput is achieved by `,t.jsx(n.strong,{children:`sharding symbols`}),` across engines, not by multithreading one book.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`stock exchange`}),` is a regulated venue where participants (brokers and market makers, acting for themselves or clients) submit buy and sell orders for listed instruments. The exchange's job is to `,t.jsx(n.strong,{children:`match`}),` compatible orders fairly, publish `,t.jsx(n.strong,{children:`trades and quotes`}),` to the whole market at the same time, and hand executed trades to `,t.jsx(n.strong,{children:`clearing and settlement`}),`. In interviews this question is about the trading core: how to match orders in microseconds, deterministically, without ever losing or reordering a message, and how to fail over without breaking that guarantee.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order entry`}),`: new, cancel, and cancel/replace (modify) orders for a symbol, from authenticated broker sessions.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Order types`}),`: limit, market, and common qualifiers: immediate-or-cancel (IOC), fill-or-kill (FOK), good-till-cancel (GTC), day, post-only, and stop orders.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Matching`}),`: continuous matching with `,t.jsx(n.strong,{children:`price-time priority`}),`, partial fills, and execution reports back to both sides.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Market data`}),`: publish every order book change and trade (full depth) plus top of book, to all subscribers simultaneously.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Risk checks`}),`: pre-trade limits per account (max order size, price bands, credit or position limits), kill switch per broker.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Trading sessions`}),`: opening and closing auctions, halts, and volatility circuit breakers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Drop copy and post-trade`}),`: send executed trades to clearing, and copies to broker risk systems.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Latency`}),`: order-to-acknowledgement in the low tens of microseconds inside the exchange; tail latency (p99, p99.9) matters as much as the median.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Determinism and fairness`}),`: the same input sequence always produces the same output; nobody gets data earlier than anyone else by accident.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No message loss`}),`: every acknowledged order survives any single failure.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Availability`}),`: trading hours are fixed and outages are front-page news; failover in seconds or less, with no lost or duplicated trades.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auditability`}),`: every message is kept and replayable for regulators.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope`,children:`Out of scope`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Clearing and settlement internals (central counterparty, T+1 settlement).`}),`
`,t.jsx(n.li,{children:`Broker-side order management and smart order routing.`}),`
`,t.jsx(n.li,{children:`Surveillance and market abuse detection in depth.`}),`
`]}),`
`,t.jsx(n.h2,{id:`step-2-back-of-the-envelope-estimates`,children:`Step 2: Back-of-the-envelope estimates`}),`
`,t.jsx(n.p,{children:`Assumptions: 10,000 symbols, 1 billion order messages per trading day (new, cancel, modify), a 6.5 hour session, traffic heavily skewed toward the open and close and toward a few hundred popular symbols, about 100 bytes per binary message.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Quantity`}),t.jsx(n.th,{children:`Calculation`}),t.jsx(n.th,{children:`Result`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Average message rate`}),t.jsx(n.td,{children:`1B / 23,400 s`}),t.jsx(n.td,{children:`about 43K messages per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Peak rate (open, news)`}),t.jsx(n.td,{children:`20-50x average in bursts`}),t.jsx(n.td,{children:`1-2M messages per second`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cancel ratio`}),t.jsx(n.td,{children:`most orders are cancelled, not filled`}),t.jsx(n.td,{children:`trades are a small fraction of messages`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inbound log per day`}),t.jsx(n.td,{children:`1B x 100 B`}),t.jsx(n.td,{children:`about 100 GB`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Market data out`}),t.jsx(n.td,{children:`each message produces 1-2 book updates`}),t.jsx(n.td,{children:`similar rate, fanned out by multicast`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Order book memory`}),t.jsx(n.td,{children:`10K symbols x few thousand resting orders x 64 B`}),t.jsx(n.td,{children:`well under a few GB, fits in RAM`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Latency budget`}),t.jsx(n.td,{children:`network + gateway + sequencer + match + publish`}),t.jsx(n.td,{children:`tens of microseconds end to end`})]})]})]}),`
`,t.jsx(i,{items:[{value:`~1-2M/s`,label:`peak inbound messages`},{value:`tens of µs`,label:`order-to-ack target`},{value:`1 thread`,label:`per matching engine shard`},{value:`~100 GB`,label:`sequenced log per day`},{value:`0`,label:`lost or reordered messages`}]}),`
`,t.jsxs(n.p,{children:[`The data fits in memory and the throughput fits on one core per shard. The challenge is `,t.jsx(n.strong,{children:`latency, determinism and failover`}),`, not storage.`]}),`
`,t.jsx(n.h2,{id:`step-3-api-design`,children:`Step 3: API design`}),`
`,t.jsxs(n.p,{children:[`Brokers connect over long-lived TCP sessions using either `,t.jsx(n.strong,{children:`FIX`}),` (text tag-value, widely supported) or a native `,t.jsx(n.strong,{children:`binary`}),` protocol (Nasdaq's OUCH for order entry and ITCH for market data are well-known examples). A simplified binary order entry API:`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-text`,children:`NewOrder        clOrdId=B42-0001 symbol=AAPL side=BUY  type=LIMIT price=189.25 qty=500 tif=DAY
CancelOrder     clOrdId=B42-0002 origClOrdId=B42-0001
ReplaceOrder    clOrdId=B42-0003 origClOrdId=B42-0001 price=189.30 qty=500

# Exchange -> broker (private session)
Accepted        clOrdId=B42-0001 orderId=900017 seq=55120031 ts=09:30:00.000012345
Executed        orderId=900017 execId=E-77 qty=200 price=189.25 leaves=300 liquidity=MAKER
Rejected        clOrdId=B42-0004 reason=PRICE_BAND
Canceled        orderId=900017 leaves=0

# Exchange -> everyone (multicast market data, ITCH-like)
AddOrder        seq=812331 orderRef=900017 side=B price=189.25 qty=500 symbol=AAPL
OrderExecuted   seq=812332 orderRef=900017 qty=200 matchId=E-77
OrderDelete     seq=812333 orderRef=900017
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Prices are `,t.jsx(n.strong,{children:`fixed-point integers`}),` (for example price times 10,000), never floating point.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`clOrdId`}),` is unique per session and makes retries idempotent; the session layer also uses sequence numbers so a reconnecting broker can request replays.`]}),`
`,t.jsxs(n.li,{children:[`Market data is `,t.jsx(n.strong,{children:`anonymous`}),`: it carries an order reference, not the broker identity.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-4-data-model`,children:`Step 4: Data model`}),`
`,t.jsxs(n.p,{children:[`All hot state is in memory inside the matching engine. Durable storage is the `,t.jsx(n.strong,{children:`sequenced event log`}),` plus snapshots.`]}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Key fields`}),t.jsx(n.th,{children:`Where`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Order`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`orderId`}),`, `,t.jsx(n.code,{children:`symbol`}),`, `,t.jsx(n.code,{children:`side`}),`, `,t.jsx(n.code,{children:`price`}),`, `,t.jsx(n.code,{children:`qty`}),`, `,t.jsx(n.code,{children:`leavesQty`}),`, `,t.jsx(n.code,{children:`tif`}),`, `,t.jsx(n.code,{children:`sessionId`}),`, `,t.jsx(n.code,{children:`seq`})]}),t.jsx(n.td,{children:`In-memory book, rebuilt from log`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`PriceLevel`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`price`}),`, FIFO queue of orders, `,t.jsx(n.code,{children:`totalQty`})]}),t.jsx(n.td,{children:`In-memory, per side per symbol`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`OrderBook`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`symbol`}),`, bids (descending), asks (ascending), `,t.jsx(n.code,{children:`orderId`}),` index`]}),t.jsx(n.td,{children:`In-memory, one per symbol`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Trade`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`execId`}),`, `,t.jsx(n.code,{children:`buyOrderId`}),`, `,t.jsx(n.code,{children:`sellOrderId`}),`, `,t.jsx(n.code,{children:`price`}),`, `,t.jsx(n.code,{children:`qty`}),`, `,t.jsx(n.code,{children:`seq`})]}),t.jsx(n.td,{children:`Output event, sent to clearing`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`InboundEvent`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`seq`}),`, `,t.jsx(n.code,{children:`ts`}),`, `,t.jsx(n.code,{children:`sessionId`}),`, message bytes`]}),t.jsx(n.td,{children:`Append-only journal, replicated`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Snapshot`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`seq`}),`, serialized books`]}),t.jsx(n.td,{children:`Periodic, speeds up recovery`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Account limits`})}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`accountId`}),`, max order value, credit used`]}),t.jsx(n.td,{children:`Risk engine memory, loaded at start of day`})]})]})]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`classDiagram
  class OrderBook {
    symbol
    bids
    asks
    ordersById
    match(order)
    cancel(orderId)
  }
  class PriceLevel {
    price
    totalQty
    queue
  }
  class Order {
    orderId
    side
    price
    leavesQty
    seq
  }
  class Trade {
    execId
    price
    qty
  }
  OrderBook "1" --> "many" PriceLevel : bids and asks
  PriceLevel "1" --> "many" Order : FIFO
  OrderBook ..> Trade : emits
`})}),`
`,t.jsx(n.h2,{id:`step-5-high-level-architecture`,children:`Step 5: High-level architecture`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Single sequenced path per shard, everything else hangs off the log
flowchart LR
  subgraph Brokers["Brokers (colocated)"]
    B1["Broker A"]
    B2["Broker B"]
  end
  subgraph Edge["Order entry"]
    GW1["Gateway · session, validation"]
    GW2["Gateway · session, validation"]
    RISK["Pre-trade risk"]
  end
  subgraph Core["Trading core (per symbol shard)"]
    SEQ["Sequencer · total order"]
    ME["Matching engine · primary"]
    ME2["Matching engine · hot standby"]
    JR[("Journal · replicated log")]
  end
  subgraph Out["Outbound"]
    MD["Market data publisher"]
    MC[["UDP multicast A and B feeds"]]
    REP["Retransmit and snapshot servers"]
    PT["Post-trade · clearing, drop copy"]
  end
  B1 --> GW1
  B2 --> GW2
  GW1 --> RISK
  GW2 --> RISK
  RISK --> SEQ
  SEQ --> JR
  SEQ --> ME
  SEQ --> ME2
  ME --> GW1
  ME --> GW2
  ME --> MD
  MD --> MC
  MD --> REP
  ME --> PT
`})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Gateways`}),` terminate broker sessions, authenticate, check message format and throttles, and attach the session identity.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Pre-trade risk`}),` rejects orders that break limits before they can touch the book (often in the same process as the gateway to save a hop).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sequencer`}),` puts all messages for a shard into one total order and writes them to a replicated `,t.jsx(n.strong,{children:`journal`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Matching engine`}),` applies the sequenced messages to in-memory order books, one thread per shard, and emits acknowledgements, executions and book changes.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Market data`}),` turns book changes into a public feed sent by multicast, with retransmission and snapshot services for recovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Post-trade`}),` forwards trades to clearing and drop copies. It is off the latency-critical path.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-6-deep-dive-order-types`,children:`Step 6: Deep dive: order types`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Type`}),t.jsx(n.th,{children:`Behaviour`}),t.jsx(n.th,{children:`Rests in book?`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Limit`}),t.jsx(n.td,{children:`Buy at or below, sell at or above the limit price`}),t.jsx(n.td,{children:`Yes, the remainder rests`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Market`}),t.jsx(n.td,{children:`Trade immediately at the best available prices`}),t.jsx(n.td,{children:`No; remainder cancelled (often protected by a price collar)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`IOC`}),t.jsx(n.td,{children:`Fill what you can now, cancel the rest`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`FOK`}),t.jsx(n.td,{children:`Fill the entire quantity now or nothing`}),t.jsx(n.td,{children:`No`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Post-only`}),t.jsx(n.td,{children:`Add liquidity only; reject or reprice if it would trade`}),t.jsx(n.td,{children:`Yes, never takes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Stop`}),t.jsx(n.td,{children:`Becomes a market or limit order when a trigger price trades`}),t.jsx(n.td,{children:`Held outside the book until triggered`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Iceberg`}),t.jsx(n.td,{children:`Shows a small display quantity, refills from a hidden reserve`}),t.jsx(n.td,{children:`Yes, each refill goes to the back of the queue`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`GTC / Day`}),t.jsx(n.td,{children:`Time in force: survives the session or expires at close`}),t.jsx(n.td,{children:`Yes`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Two vocabulary points interviewers like: an order that rests and is later hit is a `,t.jsx(n.strong,{children:`maker`}),` (adds liquidity); the incoming order that trades against it is a `,t.jsx(n.strong,{children:`taker`}),`. The `,t.jsx(n.strong,{children:`spread`}),` is best ask minus best bid; the `,t.jsx(n.strong,{children:`top of book`}),` is the best bid and ask with their sizes.`]}),`
`,t.jsx(n.h2,{id:`step-7-deep-dive-the-order-book-and-matching`,children:`Step 7: Deep dive: the order book and matching`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Price-time priority`}),`: among resting orders on the opposite side, the incoming order trades first with the `,t.jsx(n.strong,{children:`best price`}),`; among orders at the same price, the `,t.jsx(n.strong,{children:`earliest`}),` (lowest sequence number) trades first. A trade executes at the `,t.jsx(n.strong,{children:`resting order's price`}),`, so the incoming aggressive order may get price improvement.`]}),`
`,t.jsx(n.p,{children:`The book for one symbol:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Bids`}),`: price levels sorted descending; `,t.jsx(n.strong,{children:`asks`}),`: sorted ascending.`]}),`
`,t.jsxs(n.li,{children:[`Each `,t.jsx(n.strong,{children:`price level`}),` is a FIFO queue of orders plus a running total quantity.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`hash map from orderId to order node`}),` gives O(1) cancel: unlink the node from its level's doubly linked list, and remove the level if empty.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`final class OrderBook {
    private final TreeMap<Long, Level> bids = new TreeMap<>(Comparator.reverseOrder());
    private final TreeMap<Long, Level> asks = new TreeMap<>();
    private final HashMap<Long, Order> byId = new HashMap<>();

    void onNewLimit(Order in, Sink out) {
        TreeMap<Long, Level> opposite = in.side == Side.BUY ? asks : bids;
        while (in.leaves > 0 && !opposite.isEmpty()) {
            Map.Entry<Long, Level> best = opposite.firstEntry();
            long px = best.getKey();
            boolean crosses = in.side == Side.BUY ? px <= in.price : px >= in.price;
            if (!crosses) break;
            Level level = best.getValue();
            while (in.leaves > 0 && !level.isEmpty()) {
                Order rest = level.head();                 // earliest at this price
                long qty = Math.min(in.leaves, rest.leaves);
                in.leaves -= qty;
                rest.leaves -= qty;
                level.total -= qty;
                out.trade(in, rest, px, qty);              // trade at the resting price
                if (rest.leaves == 0) {
                    level.removeHead();
                    byId.remove(rest.id);
                }
            }
            if (level.isEmpty()) opposite.pollFirstEntry();
        }
        if (in.leaves > 0 && in.tif.rests()) {
            TreeMap<Long, Level> own = in.side == Side.BUY ? bids : asks;
            own.computeIfAbsent(in.price, Level::new).append(in);   // back of the queue
            byId.put(in.id, in);
            out.added(in);
        } else if (in.leaves > 0) {
            out.cancelled(in);                             // IOC remainder
        }
    }

    void onCancel(long orderId, Sink out) {
        Order o = byId.remove(orderId);
        if (o == null) { out.cancelReject(orderId); return; }
        TreeMap<Long, Level> own = o.side == Side.BUY ? bids : asks;
        Level level = own.get(o.price);
        level.unlink(o);                                   // O(1) with a doubly linked list
        if (level.isEmpty()) own.remove(o.price);
        out.cancelled(o);
    }
}
`})}),`
`,t.jsx(n.p,{children:`What production engines change:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`No TreeMap and no garbage.`}),` Prices sit on a tick grid inside a daily price band, so a level can be found by `,t.jsx(n.strong,{children:`array index`}),` `,t.jsx(n.code,{children:`(price - bandLow) / tickSize`}),`, with a pointer to the current best level. Orders come from `,t.jsx(n.strong,{children:`preallocated object pools`}),`; nothing is allocated on the hot path, so the JVM (or C++ allocator) never pauses.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FOK`}),` needs a pre-check: walk the opposite levels summing quantity up to the limit before executing anything.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Modify semantics`}),`: reducing quantity keeps priority; increasing quantity or changing price loses priority (cancel and re-add at the back).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Self-trade prevention`}),`: if both sides belong to the same firm, cancel the newest, oldest or both, per the firm's setting.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Auctions`}),`: at open and close, orders accumulate without matching, and one `,t.jsx(n.strong,{children:`uncross price`}),` is chosen that maximises executed volume, then everything at that price trades at once.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-deep-dive-the-sequencer-and-the-single-threaded-engine`,children:`Step 8: Deep dive: the sequencer and the single-threaded engine`}),`
`,t.jsxs(n.p,{children:[`Why one thread? A matching engine is a tight loop over memory that is already in the CPU cache. Locks, context switches and cache-line bouncing between cores cost more than the matching itself. A single thread per shard also gives `,t.jsx(n.strong,{children:`determinism for free`}),`: the output depends only on the input order.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`The `,t.jsx(n.strong,{children:`sequencer`}),` receives messages from all gateways and assigns each a `,t.jsx(n.strong,{children:`monotonic, gap-free sequence number`}),` and a timestamp. That sequence is the one true order of events, and it defines time priority.`]}),`
`,t.jsxs(n.li,{children:[`Inside a process, the hand-off between threads uses `,t.jsx(n.strong,{children:`lock-free ring buffers`}),` (the LMAX Disruptor pattern): one producer writes slots, consumers follow with their own cursors, no locks, and threads are `,t.jsx(n.strong,{children:`pinned`}),` to isolated cores and `,t.jsx(n.strong,{children:`busy-spin`}),` instead of sleeping.`]}),`
`,t.jsx(n.li,{children:`The engine never does I/O on the hot path. It reads from an inbound ring, writes to an outbound ring, and other threads handle the journal, network and market data.`}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sharding`}),` gives throughput: symbols are partitioned across engines (for example by symbol range or by assignment based on volume), and each engine has its own sequencer stream. An order touches exactly one symbol, so shards never coordinate. Hot symbols get a dedicated engine.`]}),`
`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Inside one shard: rings between pinned threads, no locks on the hot path
flowchart LR
  NET["Gateway links"] --> IN[["Inbound ring"]]
  IN --> SEQ["Sequencer thread · stamps seq"]
  SEQ --> JRN["Journaller thread · disk + replica"]
  SEQ --> REPL["Replicator · to standby"]
  SEQ --> ME["Matching thread · pinned core"]
  ME --> OUT[["Outbound ring"]]
  OUT --> ACK["Ack and exec reports"]
  OUT --> MDP["Market data encoder"]
  OUT --> POST["Post-trade"]
`})}),`
`,t.jsxs(n.p,{children:[`A subtle rule: the engine may process message `,t.jsx(n.code,{children:`n`}),` before it is durable, but `,t.jsx(n.strong,{children:`no output caused by message n is released`}),` until message `,t.jsx(n.code,{children:`n`}),` is persisted and replicated. That keeps latency low (journaling overlaps with matching) while making sure nothing visible to the outside world can be lost.`]}),`
`,t.jsx(n.h2,{id:`step-9-deep-dive-event-sourcing-and-deterministic-replay`,children:`Step 9: Deep dive: event sourcing and deterministic replay`}),`
`,t.jsxs(n.p,{children:[`The exchange is a textbook case for `,t.jsx(n.a,{href:`#/communication/event-sourcing-cqrs`,children:`Event sourcing`}),`: the `,t.jsx(n.strong,{children:`input journal is the source of truth`}),`, and the order books are a projection that can be rebuilt at any time.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Recovery`}),`: load the latest snapshot (books at sequence `,t.jsx(n.code,{children:`s`}),`), then replay journal entries after `,t.jsx(n.code,{children:`s`}),`. Because the engine is deterministic, the rebuilt state is byte-for-byte identical.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Determinism rules`}),`: no wall-clock reads inside the engine (use the timestamp the sequencer wrote into the message), no random numbers without a seeded generator stored in the log, no iteration over unordered hash maps where order affects output, no dependence on thread timing.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Hot standby`}),`: a second engine consumes the same sequenced stream and computes the same state in parallel. It does not publish. Failover is a role switch, not a rebuild.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Audit and testing`}),`: regulators can ask what happened at 10:31:07; you replay the day. New engine versions are tested by replaying production journals and diffing outputs.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Snapshots`}),` are taken by the standby or a dedicated replica, never by pausing the primary.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-10-key-flow-an-order-that-partially-fills`,children:`Step 10: Key flow: an order that partially fills`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Incoming buy limit 500 at 189.25 against a resting sell of 200 at 189.20
sequenceDiagram
  participant BR as Broker
  participant GW as Gateway and risk
  participant SQ as Sequencer
  participant J as Journal and standby
  participant ME as Matching engine
  participant MD as Market data
  BR->>GW: NewOrder BUY 500 AAPL at 189.25
  GW->>GW: validate, price band, credit check
  GW->>SQ: forward with sessionId
  SQ->>J: append seq 55120031 and replicate
  SQ->>ME: deliver seq 55120031
  ME->>ME: match 200 at 189.20, rest 300 at 189.25
  J-->>SQ: durable on primary and standby
  ME-->>GW: Accepted, Executed 200, leaves 300
  GW-->>BR: execution reports
  ME->>MD: OrderExecuted, AddOrder
  MD-->>BR: multicast to all subscribers
`})}),`
`,t.jsx(n.h2,{id:`step-11-walkthrough-a-primary-engine-dies-mid-session`,children:`Step 11: Walkthrough: a primary engine dies mid-session`}),`
`,t.jsx(c,{title:`Hot standby takes over without losing or duplicating a trade`,height:400,nodes:[{id:`gw`,label:`Gateway`,sub:`broker sessions`,x:10,y:50,kind:`lb`},{id:`seq`,label:`Sequencer`,sub:`total order`,x:33,y:50,kind:`service`},{id:`jr`,label:`Journal`,sub:`replicated log`,x:33,y:88,kind:`db`},{id:`p`,label:`Engine primary`,sub:`publishing`,x:62,y:20,kind:`worker`},{id:`s`,label:`Engine standby`,sub:`silent replica`,x:62,y:80,kind:`worker`},{id:`md`,label:`Market data`,sub:`multicast`,x:90,y:50,kind:`queue`}],steps:[{from:`gw`,to:`seq`,label:`orders from many brokers`,detail:`Gateways forward risk-checked orders. The sequencer stamps each one with the next sequence number.`},{from:`seq`,to:`jr`,label:`append seq 1001 to 1005`,detail:`Each message is written to the journal and replicated before any output it causes is released.`},{from:`seq`,to:`p`,label:`deliver seq 1001 to 1005`,detail:`The primary applies messages to the books and publishes acks and market data.`},{from:`seq`,to:`s`,label:`same stream to standby`,detail:`The standby applies the identical stream. Being deterministic, it reaches the identical state, but its outputs are suppressed.`},{from:`p`,to:`p`,label:`primary crashes after 1003`,tone:`bad`,detail:`Hardware failure. Heartbeats stop. Outputs for 1004 and 1005 may or may not have left the box.`},{from:`s`,to:`seq`,label:`promote, last output seq 1003`,tone:`warn`,detail:`A failure detector, or an arbiter that guards against split brain, promotes the standby. It learns the last output sequence that was actually published.`},{from:`s`,to:`md`,label:`resume publishing from 1004`,tone:`ok`,detail:`The new primary already computed 1004 and 1005. It publishes their outputs with the same sequence numbers, so receivers drop any duplicates they already saw.`},{from:`gw`,to:`seq`,label:`traffic continues`,tone:`ok`,detail:`Brokers see a pause of milliseconds. No acknowledged order is lost and no trade is executed twice. A new standby is rebuilt from snapshot and journal.`}]}),`
`,t.jsx(n.h2,{id:`step-12-deep-dive-low-latency-networking`,children:`Step 12: Deep dive: low-latency networking`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Colocation`}),`: brokers rent racks in the exchange data centre. Exchanges equalise cable lengths to every colocated customer so nobody gains from rack position.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Kernel bypass`}),`: user-space network stacks (for example Solarflare/AMD OpenOnload, DPDK, or RDMA style transports) skip the kernel and system calls, cutting microseconds per hop. Some firms and exchanges use `,t.jsx(n.strong,{children:`FPGAs`}),` for parsing, risk checks and market data encoding.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Binary fixed-width protocols`}),` avoid parsing cost; FIX remains supported for compatibility.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CPU discipline`}),`: isolated cores, pinned threads, busy-spin polling, NUMA-local memory, huge pages, no garbage collection pauses (preallocated pools in Java or C++), and turbo or power states fixed so clock speed does not wander.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Clock sync`}),`: PTP (IEEE 1588) gives sub-microsecond timestamps across machines, needed for regulatory reporting and latency measurement.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Measure the tail`}),`: publish p50, p99 and p99.9 for order-to-ack, and alert on jitter, not just the average.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Intentional delay`}),`: some venues deliberately add latency for fairness. IEX is the well-known example, with a 350 microsecond "speed bump" implemented by coiled fibre.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-13-deep-dive-market-data-distribution`,children:`Step 13: Deep dive: market data distribution`}),`
`,t.jsx(n.p,{children:`Thousands of subscribers need the same updates at the same instant. TCP per subscriber would mean thousands of sends, slow readers holding everyone back, and unequal arrival times.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`UDP multicast`}),`: the publisher sends each packet once; switches replicate it to every subscriber port. Arrival is nearly simultaneous and cost does not grow with subscribers.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Sequence numbers`}),` on every packet let receivers detect gaps. UDP can drop packets, so:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Two `,t.jsx(n.strong,{children:`redundant feeds (A and B)`}),` on separate networks carry identical packets; receivers arbitrate, taking whichever copy arrives first.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`retransmission server`}),` (TCP or unicast) replays a small range of missed sequence numbers.`]}),`
`,t.jsxs(n.li,{children:[`A `,t.jsx(n.strong,{children:`snapshot feed`}),` periodically publishes the full book with the sequence it corresponds to, so a late joiner or a badly gapped receiver can rebuild and then apply incremental updates from that point.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Feed levels`}),`: full depth order-by-order (every add, execute, delete, like ITCH), aggregated depth by price level, and top of book. Cheaper, lower-detail feeds serve retail and display.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Conflation`}),` is for slow consumers off the critical feed (web, mobile): send the latest state at a fixed rate rather than every change.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-14-deep-dive-risk-checks-and-market-safeguards`,children:`Step 14: Deep dive: risk checks and market safeguards`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Check`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Example`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Message throttle`}),t.jsx(n.td,{children:`Gateway`}),t.jsx(n.td,{children:`Max N messages per second per session`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fat-finger size`}),t.jsx(n.td,{children:`Gateway or risk`}),t.jsx(n.td,{children:`Reject orders over max quantity or notional`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Price band (collar)`}),t.jsx(n.td,{children:`Risk or engine`}),t.jsx(n.td,{children:`Reject a limit too far from the reference price`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Credit and position limit`}),t.jsx(n.td,{children:`Risk`}),t.jsx(n.td,{children:`Running total of open buy and sell exposure per account`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Kill switch`}),t.jsx(n.td,{children:`Gateway`}),t.jsx(n.td,{children:`Broker or exchange cancels all orders and blocks a session instantly`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Volatility halt`}),t.jsx(n.td,{children:`Engine`}),t.jsx(n.td,{children:`Pause trading when price moves beyond bands (for example US limit up limit down)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Market-wide circuit breaker`}),t.jsx(n.td,{children:`Market operations`}),t.jsx(n.td,{children:`Halt all trading after a large index drop`})]})]})]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Pre-trade risk must be `,t.jsx(n.strong,{children:`in the path but cheap`}),`: in-memory counters per account, updated on ack and fill, and no remote calls. Many designs put risk in the same process as the gateway, or make the risk engine its own sequenced, deterministic component.`]}),`
`,t.jsxs(n.li,{children:[`Halts and band changes are `,t.jsx(n.strong,{children:`messages in the sequenced stream`}),` too, so the standby and replays see them at exactly the same point.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`scaling-sharding-and-caching`,children:`Scaling, sharding and caching`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shard by symbol`}),`: each engine owns a set of symbols. Rebalance between sessions, not during.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Scale gateways horizontally`}),`: they are stateless apart from session sequence numbers, which are themselves recoverable from the journal.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Separate the hot path from everything else`}),`: reporting, surveillance, clearing and web portals read from journal replicas or a Kafka-style downstream bus, never from the engine.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Caching`}),` in the usual web sense hardly applies: the engine's state `,t.jsx(n.em,{children:`is`}),` in memory. The relevant concern is CPU cache friendliness: compact structs, arrays over pointer-heavy trees, and keeping the working set in L1 and L2.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`failure-modes`,children:`Failure modes`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Failure`}),t.jsx(n.th,{children:`Impact`}),t.jsx(n.th,{children:`Mitigation`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Matching engine crash`}),t.jsx(n.td,{children:`Trading stops for its symbols`}),t.jsx(n.td,{children:`Hot standby on the same sequenced stream, fast promotion, output dedupe by sequence`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Both primary and standby think they are primary`}),t.jsx(n.td,{children:`Two sets of trades`}),t.jsx(n.td,{children:`Single arbiter or consensus based leadership with fencing, standby outputs suppressed until promoted`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sequencer failure`}),t.jsx(n.td,{children:`No new messages ordered`}),t.jsxs(n.td,{children:[`Replicated sequencer (for example Raft based clustering as in Aeron Cluster), gateways resend unacked messages by `,t.jsx(n.code,{children:`clOrdId`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Journal disk slow`}),t.jsx(n.td,{children:`Outputs held back, latency spike`}),t.jsx(n.td,{children:`Replicate to memory of multiple nodes, async disk flush, alert on fsync latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Multicast packet loss`}),t.jsx(n.td,{children:`Subscribers have gaps`}),t.jsx(n.td,{children:`A and B feeds, retransmit servers, snapshots`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Gateway crash`}),t.jsx(n.td,{children:`Broker session drops`}),t.jsx(n.td,{children:`Broker reconnects to another gateway, resends using session sequence numbers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Runaway algorithm at a broker`}),t.jsx(n.td,{children:`Flood of bad orders`}),t.jsx(n.td,{children:`Throttles, fat-finger checks, kill switch, cancel-on-disconnect`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Non-determinism bug`}),t.jsx(n.td,{children:`Standby diverges from primary`}),t.jsx(n.td,{children:`Compare output hashes between primary and standby continuously, halt and investigate`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Whole data centre loss`}),t.jsx(n.td,{children:`Venue down`}),t.jsx(n.td,{children:`Disaster recovery site replicated asynchronously, controlled restart after reconciliation`})]})]})]}),`
`,t.jsx(n.h2,{id:`trade-offs-summary`,children:`Trade-offs summary`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Choice`}),t.jsx(n.th,{children:`Alternative and why not`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency`}),t.jsx(n.td,{children:`One thread per shard`}),t.jsx(n.td,{children:`Locking a shared book adds contention and loses determinism`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ordering`}),t.jsx(n.td,{children:`Central sequencer per shard`}),t.jsx(n.td,{children:`Per-gateway timestamps cannot give one fair total order`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Persistence`}),t.jsx(n.td,{children:`Journal of inputs plus snapshots`}),t.jsx(n.td,{children:`Writing book state to a database per message is far too slow`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Replication`}),t.jsx(n.td,{children:`Hot standby replaying the same log`}),t.jsx(n.td,{children:`Cold restart from snapshot takes too long during trading`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Market data`}),t.jsx(n.td,{children:`UDP multicast with sequence numbers`}),t.jsx(n.td,{children:`TCP fan-out is slow, unequal and couples publisher to slow readers`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Price type`}),t.jsx(n.td,{children:`Fixed-point integers`}),t.jsx(n.td,{children:`Floating point rounding breaks matching and money`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Language and memory`}),t.jsx(n.td,{children:`Preallocated pools, no hot-path allocation`}),t.jsx(n.td,{children:`GC pauses ruin tail latency`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Throughput`}),t.jsx(n.td,{children:`Shard by symbol`}),t.jsx(n.td,{children:`A single engine for all symbols cannot keep up at peaks`})]})]})]}),`
`,t.jsx(n.h2,{id:`advantages-and-disadvantages-of-this-design`,children:`Advantages and disadvantages of this design`}),`
`,t.jsx(o,{pros:[`Deterministic: same input log, same books, same trades, every time`,`Recovery and failover are replay, which is simple to reason about and test`,`Microsecond latency from in-memory, single-threaded, lock-free design`,`Fair, simultaneous market data with multicast and equalised colocation`,`Full audit trail for regulators comes for free from the journal`],cons:[`A single hot symbol is capped by one core; cannot be scaled out`,`Determinism discipline is strict and easy to break with an innocent change`,`Specialised hardware, kernel bypass and tuning are expensive to run`,`Multicast needs controlled networks; it does not work over the public internet`,`Cross-symbol features (spread orders, portfolio risk) need extra coordination`]}),`
`,t.jsx(n.h2,{id:`real-world-examples`,children:`Real-world examples`}),`
`,t.jsx(r,{type:`example`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`LMAX Exchange`}),` published the `,t.jsx(n.strong,{children:`Disruptor`}),`, a lock-free ring buffer, and Martin Fowler's article on the LMAX architecture describes a single-threaded business logic processor handling millions of orders per second, with input journaling and replay for recovery.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Nasdaq`}),` documents its `,t.jsx(n.strong,{children:`OUCH`}),` order entry and `,t.jsx(n.strong,{children:`ITCH`}),` market data protocols publicly; ITCH is an order-by-order binary feed with sequence numbers and a separate recovery mechanism.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`IEX`}),` introduced a 350 microsecond speed bump using coiled fibre to reduce certain latency arbitrage strategies.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Aeron`}),` (from Real Logic) is an open-source low-latency messaging library used in trading, and `,t.jsx(n.strong,{children:`Aeron Cluster`}),` adds Raft-based replicated state machines, the same sequenced-log idea used by matching engines.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`CME, Nasdaq and others`}),` publish redundant A and B multicast feeds with retransmission and snapshot channels, the standard pattern for market data.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`whats-new`,children:`What's new`}),`
`,t.jsx(r,{type:`trend`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exchanges in the cloud`}),`: Nasdaq has moved some of its markets onto AWS infrastructure deployed in its own data centres, and other venues are experimenting with cloud-hosted matching. Multicast and latency fairness are the hard parts, so this mostly applies to less latency-sensitive markets so far.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Longer trading hours`}),`: several US venues have announced or launched extended and near-24-hour trading for equities, which shrinks maintenance windows and makes online failover and rolling upgrades more important.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`US T+1 settlement`}),` began in May 2024, shortening the post-trade window and putting pressure on clearing and drop-copy timeliness.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Crypto exchanges`}),` reuse the same matching engine design (in-memory books, sequencer, event log) but expose it over WebSocket and REST APIs to the public internet instead of colocation.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`FPGA and SmartNIC`}),` offload of parsing, risk and feed handling continues to spread on both the exchange and the trading firm side.`]}),`
`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`deli counter with a ticket machine`}),`. Every customer takes a numbered ticket (sequencer), and the one clerk (single-threaded engine) serves strictly in ticket order, best offer first. A second clerk behind the counter watches the same tickets and silently does the same work on a notepad (hot standby), so if the first clerk faints, the second steps forward already knowing exactly where things stand. The ticket roll itself is kept (journal), so anyone can reconstruct the whole day. Announcements are made over a loudspeaker everyone hears at once (multicast), and each announcement is numbered so you know if you missed one.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(s,{q:`Why is the matching engine single-threaded? Does that not limit throughput?`,children:t.jsxs(n.p,{children:[`Matching is short, CPU-bound work on data already in cache. With multiple threads on one book, you need locks or atomics on every price level, which add contention, cache-line bouncing and unpredictable tail latency, and the result depends on thread timing, which breaks determinism. A single pinned thread processes a message in well under a microsecond, so millions per second per core is achievable. Throughput beyond that comes from `,t.jsx(n.strong,{children:`sharding symbols`}),` across engines; orders for different symbols never interact, so shards need no coordination. The real limit is a single extremely hot symbol, which gets its own engine and core.`]})}),`
`,t.jsx(s,{q:`Which data structures would you use for the order book?`,children:t.jsxs(n.p,{children:[`Per symbol, two sides: bids sorted descending, asks ascending. Each `,t.jsx(n.strong,{children:`price level`}),` is a FIFO doubly linked list of orders with a running total. A `,t.jsx(n.strong,{children:`hash map from order ID to node`}),` gives O(1) cancel and modify. In an interview a TreeMap or balanced tree for levels is fine, giving O(log P) insert of a new level and O(1) best price with a cached pointer. In production, because prices lie on a tick grid within a daily band, levels are stored in an `,t.jsx(n.strong,{children:`array indexed by price tick`}),`, with a pointer to the best level, and orders come from preallocated pools so there is no allocation or GC on the hot path.`]})}),`
`,t.jsx(s,{q:`What is price-time priority, and what changes an order's priority?`,children:t.jsx(n.p,{children:`An incoming order matches first with the best opposite price; among orders at that price, the one that arrived earliest (lowest sequence number) fills first. Trades execute at the resting order's price. An order keeps its place if its quantity is reduced; it loses priority (goes to the back of the queue at its price) if the price changes or the quantity increases, because otherwise a trader could reserve a queue position cheaply and enlarge it later. Iceberg refills also go to the back. Some markets use pro-rata allocation instead, common in certain futures contracts.`})}),`
`,t.jsx(s,{q:`How do you make the system recover without losing orders?`,children:t.jsxs(n.p,{children:[`Persist the `,t.jsx(n.strong,{children:`input`}),`, not the state. The sequencer writes every message with its sequence number to a journal, replicated to at least one other machine, and no acknowledgement or market data caused by a message is released until that message is durable. State is rebuilt by loading a snapshot and replaying the journal after it, which yields identical state because the engine is deterministic. To keep this true, the engine never reads the wall clock, never uses unseeded randomness and never depends on unordered iteration or thread timing.`]})}),`
`,t.jsx(s,{q:`How does hot standby failover work, and how do you avoid duplicate trades?`,children:t.jsxs(n.p,{children:[`The standby consumes the same sequenced stream and computes the same books and outputs, but suppresses them. On primary failure, a single arbiter or a consensus-based leader election promotes it and fences the old primary so it cannot publish again. Outputs carry the sequence number of the input that caused them, so the new primary resumes publishing from the last sequence the outside world saw, and receivers drop anything with a sequence they already processed. Gateways resend unacknowledged orders, which the engine dedupes by session and `,t.jsx(n.code,{children:`clOrdId`}),`.`]})}),`
`,t.jsx(s,{q:`Why use UDP multicast for market data, and how do you handle packet loss?`,children:t.jsx(n.p,{children:`Multicast sends each packet once and lets the network replicate it, so every subscriber receives updates at nearly the same moment and the publisher's cost does not grow with subscribers or slow readers. Loss is handled with layers: every packet has a sequence number to detect gaps, two identical feeds on separate networks (A and B) let receivers take whichever copy arrives first, a retransmission service replays small gaps, and a snapshot channel publishes full books tagged with a sequence number for late joiners and large gaps.`})}),`
`,t.jsx(s,{q:`Where do pre-trade risk checks go without hurting latency?`,children:t.jsx(n.p,{children:`In the order path before the sequencer, but implemented as in-memory checks with no remote calls: message throttles, max order size and notional, price collars against a reference price, and running credit or exposure counters per account updated on acks and fills. Often they run inside the gateway process or on FPGAs. Limits are loaded at start of day and changed through sequenced control messages. A kill switch per broker and cancel-on-disconnect are mandatory safety valves.`})}),`
`,t.jsx(s,{q:`How would you implement the opening auction?`,children:t.jsxs(n.p,{children:[`During the pre-open phase, orders are accepted and shown as indicative interest but not matched. At the open, the engine computes the single `,t.jsx(n.strong,{children:`uncross price`}),` that maximises executable volume, with tie-breakers such as minimum imbalance and closeness to a reference price. All orders that cross at that price trade at it, with priority by price then time, and the remainder becomes the continuous book. The phase transition itself is a sequenced message so replays and the standby switch phase at exactly the same point. Indicative price and imbalance are often published during the pre-open.`]})}),`
`,t.jsx(s,{q:`How do you guarantee fairness between participants?`,children:t.jsxs(n.p,{children:[`Fairness has several parts: a single `,t.jsx(n.strong,{children:`sequencer`}),` defines arrival order so priority is objective; colocation offers `,t.jsx(n.strong,{children:`equal cable lengths`}),` and standard connection options; market data goes by `,t.jsx(n.strong,{children:`multicast`}),` to everyone at once and private execution reports are not allowed to race ahead of public data in ways that leak information; gateways and network paths are kept symmetric; and everything is timestamped with PTP-synced clocks and journaled so complaints can be audited by replay. Some venues add deliberate delays to blunt pure speed advantages.`]})}),`
`,t.jsx(s,{q:`How would you scale to 10x more symbols and messages?`,children:t.jsx(n.p,{children:`Add matching engine shards and rebalance symbol assignment between sessions, keeping the busiest symbols on dedicated engines. Add gateways horizontally and use a routing table so each gateway forwards a symbol's orders to the right shard's sequencer. Scale market data by splitting feeds into multicast channels by symbol range so subscribers join only what they need. Keep downstream consumers (clearing, surveillance, analytics) off the hot path by streaming the journal to a separate bus. Measure per-shard headroom at peak, typically the open, the close and macro news.`})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`A stock exchange = `,t.jsx(n.strong,{children:`sequencer + single-threaded deterministic matching engine + replicated input journal`}),`. In interviews: describe the order book (sorted price levels of FIFO queues plus an order-ID map), price-time priority with partial fills and trades at the resting price, the sequencer as the source of fairness and total order, event sourcing with snapshots and deterministic replay, a hot standby replaying the same log with output dedupe by sequence, symbol sharding for throughput, in-gateway risk checks and kill switches, and UDP multicast market data with sequence numbers, A and B feeds, retransmission and snapshots.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};