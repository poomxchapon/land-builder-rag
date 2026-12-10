## Options

### 1. The Morning Delivery
- **Genre:** tactics
- **Pitch:** A croissant-themed chess puzzle: guide your pastry pieces across the bakery floor, past patrolling guards, one cosy board after another.
- **Core loop:** Read the 6 x 8 board, watch how the guards move on their beat, pick a piece, move it using its chess pattern, and reach the goal without being caught. Fewer moves and fewer catches give a better score.
- **Why it fits:** It is the brainy chess-and-guards game you described. A short run of boards can be sized for a five to eight minute coffee, with no countdown, and scores can be compared on a leaderboard.

### 2. The Daily Crumb
- **Genre:** tactics
- **Pitch:** A small set of harder boards, played like a crossword: few pieces, tight solutions, and pride in solving them neatly.
- **Core loop:** Study a board, plan a route, try it, retry when a guard catches you, and trim your move count.
- **Why it fits:** It suits adult regulars who like to think. It is less friendly to children and newcomers, and regulars may memorise the answers within a week.

### 3. Stroll to the Oven
- **Genre:** runner
- **Pitch:** A keyboard walk through the bakery, visiting checkpoints in order while avoiding hot spots, ending at a portal by the oven.
- **Core loop:** Walk to the next checkpoint, steer around hazard circles, restart from a setback, and finish at the portal.
- **Why it fits:** It is easy for children and quick to learn, but it has no chess pieces and much less of the clever, crossword feel.

Ruled out: battle (A sword fight against a boss is neither a chess puzzle nor the calm coffee-corner mood you want.); custom (The tool does not build other kinds of game, and the tactics type already covers your idea.)

## Pick

**The Morning Delivery.** It matches your chess pieces, guards and cosy cleverness most closely. Starting with easy boards and ending with trickier ones lets children join in while daily regulars still have something to chew on.

Said to the creator: Please check these before we go further. 1) Guards move on a beat. If that beat runs on a clock and not on your moves, an interrupted player could be caught while away, even with no countdown. We need to confirm this. 2) I have not confirmed that pieces can look like croissants. 3) Your counter PC is shared, so regulars would take turns on it. I have not confirmed that the leaderboard keeps names from all of them, survives closing the game, or can be reset weekly. Test this before promising a free pastry, and until then note the best score on paper. 4) The boards stay the same unless changed, so regulars may learn the solutions. You may want fresh boards from time to time.

## Prototype decisions

# The Morning Delivery: prototype decisions

## 1. Look
- A warm bakery floor seen from above, as a 6 wide by 8 tall board of cream and toasted-brown tiles.
- Your pieces are croissant-themed chess pieces. Each has a clear chess symbol on it, so its move is readable at a glance.
- Guards are hungry bakery visitors, such as a pigeon or a sneaky cat. The squares they will step to next are marked.
- The goal square is a delivery basket.
- Large pieces, large text and strong contrast. Danger is shown by shape as well as colour.

## 2. Story beats
1. Opening: "The first order is waiting. Get the croissant to the basket."
2. Board 2: "The pigeon is up early."
3. Board 3: "The cat has noticed the butter."
4. Board 4: "Rush hour on the bakery floor."
5. Board 5: "The last and biggest order of the morning."
6. Ending: "All delivered. Enjoy your coffee."

## 3. Flow with times
These times are estimates to check in playtests. There is no countdown.

| Part | Piece to learn or use | Guards | About |
|---|---|---|---|
| Name and rules | none | 0 | 30 s |
| Board 1 | Rook | 1 | 45 s |
| Board 2 | Bishop | 1 | 60 s |
| Board 3 | Knight | 2 | 75 s |
| Board 4 | Rook and bishop | 2 | 90 s |
| Board 5 | Knight and one other piece of the player's choosing | 3 | 120 s |
| Score and leaderboard | none | 0 | 30 s |

Total: about 7 and a half minutes.

## 4. Rules the player reads
- Bring a croissant to the basket.
- Each piece moves like its chess piece.
- Arrow keys choose a square. Enter picks up a piece or moves it.
- Guards take one step each time you move. If you stop to chat, they wait.
- If a guard catches you, the board starts again.
- Fewer moves and fewer catches mean a higher score.

## 5. Scoring
- Each finished board is worth up to 100 points.
- Lose 5 points for each move over the board's target. The target is the shortest solution.
- Lose 15 points for each catch on that board.
- A finished board is always worth at least 20 points.
- Moves are counted from the successful try. Earlier tries cost only the catch penalty.
- The best total is 500. Time never counts.

## 6. What happens at the end
- The player sees points for each board and the total.
- The score goes on the leaderboard under the player's name.
- On Saturday you read the top score and award the pastry.
- Suggested house rules: one name per person, best run of the week counts, and a tie means both get a pastry.

## 7. Playtest questions
1. Does a first-time player finish in 5 to 8 minutes?
2. Can a player aged 60 or over read the pieces and marked squares from a counter stool?
3. Do people understand how a knight moves without help?
4. Can a child finish board 3?
5. After an interruption, is it clear where you were?
6. Do many regulars reach 500? If so, the later boards need to be harder.
7. Do players learn the answers by replaying or watching others, and does that make the weekly prize feel unfair?
8. Can you tell this week's scores from last week's on the leaderboard?

Said to the creator: I've planned five bakery boards with nine guards in total, about seven and a half minutes by my estimate, with no countdown. Guards only step when the player moves, so an interrupted customer loses nothing. The top score is 500. Two things to check: whether the leaderboard lets you tell this week's scores from last week's (if not, jot down Saturday's winner and compare dates or note the scores yourself), and whether regulars start memorising the boards, since that could affect the pastry prize.

## Build plan

# The Morning Delivery: build plan

1. **Basics.** Genre: tactics. Windows PC, keyboard only. One player at a time. 5 boards, each 6 columns by 8 rows. 9 guards in total. No time limit and no turn limit. A full first run should take about 5 to 8 minutes.
2. **Controls.** Arrow keys move a cursor one square. Enter picks up the piece under the cursor, and Enter on a marked square moves it. Escape, or Enter on the same piece, puts it down at no cost. Legal squares are marked while a piece is held.
3. **Movement.** Rook: any distance in a straight line. Bishop: any distance diagonally. Knight: an L of 2 and 1, and it jumps. Rooks and bishops cannot pass through pieces, guards or blocked squares. Every piece is a croissant with a large chess symbol.
4. **Turns and guards.** Each player move is followed by exactly 1 step from every guard. Guards follow fixed, repeating patrols with no randomness. Each guard's next square is marked before the player moves. Nothing moves while the player is idle.
5. **Catches.** A catch happens if a piece ends its move on a guard, or a guard steps onto a piece. Sliding or jumping past a guard's next square is safe. A catch restarts the board: pieces and guards return to their starting places, the move count goes to 0 and the catch count for that board goes up by 1.
6. **Winning a board.** Any one croissant ending on the basket finishes the board. If the piece reaches the basket, the board is won before the guards step.
7. **Boards.** Targets are the shortest safe solution in moves.

| Board | Pieces | Guards | Patrol length (steps in the loop) | Target moves | Opening line |
|---|---|---|---|---|---|
| 1 | 1 rook | 1 pigeon | 2 | 2 to 3 | The first order is waiting. Get the croissant to the basket. |
| 2 | 1 bishop | 1 pigeon | 4 | 3 to 4 | The pigeon is up early. |
| 3 | 1 knight | 2 (cat, pigeon) | 2 and 4 | 4 to 5 | The cat has noticed the butter. |
| 4 | 1 rook, 1 bishop | 2 | 4 and 4 | 5 to 6 | Rush hour on the bakery floor. |
| 5 | 1 knight, plus rook or bishop chosen by the player | 3 | 2, 4 and 6 | 6 to 8 | The last and biggest order of the morning. |

8. **Board checks.** Search every board to confirm it can be solved and to set its exact target. On any board with a bishop as the only route, the basket must be on the bishop's square colour. On board 4, aim for a shortest solution that uses both pieces, for example one blocking or opening a path. On board 5, both choices must be solvable. Use one target for board 5, the shorter of the two, and keep the two within 1 move of each other. The choice can be changed after a catch.
9. **Scoring.** Board score = 100, minus 5 for each move over target in the successful try, minus 15 for each catch on that board. Minimum 20 for a finished board. Maximum total 500. Time never counts.
10. **Screen.** Always show: board number out of 5, the story line, moves, target, catches, total score and a short key reminder. This lets an interrupted player see where they were. Use cream and toasted-brown tiles, large text and strong contrast. Mark guard next squares with a shape (for example a paw print) as well as colour. The basket is the goal square.
11. **Start and end.** Start screen: name entry and these rules: Bring a croissant to the basket. Each piece moves like its chess piece. Arrow keys choose a square, Enter picks up or moves. Guards step once each time you move, and wait while you chat. If caught, the board starts again. Fewer moves and fewer catches score more. End screen: points per board, total, and "All delivered. Enjoy your coffee."
12. **Leaderboard.** Save name, total and date on this PC, and keep it after the game is closed. Show the best run per name for the current week, top 10, highest first. A week runs Sunday to Saturday, and the dates are shown above the list. Equal scores share a rank. Only finished runs are listed.
13. **Counter use.** Offer "New player" with a confirm step, so an abandoned run can be cleared. After the end screen, Enter returns to the start screen with an empty name field.
14. **Playtest.** Time 3 first-time players (target 5 to 8 minutes). Check that a player aged 60 or over can read the symbols and marks from a stool, and that a child can finish board 3. If many regulars reach 500, make boards 4 and 5 harder.

Said to the creator: I've written the build plan: five boards, nine guards, no countdown, and a weekly leaderboard for your Saturday pastry. The move targets are ranges until each board has been checked as solvable. Please confirm on your PC that scores are still there after closing the game, and that the list shows the right week. Because the boards stay the same, regulars may learn the answers by watching each other, so keep an eye out for lots of perfect 500s.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":9,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
