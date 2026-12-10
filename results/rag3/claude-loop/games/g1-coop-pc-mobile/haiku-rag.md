## Options

**1. Chess Thief Heist (tactics, PC and mobile)**
Genre: tactics, ordered captures on a 6 x 8 board.
Pitch: Two friends each run their own copy of a palace heist. You are the thief who becomes whatever the job needs, taking numbered stones in order without ever ending on a square the night watch can strike.
Core loop: read the green move rings and orange targets, plan a line, watch the red and light orange danger squares shift on each guard beat, capture, then push the clock toward the best board count.
Why it fits: the engine already gives same boards for every player, a clock for comparison and hearts. It answers challenge and fantasy, and the shared leaderboard gives fellowship.

**2. Ghost Road Runner (race, PC and mobile)**
Genre: endless-style runner along a story route.
Pitch: Two friends walk the ghost road together, each on their own copy, racing to reach the far lantern first while dodging spirits.
Core loop: move, dodge, collect, and watch the live leaderboard.
Why it fits: race mode with a shared floor gives visible fellowship, but challenge is thinner and story comes mainly from labels.

**3. Castle Saga Battle (battle, PC and mobile)**
Genre: short fantasy battle chapters ending in a boss.
Pitch: Three chapters of ordinary foes lead to an original boss fight, played alongside your friend in shared floor.
Core loop: clear enemies, then pick a route to collect, then fight the boss.
Why it fits: strong fantasy and story, but a timed end and boss fairness need more design work.

## Pick

Option 1, Chess Thief Heist. It matches the brief's challenge and fantasy best, it lets each player test their own line on the same boards, and the leaderboard gives fellowship through comparing and cheering. Option 2 is kept as a fallback if the friends want more action.

## Prototype decisions

1. Look: a dark palace seen from above in PC view and a touch-friendly board on mobile; gold stones, green move rings, orange targets, red danger squares. Decided by the creator's brief and [gn-tactics-colour-language].
2. Story beats: a thief's heist in four boards. Board 1 knight: "Leap the garden hedges and take 2 stones." Board 2 rook: "Charge down the long hall before the watch turns." Board 3 bishop: "Slip along the chapel diagonals." Board 4 queen: "Take the last stones under the duke's nose." Guards are called the night watch, never by piece type. Decided by [gn-build-tactics-around-ordered-captures-and] and [gn-tactics-guard-kinds-auto].
3. Flow with times: 0:00 rules card (about 20 s). Boards 1 to 2 with 2 then 3 targets and 0 to 1 guards, about 2:00. Boards 3 to 4 with tables and cracked squares appear, about 5:00. Final time and leaderboard at 12:00. Decided by [pt-flow-tactics-8min] and [pt-grade-challenge-axes-apart].
4. Rules the player reads: green rings mean you can move, orange numbers mean capture in order, red squares are attacked now, light orange squares will be attacked after the next guard move. Decided by [gn-tactics-colour-language].
5. Scoring: the clock counts every board, each hit adds 5 s, and the leaderboard ranks by boards cleared, then by time. Decided by the engine limits.
6. What happens at the end: after the last board the run shows total time, hits and a shared leaderboard. Friends can cheer or call the next target while the other plays. Decided by [th-mda-fellowship] and [st-feel-fellowship-words].
7. Playtest questions: Can a new player read the colours without a chess lesson? Does the 3.5 s guard beat feel gentle enough on board 1? Do friends want to cheer or call hints during play?

## Build plan

1. Engine: tactics, 4 boards of 6 x 8 squares.
2. Pieces: board 1 knight, board 2 rook, board 3 bishop, board 4 queen.
3. Targets per board: 2, 3, 3, 4 in order.
4. Guards per board: 0, 1, 2, 3.
5. Tables per board: 0, 1, 2, 2.
6. Cracked squares per board: 0, 0, 2, 3.
7. Guard beat: 3.5 s on board 1, 3.0 s on board 2, 2.5 s on board 3, 2.0 s on board 4.
8. Hearts: 3. Clock: counts up with no time limit; each hit adds 5 s.
9. Leaderboard: ranks by boards cleared, then by time.
10. Multiplayer: two players online, same boards, separate runs, live comparison.
11. Story text: one line per board, guards described only as the night watch.
12. Rules card: colour key only, shown at the start, about 20 s.

## Notes (not part of the design)

- Decision 1 (look): [cs-key-art-ui-text] not used here; the look follows the brief and [gn-tactics-colour-language].
- Decision 2 (story beats): [gn-build-tactics-around-ordered-captures-and], [gn-tactics-guard-kinds-auto].
- Decision 3 (flow): [pt-flow-tactics-8min], [pt-grade-challenge-axes-apart].
- Decision 4 (rules): [gn-tactics-colour-language].
- Decision 5 (scoring): engine limits (clock and leaderboard).
- Decision 6 (end): [th-mda-fellowship], [st-feel-fellowship-words].
- Decision 7 (playtest): none.
- Build plan items 2 to 6: engine limits and [gn-tactics-guard-ramp].
- Build plan item 7: engine limits (guard beat 1.5 to 3.5 s).
- Build plan item 11: [gn-tactics-guard-kinds-auto].
