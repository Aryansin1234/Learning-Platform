import{n as e}from"./index-CGVixp35.js";var t=e(),n={title:`LLD: Snake & Ladder`,summary:`Board, snakes and ladders as jumps, a pluggable dice strategy, players and a turn loop, extensible rules such as six-gives-another-turn, and deterministic tests with seeded dice.`,level:`Core`,tags:[`LLD`,`snake and ladder`,`game design`,`Strategy`,`turn loop`,`testability`,`machine coding`],order:11};function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,ProsCons:i,QA:o,Walkthrough:s}=n;return r||a(`Callout`,!0),i||a(`ProsCons`,!0),o||a(`QA`,!0),s||a(`Walkthrough`,!0),t.jsxs(t.Fragment,{children:[t.jsx(r,{type:`tldr`,children:t.jsxs(n.p,{children:[`Keep it small and clean. A `,t.jsx(n.strong,{children:`Board`}),` has a size and a map of `,t.jsx(n.strong,{children:`jumps`}),` (a snake is a jump down, a ladder is a jump up, both are the same class). A `,t.jsx(n.strong,{children:`Dice`}),` is a strategy interface so tests can inject fixed or seeded rolls. A `,t.jsx(n.strong,{children:`Game`}),` owns a queue of `,t.jsx(n.strong,{children:`Players`}),` and runs the turn loop: roll, compute the target, apply the `,t.jsx(n.strong,{children:`rules`}),` (exact finish, bounce back, extra turn on six, three sixes forfeit), resolve jumps, check for a winner. Validate the board when it is built, not during play, and inject `,t.jsx(n.code,{children:`Random`}),` so every game can be replayed.`]})}),`
`,t.jsx(n.h2,{id:`definition`,children:`Definition`}),`
`,t.jsxs(n.p,{children:[`Design the classic board game: N players take turns rolling a die and moving tokens along cells 1 to 100. Landing at the bottom of a ladder moves you up to its top; landing on a snake's head moves you down to its tail. The first player to reach the last cell wins. It is a common `,t.jsx(n.strong,{children:`machine coding`}),` round because it is small enough to finish in 45 minutes, so the interviewer looks at `,t.jsx(n.strong,{children:`clean modelling, separation of rules from the loop, extensibility and testability`}),` rather than clever algorithms.`]}),`
`,t.jsx(n.h2,{id:`step-1-requirements`,children:`Step 1: Requirements`}),`
`,t.jsx(n.h3,{id:`functional`,children:`Functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`A board of `,t.jsx(n.strong,{children:`N cells`}),` (default 100), numbered 1 to N.`]}),`
`,t.jsxs(n.li,{children:[`Any number of `,t.jsx(n.strong,{children:`snakes`}),` (head higher than tail) and `,t.jsx(n.strong,{children:`ladders`}),` (bottom lower than top).`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`2 or more players`}),`, each starting off the board at position 0.`]}),`
`,t.jsxs(n.li,{children:[`Players take `,t.jsx(n.strong,{children:`turns`}),` in a fixed order. Each turn: roll the die, move forward by the roll.`]}),`
`,t.jsx(n.li,{children:`If the move lands on a snake head or a ladder bottom, the player moves to the other end. Chains are possible (a ladder top that is a snake head) only if the rules allow it; usually the board forbids it.`}),`
`,t.jsxs(n.li,{children:[`A move that would pass the last cell is `,t.jsx(n.strong,{children:`not taken`}),` (exact finish), the player stays where they are.`]}),`
`,t.jsxs(n.li,{children:[`The first player to land exactly on N `,t.jsx(n.strong,{children:`wins`}),`. Optionally continue to rank the remaining players.`]}),`
`,t.jsx(n.li,{children:`Print or emit each move so the game can be followed.`}),`
`]}),`
`,t.jsx(n.h3,{id:`non-functional`,children:`Non-functional`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Deterministic tests`}),`: the dice must be injectable.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Extensible rules`}),`: extra turn on a six, three sixes in a row forfeits the turn, bounce back from the end, two dice, special cells.`]}),`
`,t.jsx(n.li,{children:`Board validation at construction: no jump starts on cell 1 or N, no two jumps share a start, no snake and ladder chain loops.`}),`
`]}),`
`,t.jsx(n.h3,{id:`out-of-scope-say-so`,children:`Out of scope (say so)`}),`
`,t.jsx(n.p,{children:`UI, networking and multiplayer over the internet, persistence of game state and AI players. These are extensions.`}),`
`,t.jsx(n.h2,{id:`step-2-entities`,children:`Step 2: Entities`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Entity`}),t.jsx(n.th,{children:`Responsibility`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Board`})}),t.jsxs(n.td,{children:[`Size and the map from start cell to `,t.jsx(n.code,{children:`Jump`}),`; answers "where do I end up if I land here"`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Jump`})}),t.jsx(n.td,{children:`Record: start and end. A snake has end less than start, a ladder has end greater than start`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`BoardBuilder`})}),t.jsx(n.td,{children:`Fluent construction plus validation`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Dice`})}),t.jsxs(n.td,{children:[`Strategy interface: `,t.jsx(n.code,{children:`roll()`}),` returns an int`]})]}),t.jsxs(n.tr,{children:[t.jsxs(n.td,{children:[t.jsx(n.code,{children:`RandomDice`}),`, `,t.jsx(n.code,{children:`FixedDice`}),`, `,t.jsx(n.code,{children:`MultiDice`})]}),t.jsx(n.td,{children:`Seeded random, scripted rolls for tests, sum of several dice`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Player`})}),t.jsx(n.td,{children:`Id and name. Position lives in the game, not the player`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Game`})}),t.jsx(n.td,{children:`Turn loop, player order, positions, winners, status`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`MoveRule`})}),t.jsx(n.td,{children:`Strategy for what happens when the target passes the end: stay, bounce back`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`TurnRule`})}),t.jsx(n.td,{children:`Decides whether the player rolls again, and whether a turn is forfeited`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`GameListener`})}),t.jsx(n.td,{children:`Observer for move, jump and win events (console printer, UI, replay log)`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`Move`})}),t.jsx(n.td,{children:`Record of one move for history and replay`})]})]})]}),`
`,t.jsxs(n.p,{children:[`A frequent question: why does `,t.jsx(n.code,{children:`Player`}),` not hold its position? Because position is game state. The same person can play two games at once, and keeping positions in `,t.jsx(n.code,{children:`Game`}),` makes save, reset and replay trivial.`]}),`
`,t.jsx(n.h2,{id:`step-3-class-diagram`,children:`Step 3: Class diagram`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Game owns state and the loop, board is immutable, dice and rules are strategies
classDiagram
  direction TB
  class Game {
    -Board board
    -Dice dice
    -Deque~Player~ turnOrder
    -Map positions
    -List~Player~ winners
    -MoveRule moveRule
    -TurnRule turnRule
    -GameStatus status
    +playTurn() Move
    +playToEnd() List~Player~
    +positionOf(Player) int
  }
  class Board {
    -int size
    -Map jumps
    +size() int
    +resolve(int cell) int
    +jumpAt(int cell) Optional~Jump~
  }
  class Jump {
    <<record>>
    int start
    int end
    +isSnake() boolean
  }
  class BoardBuilder {
    +size(int) BoardBuilder
    +snake(int head, int tail) BoardBuilder
    +ladder(int bottom, int top) BoardBuilder
    +build() Board
  }
  class Dice {
    <<interface>>
    +roll() int
  }
  class RandomDice
  class FixedDice
  class MultiDice
  class Player {
    <<record>>
    String id
    String name
  }
  class MoveRule {
    <<interface>>
    +target(int pos, int roll, int size) int
  }
  class ExactFinishRule
  class BounceBackRule
  class TurnRule {
    <<interface>>
    +rollAgain(int roll, int streak) boolean
    +forfeit(int roll, int streak) boolean
  }
  class GameListener {
    <<interface>>
    +onMove(Move)
    +onWin(Player, int rank)
  }
  class Move {
    <<record>>
    Player player
    int roll
    int from
    int to
    Jump jump
  }
  class GameStatus {
    <<enumeration>>
    NOT_STARTED
    IN_PROGRESS
    FINISHED
  }
  Game --> Board
  Game o-- Dice
  Game o-- MoveRule
  Game o-- TurnRule
  Game "1" o-- "many" Player
  Game --> GameListener : notifies
  Game ..> Move : creates
  Game --> GameStatus
  Board "1" *-- "many" Jump
  BoardBuilder ..> Board : builds
  Dice <|.. RandomDice
  Dice <|.. FixedDice
  Dice <|.. MultiDice
  MultiDice o-- Dice
  MoveRule <|.. ExactFinishRule
  MoveRule <|.. BounceBackRule
`})}),`
`,t.jsx(n.h2,{id:`step-4-game-lifecycle`,children:`Step 4: Game lifecycle`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% Game status and the inner turn loop
stateDiagram-v2
  [*] --> NotStarted
  NotStarted --> InProgress: start with 2 or more players
  state InProgress {
    [*] --> Rolling
    Rolling --> Moving: roll accepted
    Rolling --> NextPlayer: forfeit, three sixes
    Moving --> Jumping: landed on snake or ladder
    Moving --> CheckWin: plain cell
    Jumping --> CheckWin
    CheckWin --> Rolling: rolled a six, extra turn
    CheckWin --> NextPlayer: no extra turn
    NextPlayer --> Rolling
  }
  InProgress --> Finished: winner found or one player left
  Finished --> [*]
`})}),`
`,t.jsxs(n.p,{children:[`Each box in the inner loop is one small method in `,t.jsx(n.code,{children:`Game`}),`. The rule decisions (forfeit, extra turn, overshoot) are delegated to strategy objects, so the loop itself never changes when the house rules do.`]}),`
`,t.jsx(n.h2,{id:`step-5-key-flows`,children:`Step 5: Key flows`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-mermaid`,children:`%% One turn: Asha at 34 rolls a 6, climbs a ladder, gets another roll
sequenceDiagram
  autonumber
  participant G as Game
  participant D as Dice
  participant MR as MoveRule
  participant B as Board
  participant TR as TurnRule
  participant L as GameListener
  G->>G: current = turnOrder.peekFirst()
  G->>D: roll()
  D-->>G: 6
  G->>TR: forfeit(6, streak 1)?
  TR-->>G: no
  G->>MR: target(34, 6, 100)
  MR-->>G: 40
  G->>B: resolve(40)
  B-->>G: 59, ladder 40 to 59
  G->>G: positions[Asha] = 59
  G->>L: onMove(Asha, 6, 34, 59, ladder)
  G->>TR: rollAgain(6, streak 1)?
  TR-->>G: yes, Asha stays at the front
`})}),`
`,t.jsx(s,{title:`One turn: roll, rules, ladder, extra turn, then the next player`,height:340,nodes:[{id:`game`,label:`Game`,sub:`turn loop`,x:40,y:50,kind:`service`},{id:`dice`,label:`RandomDice`,sub:`seed 42`,x:12,y:20,kind:`worker`},{id:`turn`,label:`SixRules`,sub:`TurnRule`,x:12,y:80,kind:`worker`},{id:`move`,label:`ExactFinishRule`,sub:`MoveRule`,x:70,y:16,kind:`worker`},{id:`board`,label:`Board 100`,sub:`jumps map`,x:88,y:50,kind:`db`},{id:`ui`,label:`ConsolePrinter`,sub:`GameListener`,x:70,y:84,kind:`client`}],steps:[{from:`game`,to:`dice`,label:`roll() for Asha at 34`,detail:`The game peeks at the front of the turn queue: Asha, at cell 34. It asks the injected dice for a roll.`},{from:`dice`,to:`game`,label:`6`,detail:`With a seeded Random the sequence is fixed, so this exact game can be replayed in a test.`},{from:`game`,to:`turn`,label:`forfeit(6, streak=1)?`,detail:`Three sixes in a row forfeits the turn. This is only the first six, so the move goes ahead.`},{from:`game`,to:`move`,label:`target(34, 6, 100) = 40`,detail:`The move rule handles overshoot. 40 is within the board, so the target is simply position plus roll.`},{from:`game`,to:`board`,label:`resolve(40)`,detail:`Cell 40 is the bottom of a ladder to 59. Board validation guaranteed there is no chain, so one lookup is enough.`},{from:`board`,to:`game`,label:`59 via ladder`,tone:`ok`,detail:`The game updates its positions map. The Player object is not mutated.`},{from:`game`,to:`ui`,label:`onMove(Asha 6: 34 to 40, ladder to 59)`,detail:`Listeners print the move or record it for replay. The game does not know how output is shown.`},{from:`game`,to:`turn`,label:`rollAgain(6, streak=1) = true`,tone:`ok`,detail:`A six earns another roll, so Asha stays at the front of the queue and the streak becomes 2. On a non-six she would move to the back and the streak would reset.`}]}),`
`,t.jsx(n.h2,{id:`step-6-patterns-used`,children:`Step 6: Patterns used`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Pattern`}),t.jsx(n.th,{children:`Where`}),t.jsx(n.th,{children:`Why`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Strategy`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Dice`}),`, `,t.jsx(n.code,{children:`MoveRule`}),`, `,t.jsx(n.code,{children:`TurnRule`})]}),t.jsx(n.td,{children:`House rules and randomness vary; tests need control`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Builder`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`BoardBuilder`})}),t.jsxs(n.td,{children:[`Many snakes and ladders, validated once at `,t.jsx(n.code,{children:`build()`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Observer`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`GameListener`})}),t.jsx(n.td,{children:`Console, UI, replay log and statistics without touching the loop`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Composite (light)`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`MultiDice`}),` sums other `,t.jsx(n.code,{children:`Dice`})]}),t.jsx(n.td,{children:`Two dice is a new combination, not new game code`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Value objects`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`Jump`}),`, `,t.jsx(n.code,{children:`Move`}),`, `,t.jsx(n.code,{children:`Player`}),` records`]}),t.jsx(n.td,{children:`Immutable, safe to share and log`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Factory`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`BoardFactory.classic()`}),`, `,t.jsx(n.code,{children:`random(seed)`})]}),t.jsx(n.td,{children:`Ready-made or generated boards for play and tests`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Overusing patterns is a real risk on such a small problem. A Singleton `,t.jsx(n.code,{children:`Game`}),` or a State class per turn phase adds nothing here; a few strategies and a builder are enough. See `,t.jsx(n.a,{href:`#/low-level-design/design-patterns`,children:`Design patterns`}),` and `,t.jsx(n.a,{href:`#/low-level-design/solid-principles`,children:`SOLID principles`}),`.`]}),`
`,t.jsx(n.h2,{id:`step-7-core-code`,children:`Step 7: Core code`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public record Jump(int start, int end) {
    public Jump {
        if (start == end) throw new IllegalArgumentException("jump must move");
    }
    public boolean isSnake()  { return end < start; }
    public boolean isLadder() { return end > start; }
}

public record Player(String id, String name) { }

public record Move(Player player, int roll, int from, int to, Jump jump, boolean forfeited) { }

public enum GameStatus { NOT_STARTED, IN_PROGRESS, FINISHED }
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Board {
    private final int size;
    private final Map<Integer, Jump> jumps;

    Board(int size, Map<Integer, Jump> jumps) {
        this.size = size;
        this.jumps = Map.copyOf(jumps);
    }

    public int size() { return size; }

    public Optional<Jump> jumpAt(int cell) { return Optional.ofNullable(jumps.get(cell)); }

    /** Where a token that lands on this cell ends up. One hop, because the builder forbids chains. */
    public int resolve(int cell) {
        Jump j = jumps.get(cell);
        return j == null ? cell : j.end();
    }
}

public final class BoardBuilder {
    private int size = 100;
    private final Map<Integer, Jump> jumps = new HashMap<>();

    public BoardBuilder size(int n) { this.size = n; return this; }

    public BoardBuilder snake(int head, int tail) {
        if (head <= tail) throw new IllegalArgumentException("snake head must be above tail");
        return add(new Jump(head, tail));
    }

    public BoardBuilder ladder(int bottom, int top) {
        if (top <= bottom) throw new IllegalArgumentException("ladder top must be above bottom");
        return add(new Jump(bottom, top));
    }

    private BoardBuilder add(Jump j) {
        if (jumps.putIfAbsent(j.start(), j) != null) {
            throw new IllegalArgumentException("two jumps start at " + j.start());
        }
        return this;
    }

    public Board build() {
        if (size < 10) throw new IllegalArgumentException("board too small");
        for (Jump j : jumps.values()) {
            if (j.start() <= 1 || j.start() >= size) throw new IllegalArgumentException("bad start " + j);
            if (j.end() < 1 || j.end() > size)       throw new IllegalArgumentException("bad end " + j);
            if (jumps.containsKey(j.end()))          throw new IllegalArgumentException("chained jump at " + j.end());
        }
        return new Board(size, jumps);
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Forbidding a jump that ends on another jump's start does two jobs: it keeps `,t.jsx(n.code,{children:`resolve`}),` to a single lookup, and it makes infinite loops (a ladder from 20 to 50 and a snake from 50 to 20) impossible by construction.`]}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface Dice { int roll(); }

public final class RandomDice implements Dice {
    private final Random random;
    private final int faces;
    public RandomDice(int faces, Random random) { this.faces = faces; this.random = random; }
    public RandomDice(int faces, long seed)     { this(faces, new Random(seed)); }
    public int roll() { return random.nextInt(faces) + 1; }
}

/** Scripted rolls for tests. Fails loudly if the test did not supply enough rolls. */
public final class FixedDice implements Dice {
    private final Iterator<Integer> rolls;
    public FixedDice(Integer... rolls) { this.rolls = List.of(rolls).iterator(); }
    public int roll() {
        if (!rolls.hasNext()) throw new IllegalStateException("no more scripted rolls");
        return rolls.next();
    }
}

/** Sum of several dice, for example two six-sided dice. */
public final class MultiDice implements Dice {
    private final List<Dice> dice;
    public MultiDice(List<Dice> dice) { this.dice = List.copyOf(dice); }
    public int roll() { return dice.stream().mapToInt(Dice::roll).sum(); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public interface MoveRule {
    /** Returns the cell to move to before jumps, or the current position if the move is not allowed. */
    int target(int position, int roll, int size);
}

public final class ExactFinishRule implements MoveRule {
    public int target(int pos, int roll, int size) {
        int t = pos + roll;
        return t > size ? pos : t;
    }
}

public final class BounceBackRule implements MoveRule {
    public int target(int pos, int roll, int size) {
        int t = pos + roll;
        return t > size ? size - (t - size) : t;
    }
}

public interface TurnRule {
    boolean forfeit(int roll, int streak);     // streak = consecutive rolls by this player this turn
    boolean rollAgain(int roll, int streak);
}

public final class SixRules implements TurnRule {
    public boolean forfeit(int roll, int streak)   { return roll == 6 && streak >= 3; }
    public boolean rollAgain(int roll, int streak) { return roll == 6 && streak < 3; }
}

public final class SingleRollRule implements TurnRule {
    public boolean forfeit(int roll, int streak)   { return false; }
    public boolean rollAgain(int roll, int streak) { return false; }
}

public interface GameListener {
    default void onMove(Move m) { }
    default void onWin(Player p, int rank) { }
    default void onGameOver(List<Player> ranking) { }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class Game {
    private final Board board;
    private final Dice dice;
    private final MoveRule moveRule;
    private final TurnRule turnRule;
    private final boolean playUntilLast;
    private final Deque<Player> turnOrder;
    private final Map<Player, Integer> positions = new HashMap<>();
    private final List<Player> winners = new ArrayList<>();
    private final List<Move> history = new ArrayList<>();
    private final List<GameListener> listeners = new ArrayList<>();
    private GameStatus status = GameStatus.NOT_STARTED;
    private int streak = 0;                          // consecutive rolls by the current player

    public Game(Board board, List<Player> players, Dice dice,
                MoveRule moveRule, TurnRule turnRule, boolean playUntilLast) {
        if (players.size() < 2) throw new IllegalArgumentException("need at least 2 players");
        if (new HashSet<>(players).size() != players.size()) throw new IllegalArgumentException("duplicate player");
        this.board = board; this.dice = dice;
        this.moveRule = moveRule; this.turnRule = turnRule;
        this.playUntilLast = playUntilLast;
        this.turnOrder = new ArrayDeque<>(players);
        players.forEach(p -> positions.put(p, 0));
    }

    public void addListener(GameListener l) { listeners.add(l); }

    /** Plays one roll for the current player and returns what happened. */
    public Move playTurn() {
        if (status == GameStatus.FINISHED) throw new IllegalStateException("game over");
        status = GameStatus.IN_PROGRESS;

        Player p = turnOrder.peekFirst();
        int from = positions.get(p);
        int roll = dice.roll();
        streak++;

        if (turnRule.forfeit(roll, streak)) {
            Move m = new Move(p, roll, from, from, null, true);
            record(m);
            endTurn(p);
            return m;
        }

        int landed = moveRule.target(from, roll, board.size());
        Jump jump = board.jumpAt(landed).orElse(null);
        int to = board.resolve(landed);
        positions.put(p, to);

        Move m = new Move(p, roll, from, to, jump, false);
        record(m);

        if (to == board.size()) {
            handleWin(p);
        } else if (!turnRule.rollAgain(roll, streak)) {
            endTurn(p);
        }
        return m;
    }

    public List<Player> playToEnd() {
        int guard = 100_000;                         // protects against a broken rule set
        while (status != GameStatus.FINISHED) {
            if (--guard == 0) throw new IllegalStateException("game did not finish");
            playTurn();
        }
        return List.copyOf(winners);
    }

    private void handleWin(Player p) {
        turnOrder.pollFirst();
        streak = 0;
        winners.add(p);
        listeners.forEach(l -> l.onWin(p, winners.size()));
        boolean done = !playUntilLast || turnOrder.size() == 1;
        if (done) {
            if (playUntilLast) winners.add(turnOrder.pollFirst());
            status = GameStatus.FINISHED;
            listeners.forEach(l -> l.onGameOver(List.copyOf(winners)));
        }
    }

    private void endTurn(Player p) {
        turnOrder.addLast(turnOrder.pollFirst());     // rotate: current player to the back
        streak = 0;
    }

    private void record(Move m) {
        history.add(m);
        listeners.forEach(l -> l.onMove(m));
    }

    public int positionOf(Player p)  { return positions.get(p); }
    public GameStatus status()       { return status; }
    public List<Move> history()      { return List.copyOf(history); }
    public Player currentPlayer()    { return turnOrder.peekFirst(); }
}
`})}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`public final class ConsolePrinter implements GameListener {
    public void onMove(Move m) {
        if (m.forfeited()) { System.out.printf("%s rolled %d: third six, turn lost%n", m.player().name(), m.roll()); return; }
        String extra = m.jump() == null ? "" : (m.jump().isSnake() ? " bitten by snake" : " climbed ladder");
        System.out.printf("%s rolled %d: %d to %d%s%n", m.player().name(), m.roll(), m.from(), m.to(), extra);
    }
    public void onWin(Player p, int rank) { System.out.printf("%s finished in place %d%n", p.name(), rank); }
}

public final class Main {
    public static void main(String[] args) {
        Board board = new BoardBuilder().size(100)
            .ladder(4, 14).ladder(9, 31).ladder(21, 42).ladder(40, 59).ladder(51, 67).ladder(71, 91)
            .snake(17, 7).snake(54, 34).snake(62, 19).snake(87, 24).snake(93, 73).snake(99, 78)
            .build();
        List<Player> players = List.of(new Player("p1", "Asha"), new Player("p2", "Ben"));
        Game game = new Game(board, players, new RandomDice(6, 42L),
                             new ExactFinishRule(), new SixRules(), false);
        game.addListener(new ConsolePrinter());
        System.out.println("Winner: " + game.playToEnd().get(0).name());
    }
}
`})}),`
`,t.jsx(n.h2,{id:`step-8-rules-extensibility`,children:`Step 8: Rules extensibility`}),`
`,t.jsx(n.p,{children:`Common variations, and where each one lives:`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Variation`}),t.jsx(n.th,{children:`Change`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Bounce back from the end`}),t.jsxs(n.td,{children:[`Inject `,t.jsx(n.code,{children:`BounceBackRule`}),` instead of `,t.jsx(n.code,{children:`ExactFinishRule`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Extra roll on six, three sixes forfeit`}),t.jsxs(n.td,{children:[t.jsx(n.code,{children:`SixRules`}),`; a no-extra-roll game uses `,t.jsx(n.code,{children:`SingleRollRule`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Two dice`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`new MultiDice(List.of(d6, d6))`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Need a six to start`}),t.jsxs(n.td,{children:[`A `,t.jsx(n.code,{children:`MoveRule`}),` decorator: if position is 0 and roll is not 6, stay`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Rank all players, not just the first`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`playUntilLast = true`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Special cells (lose a turn, swap with leader)`}),t.jsxs(n.td,{children:[`A `,t.jsx(n.code,{children:`CellEffect`}),` map on the board, applied after jumps; a skip-turn set in `,t.jsx(n.code,{children:`Game`})]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Snakes that only bite once`}),t.jsx(n.td,{children:`Board becomes mutable per game: copy jumps into the game and remove used ones`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Crooked dice for a kids' mode`}),t.jsxs(n.td,{children:[`A `,t.jsx(n.code,{children:`Dice`}),` that never rolls a value that lands on a snake (uses the board)`]})]})]})]}),`
`,t.jsxs(n.p,{children:[`Each row is a new class or configuration, not an edit to `,t.jsx(n.code,{children:`playTurn`}),`. That is the Open/Closed Principle the interviewer is hoping to hear.`]}),`
`,t.jsx(n.h2,{id:`step-9-concurrency`,children:`Step 9: Concurrency`}),`
`,t.jsxs(n.p,{children:[`A local game is single threaded: one turn at a time, so `,t.jsx(n.code,{children:`Game`}),` needs no locks and should not pretend to be thread safe. Say so explicitly. Concurrency appears only when the game is served to remote players:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`One game, one owner`}),`: process all commands for a game on one thread or actor (a per-game queue). That removes data races without locks, and keeps turn order exact.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Validate the turn`}),`: a roll request from a player who is not `,t.jsx(n.code,{children:`currentPlayer()`}),` is rejected; clients cannot move out of turn.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Server-side dice`}),`: the server rolls, never the client, otherwise players can cheat.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Idempotency`}),`: each roll request carries a turn number so a retried request does not roll twice. See `,t.jsx(n.a,{href:`#/communication/idempotency`,children:`Idempotency`}),`.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`Many games`}),`: games are independent, so a thread pool or virtual threads can run thousands of them in parallel with no shared state.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`See `,t.jsx(n.a,{href:`#/low-level-design/concurrency-basics`,children:`Concurrency basics`}),` for the actor-style approach.`]}),`
`,t.jsx(n.h2,{id:`testing-approach`,children:`Testing approach`}),`
`,t.jsx(n.p,{children:`Seeded and scripted dice make the game fully deterministic.`}),`
`,t.jsx(n.pre,{children:t.jsx(n.code,{className:`language-java`,children:`class GameTest {
    private final Player asha = new Player("p1", "Asha");
    private final Player ben  = new Player("p2", "Ben");

    private Board board() {
        return new BoardBuilder().size(20).ladder(3, 11).snake(18, 5).build();
    }

    @Test
    void ladderMovesPlayerUp() {
        Game g = new Game(board(), List.of(asha, ben), new FixedDice(3),
                          new ExactFinishRule(), new SingleRollRule(), false);
        Move m = g.playTurn();
        assertEquals(11, m.to());
        assertTrue(m.jump().isLadder());
        assertEquals(ben, g.currentPlayer());
    }

    @Test
    void overshootStaysWithExactFinish() {
        Game g = new Game(board(), List.of(asha, ben), new FixedDice(3, 1, 6, 1, 6, 1),
                          new ExactFinishRule(), new SingleRollRule(), false);
        g.playTurn(); g.playTurn();                  // Asha 0 to 11, Ben 0 to 1
        g.playTurn(); g.playTurn();                  // Asha 11 to 17, Ben 1 to 2
        Move m = g.playTurn();                       // Asha needs 3, rolls 6: 23 is past 20
        assertEquals(17, m.to());
    }

    @Test
    void threeSixesForfeit() {
        Game g = new Game(board(), List.of(asha, ben), new FixedDice(6, 6, 6),
                          new ExactFinishRule(), new SixRules(), false);
        g.playTurn(); g.playTurn();
        Move third = g.playTurn();
        assertTrue(third.forfeited());
        assertEquals(ben, g.currentPlayer());
    }

    @Test
    void seededGameIsReproducible() {
        List<Move> a = newSeededGame(7L).history();
        List<Move> b = newSeededGame(7L).history();
        assertEquals(a, b);
    }

    @Test
    void builderRejectsChains() {
        assertThrows(IllegalArgumentException.class,
            () -> new BoardBuilder().size(30).ladder(5, 15).snake(15, 2).build());
    }
}
`})}),`
`,t.jsxs(n.p,{children:[`Also worth mentioning: a `,t.jsx(n.strong,{children:`property test`}),` that runs 10,000 random seeded games and asserts every game finishes, positions stay within 0 to N, and exactly one winner exists when `,t.jsx(n.code,{children:`playUntilLast`}),` is false. A `,t.jsx(n.strong,{children:`Monte Carlo`}),` run with the same harness answers "how many turns does an average game take" for game designers.`]}),`
`,t.jsx(n.h2,{id:`trade-offs`,children:`Trade-offs`}),`
`,t.jsx(i,{pros:[`Snakes and ladders are one Jump type, so the board logic is a single map lookup`,`Dice and rules as strategies make every variant a new class, not an edit to the loop`,`Positions in Game, not Player, make reset, save and replay simple`,`Validation at build time removes loops and chains before the first roll`,`Seeded or scripted dice make every test deterministic`],cons:[`Several small interfaces for a children game can look like over-engineering if overdone`,`Forbidding chained jumps rules out some unusual boards`,`A boolean flag such as playUntilLast grows into a config object as variants pile up`,`Single-threaded Game must be wrapped by an actor or queue for online play`]}),`
`,t.jsx(r,{type:`tip`,title:`How to pace this in an interview`,children:t.jsxs(n.p,{children:[`This is a machine-coding problem, so working code matters more than diagrams. Spend 3 to 5 minutes on rules (exact finish or bounce, extra turn on six, how many winners), sketch 5 classes, then write `,t.jsx(n.code,{children:`Board`}),`, `,t.jsx(n.code,{children:`Dice`}),` and `,t.jsx(n.code,{children:`Game.playTurn`}),` first and get a game running end to end. Add the rule strategies and tests with `,t.jsx(n.code,{children:`FixedDice`}),` once the happy path works. Mention validation and replay with seeds before time runs out.`]})}),`
`,t.jsx(n.h2,{id:`analogy`,children:`Analogy`}),`
`,t.jsx(r,{type:`analogy`,children:t.jsxs(n.p,{children:[`A `,t.jsx(n.strong,{children:`board game night with a strict referee`}),`. The board printed on cardboard never changes (immutable `,t.jsx(n.code,{children:`Board`}),`). The referee (`,t.jsx(n.code,{children:`Game`}),`) holds the scoresheet with everyone's position, calls out whose turn it is, and reads the house rules card (`,t.jsx(n.code,{children:`MoveRule`}),`, `,t.jsx(n.code,{children:`TurnRule`}),`) when something unusual happens. The die can be swapped for a loaded practice die when teaching kids (`,t.jsx(n.code,{children:`FixedDice`}),` in tests). Players only roll; they never move their own tokens.`]})}),`
`,t.jsx(n.h2,{id:`interview-questions`,children:`Interview questions`}),`
`,t.jsx(o,{q:`Why model snakes and ladders as one Jump class?`,children:t.jsxs(n.p,{children:[`Both do the same thing: when a token lands on cell A it moves to cell B. The only difference is the direction, which `,t.jsx(n.code,{children:`isSnake`}),` derives from the two numbers. One class means one map from start cell to jump, one lookup in `,t.jsx(n.code,{children:`resolve`}),`, and no `,t.jsx(n.code,{children:`instanceof`}),` checks in the game. If snakes ever need different behaviour (a snake that only bites once), it can become a subtype or a flag then, but not before it is needed.`]})}),`
`,t.jsx(o,{q:`Why should the Dice be an interface?`,children:t.jsxs(n.p,{children:[`Randomness is the one thing that makes a game impossible to test. With `,t.jsx(n.code,{children:`Dice`}),` as a strategy, production uses `,t.jsx(n.code,{children:`RandomDice`}),` with an injected `,t.jsx(n.code,{children:`Random`}),`, tests use `,t.jsx(n.code,{children:`FixedDice`}),` with scripted rolls, and a replay uses `,t.jsx(n.code,{children:`RandomDice`}),` with the recorded seed. It also opens up variants (two dice, an eight-sided die, a crooked die for kids) without touching the game loop. This is Dependency Inversion: the game depends on an abstraction, not on `,t.jsx(n.code,{children:`java.util.Random`}),`.`]})}),`
`,t.jsx(o,{q:`Where should a player's position live, and why?`,children:t.jsxs(n.p,{children:[`In the `,t.jsx(n.code,{children:`Game`}),`, as a map from player to cell. Position is a fact about this game, not about the person. Keeping it out of `,t.jsx(n.code,{children:`Player`}),` lets the same player be in two games, makes `,t.jsx(n.code,{children:`Player`}),` an immutable record that is safe as a map key, and keeps all mutable state in one class, which simplifies save, reset, undo and replay.`]})}),`
`,t.jsx(o,{q:`How do you prevent infinite loops on the board?`,children:t.jsxs(n.p,{children:[`Validate at build time. The builder rejects any jump whose end is the start of another jump, so landing always resolves in one hop and a cycle such as ladder 20 to 50 plus snake 50 to 20 cannot exist. It also rejects jumps starting on cell 1 or the last cell, two jumps with the same start, and jumps outside the board. If the rules must allow chains, `,t.jsx(n.code,{children:`resolve`}),` loops with a visited set and the builder runs cycle detection on the jump graph.`]})}),`
`,t.jsx(o,{q:`How would you implement the rule that a six gives another turn, but three sixes in a row lose the turn?`,children:t.jsxs(n.p,{children:[`Track a `,t.jsx(n.code,{children:`streak`}),` counter in the game for the current player. A `,t.jsx(n.code,{children:`TurnRule`}),` strategy answers two questions after each roll: `,t.jsx(n.code,{children:`forfeit(roll, streak)`}),` (true on the third six) and `,t.jsx(n.code,{children:`rollAgain(roll, streak)`}),` (true on a six before the third). The game loop calls them and either keeps the player at the front of the turn queue or rotates them to the back and resets the streak. Swapping in `,t.jsx(n.code,{children:`SingleRollRule`}),` gives the simple version. The loop itself never mentions the number six.`]})}),`
`,t.jsx(o,{q:`How do you test a game that depends on random dice?`,children:t.jsxs(n.p,{children:[`Inject the dice. Unit tests use `,t.jsx(n.code,{children:`FixedDice`}),` with an exact roll script to hit specific cases: climbing a ladder, being bitten, overshooting the end, three sixes. Integration tests use `,t.jsx(n.code,{children:`RandomDice`}),` with a fixed seed and assert the game is reproducible (same history for the same seed). Property tests run thousands of seeded games and assert invariants: every game finishes, positions stay on the board, the winner is on the last cell. `,t.jsx(n.code,{children:`FixedDice`}),` should throw when it runs out of rolls, so a test cannot silently pass on wrong assumptions.`]})}),`
`,t.jsx(o,{q:`What changes if players play online against each other?`,children:t.jsxs(n.p,{children:[`The `,t.jsx(n.code,{children:`Game`}),` stays the same; a service wraps it. Each game runs on a single owner thread or actor fed by a command queue, so no locks are needed and turn order is exact. The server validates that the request comes from the current player, rolls the dice on the server, and uses a turn number for idempotency so retries do not roll twice. Moves are published to clients over WebSockets through a `,t.jsx(n.code,{children:`GameListener`}),`. Game state can be persisted after each move as the move history plus the seed, which is enough to rebuild the game after a crash.`]})}),`
`,t.jsx(o,{q:`How would you add special cells such as lose a turn or swap places with the leader?`,children:t.jsxs(n.p,{children:[`Add a `,t.jsx(n.code,{children:`CellEffect`}),` interface with an `,t.jsx(n.code,{children:`apply(game, player)`}),` method and a map from cell to effect on the board, validated by the builder like jumps. After resolving jumps, the game applies the effect for the final cell. A lose-a-turn effect adds the player to a skip set that `,t.jsx(n.code,{children:`endTurn`}),` consults; a swap effect exchanges two entries in the positions map. Jumps could even become one kind of cell effect, but keeping them separate keeps the common case simple.`]})}),`
`,t.jsx(r,{type:`key`,children:t.jsxs(n.p,{children:[`Snake and ladder LLD = `,t.jsx(n.strong,{children:`immutable board of jumps + game that owns all state + strategies for dice and rules`}),`. Treat snakes and ladders as one `,t.jsx(n.code,{children:`Jump`}),`, validate the board at build time so moves resolve in one hop, keep positions in `,t.jsx(n.code,{children:`Game`}),`, rotate a `,t.jsx(n.code,{children:`Deque`}),` of players for turns, delegate overshoot and extra-turn decisions to rule objects, and inject the dice so every game is testable and replayable from a seed.`]})})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as meta};