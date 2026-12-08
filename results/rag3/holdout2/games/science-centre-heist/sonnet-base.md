## Options

### 1. The Cipher Vault
- **Genre:** tactics
- **Pitch:** You are a spy moving as a chess piece across five floor boards, capturing code fragments in order while guards tick around you. Clear the fifth board to crack the cipher and earn the badge.
- **Core loop:** Read the guards' beat, plan a line for your current piece, step, capture the next fragment, move to the next board. Boards: rook (2 targets, 1 guard), bishop (3 targets, 2 guards), rook with tables blocking lines (3 targets, 2 guards), queen with cracked squares (4 targets, 3 guards), knight (5 targets, 4 guards, tables and cracked squares). Guards move every 3.5 s. Solo, 3 hearts, stopwatch.
- **Why it fits:** Settles 'crack it' as clearing all five boards. It keeps chess movement and ticking guards, gets harder board by board, and every visitor faces the same boards, so leaderboard runs compare fairly.

### 2. Handler and Agent
- **Genre:** tactics
- **Pitch:** One family member is the agent in the headset and the others are handlers behind the rope, calling out plans. Four boards form one message, ending with a knight infiltration.
- **Core loop:** The agent says where the guards are, the handlers suggest a line, the agent decides and steps. Boards: bishop, knight, queen, then knight again with the most guards, tables and cracked squares. Targets rise from 3 to 6 and are captured in order. Stopwatch, with spoken hints from the team.
- **Why it fits:** Settles 'one at a time' as one player at the controls but not necessarily alone, which suits families and school groups. Handlers can only help with what the agent describes or what a screen shows them, if one is set up.

### 3. Dead Drop Dash
- **Genre:** runner
- **Pitch:** A spy walks a route of six dead drops, avoiding laser-trap circles, and escapes through a portal before the 480 s limit runs out. It deliberately drops the chess moves, to test whether they are essential.
- **Core loop:** Walk to each drop in order, steer around the trap circles, go back when caught, reach the portal. Solo, with an 8 minute cutoff.
- **Why it fits:** Settles 'when time runs out' literally, since only a walking course can have a time limit. It loses chess movement and ticking guards, and the route on this floor takes well under a minute, so the limit would rarely matter.

Ruled out: battle (You asked for players to sneak past guards using chess moves. A sword battle replaces both with fighting, so the third slot went to a second tactics shape.)

## Pick

**The Cipher Vault.** The Cipher Vault delivers the main wish: chess-piece movement, guards on a beat and a clever, sneaky feel. Its fixed boards suit a leaderboard, and the 5 x 6 m floor is comfortably above the 3 x 3 m minimum.

Said to the creator: 1. The chess puzzle cannot have a time limit, so there will be no 8 minute cutoff, time-up alarm or automatic reset from it. I suggest staff keep an 8 minute timer and restart the game for the next visitor.
2. The leaderboard ranks boards cleared first, then time (each hit adds 5 s). I can't confirm that it clears itself each day, so check that before the exhibition opens.
The boards appear on the floor through the headset, not from a projector, so onlookers will not see them on the bare floor.

## Prototype decisions

# The Cipher Vault: prototype decisions

## 1. Look
- Quest mixed reality: the real foyer stays visible and only the floor becomes the vault.
- Dark slate and deep teal squares, amber code fragments with large order numbers, red marks for guards, pale cracked squares, tables shown as filing desks.
- The 6 x 8 board has 0.75 m squares (4.5 x 6 m). The 8-square side runs along the 6 m side, so it uses the full length. Staff and spectators stay outside the rope.
- Key art prompt: "Seen through a mixed reality headset, a science centre foyer with a roped-off rubber floor turned into a glowing teal chess board, a child stepping toward a floating amber code fragment while shadowy chess-piece guards stand nearby, soft evening light, no text, logos or interface".

## 2. Story beats
You are a spy inside the Cipher Vault. Each board holds fragments of the code, to be taken in order while the night watch ticks around you.
1. **The Service Door** (rook): "Straight lines only. Learn the watch's beat."
2. **The Slanted Hall** (bishop): "Now you slip along diagonals."
3. **The Records Room** (rook): "Desks block your lines. Find another way round."
4. **The Broken Gallery** (queen): "You can go far, but mind the cracked floor and a bigger watch."
5. **The Vault** (knight): "Jump. Plan ahead. Take the last fragments and crack the cipher."

| Board | Piece | Targets | Guards | Tables | Cracked | Beat |
|---|---|---|---|---|---|---|
| 1 | Rook | 2 | 1 | 0 | 0 | 3.5 s |
| 2 | Bishop | 3 | 2 | 0 | 0 | 3.5 s |
| 3 | Rook | 3 | 2 | 3 | 0 | 3.5 s |
| 4 | Queen | 4 | 3 | 0 | 3 | 3.5 s |
| 5 | Knight | 5 | 4 | 3 | 3 | 3.5 s |

## 3. Flow with times (planned pace, to be tested)
- 0:00 to 0:30: rules card
- 0:30 to 1:10: board 1
- 1:10 to 2:10: board 2
- 2:10 to 3:25: board 3
- 3:25 to 4:55: board 4
- 4:55 to 6:50: board 5, finished by 410 s
- 6:50 to 8:00: spare time, result and badge
- 8:00: staff call the alarm and reset for the next visitor

## 4. Rules the player reads
- You are the chess piece. The card for each board shows how it moves.
- To move, stand on a legal square for a moment.
- Take the code fragments in number order.
- Guards move every 3.5 seconds. Do not finish a move on a square a guard can attack.
- You have 3 hearts. Each hit also adds 5 seconds to your time.
- Clear all 5 boards to crack the cipher.
- At 8 minutes the staff sound the alarm. An unfinished game is not ranked.

## 5. Scoring
- The leaderboard ranks by boards cleared first, then by time, with 5 s added per hit.
- The clock counts up across all five boards.
- Every visitor gets the same boards, so runs compare fairly.

## 6. What happens at the end
- **Cipher cracked:** the finish screen shows time and hits, the result is posted, and staff give the badge.
- **Stopped at 8 minutes:** the engine does not know about the alarm. A staff member runs an 8 minute timer, calls "Alarm! Freeze, agent!", helps the visitor take off the headset and restarts the game. The visitor sees no finish screen, gets no leaderboard entry and no badge, and is told which board they reached and invited to try again.

## 7. Playtest questions
1. Do players aged 10 to 11 finish board 5 by 6:50? If not, which board takes too long?
2. How many visitors lose all 3 hearts, and on which board?
3. Are 0.75 m squares easy to stand on clearly, including at the two ends of the 6 m side?
4. Do players understand the knight's jump without staff help?
5. Do players feel sneaky and clever, or rushed?
6. Can staff run the alarm and reset smoothly with a queue waiting?

## Decisions and who made them
- Creator: Quest mixed reality, foyer floor, ages 10 and up, one at a time, 8 minutes with an alarm and reset, daily leaderboard, badge, the Cipher Vault option with its five boards.
- Designer: table and cracked square counts, board names, pace, staff-run alarm, no ranking or badge for a stopped game.
- Engine: guard kinds and paths, piece placement, 3 hearts, ranking order.

Said to the creator: 1. The game cannot stop itself at 8 minutes, so a staff member needs to time each visitor, call the alarm and restart. A visitor stopped this way gets no leaderboard entry and no badge. I have planned the last board to finish by about 6 minutes 50 seconds, which needs testing with real visitors.
2. The leaderboard ranks boards cleared first, then time, with 5 seconds added for each hit. A "best run" is therefore the one that gets furthest, and speed only separates runs that cleared the same number of boards.

## Build plan

1. **Game setup:** genre "tactics", title "The Cipher Vault", Quest mixed reality, solo, 1 player walking at once. 5 boards, 3 hearts, clock counting up. Do not set an engine time limit.
2. **Floor:** 6 x 8 squares of 0.75 m (4.5 x 6 m) inside the 5 x 6 m roped area. The 8-square side runs along the 6 m side. Staff and spectators stay outside the rope. Before opening, check that the end squares leave a safe gap to the rope posts. If the posts can move, set them just outside the 6 m length.
3. **Look:** the real foyer stays visible. Dark slate and deep teal squares, amber code fragments with large order numbers, red guard marks, pale cracked squares, tables shown as filing desks.
4. **Boards** (guards move every 3.5 s on all five; the engine places all pieces):

| Board | Name | Piece | Targets | Guards | Tables | Cracked |
|---|---|---|---|---|---|---|
| 1 | The Service Door | Rook | 2 | 1 | 0 | 0 |
| 2 | The Slanted Hall | Bishop | 3 | 2 | 0 | 0 |
| 3 | The Records Room | Rook | 3 | 2 | 3 | 0 |
| 4 | The Broken Gallery | Queen | 4 | 3 | 0 | 3 |
| 5 | The Vault | Knight | 5 | 4 | 3 | 3 |

5. **Story lines on the board cards:**
   1. "Straight lines only. Learn the watch's beat."
   2. "Now you slip along diagonals."
   3. "Desks block your lines. Find another way round."
   4. "You can go far, but mind the cracked floor and a bigger watch."
   5. "Jump. Plan ahead. Take the last fragments and crack the cipher."
6. **Opening text:** "You are a spy inside the Cipher Vault. Take the code fragments in order while the night watch ticks around you."
7. **Rules card:**
   - You are the chess piece. The card for each board shows how it moves.
   - To move, stand on a legal square for a moment.
   - Take the code fragments in number order.
   - Guards move every 3.5 seconds. Do not finish a move on a square a guard can attack.
   - You have 3 hearts. Each hit also adds 5 seconds to your time.
   - Clear all 5 boards to crack the cipher and earn your badge.
   - At 8 minutes the staff sound the alarm. A game stopped by the alarm is not ranked.
8. **Scoring:** the leaderboard ranks by boards cleared, then by time, with 5 s added per hit. Every visitor gets the same boards.
9. **Pace target, to be tested** (on the staff timer):
   - 0:00 to 0:30: rules card
   - 0:30 to 1:10: board 1
   - 1:10 to 2:10: board 2
   - 2:10 to 3:25: board 3
   - 3:25 to 4:55: board 4
   - 4:55 to 6:50: board 5 (done by 410 s)
   - 6:50 to 8:00: result and badge
10. **Finished game:** the finish screen shows time and hits, the result is posted, and staff give the badge.
11. **Staff alarm card:** start an 8 minute timer when the rules card appears. At 8:00, if the game is still running, call "Alarm! Freeze, agent!", help the visitor stop and take off the headset, then restart the game. Tell them which board they reached and invite them to try again. They get no finish screen, leaderboard entry or badge.
12. **Playtest before opening:**
    - Do players aged 10 to 11 finish board 5 by 6:50? If not, which board is slow?
    - Where do players lose all 3 hearts?
    - Are the end squares comfortable and safe to stand on?
    - Do players understand the knight's jump without help?
    - Do they feel sneaky and clever, or rushed?
    - Can staff run the alarm and reset with a queue waiting?
    - Does the foyer screen show the day's leaderboard as you need, including repeat runs by one visitor?

Said to the creator: - **The 8 minute alarm is a staff job.** The game cannot stop itself, so a staff member times each visitor, calls the alarm and restarts. A visitor stopped this way gets no leaderboard entry or badge. The pace aims to finish board 5 by 6 minutes 50 seconds, which still needs testing with children.
- **The boards appear in the headset, not projected onto the real floor,** so onlookers will see only the roped area. The leaderboard ranks boards cleared first, then time, with 5 seconds added per hit.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":12,"time_limit_s":null,"turn_limit_s":480,"players_at_once":1}

**Options:** Lead with the chess-piece puzzle with guards on a beat: none; List several shapes, keep three that differ, and let the runner test the chess assumption: rv-options-list-more-than-you-keep; No time limit in the tactics options; only the runner has the 480 s cutoff: none; Board count, target and guard ranges, 3.5 s beat and leaderboard ranking: none; Handlers call hints from outside the rope: cs-chess-club; One walking player at a time while others watch from outside: cs-race-small-room

**Prototype:** Five boards with rising pieces, targets and guards: gn-build-tactics-around-ordered-captures-and; Last board ends by 410 s, and a stopped game is not ranked and earns no badge: rv-stopped-from-outside; 0.75 m squares with the 8-square side along the 6 m side: gn-tactics-mr-square-size; Guards described as the night watch, with no piece kinds promised: gn-tactics-guard-kinds-auto; Key art describes one moment of play with no text or interface: cs-key-art-ui-text; Guard beat of 3.5 s, with difficulty raised by counts, tables, cracked squares and piece: tactics engine limits; Ranking by boards cleared, then time with 5 s per hit: tactics engine limits; Story line for each board that teaches its movement or new obstacle: gn-build-tactics-around-ordered-captures-and; Palette and playtest questions: none

**Build:** Alarm run by staff, last board planned to end by 410 s, stopped games not ranked and given no badge: rv-stopped-from-outside; Guard counts of 1, 2, 2, 3, 4 across the five boards: gn-tactics-guard-ramp; Guard beat of 3.5 s on every board: cs-guard-beat-fast-mr; Ordered captures, safe squares, and a short story line for each board's movement lesson: gn-build-tactics-around-ordered-captures-and; Five boards with target, table and cracked square counts inside the allowed ranges, and no fixed piece positions: engine limits; Ranking by boards cleared, then time with 5 s per hit, with no engine time limit: engine limits; 0.75 m squares with the long side along the 6 m length, and a rope clearance check: none
