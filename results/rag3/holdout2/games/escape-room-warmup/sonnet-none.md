## Options

### 1. The Vault Run
- **Genre:** tactics
- **Pitch:** A heist across a short series of 6 x 8 boards. The group slips chess pieces past patrolling guards to reach the vault.
- **Core loop:** Read the guard pattern, argue over a route, move on the keyboard, get caught, retry the board with better knowledge.
- **Why it fits:** Guard patterns can be read by the whole group, so onlookers have real advice to shout. Short boards keep retries quick and tension high inside a five-minute visit.

### 2. Cell Block Breakout
- **Genre:** tactics
- **Pitch:** Each board is a locked wing of a prison. A different chess piece is the escapee on each one, so its movement is the new puzzle.
- **Core loop:** Learn how this piece moves, spot the gap in the guard beat, commit to the route, advance to the next wing.
- **Why it fits:** Changing pieces rewards clever thinking and lets different people in the group take the lead. It risks losing time for adults who don't know chess moves.

### 3. The One Big Lock
- **Genre:** tactics
- **Pitch:** A single dense board with several interlocking guard patterns, solved as one elaborate lock.
- **Core loop:** Study the whole board, test a section, get caught, refine the full route.
- **Why it fits:** It gives one memorable aha moment, but a group that stalls may finish with nothing to show for it.

Ruled out: runner (Walking checkpoints and avoiding hazard circles doesn't give you the chess and guard puzzle you described.); battle (A sword fight with a fixed boss doesn't match the clever, puzzle-room mood.); custom (The tool can't build custom games, and your idea already fits the tactics puzzle.)

## Pick

**The Vault Run.** A series of short boards gives visible progress, ramps from easy to tricky, and suits a mixed group with one person at the keys. I would aim for a typical group to finish in about three to four minutes, then adjust after watching real groups play.

Said to the creator: The chess and guard puzzle fits this tool well, but please note the following before we go on. 1) Unlocking the real room's door is not possible here: the game does not control locks or other hardware. A staff member can open the door when they see the win. 2) I can't confirm that the tool supports a five-minute countdown that locks and shows a sad face. Until it is confirmed, plan on staff running a five-minute timer and stopping the game. 3) I also can't confirm a custom clue on the win screen. The fallback is a clue card that staff hand to winners. 4) Leaderboards are described for friends racing on their own copies, so check that one kiosk can keep times for successive groups, with a group name for each. If it can't, a whiteboard in the lobby would do the job. Are those staff-run fallbacks acceptable if needed?

## Prototype decisions

# The Vault Run: prototype decisions

## 1. Look
- A night-time vault seen from above: dark slate 6 x 8 boards, brass grid lines, a glowing vault square as the goal.
- The player's piece is warm gold. Guards are cold red.
- Each guard's next step is marked on the board, so the whole group can read it from a few steps back.
- A large countdown at the top, turning red in the last 60 seconds.
- Large text and shapes for a lobby screen. Danger is shown by shape as well as colour.

## 2. Story beats
1. **The Lobby Door:** "You have five minutes before the night shift returns."
2. **Board 1, The Corridor:** you are a rook, with 2 guards. Learn the beat.
3. **Board 2, The Gallery:** you are a bishop, with 3 guards. Plan around crossing patrols.
4. **Board 3, The Vault:** you are a knight, with 4 guards. Time your jumps.
5. **The Take:** the vault opens and reveals the clue for your real room.

## 3. Flow and times
The times for each part are targets to playtest. Only the five-minute total is a hard limit.

| Part | Target time |
|---|---|
| Rules card (clock not yet running) | about 20 s |
| Board 1 | 60 s |
| Board 2 | 90 s |
| Board 3 | 150 s |
| **Total on the clock** | **300 s** |

The clock starts on the first key press after the rules card and keeps running through retries. There is no limit per move, so the group can argue.

## 4. Rules the player reads
- Get your piece to the vault square on all 3 boards.
- Arrow keys choose a square. Enter moves there.
- Your piece moves like its chess namesake.
- Guards take one step each time you move. That is the beat.
- If a guard catches you, the board restarts. Press R to restart it yourself.
- You have 5 minutes in total. At zero, the vault locks.

## 5. Scoring
- Only groups that clear all 3 boards go on the leaderboard.
- Ranked by total time, fastest first.
- Getting caught has no extra penalty; the lost time is the cost.

## 6. What happens at the end
- **Win:** the vault opens, then the screen shows the finish time, the leaderboard and the room clue. The clue text is a placeholder until you supply it.
- **Time out:** input locks and a sad face appears with "The vault is sealed." No clue is shown.
- **Next group:** staff restart the game.
- **Real door:** not included. The game does not control door hardware, so staff would open the door or hand over access after seeing the win screen.

## 7. Playtest questions
1. Do first-time groups understand the beat by the end of board 1?
2. Can people standing behind the player read the guards' next steps and give useful advice?
3. What share of groups finishes within five minutes? Is that the share you want?
4. Is arrow keys plus Enter comfortable for the bishop and knight moves?
5. Does restarting a board after being caught feel tense or just annoying?
6. Can waiting groups see the clue or the solution from the lobby?

Said to the creator: I've planned The Vault Run as 3 boards with 9 guards in total and a hard five-minute clock, ending in your room clue or a locked vault with a sad face. Guards step only when the player moves, so the group has time to argue while the clock keeps the pressure on. The game won't unlock your real door, so plan for staff to do that after a win. Please send me the clue text. If different rooms need different clues, or you don't want returning or waiting groups to learn the answers, tell me that too.

## Build plan

1. **Setup:** genre tactics, PC kiosk, keyboard only, one player at the keys. 3 boards, each 6 columns x 8 rows, 9 guards in total (2, 3, 4). Coordinates are (column 1-6, row 1-8), with (1,1) at bottom left.
2. **Controls:** arrow keys move a cursor between squares, Enter moves to a legal square, R restarts the current board. An illegal square does not move the piece or advance the guards. Highlight all legal squares.
3. **Beat:** each legal player move is followed by every guard taking 1 square along its patrol. Guards reverse at the ends of the patrol. Mark each guard's next square with an arrow shape.
4. **Catching:** the player is caught if they land on a guard or a guard steps onto their square. Rook and bishop cannot slide through a guard. The knight jumps over guards. Reaching the vault clears the board at once, before guards step.
5. **Retry:** on capture, show a 1 s "Caught" flash, then reset the piece and guards to their starting positions and directions. The clock keeps running.
6. **Board 1, The Corridor (rook, 60 s target):** start (1,1), vault (6,8). Guard A patrols row 8, columns 1-6, starts (2,8) heading right. Guard B patrols column 6, rows 2-7, starts (6,4) heading up.
7. **Board 2, The Gallery (bishop, 90 s target):** start (1,1), vault (6,8), both on the same square colour. Guard A: row 3, columns 1-6, starts (5,3) heading left. Guard B: row 5, columns 1-6, starts (2,5) heading right. Guard C: column 4, rows 4-8, starts (4,7) heading down.
8. **Board 3, The Vault (knight, 150 s target):** start (1,1), vault (4,8). Guard A: row 3, columns 1-6, starts (1,3) heading right. Guard B: row 4, columns 1-6, starts (6,4) heading left. Guard C: row 6, columns 1-6, starts (3,6) heading right. Guard D: column 3, rows 5-8, starts (3,8) heading down.
9. **Layout check:** these layouts are a first draft and have not been solver-tested. Run a search over piece square and guard states. Every board must be solvable. Aim for shortest solutions of at least 3 moves on board 1, 4 on board 2 and 6 on board 3. Adjust guard starts or patrols until this holds, keeping the guard counts.
10. **Clock:** 300 s total. A rules card (about 20 s of reading) comes first with the clock stopped. The first key press after the card is dismissed starts it. No per-move limit. It runs through retries and board changes and turns red at 60 s left.
11. **Story text:** opening line "You have five minutes before the night shift returns." Board titles: The Corridor, The Gallery, The Vault. Ending title: The Take.
12. **Win:** stop the clock, open the vault, ask for a group name (up to 12 characters), then show finish time, leaderboard and the room clue. Clue placeholder: "[ROOM CLUE]".
13. **Time out:** at 0 s lock all play input and show a sad face with "The vault is sealed." No clue and no leaderboard entry.
14. **Leaderboard:** only groups clearing all 3 boards, fastest total time first, top 10 shown, saved on the kiosk across restarts.
15. **Next group:** end screens stay up until staff press a restart key combination (Ctrl+Shift+N), which returns to the rules card.
16. **Look:** dark slate boards, brass grid lines, glowing vault square, gold player piece, cold red guards with a distinct shape from the player. Large countdown at the top and large text for viewing from a few steps back.
17. **Not included:** no door hardware control. Staff open the door or hand over access after seeing the win screen.

Said to the creator: The build plan is ready: three boards (rook, bishop, knight), 9 guards and a five-minute clock that locks with a sad face. The board layouts are a first draft that still needs a solvability check and playtesting. Please send the clue text for the real room. The game won't open the real door, so your staff will do that when they see the win screen.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":9,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
