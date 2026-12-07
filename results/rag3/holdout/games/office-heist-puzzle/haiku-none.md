## Options

### 1. Vault Run
- **Genre:** runner
- **Pitch:** A keyboard-driven route across a grid of checkpoints, dodging security sensor circles that send you back to the last checkpoint, ending at an exit portal. Solve it fast and clean.
- **Core loop:** Move through ordered checkpoints, time each step against sensor rhythm, reach the portal, and log the run.
- **Why it fits:** Runs on ordinary office PCs with keyboard only. Simple to learn for players who haven't gamed since Tetris, and a single run fits a 20-minute window with repeated attempts.

### 2. Vault Tactics
- **Genre:** tactics
- **Pitch:** Chess-piece puzzles on 6 by 8 boards where you slide pieces past guards that move on a beat. Crack each safe by reaching the target square without being caught.
- **Core loop:** Study the board, plan a route for your piece, act on the guard rhythm, solve the board, and advance to the next.
- **Why it fits:** Closest to the brainy heist feel the firm asked for. Each solved board is a clear unit for scoring by boards solved, then fewest moves, which matches the leaderboard exactly.

### 3. Sword Vault
- **Genre:** battle
- **Pitch:** A chaptered sword fight against one fixed boss to unlock the vault.
- **Core loop:** Fight, dodge, strike, advance chapters.
- **Why it fits:** Action-heavy and not the brainy puzzle requested, and a single fixed boss gives no natural measure of boards solved.

Ruled out: battle (Action combat with one boss conflicts with the brainy puzzle goal and does not produce a boards-solved count.); runner (Reads as a timing and reflex race rather than the piece-placement puzzle described, and it tends to favour quick hands over careful thinking.)

## Pick

**Vault Tactics.** Tactics matches the brainy heist pitch, the 'move pieces across a grid, avoid guards on a rhythm' request, and the leaderboard metric of boards solved then fewest moves. It suits keyboard-only office PCs and players returning after years away.

Said to the creator: Tactics is the pick because it best matches a brainy, piece-moving heist puzzle scored by boards solved then fewest moves. Note: the tool builds 6 by 8 boards with guards on a beat, so each player's copy can run the full 20 minutes with a locked best result. Department names for the leaderboard (Audit vs Tax) will need to be added as a player field, since the tool's scoring is per player. The kitchen-screen view will need a leaderboard display, which should be confirmed before building.

## Prototype decisions

# Vault Tactics: Prototype Decisions

1. Look
- Flat, dark office-vault palette so it runs smoothly on ordinary work PCs.
- A 6 wide by 8 high grid with alternating grey tiles.
- The target is a glowing gold square labelled SAFE.
- The player piece is a simple knight-style token.
- Guards are flat grey pawns, each with a faint arc showing the square it will step to on the next beat.
- A beat bar across the top pulses every 2 seconds.
- A large countdown clock sits in the corner and is always visible.

2. Story beats
- Each board opens with a one-line card, for example: Floor 3, Vault B. Guard rota changes at 9:00.
- Solving a board plays a satisfying clunk as the safe door opens, then moves straight to the next board.
- No cutscenes. The final card reads: Vault open.

3. The flow, with times
- 0:00 You press Go and the clock starts. It never pauses.
- 0:00 to 0:10 A single screen shows the rules and the controls.
- Board 1 is a tutorial with one guard.
- Each later board takes roughly 60 to 90 seconds to plan and act on.
- Guard count rises gradually across the 12 boards.
- If a guard catches you, the board resets to the start square. Your move count keeps running.
- 20:00 The input locks, the unsolved board is not counted, and the best result is recorded.

4. Rules the player reads
- Move your piece by one legal chess move per beat.
- Guards step once on every beat.
- If a guard lands on your square, or your piece moves into a guard's line of sight on a beat, you are caught and the board resets.
- Reach the gold SAFE square to crack the vault.
- Controls: arrow keys or WASD to choose a move, Enter to commit. Nothing else is needed.

5. Scoring
- Primary: boards solved, highest first.
- Tie-break: total moves across solved boards, fewest first.
- Every committed move counts, including moves made before a reset.

6. What happens at the end
- At 20:00 the game locks and shows a results screen with boards solved, total moves, and the department from the player's login.
- The result is submitted to the leaderboard. The big-screen view shows name, department (Audit, Tax, and so on), boards solved, and moves.

7. Playtest questions
- Are 12 boards the right amount for 20 minutes with players who have not played since Tetris?
- Does the beat speed feel fair and readable for players aged 22 to 63?
- Does keyboard-only control feel clear on an ordinary laptop?
- Does the move tie-break encourage careful play, or does it push people to rush and get caught?
- Can a skilled player solve a board in under 20 seconds? If so, the difficulty curve needs work.
- Is the countdown clock clear enough that people trust the hard stop?

Said to the creator: The Vault Tactics prototype plan is ready: 12 boards, 36 guards in total (3 per board on average), a hard 20 minute limit that locks the game and records the best result, no per-turn timer, and single-player play. The first step is to test board 1 with a few colleagues to check the beat speed and controls.

## Build plan

1. Genre: tactics. Build a single-player chess-piece puzzle, keyboard only (arrow keys or WASD to choose a move, Enter to commit). Target a low-spec Windows 11 office PC.
2. Board: 6 wide by 8 high grid, alternating grey tiles, flat dark office-vault palette.
3. Target: one gold square labelled SAFE per board.
4. Player piece: knight-style token, starts on the start square at each board reset.
5. Guards: flat grey pawns. Each shows a faint arc marking the square it will step to on the next beat.
6. Beat: a bar across the top pulses every 2 seconds. Guards step once per beat. The player commits one legal chess move per beat.
7. Caught rule: if a guard lands on the player's square, or the player moves into a guard's line of sight on a beat, the board resets to the start square. The move counter keeps running.
8. Win rule: reaching the SAFE square solves the board. Play a clunk sound, then go straight to the next board with no cutscene.
9. Boards: 12 total. Board 1 is a tutorial with one guard. Guard count rises gradually to the end. Each board opens with a one-line card (example: Floor 3, Vault B. Guard rota changes at 9:00).
10. Opening screen: rules and controls, shown during 0:00 to 0:10 before board 1.
11. Timer: a large countdown clock in the corner, always visible. Starts when the player presses Go. Never pauses.
12. Time limit: 1200 seconds (20:00). At 1200 seconds lock input, do not count the unsolved board, record the best result.
13. Scoring: primary key is boards solved (highest first). Tie-break is total moves across solved boards (fewest first). Every committed move counts, including moves before a reset.
14. Results screen at lock: boards solved, total moves, department from the login (Audit, Tax, etc.).
15. Submit result to the leaderboard. Big-screen view shows name, department, boards solved, moves.
16. Players at once: 1. No turn-taking, no hot-seat.
17. Turn limit: none.
18. Log playtest metrics: time per board, number of resets per board, whether a skilled player can solve a board in under 20 seconds.
19. Verify before ship: 12 boards and 36 hazards total; clock is visible and hard-stops at 20:00; beat is readable at 2-second pulses; keyboard controls work on a standard laptop.

Said to the creator: The build plan is ready. It sets up a 12-board, keyboard-only chess puzzle with a 20-minute hard stop, a visible clock, a 2-second guard beat, and a leaderboard ranked by boards solved, then fewest moves. Next, we should check the beat speed and the difficulty curve with a few playtesters from different age groups before the Friday event.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":36,"time_limit_s":1200,"turn_limit_s":null,"players_at_once":1}
