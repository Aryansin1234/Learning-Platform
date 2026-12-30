import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Design Splitwise`,summary:`Users, groups and shared expenses split equally, by exact amounts or by percentage, with a balance sheet and a greedy algorithm to simplify debts.`,level:`Intermediate`,tags:[`LLD`,`Splitwise`,`expense sharing`,`Strategy`,`Factory`,`balance sheet`,`debt simplification`,`machine coding`],order:8};function r(e){let n={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,QA:i,Walkthrough:o}=n;return r||a(`Callout`,!0),i||a(`QA`,!0),o||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Model `,t.jsx(n.strong,{children:`User`}),`, `,t.jsx(n.strong,{children:`Group`}),`, `,t.jsx(n.strong,{children:`Expense`}),` and `,t.jsx(n.strong,{children:`Share`}),`, and put the split rule behind a `,t.jsx(n.strong,{children:`SplitStrategy`}),` (equal, exact, percentage) chosen by a factory from the split type. Every expense turns into "participant owes payer" entries in a `,t.jsx(n.strong,{children:`BalanceSheet`}),`. Keep money in `,t.jsx(n.strong,{children:`integer cents`}),`, hand out rounding leftovers deterministically, validate that shares add up to the total, and simplify debts with a `,t.jsx(n.strong,{children:`greedy min cash flow`}),` over net balances.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Splitwise lets a group of people record shared expenses ("Asha paid ₹900 for dinner for three") and keeps track of who owes whom, so that at the end everyone settles with as few payments as possible. The LLD question tests `,t.jsx(n.strong,{children:`domain modelling, Strategy, money handling, validation and a small graph algorithm`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Create `,t.jsx(n.strong,{children:`users`}),` and `,t.jsx(n.strong,{children:`groups`}),`; a group has members.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Add an expense`}),`: who paid, amount, description, participants and a `,t.jsx(n.strong,{children:`split type`}),`:`,`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Equal`}),`: total divided equally.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Exact`}),`: each participant's amount is given; they must add up to the total.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Percentage`}),`: each participant's percent is given; they must add up to 100.`]}),`
`]}),`
`]}),`
`,t.jsxs(n.li,{children:[`Show `,t.jsx(n.strong,{children:`balances`}),`: for a user, who they owe and who owes them, per group and overall.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Settle up`}),`: record a payment from one user to another.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Simplify debts`}),` in a group: suggest the smallest practical set of payments.`]}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Money is exact: no floating-point errors, every cent accounted for.`}),`
`,t.jsx(n.li,{children:`Adding a new split type (by shares, by adjustment) does not change existing code.`}),`
`,t.jsx(n.li,{children:`Concurrent expense additions in the same group must not lose updates.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsx(n.p,{children:`Multiple currencies, receipts and images, recurring expenses and real payment integration. Mention them as extensions.`}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`User`})}),t.jsx(n.td,{children:`Id, name, contact`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Group`})}),t.jsxs(n.td,{children:[`Id, members, expenses, its own `,t.jsx(n.code,{children:`BalanceSheet`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Expense`})}),t.jsx(n.td,{children:`Immutable record: id, payer, amount, split type, computed shares, time`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Participant`})}),t.jsx(n.td,{children:`Input per person: user id plus a value (ignored for equal, cents for exact, basis points for percent)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Share`})}),t.jsx(n.td,{children:`Output per person: user id and cents owed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SplitType`})}),t.jsx(n.td,{children:`Enum: EQUAL, EXACT, PERCENT`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SplitStrategy`})}),t.jsx(n.td,{children:`Validates input and computes shares`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`SplitStrategyFactory`})}),t.jsxs(n.td,{children:[`Maps a `,t.jsx(n.code,{children:`SplitType`}),` to its strategy`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`BalanceSheet`})}),t.jsx(n.td,{children:`Pairwise ledger: how much A owes B; net balance per user`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`DebtSimplifier`})}),t.jsxs(n.td,{children:[`Turns net balances into a short list of `,t.jsx(n.code,{children:`Transfer`}),`s`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`ExpenseService`})}),t.jsx(n.td,{children:`Facade: add expense, settle up, query balances`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Expense split via Strategy, balances kept per group
classDiagram
  direction TB
  class ExpenseService {
    -SplitStrategyFactory factory
    -GroupRepository groups
    +addExpense(AddExpenseRequest) Expense
    +settleUp(groupId, from, to, cents)
    +balancesOf(userId) Map
    +simplify(groupId) List~Transfer~
  }
  class Group {
    -String id
    -Set members
    -List~Expense~ expenses
    -BalanceSheet balances
  }
  class User {
    <<record>>
    String id
    String name
  }
  class Expense {
    <<record>>
    String id
    String paidBy
    long amountCents
    SplitType type
    List~Share~ shares
  }
  class Share {
    <<record>>
    String userId
    long cents
  }
  class SplitStrategy {
    <<interface>>
    +split(long total, List~Participant~) List~Share~
  }
  class EqualSplit
  class ExactSplit
  class PercentSplit
  class SplitStrategyFactory {
    +of(SplitType) SplitStrategy
  }
  class BalanceSheet {
    -Map ledger
    +record(debtor, creditor, cents)
    +between(a, b) long
    +netBalances() Map
  }
  class DebtSimplifier {
    +simplify(Map net) List~Transfer~
  }
  ExpenseService --> SplitStrategyFactory
  ExpenseService --> DebtSimplifier
  ExpenseService --> Group
  SplitStrategyFactory ..> SplitStrategy
  SplitStrategy <|.. EqualSplit
  SplitStrategy <|.. ExactSplit
  SplitStrategy <|.. PercentSplit
  Group "1" o-- "many" User : members
  Group "1" *-- "many" Expense
  Group "1" *-- "1" BalanceSheet
  Expense "1" *-- "many" Share
`})}),`
`,t.jsx(n.h2,{id:`step-4-key-flows`,children:`Step 4: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Add an expense and update balances
sequenceDiagram
  autonumber
  actor U as Asha
  participant S as ExpenseService
  participant F as SplitStrategyFactory
  participant E as EqualSplit
  participant B as BalanceSheet
  U->>S: addExpense(goa, paidBy Asha, 9000, EQUAL, Asha Ben Chen)
  S->>S: validate members and amount
  S->>F: of(EQUAL)
  F-->>S: EqualSplit
  S->>E: split(9000, participants)
  E-->>S: Asha 3000, Ben 3000, Chen 3000
  S->>B: record(Ben, Asha, 3000)
  S->>B: record(Chen, Asha, 3000)
  Note over S,B: payer's own share is skipped
  S-->>U: Expense e1
`})}),`
`,t.jsx(n.p,{children:`Follow a weekend trip with two expenses (amounts in paise, so 9000 means ₹90.00), then a debt simplification.`}),`
`,t.jsx(o,{title:`Two expenses, balances, then simplify debts`,height:360,nodes:[{id:`app`,label:`Mobile app`,sub:`group Goa trip`,x:10,y:50,kind:`client`},{id:`svc`,label:`ExpenseService`,sub:`facade`,x:36,y:50,kind:`service`},{id:`split`,label:`SplitStrategy`,sub:`Equal / Exact`,x:68,y:15,kind:`worker`},{id:`sheet`,label:`BalanceSheet`,sub:`pairwise ledger`,x:68,y:50,kind:`db`},{id:`simp`,label:`DebtSimplifier`,sub:`greedy`,x:68,y:85,kind:`worker`}],steps:[{from:`app`,to:`svc`,label:`addExpense(Asha, 9000, EQUAL)`,detail:`Asha paid ₹90 for dinner for Asha, Ben and Chen. The service checks all three are group members and the amount is positive.`},{from:`svc`,to:`split`,label:`EqualSplit.split(9000, 3 users)`,detail:`The factory picked the strategy from the split type. 9000 divides evenly; any leftover paise would go to the first participants, one each.`},{from:`split`,to:`svc`,label:`[3000, 3000, 3000]`,tone:`ok`,detail:`Shares always add up exactly to the total.`},{from:`svc`,to:`sheet`,label:`Ben→Asha 3000, Chen→Asha 3000`,detail:`Each participant owes the payer their share. Asha owing herself is skipped.`},{from:`app`,to:`svc`,label:`addExpense(Ben, 6000, EXACT)`,detail:`Ben paid ₹60 for a taxi that only Chen used: exact split, Chen 6000.`},{from:`svc`,to:`split`,label:`ExactSplit.split: sum 6000 = 6000`,tone:`ok`,detail:`Exact amounts must sum to the total, otherwise the request is rejected before anything is written.`},{from:`svc`,to:`sheet`,label:`Chen→Ben 6000`,detail:`The ledger now holds three debts: Ben owes Asha ₹30, Chen owes Asha ₹30, Chen owes Ben ₹60.`},{from:`svc`,to:`simp`,label:`simplify(A +6000, B +3000, C -9000)`,detail:`Net balances: positive means owed money. Net values always add up to zero.`},{from:`simp`,to:`simp`,label:`largest debtor pays largest creditor`,detail:`Chen (owes 9000) pays Asha (owed 6000) 6000, then pays Ben the remaining 3000.`},{from:`simp`,to:`app`,label:`[Chen→Asha 6000, Chen→Ben 3000]`,tone:`ok`,detail:`Two payments instead of three. Ben no longer pays Asha at all.`}]}),`
`,t.jsx(n.h2,{id:`step-5-patterns-used`,children:`Step 5: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SplitStrategy`}),` with `,t.jsx(n.code,{children:`EqualSplit`}),`, `,t.jsx(n.code,{children:`ExactSplit`}),`, `,t.jsx(n.code,{children:`PercentSplit`})]}),t.jsx(n.td,{children:`Each rule validates and computes differently; new rules are new classes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`SplitStrategyFactory.of(type)`})}),t.jsx(n.td,{children:`The service does not know concrete split classes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Facade`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`ExpenseService`})}),t.jsx(n.td,{children:`One API for the app: add, settle, balances, simplify`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:`Expense-added listeners`}),t.jsx(n.td,{children:`Notifications and activity feed without coupling`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Immutable value objects`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Expense`}),`, `,t.jsx(n.code,{children:`Share`}),`, `,t.jsx(n.code,{children:`Transfer`}),` records`]}),t.jsx(n.td,{children:`Safe to share across threads; an edit is a new version, history stays intact`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Repository`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`GroupRepository`})}),t.jsx(n.td,{children:`Swap in-memory storage for a database later`})]})]})]}),`
`,t.jsx(n.h2,{id:`step-6-core-code`,children:`Step 6: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public enum SplitType { EQUAL, EXACT, PERCENT }

public record Participant(String userId, long value) { }   // EXACT: cents, PERCENT: basis points (1% = 100)
public record Share(String userId, long cents) { }
public record Transfer(String from, String to, long cents) { }

public record Expense(String id, String groupId, String paidBy, long amountCents,
                      String description, SplitType type, List<Share> shares, Instant createdAt) { }

public interface SplitStrategy {
    List<Share> split(long totalCents, List<Participant> participants);
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class EqualSplit implements SplitStrategy {
    public List<Share> split(long total, List<Participant> ps) {
        int n = ps.size();
        long base = total / n, leftover = total % n;          // e.g. 1000 / 3 = 333, leftover 1
        List<Share> out = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            out.add(new Share(ps.get(i).userId(), base + (i < leftover ? 1 : 0)));
        }
        return out;
    }
}

public final class ExactSplit implements SplitStrategy {
    public List<Share> split(long total, List<Participant> ps) {
        long sum = ps.stream().mapToLong(Participant::value).sum();
        if (sum != total) throw new InvalidSplitException("exact amounts add up to " + sum + ", not " + total);
        return ps.stream().map(p -> new Share(p.userId(), p.value())).toList();
    }
}

public final class PercentSplit implements SplitStrategy {
    public List<Share> split(long total, List<Participant> ps) {
        long bp = ps.stream().mapToLong(Participant::value).sum();
        if (bp != 10_000) throw new InvalidSplitException("percentages must add up to 100");
        List<Share> out = new ArrayList<>();
        long assigned = 0;
        for (Participant p : ps) {
            long cents = total * p.value() / 10_000;           // round down
            out.add(new Share(p.userId(), cents));
            assigned += cents;
        }
        for (int i = 0; assigned < total; i++, assigned++) {    // hand out rounding leftovers
            Share s = out.get(i);
            out.set(i, new Share(s.userId(), s.cents() + 1));
        }
        return out;
    }
}

public final class SplitStrategyFactory {
    private final Map<SplitType, SplitStrategy> byType = new EnumMap<>(Map.of(
        SplitType.EQUAL, new EqualSplit(),
        SplitType.EXACT, new ExactSplit(),
        SplitType.PERCENT, new PercentSplit()));

    public SplitStrategy of(SplitType type) { return byType.get(type); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`/** ledger.get(a).get(b) > 0 means a owes b. Kept antisymmetric: ledger[a][b] == -ledger[b][a]. */
public final class BalanceSheet {
    private final Map<String, Map<String, Long>> ledger = new HashMap<>();

    public void record(String debtor, String creditor, long cents) {
        if (debtor.equals(creditor) || cents == 0) return;
        add(debtor, creditor, cents);
        add(creditor, debtor, -cents);
    }

    public long between(String a, String b) {
        return ledger.getOrDefault(a, Map.of()).getOrDefault(b, 0L);
    }

    /** Positive = others owe this user; negative = this user owes. Sums to zero. */
    public Map<String, Long> netBalances() {
        Map<String, Long> net = new HashMap<>();
        ledger.forEach((user, row) ->
            net.put(user, -row.values().stream().mapToLong(Long::longValue).sum()));
        return net;
    }

    private void add(String a, String b, long cents) {
        ledger.computeIfAbsent(a, k -> new HashMap<>()).merge(b, cents, Long::sum);
    }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class ExpenseService {
    private final SplitStrategyFactory factory;
    private final GroupRepository groups;

    public ExpenseService(SplitStrategyFactory factory, GroupRepository groups) {
        this.factory = factory; this.groups = groups;
    }

    public Expense addExpense(String groupId, String paidBy, long amountCents, String description,
                              SplitType type, List<Participant> participants) {
        Group g = groups.get(groupId);
        if (amountCents <= 0) throw new IllegalArgumentException("amount must be positive");
        if (participants.isEmpty()) throw new IllegalArgumentException("no participants");
        if (!g.isMember(paidBy) || !participants.stream().allMatch(p -> g.isMember(p.userId())))
            throw new IllegalArgumentException("everyone must be a group member");

        List<Share> shares = factory.of(type).split(amountCents, participants);   // validates too
        Expense e = new Expense(UUID.randomUUID().toString(), groupId, paidBy, amountCents,
                                description, type, List.copyOf(shares), Instant.now());
        synchronized (g) {                                     // one group at a time
            g.addExpense(e);
            for (Share s : shares) g.balances().record(s.userId(), paidBy, s.cents());
        }
        return e;
    }

    public void settleUp(String groupId, String from, String to, long cents) {
        Group g = groups.get(groupId);
        synchronized (g) { g.balances().record(to, from, cents); }   // payment reverses the debt
    }
}
`})}),`
`,t.jsx(n.h3,{id:`debt-simplification-min-cash-flow-greedy`,children:`Debt simplification (min cash flow, greedy)`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class DebtSimplifier {
    private record Bal(String user, long cents) { }

    public List<Transfer> simplify(Map<String, Long> net) {
        Comparator<Bal> biggestFirst = Comparator.comparingLong(Bal::cents).reversed();
        PriorityQueue<Bal> creditors = new PriorityQueue<>(biggestFirst);
        PriorityQueue<Bal> debtors = new PriorityQueue<>(biggestFirst);   // debt stored as positive
        net.forEach((user, c) -> {
            if (c > 0) creditors.add(new Bal(user, c));
            else if (c < 0) debtors.add(new Bal(user, -c));
        });

        List<Transfer> result = new ArrayList<>();
        while (!creditors.isEmpty() && !debtors.isEmpty()) {
            Bal cr = creditors.poll(), db = debtors.poll();
            long x = Math.min(cr.cents(), db.cents());
            result.add(new Transfer(db.user(), cr.user(), x));
            if (cr.cents() > x) creditors.add(new Bal(cr.user(), cr.cents() - x));
            if (db.cents() > x) debtors.add(new Bal(db.user(), db.cents() - x));
        }
        return result;
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Each round settles at least one person completely, so the result has `,t.jsx(n.strong,{children:`at most n - 1 transfers`}),` for n people with non-zero balances, in O(n log n). It is not always the true minimum: finding that is NP-hard (it means splitting people into as many zero-sum subgroups as possible), but greedy is what interviewers expect and is close in practice.`]}),`
`,t.jsx(n.h2,{id:`step-7-concurrency`,children:`Step 7: Concurrency`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Shared state`}),`: a group's expense list and balance sheet. Two members adding expenses at the same moment would race on the `,t.jsx(n.code,{children:`HashMap`}),` merges.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`In memory`}),`: lock `,t.jsx(n.strong,{children:`per group`}),` (`,t.jsx(n.code,{children:`synchronized (group)`}),`). Groups are independent, so contention stays local. Split computation happens before the lock, keeping the critical section short.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`With a database`}),`: write the expense and its shares in `,t.jsx(n.strong,{children:`one transaction`}),`. Either store only expenses and shares and compute balances with a query (no balance row to race on), or keep a balance table updated with `,t.jsx(n.code,{children:`UPDATE ... SET amount = amount + ?`}),` (atomic increment) or optimistic versioning on the group.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),`: the app sends a client-generated expense id; a retry after a timeout must not add the expense twice. A unique key on that id enforces it.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Reads`}),`: balance screens can read from a cache or replica; a slightly stale balance is acceptable, a lost expense is not.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`step-8-extensions`,children:`Step 8: Extensions`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`More split types`}),`: by shares (2 : 1 : 1), by adjustment (equal plus or minus a fixed amount), by item. Each is one new `,t.jsx(n.code,{children:`SplitStrategy`}),` plus one factory entry.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Edit and delete`}),`: never mutate; append a reversing entry and a new version of the expense, so history and audit stay correct.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multiple payers`}),`: an expense has a list of payments as well as shares; each person's net for the expense is paid minus owed.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Multi-currency`}),`: store the original currency and amount plus the exchange rate used; keep balances per currency, or convert at settle time.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Notifications and activity feed`}),`: an `,t.jsx(n.code,{children:`ExpenseAdded`}),` event consumed by listeners or a message queue.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Settle with a payment app`}),`: generate a UPI or PayPal payment link for each simplified transfer and mark it settled on callback.`]}),`
`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Decision`}),t.jsx(n.th,{children:`Option A`}),t.jsx(n.th,{children:`Option B`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Balance storage`}),t.jsx(n.td,{children:`Materialised ledger, updated on each expense: fast reads`}),t.jsx(n.td,{children:`Derive from expenses on read: no drift, slower for big groups`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ledger shape`}),t.jsx(n.td,{children:`Pairwise (who owes whom): matches the UI`}),t.jsx(n.td,{children:`Net per user only: simpler, but loses who owes whom`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Simplification`}),t.jsx(n.td,{children:`Greedy min cash flow: O(n log n), at most n - 1 payments`}),t.jsx(n.td,{children:`Exact minimum: exponential, rarely worth it`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Money type`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`long`}),` cents: fast, exact`]}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`BigDecimal`}),`: exact, needed for multi-currency rates`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Concurrency`}),t.jsx(n.td,{children:`Per-group lock: simple in one JVM`}),t.jsx(n.td,{children:`DB transaction plus idempotency key: works across servers`})]})]})]}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`shared notebook on the flat's fridge`}),`. Each time someone pays for groceries they write who paid and who ate. At the end of the month, instead of everyone paying everyone back line by line, one flatmate adds up each person's total in or out and says: you two pay me, and that settles it. The rule for splitting each line (equally, exact amounts, by percent) is the split strategy.`]})}),`
`,t.jsx(n.h2,{id:`best-practices`,children:`Best practices`}),`
`,t.jsx(r,{type:`tip`,children:t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Use `,t.jsx(n.strong,{children:`integer minor units`}),` (cents, paise) and decide where rounding leftovers go, then test it (1000 split three ways must give 334, 333, 333).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate before writing`}),`: membership, positive amount, exact sums, percentages adding to 100.`]}),`
`,t.jsxs(n.li,{children:[`Keep `,t.jsx(n.code,{children:`Expense`}),` `,t.jsx(n.strong,{children:`immutable`}),`; edits are new versions.`]}),`
`,t.jsxs(n.li,{children:[`Assert the invariant in tests: `,t.jsx(n.strong,{children:`net balances in a group always sum to zero`}),`.`]}),`
`,t.jsx(n.li,{children:`Ask whether simplification may create payments between people who never shared an expense; some groups prefer it off.`}),`
`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(i,{q:`How do you split 100.00 equally among three people without losing a cent?`,children:t.jsxs(n.p,{children:[`Work in integer cents: 10000 / 3 = 3333 with a remainder of 1. Give everyone 3333 and hand the leftover cent to the first participant in a deterministic order (or to the payer), giving 3334, 3333, 3333. Never use `,t.jsx(n.code,{children:`double`}),`: 0.1 + 0.2 is not 0.3 in binary floating point, and balances would drift. The same leftover rule applies to percentage splits after rounding each share down.`]})}),`
`,t.jsx(i,{q:`Why use the Strategy pattern for split types?`,children:t.jsxs(n.p,{children:[`Each split type has its own `,t.jsx(n.strong,{children:`validation`}),` (exact amounts must sum to the total, percentages to 100) and its own `,t.jsx(n.strong,{children:`computation`}),`, but the rest of the flow is identical: compute shares, record debts. A `,t.jsx(n.code,{children:`SplitStrategy`}),` interface with one class per type keeps `,t.jsx(n.code,{children:`ExpenseService`}),` free of `,t.jsx(n.code,{children:`switch`}),` statements, and a factory maps the request's split type to the right class. Adding split-by-shares is one new class and one map entry (Open/Closed), and each strategy is unit tested in isolation.`]})}),`
`,t.jsx(i,{q:`How does the balance sheet work?`,children:t.jsxs(n.p,{children:[`For each share in an expense, record that the participant owes the payer that amount, skipping the payer's own share. The sheet is a pairwise map where `,t.jsx(n.code,{children:`ledger[a][b]`}),` is how much a owes b, kept antisymmetric (`,t.jsx(n.code,{children:`ledger[b][a]`}),` is its negative) so opposite debts cancel automatically. A user's `,t.jsx(n.strong,{children:`net`}),` balance is the negative sum of their row: positive means others owe them. A settle-up payment is recorded as a debt in the reverse direction. Invariant to test: all net balances in a group sum to zero.`]})}),`
`,t.jsxs(i,{q:`Explain the debt simplification algorithm. Is it optimal?`,children:[t.jsx(n.p,{children:`Compute each person's net balance. Put creditors and debtors into two max-heaps. Repeatedly take the largest debtor and the largest creditor, transfer the smaller of the two amounts, and push back whoever still has a balance. Every step zeroes at least one person, so there are at most n - 1 transfers, in O(n log n).`}),t.jsx(n.p,{children:`It is not always optimal. The true minimum equals n minus the maximum number of disjoint zero-sum subgroups, which is NP-hard to find. Greedy is the standard answer and works well in practice.`})]}),`
`,t.jsx(i,{q:`Two members add expenses to the same group at the same time. What can go wrong?`,children:t.jsxs(n.p,{children:[`Both update the same balance entries. With unsynchronised maps, one `,t.jsx(n.code,{children:`merge`}),` can overwrite the other and an expense's effect is lost, so balances no longer sum to zero. Fixes: in memory, a lock per group around adding the expense and updating the sheet (compute shares outside the lock). With a database, insert the expense and shares in one transaction and update balances with atomic increments or optimistic locking, or derive balances from expenses on read. Add an idempotency key so a retried request does not create a duplicate expense.`]})}),`
`,t.jsx(i,{q:`How would you support editing or deleting an expense?`,children:t.jsx(n.p,{children:`Treat expenses as an append-only log. Deleting writes a reversing entry (every share recorded in the opposite direction); editing writes the reversal plus the new version, linked to the original id. Balances stay correct because they are always the sum of entries, and the history shows who changed what. Mutating the original record in place would require recomputing balances and loses the audit trail.`})}),`
`,t.jsx(i,{q:`How would you add a split by shares, for example 2 : 1 : 1?`,children:t.jsxs(n.p,{children:[`Add `,t.jsx(n.code,{children:`ShareRatioSplit implements SplitStrategy`}),`. Participant values become weights. Validate that all weights are positive, compute `,t.jsx(n.code,{children:`total * weight / sumOfWeights`}),` rounded down for each person, then distribute leftover cents one by one as in the other strategies. Register it in the factory under a new `,t.jsx(n.code,{children:`SplitType.SHARES`}),`. Nothing else changes: the service, balance sheet and simplifier only see shares in cents.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Splitwise LLD = `,t.jsx(n.strong,{children:`Strategy for split types, a pairwise balance sheet and greedy debt simplification`}),`. Keep money in integer cents with a deterministic leftover rule, validate before writing, record each share as "participant owes payer", lock per group (or use a transaction plus idempotency key), and remember that greedy simplification gives at most n - 1 payments but is not guaranteed minimal.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};