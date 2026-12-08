## Options

### 1. Guard Dodge Chess Walk
- **Genre:** tactics
- **Pitch:** Players step a chess piece across a 6 x 8 board mapped onto the 4 x 5 metre tiled floor, moving one square per beat while guards step to the same rhythm. Timing and route planning decide whether you slip past each guard to reach the far rank.
- **Core loop:** Read the guards' beat pattern, plan a path of piece moves that stays out of their reach, execute on the beat, and score by finishing with fewer captures or less time.
- **Why it fits:** Tactics is the only genre built around chess-piece movement on a grid, which matches the brainy, board-game feel. Rhythmic guard movement suits a physical floor, and the puzzle structure rewards the smug satisfaction of a clean solve for serious board gamers.

### 2. Chess Checkpoint Runner
- **Genre:** runner
- **Pitch:** Players walk ordered checkpoints across the floor in mixed reality, with hazard circles that send them back. Each checkpoint is a square of the chess board, and the run ends at a portal.
- **Core loop:** Walk to the next checkpoint while dodging hazard circles, reach the portal, and beat your best time.
- **Why it fits:** Runner uses real walking in Quest mixed reality, which fits the floor space. However, it is about physical dodging and speed rather than the chess-piece thinking the pitch centres on.

### 3. Chapter Sword Duel Chess
- **Genre:** battle
- **Pitch:** Players fight a sword battle in chapters against one fixed boss, with the chess board used as a backdrop theme.
- **Core loop:** Swing to strike the boss, dodge its attacks, and advance through chapters until the boss falls.
- **Why it fits:** Battle gives strong physical action in mixed reality, but it lacks the chess-piece movement and beat-driven guard stepping that define the pitch, and it would feel out of place for a brainy board-game audience.

Ruled out: runner (Its main challenge is physical dodging and speed, which would weaken the chess-piece thinking the cafe is selling, even though it uses the floor well.); battle (It has a sword duel and a fixed boss, with no chess-piece movement or beat-based guard stepping, so it does not match the pitch or the brainy tone.)

## Pick

**Guard Dodge Chess Walk.** Tactics is the only option that delivers the core fantasy: moving as a chess piece and slipping past guards that step to a beat. Its puzzle structure gives the brainy, smug payoff the cafe wants, and a per-square board can be laid out on the 4 x 5 metre floor. Fifteen-minute booking slots and per-player best results fit its replayable solve-and-score structure, and weekly leaderboard resets suit solo copies.

Said to the creator: The tactics genre is the best fit, but the 6 x 8 board will be scaled onto a 4 x 5 metre floor, so each square will be roughly 0.67 m by 0.6 m, and players will need to walk between squares. Please confirm that a floor-scale board is acceptable and that guard beats can be tuned for a 15-minute slot. Also note that the Monday leaderboard reset and per-player best-result saving must be handled at booking end.

## Prototype decisions

# Guard Dodge Chess Walk: Prototype Decisions

1. **Look**
   - A 6 x 8 board is mapped onto the 4 x 5 metre tiled floor, with each square about 0.67 m across.
   - The board is drawn in soft headset overlay lines over the real tiles, so players can see the grid clearly from above.
   - The player's chess piece is a bright knight-white token. Guards are dark pawn-like figures with a pulsing ring that flashes on each beat.
   - The far rank glows gold as the goal.

2. **Story beats**
   - Opening: a quiet vault-of-the-cafe framing with a short line about slipping past the night watch.
   - Early stages: two guards, simple patterns, a tutorial move on a single rank.
   - Middle stages: guards add offset rhythms, and the player must time crossings.
   - Final stage: all four guards cycle in a tight pattern, and the far rank opens on the last beat.
   - Ending: a short, dry congratulation that rewards a clean solve.

3. **The flow, with times**
   - 0:00 to 0:45: intro and calibration, with the player walking to find the board origin.
   - 0:45 to 2:30: tutorial puzzle, one guard, one rank.
   - 2:30 to 12:30: five to six puzzles of rising difficulty, each with a fresh guard layout.
   - 12:30 to 14:30: final puzzle, four guards.
   - 14:30 to 15:00: results screen and best-result save before the booking slot ends.

4. **The rules the player reads**
   - The piece moves one square per beat, and guards step on the same beat.
   - A guard threatens every square its pattern can reach on the next beat.
   - Stepping onto a threatened square on the beat is a capture, which ends the attempt for that puzzle.
   - Reaching the far rank solves the puzzle.
   - Score is based on captures taken and time to solve.

5. **Scoring**
   - Base score for a solve, minus a penalty per capture, with a time bonus for finishing early.
   - Each player plays their own copy. The leaderboard resets every Monday.
   - Best result is saved when the booking slot ends.

6. **What happens at the end**
   - The session ends at the 15 minute slot limit, or earlier if the player solves all puzzles.
   - The best result is saved to the player's leaderboard entry for the week.
   - The results screen shows puzzles solved, captures, and total time.

7. **Playtest questions**
   - Do serious board gamers find the beat readable enough to plan routes in advance?
   - Is four metres by five a comfortable walking area for the board without cramped turns?
   - Does a capture feel fair, or does the threat preview need to be clearer?
   - Does the puzzle difficulty ramp fit inside the 15 minute slot?
   - Do players feel the smug satisfaction the cafe is after when a clean solve lands?
   - Does the weekly reset create enough reason for friends to come back?

Said to the creator: I've written the prototype decisions for Guard Dodge Chess Walk. The plan uses a 6 x 8 board on your 4 x 5 metre floor, with four guards as the units, no hazard circles since the tactics genre uses guard threats instead, a 900 second (15 minute) time limit matching your booking slots, no turn limit, and one player at a time. The playtest questions focus on whether the beat is readable, whether the floor size is comfortable, and whether the scoring keeps the smug satisfaction you're after.

## Build plan

# Build plan: Guard Dodge Chess Walk (tactics, Quest mixed reality)

1. Target: Meta Quest headset, mixed reality passthrough, single player at the controls.
2. Session limit: 900 s (15 minutes). When the timer hits 0, end the session immediately.
3. Floor area: 4 m x 5 m tiled floor. Map the board to this area.
4. Board grid: 6 columns x 8 rows. Each square is about 0.67 m across.
5. Board overlay: draw soft grid lines over the real tiles so the grid is visible from above.
6. Board origin: add a calibration step (0:00 to 0:45) where the player walks to a corner to set the origin.
7. Player token: bright knight-white piece. Moves one square per beat.
8. Guards: 4 maximum. Dark pawn-like figures with a pulsing ring that flashes on each beat. Guards step on the same beat as the player.
9. Threat rule: each guard threatens every square its pattern can reach on the next beat. Stepping onto a threatened square on the beat is a capture and ends the attempt for that puzzle.
10. Goal: the far rank glows gold. Reaching it solves the puzzle.
11. Puzzle sequence: tutorial (one guard, one rank, 0:45 to 2:30), then 5 to 6 puzzles of rising difficulty (2:30 to 12:30) with fresh guard layouts, then a final puzzle with 4 guards (12:30 to 14:30).
12. Early stages: 2 guards, simple patterns. Middle stages: offset rhythms. Final stage: 4 guards in a tight cycle, far rank opens on the last beat.
13. Score: base score per solve, minus a penalty per capture, plus a time bonus for early finish.
14. Results: show puzzles solved, captures, and total time (14:30 to 15:00).
15. Save best result to the player's weekly leaderboard entry when the slot ends or all puzzles are solved.
16. Leaderboard: each player has their own copy. Reset every Monday.
17. Opening: short vault-of-the-cafe framing line about slipping past the night watch.
18. Ending: short, dry congratulation that rewards a clean solve.
19. Playtest logging: record beat readability, board size comfort, capture fairness, difficulty ramp timing, and weekly return intent.

Said to the creator: The build plan for Guard Dodge Chess Walk is ready. It sets up a 6 x 8 board on your 4 x 5 metre floor, a 15 minute session with a timed puzzle sequence, and a weekly leaderboard that resets every Monday.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":0,"time_limit_s":900,"turn_limit_s":null,"players_at_once":1}
