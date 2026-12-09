## Options

### 1. Quiet Heist: Five Boards
- **Genre:** tactics
- **Pitch:** Slip a chess piece through five library vaults. Capture the targets in order while guards sweep the squares they attack. The first board is a rook with 1 guard. The last is a queen with 4 guards, 4 targets and cracked squares. Every guard moves on a 2.5 s beat.
- **Core loop:** Read the board, plan the capture order, click a square, watch the guards move, adjust. Players take turns at one PC, and the screen shows which target is next and which squares are threatened, so waiting friends can follow in silence.
- **Why it fits:** It is silent, thoughtful and heist-like. It settles 'thinking game' as ordered puzzles rather than reflexes. Turns on one screen suit the crowd round a PC. The board ranks by boards cleared, then by time, which is close to 'who solved the most puzzles'. Teens 12 to 16 suit a rising ladder of rook, bishop, knight and queen.

### 2. Two Heads, Six Vaults
- **Genre:** tactics
- **Pitch:** Six boards for puzzle fans. One teen plays the mouse and a friend watches the screen and whispers hints. Guards move on a 3 s beat. The piece order runs bishop, rook, knight, knight, queen, queen, and each board adds a guard, a target or a cracked square.
- **Core loop:** The watcher spots guard patterns the player misses and calls them out. The player clicks, and the pair compares their line with the other pairs afterwards.
- **Why it fits:** It settles 'friends crowd round one screen' as a real role, the friend who watches and calls hints. It is the longest ladder the engine allows, so it can fill a full teen hour. It is slower and heavier for newcomers than option 0.

### 3. Past the Patrols
- **Genre:** runner
- **Pitch:** Drop the chess pieces and sneak on foot. Walk 8 labelled checkpoints in order, dodge 10 patrol circles that send you back, and reach the exit portal. The goal is the fastest clean run.
- **Core loop:** Move with W A S D, learn the route, avoid the circles, and beat your own time. Players take turns and compare scores.
- **Why it fits:** This option tests the assumption that the game must use chess pieces. It settles 'sneaking' as an action walk rather than a puzzle. It is quiet, but a clean run lasts under 41 s, so it gives little to think about for a whole hour. It is there to test the assumption, not to be picked.

## Pick

**Quiet Heist: Five Boards.** It keeps both of the creator's main wishes, chess pieces and sneaking past guards, in a quiet thinking game. It also fits one PC shared by turns and a board that ranks by puzzles solved.

Said to the creator: 1) The board cannot be a weekly board by itself. The game holds only 3 to 6 boards, every player gets the same boards, and results are not saved across PCs or after the 5pm logout. So 'most puzzles solved' tops out at 5 per attempt in this pick. Each turn ends with a result of boards cleared and time with hits, and a librarian can copy first names onto a paper or whiteboard weekly list. 2) Each attempt is assumed to take about 8 minutes. There is no time limit, so the 60-minute teen hour is the plan only. The runner option would be capped at about 41 s per run, which would be too short for the hour.

## Prototype decisions

1. Look
A hushed night-library vault in dark navy, warm lamp amber and soft paper cream. The 6 x 8 board reads like a floor of old marble tiles. The next target glows with a big number. Threatened squares get a clear red hatch pattern, not just a color. All feedback is visual, so the game needs no sound. Cracked squares show a thin white fracture line.

2. Story beats (one line per board, guards called the night watch)
Board 1, Rook, 2 targets, 1 guard, 0 tables, 0 cracks, 2.5 s beat: Slip past the front desk and take the two keys.
Board 2, Bishop, 3 targets, 2 guards, 1 table, 0 cracks, 2.5 s beat: Cross the reading hall on the diagonals, past the night watch.
Board 3, Knight, 3 targets, 2 guards, 0 tables, 2 cracks, 2.5 s beat: Hop the shelves of the rare book wing, and avoid the cracked floor.
Board 4, Rook, 4 targets, 3 guards, 3 tables, 2 cracks, 2.5 s beat: Cut through the archive, where tables block your lines.
Board 5, Queen, 4 targets, 4 guards, 2 tables, 4 cracks, 2.5 s beat: The vault itself. Take the four jewels in order and leave unseen.

3. Flow with times (60 minute teen hour, 4 PCs, 6 to 10 teens)
- 0 to 3 min: rules card, then Board 1 as a warm-up.
- Each turn at a PC is up to 10 min (600 s). A solid player clears all 5 boards in about 8 to 10 min. The turn is meant to end with the final board reached early.
- After each turn the player reads their boards cleared, time and hits, and the next friend sits down. Friends watching can follow the lit next target and the red hatched squares.
- The last 5 min of the hour: staff copy the best results to the weekly board.

4. Rules the player reads
- You are one chess piece and move by its real chess rules. Click a square to move.
- Capture the numbered targets in order, 1 then 2 then 3.
- Never stop on a square the night watch attacks. The guards step every 2.5 s.
- Tables block lines. Cracked squares are marked, so plan around them.
- You have 3 hearts. Each hit adds 5 s to your time.
- Everyone gets the same five boards, so friends can compare lines.

5. Scoring
Ranked by boards cleared, then by total time, with 5 s added per hit. Hits are shown at the end.

6. What happens at the end
Clearing Board 5 shows the final screen: boards cleared, time, hits. The next friend then takes the seat. If a turn is cut off (10 min turn end or the 5pm auto logout), the run is not finished, so no result is posted for it.

7. Playtest questions
- Can a watching friend tell the next target and the threatened squares from 2 m away?
- Does a first-time 12 year old clear Board 1 in under 2 min without help?
- Does Board 5 feel clearly harder than Board 4, not just longer?
- Do players finish 5 boards inside one 10 min turn?
- Is the silence comfortable, with nobody missing sound?

Plan numbers: 5 boards, 0 hazards, no time limit, turn limit 600 s, 1 player at once.

Said to the creator: 1. Your weekly board of who solved the most puzzles is not something this tool builds. The game ranks by boards cleared, then time (5 s added per hit), and only within one sitting on one PC. The weekly board would be kept by staff, copying first names and results from the final screens. 2. A cut-off run (the 10 min turn or the 5pm logout) posts no result, because a result is only posted when the game ends. So each turn is sized so a player can reach the last board with time to spare, and a cut-off player's partial boards do not count unless staff choose to note them by hand.

## Build plan

1. Genre: tactics. Mouse only (click a square). No sound is needed: every cue is visual. Title: Quiet Heist: Five Boards.
2. Plan numbers: units 5, hazards 0, time_limit_s null, turn_limit_s 600, players_at_once 1. The clock counts up. The engine has no time limit.
3. Board 1: Rook, 2 targets, 1 guard, 0 tables, 0 cracks, beat 2.5 s. Story: Slip past the front desk and take the two keys.
4. Board 2: Bishop, 3 targets, 2 guards, 1 table, 0 cracks, beat 2.5 s. Story: Cross the reading hall on the diagonals, past the night watch.
5. Board 3: Knight, 3 targets, 2 guards, 0 tables, 2 cracks, beat 2.5 s. Story: Hop the shelves of the rare book wing, and avoid the cracked floor.
6. Board 4: Rook, 4 targets, 3 guards, 3 tables, 2 cracks, beat 2.5 s. Story: Cut through the archive, where tables block your lines.
7. Board 5: Queen, 4 targets, 4 guards, 2 tables, 4 cracks, beat 2.5 s. Story: The vault itself. Take the four jewels in order and leave unseen. It is harder than Board 4 through one more guard and two more cracks, not through a shorter beat.
8. Guard ramp is 1, 2, 2, 3, 4. Board 1 stays within the 2-guard limit. The guard count never drops.
9. Look: dark navy, lamp amber, paper cream, marble tile floor. The next target glows with a big number. Threatened squares get a red hatch pattern, not color alone. Cracked squares show a thin white fracture line. Readable from 2 m.
10. Rules card shown first: move by real chess rules, capture targets in order, never stop on an attacked square, tables block lines, 3 hearts, each hit adds 5 s, everyone gets the same five boards.
11. Flow: 0 to 3 min rules card and Board 1 as warm-up. Each turn at a PC is at most 600 s. A solid player clears 5 boards in 8 to 10 min. After each turn the player reads boards cleared, time and hits, then the next friend sits down.
12. Scoring: the engine ranks by boards cleared, then total time with 5 s added per hit. Hits are shown at the end.
13. Cut-off turns: a run stopped by the 600 s turn end or the 5pm logout is not finished, so no result is posted for it. Say this on the rules card in plain words.
14. Weekly board: staff copy the best finished results (first names only) onto the corner board during the last 5 min of the hour. The game does not store a weekly total.
15. Playtest: next target and hatched squares readable from 2 m; a first-time 12 year old clears Board 1 in under 2 min; Board 5 feels harder than Board 4; 5 boards fit inside one 10 min turn; the silence feels comfortable.

Said to the creator: 1. The engine ranks each finished run by boards cleared, then time (5 s added per hit). It posts a result only when a run ends, so a turn cut off at 10 min or by the 5pm logout shows nothing and does not count for the board; the five boards are sized to finish well inside one turn, and the rules card says this plainly. 2. 'Who solved the most puzzles' is not stored across the week by the game: staff copy the best finished results by hand, first names only, and add them up if you want a weekly total.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}

**Options:** Tactics as the main genre with ordered captures and beat-based guards: gn-turn-taking-tactics-time-trial; Five boards with a rising piece ladder, board 1 at 1 guard, last board at 4 guards: gn-tactics-board-count; Knight and queen on later boards for teens 12 to 16: pu-edu-age-bands; Three options differing in board count, play style and genre; one breaks the chess assumption: rv-options-list-more-than-you-keep; Watch-and-call hints as the way for friends to play together: rv-wish-play-together; Guard beat 2.5 s, leaderboard ranks by boards cleared then time, no time limit, 3 to 6 boards: engine limits: tactics; Runner option capped at about 41 s per run, 8 checkpoints and 10 hazards: engine limits: runner; Terse teen-friendly framing, with no baby words: st-voice-teens

**Prototype:** Five boards rising rook, bishop, knight, rook, queen with a final board of 4 guards, 4 targets, 4 cracks: gn-build-tactics-around-ordered-captures-and; Board 1 has 1 guard and every beat is 2.5 s, inside the engine range: Engine limits; Guards described only as the night watch, no named pieces: gn-tactics-guard-kinds-auto; Difficulty set by counts and piece, no exact squares promised: cs-unsolvable-board; Heist story line per board with a vault climax: gn-tactics-story-wrap; Turn limit of 600 s, a stopped turn posts no result, and staff keep the weekly board: rv-stopped-from-outside; Turn-taking at one PC with next target and threatened squares readable by spectators: gn-turn-taking-tactics-time-trial; Flow order: rules, simple piece, new piece with cracks, strongest piece, final time: pt-flow-tactics-8min; Silent visual feedback and mouse click play: Engine limits

**Build:** Board 1 has 1 guard and the ramp is 1, 2, 2, 3, 4: gn-tactics-guard-ramp; Difficulty rises through counts and pieces with no exact squares promised; Board 5 harder by guards and cracks, beat stays 2.5 s: cs-unsolvable-board; No time limit in the plan; turn limit 600 s; cut-off runs post no result and this is said to the creator and players: rv-stopped-from-outside; Five boards with story lines, piece changes and ordered captures: gn-build-tactics-around-ordered-captures-and; Next target and hatched threatened squares readable by watching friends; turns at one PC: gn-turn-taking-tactics-time-trial; Beat 2.5 s, 5 boards, mouse-only play, ranking by boards then time, plan numbers: Engine limits
