## Options

### 1. Constraint Route Runner
- **Genre:** runner
- **Pitch:** Students guide a figure through an ordered series of checkpoints on a walkable course, where hazard circles send the player back, forcing them to plan a route that satisfies each stage's rule before reaching the portal.
- **Core loop:** Read the checkpoint rules, plan a path, move on the keyboard, get sent back by a hazard, re-plan, reach the portal with fewest moves.
- **Why it fits:** Runner's ordered checkpoints map to sequential proof steps, and the fewest-moves metric is directly measurable for the class leaderboard. Keyboard-only PC play suits it, though the chess-piece and beat-based guard idea is lost.

### 2. Chess Guard Tactics Board
- **Genre:** tactics
- **Pitch:** Students solve chess-piece puzzles on 6 x 8 boards where guards move on a fixed beat, so each move must be planned around the guards' rhythm to reach the goal.
- **Core loop:** Study the board and guard rhythm, plan a sequence of piece moves, execute while guards advance, reset on failure, aim for fewest moves.
- **Why it fits:** This matches the lecturer's pitch directly: chess pieces, small boards, guards on a fixed rhythm, and difficulty that rises week by week. Fewest moves gives a clean leaderboard value, and keyboard control is sufficient.

### 3. Sword Battle Proof Duel
- **Genre:** battle
- **Pitch:** Students fight a single fixed boss across chapters, where each attack pattern must be countered by reasoning about the boss's sequence.
- **Core loop:** Observe boss pattern, choose a counter, strike or defend, progress through chapters.
- **Why it fits:** Battle gives a satisfying 'click' when a pattern is solved, but its single fixed boss and real-time reflexes add a gaming-skill barrier for a mixed-experience cohort, and fewest-moves is a poor fit for a combat metric.

Ruled out: runner (Strong fit for ordered planning and fewest-moves scoring, but it drops the chess-piece and guard-rhythm concept the lecturer specifically asked for.); battle (Real-time combat reflexes create a skill barrier for a mixed-experience first-year cohort, and fewest-moves does not measure combat performance well.)

## Pick

**Chess Guard Tactics Board.** Tactics is the only genre built around chess pieces on small boards with beat-based guards, which is the lecturer's stated design. Its fewest-moves scoring suits the class leaderboard, and the puzzle structure supports planning under constraints and the feeling of a proof clicking into place. Week-by-week difficulty can be handled by changing board layouts and guard rhythms. Automatic grading into the university system is not supported by the tool and must be handled separately.

Said to the creator: The tool builds tactics puzzles that support the chess-piece, 6 x 8 board, and beat-based guard design you described, with a fewest-moves leaderboard. The tool does not provide automatic grading into your university system, so that will need a separate export or manual step. Each student plays their own copy, so a shared leaderboard is possible but grading must be checked against your institution's requirements.

## Prototype decisions

# Chess Guard Tactics Board: Prototype Decisions

1. **Look**
   - 6 x 8 board (6 columns, 8 rows), plain light and dark squares.
   - One white king or rook-style piece for the player, marked clearly.
   - Guards shown as small grey pawn-like tokens with a faint path arrow showing their fixed beat.
   - Goal square shown as a gold outline.
   - Current beat counter displayed at the top, so students can read the rhythm.

2. **Story beats**
   - Opening: a short line of text frames the puzzle as a proof to complete, for example "Reach the gold square without entering a guard's line."
   - Mid-puzzle: no narrative beats, to keep focus on reasoning.
   - Ending: a plain line confirming the proof is complete, with the move count shown.

3. **The flow, with times**
   - 0 to 20 s: the student studies the board and the guard rhythm. Guards stay still until the student presses Start.
   - 20 s onward: the student plans and enters a sequence of piece moves. Guards advance one step per beat (one beat every 1.0 s).
   - On each beat, every guard moves one square along its fixed path. A student piece touching a guard's current square or line of attack resets the puzzle.
   - Reaching the goal square ends the puzzle. No time limit applies.
   - Reset returns all pieces and guards to their starting positions with no penalty beyond the move count already spent.

4. **The rules the player reads**
   - Move your piece like a chess piece on the board.
   - Guards advance on a fixed beat and never change their path.
   - You lose the attempt if your piece is on a square a guard occupies or attacks on that beat.
   - Reach the gold square to finish.
   - Fewer moves score better.

5. **Scoring**
   - Primary score: number of piece moves in the successful run.
   - Resets do not add to the move count; only moves actually made in the final successful sequence count.
   - Leaderboard: each student's own copy, ranked by fewest moves, with ties broken by earliest completion time.

6. **What happens at the end**
   - On completion: show move count, the best move count so far for this puzzle, and a button to go to the next puzzle in the week's set.
   - After the last puzzle of a week: show a summary of moves per puzzle and the class leaderboard position.

7. **Playtest questions**
   - Do students find the guard rhythm readable within the first 20 s of study?
   - Does planning feel rewarding, or does trial and error dominate?
   - Is the move-count leaderboard motivating across mixed gaming experience levels?
   - Do week-by-week difficulty steps feel fair?
   - Is the "proof clicking into place" feeling reached when a puzzle is solved in few moves?

## Plan numbers
- Units (pieces and guards on the board, counting the player piece): planned at 6 (1 player piece, 5 guards in the starting puzzle).
- Hazards (guard lines or squares that can end the attempt): planned at 5.
- Time limit: none (null).
- Turn limit: none (null).
- Players at once: 1.

Said to the creator: I've written the prototype decisions for the Chess Guard Tactics Board: a 6 x 8 board, one player piece, five guards on a one-second beat, no time limit, one player at a time, and scoring by fewest moves for your class leaderboard. The playtest questions focus on whether the guard rhythm is readable and whether the week-by-week difficulty feels fair.

## Build plan

1. Board: 6 columns by 8 rows, plain light and dark squares.
2. Units: 6 total, counting the player piece (1 player piece, 5 guards in the starting puzzle).
3. Player piece: one white king or rook-style piece, clearly marked.
4. Guards: 5 grey pawn-like tokens, each with a faint arrow showing its fixed beat path.
5. Goal: one gold-outlined square.
6. Beat counter: displayed at the top of the screen.
7. Hazards: 5 (guard lines or squares that can end the attempt).
8. Opening phase: 20 s study window with guards still until the player presses Start.
9. Beat rhythm: guards advance one step every 1.0 s; each guard keeps its path unchanged.
10. Failure rule: a player piece on a square a guard occupies or attacks on that beat resets the puzzle.
11. Reset: returns all pieces and guards to start, with no penalty beyond moves already spent.
12. Win rule: reaching the gold square ends the puzzle.
13. Time limit: none (null).
14. Turn limit: none (null).
15. Players at once: 1.
16. Score: count piece moves in the final successful sequence only; resets add nothing.
17. Completion screen: show move count, best move count for this puzzle, and a button to the next puzzle in the week's set.
18. Week summary: after the last puzzle, show moves per puzzle and class leaderboard position.
19. Leaderboard: per-student copy, ranked by fewest moves, ties broken by earliest completion time.
20. Opening text: a short proof-framing line, e.g. "Reach the gold square without entering a guard's line."
21. Mid-puzzle: no narrative text.
22. Controls: keyboard only.
23. Difficulty: planned to rise week by week across puzzle sets.

Said to the creator: The build plan is ready: a 6 x 8 tactics board with 6 units (1 player piece, 5 guards), 5 hazards, a 20 s study window, guards moving on a 1.0 s beat, no time or turn limit, single player, and scoring by fewest piece moves in the successful run. Note that automatic grading into your university system is not part of this build; the leaderboard is per-student and in-game only.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":5,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
