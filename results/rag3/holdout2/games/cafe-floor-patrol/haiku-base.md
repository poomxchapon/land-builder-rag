## Options

### 1. Fastest clean run
- **Genre:** tactics
- **Pitch:** Walk your own copy of the chess piece through ordered boards and race the clock. Fastest clean run wins.
- **Core loop:** Walk the piece to each target in order while guards step on a 3 to 3.5 s beat. Each hit adds 5 s to the run timer. Clear a board to reach the next, which brings a stronger piece and more guards.
- **Why it fits:** Keeps the chess piece and beat-timed guards the creator wants. A solo stopwatch with a leaderboard suits one player per copy. Squares of about 0.6 m fit the 4 x 5 m floor, which is above the 3 x 3 m minimum.

### 2. Eight-minute board sprint
- **Genre:** tactics
- **Pitch:** Same boards and guard beat, but each attempt has an eight-minute cutoff. Most boards cleared wins.
- **Core loop:** Clear as many boards as you can before the cutoff. Each hit adds 5 s to the run and costs one of 3 hearts. Ties are broken by time.
- **Why it fits:** Settles how the winner is decided by making boards cleared the main score rather than finish time. Short attempts suit afternoon booking slots.

### 3. Checkpoint walk
- **Genre:** runner
- **Pitch:** Walk a route of labelled checkpoints past hazard circles to a portal. This version drops the chess piece.
- **Core loop:** Walk to each checkpoint in order, avoiding hazard circles that send you back. Reach the portal to finish.
- **Why it fits:** Tests the assumption that the walker must be a chess piece. It fits the 4 x 5 m floor with 3 to 4 stops. It is kept only to test that assumption, not as the pick.

## Pick

**Fastest clean run.** Option 0 keeps the creator's main wish: a customer moves as a chess piece past guards that step to a beat. Solo stopwatch runs with a leaderboard match the creator's rule that everyone plays their own copy, and the 5 s hit penalty rewards clean play.

Said to the creator: The chosen design keeps the chess boards and beat-timed guards, and each player races their own copy on the clock. Two limits apply: an attempt has no time limit in the engine, so the 15-minute slot is the whole booking rather than one game, and I assume one attempt takes about 5 minutes. A result posts only when a game ends, so a player cut off by the slot end would not have a result posted. The leaderboard ranks by boards cleared and then time, and the Monday reset is your rule that still needs confirming in the tool.

## Prototype decisions

# Fastest Clean Run: prototype plan (tactics, solo, MR)

## Look
- Daylight, bright and neutral, like a cafe afternoon. Warm wood-toned squares and cream squares, with clear contrast for the guards and the target markers.
- The player sees the real room through the headset; only the floor changes into the board. No night, spooky or neon preset.
- Key art prompt (for the picture maker, if needed): "Seen through a mixed reality headset: a clear corner of a cafe, tiled floor turned into a glowing chessboard in daylight, a white rook piece standing on one square, a small guard piece on a nearby square, the real room and furniture visible at the edges. Soft natural daylight. No text, logos or interface."

## Story beats (5 to 6 boards, one story line each)
- Board 1: The Gatehouse. The night watch is asleep at the gate; slip the rook through the first three marks in order.
- Board 2: The Market Row. Two of the watch walk the stalls; reach each target in order.
- Board 3: The Cracked Bridge. The planks are weak; the knight must cross the cracked squares.
- Board 4: The Palace Yard. Palace guards patrol wider; the bishop moves on the diagonals.
- Board 5: The Hall of Tables. Tables block the lines; the queen works around them.
- Board 6: The Vault. The full guard count and the longest capture order.
- Guards are described only by story role ("the night watch", "palace guards"). The engine picks their kinds and patrol paths.

## Flow (about 15 minutes per booking slot)
- 0:00 Rules card on the table: walk the piece to each target in order; never end a step on a square a guard can take; each hit adds 5 s.
- 0:30 Boards 1 and 2 with the rook and bishop: 2 to 3 targets, 1 to 2 guards, beat 3.5 s.
- 4:00 Boards 3 and 4 with the knight and bishop: cracked squares appear, 2 to 3 guards, beat 3.5 s.
- 8:00 Boards 5 and 6 with the queen: tables block lines, up to 4 guards, longest capture order, beat 3.5 s. The last board is the hardest, so the guard count and capture order rise rather than the beat.
- 13:30 Run ends on the portal or when the player stops. The clock result is shown with the hits.
- 14:30 Leaderboard shown on a screen for the queue; the best result is saved when the slot ends.

## Rules the player reads
- Walk your piece to each target in the number order.
- Guards step every 3.5 seconds.
- Do not finish a step on a square a guard can attack.
- Each hit adds 5 seconds to your time.
- You have 3 hearts.
- Boards are the same for everyone, so your line can be compared.

## Scoring and winner
- Ranking: boards cleared first, then total time (including the 5 s per hit).
- The engine has no time limit; the clock counts up. Your weekly leaderboard reset on Monday is the cafe's rule and is kept outside the game.

## What happens at the end
- A run ends when all boards are cleared, when the 3 hearts are gone, or when the slot ends. The best result is saved and the result screen shows boards cleared, time and hits.

## Playtest questions
- Does a 3.5 s beat feel like time to think, or too fast for planning?
- Do the tables and cracked squares read clearly on a real 0.75 m square floor?
- Does the "fastest clean run" goal feel brainy and worth a rerun?
- Is the rule about guard-attacked squares clear from the card alone?
- Does the 15-minute slot allow enough tries for a Monday leaderboard?

Said to the creator: This is a tactics game, not a walking course: one player walks one chess piece across boards, past guards that step on a 3.5 s beat. Friends compete on their own copy, and each run is ranked by boards cleared and then time, because the engine has no time limit. Your Monday reset stays as a cafe rule outside the game. The floor is 4 by 5 m, so squares are about 0.6 m (the rule says 0.5 m is the minimum, and squares near that size are hard to stand clearly on, so keep to the top of the range and the 3.5 s beat). The 15-minute slot ends the run and saves the best result.

## Build plan

1. Genre: tactics, solo, 1 player at once, Quest mixed reality, daylight preset (no night, spooky or neon).
2. Boards: 6 boards, each 6 x 8 squares, about 0.6 m per square (fits the 4 x 5 m floor; the engine needs at least 3 x 3 m).
3. No time limit (time_limit_s null); turn limit null. Clock counts up for the whole run.
4. Event length target: about 900 s per booking slot (content pacing only, not a cutoff).
5. Hearts: 3. Each hit adds 5 s to the run timer; hits shown at end.
6. Ranking: boards cleared first, then total time including hit penalties. Leaderboard resets Monday, kept outside the game.
7. Board 1 (The Gatehouse): rook, 2 to 3 targets in order, 0 to 1 guard (kids-safe start), beat 3.5 s, 0 tables, 0 cracks.
8. Board 2 (The Market Row): rook then bishop, 2 to 3 targets, 1 guard, beat 3.5 s, 0 tables, 0 cracks.
9. Board 3 (The Cracked Bridge): knight, 3 targets, 2 guards, 2 cracked squares, beat 3.5 s, 0 tables.
10. Board 4 (The Palace Yard): bishop, 4 targets, 2 to 3 guards with wider patrol, 2 cracked squares, beat 3.5 s.
11. Board 5 (The Hall of Tables): queen, 4 to 5 targets, 3 guards, 2 to 3 tables blocking lines, beat 3.5 s.
12. Board 6 (The Vault): queen, 5 to 6 targets (longest capture order), 4 guards, tables and cracks at top of range, beat 3.5 s.
13. Guard beat is 3.5 s on every board (MR floor, never below 3 s). Difficulty rises through guard count, target order length, tables, cracks and piece, not beat speed.
14. Guard kinds and patrol paths are chosen by the engine; guards are named only by story role in the UI.
15. Boards are identical for every player (computed from board number) so lines can be compared.
16. Rules card on the table: walk piece to targets in number order; never end a step on a square a guard can attack; each hit adds 5 s; 3 hearts; boards same for everyone. Card states what the engine does.
17. Run ends when all boards cleared, hearts gone, player stops, or slot ends (saved as best result). Result screen shows boards cleared, time, hits.
18. Input: on Quest, player walks onto real squares; leaderboard is shown on a screen for the queue.
19. Playtest checks: beat feel, table and crack legibility on 0.6 m squares, guard-attack rule clarity from the card, rerun motivation, enough tries per 15-minute slot.

Said to the creator: This is a tactics game, not a walking course: you walk one chess piece across six boards while guards step on a 3.5 second beat, which is the gentlest beat the mixed reality floor allows. Harder boards come from more guards, longer capture orders, tables and cracked squares, and a stronger piece, not from a faster beat. Boards use 6 x 8 squares of about 0.6 m, which fits your 4 x 5 m floor. Nothing on a clock ends play; the leaderboard ranks boards cleared, then time with 5 seconds added per hit, and resets on Monday outside the game.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":1,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Genre is tactics: chess-piece walk on 6 x 8 boards with guards on a beat: gn-tactics-race-leaderboard; Solo stopwatch race with a leaderboard, each hit adds 5 s, 3 hearts: gn-tactics-race-leaderboard; Pieces rise from rook to queen across boards, with guards and targets increasing: cs-chess-club; Guard beat set to 3 to 3.5 s and at most 2 guards on board 1 to fit the MR floor: none; Board squares about 0.6 m so the 6 x 8 board fits the 4 x 5 m floor: none; Option 1 uses an eight-minute cutoff as the attempt length: pt-flow-tactics-8min; Tactics targets are exact through ordered targets and cracked squares, not real-furniture precision: sp-precision-in-decisions-not-steps

**Prototype:** Tactics as the genre with ordered captures and guard-avoidance squares: gn-build-tactics-around-ordered-captures-and; Guard beat 3.5 s throughout; harder boards via guard count, targets and pieces, not a faster beat: rv-tactics-beat-is-thinking-time; Square size fitted to 4 x 5 m floor; warning that squares near 0.5 m are hard: gn-tactics-mr-square-size; Key art prompt in English with no text, logos or UI: cs-key-art-ui-text; Guards described by story role only; engine picks kinds and paths: gn-tactics-guard-kinds-auto; Introduce a new piece every two boards in the flow: pt-flow-tactics-8min; Race on time with 5 s per hit, 3 hearts, leaderboard ranking by boards then time: gn-tactics-race-leaderboard; Choosing tactics as the native fit for a life-sized chess piece: cs-recognize-native-chess-fit; Daylight look, no night or neon preset: none; Solo play, one walking at once, 6 boards of 6 x 8 squares: none; No time limit in the engine; leaderboard reset kept as a cafe rule: none

**Build:** Tactics genre, solo, MR, daylight look, no night/neon preset: none; 6 boards of 6 x 8 squares, about 0.6 m per square: gn-tactics-guard-ramp; limits: tactics 3 to 6 boards of 6 x 8; No time limit, null turn limit, 900 s content pacing: facts: no time limit; 3 hearts, 5 s per hit, hits shown at end: gn-tactics-race-leaderboard; Ranking by boards cleared then time, Monday reset outside game: gn-tactics-race-leaderboard; facts: ranking; Board 1 with 0 to 1 guard, rook, 2 to 3 targets: gn-tactics-guard-ramp; cs-guard-beat-fast-mr; Guard ramp 1, 1, 2, 2, 3, 4 across boards: gn-tactics-guard-ramp; Beat 3.5 s on every board, difficulty from counts not speed: rv-tactics-beat-is-thinking-time; cs-guard-beat-fast-mr; limits: guards 3 to 3.5 s; Capture order rises to 6 targets on last board: gn-build-tactics-around-ordered-captures-and-safe-squares; Tables and cracked squares as difficulty layers: gn-build-tactics-around-ordered-captures-and-safe-squares; limits: tables 0 to 4, cracks 0 to 4; Same boards for every player, computed from board number: limits: tactics same boards for all players; Leaderboard shown on a screen for the queue: gn-tactics-race-leaderboard; Rules card wording stating the engine's attack-square rule: facts: rules the player reads state engine rule; Guard kinds and patrol paths chosen by engine, story roles only in UI: limits: engine places pieces itself; Engine places pieces, so no fixed solutions or move limits: limits: engine places pieces itself
