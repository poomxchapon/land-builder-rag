## Options

### 1. The Vault Terminal: Captain and Crew
- **Genre:** tactics
- **Pitch:** Five boards of a bank vault security grid. One player at the terminal moves a piece to capture the locks in order while guards sweep squares on a beat. The crew reads the screen and calls the line. The pieces rise from rook to knight to bishop to queen, so each board asks for something new.
- **Core loop:** Look at the threatened squares, agree a route as a group, capture the next target in order, dodge the guard sweep, clear the board and move on. Total time, with 5 s added per hit, goes on the wall of fame.
- **Why it fits:** It settles 'guards that step in time' as the engine's guard beat, 2.5 to 3.5 s early and 2 s on the last board. It settles 'solve' as clearing 5 boards in about 12 minutes. A single captain with a crew matches one keyboard and 2 to 6 helpers. The last board is the hardest: queen, 4 guards, 6 targets, cracked squares.

### 2. The Vault Terminal: Relay of Hands
- **Genre:** tactics
- **Pitch:** Six shorter boards with one piece per pair of boards, and the keyboard passes to a new teammate after every board. Everyone in the group gets a board, and the tension comes from handing over mid-heist.
- **Core loop:** Read the board together, the current player makes the moves, clear it, hand over the seat, and repeat through all six boards. The final time counts for the whole group.
- **Why it fits:** It settles 'one person at the keyboard and the others helping' as a rotation, so nobody just watches. It differs from the first option in play style and in board structure: six boards, a new piece every 2 boards, and a lighter start so mixed ages can join in. Board 6 takes the top of the ranges.

### 3. The Vault Corridor Dash
- **Genre:** runner
- **Pitch:** A walk through the vault's laser corridor: ordered checkpoints named for places passed, red alarm rings that send you back, and a portal that is the way out. It breaks the assumption that the stage must be a chess puzzle.
- **Core loop:** Walk to each checkpoint in order with the arrow-style keys, avoid the red rings, reach the portal. A run lasts about 40 s, so the group would replay it.
- **Why it fits:** It settles 'tense, like cracking a safe' as an escape with a closing threat. It is a test of the brief and is not meant to be picked: it drops the chess-piece puzzle and the guards on a beat, and a clean run is far shorter than 12 minutes.

Ruled out: battle (The creator wants a chess-piece puzzle with guards that step in time, and a sword fight does not give that. It also needs the mouse and WASD.)

## Pick

**The Vault Terminal: Captain and Crew.** It keeps what the creator asked for: chess-style pieces, guards that step in time, a puzzle the whole group can solve together, and a total time for the wall of fame. Five boards fit about 12 minutes for a group that talks things through.

Said to the creator: Two things to know. 1) The tactics game on PC is played by clicking squares with the mouse, not with the arrow keys and Enter, so the fake bank terminal needs a mouse or trackball (it can be hidden in the prop). If you need arrow keys only, tactics cannot do that. 2) Tactics has no time limit, and 12 minutes is only the target length, so your host's hint at minute 15 and the 60-minute room end stay outside the game. The wall of fame ranks by boards cleared and then by time, with 5 s added per hit, which is close to your total escape time. The game does not know your code for the next lock, so your host or room system has to reveal it when the group finishes.

## Prototype decisions

## The Vault Terminal: Captain and Crew

1. **Look.** A fake bank terminal screen: dark green glass, amber grid lines, the 6 x 8 board in the middle. The current target is a big glowing number. Squares a guard threatens are shaded red so the whole crew can read them from across the room. Each board has a one-line story.

2. **Story beats.** Board 1 'Slip past the night desk' (rook). Board 2 'Cross the lobby floor' (knight). Board 3 'Down the cable shaft' (bishop). Board 4 'Through the deposit hall' (bishop, more guards and cracks). Board 5 'The vault door' (queen, the climax). The targets are the locks, captured in number order.

3. **Flow with times.** 0:00 rules card. 0:20 board 1. 1:30 board 2. 3:30 board 3. 5:30 board 4. 7:45 board 5. About 10:10 final screen. This is under the 12 minutes you asked for on purpose, so a slower group still finishes well before the 15-minute hint and the 60-minute end of the room.

4. **Board counts (the engine builds and proves each board solvable).**
- Board 1: rook, 3 targets, 1 guard, 0 tables, 0 cracks, beat 3.5 s.
- Board 2: knight, 3 targets, 2 guards, 1 table, 1 crack, beat 3.2 s.
- Board 3: bishop, 4 targets, 3 guards, 2 tables, 2 cracks, beat 3.0 s.
- Board 4: bishop, 5 targets, 3 guards, 2 tables, 3 cracks, beat 2.5 s.
- Board 5: queen, 6 targets, 4 guards, 2 tables, 4 cracks, beat 2.0 s.

5. **Rules the player reads.** You are one chess piece and move as it really moves. Capture the numbered targets in order. Never end a move on a square a guard attacks. Guards step on a beat. Each hit adds 5 s to your time. You have 3 hearts. Everyone sees the same boards, so groups can compare lines.

6. **Scoring.** The engine ranks by boards cleared first, then total time, with 5 s added per hit. Hits are shown at the end.

7. **End.** After board 5 the final screen shows boards cleared, time and hits. The engine has no time limit and cannot end the game by itself. If the room or host stops a group early, the screen just stops mid-board, no result is posted, and the host must decide by hand whether that run counts on the wall of fame.

8. **Playtest questions.** Does a group of mixed ages finish by about 10 minutes? Do the crew read the red squares from where they stand? Does board 4 feel like a step up or a repeat of board 3? Does the captain swap happen naturally, or does one person hog the mouse?

Said to the creator: Three things differ from your brief. 1) On PC this game is played by clicking squares with the mouse, not the arrow keys and Enter, so the fake terminal needs a mouse or touchscreen for the captain. 2) The tool cannot reveal a lock code or talk to your room; the final screen shows boards cleared and time, and your host must give the code when they see it. 3) The engine has no time limit and cannot stop at 720 s, 15 min or 60 min, and it ranks by boards cleared, then time with 5 s per hit. I planned the last board to end near 10 minutes. A stopped group posts no result, so your host must decide by hand whether their run counts for the wall of fame.

## Build plan

1. Game: tactics, 5 boards of 6 x 8, one player at the controls (together mode, 1 at once), PC built into the terminal. Play is by mouse click on a square, not arrow keys.
2. Look: dark green glass, amber grid, the current target as a big glowing number, guard-attacked squares shaded red, one-line story per board. Everyone sees the same boards.
3. Board 1 'Slip past the night desk': rook, 3 targets, 1 guard, 0 tables, 0 cracks, beat 3.5 s.
4. Board 2 'Cross the lobby floor': knight, 3 targets, 2 guards, 1 table, 1 crack, beat 3.2 s.
5. Board 3 'Down the cable shaft': bishop, 4 targets, 3 guards, 2 tables, 2 cracks, beat 3.0 s.
6. Board 4 'Through the deposit hall': bishop, 5 targets, 3 guards, 2 tables, 3 cracks, beat 2.5 s.
7. Board 5 'The vault door': queen, 6 targets, 4 guards, 2 tables, 4 cracks, beat 2.0 s. Hardest board by piece, targets, guards and cracks, not by a shorter beat than the range allows.
8. Targets are the locks, captured in number order. No free-order collecting.
9. Rules the player reads: you are one chess piece and move as it really moves. Click a square to move. Capture the numbered targets in order. Never end a move on a square a guard attacks. Guards step on a beat. Each hit adds 5 s. You have 3 hearts.
10. Flow: 0:00 rules card, 0:20 board 1, 1:30 board 2, 3:30 board 3, 5:30 board 4, 7:45 board 5, last board done by about 10:10 (610 s). Host hint at 15:00 is the host's job. The room ends at 60:00.
11. Scoring: engine ranks by boards cleared, then time, with 5 s added per hit. Final screen shows boards cleared, time and hits.
12. Stopped run: the engine has no time limit and cannot end the game. If the host stops a group, the screen stays mid-board, no result is posted, and the host decides by hand whether the run counts.
13. Playtest: mixed-age group finishes by about 10 minutes; red squares readable from across the room; board 4 feels like a step up from board 3; the captain swap happens naturally with one mouse.

Said to the creator: 1. Two things differ from what you asked: on PC the engine plays boards by mouse click, not arrow keys and Enter, so the terminal needs a mouse, trackball or touchscreen; and the engine cannot reveal a code, its final screen only shows boards cleared, time and hits, so your host or lock should release the code when the group shows that screen. 2. Your wall of fame uses total escape time, while the engine ranks boards cleared first, then time with 5 s per hit. The build is planned to end by about 10:10, well before the 15 minute hint. If a group is stopped, the screen just stops, no result is posted, and your host decides whether that run counts.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":13,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics as the genre for the pick and for two options: gn-turn-taking-tactics-time-trial; 5 boards for the pick and 6 for the relay option, based on a 12 minute PC session: gn-tactics-board-count; Piece order from rook to queen, with a new piece every 2 boards: pt-flow-tactics-8min; Hardest board last using the top of the engine ranges, with guard beats within 1.5 to 3.5 s: [Engine limits: tactics]; Mouse-only note and no time limit for tactics: [Engine limits: tactics]; Three options listed from more candidate shapes, with one that breaks the assumption: rv-options-list-more-than-you-keep; Runner option framed as an escape with places passed and alarm rings: st-escape; Runner turn of about 40 s, far below 12 minutes: [Facts: runner on PC]; Battle ruled out because it does not fit the chess-piece guard puzzle: none

**Prototype:** Five boards rising from rook to knight to bishop to queen: gn-build-tactics-around-ordered-captures-and; Beats from 3.5 s down to 2.0 s, hardest board uses most guards, targets and cracks: cs-unsolvable-board; Last board planned to end near 610 s and stopped-group rule stated: rv-stopped-from-outside; Heist story line per board, locks as targets: gn-tactics-story-wrap; Red threatened squares and big current target for the watching crew: gn-turn-taking-tactics-time-trial; One new piece or step up per board, order of events only: pt-flow-tactics-8min; Targets as locks captured in order: cs-inventory-wish; Mouse play on PC, counts inside engine ranges, board 1 has 1 guard: none

**Build:** Board counts and guard ramp 1,2,3,3,4 with beats 3.5 to 2.0 s: gn-tactics-guard-ramp; Difficulty raised by counts and piece, no exact squares or trick boards: cs-unsolvable-board; Last board ends by about 610 s and stopped runs are decided by the host: rv-stopped-from-outside; Targets are locks captured in number order: cs-inventory-wish; Readable red squares and big target number for the crew, one captain at a time: gn-turn-taking-tactics-time-trial; Mouse input, no code reveal in engine, ranking by boards then time with 5 s per hit, beat range 1.5 to 3.5 s: none
