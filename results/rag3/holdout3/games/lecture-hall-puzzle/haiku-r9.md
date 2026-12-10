## Options

### 1. Guard Rhythm Board Run
- **Genre:** tactics
- **Pitch:** A 5-board chess-piece puzzle on 6 x 8 boards where the knight, then bishop, rook and queen, must capture targets in order while guards sweep on a steady beat. Each board adds one new idea so students can read the pattern in the guard movement.
- **Core loop:** Read the guard sweep, plan a safe capture order for the targets, click the squares in sequence, and spot the rhythm that makes a route safe.
- **Why it fits:** Tactics matches the creator's wish for a chess-like puzzle with guards on a beat. Five boards fit an 8-minute lecture slot with 10 to 15 moves per board, and the shared clock and fewest-hits ranking support a live leaderboard.

### 2. Runner Route Reasoning
- **Genre:** runner
- **Pitch:** A walk through 6 checkpoints with hazard circles that send the player back, ending at a portal. Students watch the layout and pick the safe line.
- **Core loop:** Walk the route, avoid hazard circles, reach each checkpoint in order, and reach the portal.
- **Why it fits:** A runner suits search-style reasoning about paths, but it lacks the guard beat and chess-piece logic the creator named, so it only partly matches the brief.

### 3. Chapter Battle Puzzle
- **Genre:** battle
- **Pitch:** A sword battle in chapters with a fixed boss. Students try to find the enemy pattern.
- **Core loop:** Fight enemies in each chapter, then face the boss.
- **Why it fits:** Battle is ruled out in practice: it is melee action, not a reasoning puzzle, and does not fit the search-algorithm lecture or the pattern the creator wants students to see.

Ruled out: battle (Melee sword combat is about reflexes and does not show a search or path-reasoning pattern for a lecture.)

## Pick

**Guard Rhythm Board Run.** Tactics is the only genre that puts chess-like pieces and guards on a beat in front of the class, so students can reason about the safe path and solve it live. Five boards with a new piece on each keeps the whole thing inside 8 minutes and gives a fewest-hits leaderboard for the download afterwards.

Said to the creator: The engine ranks the leaderboard by boards cleared, then by time, not by fewest moves as you asked. Hits add 5 seconds each, so students with fewer hits score better on time. The tool also has no move counter, so fewest moves cannot be measured directly. Each attempt is a short run of about 2 to 4 minutes across 5 boards, which is an assumption to confirm in a playtest. Guards move every 3.5 seconds at most, so the beat is gentle, and boards get harder by adding targets and tables rather than by speeding guards up.

## Prototype decisions

# Guard Rhythm Board Run: prototype

## Plan numbers
- 5 boards of 6 x 8 squares, played in order: knight, bishop, rook, rook with cracks, queen.
- Targets per board: 2, 3, 3, 4, 4.
- Guards per board: 1, 2, 2, 3, 4 (12 in total; board 1 has 1, within the limit of 2).
- Tables per board: 0, 1, 2, 2, 3. Cracked squares per board: 0, 0, 0, 2, 3.
- Guard beat per board: 3.0, 2.8, 2.6, 2.3, 2.0 seconds (each step is 0.2 to 0.3 s, and no board goes below 2.0 s).
- Lives: 3 hearts. Each hit adds 5 s to the clock. No time limit. Mouse play (click a square).

## 1. Look
- Board: cream and sage squares, a thin dark border, the board centred on a plain dark stage.
- Player piece: ivory with a gold rim, so it stands out on both square colours.
- Current target: a large gold number on its square. Captured targets turn grey-green.
- Guard threat: red-tinted squares show every square a guard attacks on its next step. The red pulses on each beat so the rhythm is visible from the back row.
- Tables: dark wood blocks that stop lines. Cracked squares: orange hatch lines. Players may not enter them.
- HUD, large and high-contrast: hearts, clock counting up, hit count, board 1 of 5. No small text.

Key art prompt (English):
"Seen from a high, slightly angled camera above a small chess-like board of cream and sage squares, a glowing ivory knight stands on one square while red-tinted squares show where a patrolling guard will strike on the next beat, dark wood table blocks and orange cracked tiles are scattered across the board, warm stage light and a quiet lecture-hall mood, no text, logos or interface."

## 2. Story beats and lessons
1. The Knight Gate: a knight hops over the gate guards. Lesson: a knight jumps, so a guard's line is not the knight's line. Hardest reading for a first look.
2. The Canal Bishop: the bishop slips along the diagonal canals, with its first table. Lesson: diagonal sweeps cover squares a row-and-column view misses.
3. The Straight Corridor: the rook storms straight hallways, with two tables that cut lines. Lesson: a table stops the guard's line as well as the rook.
4. The Cracked Bridge: the rook crosses a bridge of cracked tiles. Lesson: cracked squares cannot be entered, so the route must bend around them.
5. The Throne Room: the queen takes the throne. Lesson: the queen sees every line, so the rhythm gap must be found in the guard beat.

## 3. Flow (lecture slot: 8 min; target finish about 7 min)
- 0:00 Rules card (about 20 s): piece moves, guards step on the beat, tables and cracks, 3 hearts, each hit adds 5 s.
- 0:20 Board 1, knight (about 60 s).
- 1:20 Board 2, bishop (about 75 s).
- 2:35 Board 3, rook (about 80 s).
- 3:55 Board 4, rook with cracks (about 90 s).
- 5:25 Board 5, queen (about 100 s).
- 7:05 Final clock, hits and leaderboard.

## 4. Rules the player reads
- Your piece moves exactly as its chess piece does.
- Capture the gold numbers in order, 1 to the last.
- Guards step on the beat. Red squares are where a guard attacks on its next step. Do not stop on a red square when the guard steps.
- Tables block lines. Cracked squares cannot be entered.
- Each guard hit costs 1 heart and adds 5 s. Lose all 3 hearts and the run ends.

## 5. Scoring
- The clock counts every board. Each hit adds 5 s.
- The leaderboard ranks boards cleared first, then total time (clock including hit penalties).
- Each result shows boards cleared, hit count and final time. Moves are not counted.
- A loss shows the board reached, the hit count and the time.
- All players get the same five boards, computed from the board number, so lines can be compared.

## 6. What happens at the end
- Win (5 boards cleared): show the total time, hit count and a per-board time strip, then the leaderboard. The lecturer reads the top three.
- Loss: show the board reached, hits and time, then the leaderboard.
- Assumption: no clock ends a run. The lecturer stops the run at the end of the slot, and the stop is treated as a loss on the board reached. The brief does not say whether the clock can end a run early, so this stays open.

## 7. Playtest questions
- Can a first-time student read the guard pattern from the red squares after board 1?
- Is 3.0 s on board 1 slow enough for the lecture crowd to call out moves?
- Do the rook boards feel too close to each other, or does the cracked bridge make them distinct?
- Do cracked squares read as blocked on the projector?
- Does the queen board take longer than 100 s live? If so, trim one target before shortening the beat.
- Do students accept the hit penalty as fair, or does the 5 s feel like a trap?
- Does the shared screen show the current target and threatened squares to the back row?

## 8. Decisions
1. Five boards in the order knight, bishop, rook, rook with cracks, queen, one new idea per board.
2. Guard beat falls from 3.0 to 2.0 s in steps of 0.2 to 0.3 s.
3. Board 1 has one guard, within the engine limit.
4. Each board has a short story line with its movement lesson.
5. The engine proves each board solvable and rejects any with an attacked start square.
6. Tables and cracks block entry on the shared screen.
7. Scoring is boards cleared, then time with 5 s per hit.
8. Exact positions and move counts are not promised.
9. Playtest: solo, one player at the controls, mouse on PC.

Said to the creator: 1) The engine does not count moves, so the leaderboard will not rank by fewest moves. It ranks boards cleared first, then total time, with 5 s added per hit. Each result will show boards cleared, hits and final time. 2) The engine places the pieces itself and has no time limit, so 10 to 15 moves per board is the aim, not a guarantee, and the clock keeps counting past 8 minutes. Plan on stopping the run yourself at the end of the slot. The five boards are planned to finish in about 7 minutes.

## Build plan

1. Genre: tactics. Players: 1 (solo, one player at the controls, mouse on PC). Boards: 5, 6 x 8 squares, played in order.
2. Piece per board: 1 knight, 2 bishop, 3 rook, 4 rook, 5 queen.
3. Targets per board: 2, 3, 3, 4, 4 (captured in numeric order, 1 to last).
4. Guards per board: 1, 2, 2, 3, 4 (board 1 has 1, within the cap of 2).
5. Tables per board: 0, 1, 2, 2, 3 (block lines).
6. Cracked squares per board: 0, 0, 0, 2, 3 (cannot be entered).
7. Guard beat per board (seconds): 3.0, 2.8, 2.6, 2.3, 2.0. All values inside 1.5 to 3.5 and no board below 2.0.
8. Hearts: 3. Each guard hit costs 1 heart and adds 5 s to the clock. Losing all hearts ends the run.
9. Time limit: none (null). Turn limit: none (null). Nothing on a clock ends play.
10. Clock counts every board. Shown on the HUD as a counting-up timer.
11. Start-square check: the engine rejects any board where a guard on its first patrol square attacks the start square, and retries generation until a path through all targets in order (without entering tables, cracks, or later targets) is proven by search.
12. Same boards for all players: each board is computed from its board number so leaderboard lines are comparable.
13. Ranking: boards cleared first, then total time including hit penalties. Moves are not counted or displayed as a score.
14. Win screen: total time, hit count, per-board time strip, then leaderboard. Loss screen: board reached, hits, time, then leaderboard.
15. Lecturer stop at end of slot: treated as a loss on the board reached.
16. Visuals: cream and sage squares, dark border, dark stage. Ivory piece with gold rim. Current target shown as a large gold number; captured targets turn grey-green. Red-tinted squares show guard attacks on the next step and pulse on each beat. Tables are dark wood blocks. Cracked squares have orange hatch lines.
17. HUD: large, high-contrast hearts, clock, hit count, and 'board N of 5'. No small text.
18. Story lines per board: Knight Gate, Canal Bishop, Straight Corridor, Cracked Bridge, Throne Room, each tied to its movement lesson.
19. Rules card at start (about 20 s): piece movement, guards step on the beat, tables and cracks, 3 hearts, each hit adds 5 s.
20. Flow target: rules 0:00, board 1 at 0:20, board 2 at 1:20, board 3 at 2:35, board 4 at 3:55, board 5 at 5:25, final results at 7:05.
21. Difficulty ramps by adding guards, targets, cracks and shortening the beat in steps of 0.2 to 0.3 s. Final board uses the top of the guard and target ranges rather than a shorter beat below 2.0 s.
22. Playtest hooks to log: board 1 readability of red squares, board 1 beat adequacy, rook board distinctness, cracks read as blocked on projector, queen board live length, hit penalty fairness, back-row visibility of target and threatened squares.

Said to the creator: This build follows the approved prototype: five boards (knight, bishop, rook, rook with cracks, queen) with 2 to 4 targets, 1 to 4 guards, and a guard beat from 3.0 s down to 2.0 s. The chess-like puzzle with guards on a beat is kept as asked. One limit to note: the clock never ends a run, so the run only stops when the lecturer ends it, and that stop counts as a loss on the board reached. Scoring is boards cleared, then time with 5 s per hit; moves are not counted, so the leaderboard does not rank by fewest moves as you first described. Tell me if you want moves shown instead, and I will check whether the engine can support that.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":12,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics as the genre: rv-options-list-more-than-you-keep; Solo play with a shared leaderboard for download comparison: gn-turn-taking-tactics-time-trial; Five boards for an 8-minute session: gn-tactics-board-count; Guards held at 3.5 s beat, difficulty from targets and tables: gn-tactics-hard-without-fast-beat; Each board raises one demand, new piece every board: pt-grade-challenge-axes-apart; Leaderboard ranks by boards cleared then time, not moves: none; Guard count at most 2 on board 1: [limit: tactics guards at most 2 on board 1]

**Prototype:** Five boards in order: knight, bishop, rook, rook with cracks, queen, one new idea per board: gn-build-tactics-around-ordered-captures-and; Guard beat from 3.0 down to 2.0 s, each step 0.2 to 0.3 s: gn-tactics-beat-by-audience; Board 1 has one guard: engine limit: at most 2 guards on board 1; Each board has a short story line with its movement lesson: gn-build-tactics-around-ordered-captures-and; Engine proves each board solvable and rejects an attacked start square; tables and cracks block entry: gn-prove-tactics-boards-solvable; Scoring: boards cleared, then time with 5 s per hit; results show hits and time, not moves: gn-rank-progress-before-speed-and-make; Exact positions and move counts are not promised: cs-unsolvable-board; Key art prompt with no text, logos or interface: cs-key-art-ui-text; Timing follows the 8-minute lecture flow with rules card first and leaderboard last: pt-flow-tactics-8min; Shared screen shows current target and threatened squares for spectators: gn-turn-taking-tactics-time-trial; Solo play with the mouse on PC: engine limit: 1 player at once, mouse on PC

**Build:** Five boards in order: knight, bishop, rook, rook with cracks, queen, one new idea per board: pt-flow-tactics-8min; Guard counts ramp 1, 2, 2, 3, 4 with board 1 at one guard: gn-tactics-guard-ramp; Guard beat 3.0 to 2.0 s in steps of 0.2 to 0.3 s, none outside 1.5 to 3.5 s: gn-tactics-beat-by-audience; Solvability proof by search and rejection of attacked start squares: gn-prove-tactics-boards-solvable; Targets captured in order, ordered-capture and safe-square rule, story line per board: gn-build-tactics-around-ordered-captures-and; Express difficulty with counts and piece choice, not exact squares or promised solutions: cs-unsolvable-board; No time limit; lecturer stop counts as loss on board reached: none; Ranking by boards cleared then time with 5 s per hit; moves not counted: none; Mouse play on PC, 3 hearts, same boards for all players: none; Flow timings for the 8 minute slot: pt-flow-tactics-8min
