## Options

### 1. Weekly Ladder: Four Pieces, Six Boards
- **Genre:** tactics
- **Pitch:** Each week brings six boards that every member solves alone at home with the mouse. Board 1 is a knight with 1 guard. Later boards bring in the bishop, the rook and finally the queen. Guards move on a beat, so a capture that looks safe may not be safe a moment later. The goal is the fastest clean run.
- **Core loop:** Read the board, plan the capture order, click a square to move, dodge the guard's sweep, clear all targets, move on. Each hit adds 5 s. After board 6 the player sees their final time and hits, then posts the result at the Thursday meeting.
- **Why it fits:** It fits a 10 minute session on PC, and a 900 rated junior and a 2000 rated veteran face the same boards. Each new piece changes how a board must be read, and the guard beat adds pressure without flashy effects. The unclear word 'ladder' is settled as a ramp inside one weekly set, so the difficulty climbs from board 1 to board 6.

### 2. Piece of the Week: Five Boards, One Specialist
- **Genre:** tactics
- **Pitch:** Each week features one piece, for example the rook, across five boards. Every board adds one thing: more targets, a second guard, tables that block lines, then cracked squares. Members compare how each of them solved the same boards.
- **Core loop:** Learn the piece's lines, capture the targets in order, avoid guards and cracked squares, and finish with a time. Each hit adds 5 s. Members then compare their lines on the same boards.
- **Why it fits:** It rewards deep knowledge of one piece, which suits a chess club, and it makes weeks feel different from each other. The unclear word 'ladder' is settled as a week-by-week theme instead of a climb inside one set. Compared with the first option, it differs in the order of pieces and in what each board adds.

### 3. Thursday Night Table: Shared Screen Puzzle Hour
- **Genre:** tactics
- **Pitch:** This option breaks the assumption that everyone plays alone at home. At the Thursday meeting, members take turns at one PC with 4 boards while the rest watch the screen and call out ideas. Targets and guard threats are kept readable for the room.
- **Core loop:** One member plays a board with the mouse while the club discusses the next capture. Each hit adds 5 s. The next player then takes over the same boards, and the club compares times on the screen.
- **Why it fits:** It turns solving into a social club event and settles 'competitive but friendly' as a shared table instead of a solo race. It drops the home play that the creator asked for, so it is a test of the assumption and not the recommended choice.

Ruled out: battle (The club wants chess-piece puzzles, and a sword fight against a boss has no place for solving boards.); runner (A walk through checkpoints is not a chess puzzle, and on PC a clean run takes under a minute, so a 10 minute limit would never matter.)

## Pick

**Weekly Ladder: Four Pieces, Six Boards.** It keeps what the club asked for: the same boards for everyone, solved alone at home on a PC, with guards that make it differ from normal chess problems. Six boards fit a 10 minute session for puzzle fans, and the piece changes give each board something new, from strong juniors to retired players.

Said to the creator: Two things differ from your plan. First, the tactics game has no time limit, so the 10 minute cutoff that marks a board unsolved cannot be built. The game also has no move count, so ranking by fewest moves is not possible. It ranks by boards cleared, then by total time, where each hit adds 5 s, and a player has 3 hearts. Second, every member gets the same boards and results are compared by hand at your Thursday meeting, since there is no shared online leaderboard between computers. Do you want to keep this ranking (boards cleared, then time)?

## Prototype decisions

## Prototype: Weekly Ladder, Four Pieces, Six Boards

1. **Look.** A plain 6 x 8 board in muted wood or slate tones, with big readable numbers on targets and a clear tint on squares the guards attack. There are no particles, shakes or flashy effects. The clock, hearts and current target number sit in a quiet strip above the board.

2. **Story beats.** Each board gets a one-line caption that names its lesson. Board 1: the knight learns the guard's rhythm. Board 2: a knight with tables in the way. Board 3: the bishop on a diagonal. Board 4: the rook and long lines. Board 5: the queen with cracked ground. Board 6: the queen in a crowded final board.

3. **Flow with times.** Rules card (about 20 s), then Boards 1 to 6, then the final screen with time and hits. Target pace is about 60 s on early boards and about 100 s on later ones, so a strong player finishes near 450 s. The aim is to finish by about 510 s, well before the 600 s cut-off. Slower players may not reach Board 6 in time.
   - Board 1: knight, 3 targets, 1 guard, 0 tables, 1 crack, beat 3.5 s.
   - Board 2: knight, 4 targets, 2 guards, 1 table, 2 cracks, beat 3.5 s.
   - Board 3: bishop, 4 targets, 2 guards, 2 tables, 2 cracks, beat 3.5 s.
   - Board 4: rook, 5 targets, 3 guards, 2 tables, 3 cracks, beat 3.5 s.
   - Board 5: queen, 5 targets, 3 guards, 3 tables, 3 cracks, beat 3 s.
   - Board 6: queen, 6 targets, 4 guards, 4 tables, 4 cracks, beat 3 s.
   Difficulty comes from layout and counts, not from a fast beat. The code places the squares and proves each board can be solved. Every member gets the same boards each week.

4. **Rules the player reads.**
   - Click a square to move your piece by its real chess move.
   - Capture the numbered targets in order.
   - Never end a move on a square a guard attacks. Guards step on a beat, so check where they will be.
   - Each hit adds 5 s to your time. You have 3 hearts.
   - The clock counts up across all boards. The game itself does not stop at 10 minutes.
   - Club rule: stop at 600 s and note your result by hand.

5. **Scoring.** The game ranks by boards cleared, then by time with 5 s added per hit. The final screen shows boards cleared, hits and final time. If all hearts are lost, it shows the board reached.

6. **What happens at the end.** After Board 6 the player sees their final time and hits and writes them down for Thursday. A player who is stopped at 600 s sees nothing special, because the engine does not know. Only a finished run is posted by the game. The club rule is that a stopped player reports the boards cleared and the time shown on the clock, and that counts for the ranking by boards cleared. Results are compared at the meeting, not live between computers.

7. **Playtest questions.**
   - Can a 900 rated junior clear Board 3 within about 4 minutes?
   - Does a 2000 rated veteran still find Boards 5 and 6 hard?
   - Do most members finish all six boards by 510 s?
   - Is the beat of 3 to 3.5 s felt as thinking time and not as a reaction test?
   - Are attacked squares easy to read for older eyes?

Plan numbers: units 6, hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.

Said to the creator: This keeps your idea: a chess piece moves across boards past guards that step on a beat, and each member plays alone at home with the mouse. Two differences from what you asked. (1) The engine has no time limit, so it cannot end a board at 10 minutes. Its clock only counts up. I planned six boards to finish by about 510 s, and members must stop themselves at 600 s and report the boards cleared and the clock time. A stopped run is not posted by the game, so the club needs that hand-report rule. (2) The engine ranks by boards cleared, then time with 5 s added per hit. It does not count moves, so your middle rule of fewest moves cannot be shown. Results are also compared at the Thursday meeting, not on a live shared leaderboard.

## Build plan

1. Genre: tactics. Boards: 6, each 6 x 8, played on PC with mouse clicks. Plan: units 6, hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.
2. Look: plain muted wood or slate board, large target numbers, clear tint on squares guards attack, no particles, shakes or flashy effects. A quiet strip above the board shows clock, hearts and current target number.
3. Flow: rules card (20 s), Board 1 to Board 6, final screen with boards cleared, hits and final time. The clock counts up across all boards. Pace goal: 60 s on boards 1 to 3, 100 s on boards 4 to 6. Strong players finish near 450 s. Plan to finish by 510 s. The engine never ends the game at 600 s.
4. Board 1 (caption: the knight learns the guard's rhythm): knight, 3 targets, 1 guard, 0 tables, 1 crack, beat 3.5 s.
5. Board 2 (a knight with tables in the way): knight, 4 targets, 2 guards, 1 table, 2 cracks, beat 3.5 s.
6. Board 3 (the bishop on a diagonal): bishop, 4 targets, 2 guards, 2 tables, 2 cracks, beat 3.5 s.
7. Board 4 (the rook and long lines): rook, 5 targets, 3 guards, 2 tables, 3 cracks, beat 3.5 s.
8. Board 5 (the queen with cracked ground): queen, 5 targets, 3 guards, 3 tables, 3 cracks, beat 3 s.
9. Board 6 (the queen in a crowded final board): queen, 6 targets, 4 guards, 4 tables, 4 cracks, beat 3 s.
10. Difficulty comes from piece choice and counts, not a fast beat. The engine places squares and proves each board is solvable. Boards come from their number, so every member gets the same boards each week and can compare lines. A new set is made for each week.
11. Rules card text: click a square to move by the real chess move; capture numbered targets in order; never end a move on a guard-attacked square; guards step on a beat, so check where they will be; each hit adds 5 s; 3 hearts; the clock counts up for all boards.
12. Club rule on the card: stop at 600 s and note the boards cleared and the clock time by hand. The game does not stop itself.
13. Scoring shown: boards cleared, hits, final time (5 s added per hit). If all hearts are lost, the screen shows the board reached. A stopped player sees nothing special and their result is not posted by the game. They report boards cleared and clock time by hand, and it counts for boards cleared first.
14. Results are compared at the Thursday meeting, not live between computers.

Said to the creator: 1. The engine has no 10 minute limit per board and cannot end a run at 600 s. The clock counts across all six boards, so the game is planned to finish by about 510 s, and someone must stop a run at 600 s by hand. A stopped player sees nothing special and nothing is posted, so they report boards cleared and the clock time, and that counts for the ranking by boards cleared. 2. The engine ranks by boards cleared, then time with 5 s added per hit. It does not count moves, so your tie-break of fewest moves is not shown: the club would need to compare moves by hand at the meeting. Do you want that, or time only?

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics as the main genre and rule out battle and runner: [rv-options-list-more-than-you-keep]; Three options that differ in piece order, goal structure and way of playing with others: [rv-options-list-more-than-you-keep]; Six boards for a 10 minute PC session of puzzle fans: [gn-tactics-board-count]; Mixed pieces across boards with rising guards and targets, not one piece repeated in the picked option: [pt-flow-tactics-8min]; Ranking by boards cleared, then time with 5 s per hit, 3 hearts, no time limit, so no 10 minute cutoff and no move count: [gn-tactics-race-leaderboard]; Same boards for every member so results are fair: [pu-comp-same-course]; No flashy effects; staging stays plain and readable: [th-juice-is-fixed]; Shared-screen option with readable targets and threats for spectators: [gn-turn-taking-tactics-time-trial]; Leaderboard as the competition frame, a timed run against others: [un-word-competitive]; Mouse play on PC, 6 x 8 boards, guards on a 1.5 to 3.5 s beat: none

**Prototype:** Plan the six boards to finish by about 510 s and explain the stopped player rule: rv-stopped-from-outside; Piece ramp knight, knight, bishop, rook, queen, queen with growing counts, no exact squares: gn-build-tactics-around-ordered-captures-and; Beat kept at 3 to 3.5 s, difficulty from guards, tables, cracks and targets: rv-tactics-beat-is-thinking-time; Rank by boards cleared then time, 5 s per hit, report hits and board reached: gn-rank-progress-before-speed-and-make; Describe boards by feeling and numbers, code places squares: gn-tactics-code-places; Avoid a flat run of one piece and order the flow as piece changes then final time: pt-flow-tactics-8min; Counts within board limits, guards at most 2 on board 1, beat 3.5 s at gentlest: cs-unsolvable-board; Plain look with no flashy effects, mouse play, same boards for everyone: none

**Build:** Plan the six boards to end by 510 s and give a stopped-player rule: rv-stopped-from-outside; Guards ramp 1, 2, 2, 3, 3, 4 with 1 guard on board 1: gn-tactics-guard-ramp; Difficulty from piece and counts only, no exact squares or forced solutions: cs-unsolvable-board; Ordered captures, one-line board captions, changing piece and counts per board: gn-build-tactics-around-ordered-captures-and; Readable target numbers and attacked-square tint, no flashy effects: gn-turn-taking-tactics-time-trial; Flow: rules card, simple piece, new pieces with cracks, queen with faster beat and tables, final time: pt-flow-tactics-8min; Beat 3.5 s and 3 s, tables and cracks at most 4, units 6, time_limit_s null, mouse play, same boards for all: engine limits
