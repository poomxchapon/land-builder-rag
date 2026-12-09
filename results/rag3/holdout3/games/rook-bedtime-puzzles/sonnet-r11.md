## Options

### 1. Theo's Chess Ladder
- **Genre:** tactics
- **Pitch:** Five calm boards, one piece per board, each with a short story line naming the piece and its move. Board 1 is a rook with no guards and 2 targets, so Theo wins straight away. Then come a bishop with 1 guard, a rook with 2 guards, a knight with 2 guards, and a queen with 3 guards and cracked squares on the last board. Guards step only every 3.5 s, the gentlest beat there is.
- **Core loop:** Look at the board for as long as he likes, plan the order of captures, click a square to move, and dodge the squares the guards attack. Then spot the neat route.
- **Why it fits:** It gives the proud, clever feeling of finding the answer. It starts with sure wins and climbs slowly, and nothing rushes him. It settles 'avoid guards' as slow, readable guards, and it uses the three pieces he already knows plus the queen as a reward.

### 2. Theo Drives, Mila Points
- **Genre:** tactics
- **Pitch:** Six boards in a gentle rising order: bishop, then rook, then knight, then queen, with a guard-free board first and the threatened squares easy to read on the big screen. Mila, who is 6, sits beside him and points at moves while Theo decides and clicks. Later boards add tables that block lines and a few cracked squares, so he has to think about which squares are safe.
- **Core loop:** Theo studies the board, Mila points at a square she likes, Theo decides whether it is safe and clicks. They capture the targets in order while the guards move slowly.
- **Why it fits:** It settles 'Mila watches and points at moves' as a real way of playing: one player at the controls and a sister who helps. The longer six-board ladder gives him more to chew on, and it keeps him from being rushed.

### 3. The Knight's Walk
- **Genre:** runner
- **Pitch:** Breaks the 'it must be a board' assumption. Theo walks with W A S D through 5 checkpoints that are the squares of a famous chess idea, in the right order. Labelled hazard circles stand for squares a guard attacks and send him back to the last checkpoint. A portal ends the walk.
- **Core loop:** Walk to the checkpoints in order, steer around the hazards, read each short label, and reach the portal.
- **Why it fits:** It tests whether 'moving chess pieces' needs a board at all. It is not recommended, because Theo would no longer be moving pieces or choosing between moves, which is the main wish.

## Pick

**Theo's Chess Ladder.** It is the only option that fully delivers a chess puzzle with guards, it has the gentlest guard speed and a guard-free first board, and it climbs slowly in the way Theo needs.

Said to the creator: Two things to know. First, the game has no pawns: the pieces you can move are the knight, bishop, rook and queen, and the engine places the guards itself, so I cannot make pawn moves part of the puzzles. Second, nothing runs out of time and nothing cuts Theo off, but the game does give 3 hearts, so a run can end after too many guard hits. I have kept guards few and slow to make that unlikely. Which of the three do you like best? I have picked the first.

## Prototype decisions

1. Look
- Soft wooden study-table feel, warm lamp light, a calm 6 x 8 board seen from above. Quiet music, no flashing, no alarms.
- Floor colours teach the game: green rings = squares you can move to, orange numbered pieces = the order to capture, red squares = attacked now, light orange = attacked after the next guard step.
- Each board has a one-line story naming his piece and its move. Guards are called by role (the night watch), never by chess piece.

2. Story beats (5 boards, one piece each, 5 boards)
- Board 1, the castle golem (rook): 0 guards, 2 targets, 0 cracked squares, 0 tables. Only the move and the capture order are taught. A sure win.
- Board 2, the monk (bishop): 1 guard, 3 targets, 1 table, 0 cracks. Slide on diagonals and keep off red.
- Board 3, the battering cart (rook): 2 guards, 3 targets, 1 table, 0 cracks. Plan a safe order.
- Board 4, the rider (knight): 2 guards, 4 targets, 2 tables, 1 cracked square. Jumps feel trickier, so he thinks longer.
- Board 5, the hero (queen): 3 guards, 5 targets, 2 tables, 3 cracked squares. The biggest board and the reward for the climb.
- Every guard steps only every 3.5 s, the gentlest beat. Difficulty climbs by guards, targets, tables, cracks and piece, not by speed.

3. Flow (no time limit anywhere)
Colour card (green, orange, red, light orange) -> board 1 -> board 2 -> board 3 -> board 4 -> board 5 -> a calm finish screen. He can stop and look as long as he likes. Mila can point at moves.

4. Rules the player reads
- Click a green ring to move your piece the way it really moves.
- Capture the orange pieces in number order.
- Never end a move on a red square. Light orange squares will be red after the next guard step.
- Cracked squares can only be used with care.
- Take as long as you like. Nothing runs out.

5. Scoring
Nothing the player reads mentions points, score or rankings. The engine counts quietly in the background.

6. End
Nothing ends a go on a timer. After board 5 a warm well-done screen shows. A hit is shown plainly as a count, not as a failure.

7. Playtest questions
- Does Theo win boards 1 and 2 with no help?
- Does he understand light orange without being told?
- Which board makes him stop and think longest, and does he enjoy it?
- Does Mila follow along by pointing?
- Does the knight board feel like a fun step or a wall?

Plan numbers: 5 boards, 0 hazards, no time limit, no turn limit, 1 player at once.

Said to the creator: 1) The engine keeps a quiet clock and 3 hearts, and each hit adds 5 s to the time it shows at the end. Nothing ever ends play on time, and the game will not show any score or ranking, but the clock and hits still exist behind the scenes. 2) The engine cannot make a pawn the player's piece or a guard, so I used the rook, bishop and knight he knows, plus the queen as a reward.

## Build plan

1. Game: tactics, solo, 1 player at once, PC with mouse (click a square). 5 boards of 6 x 8. Plan: units 5, hazards 0, time_limit_s null, turn_limit_s null.
2. Guard beat: 3.5 s on every board (the gentlest the engine allows). Difficulty climbs by piece, guards, targets, tables and cracks, never by speed.
3. Board 1, the castle golem (rook): 2 targets, 0 guards, 0 tables, 0 cracks. Story line: the golem slides straight, in lines. A sure win.
4. Board 2, the monk (bishop): 3 targets, 1 guard, 1 table, 0 cracks. Story line: the monk glides on diagonals and keeps off the night watch's red squares.
5. Board 3, the battering cart (rook): 3 targets, 2 guards, 1 table, 0 cracks. Story line: plan a safe order for the cart.
6. Board 4, the rider (knight): 4 targets, 2 guards, 2 tables, 1 crack. Story line: the rider jumps over trouble, so take your time.
7. Board 5, the hero (queen): 5 targets, 3 guards, 2 tables, 3 cracks. The reward board, biggest freedom with the most guards.
8. Guards are named only by role (the night watch). The engine picks their piece kinds and paths; no story names a guard piece or a route.
9. Flow: colour card (green ring = can move there, orange numbers = capture order, red = attacked now, light orange = attacked after the next guard step) -> boards 1 to 5 -> calm well-done screen. No timer is shown anywhere and nothing ends a go.
10. Look: warm study-table board seen from above, lamp light, quiet music, no flashing, no alarms.
11. Rules the player reads: Click a green ring to move the way your piece really moves. Capture the orange pieces in number order. Do not end a move on a red square; light orange squares turn red after the next guard step. Cracked squares can be used, but with care. Take as long as you like.
12. Nothing the player reads mentions score, points, bonus, ranking or leaderboard. Hits are shown as a plain count on the finish screen.
13. Playtest: does Theo win boards 1 and 2 unaided, understand light orange unaided, which board holds him longest, does Mila follow by pointing, is the knight board a fun step or a wall.

Said to the creator: Two things the engine does differently from what you asked. First, it keeps a quiet clock and adds 5 s per hit for its own ranking, and it has 3 hearts per run; I cannot switch these off, but nothing will cut Theo off by time, no clock or score is shown to him, and hits appear only as a plain count at the end. Second, the engine picks the guard pieces itself and has no pawn piece for Theo, so the pawn reminder cannot be built; the guards are just called the night watch.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options kept from a longer list, differing on genre, way of playing and goal structure, with the runner as the assumption-breaker: rv-options-list-more-than-you-keep; One piece per board, knight late, guard-free first board of each piece, board count within 3 to 6: pu-edu-chess-beginners; Board 1 has 0 guards and 2 targets so Theo wins early: gn-tactics-opening-board-no-guards; Few, slow guards suited to age 9 with rook or bishop first: pu-edu-age-bands; Mila watches and points while Theo drives the one-player game on the family PC: pu-family-pc-home; No time limit and no clock talk; guard beat at 3.5 s, the gentlest the engine allows: none; Calm game: nothing player-facing mentions points or rankings, and Theo's wins come from clearing boards: none; No pawns can be promised; the engine places pieces and guards, and there are 3 hearts: none

**Prototype:** Board 1 has 0 guards, 2 targets, 0 cracks so Theo wins first: gn-tactics-opening-board-no-guards; Five boards, one piece each, changing the piece and one rule per board: pt-flow-tactics-8min; Difficulty climbs by counts and piece, ending on 3 guards, 5 targets and 3 cracks: cs-unsolvable-board; Guards called by role in stories, never by chess piece: gn-tactics-guard-kinds-auto; Rules written as floor colours including the light orange warning: gn-tactics-colour-language; Piece roles in each story line (golem, monk, cart, rider, hero): st-tactics-piece-roles; Guard beat set to 3.5 s on every board, the gentlest allowed: gn-build-tactics-around-ordered-captures-and; No time limit, no score or ranking wording for a calm game, 5 boards, 0 hazards: none

**Build:** 5 boards with piece order rook, bishop, rook, knight, queen: gn-tactics-piece-order; Guard ramp 0,1,2,2,3 with 0 guards on board 1: gn-tactics-guard-ramp; Beat 3.5 s on every board, difficulty from counts not speed: gn-tactics-ramp-templates; Guards called the night watch, no guard pieces named: gn-tactics-guard-kinds-auto; Short story line per board teaching the move: gn-build-tactics-around-ordered-captures-and; No exact squares or unwinnable boards promised; difficulty by counts: cs-unsolvable-board; Quiet engine clock, 5 s per hit and 3 hearts disclosed to creator, hidden from player text: none; Mouse click play on PC, plan numbers within 3 to 6 boards and hazards 0: none
