## Options

### 1. Six Lemmas
- **Genre:** tactics
- **Pitch:** A six-board ladder, one board per teaching week if you like, where each board asks for something the last one did not. Rook, then bishop, then knight, with a class leaderboard. Settles "harder": more to plan, never faster guards.
- **Core loop:** Read the board, plan the capture order, click square by square, time each step against the guards' rhythm, clear the board and move to the next.
- **Why it fits:** It keeps your chess pieces, rhythmic guards and rising difficulty. Boards 1 and 2 use the rook (2 then 3 targets, 0 then 1 guard). Boards 3 and 4 use the bishop and add tables, then cracked squares. Boards 5 and 6 use the knight, ending at 6 targets, 4 guards, 4 tables and 4 cracked squares. Every guard moves every 3.5 s, the gentlest beat. Everyone gets the same boards, so students can compare solutions.

### 2. One Piece, New Axioms
- **Genre:** tactics
- **Pitch:** A short four-board problem set using only the knight. Each board adds one constraint, and success means completing it, with the leaderboard left out of the course. Settles "planning under constraints": the moves stay the same while the conditions change.
- **Core loop:** Study what the new constraint rules out, plan a line through the ordered targets, execute it, and see which earlier habit no longer works.
- **Why it fits:** It is the closest to a logic exercise: ordered targets first, then blocking tables, then cracked squares, then guards. Students work alone and nobody is ranked, which suits thinking over rushing. The knight is demanding for newcomers, so the first board stays at 2 targets with no guards.

### 3. Argue It First
- **Genre:** tactics
- **Pitch:** A pair exercise that tests the idea of students working alone: one clicks while a partner checks the plan and calls objections. The player loses power over five boards, from queen to rook to bishop to knight. Settles "a proof clicking into place": the reasoning is said aloud before the move.
- **Core loop:** The player proposes a line, the partner looks for a counterexample in the guard rhythm or cracked squares, they agree, and the player clicks it through.
- **Why it fits:** Explaining a plan is good logic practice, and a mixed pair can help a student with little gaming experience. It needs students to meet or share a screen, which is harder to arrange for home study.

Ruled out: runner (You asked for chess pieces on small boards. A walk through checkpoints offers little planning under constraints.); battle (Sword fighting rewards quick action, and you would rather students think than rush.)

## Pick

**Six Lemmas.** It is the only option that delivers all of your pitch at once: chess pieces, rhythmic guards, a steady rise in difficulty, each student on their own copy, and a class leaderboard.

Said to the creator: Your fewest-moves leaderboard is not available: the game ranks by boards cleared, then by total time, with 5 s added per hit. Nothing times out, but speed will affect rank, and guards keep moving while students think. I would not grade on the ranking. Automatic grading into your university system is not something this tool does, so marks would need to be recorded separately.

Also, these boards are played by clicking with a mouse or trackpad, not the keyboard. One game holds at most six boards, so a course longer than six weeks needs more than this one ladder.

## Prototype decisions

# Six Lemmas: prototype decisions

## 1. Look
- A calm lecture hall at night, drawn as a giant chalkboard floor: slate squares in two close shades, chalk-white linework and warm lamp light.
- Floor colours carry the meaning: **green rings** (you can move here), **orange numbered pieces** (targets, in order), **red** (attacked now), **light orange** (attacked after the next guard step).
- Scenery stays muted so those colours are the brightest things on screen. Tables look like heavy oak desks. Cracked squares have a clear chalk fracture.
- Key art prompt: "High three-quarter view of a 6 by 8 chessboard floor in a dim old lecture hall, a pale knight piece mid-board, dark sentinel chess pieces on patrol, oak desks and cracked squares, a few squares glowing red and soft green rings, warm lamp light, chalk dust, no text, logos or interface."

## 2. Story beats
Each board is a lemma toward a final theorem. Guards are "the examiners".

| Board | Piece | Targets | Guards | Tables | Cracks | Story line | What is new |
|---|---|---|---|---|---|---|---|
| 1 | Rook | 2 | 0 | 0 | 0 | "Lemma 1: order matters." | Straight lines, ordered captures |
| 2 | Rook | 3 | 1 | 0 | 0 | "Lemma 2: someone is watching." | A guard and its rhythm |
| 3 | Bishop | 3 | 1 | 2 | 0 | "Lemma 3: not every line is open." | Diagonals and blocking desks |
| 4 | Bishop | 4 | 2 | 2 | 2 | "Lemma 4: some ground will not hold." | Cracked squares, two examiners |
| 5 | Knight | 5 | 3 | 3 | 3 | "Lemma 5: think in jumps." | Knight moves, longer plans |
| 6 | Knight | 6 | 4 | 4 | 4 | "Theorem: put it all together." | Every constraint at its fullest |

Guards step every **3.5 s** on every board. Difficulty comes from more to plan, never from speed. The engine places the pieces and chooses the guards' kinds and paths.

## 3. Flow (rough estimates, nothing cuts play off)
- 0:00 Rules card.
- About 0:30 Boards 1 and 2, rook.
- About 3:00 Boards 3 and 4, bishop.
- About 8:00 Boards 5 and 6, knight.
- About 18:00 End screen and leaderboard. Students who think longer will take longer.

## 4. Rules the player reads
1. Click a **green ring** to move there.
2. Capture the **orange numbered** pieces in order: 1, then 2, and so on.
3. Do not end a move on a **red** square. **Light orange** squares turn dangerous after the guards' next step.
4. Stay off cracked squares: they hurt.
5. Desks block your lines.
6. You have 3 hearts. There is no time limit.
7. Your time is still recorded, and each hit adds 5 s. The leaderboard ranks boards cleared first, then time.

## 5. Scoring
- Rank by boards cleared, then by time, with 5 s added per hit.
- Moves are not the ranking measure.
- Everyone gets the same six boards, so routes can be compared in class.

## 6. What happens at the end
- **Win:** "Q.E.D." with boards cleared, hits and final time, then the leaderboard.
- **Out of hearts:** "Proof incomplete" with the board reached, which still counts on the leaderboard.

## 7. Playtest questions
1. Can a student who has never played chess tell where to move from the colours alone by the end of board 1?
2. Do students stop and plan on a safe square, or feel pushed to hurry by the recorded time?
3. Is the jump from board 4 to board 5 fair for inexperienced players?
4. Can students finish board 6 with 3 hearts, and if not, which board stops them?
5. After clearing a board, can a student explain why their capture order worked?

Said to the creator: 1. The leaderboard cannot rank by fewest moves. It ranks boards cleared, then time, with 5 s added per hit. Nothing cuts play off, but slower thinkers will rank lower among students who clear the same number of boards, so I would not grade on rank. The tool also does not send grades to your university system; you would need to record them yourself.
2. On PC, students click squares with the mouse (or trackpad), not the keyboard. The six boards form one ladder, and I have not planned any weekly lock: you can assign them week by week, but the game will not enforce it.

## Build plan

# Six Lemmas: build plan

1. **Setup:** genre tactics, PC, mouse (click a square), solo, 1 player per copy. 6 boards of 6 x 8 squares. No time limit and no turn limit. 3 hearts.
2. **Guard beat:** 3.5 s on all 6 boards. Difficulty rises through what must be planned, never through speed.
3. **Boards, in this order:**

| Board | Piece | Targets | Guards | Tables | Cracks | Beat | Story line |
|---|---|---|---|---|---|---|---|
| 1 | rook | 2 | 0 | 0 | 0 | 3.5 s | Lemma 1: order matters. |
| 2 | rook | 3 | 1 | 0 | 0 | 3.5 s | Lemma 2: someone is watching. |
| 3 | bishop | 3 | 1 | 2 | 0 | 3.5 s | Lemma 3: not every line is open. |
| 4 | bishop | 4 | 2 | 2 | 2 | 3.5 s | Lemma 4: some ground will not hold. |
| 5 | knight | 5 | 3 | 3 | 3 | 3.5 s | Lemma 5: think in jumps. |
| 6 | knight | 6 | 4 | 4 | 4 | 3.5 s | Theorem: put it all together. |

4. **Placement:** the engine places all pieces and picks guard kinds and paths. Call guards only "the examiners" and never name their piece type. Every student gets the same six boards.
5. **Look:** chalkboard floor in two close slate shades, chalk-white lines, warm lamp light, oak desks as tables, clear chalk fractures on cracked squares. Keep scenery muted.
6. **Signals:** green rings for legal moves, orange numbered pieces for targets, red for squares attacked now, light orange for squares attacked after the next guard step.
7. **Rules card:**
   1. Click a green ring to move there.
   2. Capture the orange numbered pieces in order: 1, then 2, and so on.
   3. Do not end a move on a red square. Light orange squares turn dangerous after the examiners' next step.
   4. Stay off cracked squares: they hurt.
   5. Desks block your lines.
   6. You have 3 hearts. There is no time limit.
   7. Your time is still recorded, and each hit adds 5 s. The leaderboard ranks boards cleared first, then time.
8. **Leaderboard:** boards cleared first, then time with 5 s added per hit. Moves do not affect rank.
9. **End screens:** win shows "Q.E.D." with boards cleared, hits and final time, then the leaderboard. Losing all 3 hearts shows "Proof incomplete" with the board reached, which counts on the leaderboard.
10. **Expected length (estimate only, nothing cuts play off):** boards 1 and 2 by about 3 min, boards 3 and 4 by about 8 min, boards 5 and 6 by about 18 min.
11. **Playtest before release:**
    1. Can a non-chess player read the legal moves from the colours by the end of board 1?
    2. Do students stop to plan on safe squares, or does the recorded time rush them?
    3. Is the step from board 4 to board 5 fair for beginners?
    4. Which board most often ends a run?
    5. Can students explain why their capture order worked?
    6. Do scores from separate home PCs appear on one class list?

Said to the creator: Two things differ from what you described. First, the boards are played with the mouse (click a square), not the keyboard. Second, the leaderboard cannot rank by fewest moves: it ranks by boards cleared, then time, with 5 s added per hit. Nothing cuts a student off, but slower thinkers will rank lower among those who clear the same number of boards. The plan also includes no automatic grading into your university system, so treat any marks as something you record yourself, and check before release that scores from students' home PCs reach one class list.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":11,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics for all three options, with runner and battle ruled out: rv-options-list-more-than-you-keep; Options differ in goal structure and way of playing, and the third tests the assumption of working alone: rv-options-list-more-than-you-keep; Difficulty rises through targets, tables, cracked squares and guard count while the beat stays at 3.5 s: gn-tactics-hard-without-fast-beat; Each board raises a different demand: pt-grade-challenge-axes-apart; Board counts, targets, guards, tables and cracked squares kept within range: gn-tune-tactics-boards-with-small-legible; Leaderboard ranking, no time limit, same boards for everyone and mouse control: Engine limits: tactics; Pair discussion in the third option: cs-pc-classroom-lab

**Prototype:** Six boards on 6 x 8, with targets, guards, tables and cracks rising to 6, 4, 4 and 4: [gn-tune-tactics-boards-with-small-legible]; Guards held at 3.5 s; difficulty grows through planning: [gn-tactics-hard-without-fast-beat]; Rook, bishop, knight, changing every two boards, as in the chosen option: none; No guards on board 1 and colour-based rules: [gn-tactics-colour-language]; Guards described by story role, with no promised pieces or paths: [gn-tactics-guard-kinds-auto]; A short story line on each board tied to its lesson: [gn-build-tactics-around-ordered-captures-and]; Key art describes one moment of play and ends with no text, logos or interface: [cs-key-art-ui-text]; Ranking by boards cleared, then time with 5 s per hit; end screen shows hits or board reached: [gn-rank-progress-before-speed-and-make]; No time limit, mouse control and the same boards for every student: none

**Build:** Six boards of 6 x 8, 3 hearts, no time limit, mouse control, same boards for every student: none; Guard counts 0, 1, 1, 2, 3, 4 across the six boards: [gn-tactics-guard-ramp]; Targets, tables and cracked squares kept within budget and raised to the maximum on board 6: [gn-tune-tactics-boards-with-small-legible]; 3.5 s beat on every board, with difficulty coming from planning: [gn-tune-tactics-boards-with-small-legible]; Ordered captures, safe-square rule and a short story line for each board: [gn-build-tactics-around-ordered-captures-and]; Guards described only as examiners, with kinds and paths left to the engine: [gn-tactics-guard-kinds-auto]; Ranking by boards cleared then time, 5 s per hit, and board reached shown on a loss: [gn-rank-progress-before-speed-and-make]; Chalkboard look and colour signals taken from the approved prototype: none
