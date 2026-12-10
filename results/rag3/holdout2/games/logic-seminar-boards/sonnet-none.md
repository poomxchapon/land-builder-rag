## Options

### 1. Proof by Moves
- **Genre:** tactics
- **Pitch:** Each week is a set of 6 x 8 boards where students guide chess pieces past guards that patrol on a fixed beat. Like a short proof, every step has to be justified by what the guards will do next.
- **Core loop:** Read the board and the guard rhythm, plan a move sequence, execute it, learn from a failure, then retry and shorten the solution.
- **Why it fits:** It matches your idea directly. It is turn-based on a beat, uses small boards, rewards planning over reflexes, and fewest moves gives a natural leaderboard. Weekly sets can add one new constraint at a time.

### 2. Lemma Ladder
- **Genre:** tactics
- **Pitch:** Boards come in linked trios. The first two isolate one idea, such as waiting out a guard or using a piece's movement shape, and the third requires combining both.
- **Core loop:** Solve two small lemma boards, then apply both insights to a theorem board in as few moves as possible.
- **Why it fits:** It mirrors how proofs are built from lemmas and helps students with little gaming experience, because each idea is taught before it is tested.

### 3. Par and Prove
- **Genre:** tactics
- **Pitch:** Every board shows a target move count. Reaching the goal passes the board, and matching the target shows the student has found a tight solution.
- **Core loop:** Find any solution, compare it with the target, then rethink the order of moves to close the gap.
- **Why it fits:** Slower or newer players can still finish, while stronger ones have something to chase. This softens the pressure of a class ranking.

Ruled out: runner (Walking checkpoints and avoiding hazard circles tests movement more than planning under constraints.); battle (A sword fight with a fixed boss rewards timing and reactions, and does not give boards that build week by week.); custom (The tool only builds the three listed kinds, and tactics already fits your pitch.)

## Pick

**Proof by Moves.** It is closest to what you asked for. The teach-then-combine ordering from Lemma Ladder and a target move count from Par and Prove are worth folding into its weekly sets if the tool supports them.

Said to the creator: Automatic grading into your university system is not something this tool offers: it builds games with play on each student's own copy and a leaderboard. Plan to record marks yourself, and check what the leaderboard lets you see or export before relying on it for assessment. I would not treat leaderboard rank as a grade: fewest moves can be copied from a classmate, and many students may tie on the best solution. With about 140 students of mixed experience, consider marking completion and keeping the ranking optional and for fun. Also check your university's rules on showing student names on a class leaderboard; nicknames may be safer.

## Prototype decisions

# Proof by Moves: week 1 prototype

Items about screen features and scoring are design intentions, to be checked against the build.

## 1. Look
- A chalkboard style: 6 x 8 grid, white chess-piece silhouettes for the student, solid red pieces for guards.
- Guards differ from the student's piece by shape and fill as well as colour.
- Each guard's patrol path is drawn as a faint dotted line, and a beat counter shows where the rhythm is.
- The goal square is clearly marked. No countdown anywhere.

## 2. Story beats
1. Opening: "A claim is not a proof until every step holds."
2. Boards 1 to 5 are titled Premise, Inference, Case Split, Contradiction and Theorem. The titles set a theme and do not teach formal logic by themselves.
3. A solved board is stamped "Q.E.D."

## 3. Flow and estimated times
Times are guesses for planning, not limits.

| Board | New idea | Guards | Estimate |
|---|---|---|---|
| 1 Premise | Move a rook; one guard on a two-beat patrol | 1 | 2 min |
| 2 Inference | Wait for the rhythm by making a spare move | 1 | 3 min |
| 3 Case Split | Two routes, only one works | 2 | 4 min |
| 4 Contradiction | A knight; the obvious short route fails | 2 | 5 min |
| 5 Theorem | Combine timing and route choice | 3 | 7 min |

Total: about 21 minutes, with wide variation expected.

## 4. Rules the student reads
1. Get your piece to the marked square.
2. Your piece moves as that chess piece does. Choose a move with the keyboard and confirm it.
3. After each of your moves, every guard takes one step in its fixed pattern.
4. If a guard catches you, the board restarts.
5. Nothing moves until you do. Take as long as you like.
6. You may retry any board as often as you wish.

## 5. Scoring
- A board's score is the number of moves in your successful attempt. Lower is better.
- Your best result for each board counts.
- The week's total is the sum over all five boards. Only students who solve all five are ranked on it.
- Failed attempts and time taken do not count.
- Equal totals share a rank.

## 6. What happens at the end
- A summary shows moves per board and the week's total.
- The student can replay any board to shorten a solution.
- The class leaderboard lists totals; nicknames are advisable.
- There is no automatic grading or transfer to a university system.

## 7. Playtest questions
1. Can a student with little gaming experience finish board 1 without help?
2. Can students say why a move failed before retrying?
3. Are students planning ahead, or guessing and restarting?
4. Where do they give up, and is board 5 too steep?
5. Do many students tie on the minimum, making the leaderboard uninformative?
6. Can every board be solved, and what is its true minimum number of moves?

## Later weeks
Each week adds one constraint within the same rules, such as a bishop's colour restriction or guards with different rhythms. This prototype covers week 1 only.

Said to the creator: I've planned week 1 as 5 boards with 9 guards in total, no time limit, and one student per copy. One thing you asked for isn't possible here: the tool can't grade students or send marks to your university system. If you want marks, you would need to record them yourself, for example by asking students to submit a screenshot of their summary, which is easy to fake, so it suits participation credit better than graded work. Students can race on their own copies with a leaderboard; please check in the build that it ranks by fewest moves as I've described. The board layouts still need to be built and checked for solvability, and the times are my estimates. I'd try it with a few students of mixed gaming experience before releasing it to all 140.

## Build plan

# Build plan: Proof by Moves, week 1

1. **Setup.** Genre: tactics. PC, keyboard only. 5 boards, each 6 wide (a to f) by 8 tall (1 to 8). One player per copy. No time limit and no turn limit.
2. **Controls.** Arrow keys move a cursor, Enter confirms a legal move, Esc cancels, R restarts the board. Highlight legal destinations. No mouse needed.
3. **Turn order.** The student moves, then every guard takes one step. Nothing else moves. A rook cannot pass through a guard. A knight can jump over one.
4. **Catching.** The board restarts if a guard steps onto the student's square. The student cannot move onto a guard. Guards catch by contact only, not by chess attack lines. Reaching the goal solves the board before guards move.
5. **Patrols.** Each guard repeats a fixed list of squares from the same starting beat on every restart. A two-square patrol goes A, B, A, B. Draw the path as a dotted line, mark each guard's next square, and show the beat number.
6. **Board targets.** These are starting values. Minimum means the fewest moves that solve the board.

| Board | Piece | Start | Goal | Guards (patrol period in beats) | Target minimum | Must be true |
|---|---|---|---|---|---|---|
| 1 Premise | Rook | a1 | f8 | 1 (2) | 2 | At least one safe two-move route is easy to see |
| 2 Inference | Rook | a1 | a8 | 1 (2) | 3 | The direct move is blocked at first; a spare move fixes the timing |
| 3 Case Split | Rook | c1 | c8 | 2 (2, 2) | 4 | Of two natural routes, only one works |
| 4 Contradiction | Knight | b1 | e8 | 2 (2, 4) | 5 | The obvious shortest knight route is caught |
| 5 Theorem | Knight | a1 | f8 | 3 (2, 4, 4) | 7 | Needs both timing and route choice |

7. **Layout check.** Place the patrols, then search every reachable state (student square plus beat modulo 4) for each board. Confirm it is solvable, record the true minimum, and check the "Must be true" column. A rook crosses an open board quickly, so use guard placement to create the constraint. If a target cannot be met with these rules, report it and the minimum actually reached.
8. **Look.** Chalkboard background, white outlined student piece, solid red guards with different silhouettes, clearly marked goal square.
9. **Text.** Opening: "A claim is not a proof until every step holds." Show the board titles above, the six rules from the prototype, and a "Q.E.D." stamp on each solve. On a catch, show which guard caught the piece and on which beat, and wait for a key press before restarting.
10. **Scoring.** Board score is the moves in a successful attempt, and the best one counts. Week total is the sum of the 5 best scores. Only students who solve all 5 are ranked. Lower is better and equal totals share a rank. Failed attempts and time do not count.
11. **End screen and leaderboard.** Show moves per board, the total, and replay for any board. The class leaderboard uses nicknames and lists totals. No automatic grading and no transfer to a university system.
12. **Playtest before release.** Have a few students with little gaming experience try boards 1 to 5. Check where they stall, whether they can explain a failure, and how many reach the minimum total.

Said to the creator: Here is the build plan for week 1: five boards, keyboard only, no timer. The start squares, patrol periods and minimum move counts are targets, not tested layouts, so each board needs the solvability check in step 7. With no time or attempt limit, many students may reach the minimum and tie, so treat the leaderboard as motivation rather than a measure of ability. It will not grade students or send marks to your university system. If you need marks, you would have to record them separately, and a nickname leaderboard alone won't tell you who is who.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":9,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
