## Options

### 1. The Tournament Gauntlet
- **Genre:** tactics
- **Pitch:** A ladder of 6 x 8 boards where you steer a knight or rook past guards who patrol on a beat. Boards get steadily harder, from a one-guard warm-up to tight multi-guard puzzles that would test your 1600 player.
- **Core loop:** Read the guard patrols, plan a route a few beats ahead, move your piece, get past to the goal, then take on the next board. Clear as many as you can in ten minutes, with fewer moves breaking ties.
- **Why it fits:** It matches your guarded-board idea, uses real knight and rook movement, rewards planning ahead, and a long ladder lets beginners and strong players each show how far they got.

### 2. Knight School, Rook School
- **Genre:** tactics
- **Pitch:** Boards alternate between knight and rook, so the same kind of patrol has to be solved with a very different piece.
- **Core loop:** Check which piece you have, read the beat, plan the route, clear the board and switch piece.
- **Why it fits:** It stretches chess thinking and keeps the session varied, though switching pieces may trip up the youngest beginners early on.

### 3. The Long Patrol
- **Genre:** tactics
- **Pitch:** A short set of dense, difficult boards where the aim is to find the most economical route through overlapping patrols.
- **Core loop:** Study the whole board, work out the guard cycle, execute a precise route and try to use as few moves as possible.
- **Why it fits:** It gives the deepest thinking, but beginners could get stuck on an early board for much of the round, which makes the leaderboard feel less fair.

Ruled out: runner (Walking checkpoints and dodging hazard circles does not use chess movement or turn-by-turn planning.); battle (A sword fight against one fixed boss has nothing to do with guarding boards or thinking ahead like chess.)

## Pick

**The Tournament Gauntlet.** A gentle-to-hard ladder suits ages 8 to 15 and mixed strength: everyone makes progress, the top player still has something to chase, and boards cleared with fewer moves as tie-break gives a clear ranking. Knight and rook boards from the second option can be mixed in once each piece has been introduced.

Said to the creator: Each child plays their own copy, so with four laptops and twelve members you will need three ten-minute heats, or about half an hour plus changeover. Children waiting may see the boards and learn the solutions, so seat them away from the screens if you want it to be fair. Please also check on one laptop that the ten-minute freeze, the progress count and the leaderboard with the fewer-moves tie-break work as you described, as I can't confirm from here that the tool provides them. If it does not, an adult with a timer and a sheet of paper can do the same job.

## Prototype decisions

# The Tournament Gauntlet: prototype decisions

## 1. Look
- A clean 6 x 8 chessboard in cream and dark green, readable on a laptop screen.
- Your piece is a bright gold knight or rook. Guards are dark red.
- Each guard's patrol path is drawn faintly, with an arrow showing its next step.
- The goal square glows.
- The top bar shows a large tournament clock, the board number and your move count. The clock turns red in the last minute.

## 2. Story beats
- **Start:** "The club trophy is locked at the top of the tower. Twelve guarded halls stand in the way."
- **Boards 1 to 3, The Courtyard:** learn how the rook, the knight and the guard beat work.
- **Boards 4 to 6, The Corridors:** two guards, and waiting for the right beat starts to matter.
- **Boards 7 to 9, The Great Hall:** crossing patrols that need planning several moves ahead.
- **Boards 10 to 12, The Tower:** tight puzzles meant to stretch your strongest player.

## 3. Flow and times
The times are targets to guide board design. There is one shared 10 minute clock and no limit per board.

| Boards | Piece | Guards on each | Target time for the group of boards |
|---|---|---|---|
| 1, 2, 3 | Rook, knight, rook | 1, 1, 2 | 1.5 min |
| 4, 5, 6 | Knight, rook, knight | 2, 2, 3 | 2.5 min |
| 7, 8, 9 | Rook, knight, knight | 3, 3, 4 | 3.5 min |
| 10, 11, 12 | Knight, rook, knight | 4, 5, 5 | 5 min or more |

The targets add up to more than 10 minutes on purpose, so that finishing the ladder is rare.

For a club night, 12 players on 4 laptops makes three waves of 10 minutes, about 40 minutes with changeovers. Waiting players should sit where they cannot see the solutions.

## 4. Rules the player reads
1. Get your piece to the glowing square.
2. Your piece moves like a real rook or knight.
3. Each time you move, every guard takes one step. Guards wait while you think, but your clock does not.
4. If a guard catches you, or you move onto or through a guard, the board restarts. Your moves still count.
5. Clear as many boards as you can in 10 minutes.

Controls: arrow keys to choose a square, Enter to move, R to restart the board.

## 5. Scoring
- Rank first by boards cleared.
- Ties go to the player who used fewer moves to clear them, including moves from failed attempts and restarts on those boards.
- Moves on the unfinished board do not count, so trying the next one never hurts your rank.
- Players still level share the place.

## 6. What happens at the end
- At 10:00 the board freezes where it is.
- The screen shows boards cleared, moves used and the board reached.
- The result goes on the leaderboard.
- Anyone who clears all 12 sees the trophy and their finishing time. The time is for bragging only and does not change the rank.

## 7. Playtest questions
- Can an 8 year old beginner clear boards 1 to 3 without help?
- Does the 1600 player get stuck or slow down by boards 10 to 12, and does anyone finish too early?
- Do players understand that guards move only when they do?
- Are the path arrows enough to plan ahead, or do they give too much away?
- Does restarting after a catch feel fair?
- Is moving with arrow keys and Enter quick enough under the clock?
- Does every board have at least one confirmed solution?

Said to the creator: I've planned a ladder of 12 boards with 35 guards in total, on one 10 minute clock. One choice to check: guards step only when the player moves, so the "beat" rewards thinking ahead rather than quick fingers, while the clock keeps it tense. Ties go to fewer moves on cleared boards, including retries. With four laptops, allow about 40 minutes for all twelve children, and check during your trial run that results from all four can be compared on the leaderboard.

## Build plan

1. **Setup:** genre tactics, 12 boards, each 6 columns (a to f) x 8 rows (1 to 8). One player per copy, keyboard only. One shared clock of 600 s with no per-board or turn limit. 35 guards in total.
2. **Look:** cream and dark green squares, gold player piece (rook or knight shape), dark red guards, glowing goal square. Draw each patrol path faintly, with an arrow showing that guard's next step. The top bar shows the clock (mm:ss, large), "Board N of 12" and the move count. The clock turns red at 1:00 remaining.
3. **Start screen:** the player enters a name, reads the story line "The club trophy is locked at the top of the tower. Twelve guarded halls stand in the way.", the 5 rules and the controls, then presses Enter. The clock starts on that press.
4. **Rules text:** (1) Get your piece to the glowing square. (2) Your piece moves like a real rook or knight. (3) Each time you move, every guard takes one step. Guards wait while you think, but your clock does not. (4) If a guard catches you, or you move onto or through a guard, the board restarts. Your moves still count. (5) Clear as many boards as you can in 10 minutes.
5. **Controls:** arrow keys move a selection cursor 1 square, Enter moves the piece there, R restarts the board. Highlight legal destinations. Enter on an illegal square does nothing and costs no move. There is no wait or pass key.
6. **Movement:** the rook moves 1 or more squares in a straight line along a row or column. The knight moves in an L (2 + 1) and jumps over anything in between.
7. **Turn order:** (a) The player moves and the move count goes up by 1. (b) If the destination holds a guard, or a rook passes through a guard's square, the board restarts. (c) If the destination is the goal, the board is cleared and guards do not step. (d) Otherwise every guard steps 1 square along its patrol. (e) If a guard lands on the player, the board restarts.
8. **Patrols:** fixed, repeating routes of orthogonal 1-square steps, either back-and-forth or a loop. Each repeats every 2, 4, 6 or 8 beats. Guards may share or cross squares without affecting each other. No patrol covers the start or goal square on boards 1 to 3.
9. **Board table** (board: piece, guards, shortest solution in moves):
   - Courtyard: 1: rook, 1, 2 to 3. 2: knight, 1, 3. 3: rook, 2, 3 to 4.
   - Corridors: 4: knight, 2, 4. 5: rook, 2, 4 to 5. 6: knight, 3, 5.
   - Great Hall: 7: rook, 3, 6 to 7. 8: knight, 3, 6 to 7. 9: knight, 4, 7 to 8.
   - Tower: 10: knight, 4, 8 to 10. 11: rook, 5, 9 to 11. 12: knight, 5, 10 to 12.
10. **Time targets for tuning:** boards 1 to 3 take 90 s, 4 to 6 take 150 s, 7 to 9 take 210 s, 10 to 12 take 300 s or more. The total is at least 750 s against a 600 s clock, so finishing is rare.
11. **Solvability check:** run a breadth-first search on every board over (player square, guard beat), using the exact rules in item 7. Every board must have a solution, and its shortest length must fall in the range in item 9. Change the layout if it fails.
12. **Restart:** a catch or R puts the piece and all guards back to their starting positions. Show a catch for about 1 s with the guard highlighted. The move count is kept and the clock keeps running. R adds no move.
13. **Between boards:** show "Board cleared" for about 1 s, then load the next one. Show the area name when boards 1, 4, 7 and 10 load. The clock keeps running.
14. **Scoring:** rank by boards cleared (higher first), then by total moves spent on cleared boards (fewer first), including failed attempts and restarts on those boards. Moves on the unfinished board are left out. Equal results share the place.
15. **End:** at 600 s, freeze the board and ignore moves and restarts. Show boards cleared, scoring moves and board reached, and send the result to the leaderboard. Clearing board 12 ends the run early with the trophy and the finishing time, which does not affect rank.
16. **Playtest:** check that an 8 year old can clear boards 1 to 3 unaided, the 1600 player slows by boards 10 to 12, players understand that guards move only when they do, the arrows help without giving too much away, restarts feel fair, and the keyboard controls are quick enough.
17. **Club night:** 3 waves of 4 players on 4 laptops, about 40 minutes with changeovers. Seat waiting players where they cannot see the screens.

Said to the creator: Here is the build plan for The Tournament Gauntlet: 12 boards, 35 guards and one 10 minute clock. Every board has to pass an automatic check that it can be solved. There is no wait button, so players who need to let a guard pass must spend a move going somewhere safe, which counts in the tie-break if they clear that board. On club night, check early that results from all four laptops show up together on the leaderboard.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":35,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
