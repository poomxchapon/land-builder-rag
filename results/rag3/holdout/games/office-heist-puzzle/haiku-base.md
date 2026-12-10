## Options

### 1. Vault Run (PC runner, timed turns)
- **Genre:** runner
- **Pitch:** Each player walks a route of checkpoints in a bank-style corridor on PC, avoiding alarm circles that send them back, and reaches the vault portal. Each attempt is one course; players race the same course for the best finish time.
- **Core loop:** Walk to checkpoint, read the route, avoid alarm circles with WASD, reach the portal, score checkpoints plus finish bonus, repeat with a harder course.
- **Why it fits:** Quick to learn for people who have not played since Tetris, and it settles 'brainy puzzle' as route planning under time pressure. Runner fits the keyboard-only office PC. The 1200 s event length is kept, with each attempt capped near 40 s by the engine's route length.

### 2. Safe Cracker (PC tactics, mouse boards)
- **Genre:** tactics
- **Pitch:** Players solve a chess-piece puzzle on 6 x 8 boards: capture targets in order with one piece while guards sweep attacked squares on a beat. Every player gets the same boards, so scores compare directly.
- **Core loop:** Study the board, plan an ordered capture route with a piece, click squares to move, avoid guard lines, clear all targets to finish a board, then move to the next.
- **Why it fits:** This is the closest match to 'cracking a safe' and to 'move pieces across a grid, avoid guards'. Boards are the same for all players, and the leaderboard sorts by boards cleared then time, which settles 'winner' clearly. Mouse play suits office PCs.

### 3. Department Heist Gauntlet (PC battle-free sequence of boards with a fixed clock)
- **Genre:** custom
- **Pitch:** A short series of tactics boards played as one heist, with a clock that counts up, and a final board that is the hardest in the set.
- **Core loop:** Solve boards in order, with a clock that counts every board and adds time per hit, and the final board as the vault.
- **Why it fits:** Tests the assumption that the event must be one fixed format by mixing a timed heist feel into a board sequence. It stays inside the tactics engine.

Ruled out: battle (The brief asks for a brainy puzzle with pieces and guards, not a sword fight with a boss.)

## Pick

**Safe Cracker (PC tactics, mouse boards).** Tactics matches the brief's grid, pieces and guards on a beat, and it is the only genre where every player gets the same boards to compare. The engine's board clock, boards-cleared ranking and 3 hearts suit an event of 20 minutes per person with a leaderboard. Battle is ruled out because the brief asks for brainy pieces, not combat, and runner is a weaker fit for puzzle thinking.

Said to the creator: Your 20 minutes is the whole event for each person, not the length of one attempt. Each attempt will be much shorter, and I am assuming a single attempt takes a few minutes; the game locks when the 20 minutes end and records the best result. The leaderboard ranks by boards cleared, then by time taken, which the engine measures as the total clock including 5 seconds added per guard hit, rather than by fewest moves. Board play is with the mouse on PC, so it cannot be played by touch or on a phone or tablet.

## Prototype decisions

# Safe Cracker: tactics prototype (PC, mouse)

## 1. Look
- Dark steel-grey 6 x 8 board, brass-edged squares, a single warm lamp over the board.
- Player piece in bright brass; guards in cold blue with a faint sweep glow on attacked squares.
- Numbered target squares (1 to 4) shown as safe-deposit dials, so the next target is always readable on a shared screen.
- Cracked squares drawn as hairline fractures; tables as low wooden blocks that cut lines.

## 2. Story beats
- Board 1 (rook): "The vault door: first deposit boxes." Teaches straight-line capture and sweeps.
- Board 2 (rook): "The corridor: keep the guards' rhythm." Two targets in order, first guards on the beat.
- Board 3 (knight): "The records room: jump the lines." Knight jumps, first cracked squares.
- Board 4 (knight): "The safe: dials in sequence." Three targets, cracks and tables together.
- Board 5 (bishop): "The alarm panel: diagonal sweeps." Four targets, tables block diagonals.
- Board 6 (queen): "The final safe: everything at once." Four targets, guards and cracks at the top of their ranges.

## 3. Flow with times (about 8 minutes per run)
- 0:00 Rules card (about 20 s, press to start).
- 0:20 Board 1 (rook, 2 targets, 1 guard).
- Board 2 (rook, 2 targets, 1 guard, 1 table).
- Board 3 (knight, 3 targets, 1 guard, 2 cracked squares).
- Board 4 (knight, 3 targets, 2 guards, 2 cracked squares, 2 tables).
- Board 5 (bishop, 4 targets, 2 guards, 3 tables, 1 crack).
- Board 6 (queen, 4 targets, 2 guards, 4 tables, 4 cracked squares).
- Each new piece appears every 2 boards. The guard beat is 3.5 s on every board. Difficulty rises through targets, tables and cracks, not speed.
- Board 1 and the first boards stay gentle; the queen board is the hardest.

## 4. Rules the player reads
- Click your piece, then click a legal square to move it.
- Capture numbered targets in order (1, then 2, and so on).
- Never end a move on a square a guard can capture.
- Guards step on a beat (every 3.5 s) and sweep the squares they attack.
- Each hit adds 5 seconds. You have 3 hearts.
- Clear all boards to finish. There is no time limit; your clock counts up.

## 5. Scoring
- Ranking: boards cleared first, then total time including 5 s per hit.
- The final screen shows boards cleared, hits taken and final time.
- Each player gets the same boards, so lines can be compared.

## 6. What happens at the end
- When all boards are cleared, the result posts with hits and time.
- If the player runs out of hearts, the result shows the board reached.
- At the 20-minute mark the game locks and records the best result so far. A player who is still mid-board at that point has the board they reached recorded, and the result counts.
- The leaderboard is on the kitchen screen with department names (Audit, Tax and others) beside each score.

## 7. Playtest questions
- Can a first-time player understand the target order from the board alone within two minutes?
- Do spectators on the kitchen screen follow the current target and threatened squares?
- Does a six-board run fit comfortably inside 20 minutes, including a stopped or slow player?
- Is the queen board hard enough to separate planners, without relying on guard speed?


Said to the creator: The engine has no time limit for tactics, so the 20-minute cut-off cannot be enforced by the game itself; the clock counts up for the leaderboard, and your organiser must stop the event at 20 minutes. Boards are designed to finish well within 20 minutes; a player still mid-board when you stop them has the board they reached recorded and counts. Ranking follows the engine: boards cleared first, then total time with 5 seconds added per hit, instead of fewest moves. Department names are shown beside scores if you provide them.

## Build plan

1. Genre: tactics. Mode: race, 30 players, each on their own copy with the same boards.
2. Device: PC with mouse; click the piece, then click a legal square.
3. Boards: 6 boards of 6 x 8 squares, in this order: board 1 rook, board 2 rook, board 3 knight, board 4 knight, board 5 bishop, board 6 queen.
4. Targets per board: 2, 2, 3, 3, 4, 4 (captured in numbered order 1 to 4).
5. Guards per board: 1, 1, 1, 2, 2, 2... use 0 to 2 on board 1; ramp to 3 or 4 on board 6. Suggested: 1, 1, 2, 2, 3, 4.
6. Tables (block lines): 0, 1, 2, 2, 3, 4.
7. Cracked squares: 0, 0, 2, 2, 3, 4.
8. Guard beat: 3.5 s on every board. Do not use a faster beat; difficulty comes from targets, tables, cracks and guard count.
9. Hearts: 3. Each hit adds 5 s to the clock. No pause or skip option.
10. Clock: counts up with no time limit in the engine. Ranking: boards cleared first, then total time including hit penalties.
11. Event control: the 1200 s (20 min) cut-off is run by the organiser; the game does not end on that timer. Plan the six boards to finish well inside 20 minutes for a normal player.
12. Stopped or cut-off player: the board reached is recorded when the event locks at 20 min; the result counts for the leaderboard with boards cleared so far and time so far.
13. Result screen: boards cleared, hits taken, final time, and the board reached if hearts run out.
14. Leaderboard for kitchen screen: show rank, name, department (Audit, Tax, etc.), boards cleared, time.
15. Spectator readability: numbered target dials and threatened squares must be clear on the shared screen.
16. Story lines: keep the approved board story text for each board to reinforce its movement lesson.
17. Playtest checks: first-time understanding of target order within two minutes; six-board run fits inside 20 minutes including slow players; queen board separates planners without guard speed.

Said to the creator: The engine has no time limit for this tactics game, so the 20-minute cut-off is handled by the event lock, not by the game ending itself; a player still mid-board at 20 minutes has the board they reached recorded and the result counts. The ranking is boards cleared first, then total time with 5 s per hit, rather than fewest moves; the game does not track moves for ranking. Guards stay at a 3.5 s beat on every board, so difficulty rises through targets, tables and cracks.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics over runner and battle for a puzzle with guards on a beat: rv-options-list-more-than-you-keep; Kept guard beats inside the engine's 1.5 to 3.5 s range and the same boards for all players: tactics engine limits; Ranking by boards cleared then time, with the time rule stated plainly: tactics engine limits; Mouse play on PC, not touch, and no phone or tablet: rv-platform-not-a-target; Each player plays alone on their own copy, leaderboard for rivalry: rv-wish-play-together; Guard beat held gentle while difficulty rises through targets and tables: gn-tactics-hard-without-fast-beat; Each board raises one demand while holding others steady: pt-grade-challenge-axes-apart

**Prototype:** Six boards, one new piece every two boards, fixed 3.5 s guard beat, difficulty raised through targets, tables and cracks: gn-tactics-hard-without-fast-beat; Each board has a short story line tied to its movement lesson: gn-build-tactics-around-ordered-captures-and; Ranking by boards cleared then time with 5 s per hit, hits and board reached shown: gn-rank-progress-before-speed-and-make; Plan ends well before the 20-minute stop; stopped player's board counts: rv-stopped-from-outside; Target and threatened squares kept readable for spectators on the shared screen: gn-turn-taking-tactics-time-trial; Flow of boards with a new piece every two boards and times: pt-flow-tactics-8min; Each stage raises one demand; hard board uses counts not guard speed: pt-grade-challenge-axes-apart; No exact square positions or forced solutions written; counts and piece choice only: cs-unsolvable-board; No time limit in the engine; 20-minute cut-off enforced by organiser: none; Mouse controls and 3 hearts from engine: none

**Build:** Stopped or cut-off players: board reached is recorded and counts; plan six boards to finish well inside 20 minutes: rv-stopped-from-outside; Each board uses counts (piece, targets, guards, tables, cracks) rather than hand-placed squares; no promised solutions: cs-unsolvable-board; Guard ramp 1-2 on early boards rising to 3-4 on the final board: gn-tactics-guard-ramp; Ordered target captures, safe-square rule, rook-to-queen piece progression with story lines per board: gn-build-tactics-around-ordered-captures-and; Shared-screen readability of current target and threatened squares for spectators on the kitchen screen: gn-turn-taking-tactics-time-trial; Guard beat fixed at 3.5 s on every board; difficulty raised by targets and tables, no pause or skip: gn-tactics-hard-without-fast-beat; Ranking is boards cleared then time with 5 s per hit, replacing the creator's fewest-moves rule: none; Department names shown on leaderboard; race mode with 30 players: none
