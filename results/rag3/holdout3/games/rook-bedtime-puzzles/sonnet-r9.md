## Options

### 1. Rook, Bishop, Knight Ladder
- **Genre:** tactics
- **Pitch:** Five calm boards that teach and test one piece at a time. Theo starts with the rook he knows well, moves on to the bishop, and meets the knight last. Each new piece first gets a board with no guards, then a board with one slow guard.
- **Core loop:** Look at the board for as long as he likes, click a square to move his piece, capture the targets in order, and plan a path around the squares the guard attacks. Board 1 has 0 guards and 2 targets, so he wins it straight away. Guards come in from board 2 at the slowest beat of 3.5 s, with at most 2 guards and more targets on the final board.
- **Why it fits:** It settles 'start easy enough that he wins the first few' as a guard-free first board plus one piece per stage. The knight comes last, as he asked for a slow climb. There is no time limit, so he can think as long as he wants. Mila can sit beside him and point at squares.

### 2. Four Pieces, Four Ideas
- **Genre:** tactics
- **Pitch:** Four boards where every board brings a different piece and one new thing to watch for. The rook goes first on a quiet board, the bishop faces one guard, the queen needs tables to be read around, and the knight finishes with two guards. Theo drives with the mouse while Mila is the 'pointer' who calls out moves.
- **Core loop:** Read the board, decide the capture order, click to move, and talk it through with Mila. The beat stays slow, and the difficulty rises through the pieces and the obstacles rather than through speed.
- **Why it fits:** It settles 'puzzles' as one fresh idea per board, so every board asks for something new. It also uses Mila's pointing as a real way to play together, with Theo always at the controls. The queen is new to him, so board 3 needs a clear story line that names how the queen moves.

### 3. Quiet Boards, No Guards
- **Genre:** tactics
- **Pitch:** Five boards with no moving guards at all. The challenge is the order of the captures, with tables blocking lines and cracked squares to avoid. It tests whether 'avoid the guards' is really the heart of what Theo wants.
- **Core loop:** Study the board, work out which order of captures keeps every line open, and click through the plan. Each board adds one obstacle: first tables, then cracked squares, and finally both together with the knight.
- **Why it fits:** It settles the word 'guards' by removing them, so nothing moves while he thinks. It is the option that breaks the obvious assumption in the brief and is there to test it, not to be picked. It suits his love of thinking for ages, but it drops the guards he asked to avoid.

Ruled out: runner (The brief asks for chess pieces on a board with guards, which only the tactics game builds. A walking route would not give him chess puzzles.); battle (A sword fight is not a chess puzzle, and the pitch asks for calm with nothing that rushes him.)

## Pick

**Rook, Bishop, Knight Ladder.** It matches what Theo already knows (rook, bishop, knight), gives guard-free boards to win first, keeps the guards slow, and grows harder in small steps. It keeps the guards he asked for and has no time pressure.

Said to the creator: Two things to know. First, pawns cannot be built: the player piece can only be a knight, bishop, rook or queen, and the guards are not pawns, so Theo will not practise the pawn move here. Second, the boards are played by clicking squares with the mouse, not the keyboard, and nothing on screen will push him with a clock or a score, so he can think as long as he likes.

## Prototype decisions

## Prototype: Rook, Bishop, Knight Ladder

**1. Look**
A calm study-desk feel: a wooden 6 x 8 board under warm lamp light, soft cream and green squares, no flashing. Floor colours do the teaching: green rings = squares you can move to, orange numbered pieces = what to capture in order, red squares = attacked right now, light orange squares = attacked after the guard's next step. Guards are called the night watch. Big clear pieces so Mila can point at squares from beside him.

**2. Story beats (one line per board, role written once)**
- Board 1, rook: "As the castle golem, charge down the straight halls and bump the 1 and the 2." 0 guards, 2 targets, 0 cracks.
- Board 2, rook: "The night watch is walking the hall very slowly. Charge past it." 1 guard, 3 targets, beat 3.5 s.
- Board 3, bishop: "As the monk, slip along the diagonal halls." 0 guards, 3 targets.
- Board 4, bishop: "One watcher keeps the monk company." 1 guard, 4 targets, beat 3.5 s.
- Board 5, knight: "As the rider, hop over the hall to reach every number." 2 guards, 4 targets, beat 3.5 s. The knight is met last, with more targets and the most guards.

**3. Flow (no clock ends anything)**
- Start: a short rules card, read at his own pace.
- Board 1: learns move and capture order only. Nothing can go wrong.
- Boards 2 to 5: one new idea at a time (a slow guard, then a new piece, then a slow guard again, then the knight with two guards).
- He can look at a board for as long as he likes. Guards step only every 3.5 s, the gentlest the engine allows, and the board stays the same each time so he can retry and try again.
- A session is whatever he wants. Mum or dad says when it is bedtime.

**4. Rules the player reads**
- Click a green-ringed square to move your piece.
- Capture the orange pieces in number order, 1 then 2 then 3.
- Red squares are attacked now. Light orange squares will be attacked after the next guard step. Do not finish your move on red.
- If you end on an attacked square you lose a heart and the piece goes on; take your time and look first.
- Clear all the numbers to open the next board.

**5. Scoring**
Nothing about points or ranking is shown. The engine counts silently in the background. The player sees only the hearts and the numbers left to capture.

**6. End**
After board 5 a gentle "well done, you cleared the ladder" screen with the five boards shown as small pictures to replay. Nothing is timed out and no go is cut short.

**7. Plan numbers**
5 boards, 4 guards in total (0, 1, 0, 1, 2), guard beat 3.5 s on every guarded board, 0 cracked squares, no time limit, 1 player.

**8. Playtest questions**
- Does Theo win boards 1 and 2 without help and with a proud grin?
- Does he understand the light orange "next" squares, or does Mila have to point them out?
- Does he enjoy waiting and thinking on board 5, or does the second guard feel like a rush?
- Does he ask to replay a board, and does he ever look bored on the bishop boards?

Said to the creator: Two things to know. First, the engine picks the guards' pieces and places everything itself, and it has no pawns, so Theo will not practise pawns here; the rules use colours instead of chess names. Second, the engine runs a clock that counts up with 3 hearts, and adds 5 s for each hit, shown at the end; it never stops play, and I kept it out of everything Theo reads. If you want it hidden from the end screen too, that is a tool setting I cannot change.

## Build plan

1. Game: tactics, solo, 1 player on the family desktop PC, played with the mouse (click a square). Title: Rook, Bishop, Knight Ladder.
2. Boards: 5, each 6 x 8. The engine places the pieces and proves each board can be solved. The same five boards appear every time, so Theo can retry and Mila can point at squares.
3. Board 1, rook: 0 guards, 2 targets, 0 tables, 0 cracks. Story: "As the castle golem, charge down the straight halls and bump the 1 and the 2."
4. Board 2, rook: 1 guard, 3 targets, beat 3.5 s, 0 tables, 0 cracks. Story: "The night watch is walking the hall very slowly. Charge past it."
5. Board 3, bishop: 0 guards, 3 targets, 0 tables, 0 cracks. Story: "As the monk, slip along the diagonal halls."
6. Board 4, bishop: 1 guard, 4 targets, beat 3.5 s, 0 tables, 0 cracks. Story: "One watcher keeps the monk company."
7. Board 5, knight: 2 guards, 4 targets, beat 3.5 s, 0 tables, 0 cracks. Story: "As the rider, hop over the hall to reach every number." The knight comes last, with the most guards and the most targets.
8. Guard totals: 0, 1, 0, 1, 2 = 4 guards. Guards are called the night watch or watchers in stories. No guard piece type is named, because the engine picks it.
9. Beat: 3.5 s on every guarded board, the gentlest the engine allows. No time limit and no turn limit. Nothing on a clock ends play.
10. Look: wooden study-desk board, warm lamp light, soft cream and green squares, no flashing, big clear pieces. Green rings are squares you can move to, orange numbered pieces are targets in order, red squares are attacked now, light orange squares are attacked after the next guard step.
11. Rules the player reads: click a green-ringed square to move. Capture the numbers in order. Do not finish a move on a red square. If you end on an attacked square you lose a heart, so look first and take your time. Clear all the numbers to open the next board. There are 3 hearts. No score, points, bonus, ranking or leaderboard is written in any rule, HUD line or story.
12. Flow: short rules card read at his own pace, then boards 1 to 5. Board 1 teaches move and capture order only. Then a slow guard, a new piece, a slow guard again, and the knight with two guards.
13. End: a gentle "well done, you cleared the ladder" screen with small pictures of the five boards to replay. Nothing is cut short.
14. Playtest: Does Theo win boards 1 and 2 unaided? Does he read the light orange squares alone? Does board 5 feel like thinking time or a rush? Does he ask to replay, and does he look bored on the bishop boards?

Said to the creator: 1) This matches your pitch: Theo moves one chess piece (rook, bishop, then knight) around 6 x 8 boards and avoids the night watch guards. The engine has no pawn piece, and it picks the guards' piece types itself, so pawns cannot be taught here. 2) Your wish is that nothing times him out. The engine has no time limit, so nothing ends a go. It does keep a clock in the background, adds 5 s for each time he ends on an attacked square, and shows those hits at the end. It ranks boards cleared first, then that time. The game text I write shows no score, points or ranking, only hearts and numbers left to capture.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** All three options are tactics, because runner and battle do not fit chess puzzles: rv-options-list-more-than-you-keep; Board 1 has 0 guards and 2 targets so Theo wins the first board: gn-tactics-opening-board-no-guards; One piece per stage, knight last, a guard-free board before each piece gets a guard: pu-edu-chess-beginners; Rook and bishop with one slow guard suit age 9: pu-edu-age-bands; Slowest guard beat of 3.5 s and at most 2 guards, no timer anywhere: Engine limits: tactics guard beat and board ranges; Mila watches and points, with Theo as the single player: pu-family-pc-home; Nothing the player reads mentions score, points or a leaderboard: Facts: calm game; Five boards for the ladder, four for the mixed option, within the 3 to 6 limit: Engine limits: tactics boards; Third option removes guards to test the assumption: rv-options-list-more-than-you-keep

**Prototype:** Board 1 has 0 guards, 0 cracks and 2 targets so Theo wins at once: gn-tactics-opening-board-no-guards; Piece order rook, bishop, knight, one piece at a time, knight last as the creator asked: gn-tactics-piece-order; Every guarded board uses the gentlest beat of 3.5 s; difficulty rises only through guard and target counts and the piece: cs-unsolvable-board; Guards are called the night watch and no guard piece is named: gn-tactics-guard-kinds-auto; Rules are written in floor colours, including the attacked-next warning: gn-tactics-colour-language; Each board has a short story line and a role for the piece (golem, monk, rider): st-tactics-piece-roles; No time limit and no score or ranking words in what the player reads: none; Five boards with counts inside the engine limits (at most 2 guards on the final board, targets 2 to 4): gn-build-tactics-around-ordered-captures-and; Introduce one new idea at a time rather than packing in new ones: pt-flow-tactics-8min

**Build:** Rook, bishop, knight order with the knight last: pu-edu-chess-beginners; Board 1 has 0 guards and each new piece's first board is guard-free: gn-tactics-guard-ramp; Guard counts 0,1,0,1,2 with at most 2 on board 1: gn-tactics-guard-ramp; Guards named only by story role (night watch, watcher): gn-tactics-guard-kinds-auto; Difficulty raised by counts and piece choice, no exact squares promised: cs-unsolvable-board; One short story line per board naming the piece's move: gn-build-tactics-around-ordered-captures-and; Beat 3.5 s on all guarded boards, gentlest allowed: tactics engine limits; No time limit, and no score or ranking wording in player text: tactics engine limits; Mouse click on PC, 3 hearts, same boards every run: tactics engine limits; 5 boards total, within the 3 to 6 range: pu-edu-chess-beginners
