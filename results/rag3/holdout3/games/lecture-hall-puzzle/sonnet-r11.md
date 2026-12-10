## Options

### 1. Four pieces, one new demand each
- **Genre:** tactics
- **Pitch:** Four boards. Each board brings a different chess piece and raises one demand: first more targets, then guards, then tables that block lines, then cracked squares. Guards sweep on a beat the class can count aloud, and the lecturer plays live while students call moves.
- **Core loop:** Read the board, call out a capture order, click the squares, watch the guards step on the beat, adjust the path. A clear rhythm in the guards gives the 'aha' moment. Board 1 is a rook with 2 targets and 1 guard at 3.5 s. Board 2 is a bishop with 3 targets and 2 guards at 3 s. Board 3 is a knight with 4 targets, 2 tables and 1 guard at 3 s. Board 4 is a queen with 5 targets, 3 tables, 2 cracked squares and 2 guards at 2.5 s. Assumed one full run is about 7 minutes in the 8 minute slot.
- **Why it fits:** It settles 'small board': the 6 x 8 board with 4 boards fits the 8 minute event. It settles 'solve the safe path': students reason about the order and the guard rhythm. A different piece and demand on every board keeps each board new, and the fixed boards let students compare lines afterwards. Watch-and-call is the real way for 180 people to take part.

### 2. Rhythm only, three boards
- **Genre:** tactics
- **Pitch:** Three short boards where the guards are the whole puzzle. No tables, no cracked squares. Each board adds one guard, and the target count grows from 2 to 4. It is a quick opener that leaves time for the lecturer to explain the search idea afterwards.
- **Core loop:** Watch two or three guard beats, name the pattern, plan the capture order, click through. Board 1 is a knight with 2 targets and 1 guard at 3.5 s. Board 2 is a bishop with 3 targets and 2 guards at 3 s. Board 3 is a queen with 4 targets and 3 guards at 2.5 s. Assumed one run is about 4 minutes, so there is time to replay a board and discuss.
- **Why it fits:** It settles 'guards patrol in a fixed rhythm' as the one central idea, which is the 'aha' the lecturer wants. It differs from option 1 in board count, goal structure and time, and it suits a slow, shouted-out, discuss-as-you-go lecture.

### 3. Static search, no guards (assumption test)
- **Genre:** tactics
- **Pitch:** Five boards with no guards at all. Difficulty comes from tables blocking lines and cracked squares, so the puzzle becomes pure path search. Students then download it and race on their own copies against a leaderboard.
- **Core loop:** Study a frozen board, search for the capture order that avoids blocked lines, click through. Boards use a rook, bishop, knight, queen and then a knight again, with targets rising from 2 to 6 and tables from 0 to 4. Assumed one run is about 8 minutes, so the lecture would use only the first 3 boards live.
- **Why it fits:** It tests the assumption that guards are needed for the lesson, since a search without time pressure is closer to textbook search. It settles 'compare afterwards' by making the home race the main use. It is probably too long for the 8 minute slot and loses the guard rhythm the creator asked for, so it is not recommended.

Ruled out: battle (The creator wants a thinking puzzle with chess-like pieces and guard patterns, not sword fighting.); runner (The creator wants a board puzzle where students reason about a safe path, not a walk through checkpoints.)

## Pick

**Four pieces, one new demand each.** It keeps everything the creator asked for: chess-like pieces, guards on a fixed beat, a small board and a live solve with calls from the room. It fits the 480 s event with a run of about 7 minutes. It also gives each board a new demand, so the lecture does not repeat itself.

Said to the creator: Two points. 1) The leaderboard cannot rank by fewest moves. It ranks by boards cleared, then by total time, and each guard hit adds 5 seconds. Moves are not counted, so students who clear the same boards will be separated by time and hits, not by move count. 2) The engine places the pieces and cannot fix a solution length, so I cannot guarantee boards that solve in 10 to 15 moves. Please test the boards once before the lecture. All players get the same boards, so students can compare lines. On the projector you play by clicking squares with the mouse.

## Prototype decisions

## Prototype: Four boards, four pieces

1. **Look**
- Projector-friendly: dark slate board, high contrast squares, big numbered targets (1, 2, 3...) in warm yellow, guards in bold red with their attacked squares tinted red so 180 students can read them from the back.
- The next target to capture pulses. Tables are grey blocks, cracked squares show a clear fracture pattern. A large beat ring beside the board fills over each guard step so the class can count aloud.
- Mouse play: click a destination square; legal moves are highlighted.

2. **Story beats** (one short line per board)
- Board 1, Rook: "Straight lines, clear sight. Learn the beat."
- Board 2, Bishop: "Diagonals only. Two guards, one rhythm to find."
- Board 3, Knight: "Jump the tables. Lines are blocked, jumps are not."
- Board 4, Queen: "All the power, all the traps. Cracks and a quick beat."

3. **Flow with times** (target about 7 min of the 8 min slot, 480 s)
- Rules card with the piece moves: about 30 s.
- Board 1, rook, 2 targets, 1 guard, beat 3.5 s: about 90 s.
- Board 2, bishop, 3 targets, 2 guards, beat 3 s: about 110 s.
- Board 3, knight, 4 targets, 2 tables, 1 guard, beat 3 s: about 110 s.
- Board 4, queen, 5 targets, 3 tables, 2 cracked squares, 2 guards, beat 2.5 s: about 120 s.
- Final time and leaderboard: about 20 s. Total about 480 s with talk time; these are assumed averages, so playtest them.

4. **Rules the player reads**
- You are the piece. Move it like the real chess piece.
- Capture the numbered targets in order.
- Tables block lines. Cracked squares cannot be entered.
- Guards step on a beat. Never end your move on a square a guard attacks.
- A hit costs a heart (3 hearts) and adds 5 s to your time.
- No time limit. The clock counts up.

5. **Scoring**
- The engine ranks by boards cleared first, then total time with 5 s added per hit. Hits are shown at the end.
- The creator asked for fewest moves. The engine does not rank by moves. The end screen shows time and hits; the lecturer can count moves aloud or compare lines by hand, since every player gets the same four boards.

6. **What happens at the end**
- Win: final time, hits, and leaderboard position. Loss (hearts gone): the board reached is reported. Nothing outside the game ends a run, so no outside timer is planned; if the lecture runs short, the lecturer simply stops after the board in play.

7. **Playtest questions**
- Can the back row read the red attacked squares and the beat ring on the projector?
- Does a full run fit in about 7 minutes with students calling moves?
- Is each board solvable in roughly 10 to 15 moves? The engine proves solvability but does not fix the move count.
- Does the guard rhythm give the 'aha' on board 1 or only later?
- Is the jump from board 3 to board 4 too steep?

Said to the creator: 1) The engine ranks by boards cleared, then time with 5 s added per hit, not by fewest moves, so the leaderboard will show time and hits; you can count moves aloud yourself. 2) The engine places squares itself and proves each board solvable, so I cannot promise 10 to 15 moves per board; I use piece and counts to shape difficulty. Everything else matches your brief: four boards, one player at the controls on PC with the mouse, and no time limit.

## Build plan

1. Genre: tactics. Solo, 1 player at the controls on a PC with the projector. Students watch and call moves. Mouse play: click a destination square, legal moves highlighted.
2. Boards: 4 (plan.units = 4), each 6 x 8. Every player gets the same four boards, so students can compare lines afterwards.
3. Board 1, rook: 2 targets, 1 guard, 0 tables, 0 cracked squares, beat 3.5 s. Story: "Straight lines, clear sight. Learn the beat."
4. Board 2, bishop: 3 targets, 2 guards, 0 tables, 0 cracked squares, beat 3 s. Story: "Diagonals only. Two guards, one rhythm to find."
5. Board 3, knight: 4 targets, 1 guard, 2 tables, 0 cracked squares, beat 3 s. Story: "Jump the tables. Lines are blocked, jumps are not."
6. Board 4, queen: 5 targets, 2 guards, 3 tables, 2 cracked squares, beat 2.5 s. Story: "All the power, all the traps. Cracks and a quick beat."
7. Rules shown to the player: move like the real chess piece. Capture numbered targets in order. Tables block lines. Cracked squares cannot be entered. Guards step on a beat. Never end your move on a square a guard attacks. A hit costs 1 of 3 hearts and adds 5 s to the time. No time limit, the clock counts up.
8. Look: dark slate board, high contrast, big yellow numbered targets, next target pulses, bold red guards with red tinted attacked squares, grey table blocks, clear fracture pattern on cracked squares, a large beat ring beside the board that fills over each guard step so the class can count aloud.
9. Flow (event target 480 s, not a limit): rules card 30 s, board 1 90 s, board 2 110 s, board 3 110 s, board 4 120 s, final time and leaderboard 20 s. These are assumed averages to playtest.
10. Scoring: the engine ranks by boards cleared, then total time with 5 s added per hit. Hits are shown at the end. Moves are not ranked.
11. End: win shows final time, hits and leaderboard position. Loss (hearts gone) reports the board reached. Nothing outside the game ends a run: plan.time_limit_s = null, plan.turn_limit_s = null, plan.hazards = 0, players at once = 1.
12. Difficulty comes only from counts and piece choice. Guards go 1, 2, 1, 2: board 3 drops to 1 guard because tables become the new demand. Each board adds a new piece and one new demand. The engine places squares and proves each board solvable, and rejects a start square a guard attacks. It does not fix a move count.
13. Playtest: back row reads red squares and the beat ring; full run near 7 min with calling; board solution lengths near 10 to 15 moves; the guard rhythm gives the aha on board 1; the jump from board 3 to 4 is not too steep.

Said to the creator: 1. You asked to rank by fewest moves, but the engine cannot: it ranks by boards cleared, then time with 5 s added per hit, and it shows hits at the end. Moves are not counted, so you can count moves aloud or compare lines by hand, since every player gets the same four boards.
2. The engine places the pieces itself and cannot fix a move count, so the 10 to 15 move target cannot be guaranteed. It proves each board is solvable, and the counts (targets, guards, tables, cracks) are what tune the length, so please time the boards in playtest.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics genre with 4 boards for an 8 minute event: gn-tactics-board-count; Three options differ on board count, goal structure, time and way of playing with others, with one that tests the guard assumption: rv-options-list-more-than-you-keep; Each board raises one demand and the last board reaches the top of the limits: pt-grade-challenge-axes-apart; Piece order changes across boards and guards get quicker on later boards: pt-flow-tactics-8min; Watch and call hints from the room, readable board on the projector: gn-turn-taking-tactics-time-trial; Guard beats between 2.5 s and 3.5 s, at most 2 guards on board 1: Engine limits: tactics; Leaderboard ranks by boards cleared then time, not fewest moves; same boards for all players: Engine limits: tactics; Solo play, one person at the controls, others watch and call: rv-wish-play-together

**Prototype:** Four boards with rook, bishop, knight, queen and counts rising each board: gn-build-tactics-around-ordered-captures-and; Flow order: rules card, simple piece first, new piece and cracks later, quicker beat last, then leaderboard: pt-flow-tactics-8min; Boards are engine-built and proven solvable, so no exact squares or move counts are promised: cs-unsolvable-board; Solvability is proven by the engine, so the lecturer can trust every board: gn-prove-tactics-boards-solvable; Ranking by boards cleared then time with 5 s per hit; moves not ranked, so told to creator: gn-rank-progress-before-speed-and-make; Readable target and threatened squares, beat ring, for a watching crowd: gn-turn-taking-tactics-time-trial; Guard beats 3.5, 3, 3, 2.5 s, all inside 1.5 to 3.5 s; 4 boards; 1 guard on board 1: engine limits; No time limit and null limits in the plan; hazards 0: engine limits; Mouse click play on PC, 3 hearts: engine limits

**Build:** 4 boards of 6 x 8 with one piece each (rook, bishop, knight, queen) and a new demand each: [gn-build-tactics-around-ordered-captures-and]; Guards 1, 2, 1, 2 with board 1 at 1 guard, inside the limit of 2 on board 1: [gn-tactics-guard-ramp]; Beats 3.5, 3, 3, 2.5 s, all inside 1.5 to 3.5 s; last board harder by guards, targets, cracks and the queen, not a shorter limit: none; Difficulty set only by counts and piece, no exact squares or move limit promised: [cs-unsolvable-board]; Rely on engine proof of solvability and a safe start square: [gn-prove-tactics-boards-solvable]; Flow order: rules card, simple piece boards, new piece, strongest piece with quick beat, final time and leaderboard: [pt-flow-tactics-8min]; Readable current target, beat ring and red attacked squares for a watching crowd: [gn-turn-taking-tactics-time-trial]; Ranking by boards cleared then time with 5 s per hit, told to creator instead of fewest moves: none; plan.units 4, hazards 0, time_limit_s null, turn_limit_s null, mouse play on PC: none
