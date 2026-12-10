## Options

### 1. Weekly Ladder, Solo Timed Boards (PC tactics)
- **Genre:** tactics
- **Pitch:** Five boards of the same weekly set, each player solves alone at home with the mouse; the clock runs across all boards and each hit adds 5 s.
- **Core loop:** Read the board, plan the capture order of targets while guards step every 2 to 3 s, click squares to move, clear boards in order, post the result to the leaderboard.
- **Why it fits:** Tactics is the only genre built for chess-piece puzzles with guards on a beat; the leaderboard ranks boards cleared then time, matching the club's rule that most boards, then fewest moves, then fastest time decides. Solo play with results compared after each turn fits 30 players taking turns at a device-free home setup.

### 2. Fixed Board Set, Personal Clock Per Board
- **Genre:** tactics
- **Pitch:** Each board is its own 10-minute attempt; a board not solved in 10 minutes counts as unsolved and the player moves to the next.
- **Core loop:** Solve a board within its limit, then move to the next board in the week's set; the leaderboard records boards solved, moves, and time per board.
- **Why it fits:** Settles the creator's 10-minute limit by applying it per board rather than per run, which matches 'when it runs out the board counts as unsolved'. Uses the same tactics engine so every player gets identical boards.

### 3. Chapter Battle with Chess-Free Clock (break-the-assumption test)
- **Genre:** battle
- **Pitch:** A sword battle in chapters with one boss; tests whether a fighting game could carry the club's chess-puzzle purpose.
- **Core loop:** Clear enemies in each chapter, then fight the crowned boss; score by kills and speed.
- **Why it fits:** Included only to test the assumption that chess puzzles must be tactics. It does not serve the brief's chess purpose and is not picked.

Ruled out: runner (A walking course has no chess pieces or puzzle boards, so it cannot deliver the club's chess puzzle ladder.)

## Pick

**Weekly Ladder, Solo Timed Boards (PC tactics).** Tactics is the only genre that makes chess-piece puzzles with guards that move on a beat, and its leaderboard matches the club's ranking rule. The 600 s limit is kept for the whole play session, since a tactics run has no time limit of its own and the clock counts all boards.

Said to the creator: Each board's solving clock is 600 s per play session in this build; a board that is not solved in the time limit counts as unsolved. The engine's tactics mode has no time limit of its own, so the 10-minute cutoff is applied by the game as the session clock. The winner rule is most boards solved, then the run time from the leaderboard; the moves count is not ranked by the engine, so 'fewest moves' cannot be shown as a separate tiebreak.

## Prototype decisions

# Weekly Ladder: Solo Timed Boards (PC tactics)

## 1. Look
- 6 x 8 board in walnut and cream squares. Threatened squares get a soft brown-red tint. Target numbers in a plain serif.
- Palette: walnut, cream, slate grey, muted green for the clock.
- No flashes, no particles, no shake. Guards step with a short, calm slide.

## 2. Story beats (one line per board)
1. Rook, The Club Hall: an open hall where straight lines are the lesson.
2. Rook, The Back Corridor: three targets, two guards, one table to plan around.
3. Bishop, The Diagonal Gallery: diagonals only, and the first cracked square appears.
4. Knight, The Knight's Stair: jumps over guards, two cracked squares.
5. Queen, The Final Match: every line at once, the longest capture order, the most guards and cracks.

## 3. Flow with times (one weekly set, same boards for everyone)
- 0:00 Rules card, read once (about 30 s).
- 0:30 Board 1 (rook, 2 targets, 1 guard, 0 tables, 0 cracks).
- 1:30 Board 2 (rook, 3 targets, 2 guards, 1 table, 0 cracks).
- 3:00 Board 3 (bishop, 4 targets, 2 guards, 2 tables, 1 crack).
- 4:20 Board 4 (knight, 4 targets, 3 guards, 2 tables, 2 cracks).
- 6:00 Board 5 (queen, 6 targets, 4 guards, 4 tables, 4 cracks).
- About 8:30 Run ends on a clean finish. Plan: a clean run ends by about 510 s. Club staff stop any run still going at 600 s.

Guards step every 3.5 s on every board. Difficulty rises only through targets, guards, tables, cracks and the piece.

## 4. Rules the player reads
- Click a square with the mouse to move your piece.
- Capture the numbered targets in order, 1 then 2 then 3 and so on.
- Never finish a move on a square a guard can capture.
- Guards step every 3.5 seconds.
- The clock counts up across all five boards. Each hit adds 5 seconds.
- You have 3 hearts.

## 5. Scoring
- Ranking: boards cleared first, then total time including 5 s per hit.
- Result screen shows boards cleared, hit count and final time.
- The engine does not count moves. Fewest moves is not part of the ranking.

## 6. What happens at the end
- Finished run: result screen as above. The player posts the result to the club list.
- Stopped run (staff cut at 600 s): the screen shows boards cleared so far, the board reached and the time at the stop. It ranks by boards cleared, then time, like any other run, and is marked as stopped.
- Results are compared after each turn. The club reads the ladder at the Thursday meeting.

## 7. Playtest questions
- Can the youngest members read Board 1 and finish it within about a minute?
- Is 3.5 s per guard step enough planning time on Board 5 for the oldest members?
- Are the threatened squares clear on a shared screen without any effects?
- Does the 5 s hit penalty change how players choose their capture order?
- Do members understand that moves are not ranked, only boards and time?

Said to the creator: Your brief is a move-one-piece puzzle, so the game keeps that form. Two engine limits change the rules you asked for. First, the engine has no per-board or run timer: the clock counts up across all five boards, so the 10-minute cut is applied by staff at 600 s. The last board is planned to end by about 510 s, and a player stopped at 600 s sees their boards cleared, the board reached and the time, and that result ranks by boards cleared then time. Second, the engine does not count moves, so fewest moves is not part of the ranking; it ranks by boards cleared, then time with 5 seconds per hit, and shows the hit count. Each member plays alone on their own PC, and results are compared after each turn for the Thursday meeting.

## Build plan

1. Genre: tactics, PC mouse, solo turn-taking. Five boards, 6 x 8 squares, same weekly set for everyone.
2. Piece and counts per board:
   - Board 1 (Rook, The Club Hall): rook, 2 targets, 1 guard, 0 tables, 0 cracks.
   - Board 2 (Rook, The Back Corridor): rook, 3 targets, 2 guards, 1 table, 0 cracks.
   - Board 3 (Bishop, The Diagonal Gallery): bishop, 4 targets, 2 guards, 2 tables, 1 crack.
   - Board 4 (Knight, The Knight's Stair): knight, 4 targets, 3 guards, 2 tables, 2 cracks.
   - Board 5 (Queen, The Final Match): queen, 6 targets, 4 guards, 4 tables, 4 cracks.
3. Guard beat: 3.5 s on every board (within the 1.5 to 3.5 s engine range; it is the gentlest value, so difficulty comes from counts, not beat).
4. Hearts: 3. Hit penalty: 5 s added to the clock per hit.
5. Clock: counts up across all five boards, no engine time limit.
6. Ending: the run ends on a clean finish. Plan the last board to end by about 510 s. Staff stop any run still going at 600 s, outside the engine.
7. Result screen: boards cleared, hit count, final time. Moves are not shown or ranked.
8. Ranking: boards cleared first, then total time including 5 s per hit.
9. Stopped run: show boards cleared so far, the board reached and the time at the stop, marked as stopped. It ranks by boards cleared then time, like any other run.
10. Rules card (read once, about 30 s) states what the engine does: click a square to move; capture numbered targets in order; never end a move on a square a guard can capture; guards step every 3.5 s; clock counts up across all boards; each hit adds 5 s; 3 hearts.
11. Story lines: one line per board as in the approved prototype, used for mood only.
12. Visuals: walnut and cream squares, soft brown-red tint for threatened squares, plain serif target numbers, slate grey and muted green palette, no flashes, particles or shake, calm short slide for guard steps.
13. Results are posted by each player after their turn; the club reads the ladder at the Thursday meeting.
14. Playtest checks: Board 1 readable and finishable in about a minute; 3.5 s beat enough planning on Board 5; threatened squares clear on a shared screen; whether the 5 s penalty changes capture order; whether members understand moves are not ranked.

Said to the creator: This option is a tactics game: you move one chess piece across the boards while guards step on a beat, with no fighting and no walking course. The engine has no time limit, so the 600 s cut-off is done by club staff, and the last board is planned to end by about 510 s. A stopped run is shown as stopped and ranks by boards cleared, then time, like a clean run. The engine ranks by boards cleared then time with 5 s added per hit; it does not rank by moves, so the club's fewest-moves rule is not used. Moves are not shown on the result screen. The guard beat is the gentlest the engine allows (3.5 s), so the oldest members get the most planning time; difficulty rises through guards, targets, tables and cracks.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":12,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}

**Options:** Genre is tactics because the brief is chess puzzles with guards on a beat: gn-turn-taking-tactics-time-trial; Leaderboard ranks boards cleared then time, and each hit adds 5 s: gn-tactics-race-leaderboard; Five boards per weekly set, one new piece every two boards: gn-tactics-board-count; Same identical boards for all players, frozen set: pu-comp-same-course; Competition framed as best time with a visible leaderboard: un-word-competitive; Guard beat kept between 1.5 and 3.5 s, using the gentler end for early boards: tactics engine limits; Rule that the 600 s session limit is the only time cutoff: fact: one play lasts 600 s

**Prototype:** Five boards with a new piece on boards 1, 3, 4 and 5, rook repeated once for a gentle start: gn-build-tactics-around-ordered-captures-and; Board stories that match each piece's movement lesson: gn-build-tactics-around-ordered-captures-and; Introduce a new piece every two boards for pacing and the 8 minute flow shape: pt-flow-tactics-8min; Guards step every 3.5 s on all boards, the gentlest setting, so difficulty comes from layout: gn-tactics-hard-without-fast-beat; Board 5 uses the top of the limits: queen, 6 targets, 4 guards, 4 tables, 4 cracks: rv-tactics-beat-is-thinking-time; Difficulty grows through targets, tables and guards, not guard speed: gn-tactics-hard-without-fast-beat; Last board planned to end by about 510 s; stopped-run rule stated to the creator and to players: rv-stopped-from-outside; Ranking by boards cleared, then time, with 5 s added per hit and hits shown: gn-rank-progress-before-speed-and-make; Rules card states the engine's rule: hits add 5 s, 3 hearts, count-up clock: gn-tactics-race-leaderboard; Threatened squares and target numbers kept readable on a shared screen for spectators: gn-turn-taking-tactics-time-trial; No exact square positions written; engine places pieces: cs-unsolvable-board; Calm look with no flashy effects, as the club asked: none; Moves are not ranked because the engine does not count them: none

**Build:** Engine has no time limit; plan the last board to end by about 510 s and let staff stop runs at 600 s; say how stopped runs show and rank: rv-stopped-from-outside; Board difficulty set by counts of piece, targets, guards, tables and cracks, not by hand-placed squares: cs-unsolvable-board; Guard ramp 1, 2, 2, 3, 4 with board 1 at 1 guard: gn-tactics-guard-ramp; Five boards of ordered captures with guards on a beat and per-board story lines: gn-build-tactics-around-ordered-captures-and; Clock counts across all boards, 5 s per hit, 3 hearts, ranking by boards then time: gn-tactics-race-leaderboard; Solo turn-taking with results posted after each turn; no shared live screen race: gn-turn-taking-tactics-time-trial; Guard beat fixed at 3.5 s, the gentlest engine value: Engine limits: guard beat 1.5 to 3.5 s; Moves not ranked, because the engine ranks by boards then time: Facts: creator rule differs from engine ranking
