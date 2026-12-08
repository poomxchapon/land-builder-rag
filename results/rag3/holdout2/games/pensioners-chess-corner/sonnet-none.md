## Options

### 1. The Long Diagonal
- **Genre:** tactics
- **Pitch:** Your old friends the knight, bishop and rook slip past sentries to reach the far side of a 6 x 8 board. Each board is a quiet problem to be solved, like the chess column in a newspaper.
- **Core loop:** Study the sentries' pattern, choose a square for your piece, watch the sentries answer on their beat, and carry on until you reach the exit. If caught, try the board again.
- **Why it fits:** It uses the chess knowledge members already have. A single board in view suits a large monitor and a tea-time audience who want to point and advise. Players can take turns, and careful thought counts for more than quick hands.

### 2. The Club Ladder
- **Genre:** tactics
- **Pitch:** A set of numbered boards that rise from gentle to fiendish, each introducing one piece or one sentry habit. Members take turns and a leaderboard records who solved what, by moves taken and never by time.
- **Core loop:** Pick a rung, solve it in as few moves as you can, then hand the keyboard to the next member.
- **Why it fits:** It serves both the sharp and the shaky, since easy rungs welcome newcomers and hard ones keep the old hands busy. It adds a friendly rivalry to the social club.

### 3. The Garden Walk
- **Genre:** runner
- **Pitch:** A stroll through checkpoints in a formal garden, steering round hazard circles to reach a gate.
- **Core loop:** Walk to the next checkpoint with the keys, avoid the circles, and start again from the last checkpoint if touched.
- **Why it fits:** It is calm to look at and simple to explain, but it asks for steady hands on the keys and uses none of the members' chess.

Ruled out: runner (It depends on steering with the keys, which will be hard for shaky hands, and has no chess in it.); battle (A sword fight against a boss needs quick reactions and is not the dignified chess puzzle you asked for.)

## Pick

**The Long Diagonal.** It is exactly what you described: chess pieces slipping past sentries, thought over for as long as anyone likes. It starts with gentle boards and builds up, so it can borrow the ladder's best idea without making anyone feel ranked.

Said to the creator: There will be no timer in the design, so Harold may take his forty minutes. The sentries move on a beat, and I intend that beat to follow the player's moves, not the clock; please check this in the first trial, because if the tool runs the beat on its own time it would not suit your members. Large pieces and strong contrast are my aim, but try it on your monitor from where the tea drinkers sit before calling it done. Please also have one of your shakier members try the keys early, so we can see whether a stray press causes trouble. If it does, a helper could press keys while that member calls out the move.

## Prototype decisions

# The Long Diagonal: prototype decisions

## 1. Look
- One 6 x 8 board fills as much of the large monitor as it can, in a calm club-room style: cream and deep green squares, dark wood border.
- Large, traditional chess silhouettes for the knight, bishop and rook. No faces and no cartoon effects.
- Sentries are dark red with a shape unlike any chess piece, so they differ by outline as well as colour.
- The chosen square has a thick, high-contrast frame. The exit is a gold square marked EXIT.
- Large, plain lettering. Each sentry's next step is shown with a bold arrow.

## 2. Story beats
Six problems, presented like a newspaper chess column.
1. **The Knight Steps Out:** one sentry, learn the beat.
2. **The Bishop's Walk:** one sentry, use the diagonals.
3. **The Rook's Corridor:** two sentries, wait for a gap.
4. **The Knight Returns:** two sentries, leap past a patrol.
5. **The Bishop in Company:** three sentries, timing matters.
6. **The Long Diagonal:** three sentries, the finest problem, ending on a long bishop move to the exit.

## 3. Flow and times
There is no clock. These are only estimates for planning a tea-time sitting.
- Title and rules: about 1 minute.
- Problems 1 and 2: about 2 to 5 minutes each.
- Problems 3 and 4: about 4 to 8 minutes each.
- Problems 5 and 6: about 5 to 15 minutes each.
- Whole set: roughly 25 to 60 minutes, and longer is perfectly welcome.

Players may take turns, one problem each.

## 4. Rules the player reads
- Bring your piece to the gold EXIT square.
- Your piece moves as it does in chess.
- Choose a square with the arrow keys, then press Enter to move.
- The sentries move one beat after you do. They wait while you think.
- The arrows show where each sentry goes next.
- If you finish on a sentry's square, or a sentry steps onto yours, you are caught. Try the problem again.
- Take as long as you like.

## 5. Scoring
- Each solved problem records the number of moves in the successful attempt. Fewer is neater.
- Each problem has a "par" number of moves, as a gentle challenge.
- Time is never counted. Retries are unlimited and carry no penalty.
- A leaderboard, if used for friends racing on their own copy, should compare moves only.

## 6. What happens at the end
After each problem: "Solved in 7 moves. Par is 6." The next problem waits for Enter.
After the sixth: a quiet closing card, "The column is complete", listing the moves for each problem, with the choice to play again.

## 7. Playtest questions
- Can members with weaker eyes tell every piece, sentry and arrow apart from where they sit, including the onlookers?
- Can a member with shaky hands choose a square without unwanted moves? Does a held or double-tapped key cause trouble?
- Is it clear that the sentries wait until you move?
- Do strong chess players find problems 5 and 6 worth their while?
- Can newer or tired players finish problems 1 and 2 unaided?
- Does anything feel childish?

Said to the creator: I've planned six chess problems with 12 sentries in all, using the knight, bishop and rook. There is no timer: the sentries move only after the player does, so Harold may have his forty minutes. I've asked for large pieces, bold arrows and an Enter press to confirm each move. Please try it on your monitor with a member or two whose eyes or hands give them trouble.

## Build plan

1. **Game and device:** genre "tactics", desktop PC, keyboard only, one player at a time, no time limit and no turn limit. 6 problems, 12 sentries in total (1, 1, 2, 2, 3, 3).
2. **Board:** 6 columns (a to f) by 8 rows (1 to 8), row 1 at the bottom, a1 dark. At 1920 x 1080 each square is 120 px, so the board is 720 x 960 px. Scale to fit other screens. Title, move count and par go in a side panel.
3. **Look:** cream #F1E6C8 and deep green #2F5D46 squares, dark wood border 24 px. Piece silhouettes are 80% of square height, ivory with a 4 px black outline. Sentries are dark red #8B1E1E shields with a 4 px white outline. Next-step arrows are at least 14 px thick, black with a white edge. Body text is at least 32 px, headings at least 56 px. No faces or cartoon effects.
4. **Cursor and exit:** the chosen square has a 10 px frame in black and bright yellow. The exit is a gold square with the word EXIT, still readable when the frame is on it. Mark legal destinations with a large dot.
5. **Keys:** arrow keys move the cursor one square and stop at the edges. Enter moves the piece only if the square is legal. Otherwise show "Your piece cannot move there" with no penalty.
6. **Shaky hands:** ignore auto-repeat from held keys. Ignore a repeat press of the same key within 250 ms. Enter must be released before it counts again. Ignore all input during movement and for 500 ms afterwards. This also applies to the result cards, so a double tap cannot skip them.
7. **Turn order:** the player moves (400 ms animation), then every sentry moves one square along its patrol (600 ms). Sentries never move otherwise. Patrols go back and forth, reversing at each end.
8. **Capture:** the player is caught by finishing on a sentry's square, or by a sentry stepping onto the player's square. Rook and bishop cannot slide through a sentry. Knights leap over. Reaching EXIT solves the problem at once, before the sentries move. Sentries never patrol the exit. On capture, show "Caught. Press Enter to try again" and reset that problem. Retries are unlimited.
9. **Draft layouts** (piece, start to exit; each patrol is listed from its starting square to its other end):
   1. The Knight Steps Out: knight b1 to e8. Sentry b4 to e4.
   2. The Bishop's Walk: bishop a1 to f8. Sentry a5 to f5.
   3. The Rook's Corridor: rook a1 to f8. Sentries a3 to f3, f6 to a6.
   4. The Knight Returns: knight e1 to b8. Sentries a4 to d4, f5 to c5.
   5. The Bishop in Company: bishop e1 to b8. Sentries a3 to d3, f5 to c5, b6 to e6.
   6. The Long Diagonal: bishop c1 to f8. Sentries f3 to b3, a5 to d5, d7 to d4.
10. **Check every layout before use:** run a breadth-first search over piece square plus sentry positions and directions. Each problem must be solvable, and par is the shortest solution found. Aim for par 3 to 5 on problems 1 and 2, 4 to 7 on problems 3 and 4, and 5 to 10 on problems 5 and 6. Move patrols if a layout is unsolvable or too easy. In problem 6, a shortest solution must end with a bishop move from a3 or b4 to f8 (at least 4 squares).
11. **Screens:** a title and rules card using the prototype's seven rules word for word, started with Enter. After each problem: "Solved in N moves. Par is P." and wait for Enter. After problem 6: "The column is complete", the moves for all six, and the choice to play again.
12. **Turns and scores:** between problems the next member may take the keyboard. Record only the moves of the successful attempt. Any leaderboard compares total moves across all six and never time.
13. **Playtest:** check readability from the onlookers' seats, held and double-tapped keys, whether it is clear that sentries wait, whether problems 1 and 2 can be finished unaided, whether 5 and 6 satisfy strong players, and whether anything feels childish.

Said to the creator: The build plan is ready, with large pieces, no clock and protection against held or double-tapped keys. The six board layouts are drafts I have not tested, so each must be checked as solvable and given its par before members play. It would be worth having one of your stronger players try problems 5 and 6.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":12,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
