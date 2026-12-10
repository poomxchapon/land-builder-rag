## Options

### 1. Solo Tactics Ladder with Time Trial
- **Genre:** tactics
- **Pitch:** Five 6 x 8 boards, each a fixed puzzle with guards on a beat. Everyone solves the same boards at home and posts a clean-run time.
- **Core loop:** Read the board, plan a line that captures targets in order while avoiding guard-swept squares, make the move, repeat. Each hit adds 5 s to the run clock.
- **Why it fits:** Tactics suits chess members aged 11 to 78 at PC with mouse. The shared fixed boards give every member the same puzzle, and the clock with leaderboard matches the Thursday results. Guard beats stay within 1.5 to 3.5 s, rising across boards.

### 2. Timed Runner Course for Chess Members
- **Genre:** runner
- **Pitch:** A walking course with checkpoints and hazards, run by keyboard, ending at a portal.
- **Core loop:** Walk to each checkpoint in order, avoid hazard circles, reach the portal.
- **Why it fits:** It fits PC keyboard play, but it has no chess decision, so it drops the chess-puzzle core the club asked for.

### 3. Chapter Sword Battle
- **Genre:** battle
- **Pitch:** Sword chapters ending in a fixed crowned boss.
- **Core loop:** Clear enemies in each chapter, then fight the boss.
- **Why it fits:** It fits PC controls but has no chess puzzle and does not match the club's puzzle ladder.

Ruled out: battle (Battle has no chess puzzle and does not fit the puzzle ladder the club wants.); runner (Runner has no chess decision and would drop the puzzle core of the brief.)

## Pick

**Solo Tactics Ladder with Time Trial.** Tactics is the only option that keeps the chess puzzle the club wants, uses mouse play on PC, and shares the same boards for everyone. The 10 minute limit is replaced by a run clock that ranks by boards cleared then time, as the leaderboard rule requires. Five boards suit a 6 to 10 minute session for puzzle fans.

Said to the creator: Tactics has no time limit, so the 10 minute limit per board cannot be built as a cutoff; instead the run clock counts every board and ranks by time, and a board not solved within the run is counted as unsolved only if you change the rule. The 600 s value is kept as the session length and does not decide winners. Each hit adds 5 s, and the player has 3 hearts. Results are compared after each turn, not live, because play is solo.

## Prototype decisions

# Solo Tactics Ladder: prototype

## 1. Look
A plain 6 x 8 board in two muted colours, with a clear mark on the current target and a soft tint on every square a guard can reach next. No flashes, no shake, no particle effects. Large, high-contrast piece and label text so older members can read it at a glance. The clock and hit count sit in one quiet corner.

## 2. Story beats
Each board has one short line of text that names its movement lesson in plain words (for example, a rook line through open files, a knight's hop past a sentry). The story stays calm and factual, in keeping with a club puzzle.

## 3. Flow with times
1. Rules card (read once, about 30 s, can be reopened).
2. Board 1: the simplest piece, 2 targets, 1 guard, beat 3.5 s, no cracks, no tables.
3. Board 2: same piece family, 3 targets, 2 guards, 1 table, beat 3.0 s.
4. Board 3: a new piece, 4 targets, 2 guards, 2 cracks, beat 3.0 s.
5. Board 4: 5 targets, 3 guards, 2 tables, 3 cracks, beat 3.0 s.
6. Board 5 (last): the hardest piece, 6 targets, 4 guards, 4 cracks, 4 tables, beat 3.0 s.
Each step adds one new thing: a target, a guard, a crack, a table, or a harder piece. Board 1 is not the easiest setting; it is a readable start.
The run should end well before 510 s for a clean player, so the last board is built to be solved with time to spare.

## 4. Rules the player reads
- You are one chess piece. Move it with the mouse by clicking a legal square.
- Capture the numbered targets in order.
- Never finish on a square a guard can capture.
- Guards step every few seconds on a fixed beat.
- Each hit adds 5 seconds to your run clock.
- You have 3 hearts.
- The clock counts up. There is no time limit in the game itself.

## 5. Scoring
Ranking: boards cleared first, then the run time (which includes 5 s per hit). Each finished run shows boards cleared, hit count and final time. A run that loses shows the board reached.

## 6. What happens at the end
A run ends when all boards are cleared or the hearts run out. The result is posted to the local leaderboard for the group's turn list. The leaderboard is shown on screen after each turn for the group to compare.

## 7. Playtest questions
- Can a 900-rated player finish board 1 without help within a few minutes?
- Does the lesson line on each board match what the board asks of the piece?
- Does the 3.0 s beat feel like time to think, or does it feel like reflexes?
- Do the older members find the text and marks readable without effects?
- Is a 5 s hit penalty a fair cost for a careful player?
- After each turn, is the leaderboard clear enough for the Thursday results?

Said to the creator: This is a tactics game: you move one chess piece across five boards, capturing numbered targets in order while guards step on a beat. The game has no 600 s limit; its clock counts up for the leaderboard. Because the engine cannot end a run at 600 s, the last board is planned to finish well before 510 s for a clean run, and someone must stop play at the club if a player runs long. A player who is stopped sees the board reached and the run is not ranked as finished; a stopped run is shown as its board reached, not as a cleared run. Your rule of most boards solved, then fewest moves, then fastest time differs: the engine ranks by boards cleared, then by time (with 5 s per hit added), and it does not count moves. Guard beats are kept between 3.0 and 3.5 s.

## Build plan

1. Genre: tactics. Mode: solo, one player at the controls, 30 members take turns on one device; results compared after each turn. No online race, no live shared leaderboard.
2. Boards: 5 boards of 6 x 8 squares, each a fixed board computed from its number so every member gets the same puzzle.
3. Board 1: rook, 2 targets, 1 guard, guard beat 3.5 s, 0 cracked squares, 0 tables.
4. Board 2: rook, 3 targets, 2 guards, guard beat 3.0 s, 0 cracked squares, 1 table.
5. Board 3: bishop, 4 targets, 2 guards, guard beat 3.0 s, 2 cracked squares, 0 tables.
6. Board 4: knight, 5 targets, 3 guards, guard beat 3.0 s, 3 cracked squares, 2 tables.
7. Board 5 (last): queen, 6 targets, 4 guards, guard beat 3.0 s, 4 cracked squares, 4 tables.
8. Each board uses the piece stated above; the piece changes only at boards 3 and 4 and 5 so each step adds one new thing (a target, a guard, a crack, a table, or a harder piece).
9. Board story line: one short calm line per board naming its movement lesson in plain words; no effects, no flashes, no shake, no particles.
10. Visuals: plain two-tone muted board, clear marker on current target, soft tint on every guard-reachable square, large high-contrast piece and label text, clock and hit count in one quiet corner.
11. Controls: PC mouse only; click a legal square to move.
12. Rules card: shown once at start (about 30 s), reopenable. It states the engine rules: 3 hearts, clock counts up, each hit adds 5 s, no time limit in the game itself.
13. Clock: counts up across all boards; each hit adds 5 s; hits and final time shown at end.
14. Ranking: boards cleared first, then run time including 5 s per hit. A run that loses shows the board reached.
15. Time limit: no time limit in the engine (plan.time_limit_s = null). The 10 minute per-board limit from the creator is not built into the engine; the ending is planned so a clean run finishes well before 510 s. Stopped play (someone ends the go outside the game) is handled by staff; the stopped player's board counts as unsolved and the stopped result is not ranked unless staff records a clear.
16. Result posting: each finished or lost run posts to the local leaderboard for the group's turn list; leaderboard shown on screen after each turn.
17. plan.units = 5, plan.hazards = 0, plan.time_limit_s = null, plan.turn_limit_s = null, plan.players_at_once = 1.
18. Playtest checks: 900-rated player clears board 1 unaided in a few minutes; lesson lines match board asks; 3.0 s beat feels like thinking time; older members read text without effects; 5 s hit penalty is fair; leaderboard readable after each turn.

Said to the creator: This build uses the tactics genre: you move one chess piece across fixed 6 x 8 boards past guards that step on a beat, not a walking course. The engine has no time limit, so the 10 minute cut-off is not built in: the ending is planned so a clean run finishes well before 510 s, and staff must stop any go that runs longer. The engine ranks by boards cleared, then by run time with 5 s added per hit; it does not rank by fewest moves, so moves are not part of the winner rule. A stopped player's board counts as unsolved and the stopped run is not ranked unless staff records it as cleared.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics genre for chess puzzle and mouse play on PC: [gn-tactics-race-leaderboard]; Set board count to five for puzzle fans in a 6 to 10 minute session: [gn-tactics-board-count]; Same fixed boards for all members so solutions are comparable: [pu-comp-same-course]; Competition framed as best time on the clock with leaderboard: [un-word-competitive]; Guard beats kept within 1.5 to 3.5 s and rising across boards: [gn-turn-taking-tactics-time-trial]; Tactics engine limits on boards, targets, guards and hearts applied: none

**Prototype:** Plain 6 x 8 board with quiet, high-contrast look, no effects: gn-tactics-race-leaderboard; Each board's story line names its movement lesson: gn-build-tactics-around-ordered-captures-and; Five boards, each step adds one new element (target, guard, crack, table, harder piece): pt-flow-tactics-8min; Beat kept at 3.0 s or more; difficulty from counts and piece: rv-tactics-beat-is-thinking-time; Last board planned to finish before the stop, stopped-player rule stated: rv-stopped-from-outside; Ranking by boards cleared then time with 5 s per hit: gn-rank-progress-before-speed-and-make; Describe boards as feelings and counts, no exact squares: gn-tactics-code-places; Solo play, one player at the controls, results compared per turn: gn-turn-taking-tactics-time-trial; Board 1 uses the simplest piece with few guards; the ramp is kept inside engine limits: cs-unsolvable-board

**Build:** Tactics genre with one piece across five boards, solo play, results compared after each turn: none; Guard counts ramp 1, 2, 2, 3, 4 with board 1 at 1 guard: gn-tactics-guard-ramp; Guard beat within 1.5 to 3.5 s, 3.5 s on board 1 and 3.0 s after: Engine limits; Boards built from counts and piece choice only, no exact squares: cs-unsolvable-board; Ordered targets, guard-safe finish, one piece per board with story line: gn-build-tactics-around-ordered-captures-and; Plan ending well before stop, clean-run finish before 510 s, stopped-player rule stated: rv-stopped-from-outside; Readable shared-screen marks for current target and threatened squares, calm no-effects look: gn-turn-taking-tactics-time-trial; Board progression mixes piece, target, guard, crack and table steps, no six boards of one piece: pt-flow-tactics-8min; No time limit in engine, plan.time_limit_s null, 3 hearts, count-up clock: Engine limits
