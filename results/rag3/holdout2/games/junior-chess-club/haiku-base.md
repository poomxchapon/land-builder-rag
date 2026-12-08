## Options

### 1. Tuesday Knight Gauntlet
- **Genre:** tactics
- **Pitch:** Six-board tactics puzzle where a knight leads a chess-club run past patrolling guards, rising from rook to knight across the boards.
- **Core loop:** Each board: read the red and orange attacked squares, plan a route through the ordered targets, then click the squares in order before the guards' beat moves them into danger. Hits add 5 s to the clock; the leaderboard ranks by boards cleared, then by time.
- **Why it fits:** Tactics is the only shape that makes guards move on a beat and rewards planning ahead. Solo play on a shared clock suits four laptops and a ten-minute round, and the same boards for everyone let kids compare lines. Settles 'chess pieces' by starting with rook and ending on knight, with a 3.5 s beat on early boards for the youngest players.

### 2. Rook Sprint Course
- **Genre:** runner
- **Pitch:** A keyboard walking course of up to 10 checkpoints where a rook-like route must dodge hazard circles on the way to the portal.
- **Core loop:** Walk ordered checkpoints with WASD, avoid hazard circles that send you back, and reach the portal. Score rewards clean checkpoints and penalises hazard steps.
- **Why it fits:** Runner is a fast alternative that tests route memory, but it does not use chess pieces or guards on a beat, so it only partly matches the club's wish. Settles 'guards' by treating hazards as static circles, not patrols.

### 3. Chess Clan Boss Fight
- **Genre:** battle
- **Pitch:** Sword chapters where a chess-themed army of enemies leads to a crowned warrior boss.
- **Core loop:** Clear enemies with the sword over chapters, then fight the boss. Kills and chapter clears add score.
- **Why it fits:** Battle would break the assumption that the game must be about chess at all. It is kept only as a test. It drops the club's main wish for chess boards, so it is not the pick.

Ruled out: battle (Battle does not use chess pieces or guards moving on a beat, so it cannot deliver the club's core wish; kept only as a test option.)

## Pick

**Tuesday Knight Gauntlet.** Tactics is the only genre that delivers guards moving on a beat and planning ahead, which is the club's core wish. Six boards fit the ten-minute round on PC with a 3.5 s to 1.8 s beat ramp, and the single-player leaderboard gives the ranking the creator asked for.

Said to the creator: Ten minutes is longer than any runner course can take (about 41 s at most), so a runner turn will usually finish and the cutoff will not decide; if you want a shorter round, a turn of about 40 s or ranking by score would fit better, but only you can change the length. Ranking is by boards cleared then time, not by the fewer-moves tie-break you asked for, because the engine does not count moves.

## Prototype decisions

## Tuesday Knight Gauntlet: prototype plan (tactics, solo, 4 laptops, PC mouse)

1. **Look**: Warm wood-grain board in two tones, a clear red wash on attacked squares and an orange wash on squares a guard reaches next beat. The player piece is a small rook on boards 1-2, a knight on boards 3-6. Guards are dark pawn-like figures with a visible facing arrow. Targets are numbered gold discs, and the current target glows so spectators can follow from across the room.

2. **Story beats**: Each board has one short line about the club run. Board 1: the rook guards the corridor to the gym. Board 2: a rook slides past the chess tables. Board 3: the knight takes its first hop past the coat rack. Board 4: cracked floor tiles near the window. Board 5: the knight leaps over the stage. Board 6: the knight reaches the trophy cabinet and the portal.

3. **Flow with times (about 510 s to finish)**: 0:00 rules card (about 20 s, read on screen). Boards 1-2 with the rook: 2 then 3 targets, 1 guard on board 1 and 1 guard on board 2. Boards 3-4 with the knight: 3 then 4 targets, 2 guards, cracks appear on board 4. Boards 5-6 with the knight: 5 then 6 targets, 3 to 4 guards, tables on board 5 and cracks on board 6. Guards move every 3.5 s on board 1 and reach 2.0 s on board 6 (never faster than 1.5 s, never slower than 3.5 s). The last board is planned to be cleared by about 510 s, leaving 90 s of margin before the 600 s round ends.

4. **Rules the player reads**: Click a square to move the piece, following its real chess movement. Capture numbered targets in order. Never end a move on a red or orange square. A hit (stepping into a guard's attack) costs 5 s and loses one of 3 hearts. Losing all 3 hearts ends the board attempt. The clock counts up across all boards.

5. **Scoring**: Leaderboard ranks boards cleared first, then total time, where each hit adds 5 s. The end screen shows boards cleared, hit count and final time. A lost run reports the board reached.

6. **End of round**: The engine has no time limit, so the facilitator stops the round at 600 s. At the stop, the screen freezes and shows the board reached and the time so far. A player stopped before finishing sees a result with their boards cleared, and that result counts for the ranking, ordered below any player who cleared more boards. Players who clear all six boards before 600 s post a normal result.

7. **Playtest questions**: Do the 3.5 s beat on board 1 feel fair to the youngest players? Do the rook boards read clearly at a glance? Does the knight jump on boards 3-6 feel tense without frustrating the 1600-rated player? Does the red and orange wash remain readable on the shared screen? Do players finish inside 510 s, or does the last board need fewer targets?

Said to the creator: The engine has no time limit for tactics, so the 600 s round is ended by the facilitator, not the game. The last board is planned to clear by about 510 s. Please decide the rule for a player stopped before finishing: this prototype counts their boards cleared and time so far, ranked below players who cleared more. The ranking rule is boards cleared first, then time (each hit adds 5 s), not ties broken by fewer moves; the engine does not count moves. Each child plays their own copy, with one player at the controls at a time, so there is no live race between laptops.

## Build plan

1. Game: genre tactics, 6 boards of 6 x 8 squares, one player at the controls, no time limit in the engine (clock counts up).
2. Boards 1-2: rook as player piece. Board 1: 1 guard, 2 targets, beat 3.5 s. Board 2: 1 guard, 3 targets, beat 3.2 s, 1 table.
3. Boards 3-4: knight as player piece. Board 3: 2 guards, 3 targets, beat 3.0 s, 1 table. Board 4: 2 guards, 4 targets, beat 2.7 s, 2 cracked squares.
4. Boards 5-6: knight. Board 5: 3 guards, 5 targets, beat 2.3 s, 2 tables. Board 6: 4 guards, 6 targets, beat 2.0 s, 3 cracked squares, 1 table.
5. Guard beats stay within 1.5 to 3.5 s on every board. No board uses a beat faster than 1.5 s or slower than 3.5 s.
6. Targets are numbered in order; the current target is highlighted gold. Attacked squares show red, next-beat squares show orange.
7. Rules card on screen at start, about 20 s, stating: click a square to move, follow real chess movement, capture targets in order, never end on red or orange, a hit costs 5 s and 1 of 3 hearts, losing all hearts ends the board attempt, the clock counts up across all boards.
8. Each board shows one story line: 1 rook guards corridor to gym; 2 rook slides past chess tables; 3 knight takes first hop past coat rack; 4 cracked tiles near window; 5 knight leaps over stage; 6 knight reaches trophy cabinet and portal.
9. Scoring: leaderboard ranks boards cleared first, then total time (hits add 5 s each). End screen shows boards cleared, hit count, final time. A lost run reports the board reached.
10. Round end: facilitator stops the round at 600 s. Design target: all six boards cleared by about 510 s, leaving 90 s of margin.
11. Stopped-player rule: a player stopped before finishing sees boards cleared and time so far; that result counts and ranks below any player who cleared more boards. Players who finish post a normal result.
12. Input is mouse only (click a square). Solo play: one device, players take turns; each player gets their own copy of the same boards.
13. Playtest checks: 3.5 s beat on board 1 for youngest players; rook boards readable at a glance; knight tension on boards 3-6 for the strongest player; red and orange wash readable on shared screen; finishing inside 510 s.

Said to the creator: This plays as a solo tactics puzzle, not a walking course: the player moves one chess piece across six boards past guards that step on a beat. Ranking follows the engine rule: boards cleared first, then time with 5 s per hit, instead of only fewer moves. The engine cannot end the round at 600 s, so the facilitator must stop it; the last board is planned to clear by about 510 s. A player stopped early shows boards cleared and time so far, and that result ranks below anyone who cleared more boards. Guard beats are held between 2.0 and 3.5 s on the boards, and the hardest board uses 4 guards, 6 targets and 3 cracked squares rather than a faster beat. Input is by mouse because the engine plays on PC with the mouse.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":1,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose tactics with chess pieces and a beat-based guard threat: [gn-turn-taking-tactics-time-trial]; Keep the board count at 5 to 6 for a ten-minute round on PC: [gn-tactics-board-count]; Start with rook and move up to knight, saving the knight for last: [pu-edu-chess-beginners]; Use a slow 3 to 3.5 s guard beat on early boards for beginners: [gn-tactics-beat-by-audience]; Keep the runner as a contrast option, not a pick: [rv-options-list-more-than-you-keep]; Ten-minute round kept at 600 s; runner limit stated to creator: none; Leaderboard ranks by boards cleared then time because the engine has no move count: none

**Prototype:** Chess-piece tactics with rook then knight, ordered targets, guards on a beat, 6 boards: gn-build-tactics-around-ordered-captures-and; Board stories tied to movement lesson: gn-build-tactics-around-ordered-captures-and; Ranking by boards cleared then time, 5 s per hit, report hits and time, lost run reports board reached: gn-rank-progress-before-speed-and-make; Clock is facilitator-stopped at 600 s; last board planned to clear by about 510 s; stopped-player rule stated: rv-stopped-from-outside; Shared-screen readability of current target and threatened squares for spectators: gn-turn-taking-tactics-time-trial; Introduce piece change every two boards in flow: pt-flow-tactics-8min; Board 1 uses 1 guard and 3.5 s beat for youngest players, rising to 2.0 s by board 6, staying within 1.5 to 3.5 s: none; Solo play, one player at the controls, no live race between devices: none; Boards are fixed by number so every child sees the same lines: none; Mouse click on squares, not keyboard, because the tactics game is played with the mouse on PC: none; Playtest questions on fairness, readability and finish time: none

**Build:** Tactics genre, 6 boards, rook on boards 1-2 and knight on 3-6: gn-build-tactics-around-ordered-captures-and; Guard ramp 1,1,2,2,3,4 with board 1 at 1 guard: gn-tactics-guard-ramp; Hardest difficulty via counts and top of ranges, not faster beat: limit: tactics guard beat 1.5 to 3.5 s; Last board planned to clear by about 510 s, stopped-player rule: rv-stopped-from-outside; Targets, tables and cracks set by counts, no exact squares: cs-unsolvable-board; Current target gold, red and orange washes, spectator-readable: gn-turn-taking-tactics-time-trial; Ranking by boards cleared then time with 5 s per hit, creator's fewer-moves rule replaced: limit: engine ranking rule; Mouse-only input on PC: limit: tactics input on PC; Solo play with per-player copies of same boards: limit: tactics same boards for every player
