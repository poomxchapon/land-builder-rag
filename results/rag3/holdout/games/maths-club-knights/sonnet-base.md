## Options

### 1. Sneaky Pieces
- **Genre:** tactics
- **Pitch:** A table of four slips a chess piece past guards, capturing targets in order, and sees how many of 5 boards it can crack.
- **Core loop:** Read the guards' pattern, argue out the next few squares, click to move, capture the next target. Board 1: rook, no guards, 2 targets. Board 2: rook, 1 guard, 3 targets. Board 3: bishop, 2 guards and tables that block lines. Board 4: knight, 3 guards, cracked squares. Board 5: queen, 4 guards, 6 targets, cracked squares.
- **Why it fits:** Settles "think a few moves ahead" as planning a capture order around guard patterns. Guards move every 3.5 s, the gentlest beat, and the first board has none. One child controls while three advise. The game has no time limit, so your own 5 minute timer ends the turn. It needs mouse-style clicking.

### 2. Knight School Relay
- **Genre:** tactics
- **Pitch:** Only the knight, over 6 boards, with a new child taking control on every board.
- **Core loop:** The driver plans the L-shaped jumps while the table advises, clears the board, then hands over. Each board adds something: more targets, then a first guard, tables, cracked squares and finally 4 guards.
- **Why it fits:** Settles "clever" as mastering one tricky piece deeply, with turns by board instead of one driver. The stopwatch counts up and nothing cuts off by itself. It is harder early on than the first option because knight moves take more working out.

### 3. Shadow Corridor
- **Genre:** runner
- **Pitch:** No chess: steer a sneak with the keyboard past hazard circles, reaching checkpoints in order to escape through a portal.
- **Core loop:** Look at the next stretch, agree a path, walk it with W A S D, get sent back if you step in a hazard, reach the portal.
- **Why it fits:** Tests whether keyboard control matters more to you than chess. Settles "sneak" as careful movement and has a 300 s limit built in. A clean run of even the longest course takes only about 41 s, so the limit will rarely matter. A turn of about 40 s or less, or comparing scores, would change that, but only if you want it. It loses most of the logic puzzle.

Ruled out: battle (A sword fight with a boss is not the chess logic puzzle you described, and it has no way to sneak past guards.)

## Pick

**Sneaky Pieces.** It keeps your main wish, chess pieces sneaking past guards with planning ahead, and gives a safe first board with a real challenge by board 5. Every group gets the same boards, so "we reached board 3" means the same for everyone.

Said to the creator: 1. The chess puzzle is played by clicking squares, not with the keyboard. Without a mouse, try a touchpad if you have one, or turn on Windows Mouse Keys (the number pad moves the pointer and 5 clicks). It needs a number pad and can be slow, so test it before club, especially as guards keep moving.
2. The chess puzzle cannot stop itself at 5 minutes. Use a kitchen timer, and have each group say which board they are on when it rings.

Also: there is a leaderboard that ranks by boards cleared and then time, so leave it off the projector if you want no winner. Waiting tables will see the same boards they are about to play.

## Prototype decisions

# Sneaky Pieces: prototype decisions

**Before anything else:** the boards are played by clicking squares with a mouse. Keyboard-only will not work.

## 1. Look
- Theme: a sneaky night in the school library (ow-library).
- Palette: chalk green #2f5d50 (floor), paper white #fbfaf5 (small props), pencil yellow #ffcf33 (next target), ink blue #2d5bd1 (player piece), hazard red #e5262f (danger only).
- Guards are "night watchers". The engine chooses which chess pieces they are and how they patrol.
- Words stay few: big numbers on targets and small pictures where the tool allows.
- Key art prompt: "A view looking down at a small 6 by 8 chess-style board in a cosy school library at night, a blue rook sliding past a watchful guard piece, yellow target pieces ahead, a few small tables on the board, one red danger square, warm lamp light, playful and sneaky mood, no text, logos or interface."

## 2. Story beats and boards
| Board | Story line | Piece | Targets | Guards | Tables | Cracked | Guard beat | New thing |
|---|---|---|---|---|---|---|---|---|
| 1 | Sneak in. | Rook | 2 | 0 | 0 | 0 | none (no guards) | Straight moves, number order |
| 2 | Someone's awake. | Rook | 3 | 1 | 0 | 0 | 3.5 s | Timing past a guard |
| 3 | Slip between desks. | Bishop | 3 | 2 | 2 | 0 | 3.5 s | Diagonals and blocked lines |
| 4 | Creaky floor. | Knight | 4 | 3 | 1 | 2 | 3.5 s | L-shaped jumps and cracks |
| 5 | The great escape. | Queen | 6 | 4 | 2 | 3 | 3.5 s | Many choices, longest plan |

## 3. Flow (one 5 minute go)
These are target times, not limits. The engine does not move a group on.
- 0:00 Start the kitchen timer. Rules card.
- 0:15 Board 1.
- 0:35 Board 2.
- 1:10 Board 3.
- 2:00 Board 4.
- 3:05 Board 5.
- 4:15 Target finish.
- 5:00 Timer rings: hands off, say the board, swap.

One child clicks and three advise. Pass the mouse at each new board, so all four get a turn if the group gets far enough. Other tables watch on the projector.

## 4. Rules the player reads
Show each line beside a picture.
1. **Click to move.**
2. **Eat 1, then 2, then 3.**
3. **Don't stop where guards can get you.**
4. **Caught = lose a heart. 3 hearts.**

The piece picture on each board shows how it moves: straight (rook), diagonal (bishop), L (knight), any line (queen).

## 5. Scoring
- For the club: the only thing a group reports is **the board it reached**.
- The engine also counts time, adds 5 s per hit, shows hits at the end, and ranks by boards cleared and then time. It cannot be described as having no ranking, so keep the leaderboard off the projector.

## 6. The end
- **Timer rings first:** the game does not stop or show a summary. The adult says "hands off", the group notes the board it was on, and the game is restarted for the next group. A stopped go posts no result to the leaderboard. The board reached still counts for the club.
- **Wall chart:** five board pictures. Each group puts a sticker on the board it reached (being on board 4 means they reached board 4).
- **All 5 cleared early:** the engine ends the game and shows its result. The group can explain its cleverest move to the table.
- **Hearts run out:** the go can end before 5 minutes. The group records the board it was on.
- Every group gets the same boards, so watching tables may learn some moves.

## 7. Playtest questions
1. Can a group clear board 1 in about 20 s without adult help?
2. How far do groups get in 5 minutes? Is reaching board 5 by about 3:05 realistic?
3. Can children tell which squares are dangerous before they move?
4. Do they understand cracked squares from what they see?
5. Do the three advisers talk about two or more moves ahead?
6. Can pupils with dyslexia play without having the rules read aloud?
7. Does losing all hearts upset anyone, especially on board 2?
8. Is the current board number easy to see when the timer rings?

## Plan numbers
5 boards, 10 guards in total (0, 1, 2, 3, 4), 18 targets in total, no game time limit, 300 s turn kept by an adult, 4 children per go with 1 at the mouse.

Said to the creator: 1. This puzzle cannot be played with the keyboard: children click a square with a mouse. Can you keep one working mouse (or a laptop-style touchpad) on each of the two PCs? The design depends on it.
2. The game cannot stop itself at 5 minutes or show a "how far you got" screen. Use your own timer, have the group note its board and put a sticker on a wall chart, and keep the game's leaderboard (boards cleared, then time) off the projector since you want no winner.

## Build plan

# Sneaky Pieces: build plan

1. **Game:** genre tactics, PC, played with the mouse (click a square). 5 boards of 6 x 8 squares, 3 hearts, no time limit in the game.
2. **Players:** mode "together", 4 per go. One child clicks and three advise. Pass the mouse at each new board.
3. **Theme:** a sneaky night in the school library (ow-library). Floor chalk green #2f5d50, small props paper white #fbfaf5, next target pencil yellow #ffcf33, player piece ink blue #2d5bd1, danger only hazard red #e5262f. Guards are "night watchers".
4. **Boards** (the engine places everything):

| Board | Story line | Piece | Targets | Guards | Tables | Cracked | Guard beat |
|---|---|---|---|---|---|---|---|
| 1 | Sneak in. | Rook | 2 | 0 | 0 | 0 | 3.5 s (no guards) |
| 2 | Someone's awake. | Rook | 3 | 1 | 0 | 0 | 3.5 s |
| 3 | Slip between desks. | Bishop | 3 | 2 | 2 | 0 | 3.5 s |
| 4 | Creaky floor. | Knight | 4 | 3 | 1 | 2 | 3.5 s |
| 5 | The great escape. | Queen | 6 | 4 | 2 | 3 | 3.5 s |

5. **Totals:** 18 targets and 10 guards.
6. **Rules card** (each line beside a picture, where the tool allows):
   1. Click to move.
   2. Eat 1, then 2, then 3.
   3. Don't stop where guards can get you.
   4. Caught = lose a heart. 3 hearts.
7. **On-screen words:** keep to the rules card and the short story lines. Use large target numbers and a movement picture for each piece (straight, diagonal, L, any line), where the tool allows.
8. **Pacing targets** (not limits): rules 0 to 15 s, board 1 15 to 35 s, board 2 35 to 70 s, board 3 70 to 120 s, board 4 120 to 185 s, board 5 185 to 255 s. This leaves 45 s spare in a 300 s go.
9. **Turn end:** an adult runs a 300 s timer. When it rings, say "hands off", note the board the group is on, and restart for the next group. A stopped go posts no result, but the board reached still counts for the club.
10. **Early end:** clearing all 5 boards or losing all 3 hearts ends the game. The group records the board it reached.
11. **Projector:** show play to the waiting tables and keep the leaderboard off it. Each group puts a sticker on a five-board wall chart.
12. **Key art prompt:** "A view looking down at a small 6 by 8 chess-style board in a cosy school library at night, a blue rook sliding past a watchful guard piece, yellow target pieces ahead, a few small tables on the board, one red danger square, warm lamp light, playful and sneaky mood, no text, logos or interface."
13. **Playtest checks:** board 1 cleared in about 20 s without help; board 5 reachable by about 185 s; children can spot dangerous and cracked squares; the current board number is easy to see when the timer rings; pupils with dyslexia can follow the rules; losing hearts does not upset anyone.

Said to the creator: - **Keyboard only will not work:** the boards are played by clicking squares. Can you keep one working mouse for each of the two PCs? Please test this before club day.
- **The 5 minutes and the winner:** the game cannot stop itself or show a summary when your time is up, so an adult says "hands off" and the group names its board. The game still ranks finished goes (boards cleared, then time, plus 5 s per hit) and ends early if all 3 hearts are lost, so keep the leaderboard off the projector.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":5,"hazards":10,"time_limit_s":null,"turn_limit_s":300,"players_at_once":4}

**Options:** Chess-piece guard puzzle as the pick: rv-options-list-more-than-you-keep; Board 1 has no guards, no cracked squares and 2 targets: gn-tactics-opening-board-no-guards; One child controls while the table plans aloud, and the relay option rotates drivers: pu-family-pc-home; Rook first, then knight and queen later for ages 10 and 11: pu-edu-age-bands; Guard beat of 3.5 s, up to 4 guards and 6 targets on the last board, no time limit in tactics, mouse clicking: Engine limits: tactics; Runner option with a 300 s limit and the note about the 41 s course: Facts of this brief

**Prototype:** Mouse needed despite the keyboard-only classroom PCs: none; Classroom palette, library theme, red kept for danger: pt-pal-classroom-learning; Key art shows one moment of play with no text or interface: cs-key-art-ui-text; Guards named by story role, not chess piece: gn-tactics-guard-kinds-auto; Five boards, each adding a new piece or rule, with ordered captures: gn-build-tactics-around-ordered-captures-and; Difficulty set by counts and piece choice, no hand-placed squares: cs-unsolvable-board; No guards on board 1 and a 3.5 s beat wherever there are guards: none; Target finish at 4:15, adult stops the go, stopped result is not posted: rv-stopped-from-outside; One child controls, three advise, mouse passes each board: cs-pc-classroom-lab; Report only the board reached and keep the leaderboard off the projector: none; Very short rules with pictures for pupils with dyslexia: none

**Build:** Mouse control instead of keyboard, raised with the creator: none; 5 boards of 6 x 8 with counts inside the engine ranges, placed by the engine: cs-unsolvable-board; Guard ramp 0, 1, 2, 3, 4 with no guards on board 1: gn-tactics-guard-ramp; Ordered captures, safe squares, a new piece or obstacle as boards progress, and a short story line per board: gn-build-tactics-around-ordered-captures-and; Last board planned to finish by 255 s, adult stops the go, stopped result not posted but board still counts: rv-stopped-from-outside; One child clicks while three advise, with play shown on the projector and the leaderboard kept off it: none; Guard beat of 3.5 s, the gentlest the engine allows: none; Few words, pictures and large numbers for pupils with dyslexia: none
