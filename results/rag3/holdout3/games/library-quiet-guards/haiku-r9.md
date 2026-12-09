## Options

### 1. Guard Post Chess
- **Genre:** tactics
- **Pitch:** A knight sneaks across a 6 x 8 board, capturing targets in order while guards sweep attacked squares on a beat. Quiet, clever, no sound needed.
- **Core loop:** Study the guards' sweep, plan a route of captures, click each square in order, avoid entering a guarded square when it sweeps.
- **Why it fits:** Chess pieces and sneaking past guards are the creator's wish. Tactics with the 6 x 8 board runs quietly on PC with the mouse, and the cleared-boards leaderboard gives the weekly board a clear winner. Settles 'something with chess pieces' by using knight and rook-to-queen progression.

### 2. Silent Route Walk
- **Genre:** runner
- **Pitch:** A walking route through a quiet building, hazard circles that send you back, a portal at the end.
- **Core loop:** Walk checkpoints in order with WASD, avoid hazard circles, reach the portal.
- **Why it fits:** Offers a sneaking feel with a clock and score. Settles 'sneaking past guards' loosely, since hazards replace guards. Its cutoff will not decide anything, so the score carries the contest.

### 3. Chapter Sword Duel
- **Genre:** battle
- **Pitch:** Fight through three short chapters of enemies and then a named boss.
- **Core loop:** Move, aim and strike with the sword; clear each chapter's goal, then face the boss.
- **Why it fits:** Breaks the assumption that a thinking game must be puzzles. It is the test option: it is not quiet in spirit and has no chess pieces, so it is not the pick. Kept to show the spread of shapes.

Ruled out: battle (The creator asked for a thinking game with chess pieces and sneaking, not combat. Kept only as the contrasting option.)

## Pick

**Guard Post Chess.** Tactics is the only shape that matches the chess pieces, sneaking past guards and no-sound requirements. Its 3 to 5 boards fit a 60 minute teen hour with logged-out progress not mattering, and the shared boards let players compare lines on the weekly board.

Said to the creator: The weekly board asks who solved the most puzzles, and the game ranks by boards cleared, then by time: I will rank by boards cleared first and use the time as the tie break, so the board reads as puzzles solved. The 3600 s is the whole event; one attempt has no time limit in the tactics game, so a single player's turn runs as long as they need. If you want a turn cap, tell me the number. Each guard beat is between 1.5 and 3.5 s by engine rule, so the first board will have at most 2 guards.

## Prototype decisions

# Guard Post Chess: Prototype Plan

## 1. Look
A quiet library-corner screen. A 6 x 8 board seen from above, muted wood and grey tones. The player's knight glows softly; guards show their attacked squares as pale shaded squares that pulse on each beat. Target squares are marked with large clear numbers 1 to N. No sound is needed; every cue is visual.

## 2. Story beats
Each board has one short line that reinforces its movement lesson, in heist style:
- Board 1: "Slip past the night watch and lift the first painting."
- Board 2: "The hall is busy; take the second and third treasures before the watchmen turn."
- Board 3: "Cracked floorboards ahead. Step lightly on the rook's line to the vault."
- Board 4: "The knight hops where others cannot. Collect the silver in order."
- Board 5: "Palace guards double their rounds. Keep your route tight."
- Board 6 (climax): "Face the king's vault. Take the last treasure and walk out clean."
Guards are described only as "the night watch" or "palace guards"; the engine chooses their pieces and paths.

## 3. Flow (60 min slot, solo, one player at the controls, others take turns)
- 0:00 Rules card on screen (30 s).
- 0:30 Boards 1 to 2 with the knight. Board 1 uses at most 1 guard.
- 5:00 Boards 3 to 4, cracked squares and tables introduced.
- 10:00 Boards 5 to 6 with the hardest piece the engine offers for the last board, most guards (4), most targets (6), cracked squares (4) and the top-range beat behaviour the engine allows.
- Clear of the final board ends the run; the clock stops and hits are shown.
- Each player's run takes about 8 to 12 minutes, so a group of 6 finishes within the hour with time for the leaderboard.

Because a tactics game has no time limit, every run is designed to finish well inside the 60 min slot and before the 5pm auto-logout. A player stopped early by staff sees the current board and their clock so far; that stopped run does not post to the ranking.

## 4. Rules the player reads
- You are the knight. Move it by clicking a legal knight move.
- Capture the numbered targets in order, 1 then 2 then 3.
- Never finish a move on a square a guard attacks. Guards step every beat; the shaded squares show where they will strike.
- Cracked squares: stepping on one costs a heart.
- Tables block lines of movement.
- You have 3 hearts. Each hit costs a heart and adds 5 s.
- Boards are the same for every player, so you can compare lines.
- Play with the mouse: click a square.

## 5. Scoring
Ranking is boards cleared first, then total time (the clock counts every board, plus 5 s per hit). Hits are listed at the end of each run.

## 6. What happens at the end
When the final board is cleared, the run ends and a result screen shows boards cleared, total time, and hits. A winner's first name goes onto the weekly corner board, ranked by boards cleared then time.

## 7. Playtest questions
- Can a 12-year-old read the guard shading in under two seconds?
- Does Board 1 feel easy enough to start with a single guard?
- Do friends watching the screen know which square is the current target?
- Does the 3-heart limit feel fair across the group?
- Does a run finish comfortably before a teen hour's turn ends?

Said to the creator: The engine ranks tactics runs by boards cleared, then time, with 5 s added per hit; there is no time limit, so the 60 min slot and the 5pm logout are handled by planning runs to finish early, and a stopped run does not post to the weekly board. Your rule of who solved the most puzzles is kept as the boards-cleared count, with time as the tie-breaker. Guards move every 1.5 to 3.5 s, so guards never step faster than the engine allows. Play is solo, one player at the controls and the group taking turns, as you chose; the online race and live shared leaderboard are not part of this option.

## Build plan

1. Genre: tactics, one knight, 6 x 8 board, mouse only (click a square). Solo play: one player at the controls, others take turns on one device.
2. Board count: 6 boards in the order the story beats give (Board 1 to Board 6, climax last).
3. Piece progression: Boards 1-2 knight; Boards 3-4 rook (cracked squares and tables introduced); Boards 5-6 queen-range harder piece as the engine offers, with knight-style trickiness kept on the final board where the engine allows.
4. Targets per board: rise from 2 on Board 1 toward 6 on Board 6 (final board uses 6 targets).
5. Guards per board: Board 1 = 1 guard (kids-friendly start, within the 0-2 limit and at most 2 on board 1). Board 2 = 1-2, Board 3 = 2, Board 4 = 2-3, Board 5 = 3, Board 6 = 4 (maximum, the final board).
6. Cracked squares: 0 on Board 1, 1 on Board 2, 2 on Board 3, 3 on Board 4, 3 on Board 5, 4 on Board 6.
7. Tables: 0 on Boards 1-2, 1-2 on Boards 3-4, 2-3 on Boards 5-6 (within the 0-4 limit).
8. Guard beat: every value between 1.5 and 3.5 s. Board 1 at 3.5 s (gentlest). Ease to about 2.5 s by Board 4, and use 1.5 to 2.0 s only on Board 6 if needed for difficulty; never write a beat outside 1.5 to 3.5 s.
9. Story lines: use the six board lines from the approved prototype verbatim as the in-game board text.
10. Rules card: display the rules from section 4 of the prototype at start (30 s), stating only what the engine does: hearts are 3, each hit costs a heart and adds 5 s, stepping on a cracked square costs a heart, tables block lines, and the ranking is boards cleared then total time.
11. Ending: when the final board is cleared the run ends, the clock stops, and a result screen shows boards cleared, total time and hits. Each player run is about 8 to 12 minutes, so a group of 6 finishes inside the 60 min slot with time for the weekly board.
12. Stopped runs: a player stopped by staff sees the current board and their clock so far. A stopped run does not post to the ranking. Plan a 60 min slot with the last board reached well before 3600 s, so the engine's no-time-limit design is never cut off in normal play.
13. Hits and recording: hits are listed at the end of each run. Results are compared after each turn, not live between devices.
14. Weekly board: first names only, ranked by boards cleared then time, as the creator asked.
15. Playtest checks to run before launch: guard shading readable in under 2 s for a 12-year-old; Board 1 feels easy with one guard; spectators can see the current target; the 3-heart limit feels fair across the group; a run finishes before a teen hour's turn ends.

Said to the creator: The engine has no time limit for tactics, so the 60 minute slot is handled by planning each run to finish in about 8 to 12 minutes and by treating a staff stop as a non-ranked run. Ranking here is boards cleared then total time with 5 s added per hit, not a fixed 60 minute cut-off; the weekly board will show that order, first names only. Solo play means results are compared after each turn, not live between devices.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics for chess pieces and sneaking past guards: gn-turn-taking-tactics-time-trial; Tactics over runner and battle for a quiet thinking game: cs-pc-classroom-lab; Three options that differ on genre, goal and time: rv-options-list-more-than-you-keep; Board count of 3 to 5 for a teen hour: gn-tactics-board-count; Tactics ranked by boards cleared, then time: [tactics leaderboard rule]; Teen-appropriate terse labels for the pick: st-voice-teens; Solo play mode, no online race: rv-wish-play-together; Runner option timing: no cutoff decides, so it uses score: [runner timing limit]; Battle as a contrasting option with no chess pieces: none

**Prototype:** Tactics game with a knight across 6 boards, guards on a beat: gn-build-tactics-around-ordered-captures-and; Guards described by story role only; engine picks pieces and paths: gn-tactics-guard-kinds-auto; Heist story line per board, final board as climax: gn-tactics-story-wrap; Runs planned to end well before the 60 min slot and 5pm logout; stopped runs do not post: rv-stopped-from-outside; Solo turn-taking, no shared live leaderboard: gn-turn-taking-tactics-time-trial; Board 1 limited to one guard; difficulty rises with guards, targets and cracks: cs-unsolvable-board; Ranking by boards cleared then time, with 5 s per hit: limit: tactics ranking; Guard beat kept inside 1.5 to 3.5 s: limit: tactics guard beat; Mouse-based click play on PC: limit: tactics PC controls; No key art or UI text requested in this prototype: cs-key-art-ui-text

**Build:** Tactics genre, 6 x 8 board, mouse only, solo turns: [cs-unsolvable-board]; Guard counts ramp 1 to 4 with Board 1 at 1 guard: [gn-tactics-guard-ramp]; Ordered captures, safe squares, story line per board: [gn-build-tactics-around-ordered-captures-and]; Planned run length of 8 to 12 min, last board reached early, stopped runs not ranked: [rv-stopped-from-outside]; Solo time-trial readable for spectators, current target shown on shared screen: [gn-turn-taking-tactics-time-trial]; Guard beat kept within 1.5 to 3.5 s on every board: Engine limits (tactics: guards move every 1.5 to 3.5 s); Ranking by boards cleared then time, 5 s per hit, 3 hearts, no time limit: Engine limits (tactics ranking and hearts); Results compared after each turn, not live between devices: Engine limits (solo play; no online race or live leaderboard); Kid-friendly rules card and board counts, targets rising 2 to 6, cracks and tables stepped up: [cs-pc-classroom-lab]
