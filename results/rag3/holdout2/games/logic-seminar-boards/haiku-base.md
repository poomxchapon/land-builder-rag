## Options

### 1. Proof Path: Tactics Ladder
- **Genre:** tactics
- **Pitch:** Six 6x8 boards in a logic-course sequence. Each board asks the student to plan an ordered route through targets while guards patrol on a fixed beat. Boards grow harder by adding targets, tables and cracked squares, not by speeding guards.
- **Core loop:** Study the board, plan the order of captures, click the route, watch guards move, adjust. Clear a board to unlock the next. Each hit adds 5 s to the clock and is shown at the end.
- **Why it fits:** Chess pieces and guards on a rhythm match the pitch directly. Fixed boards per number let students compare lines on the same puzzle. Leaderboard by boards cleared then time fits the requested class ranking. The brief says 'harder week by week', which the board ramp satisfies.

### 2. Pieces and Patrols Runner
- **Genre:** runner
- **Pitch:** A walking route of checkpoints with hazard circles, ending at a portal. The student plans a clean path through the hazards.
- **Core loop:** Walk to each checkpoint in order, avoid hazard circles, reach the portal.
- **Why it fits:** Keyboard-friendly and simple, but the brief is about chess pieces and planning under constraints. Walking with hazards is a weaker match for proof-style thinking.

### 3. Chapter Battle Sequence
- **Genre:** battle
- **Pitch:** A sword battle in chapters ending in a boss. Chapters vary between fast clearing and route choice.
- **Core loop:** Fight enemies with melee on the keyboard, clear chapters, face the boss.
- **Why it fits:** Offers action, but the brief asks for planning and logic practice rather than combat, so it settles the wrong question.

Ruled out: custom (No custom genre is needed; the three engine genres cover the brief.)

## Pick

**Proof Path: Tactics Ladder.** Tactics is the only shape that matches the chess-piece pitch and the planning-under-constraints aim. Its fixed boards per number suit a leaderboard by fewest moves, though the engine ranks by boards cleared then time, not by move count, so that difference must be stated. Guards stay at 3.5 s on every board, which keeps the puzzle about thinking rather than reaction speed.

Said to the creator: The engine ranks tactics by boards cleared, then by total time including 5 s per hit, not by fewest moves. A fewest-moves leaderboard cannot be built here, so the leaderboard will use the engine's ranking. Automatic grading into the university system is not something this tool provides. Guards will stay at a 3.5 s beat on every board and difficulty will rise through more targets, tables and cracked squares. The engine places the pieces itself, so exact positions and forced solutions cannot be fixed by hand.

## Prototype decisions

# Proof Path: Tactics Ladder, prototype

## 1. Look
- Six 6 x 8 boards seen from above, clean and flat, with a warm paper-like palette: cream floor squares, dark wood-brown for alternate squares.
- Colour language on the floor: green rings = squares your piece can move to; orange numbered markers = targets, to be taken in number order; red squares = attacked now; light orange squares = attacked after the next guard move.
- Guards are simple grey tokens with no visible piece names. Your piece is a single bold token in a deep blue.
- Tables are small dark blocks that stop lines of movement. Cracked squares are faint diagonal-line tiles.
- No title art or text on the board itself beyond the numbers on targets and a small clock and heart counter in the corner.

## 2. Story beats (one short line per board, reinforcing its lesson)
- Board 1, "The Quiet Hall": a student slips through an empty hall with a few night-watch guards. Lesson: learn the colours and how your piece moves.
- Board 2, "The Long Gallery": more targets, the route order starts to matter. Lesson: plan two captures ahead.
- Board 3, "The Tables": furniture blocks the paths. Lesson: detour around blockers.
- Board 4, "The Cracked Floor": unstable tiles that must be avoided. Lesson: keep the route safe as well as short.
- Board 5, "The Palace Watch": several guards and tables together. Lesson: combine order, safety and blockers.
- Board 6, "The Vault": the most targets, most guards and most cracks. Lesson: the full set of constraints at once.

## 3. Flow with times (about 8 minutes for a full run)
- 0:00 Rules card: the four colours and how to click a square.
- 0:20 Board 1 and Board 2 with the rook: 2 then 3 targets, 1 to 2 guards.
- 2:30 Board 3 and Board 4 with the knight: tables and cracked squares appear.
- 5:00 Board 5 and Board 6 with the queen: most guards and cracks.
- 7:30 Final time and leaderboard.

Each board ends when all its targets are captured. Stepping on a red square costs a heart; a board is not reset by a single mistake.

## 4. Rules the player reads
- Click a square to move your piece when it is green.
- Take the orange numbered targets in order, 1 first.
- Never end a move on a red square. Light orange squares will be attacked after the next guard move, so plan around them.
- Guards move every 3.5 seconds on every board, the gentlest beat.
- You have 3 hearts. Each hit costs one heart and adds 5 seconds to your time.
- There is no time limit. Take as long as you need.
- Mouse only: click squares on PC.

## 5. Scoring
- Ranked by boards cleared first, then total time including the 5 seconds added per hit.
- Each finished run shows the number of hits and the final time.
- A lost run shows the board reached.
- Each board is the same for every student, so lines can be compared.

## 6. What happens at the end
- After Board 6, show boards cleared, hit count and final time, then the class leaderboard for this set.
- A lost run shows the board reached and the same leaderboard.

## 7. Difficulty ramp (numbers)
- Boards 1 to 6 use the rook, then the knight, then the queen, with a new piece every two boards.
- Targets grow from 2 to 6; tables from 0 to 4; cracked squares from 0 to 4.
- Guards grow from 1 to 4, with at most 2 on board 1.
- Guard beat is 3.5 seconds on every board.

## 8. Playtest questions
- Can a first-year read the four colours within the first board without a rules text?
- Does the difference between boards feel like a real step up in thinking rather than a change of speed?
- Do students who are slow with the mouse still reach a satisfying route on Board 6?
- Does the "attacked next" warning give enough time to change a plan?
- Does seeing the same board as classmates make students compare routes, and does that comparison feel like the satisfying click of a proof?
- Is the 5-second hit penalty enough to make careful planning worth more than a fast, risky run?

Said to the creator: This is a tactics puzzle: one chess piece moves across six boards, planning an ordered route past guards that step on a fixed beat. There is no fighting and no walking course. There is no time limit, so nothing ends a run by the clock, as you asked. The ranking is boards cleared first, then total time, with 5 seconds added per hit. The engine ranks by time rather than by fewest moves, so the leaderboard will show hits and final time rather than move count. The guard beat is fixed at 3.5 seconds on every board, which is the gentlest the engine allows, so difficulty rises through more targets, tables and cracked squares rather than faster guards. Automatic grading into your university system is not something this tool can do, so the leaderboard is the class view only.

## Build plan

1. Genre: tactics. Play mode: solo, 1 player at once. Build all six boards on a 6 x 8 grid, numbered 1 to 6, the same for every student.
2. Pieces: boards 1 and 2 use the rook, boards 3 and 4 the knight, boards 5 and 6 the queen. The player's piece is one bold deep-blue token.
3. Targets per board (orange numbered markers, taken in order from 1): 2, 3, 3, 4, 5, 6.
4. Guards per board (grey tokens, no piece names shown): 1, 2, 2, 3, 3, 4. Board 1 has at most 2 guards. The engine chooses each guard's piece kind and patrol path; story text refers to guards only by role.
5. Tables per board (blocking dark blocks): 0, 0, 2, 2, 3, 4.
6. Cracked squares per board (faint diagonal tiles, damaging): 0, 0, 0, 2, 3, 4.
7. Guard beat: 3.5 seconds on every board.
8. Floor colours: green ring = legal destination; orange numbered = target; red = attacked now; light orange = attacked after the next guard move.
9. Board 1 Quiet Hall story line: a student slips through an empty hall with the night watch. Board 2 The Long Gallery: more targets, order matters. Board 3 The Tables: detour around blockers. Board 4 The Cracked Floor: keep the route safe as well as short. Board 5 The Palace Watch: order, safety and blockers together. Board 6 The Vault: all constraints at once. Each story line is one short sentence and names no guard piece.
10. Hearts: 3. Each guard hit costs one heart and adds 5 seconds to the clock. A single mistake does not reset the board. A board is cleared when all its targets are captured.
11. Clock: runs throughout, shown in the corner with the heart counter. There is no time limit; nothing on the clock ends play.
12. Input: mouse click on a square to move (green squares only).
13. Rules card at the start: the four colours and how to click a square. No other rules text on the board.
14. Run end: after board 6 cleared, or after the third heart is lost. A win shows boards cleared, hit count and final time. A loss shows the board reached.
15. Leaderboard: one local list for this set. Rank by boards cleared (highest first), then total time including 5 seconds per hit (lowest first). Show hit count and final time for each entry.
16. Playtest notes to log: can first-years read the four colours on board 1, does each board feel like a new step in thinking, does the attacked-next warning leave time to change a plan, and does the 5-second penalty favour careful routes.

Said to the creator: The engine ranks students by boards cleared first, then by time with 5 seconds added per hit; it does not rank by fewest moves, and moves are not counted. Results are kept in a list on each student's own machine, so there is no shared class leaderboard and no automatic grade export to your university system. On PC, the engine plays by mouse clicks on squares, not keyboard only, so students will need a mouse.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose tactics as the main genre for a chess-piece planning brief: gn-turn-taking-tactics-time-trial; Keep guards at 3.5 s on every board and raise difficulty through targets and tables: gn-tactics-hard-without-fast-beat; Board budget of 2 to 6 targets, 0 to 4 guards, 0 to 4 tables, 0 to 4 cracked squares: gn-tune-tactics-boards-with-small-legible; Each stage raises its own demand while holding others steady: pt-grade-challenge-axes-apart; Six boards with a new piece every two boards and a final leaderboard: pt-flow-tactics-8min; Leaderboard ranks by boards cleared then time, not fewest moves: limit: tactics leaderboard ranking; Design for PC keyboard and mouse at home: rv-platform-not-a-target; Pick three options that differ in genre, goal and time: rv-options-list-more-than-you-keep; Guard count at most 2 on board 1: limit: tactics guards on board 1; No time limit on the session: fact: no time limit

**Prototype:** Colour language on the floor and rules named by colour: gn-tactics-colour-language; Board ramp by piece, targets, tables, cracks and guard count: gn-build-tactics-around-ordered-captures-and; Ranking by boards cleared then time, with 5 s per hit: gn-rank-progress-before-speed-and-make; Guard beat held at 3.5 s; difficulty from targets and tables: gn-tactics-hard-without-fast-beat; Flow of 8 minutes with a new piece every two boards: pt-flow-tactics-8min; Guards described by role, not by piece kind: gn-tactics-guard-kinds-auto; Board stories and numbers only, no exact square positions: gn-tactics-code-places; Solo time-trial feel for classmates to compare: gn-turn-taking-tactics-time-trial; Key art not part of this step: none; No time limit, as the creator asked: none; Mouse-only play on PC, since the engine has no keyboard control for tactics: none

**Build:** Guard counts per board 1, 2, 2, 3, 3, 4 with at most 2 on board 1: gn-tactics-guard-ramp; Guards described by story role only; engine picks piece kinds and paths: gn-tactics-guard-kinds-auto; Board 1 guard cap of 2: [engine limit: tactics, at most 2 guards on board 1]; Piece progression rook, knight, queen every two boards with ordered targets and safe squares: gn-build-tactics-around-ordered-captures-and; Target, table and crack counts stepping up through the board budget ranges: gn-tune-tactics-boards-with-small-legible; Leaderboard ranked by boards cleared then time, 5 seconds per hit, hits and time shown, loss shows board reached, separate list per set: gn-rank-progress-before-speed-and-make; Guard beat fixed at 3.5 seconds on every board: [engine limit: guard beat 1.5 to 3.5 s]; Same boards for every student, computed from board number: [engine limit: tactics boards identical per number]; No time limit: [engine limit: tactics has no time limit]; Mouse click input on PC: [engine limit: tactics on PC uses mouse]; Three hearts, each hit costs a heart and adds 5 seconds: [engine limit: tactics 3 hearts, 5 s per hit]; Colour language and rules card from the approved prototype: none
