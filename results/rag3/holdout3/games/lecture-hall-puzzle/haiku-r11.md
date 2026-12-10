## Options

### 1. Guard Rhythm Ladder
- **Genre:** tactics
- **Pitch:** A 6 x 8 chess-piece puzzle where a knight, bishop, rook or queen captures targets in order while guards sweep attacked squares on a steady beat. Each board adds one new idea, so students can see the guard pattern and reason ahead.
- **Core loop:** Read the guard rhythm, plan a safe ordered route for the piece, click squares to capture each target, and clear the board before 3 hearts are lost.
- **Why it fits:** Tactics is the only shape where the route is the puzzle and the guard movement is the pattern students can discover. Fixed boards mean every student gets the same position and can compare solutions on the leaderboard by boards cleared and time, which the creator's fewest-moves rule approximates. The 480 s event fits 3 to 4 boards at roughly 1 to 2 minutes each for a single attempt.

### 2. Crossing Runner
- **Genre:** runner
- **Pitch:** A PC walk through 4 to 10 ordered checkpoints with hazard circles that send the player back, ending at a portal. Students choose a timing and line through the hazards.
- **Core loop:** Walk with WASD, avoid hazard circles, touch checkpoints in order, reach the portal.
- **Why it fits:** The runner is a route problem with no choice between doors, so it teaches path search in a different way. It settles 'safe path' only loosely, because the player walks and cannot wait for guards to pass, so the pattern in guard movement is absent.

### 3. Sword Chapter Race
- **Genre:** battle
- **Pitch:** A melee battle in 3 to 6 chapters ending with a crowned warrior boss, where each chapter is a clear, collect or survive goal.
- **Core loop:** Move with WASD, aim with the mouse, use left-click sword combos to clear enemies, then defeat the boss.
- **Why it fits:** Battle is the most fun for a crowd, but it has no puzzle, guard rhythm or search element, so it does not meet the 'aha' the creator wants.

Ruled out: battle (Battle has no ordered route problem or guard pattern to reason about, so it does not match the creator's search-algorithm lesson.)

## Pick

**Guard Rhythm Ladder.** Only the tactics option lets students discover the guard pattern and reason about a safe path, which is the 'aha' the creator asked for. Fixed boards let every student compare solutions. Four boards at about 1.5 to 2 minutes each keep one attempt within the 8-minute event, and the guard beat is fixed at 3.5 s on every board, so the puzzle rests on reasoning rather than reflexes.

Said to the creator: The boards are played with the mouse on PC, not the keyboard, and the clock counts every board, with each hit adding 5 s, so the leaderboard ranks by boards cleared and then by time rather than purely by fewest moves. Each attempt runs about 6 to 8 minutes including the rule card, so one attempt is an assumption to confirm in a playtest. Guards are fixed at a 3.5 s beat on every board, so the puzzle stays about thinking, not reflexes.

## Prototype decisions

1. **Look:** A top-down 6 x 8 chessboard in plain light and dark squares. The player piece is a rook at the start. Guard threat is shown as a soft red wash on attacked squares, and the current target is outlined in gold with its number. Cracked squares are drawn as thin dark lines. Tables are small wooden blocks. Only the board and a heart count sit on screen, big enough to read from the back of the lecture hall.

2. **Story beats:** Board 1 is a short intro line about a courier crossing a guarded market. Board 2 introduces a bishop and a second guard, with a line about a canal patrol. Board 3 introduces a knight and cracked ice, with a line about a frozen bridge. Board 4 is the finale with a queen, guards on the quickest beat, and tables blocking lines, with a line about the vault gate. Each line is one sentence.

3. **Flow with times:** Rules card (about 30 s, the piece moves and the red wash meaning) -> Board 1 (rook, 2 targets, 1 guard, about 1.5 to 2 min) -> Board 2 (bishop, 3 targets, 2 guards, cracks none) -> Board 3 (knight, 4 targets, 3 guards, 2 cracks) -> Board 4 (queen, 5 targets, 4 guards, 4 tables, 4 cracks) -> Final clock and leaderboard. The whole run fits the 8 minute event when shown live.

4. **Rules the player reads:** Click a square to move the piece by real chess rules. Capture the gold targets in number order. Never end a move on a red square. Each hit costs 5 seconds. Three hearts; losing all three ends the run. Guards step once per beat and the red wash shows where they will strike next.

5. **Scoring:** The game ranks by boards cleared first, then by total time with 5 seconds added per hit. Hits are shown at the end. This differs from the fewest-moves rule you described: the engine does not count moves, so the leaderboard shows boards cleared, time and hits instead.

6. **What happens at the end:** A win shows boards cleared, final time and hit count. A loss shows the board reached. There is no time limit, so the clock simply counts up.

7. **Playtest questions:** Can a student read the next guard step from the red wash alone? Does the knight board feel like a clear step up from the bishop? Do students spot the guard rhythm before the third board?

Said to the creator: The engine has no move limit, so the leaderboard ranks by boards cleared, then time plus 5 s per hit, not by fewest moves; the screen will show hits and time instead of a move count. Guard beats are set inside the engine range of 1.5 to 3.5 s. The engine places pieces itself, so exact positions and forced solutions cannot be fixed by hand. Students can compare their routes on the same boards because each board is computed from a number.

## Build plan

1. Genre: tactics. Four boards of 6 x 8 squares, played solo by one player at the controls with the mouse (click a square).
2. Plan values: units 4, hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.
3. Board 1 (story: a courier crosses a guarded market, one sentence): rook, 2 targets, 1 guard, 0 tables, 0 cracked squares, guard beat 3.5 s.
4. Board 2 (story: a canal patrol, one sentence): bishop, 3 targets, 2 guards, 0 tables, 0 cracked squares, guard beat 3.0 s.
5. Board 3 (story: a frozen bridge, one sentence): knight, 4 targets, 3 guards, 0 tables, 2 cracked squares, guard beat 2.5 s.
6. Board 4 (story: the vault gate, one sentence): queen, 5 targets, 4 guards, 4 tables, 4 cracked squares, guard beat 2.0 s (the quickest beat).
7. Generation: the engine builds each board from these counts, tries seeds until a search proves the player can reach every target in order without entering tables, cracks or later targets, and rejects any layout where a guard on its first patrol square attacks the start square. Retry until proof succeeds. Never place squares or write a move solution.
8. Each board is fixed by its number so every player gets the same position.
9. Rules card (about 30 s on screen): the piece moves by real chess rules, capture gold targets in number order, never end a move on a red square, each hit costs 5 s, 3 hearts, losing all 3 ends the run, guards step once per beat and the red wash shows the next strike.
10. Clock counts up with no limit; 480 s is only the expected event length.
11. Scoring: rank by boards cleared, then by total time including 5 s per hit. Show hits at the end. No move count is recorded.
12. Screen: only the board, the heart count, gold target numbers and red wash, large enough to read from the back of the hall.
13. End screen: win shows boards cleared, final time and hit count; loss shows the board reached.
14. Flow: rules card, board 1, board 2, board 3, board 4, final clock and leaderboard.

Said to the creator: The fewest-moves leaderboard you asked for cannot be built, because the engine does not count moves. Instead the leaderboard ranks by boards cleared first, then total time with 5 seconds added per hit, and shows hits at the end. The 8 minute length is a target for the event, not a cutoff, so the clock simply counts up.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics as the genre with a fixed beat and planning-based difficulty: gn-tactics-hard-without-fast-beat; Set 4 boards for an 8-minute event: gn-tactics-board-count; Kept shapes to three distinct options and ruled out battle: rv-options-list-more-than-you-keep; Used a fixed-board time-trial structure with a leaderboard for comparison: gn-turn-taking-tactics-time-trial; Ordered boards so each adds one new idea (targets, guards, tables, cracked squares): pt-flow-tactics-8min; Guard beat at 3.5 s and guard count held steady where tables are added: pt-grade-challenge-axes-apart; Leaderboard decided by boards cleared then time, noted as differing from fewest moves: none; Tactics board count and beat limited to engine ranges: none

**Prototype:** Four boards rising from rook to queen, one new idea per board: pt-flow-tactics-5min; Board stories as short lines tied to each movement lesson: gn-build-tactics-around-ordered-captures-and; Leaderboard ranked by boards cleared, then time with 5 s per hit: gn-rank-progress-before-speed-and-make; Red wash for guard threat and gold outline for current target readable on projector: gn-turn-taking-tactics-time-trial; Board counts and piece choice used for difficulty, not exact positions: cs-unsolvable-board; Mouse click input, no keyboard controls: none; Leaderboard shows hits and time instead of fewest moves: none

**Build:** Four boards with the piece progression rook, bishop, knight, queen and a story line per board: gn-build-tactics-around-ordered-captures-and; Board generation retried until a search proves a solvable, safe start: gn-prove-tactics-boards-solvable; Engine generates boards from counts only, no exact squares or promised solutions: cs-unsolvable-board; Guard ramp 1, 2, 3, 4 with the final board at the top of the range: gn-tactics-guard-ramp; Flow timed from rules card through four boards to the final clock and leaderboard: pt-flow-tactics-8min; Shared fixed boards with readable threat wash and target numbers for spectators: gn-turn-taking-tactics-time-trial
