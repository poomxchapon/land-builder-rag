## Options

### 1. Guard Rhythm Lab
- **Genre:** tactics
- **Pitch:** Five boards for the lecture projector. Each board adds one idea: a rook with one guard, then a bishop, then tables that block lines, then cracked squares, then a queen with the most targets. Guards sweep on a steady beat, so the room can spot the pattern and call the safe path.
- **Core loop:** Read where the guards will be on each beat, pick the next target in order, click a square, adapt. The class shouts moves, the lecturer decides and clicks. Finish all boards, then compare time and hits on the leaderboard.
- **Why it fits:** Settles 'guards patrol in a fixed rhythm' as a beat the whole room can count aloud. Same boards for every player, so students can compare lines later. Solo at the controls with 180 watching and calling.

### 2. Search Strategies Showdown
- **Genre:** tactics
- **Pitch:** Three to four boards that are the same kind of problem but reward different thinking: a no-guard board of targets in order for pure route planning, a board with tables that force detours, then a guard board where timing matters. The lecturer frames each as a search idea such as trying all paths versus pruning.
- **Core loop:** Class proposes lines, the lecturer tests one live, hits and mistakes show the cost of a bad branch, and the group backtracks and tries another. Shorter session with room for discussion between boards.
- **Why it fits:** Settles 'search algorithms' as a teaching frame on top of the puzzle rather than only a game. Differs from option 1 in goal structure (one demand per board, few guards) and in time: fewer boards, more talk, a 5 to 6 minute play with discussion.

### 3. Dash to the Portal (assumption test)
- **Genre:** runner
- **Pitch:** A short keyboard walk through ordered checkpoints with hazard circles, ending at a portal. Students call out which way to step around hazards.
- **Core loop:** Walk to each checkpoint in order, avoid hazard circles, reach the portal. A clean run takes under 45 seconds.
- **Why it fits:** Tests the assumption that the puzzle must be chess-like. It cannot deliver chess moves, a guard rhythm to reason about, or a fewest-moves ranking, so it is here to be compared, not picked.

Ruled out: battle (A sword fight has no board, no guard rhythm to reason about and no safe-path search, so it cannot carry the lecture's puzzle idea.)

## Pick

**Guard Rhythm Lab.** It keeps everything the lecturer asked for: chess-style pieces, guards on a fixed beat, boards solvable in 10 to 15 moves, a shared same-board leaderboard, and a clear 'aha' as the pattern emerges. Five boards fit the 8 minute slot (about 45 s to 2 min each on PC) and each adds one new idea.

Said to the creator: 1) The leaderboard cannot rank by fewest moves: it ranks by boards cleared, then by time, where each guard hit adds 5 s. Moves still show on screen, so students can compare their lines verbally, and every player gets the same boards. 2) The engine places pieces itself, so I cannot fix a board to be solved in exactly 10 to 15 moves or set a move limit. I will keep boards small in targets (2 to 4) so they land near that range, and we should confirm in a playtest. Also, on PC the boards are played with the mouse, which suits the projector.

## Prototype decisions

1. Look
- Dark, high-contrast board on a projector: light and dark squares with a large clear grid, big piece, numbered targets in bright gold, guard-attacked squares tinted red and shown one beat ahead so 180 people can read them from the back. Tables are chunky brown blocks. Cracked squares have visible white fracture lines. Large current-target number at the top of the screen.
2. Story beats (one line per board)
- Board 1, Rook: 'One guard, one rhythm. Count it out loud.'
- Board 2, Bishop: 'Diagonals only. The guard still keeps time.'
- Board 3, Rook with tables: 'Tables block the lines. Search around them.'
- Board 4, Bishop with cracks: 'Cracked floor. Some squares are gone for good.'
- Board 5, Queen: 'Everything at once. Most targets, most guards.'
3. Flow with times (guide for the 480 s slot, no engine limit)
- 0:00 rules card, 30 s: how the piece moves, ordered targets, guard beat.
- 0:30 Board 1, about 60 s: 2 targets, 1 guard.
- 1:30 Board 2, about 80 s: 3 targets, 1 guard.
- 2:50 Board 3, about 100 s: 4 targets, 2 guards, 2 tables.
- 4:30 Board 4, about 110 s: 4 targets, 2 guards, 2 tables, 3 cracks.
- 6:20 Board 5, about 90 s: 6 targets, 4 guards, 3 tables, 4 cracks.
- 7:50 Final time, hits, leaderboard.
All guards move every 3.5 s on every board (gentlest beat, easiest to count aloud). Difficulty rises with counts and piece, not speed.
4. Rules the player reads
- You are the chess piece. Click a square to move as that piece moves.
- Capture the numbered targets in order, 1, 2, 3 and so on.
- Tables block lines. Cracked squares cannot be entered.
- Guards step every 3.5 seconds. Never end a move on a square a guard attacks.
- Each hit costs 5 seconds and one of 3 hearts. The clock counts up and there is no time limit.
- Every player gets the same boards.
5. Scoring
- Ranking: boards cleared first, then time, with 5 s added per hit. Hits are shown at the end. The engine does not rank by move count; move count is shown on the board for class discussion only if the engine displays it, otherwise the lecturer counts on the projector.
6. Ending
- Win: all 5 boards cleared, show final time, hits and leaderboard rank.
- Loss: all 3 hearts gone, show the board reached. Nothing in the engine stops the run at 8 minutes, so the lecturer simply stops at the slot end and the screen shows boards cleared so far.
7. Playtest questions
- Does the one-beat-ahead red tint let the back row predict the next guard square?
- Do boards average 10 to 15 moves, and does the whole set fit in 8 minutes with shouting?
- Is 3.5 s enough time for the room to agree on a move without hearts being lost?
- Do students notice the guard pattern by board 2?

Said to the creator: The engine ranks by boards cleared, then time with 5 s added per hit, not by fewest moves as you asked. It shows hits and time, so students compare those. It also cannot fix a move count or exact squares, so 10 to 15 moves per board is a target I steer with target counts, not a guarantee; check it in a test run. The leaderboard is local to each downloaded copy, so students compare lines against their own copy, with the same five boards for everyone.

## Build plan

1. Game: genre tactics, solo, 1 player at once, PC with mouse (click a square), shown on the lecture projector. Title: Guard Rhythm Lab. No time limit, no turn limit. The 480 s slot is a content guide only.
2. Boards: 5 boards, each 6 x 8, same for every player. Piece, targets, guards, tables, cracks:
   - Board 1: rook, 2 targets, 1 guard, 0 tables, 0 cracks. Story: 'One guard, one rhythm. Count it out loud.'
   - Board 2: bishop, 3 targets, 1 guard, 0 tables, 0 cracks. Story: 'Diagonals only. The guard still keeps time.'
   - Board 3: rook, 4 targets, 2 guards, 2 tables, 0 cracks. Story: 'Tables block the lines. Search around them.'
   - Board 4: bishop, 4 targets, 2 guards, 2 tables, 3 cracks. Story: 'Cracked floor. Some squares are gone for good.'
   - Board 5: queen, 6 targets, 4 guards, 3 tables, 4 cracks. Story: 'Everything at once. Most targets, most guards.'
3. Totals: 5 units, 10 guards (hazards) across the set. Guard ramp 1, 1, 2, 2, 4.
4. Beat: every guard on every board steps every 3.5 s, the gentlest the engine allows. Difficulty rises through piece, target, guard, table and crack counts, never speed.
5. Look: dark high-contrast board, big grid, big piece, gold numbered targets, guard-attacked squares tinted red and shown one beat ahead, chunky brown tables, white fracture lines on cracks, large current-target number at the top.
6. Rules card (about 30 s): click a square to move as the piece moves; capture targets in order; tables block lines; cracked squares cannot be entered; never end a move on a guard-attacked square; each hit costs 5 s and 1 of 3 hearts; the clock counts up.
7. Flow guide: 0:00 rules card, 0:30 board 1 (about 60 s), 1:30 board 2 (about 80 s), 2:50 board 3 (about 100 s), 4:30 board 4 (about 110 s), 6:20 board 5 (about 90 s), 7:50 final time, hits and leaderboard.
8. Scoring: leaderboard ranks boards cleared first, then time with 5 s added per hit. Hits are shown at the end. Move count is not a ranking value.
9. Ending: win after all 5 boards, showing final time, hits and rank. Loss when all 3 hearts are gone, showing the board reached. The lecturer stops by hand at the slot end.
10. Playtest: can the back row read the one-beat-ahead tint; does the set fit 8 minutes with shouting; is 3.5 s enough for the room to agree; do students see the guard pattern by board 2.

Said to the creator: 1. The leaderboard cannot rank by fewest moves. The engine ranks by boards cleared, then time with 5 s added per hit, and shows hits at the end. If you want to compare move counts, count them on the projector during the lecture.
2. The engine builds and proves each board solvable from the counts, so I cannot fix square positions or guarantee 10 to 15 moves per board. Counts are set so the boards should land near that range, and the playtest will check it.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":10,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics genre with 5 boards for an 8 minute lecture slot: gn-tactics-board-count; One new piece or rule per board, with guards no faster than 3 s: pt-flow-tactics-8min; Each board raises one demand (guards, then tables, then cracked squares): pt-grade-challenge-axes-apart; Three options that differ on goal structure and time, one breaking the assumption: rv-options-list-more-than-you-keep; Threatened squares readable on the shared screen so the audience can follow and call moves: gn-turn-taking-tactics-time-trial; Leaderboard ranks by boards cleared then time, not fewest moves; moves cannot be fixed or limited: Engine limits: tactics; Solo play with the room watching and calling hints: rv-wish-play-together; Runner option excluded from pick because it has no chess moves or guard beat: Engine limits: runner

**Prototype:** Five boards, each adding one idea (rook, bishop, tables, cracks, queen): gn-build-tactics-around-ordered-captures-and; Difficulty from counts and piece, never a fast beat; all guards at 3.5 s: gn-tactics-hard-without-fast-beat; Board 1 has 1 guard (limit is 2) and board 5 uses the top of the ranges: cs-unsolvable-board; Boards are generated and proven solvable by the engine; no exact squares promised: gn-prove-tactics-boards-solvable; Threatened squares and current target large and readable for the audience: gn-turn-taking-tactics-time-trial; Leaderboard by boards cleared then time, 5 s per hit; told the creator it differs from fewest moves: gn-rank-progress-before-speed-and-make; Flow paced across 480 s with one new idea per board and no clock end: pt-flow-tactics-8min; Mouse clicks on PC, 3 hearts, no time limit, same boards for all: none

**Build:** Guard counts 1, 1, 2, 2, 4 with 1 guard on board 1: gn-tactics-guard-ramp; Beat 3.5 s on every board, no faster: gn-tactics-beat-by-audience; Beat kept inside the 1.5 to 3.5 s engine range, difficulty from counts: engine limits; Piece sequence rook, bishop, rook, bishop, queen, with one new idea per board and a story line each: gn-build-tactics-around-ordered-captures-and; No exact squares or move limits promised, engine proves solvability: gn-prove-tactics-boards-solvable; Difficulty expressed through counts and piece, not hand-placed traps: cs-unsolvable-board; Ranking by boards cleared then time plus 5 s per hit, not fewest moves: engine limits; No time limit, 480 s used only as a content guide: engine limits; Order of events: rules card, boards, final time and leaderboard: pt-flow-tactics-8min
