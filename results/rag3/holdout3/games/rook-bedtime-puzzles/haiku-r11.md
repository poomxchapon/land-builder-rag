## Options

### 1. Rook Lanes: one piece, one guard, no clock
- **Genre:** tactics
- **Pitch:** Theo moves one chess piece across a 6 x 8 board, capturing targets in order while guards step along their lines on a slow beat. Each board teaches one piece's move, from rook up to knight.
- **Core loop:** Study the board, find the capture order, move the piece, watch the guards step, adjust. Hearts are the only loss and there is no clock ending play.
- **Why it fits:** Tactics is the only genre that matches his love of chess pieces. Boards 1 to 6 can climb from guard-free rehearsal to 4 guards with a 3.5 s beat, keeping the calm feeling. Solo play with no time limit suits a boy who likes to think for ages.

### 2. Family Board Relay: turns across the same boards
- **Genre:** tactics
- **Pitch:** The same numbered boards are computed the same for everyone, so Theo and Mila take turns at the keyboard on each board and the family plans aloud together. Mila watches and points at moves.
- **Core loop:** One player drives a board while the other plans out loud. Boards rise in difficulty and the family swaps who drives each one.
- **Why it fits:** It settles the phrase 'sometimes his little sister watches' by making watching part of the play. The cards on family PC play and turn-taking support this shape.

### 3. Study Runner: walk the piece's route to the portal
- **Genre:** runner
- **Pitch:** Theo walks a route of checkpoints on the PC, with each checkpoint labelled by the chess move it teaches, and hazard circles send him back to the last checkpoint.
- **Core loop:** Walk the route in order, avoid hazards, reach the portal. Labels teach piece moves at each stop.
- **Why it fits:** It offers a non-chess-board way to practise move order. It breaks the assumption that the game must be a board, but it cannot show guards on moving lines, so it fits less well.

Ruled out: battle (The brief asks for chess pieces on a board and calm play, and battle is a sword fight with a boss, which is not what the creator asked for and feels stressful for a 9-year-old who is easily rushed.)

## Pick

**Rook Lanes: one piece, one guard, no clock.** Rook Lanes matches the brief most directly: moving chess pieces around a board, avoiding guards, with no clock. It keeps the proud-clever feeling of spotting the answer and can teach pieces one at a time in the order the brief implies, starting with rook and ending with knight.

Said to the creator: Each board is a fixed puzzle: Theo moves one chess piece and captures targets in order, while guards step on a slow beat. There is no clock, no time limit, and nothing ends play. Board 1 has no guards and only teaches the move. The game has no typed answers or answer buttons, so answers are shown by which squares Theo moves to. The guards move every 1.5 to 3.5 seconds and never faster, so pressure stays calm.

## Prototype decisions

## Rook Lanes: prototype (tactics, solo, no clock)

1. **Look.** A warm wooden chessboard seen from above, 6 wide by 8 tall, with soft green rings for safe moves, orange numbered targets, red squares for danger right now, and light orange squares for danger after the next guard step. Calm palette: cream, walnut brown, muted sage. The study-desk feel suits a family PC.

2. **Story beats.** Each board has a short line that names the piece's role and its lesson. Board 1, the Rook: "As the battering cart, charge along the straight halls and gather the three lanterns in order." Board 2, the Bishop: "As the monk, slip along the diagonal halls." Board 3, the Queen: "As the hero, sweep every direction." Board 4, the Knight: "As the frog, leap over the walls." Boards 5 and 6 revisit the pieces with more targets. Guards are described only as "the night watch" or "palace guards".

3. **Flow with times.** Rules card (about 30 s, read once, colours named, no chess notation) -> Board 1 Rook: 0 guards, 0 cracked squares, 2 targets, a guard-free rehearsal -> Board 2 Bishop: 1 guard, 2 targets, guard beat 3.5 s -> Board 3 Queen: 2 guards, 3 targets, 1 table, beat 3.0 s -> Board 4 Knight: 2 guards, 4 targets, 2 cracked squares, beat 2.5 s -> Board 5 Rook: 3 guards, 5 targets, 3 cracked squares, 2 tables, beat 2.0 s -> Board 6 Knight: 4 guards, 6 targets, 4 cracked squares, 4 tables, beat 1.5 s -> final board cleared screen. There is no timer; Theo can think as long as he likes. Mila can watch and point.

4. **Rules the player reads.** Click a green ring to move there. Capture the orange numbers in order, 1 first. Never finish on a red square. Light orange means danger after the next guard step, so plan around it. Guards step on a slow beat. You have 3 hearts; a hit costs one heart and sends you back to the last safe square. Nothing ends the game except you closing it.

5. **Scoring.** The engine counts hits and time silently. Nothing the player reads mentions points, scores, ranks or a leaderboard. The player sees only the boards and the hearts.

6. **End.** After the last board, a calm message says the lanterns are all lit, with a button to replay any board. No ranking is shown.

7. **Playtest questions.** Does Theo spot the capture order without help? Does Board 1 feel like a rehearsal rather than a test? Does the 3.5 s beat feel calm to him? Does Mila understand the colours by watching? Does he still want to think for a long time on Boards 5 and 6, or does the beat feel rushed? Does he remember pawns are not part of these boards?

Said to the creator: This is a tactics game where Theo moves one chess piece across the board, capturing numbered targets in order while guards step on a slow beat, as you asked. Your idea of no time pressure is kept: nothing ends a go and there is no leaderboard shown to him, though the engine still times each board and adds 5 seconds per hit in the background. Board 1 has no guards, so he can learn the moves first. Guards start at 1 on Board 2 and climb to 4 on the last board, with the beat slowing from 3.5 seconds to 1.5 seconds. The rules name colours rather than chess terms. Pawns are not part of these boards, since the engine only uses rook, bishop, queen and knight.

## Build plan

1. Genre: tactics. Solo, one player at the controls, mouse play (click a square), no clock. The engine's tactics rule applies: no time limit, so no run is ended by a timer.
2. Boards: 6 boards of 6 x 8 squares, one per step of the approved flow.
3. Piece order: Board 1 Rook, Board 2 Bishop, Board 3 Queen, Board 4 Knight, Board 5 Rook, Board 6 Knight. Rook is first for easiest reading and knight is held back for later boards, with knights on boards 4 and 6 as the trickier pieces.
4. Guards per board: Board 1 0, Board 2 1, Board 3 2, Board 4 2, Board 5 3, Board 6 4. Board 1 stays at 0 guards so Theo learns the move before anything moves back. The last board uses the maximum of 4.
5. Targets per board: Board 1 2, Board 2 2, Board 3 3, Board 4 4, Board 5 5, Board 6 6. Each target is captured in numbered order.
6. Cracked squares per board: Board 1 0, Board 2 0, Board 3 0, Board 4 2, Board 5 3, Board 6 4.
7. Tables that block lines per board: Board 1 0, Board 2 0, Board 3 1, Board 4 0, Board 5 2, Board 6 4.
8. Guard beat per board, in seconds: Board 1 none (no guards), Board 2 3.5, Board 3 3.0, Board 4 2.5, Board 5 2.0, Board 6 1.5. All values lie inside the engine range of 1.5 to 3.5 s.
9. Board 1 is a guard-free rehearsal. Its story line names the rook and its lesson. Board 2 names the bishop, Board 3 the queen, Board 4 the knight, Board 5 the rook again, Board 6 the knight again.
10. Guards are described only as "the night watch" or "palace guards" in story text. The engine chooses each guard's piece and patrol path.
11. Rules card: shown once before Board 1, about 30 s to read. It names the colours (green rings for safe moves, orange numbers for targets in order, red for danger now, light orange for danger after the next guard step). No chess notation.
12. Hearts: 3. A hit costs one heart and returns the piece to the last safe square. Nothing else ends play except the player closing the game.
13. Scoring: the engine counts hits and time silently. No score, points, bonus, rank or leaderboard text appears in the goal, rules, HUD or story. The player sees only boards and hearts.
14. End screen after Board 6: a calm message that the lanterns are all lit, with a replay button for any board. No ranking shown.
15. Playtest notes to keep: does Board 1 feel like rehearsal, does the 3.5 s beat feel calm, does Theo still think long on Boards 5 and 6.

Said to the creator: The game is built as a tactics puzzle: Theo moves one chess piece across six boards, capturing numbered targets in order while the night watch steps on a slow beat, and there is no timer, so nothing cuts him off. The engine silently counts hits and time for its leaderboard, but nothing Theo reads will mention points or ranks. Boards are played with the mouse, since the PC here is played that way. The pieces and guard counts follow your flow, with the guard beat slowest at 3.5 s on Board 2 and fastest at 1.5 s on Board 6, which is the engine's full range. Board 1 has no guards, so Theo only learns the rook's move before anything moves.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics on a 6 x 8 board with one piece per board: pu-edu-chess-beginners; Board 1 has 0 guards and only 2 targets, no guards on board 1 for a first-time audience: gn-tactics-opening-board-no-guards; No timer; solo calm play; no clock ends play: [limit: tactics no time limit]; Guard beat kept between 1.5 and 3.5 s, guards capped at 4 and at most 2 on board 1: [limit: tactics guards and beat]; Ages 8-10 band: rook or bishop with one slow guard, 5 to 7 checkpoint style: pu-edu-age-bands; Family-driven second option: turns on one PC with a 6-year-old watching: pu-family-pc-home; Assumed no typed answers; answers are shown by moves on the board: pu-edu-quiz-wish; Ruled out battle as off-brief and stressful: none; Study Runner shows labels and a route as a third shape to test the board assumption: sp-untimed-practice-opening

**Prototype:** Board 1 is a guard-free rehearsal with 2 targets, 0 cracked squares and 0 guards.: gn-tactics-opening-board-no-guards; Boards climb from rook to bishop to queen to knight, with the knight saved for later boards.: pu-edu-chess-beginners; Guards are described only as the night watch or palace guards, and the engine picks their pieces.: gn-tactics-guard-kinds-auto; Each board's story names the piece's role, such as battering cart, monk, hero and frog.: st-tactics-piece-roles; Rules name colours (green, red, light orange) rather than chess terms.: gn-tactics-colour-language; Boards are described by counts and piece choice, not exact square positions.: cs-unsolvable-board; The flow starts with a rules card and a rehearsal, adds guards, then raises targets, cracks and tables toward a final board.: pt-flow-tactics-8min; Guard beats are all inside the 1.5 to 3.5 second engine range, slowing from 3.5 to 1.5 seconds.: none; No timer or score is shown to the player because the creator asked for a calm game with no clock.: none; Play is solo with one player at the controls.: none

**Build:** Solo, no clock, no timer ending play: engine limit: tactics no time limit; creator: nothing should time him out; Six boards with piece order rook, bishop, queen, knight, rook, knight: gn-tactics-piece-order; pu-edu-chess-beginners; Board 1 has no guards; guards 1, 2, 2, 3, 4 on later boards: gn-tactics-guard-ramp; Guard beat values from 3.5 s down to 1.5 s, all inside engine range: engine limit: guard beat 1.5 to 3.5 s; Targets 2 to 6 captured in numbered order: gn-build-tactics-around-ordered-captures-and; engine limit: 2 to 6 targets; Cracked squares and tables counted per board, within 0 to 4: gn-build-tactics-around-ordered-captures-and; engine limit; Guards described only by story role, not by piece: gn-tactics-guard-kinds-auto; Story lines name each piece's role and lesson; no exact square placement: cs-unsolvable-board; Scoring hidden from player; only boards and hearts shown: creator's calm-game brief; engine: silent scoring; Three hearts, return to last safe square on hit: engine limit: 3 hearts; approved prototype rules
