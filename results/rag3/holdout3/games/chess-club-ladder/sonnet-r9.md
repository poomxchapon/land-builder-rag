## Options

### 1. Weekly Ladder: Rook to Queen
- **Genre:** tactics
- **Pitch:** Six boards on 6 x 8 squares, the same for every member each week. The piece changes as the ladder climbs, from rook to knight to bishop to queen. Guards sweep on a steady beat, so each board is a chess problem with a clock that matters.
- **Core loop:** Read the board, plan the capture order, click squares with the mouse, avoid guard squares, clear the board. A hit adds 5 s and costs a heart. Post boards cleared and time at the Thursday meeting.
- **Why it fits:** Settles 'puzzle ladder' as rising boards inside one weekly set. Everyone solves identical boards at home on PC with a mouse. Plain staging suits older members and ranges from 900 to 2000 rated players. Boards cleared then time maps to the leaderboard.

### 2. Short Set: Three Deep Boards
- **Genre:** tactics
- **Pitch:** Only three boards a week, each harder than the last, with the hardest board using most guards, most targets and cracked squares. Fewer boards, more thinking per board.
- **Core loop:** Study each board before the first click, because hits cost 5 s and hearts. Solve the hardest board last, then compare lines with club mates at the meeting.
- **Why it fits:** Settles 'ladder' as depth rather than count. Suits juniors and busy members who want a 20 to 30 minute sitting. Same boards for all, so players can compare their lines.

### 3. Quiet Walk to the Portal
- **Genre:** runner
- **Pitch:** Breaking the assumption that it must be chess: a calm keyboard walk through ordered checkpoints, with hazard circles to dodge, ending at a portal. Same course for all members.
- **Core loop:** Walk with the keys to each checkpoint in order, avoid hazard circles, reach the portal. Score by checkpoints and hazard steps.
- **Why it fits:** Tests whether the club wants chess at all. It is not recommended: it drops chess pieces and puzzle solving, and a clean run takes about 41 s, so the 10 minute cutoff would never decide anything.

Ruled out: battle (A sword fight with a fixed boss is not a chess puzzle ladder and the club wants quiet, serious thinking with no flashy effects.)

## Pick

**Weekly Ladder: Rook to Queen.** It keeps the main wish: chess puzzles with guards that move on a beat, solved at home by each member on the same boards. Six boards with a new piece every two boards give a real ladder and fit a 10 minute sitting for strong players.

Said to the creator: Two things differ from your brief. 1) The engine has no time limit on tactics boards, so the 10 minute cap per board that makes an unsolved board cannot be built. The clock counts all boards together, each hit adds 5 s, and you have 3 hearts, so losing all hearts is how a board fails. 2) The leaderboard ranks by boards cleared, then by time with hit penalties. It cannot rank by fewest moves, and the engine cannot set a move limit. Results are compared after each turn, not live between computers, and the boards are the same for every member, so players can compare lines. Boards are played with the mouse, which suits your members. Do you want to keep that ranking, or add fewest hits as a tiebreak you read out by hand at the Thursday meeting?

## Prototype decisions

1. Look: plain wooden board, 6 x 8 squares, calm cream and green with dark piece shapes. No flashy effects, no screen shake, no loud sounds. The current target number and the squares guards attack are outlined in clear high-contrast colours. Large readable text for older members. Mouse only: click a square to move the piece.

2. Story beats (one short line per board, mood only):
- Board 1, Rook, warm-up: 2 targets, 1 guard, 0 tables, 0 cracks, beat 3.5 s. Open lines.
- Board 2, Rook: 3 targets, 2 guards, 1 table, 0 cracks, beat 3.5 s. Tables block lines.
- Board 3, Knight: 3 targets, 2 guards, 1 table, 1 crack, beat 3.0 s. Jump over trouble. Guards kept at 2 because the piece is new.
- Board 4, Bishop: 4 targets, 2 guards, 2 tables, 2 cracks, beat 3.0 s. One colour only, so plan the order.
- Board 5, Queen: 5 targets, 3 guards, 3 tables, 3 cracks, beat 3.0 s.
- Board 6, Queen, the summit: 6 targets, 4 guards, 4 tables, 4 cracks, beat 3.0 s. Top of the engine limits. Difficulty comes from layout, not speed.
 The engine places squares itself and proves each board solvable. Boards are the same for every member in a given week.

3. Flow with times (one attempt, 600 s):
- 0:00 rules card, 20 s read.
- 0:20 boards 1-2 (rook), about 1 min each.
- 2:30 boards 3-4 (knight, bishop), about 1.5 min each.
- 5:30 boards 5-6 (queen), about 1.5 min each.
- Aim to finish board 6 by about 8:30 (510 s) for a typical member, leaving a margin before 10:00.
- Final screen: boards cleared, hits, total time.

4. Rules the player reads: Move your piece like real chess. Capture the numbered targets in order. Never end a move on a square a guard attacks. Guards step every 3.5 s on boards 1-2 and every 3.0 s after. A hit costs a heart and adds 5 s. You have 3 hearts. The clock counts up on all boards. Same boards for everyone this week.

5. Scoring: the engine ranks by boards cleared, then total time with 5 s added per hit. The club's extra tiebreak of fewest moves is not counted by the engine; members count moves by hand if they want it used.

6. End: the engine has no time limit. A member who reaches 600 s stops playing and notes boards cleared and the clock shown. A stopped member's cleared boards count on the ladder if they post that note at Thursday, and the unfinished board counts as unsolved. A result is only recorded by the engine when the game ends.

7. Playtest questions: Can a 900-rated junior clear boards 1-3 inside 5 min? Can a 2000-rated player finish board 6 before 510 s without feeling rushed? Do older members read the attacked squares easily? Does the knight board feel fair with only 2 guards? Is the 3.0 s beat comfortable for planning?

Said to the creator: 1) The engine has no time limit and cannot cut a board off at 10 minutes, so I treat 600 s as one attempt and designed all six boards to finish by about 8.5 minutes. If you meant 10 minutes per board, the set would be much easier, so please tell me. A member who hits the limit stops and notes their cleared boards and clock, and that note counts for the ranking. 2) The engine ranks by boards cleared, then time (5 s added per hit). It does not count moves, so your fewest moves tiebreak must be done by hand, and the engine will show boards, hits and time. Difficulty rises with more guards, targets, cracks and tables and a harder piece, with a 3.0 to 3.5 s beat.

## Build plan

1. Game: Weekly Ladder, genre tactics, 6 boards of 6 x 8 squares, 1 player at the controls on their own PC at home, mouse only (click a square). Same boards for every member each week (engine computes boards from their number). 3 hearts. Each hit costs a heart and adds 5 s.
2. Plan numbers: units 6, hazards 14 (guards 1+2+2+2+3+4), time_limit_s 600 (stop rule only, the engine does not enforce it), turn_limit_s null, players_at_once 1.
3. Board 1: Rook, 2 targets, 1 guard, 0 tables, 0 cracks, beat 3.5 s. Line: Open lines.
4. Board 2: Rook, 3 targets, 2 guards, 1 table, 0 cracks, beat 3.5 s. Line: Tables block lines.
5. Board 3: Knight, 3 targets, 2 guards, 1 table, 1 crack, beat 3.0 s. Line: Jump over trouble.
6. Board 4: Bishop, 4 targets, 2 guards, 2 tables, 2 cracks, beat 3.0 s. Line: One colour only, plan the order.
7. Board 5: Queen, 5 targets, 3 guards, 3 tables, 3 cracks, beat 3.0 s.
8. Board 6 (summit): Queen, 6 targets, 4 guards, 4 tables, 4 cracks, beat 3.0 s. Top of engine limits for targets, guards, tables, cracks; difficulty comes from counts and layout, not a faster beat. No beat is outside 1.5 to 3.5 s.
9. Flow: 0:00 rules card (20 s). 0:20 boards 1-2 (about 60 s each). 2:30 boards 3-4 (about 90 s each). 5:30 boards 5-6 (about 90 s each). Typical member finishes board 6 by about 8:30 (510 s), leaving 90 s margin before the 600 s stop. Final screen: boards cleared, hits, total time.
10. Look: plain wooden board, cream and green, dark piece shapes, large readable text, current target number and guard-attacked squares outlined in high-contrast colours. No screen shake, no flashy effects, no loud sounds.
11. Rules card text: Move your piece like real chess. Capture the numbered targets in order. Never end a move on a square a guard attacks. Guards step every 3.5 s on boards 1-2 and every 3.0 s after. A hit costs a heart and adds 5 s. You have 3 hearts. The clock counts up on all boards. Same boards for everyone this week. Add: If your clock reaches 10:00, stop and write down boards cleared, hits and the clock.
12. Ranking: the engine ranks boards cleared, then total time with 5 s added per hit. Fewest moves is not counted by the engine; members who want it count moves by hand and post it with the result.
13. Stopped player: at 600 s the member stops playing. The engine records a result only when the game ends, so nothing is saved. Their cleared boards count on the ladder if they post their note (boards cleared, hits, clock shown) at the Thursday meeting; the unfinished board counts as unsolved. The club reads these notes by hand.
14. Playtest: 900-rated junior clears boards 1-3 inside 5 min; 2000-rated finishes board 6 before 510 s without feeling rushed; attacked squares readable for older members; knight board fair with 2 guards; 3.0 s beat comfortable.

Said to the creator: 1. The engine has no time limit, so it cannot end a board or a go at 10 minutes or mark a board unsolved. I built 600 s as one cutoff for the whole attempt of 6 boards (not per board), with board 6 aimed to end by about 510 s. A member who reaches 10:00 stops by hand and posts boards cleared, hits and clock at Thursday; the engine saves nothing for them, so the club must accept that note.
2. The engine ranks boards cleared, then time with 5 s added per hit. It does not count moves, so your tiebreak of fewest moves is done by hand and the order differs from your 'moves then time'. Also, each member plays on their own PC as you said, so results are compared at the Thursday meeting, not on a live leaderboard.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":14,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics as the main genre with six boards and rising pieces: [gn-tactics-board-count]; Same boards for every member each week, fair comparison: [pu-comp-same-course]; Leaderboard by boards cleared then time, hits add 5 s, 3 hearts, no time limit: [gn-tactics-race-leaderboard]; Three options chosen to differ on goal structure, board count and genre: [rv-options-list-more-than-you-keep]; Plain staging, no custom effects promised: [th-juice-is-fixed]; Runner option used as the assumption breaker, with 41 s clean run noted: [un-word-competitive]; Boards played by mouse on PC, no per-board timer, no move ranking: none

**Prototype:** Six boards, piece changes rook, knight, bishop, queen, new piece every board or two: gn-tactics-change-piece; Hardest board uses top limits (4 guards, 6 targets, 4 cracks, 4 tables) instead of a faster beat; beat kept at 3.0 to 3.5 s: rv-tactics-beat-is-thinking-time; Boards described by feeling and counts, no exact squares, engine proves solvable: gn-tactics-code-places; Board 1 has 1 guard, within the limit of 2: cs-unsolvable-board; Last board planned to end by about 510 s; stopped player note counts, unsolved board stays unsolved: rv-stopped-from-outside; Ordered captures with guards and story lines per board: gn-build-tactics-around-ordered-captures-and; Flow introduces a new piece or rule every one to two boards: pt-flow-tactics-8min; Attacked squares and current target shown clearly, plain calm look: gn-turn-taking-tactics-time-trial; Engine ranking by boards cleared then time, moves tiebreak by hand: none

**Build:** Treat 600 s as a stop rule for the whole attempt, finish board 6 by about 510 s, stopped members post a note by hand: rv-stopped-from-outside; Guards ramp 1, 2, 2, 2, 3, 4 with board 1 at 1 guard: gn-tactics-guard-ramp; Counts for targets, tables, cracks and piece order rook, rook, knight, bishop, queen, queen; difficulty from counts not exact squares: cs-unsolvable-board; Short story line per board reinforcing the piece lesson, ordered captures and safe squares: gn-build-tactics-around-ordered-captures-and; Beat 3.5 s on boards 1-2 and 3.0 s after, inside 1.5 to 3.5 s; summit uses max counts, not a faster beat: engine limits; Ranking by boards cleared then time plus 5 s per hit; moves tiebreak is manual: engine limits; Solo play on own PC with mouse only, results compared at Thursday meeting: engine limits
