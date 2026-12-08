## Options

### 1. The Tea Table Gambit
- **Genre:** tactics
- **Pitch:** Four boards where an old friend from the chess set slips past sentries to take targets in order, while the tea drinkers offer their counsel. A dignified club hall, with strong contrast between pieces and board as the aim.
- **Core loop:** Study the board, hear the advice, click a square, capture the next target and stay off the squares the sentries attack. The mouse passes to another member after each board. Board 1: rook, 2 targets, no sentries. Board 2: bishop, 3 targets, 1 sentry. Board 3: rook, 4 targets, 1 sentry, 3 tables blocking lines. Board 4: knight, 5 targets, 2 sentries, tables and cracked squares. Sentries move every 3.5 s.
- **Why it fits:** It settles 'puzzles with old friends' as one shared puzzle: one person at the mouse and the room advising. Nothing on a clock ends play, difficulty grows mainly through planning, and a shaky member only has to click a square.

### 2. The Club Ladder
- **Genre:** tactics
- **Pitch:** A six-board challenge for the sharp ones. Everyone gets the same boards, so members can compare their lines over tea.
- **Core loop:** Each member plays the whole set alone, using rook, bishop, queen and knight across six boards, rising to 6 targets and 3 sentries at 3.5 s. The leaderboard ranks by boards cleared, then by time, with 5 s added for each hit.
- **Why it fits:** It settles 'sociable' as friendly rivalry between individual attempts instead of a shared puzzle. It suits the sharp members, but the ranking by time does not favour slow, careful players like Harold.

### 3. The Gallery Stroll
- **Genre:** runner
- **Pitch:** A quiet evening walk through a gallery, visiting the old chess friends one by one while keeping clear of sentry posts. It tests whether a board is needed at all.
- **Core loop:** Walk with the keyboard to 6 checkpoints in order, each named for a piece, go round the marked hazard circles and finish at the portal. Members take turns, one walk each, with no time limit.
- **Why it fits:** It settles 'slipping past sentries' as literally walking past them, using the keyboard you mentioned. It drops the chess puzzle itself and asks for steadier hands, so it is a comparison rather than my recommendation.

Ruled out: battle (A sword fight needs quick movement and aiming, has no chess puzzle, and is a poor match for a dignified club with some shaky hands.)

## Pick

**The Tea Table Gambit.** It keeps what you asked for, chess pieces slipping past sentries, and makes the onlookers' advice part of the game. Clicking is all it asks of the hands, and the first board lets people learn with no sentry at all.

Said to the creator: There is no time limit, but sentries do not wait: they move every 3.5 seconds, the slowest possible, even while Harold is thinking, and there are 3 hearts and no pause. A clock also counts up and is used to rank equal results, though it never ends a game. The puzzle is played by clicking squares with the mouse, not with the keyboard. I also cannot promise a setting that enlarges the pieces, so please try the first board on your monitor with a few members.

## Prototype decisions

# The Tea Table Gambit

## 1. Look
- A quiet club hall: dark wood surround, deep green accents, warm lamplight.
- Board squares in pale cream and dark walnut. Your piece is bright ivory with a dark outline. Sentries are deep burgundy. These colours are the aim, to be checked from the furthest tea chair.
- The next target and the attacked squares should be readable across the room.
- Plain, large wording where text appears. No cartoon faces and no childish sounds.

## 2. Story beats
- **Board 1, The Rook Returns:** "Your old friend the rook stretches his legs. Take the two marks in order."
- **Board 2, The Bishop's Errand:** "A sentry is on duty. The bishop prefers the quiet diagonal."
- **Board 3, Between the Tea Tables:** "The rook is back, but the tables are in his way."
- **Board 4, The Knight's Gambit:** "Two sentries, a worn floor, and one knight who can leap."

## 3. Flow (rough guide only, nothing is cut off)
| Approx. time | Board | Piece | Targets | Sentries | Tables | Cracked | What is new |
|---|---|---|---|---|---|---|---|
| 0:00 | Rules read aloud | | | | | | |
| 0:30 to 2:00 | 1 | Rook | 2 | 0 | 0 | 0 | Moving and capture order |
| 2:00 to 4:30 | 2 | Bishop | 3 | 1 | 0 | 0 | A sentry and diagonal moves |
| 4:30 to 8:00 | 3 | Rook | 4 | 1 | 3 | 0 | Blocked lines |
| 8:00 to 14:00 | 4 | Knight | 5 | 2 | 3 | 3 | Leaps, two sentries, cracks |

Every sentry moves every 3.5 s, the gentlest beat available. The mouse can pass to another member after each board, as a club custom.

## 4. Rules the player reads
1. Click a square to move your piece. It moves as it does in chess.
2. Capture the targets in their numbered order.
3. Do not finish on a square a sentry attacks.
4. Sentries move every 3.5 seconds and do not wait while you think. Watch where they go next.
5. You have 3 hearts. Each hit also adds 5 seconds to your time.
6. There is no time limit. The game does record your time.

## 5. Scoring
- The leaderboard ranks by boards cleared first, then by time, with 5 s added per hit.
- Hits are shown at the end.
- Everyone gets the same four boards, so members can compare their lines over tea.

## 6. At the end
- The result shows boards cleared, time and hits, followed by the leaderboard.
- Suggested club custom: the player names the best (or worst) piece of advice from the tea table.

## 7. Playtest questions
1. Can a member in the furthest chair tell your piece, the sentries and the next target apart?
2. Can a shaky hand click the intended square every time?
3. Can someone like Harold think at length on boards 2 to 4 without losing hearts unfairly to moving sentries?
4. Are the attacked squares and cracked squares understood without explanation?
5. Does board 4 still give the strong chess players something to chew on?
6. Does anyone mind seeing a time on the leaderboard?

Said to the creator: No timer will cut anyone off, but two things matter for Harold: the sentries still move every 3.5 s while he thinks, and the game records time. The leaderboard ranks by boards cleared, then time, with 5 s added per hit. Also, the board is played by clicking with the mouse, not with the keyboard. I can't promise a setting for piece size, so please check from the tea chairs on your large monitor that the pieces are big and clear enough.

## Build plan

1. **Game:** genre tactics, title "The Tea Table Gambit", PC, played with the mouse by clicking a square. One player at a time. 4 boards of 6 x 8 squares. No time limit (time_limit_s: null, turn_limit_s: null).
2. **Board 1, The Rook Returns:** rook, 2 targets, 0 guards, 0 tables, 0 cracked squares, beat 3.5 s. Story: "Your old friend the rook stretches his legs. Take the two marks in order."
3. **Board 2, The Bishop's Errand:** bishop, 3 targets, 1 guard, 0 tables, 0 cracked squares, beat 3.5 s. Story: "A sentry is on duty. The bishop prefers the quiet diagonal."
4. **Board 3, Between the Tea Tables:** rook, 4 targets, 1 guard, 3 tables, 0 cracked squares, beat 3.5 s. Story: "The rook is back, but the tables are in his way."
5. **Board 4, The Knight's Gambit:** knight, 5 targets, 2 guards, 3 tables, 3 cracked squares, beat 3.5 s. Story: "Two sentries, a worn floor, and one knight who can leap."
6. **Placement:** the engine places all pieces and checks that each board can be solved. Every player gets the same boards. Do not hand-place squares.
7. **Look (aim):** dignified club hall, dark wood, deep green, warm lamplight. Cream and walnut squares, bright ivory player piece with a dark outline, burgundy sentries. Pieces, next target number and attacked squares as large and high in contrast as the tool allows. Plain large wording, no cartoon faces, no childish sounds.
8. **Rules shown to the player:**
   1. Click a square to move your piece. It moves as it does in chess.
   2. Capture the targets in their numbered order.
   3. Do not finish on a square a sentry attacks.
   4. Sentries move every 3.5 seconds and do not wait while you think. Watch where they go next.
   5. You have 3 hearts. Each hit also adds 5 seconds to your time.
   6. There is no time limit. The game does record your time.
9. **Scoring and end screen:** show boards cleared, time and hits, then the leaderboard. Rank by boards cleared, then time including 5 s per hit.
10. **Club customs (spoken, not built):** pass the mouse to another member after a board if you like. At the end, the player names the best or worst advice from the tea table. The leaderboard records a go, so a shared go is the table's joint effort.
11. **Playtest:** check from the furthest chair that pieces, sentries and target numbers are distinct. Check that shaky hands can click the intended square. Watch whether a long think on boards 2 to 4 costs hearts. Check that board 4 satisfies the strong players and that nobody minds the recorded time.

Said to the creator: - Nothing cuts Harold off on a clock, but the sentries keep moving every 3.5 seconds while he thinks, and there are only 3 hearts. The leaderboard also ranks by boards cleared and then by time, so a long thinker places below a quicker player who cleared the same number. Please watch both at the first tea.
- The boards are played by clicking with the mouse, not with the keyboard. Large, clear pieces are the aim, but I can't promise a size setting, so check the view from the furthest chair.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chess puzzle with sentries as the genre, within 3 to 6 boards of 6 x 8: none; Three options that differ in goal structure and way of playing together, one testing the board assumption: rv-options-list-more-than-you-keep; Sentries held at 3.5 s, with difficulty rising through targets and tables: gn-tactics-hard-without-fast-beat; Four boards for the shared game and six for the keen solvers: gn-tactics-board-count; Mouse passes to another member after each board while others advise: pu-family-pc-home; Leaderboard comparison on identical boards, ranked by boards then time: none; No time limit, and telling the creator that the mouse is used and the clock only counts up: none; Onlookers given the role of calling advice: th-mda-fellowship

**Prototype:** Club hall look with strong contrast and readable targets and attacked squares: gn-turn-taking-tactics-time-trial; Sentries are themed guards, with no added mechanics: pt-proto-genre-honesty; Four boards with a short story line each, using ordered captures and safe squares: gn-build-tactics-around-ordered-captures-and; Board 1 has 2 targets, no sentries and no cracks: gn-tactics-opening-board-no-guards; Sentries stay at 3.5 s; difficulty grows through targets, tables and piece: gn-tactics-hard-without-fast-beat; Knight, two sentries and cracked squares on the last board: cs-unsolvable-board; No time limit; ranking by boards cleared, then time with hit penalty; mouse control: none; Mouse passes between members after each board as a club custom: none

**Build:** Four boards on 6 x 8, with piece, target, guard, table and cracked-square counts as approved: gn-build-tactics-around-ordered-captures-and; Every guard at 3.5 s; difficulty grows through targets, tables and piece choice: gn-tactics-hard-without-fast-beat; No guards on board 1, then 1, 1 and 2: gn-tactics-guard-ramp; No hand-placed squares; the engine places and checks each board: cs-unsolvable-board; Ordered targets serve as the goal on each board: cs-inventory-wish; No time limit, with ranking by boards cleared, then time plus 5 s per hit: none; Mouse control and the same boards for every player: none; Dignified club hall look and spoken club customs: none
