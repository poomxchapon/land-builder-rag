## Options

### 1. Three-board chess time trial with a mouse
- **Genre:** tactics
- **Pitch:** Players guide a knight, then a rook, then a queen across a 6 x 8 board, capturing targets in order while guards sweep attacked squares on a steady beat. Each group takes turns at the mouse, and the board is shared on screen so the others can call moves.
- **Core loop:** Read the threatened squares, pick a route that captures the next target, and clear the board before the guards reach you. Each hit adds 5 s to the clock and costs one of 3 hearts.
- **Why it fits:** It is the chess-piece puzzle the pitch describes. Three boards with a new piece each time fit a short session, and the fastest clear gives the groups a score to chase. The mouse is needed, which the brief did not expect.

### 2. Keyboard-only checkpoint walk ending at a portal
- **Genre:** runner
- **Pitch:** Players walk a short route on the keyboard through 4 to 6 checkpoints in story order, dodging hazard circles that send them back, to reach a portal. The route is themed as a chess-piece quest rather than a board.
- **Core loop:** Walk to each checkpoint in order, avoid hazards, and race the other groups to the portal with the best time.
- **Why it fits:** It is the only option that works with the keyboard alone, and a clean run takes about 41 s or less. It drops the chess board, so it moves away from the pitch.

### 3. Single-board solo puzzle with a shared leaderboard only
- **Genre:** tactics
- **Pitch:** One 6 x 8 board with 4 targets and 2 guards at a 3.5 s beat, played by one player at a time while friends watch and call moves. The score is posted only when the board is cleared.
- **Core loop:** Capture the targets in order, avoiding the guards, and post the clear time to the leaderboard.
- **Why it fits:** It keeps the chess puzzle and uses one board, which is easy to read from a crowd. It gives the least variety and the shortest play, so it may not fill five minutes.

Ruled out: battle (Battle is played with the mouse for aiming and a sword, and it has no chess element, so it conflicts with both the keyboard-only kiosk and the chess-piece puzzle in the pitch.)

## Pick

**Three-board chess time trial with a mouse.** It keeps the chess-piece puzzle the creator asked for, and three boards with a new piece on each fit a short lobby session. The guards at a 3.5 s beat keep the challenge in planning rather than reaction speed, and the shared screen lets spectators follow.

Said to the creator: The tactics boards are played by clicking squares with the mouse, so a keyboard-only kiosk cannot play them as briefed; a mouse must be added to the kiosk, or the keyboard-only runner option can be used instead. Also, the game has no built-in five-minute timer that locks the screen: it counts up, the leaderboard ranks by boards cleared and then by time, and it cannot unlock the real room's door.

## Prototype decisions

# Three-board chess time trial (tactics, PC, mouse)

## 1. Look
- Shared 6 x 8 board on a large lobby screen, light and dark squares in high contrast so spectators can read them from across the room.
- Palette: deep navy and warm brass, matching the escape rooms' mood. Guards shown in muted red, with attacked squares tinted red in a soft pattern.
- The current target is marked with a bright gold number (1, 2, 3...). Threatened squares are visible on the shared screen at all times.
- Player piece: a knight in board 1, a rook in board 2, a queen in board 3.

## 2. Story beats
- Board 1 (knight): a locked vault corridor. The knight slips past sentries to collect three relics in order.
- Board 2 (rook): the rook drives along the cellar rails, capturing the next two keepers' signals.
- Board 3 (queen): the final chamber. The queen takes the last targets and reveals the clue for the real room.

## 3. Flow (5 minutes, 300 s)
- 0:00 rules card: how each piece moves, what a guard attacks, what a hit costs.
- 0:20 board 1: knight, 2 targets, 1 guard, 0 tables.
- 1:30 board 2: rook, 3 targets, 2 guards, 1 table, 1 cracked square.
- 3:00 board 3: queen, 4 targets, 2 guards, 2 tables, 2 cracked squares.
- Last board must finish by about 255 s. If not cleared by then, the staff stop the run (see section 7).
- About 255 s to 300 s: clear screen and leaderboard entry.

## 4. Rules the player reads
- You control one chess piece with the mouse: click a square to move. Piece moves follow real chess rules.
- Capture the numbered targets in order (1, then 2, then 3...).
- Guards step every 3.5 s and attack the squares they can reach. Do not end your move on an attacked square.
- Each hit costs one heart (you have 3). Each hit adds 5 s to the clock.
- The clock counts up on every board. It does not stop the game by itself.

## 5. Scoring
- Leaderboard ranks groups by boards cleared first, then by total time including the 5 s penalty per hit.
- Each result shows boards cleared, number of hits, and final time.
- Keep separate lists for the lobby kiosk and any preview or demo so scores stay comparable.

## 6. What happens at the end
- All three boards cleared: the screen shows the clue for the real room and the group's time on the leaderboard.
- Out of hearts: the board reached and the time are shown; the group ranks by boards cleared.
- Play stopped by staff at 300 s or earlier (the engine does not end the game at 300 s): the screen shows the board reached and a sad face. Such a result is ranked by boards cleared and time so far, and it counts for the leaderboard.

## 7. Playtest questions
- Can a group of mixed experience read the threatened squares from the shared screen while one person clicks?
- Does board 3 take more than about 255 s for an average group? If so, cut a target or a table.
- Do spectators keep cheering without needing to play?
- Is the clue for the real room clear enough to be worth the trip?

## Decisions
- Three boards, one new piece each: the flow fits a 5-minute session.
- Guards held at 3.5 s on every board: gentlest beat, difficulty rises through targets and tables.
- Ranking by boards cleared then time: rewards finishing over quitting early.
- Shared mouse with a shared screen: the group calls moves while one person clicks.

Said to the creator: This option is a chess-piece time trial with a mouse, so the player moves one piece across three boards past guards that step on a beat, as you asked. The engine has no time limit, so the 300 s stop must come from staff; the last board is planned to end by about 255 s. Guards step every 3.5 s, the gentlest beat the engine allows, so difficulty grows through more targets and tables instead. A stopped run is ranked by boards cleared and time so far. Your rule of a locked door and a sad face at zero does not happen automatically; staff must stop the run at 300 s. The real-room door unlock is not part of this build; the clue is shown on screen instead.

## Build plan

1. Genre: tactics. Mode: one player at the mouse on PC, shared 6 x 8 board on the lobby screen, group calls moves, ranking by boards cleared then time.
2. Boards: 3 boards, one piece each in order: board 1 knight, board 2 rook, board 3 queen. Piece moves follow real chess rules.
3. Targets: board 1 = 2 targets, board 2 = 3 targets, board 3 = 4 targets. Captured in numbered order (1, 2, 3...), current target shown in bright gold.
4. Guards per board: board 1 = 1 guard, board 2 = 2 guards, board 3 = 3 guards (within the 0-4 range and at most 2 on board 1; the final board uses 3 of the allowed 4 to stay fair to a group's first run).
5. Tables (blocking lines): board 1 = 0, board 2 = 1, board 3 = 2.
6. Cracked squares: board 1 = 0, board 2 = 1, board 3 = 2.
7. Guard beat: 3.5 s on every board (the gentlest value in the engine range 1.5 to 3.5 s). Difficulty rises through targets, guards, tables and cracks, not through a faster beat.
8. Hearts: 3. Each hit costs one heart and adds 5 s to the clock. Hits are listed on the result screen.
9. Clock: counts up across all boards. No engine time limit. Staff stop the run at 300 s.
10. Timing plan: 0:00 rules card (about 20 s); board 1 from 0:20; board 2 from about 1:30; board 3 from about 3:00. Board 3 must be cleared by about 255 s; the flow is tuned for that, and the playtest question on board 3 timing stays open.
11. Staff stop rule: at 300 s or earlier, the screen shows the board reached and a sad face. That result is ranked by boards cleared, then time so far, and counts on the leaderboard.
12. Clear screen: on 3 boards cleared, show the clue for the real room and the group's time with hits. Out of hearts: show board reached and time; rank by boards cleared.
13. Rules card text (player-facing) must describe the real engine behaviour: guards step every 3.5 s, a move onto an attacked square is a hit, each hit costs one heart and adds 5 s, the clock counts up and does not end the game by itself.
14. Leaderboard: keep separate lists for the lobby kiosk and any preview or demo. Show boards cleared, hits and final time per result.
15. Board generation: the engine computes each board from its number, so all groups get the same boards and can compare lines. Do not write a fixed solution or move limit into the plan.
16. Look: navy and brass palette, high-contrast light and dark squares, guards in muted red, attacked squares in a soft red pattern, large shared screen readable from across the room.
17. Story text: board 1 vault corridor (knight), board 2 cellar rails (rook), board 3 final chamber (queen, clue reveal).
18. Playtest focus: readability of threatened squares for a mixed group; whether board 3 clears within about 255 s for an average group (if not, cut one target or one table); whether spectators stay engaged; whether the clue is worth the trip.

Said to the creator: This plays as a three-board chess time trial on the lobby PC with the mouse, which is the chess-piece puzzle you described: guards step on a beat and the group captures targets in order. Two limits shape it. The game has no time limit of its own, so staff must stop a run at 300 s; a stopped run shows the board reached and a sad face, and it still counts on the leaderboard, ranked by boards cleared and then time. Also, the engine cannot unlock the real room's door, so the reward is the clue shown on screen, as the prototype states. Board 3 is planned to finish by about 255 s, and this will be checked in playtest.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":1,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":6}

**Options:** Choose a tactics game with three boards and a solo time trial shared with spectators: gn-turn-taking-tactics-time-trial; Hold guards at a 3.5 s beat on every board and raise difficulty through targets and tables: gn-tactics-hard-without-fast-beat; Use three boards to fit a short session: gn-tactics-board-count; Show coordinates and a visible board on the PC screen: sp-adapt-board-spectacle-to-the-display; Tactics is played with the mouse, so a keyboard-only kiosk cannot play it as briefed: Engine limit: tactics on PC uses the mouse; No built-in 300 s time limit for tactics; the clock counts up and the leaderboard ranks by boards cleared then time: Engine limit: tactics has no time limit and ranks by boards cleared, then time; Battle ruled out because it needs mouse aiming and has no chess element: none

**Prototype:** Three boards, one new piece each, fitting a 5-minute session: pt-flow-tactics-5min; Guards held at 3.5 s on every board; difficulty via targets and tables: gn-tactics-hard-without-fast-beat; Ordered numbered targets with safe squares as the tactics core: gn-build-tactics-around-ordered-captures-and; Shared screen showing current target and threatened squares for spectators: gn-turn-taking-tactics-time-trial; Ranking by boards cleared then time, with 5 s penalty per hit: gn-rank-progress-before-speed-and-make; Stopped runs: last board ends by about 255 s, stopped run still ranks: rv-stopped-from-outside; Targets collected in fixed order, not free order: cs-inventory-wish; Escape-room door unlock replaced by an on-screen clue: pt-rev-impossible-ask

**Build:** Three boards, knight then rook then queen, one new piece each: gn-build-tactics-around-ordered-captures-and; Guards: 1, 2, 3 across boards, board 1 within the 2-guard cap: gn-tactics-guard-ramp; Guard beat held at 3.5 s on every board; difficulty via targets, guards, tables, cracks: engine limit: guard beat 1.5-3.5 s; Plan the last board to end by about 255 s and treat 300 s as staff stop; stopped results counted by boards cleared then time: rv-stopped-from-outside; Targets captured in order as the collection, no bag or HUD item rows: cs-inventory-wish; Shared screen and spectator-readable squares; mixed-group playtest focus: gn-turn-taking-tactics-time-trial; Timing flow 0:00 rules, 0:20, 1:30, 3:00 boards; tables and cracks rise per board: pt-flow-tactics-8min; Hearts 3, hit adds 5 s, ranking by boards then time: engine limit: tactics hearts and ranking; Clue reward instead of a real door unlock: creator brief limit: engine cannot unlock a door
