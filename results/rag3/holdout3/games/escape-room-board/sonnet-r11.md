## Options

### 1. The Vault Grid: five boards, one hands, everyone calls the moves
- **Genre:** tactics
- **Pitch:** A fake bank terminal shows five 6 x 8 boards. The player moves a piece to capture the vault locks in order while guards sweep squares on a beat. Pieces rise from rook to bishop to knight to queen. Board 1 has 1 guard and 3 targets, and the last board has 4 guards, 6 targets and 4 cracked squares. Guards step every 3 s on the first boards and every 2 s on the last. Everyone else reads the shared screen and calls the moves.
- **Core loop:** Read the guard sweep, pick a line, capture the next target in order, avoid threatened squares (each hit adds 5 s), clear the board, move to a harder one. Finish all five boards for the final time.
- **Why it fits:** Settles 'guards that step in time' as a fixed beat with a plan-ahead puzzle, which gives the tense safe-cracking feel. Five boards at about 2 minutes each fits the 12-minute target. Same boards for every group, so finish time is a fair wall-of-fame score. Helpers can follow the threatened squares without playing.

### 2. Shift Change: four boards, the keyboard passes on each board
- **Genre:** tactics
- **Pitch:** Same chess-and-guards puzzle but shorter: four boards (rook, bishop, knight, queen), with the group agreeing that a different member takes the controls for each board. Guards step every 2.5 s, and the last board holds 3 guards and 5 targets.
- **Core loop:** One member plays a board while the others advise, then the seat changes. Hits cost 5 s each, and the total time is the group's score.
- **Why it fits:** Settles 'one person at the keyboard' as a rotation so all 2 to 6 players get a turn, and keeps the run near 8 to 10 minutes, which leaves slack before the minute-15 hint. It differs from option 1 in board count and in how the group shares the controls.

### 3. Guard Corridor: a walk past patrol rings (tests the chess assumption)
- **Genre:** runner
- **Pitch:** Drop chess entirely: the player walks 10 checkpoints through the bank's corridors, labelled as places passed, while red alarm rings (up to 12) send them back. It ends at a portal marked as the vault door.
- **Core loop:** Walk to each checkpoint in order, step around the hazard rings, reach the portal. A clean run takes about 41 s at most.
- **Why it fits:** Settles 'guards that step in time' as hazard rings that stay put, and the arrow-key and Enter terminal fits a walking game. But it drops the chess puzzle the creator wants and is far too short for 12 minutes, so it is there to test the assumption, not to be picked.

Ruled out: battle (The creator wants a chess-piece puzzle with guards stepping in time, not a sword fight, and battle also needs mouse aiming.)

## Pick

**The Vault Grid: five boards, one hands, everyone calls the moves.** It keeps the main wish, a chess-piece puzzle with guards moving on a beat, and five boards fill the 12 minutes. Helpers can read the shared screen and call moves, which suits groups of 2 to 6.

Said to the creator: Two things to know. 1) On PC the tactics boards are played by clicking squares with the mouse, not with arrow keys and Enter, so the terminal needs a mouse or trackpad hidden in the prop; a runner would take keys but cannot be a chess puzzle. 2) The game cannot show your own code for the next lock, and it has no time limit or hint timer. The end screen shows boards cleared and the time, with 5 s added per guard hit, and the leaderboard ranks by boards cleared first and then time, so your host should give the code when the group finishes and give the minute-15 hint by hand.

## Prototype decisions

1. Look: a fake bank terminal, green text on dark steel. Five 6 x 8 boards, each titled as a vault door. Threatened squares glow red and the current target number is large, so helpers can read the shared screen and call moves. The player clicks a square with a mouse or trackball built into the terminal.

2. Story beats: each board has one short line. B1 'Find the first lock', B2 'The guards learned your line', B3 'Tight corridors', B4 'Cracked floor, faster patrol', B5 'The main vault'.

3. Flow with times (play mode together, 1 player at the controls, 5 boards):
- Rules card, about 30 s, not counted in the board times.
- B1 rook, 3 targets, 1 guard, 0 tables, 0 cracks, beat 3 s. About 70 s.
- B2 bishop, 4 targets, 2 guards, 1 table, 1 crack, beat 3 s. About 100 s.
- B3 knight, 4 targets, 2 guards, 2 tables, 2 cracks, beat 3 s. About 130 s.
- B4 knight, 5 targets, 3 guards, 1 table, 3 cracks, beat 2.5 s. About 140 s.
- B5 queen, 6 targets, 4 guards, 1 table, 4 cracks, beat 2 s. About 150 s.
- Planned finish about 590 s, so the last board ends by about 610 s. Slower groups can still use the 720 s the creator expects. The host hint at minute 15 is the host's job.
- Final screen: total time, hits, boards cleared.

4. Rules the player reads: You are one chess piece and move only as that piece moves. Capture the numbered targets in order. Guards step on a beat and attack squares. Do not end a move on a threatened square. Tables block lines. Cracked squares are part of the board. You have 3 hearts. Every hit adds 5 s. The clock counts up and there is no time limit. Every group gets the same boards.

5. Scoring: the engine ranks by boards cleared, then by time, with 5 s added per hit. Hits are shown at the end. Finishing all five boards gives the final time that goes on the wall of fame.

6. If a group is stopped: the engine cannot end the run, so the host stops it. The group sees the board they were on with the clock still showing. A result is posted only when the game ends, so a stopped run does not count in the engine ranking. The host must decide by hand whether it counts for the wall of fame.

7. Playtest questions: Does an average group of 2 to 6 finish all five boards in about 10 to 12 min? Do helpers read the red squares and call moves without touching the screen? Do people at the keyboard get stuck on the knight boards? Is the step from the 3 s beat to the 2 s beat tense but fair? Does the host know when to give the hint?

Said to the creator: 1) This is a chess-piece puzzle with guards on a beat, as you asked, but on PC the engine plays by clicking squares with a mouse, not the arrow keys and Enter, so the terminal needs a mouse or trackball built in. 2) The engine has no time limit and no code reveal: it ends on the final screen with total time and hits, so the host or the terminal frame must show the lock code. The engine ranks by boards cleared then time, with 5 s per hit, and a group stopped at 720 s or 60 minutes posts no result, so you need your own rule for the wall of fame.

## Build plan

1. Game: genre tactics, title The Vault Grid, play mode together, 1 player at the controls. plan.units 5, plan.hazards 0, plan.time_limit_s null, plan.turn_limit_s null, players_at_once 1.
2. Look: fake bank terminal, green text on dark steel. Each board is titled as a vault door. Threatened squares glow red. The current target number is shown large so helpers can read it from the shared screen.
3. Input: the player clicks a square with the terminal's mouse or trackball. The engine does not take arrow keys and Enter on PC.
4. Board 1: rook, 3 targets, 1 guard, 0 tables, 0 cracks, beat 3 s. Line: Find the first lock. About 70 s.
5. Board 2: bishop, 4 targets, 2 guards, 1 table, 1 crack, beat 3 s. Line: The guards learned your line. About 100 s.
6. Board 3: knight, 4 targets, 2 guards, 2 tables, 2 cracks, beat 3 s. Line: Tight corridors. About 130 s.
7. Board 4: knight, 5 targets, 3 guards, 1 table, 3 cracks, beat 2.5 s. Line: Cracked floor, faster patrol. About 140 s.
8. Board 5: queen, 6 targets, 4 guards, 1 table, 4 cracks, beat 2 s. Line: The main vault. About 150 s.
9. Flow: rules card (about 30 s, before the clock), boards 1 to 5, final screen with total time, hits and boards cleared. Planned finish about 590 s, last board ends by about 610 s, and slower groups still fit inside 720 s.
10. Rules shown to players: you are one chess piece and move only as it moves. Capture the numbered targets in order. Guards step on a beat and attack squares. Do not end a move on a threatened square. Tables block lines. Cracked squares are part of the board. You have 3 hearts. Each hit adds 5 s. The clock counts up and there is no time limit. Every group gets the same boards.
11. Scoring: the engine ranks by boards cleared, then time with 5 s added per hit. A full clear of all five boards gives the time for the wall of fame.
12. Stopped runs: the engine cannot end a run at 720 s or 15 min. If the host stops a group, they see their current board with the clock still showing, no result is posted, and the host decides by hand whether it counts for the wall of fame. The hint at minute 15 is the host's job.
13. Difficulty comes only from counts and piece choice (guards 1,2,2,3,4; targets 3,4,4,5,6; pieces rook, bishop, knight, knight, queen). No exact squares or forced solutions are specified.

Said to the creator: Two things differ from what you asked. 1) The PC version is played by clicking squares, not with arrow keys and Enter, so the terminal needs a mouse or trackball. The game also cannot show your lock code itself: after the final screen (total time, hits, boards cleared) your host or room must reveal the code. 2) The game has no time limit and cannot stop at 15 or 60 minutes. I planned the last board to end by about 610 s so a normal group finishes first. If a group is stopped, the game posts no result and shows only their current board, so you decide by hand whether that run counts on the wall of fame. The engine ranks by boards cleared, then time with 5 s per hit, which matches total time for groups that finish all five boards.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Offered several shapes and kept three that differ on genre, play style and time: rv-options-list-more-than-you-keep; Chose tactics with 6 x 8 boards, shared-screen readability and a clear score for friends: gn-turn-taking-tactics-time-trial; Chose 5 boards for the 12-minute play and 4 boards for the rotation option: gn-tactics-board-count; Ramped pieces and guards across boards with the first board at 1 guard: pt-flow-tactics-8min; Guard beats kept within 1.5 to 3.5 s, with the hardest board using more guards, targets and cracked squares: none; Told the creator that tactics is mouse-only on PC and has no time limit or custom code screen: none; Runner option kept to 41 s and 12 hazards and labelled as places passed: st-escape

**Prototype:** Five boards with rook, bishop, knight, knight, queen, rising counts of targets, guards, tables and cracks: gn-build-tactics-around-ordered-captures-and; Piece changes and new elements per board instead of one piece throughout, last board hardest, beat 3 s then 2.5 s then 2 s inside 1.5 to 3.5 s: pt-flow-tactics-8min; Board 1 has 1 guard (at most 2 allowed) and the last board uses the top of the ranges: 4 guards, 6 targets, 4 cracks, queen: cs-unsolvable-board; Plan the last board to end by about 610 s and say what a stopped group sees and whether the result counts: rv-stopped-from-outside; Shared screen with large current target and red threatened squares so helpers can call moves: gn-turn-taking-tactics-time-trial; Targets captured in order serve as the vault locks, with no bag or free-order collecting: cs-inventory-wish; Mouse input and no code reveal or time limit stated plainly because the engine allows only these; plan numbers units 5, hazards 0, no time limits: engine limits

**Build:** Guards ramp 1,2,2,3,4 with 1 guard on board 1: gn-tactics-guard-ramp; Difficulty through counts and piece choice, no exact squares: cs-unsolvable-board; Last board ends by about 610 s, stopped runs post no result, host decides: rv-stopped-from-outside; Flow order: rules card, simple piece, new piece with cracks, strongest piece with quicker beat, final time: pt-flow-tactics-8min; Targets captured in order act as the locks to crack: cs-inventory-wish; Mouse click input, no arrow keys, no code reveal in game: none; Beats 3, 2.5 and 2 s kept inside 1.5 to 3.5 s; 5 boards, plan fields set to 5, 0, null, null, 1: none
