## Options

### 1. Sneaky Pieces
- **Genre:** tactics
- **Pitch:** Move a chess piece across small boards to reach the exit while guards step on a beat. Boards start very easy and get trickier.
- **Core loop:** Look at where the guards will go next, talk it over as a table, pick a move with the keys, watch the guards move, and retry the board at once if spotted.
- **Why it fits:** It uses chess movement, rewards planning a few moves ahead, and suits one keyboard player with three helpers. The board number reached is a natural, winner-free result.

### 2. Piece Swap Heist
- **Genre:** tactics
- **Pitch:** Each board gives a different chess piece, so the group must learn how a knight, rook or bishop can slip past the same style of guards.
- **Core loop:** See which piece you have, plan its route around the guard beat, move, and advance to the next piece puzzle.
- **Why it fits:** Changing pieces keeps chess lovers from getting bored, but the jumps between pieces could make the early boards harder for some pupils.

### 3. Guard Garden Walk
- **Genre:** runner
- **Pitch:** Walk through checkpoints while avoiding hazard circles, then reach a portal.
- **Core loop:** Steer past hazards, reach each checkpoint, and restart from it if caught.
- **Why it fits:** It works on a keyboard and shows progress clearly, but it tests steering more than logic and has no chess.

Ruled out: runner (It is about moving past hazards in real time, not working out moves like a logic problem.); battle (A sword fight with a boss has no chess or sneaking, and there is little for a table to reason about together.)

## Pick

**Sneaky Pieces.** It matches the pitch most directly: chess pieces, guards to sneak past and thinking ahead. A gentle first board, quick retries and picture-based cues suit the age group and the pupils with dyslexia. Ideas from the piece-swap option can come in on later boards once the group is confident.

Said to the creator: I suggest the chess-piece puzzle on 6 x 8 boards. Please check these on your classroom PCs before the club: that it plays fully with the keyboard alone, that a 5 minute timer can end the puzzle quietly and show the board reached (not a losing screen), and that on-screen text can be kept to a few words with pictures. I have not confirmed that the tool supports these. Each group would start again from board 1, so make the first boards very easy and note each group's board number yourself.

## Prototype decisions

# Sneaky Pieces: prototype decisions

## 1. Look
- A bright 6 x 8 board with large squares and strong contrast, readable on the projector.
- You are one chess piece. Its shape shows how it moves.
- Guards are chunky figures with an eye icon. A faded arrow shows each guard's next step.
- Squares that will be watched after the next beat show an eye and stripes, so colour is not the only clue.
- The exit is a glowing door.
- A big board number and a shrinking sand timer sit at the top.

## 2. Story beats
Told in pictures, with no story text.
- Boards 1 to 2: sneak out of the courtyard (rook).
- Boards 3 to 4: slip through the library (bishop).
- Boards 5 to 6: hop across the garden (knight).
- Boards 7 to 8: reach the treasure room (knight, then rook, with more guards).

## 3. Flow and times
These times are targets to check in playtests.
- 0:00: Press Enter. Board 1 appears and the 5:00 timer starts.
- 0:00 to 1:00: Boards 1 and 2, one guard each. Very easy, to teach moving and watching.
- 1:00 to 2:30: Boards 3 and 4, two guards each.
- 2:30 to 4:00: Boards 5 and 6, two then three guards.
- 4:00 to 5:00: Boards 7 and 8, three then four guards. A stretch goal.
- 5:00: The puzzle stops and shows the board reached. The next group presses Enter to start fresh at board 1.

Guards move only when the player moves, one beat per move. The table can argue for as long as they like, although the 5 minute timer keeps running.

## 4. Rules the player reads
Shown as three picture cards with a few words each.
- Arrow keys, then Enter: **Pick. Move.**
- Guard with an eye: **Don't be seen.**
- Door: **Get out.**

Arrow keys cycle through the squares the piece can legally reach. If spotted, the same board restarts at once with a small "Oops! Again" picture. There are no lives and no penalty.

## 5. Scoring
- The only result is the furthest board reached, such as a big "5" with five lit doors.
- No points, move counts, leaderboard or winner.

## 6. What happens at the end
- At 5:00 the board freezes. A calm card shows "You reached" and the board number.
- No losing screen or sad sound.
- If a group clears board 8 early, the same card appears with all eight doors lit and a treasure picture.

## 7. Playtest questions
- Can a child clear board 1 within 30 seconds without help from an adult?
- Do the arrows and striped squares make the guards' next move clear?
- Is choosing a square with the arrow keys quick, especially for the knight?
- Does the table talk and plan, or just guess and retry?
- How far do groups get in 5 minutes, and is any board a wall?
- Can pupils with dyslexia play from the pictures alone?
- Can the watching tables follow it on the projector?
- Does a group on its second visit get bored replaying the early boards?

Said to the creator: I've planned 8 boards with 18 guards in total, easy at the start, with a 5 minute limit that ends calmly on the board reached. Guards move only when your pupils move, so each table has time to argue it out, and there's no limit per turn. Every group starts again at board 1, so watching tables may pick up some solutions. Try it with one group to see whether that spoils the fun and how far they get.

## Build plan

1. **Setup:** genre tactics, PC, keyboard only (no mouse needed anywhere). One player at the keyboard. 8 boards, each 6 columns x 8 rows. 18 guards in total. Time limit 300 s for the whole run, with no turn limit.
2. **Keys:** Enter starts from the title picture. Arrow keys cycle through legal destination squares, with a thick outline and a ghost piece on the chosen one. Enter moves. Right/Down go to the next square and Left/Up to the previous one, in reading order, wrapping round.
3. **Beat:** guards move one step only after the player moves. There is no real-time guard movement.
4. **Guard sight:** a guard watches its own square and the 1 square it is facing. Guards walk fixed, repeating routes (back and forth, or a small loop) and turn to face their next step.
5. **Spotted:** after the guards move, the player is spotted if on a watched square. A rook or bishop is also spotted if its slide crosses a square watched at the moment of moving, and it cannot slide through a guard. A knight is checked only where it lands. Landing on a guard is not allowed. Reaching the door clears the board at once, before the guards move.
6. **Warnings:** show a faded arrow for each guard's next step. Mark squares watched after the next beat with stripes and an eye icon. Mark squares watched now with a solid shade and an eye, so the two look different without relying on colour.
7. **Boards** (piece, guards, fewest moves to the door):

| Board | Place | Piece | Guards | Fewest moves |
|---|---|---|---|---|
| 1 | Courtyard | Rook | 1 | 2 |
| 2 | Courtyard | Rook | 1 | 3 |
| 3 | Library | Bishop | 2 | 3 |
| 4 | Library | Bishop | 2 | 4 |
| 5 | Garden | Knight | 2 | 4 |
| 6 | Garden | Knight | 3 | 5 |
| 7 | Treasure room | Knight | 3 | 5 |
| 8 | Treasure room | Rook | 4 | 6 |

8. **Board checks:** run every board through a solver covering all guard positions. Each must be solvable with exactly the fewest moves listed. On bishop boards, the start and door must be the same square colour. On board 1, the guard must be clearly away from the most obvious route. From board 3, moving straight towards the door without planning should get the player spotted.
9. **Retry:** show an "Oops! Again" picture for about 1 s, then reset the same board and its guards. No lives, penalty or sad sound. The 300 s timer keeps running.
10. **Board cleared:** light one door, show a short happy picture for about 1 s, then load the next board.
11. **Screen:** large board number and shrinking sand timer at the top, plus a row of 8 doors. Use large squares and strong contrast for the projector.
12. **Rule cards:** three picture cards on the start screen: "Pick. Move.", "Don't be seen.", "Get out." No story text.
13. **Time up:** at 300 s, freeze the board and ignore moves. Show a calm card with "You reached", the board number and that many lit doors. The board reached is the one on screen, so a group still on board 1 sees "1".
14. **All clear:** if board 8 is cleared early, stop the timer and show the same card with 8 lit doors and a treasure picture.
15. **Next group:** after a 3 s input lock on the end card, Enter returns to a fresh start at board 1 with a full timer. No points, move counts or leaderboard.
16. **Playtest targets:** board 1 cleared within 30 s without adult help, boards 1 to 2 by about 1:00, boards 3 to 4 by 2:30, boards 5 to 6 by 4:00. If most groups stick on one board, make that board easier.

Said to the creator: I've written the build plan: 8 boards that get harder, 5 minutes per group, keyboard only, and very few words on screen. I made one rule more exact: a guard sees its own square and the one square in front, which should be easy for the children to predict. The difficulty and timings are still targets, so try it with one table before the whole club, especially board 1 and the knight controls.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":18,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
