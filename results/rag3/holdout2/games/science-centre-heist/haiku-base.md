## Options

### 1. Corridor of Ciphers
- **Genre:** runner
- **Pitch:** Walk a straight route of 4 checkpoints across the 5 x 6 m floor, each marked as a cipher stage, with hazard circles that send you back to the last checkpoint. Reach the portal before the 480 s clock ends.
- **Core loop:** Walk to the next checkpoint, dodge hazard circles, reach the portal within 480 s; a hit sends you back to the last checkpoint.
- **Why it fits:** A timed walking course settles 'codebreaking challenge' as a route of decoding stops; the 8-minute limit fits the brief and gives a clear finish. Solo turns match one player at a time on the foyer floor.

### 2. Knight's Tour Vault
- **Genre:** tactics
- **Pitch:** Move a knight across 3 boards of 6 x 8 squares, capturing targets in order while guards tick past on a 3.5 s beat. Each hit adds 5 s to the clock; the leaderboard ranks by boards cleared, then by time.
- **Core loop:** Choose a move, avoid guard lines on each beat, capture targets in order, clear the board, advance to the next.
- **Why it fits:** Chess-piece movement and guards that move in time match the spy and code-breaking feeling. Boards are computed from their number, so players can compare lines on the daily leaderboard.

### 3. Sword Cipher Guard
- **Genre:** battle
- **Pitch:** Fight grunts in 3 chapters with a sword, then face the crowned warrior boss. Clear each chapter's goal to advance.
- **Core loop:** Move, aim and strike enemies, clear chapter goals, then defeat the boss.
- **Why it fits:** Battle shows a physical sneaking challenge, but the brief asks for sneaking past guards and codebreaking, which a sword fight does not match well. Included to test the assumption that the game must be a chase.

## Pick

**Knight's Tour Vault.** Tactics fits the codebreaking and sneaking feel best: the chess-piece movement and beat-timed guards are the core challenge, and the same boards for each player suit the daily leaderboard. The 8-minute limit is not enforced by tactics (no time limit), so the leaderboard relies on boards cleared and time instead.

Said to the creator: Tactics has no time limit, so the 480 s play time does not apply directly; the leaderboard will rank by boards cleared, then by time, instead of your daily best-run rule. Your daily leaderboard can still show each player's best run.

## Prototype decisions

# Knight's Tour Vault: prototype

## 1. Look
- Setting: the foyer 5 x 6 m rubber-floored area, seen through a Quest headset with the real room visible. Only the floor changes.
- Board: three 6 x 8 boards projected onto the floor. Each square is 0.75 m (the smaller of 1 m, 5/6 m, and 6/8 m). The 8-square side runs along the 6 m wall.
- Palette: dark slate floor grid with cool blue light lines, amber guard zones, and a warm gold knight and gold target markers. Night-vault mood for a spy feel.
- Guards: shown as pulsing amber line-of-attack shading. Targets: numbered gold tiles. Cracked squares: thin fractured glass. Tables: low grey blocks that stop lines.

## 2. Story beats
- Board 1, Night Gate: a knight slips through the gate and must take 2 targets in order. 1 guard, 0 tables, 0 cracks. Lesson: how a knight jumps.
- Board 2, Records Hall: take 4 targets in order past 2 guards, with 1 table blocking lines. Lesson: plan jumps around the watch.
- Board 3, The Vault: take 5 targets in order past 4 guards, with 2 tables and 3 cracked squares. Lesson: keep moving and never finish on an attacked square.
- Guards are described only by role (the night watch). The engine chooses each guard's piece and patrol.

## 3. Flow with times (one attempt)
- 0:00: rules card on the foyer screen, then the knight appears on board 1.
- About 0:10 to 1:30: board 1 (2 targets, 1 guard).
- About 1:30 to 3:40: board 2 (4 targets, 2 guards, 1 table).
- About 3:40 to 6:50: board 3 (5 targets, 4 guards, 2 tables, 3 cracks).
- Target finish by about 410 s. Staff stop the run at that point if the vault is not cleared (see section 6).

## 4. Rules the player reads
- Move the knight with the usual knight jump. Stand on a square for a short moment to commit.
- Guards move every 3.5 s. A square a guard can capture is unsafe. Do not finish a move on an unsafe square.
- Capture numbered targets in order: 1, then 2, and so on.
- You have 3 hearts. Being caught on a guard square costs a heart.
- Each hit adds 5 s to your clock.
- Clear all targets on a board to advance to the next board.

## 5. Scoring
- The clock counts up on every board. No time limit in the engine.
- Each hit adds 5 s. The hits are listed at the end.
- Leaderboard: boards cleared first, then total time. Each player's best run is posted to the daily board on the foyer screen.

## 6. What happens at the end
- A run that clears all three boards is posted with its time.
- Stopped at about 410 s: staff press Stop when the alarm is played in the story. The player sees the alarm, the boards cleared so far, and the clock at the stop.
- A stopped run is posted with the boards it cleared and its clock. It ranks below finished runs with the same board count.
- The board then resets for the next visitor.

## 7. Playtest questions
- Can a 10-year-old find a knight jump on board 1 within 90 s?
- Does the 3.5 s guard beat feel fair, or does a player need more time on board 3?
- Do the 4 guards on board 3 feel hard but solvable, not random?
- Is the 5 s penalty per hit noticed and does it change behaviour?
- Do players understand that the stop at 410 s is a staff stop, not a game ending?
- Does a stopped run feel fair compared with a finished run?

Said to the creator: This is a knight tour: you move a knight across three boards and take targets in order while guards step past every 3.5 s. You do not fight. The engine has no time limit in tactics, so it cannot end a run at 480 s; staff must press Stop, and I planned the last board to finish by about 410 s. Engine ranking is boards cleared first, then time, with 5 s added per hit, so the foyer leaderboard uses that rule instead of time alone. A stopped run is posted with the boards it cleared and its clock, and ranks below finished runs with the same board count. Guards move every 3.5 s, the gentlest the MR floor allows. Difficulty rises by guard, target and crack counts, not by a faster beat.

## Build plan

1. Genre and mode: tactics, solo, 1 player at once, Quest mixed reality on a 5 x 6 m foyer floor. Tactics needs at least 3 x 3 m, which fits.
2. Boards: 3 boards of 6 x 8 squares, each square 0.75 m, 8-square side along the 6 m wall. Boards are computed from their number so every player gets the same layout.
3. Piece: knight on all three boards (the approved prototype's move rule).
4. Board 1 (Night Gate): 2 targets captured in order, 1 guard, 0 tables, 0 cracked squares. Guard beat 3.5 s.
5. Board 2 (Records Hall): 4 targets in order, 2 guards, 1 table, 0 cracked squares. Guard beat 3.5 s.
6. Board 3 (The Vault): 5 targets in order, 4 guards, 2 tables, 3 cracked squares. Guard beat 3.5 s. This is the hardest board; difficulty comes from guard count, targets, tables and cracks, not from a shorter beat.
7. Guard beat: 3.5 s on every board (the gentlest value allowed in MR; never below 3 s).
8. Rules card on the foyer screen before board 1: knight jump, guard beat, unsafe squares, ordered captures, 3 hearts, each hit adds 5 s to the clock.
9. Hearts: 3. A catch on a guard square costs one heart.
10. Clock: counts up on every board, no engine time limit. Each hit adds 5 s; hits are listed at the end.
11. Target finish: the last board should be cleared by about 410 s so the run ends before the 480 s cut-off. Staff press Stop at about 410 s if the vault is not cleared.
12. Ranking: boards cleared first, then total time. Each player's best run goes to the daily board on the foyer screen.
13. Finished run (all 3 boards cleared): posted with its time and board count 3.
14. Stopped run: the player sees the alarm in the story, the boards cleared so far, and the clock at the stop. It is posted with its boards cleared and clock, and ranks below finished runs with the same board count. This is the rule for stopped players.
15. After a stop the board resets for the next visitor.
16. Input on PC is mouse only (click a square); the MR build uses walking onto squares.
17. Playtest notes to keep in the build: check that a 10-year-old finds a knight jump on board 1 within 90 s; check whether the 3.5 s beat feels fair on board 3; check that the 5 s penalty is noticed; check that players read the 410 s stop as staff action.

Said to the creator: Your brief asks for a time-limited game that ends at 8 minutes. The tactics engine has no time limit and the engine cannot end the game at 480 s, so the build plans the last board to finish by about 410 s and staff press Stop at that point, as in the prototype. A stopped run is posted with the boards it cleared and its clock, and ranks below a finished run with the same board count. The ranking is boards cleared first, then time including the 5 s per hit, not the simple best-time rule in the brief. Guards move every 3.5 s to respect the MR floor, so board 3 is made harder through its 4 guards, 5 targets, 2 tables and 3 cracks rather than a faster beat.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":7,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics for the codebreaking and sneaking feel: cs-chess-club; Guards move on a 3.5 s beat for the MR floor: none; Solo play, one walking player at a time: cs-race-small-room; Three options differing on genre, goal and time: rv-options-list-more-than-you-keep; Tactics has no time limit; leaderboard uses boards cleared then time: none

**Prototype:** Floor fit: 5 x 6 m gives 0.75 m squares; 8-square side along the 6 m wall: gn-tactics-mr-square-size; Ordered captures and unsafe squares as the core rule; boards with story lines: gn-build-tactics-around-ordered-captures-and; Guards described by role only; engine chooses their pieces: gn-tactics-guard-kinds-auto; Plan the ending before the stop at about 410 s; say what a stopped player sees and whether it counts: rv-stopped-from-outside; Difficulty by counts (2, 4, 5 targets; 1, 2, 4 guards) and not a faster beat: none; Event order: rules card, three boards, end, leaderboard: pt-flow-tactics-8min; Knight kept on all boards to match the creator's brief: none

**Build:** Tactics genre, solo, MR on 5 x 6 m floor: [cs-guard-beat-fast-mr]; Three 6 x 8 boards computed from their number: [gn-build-tactics-around-ordered-captures-and]; Guard counts 1, 2, 4 with board 1 at 1 guard: [gn-tactics-guard-ramp]; Guard beat 3.5 s on all boards: [cs-guard-beat-fast-mr]; Hardness from counts and tables, not a shorter beat: [cs-guard-beat-fast-mr]; Stop at about 410 s with the run ended by staff: [rv-stopped-from-outside]; Stopped run ranks below finished run with same boards, with its clock shown: [rv-stopped-from-outside]; Ranking by boards cleared then time with 5 s per hit: none; Knight piece on all boards per approved prototype: none; Rules card and playtest questions carried into build: none
