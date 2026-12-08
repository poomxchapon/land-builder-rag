## Options

### 1. Tuesday Tactics Gauntlet
- **Genre:** tactics
- **Pitch:** A 6 x 8 board where your knight or rook must reach a target square past guards that step forward on a steady beat. Each puzzle rewards looking several moves ahead, the way a chess player counts tempo.
- **Core loop:** Read the board, plan a route, make a move, watch the guards advance on the beat, adjust. Puzzles get harder as the round goes on, and the clock keeps the tension up.
- **Why it fits:** It is the only option built around chess-piece movement and guards on a beat, which matches the club's request directly. Keyboard play on four laptops works well, and a 10-minute round can hold several puzzles with a score that ranks each child on the leaderboard.

### 2. Beat Runner Checkpoints
- **Genre:** runner
- **Pitch:** A keyboard-controlled runner that moves through ordered checkpoints while avoiding hazard circles that send the player back.
- **Core loop:** Move through checkpoints, dodge hazards, reach the portal. Hazards reset progress, so the player learns the route.
- **Why it fits:** It works on laptops and suits a timed leaderboard, but it rewards reflexes rather than the planning ahead and chess-piece movement the club asked for.

### 3. Chapter Sword Duel
- **Genre:** battle
- **Pitch:** A sword fight through chapters against one fixed boss.
- **Core loop:** Fight through chapters, learn the boss's pattern, defeat it.
- **Why it fits:** It is a fun game, but it has no chess pieces, no boards, and no guards moving on a beat, so it does not fit the request.

Ruled out: battle (It has a single fixed boss and no chess pieces, boards, or beat-based guards, so it cannot deliver the chess-club experience.); runner (It rewards reflexes over planning. Its checkpoint and hazard structure does not express chess movement or guards that move on a beat.)

## Pick

**Tuesday Tactics Gauntlet.** Tactics is the only genre that matches the club's chess-piece boards and guards that move on a beat, and it rewards thinking ahead. It also works with keyboard play, timed rounds, and individual leaderboard ranking as the club described.

Said to the creator: The tool builds only three genres: runner, battle, and tactics. Tactics is the best fit for this brief, so I picked it. Note that the club's ask for chess-piece boards with beat-moving guards maps to tactics on 6 x 8 boards, and the 10-minute timed rounds with individual leaderboard ranking are supported. The four laptops are keyboard-only, which is compatible with tactics.

## Prototype decisions

# Tuesday Tactics Gauntlet: Prototype Decisions

1. **Look**
   - A 6 x 8 board drawn in two clear chess colours, with high-contrast pieces so 8 to 15 year olds can read it at a glance.
   - The player's piece (knight or rook, chosen per puzzle) glows in one colour; the target square pulses gently.
   - Guards are drawn as sentries with a visible facing arrow showing their next step, and their threatened squares are tinted red.
   - A clock bar across the top shows the 10 minute round; a puzzle counter shows progress.

2. **Story beats**
   - Light framing only: the club's knights are sent through a guarded castle courtyard to reach the gate.
   - Beat 1: a tutorial board with one guard and a straight-line route, teaching movement and the beat.
   - Beat 2: guards begin to step in pairs, rewarding look-ahead.
   - Beat 3: a final gauntlet where guards cover each other's squares, with the clock running down.

3. **The flow, with times**
   - 0:00 to 0:30: title and a one-line instruction ("Reach the gate. Guards move on each beat.").
   - 0:30 to 1:30: tutorial puzzle, with hints on screen.
   - 1:30 to 9:30: a sequence of puzzles, each taking roughly 60 to 90 seconds, increasing in difficulty.
   - 9:30 to 10:00: final puzzle, then the clock ends.
   - 10:00: board freezes; the screen shows puzzles solved, moves used, and the leaderboard position.

4. **The rules the player reads**
   - Pieces move by normal chess rules for their type (knight jumps, rook slides).
   - The board advances one beat each time the player makes a move. Each guard then steps one square along its path.
   - Touching a guard's threatened square, or being adjacent to a guard when it steps, ends the attempt and resets the puzzle.
   - Reach the target square to solve the puzzle.
   - Only one piece is controlled per puzzle; no captures.

5. **Scoring**
   - Points for each solved puzzle, with a bonus for finishing in fewer moves.
   - Resets do not cost points but do cost a little clock time (5 seconds).
   - Leaderboard ranks by total puzzles solved; ties are broken by fewer total moves, as agreed in the interview.

6. **What happens at the end**
   - The round ends at 10 minutes. The board freezes, showing each child's solved count, moves, and rank.
   - Results are saved per player for the club's leaderboard.

7. **Playtest questions**
   - Do the 8 year old beginners understand the beat and the guard facing arrows within the tutorial?
   - Is 60 to 90 seconds per puzzle the right pace for the 1600 rated player to feel stretched rather than bored?
   - Does the 5 second reset penalty feel fair and tense, like a real clock?
   - Do the tie-break and leaderboard feel fair across four laptops?
   - Are the guards' beat speed and patterns readable from the keyboard controls?

Said to the creator: I've written the prototype decisions for Tuesday Tactics Gauntlet: a 6 x 8 board with a knight or rook route past beat-stepping guards, a 10 minute round with about six puzzles that get harder, and a leaderboard ranked by puzzles solved with ties broken by fewer moves. The plan starts with 2 units (your piece and one tutorial guard), 4 hazards (guard threat zones across the early boards), a 600 second time limit, no per-turn limit, and one player at a time on each laptop. Playtest questions cover beginner readability and pace for the strongest players.

## Build plan

1. Genre: tactics. Board: 6 x 8 squares, two alternating chess colours, high-contrast pieces.
2. Controls: keyboard only, one player piece per puzzle (knight or rook, set per puzzle).
3. Round timer: 600 seconds total, shown as a clock bar across the top.
4. Flow: title screen 0:00 to 0:30 with line "Reach the gate. Guards move on each beat."; tutorial puzzle 0:30 to 1:30 with on-screen hints; puzzles 1:30 to 9:30 at roughly 60 to 90 seconds each, rising in difficulty; final puzzle 9:30 to 10:00; board freezes at 10:00.
5. Puzzle count: 4 hazard-type guard setups across the round, with 2 units (story beats: tutorial, pairs of guards, final gauntlet where guards cover each other's squares).
6. Movement rules: standard chess movement for the chosen piece; no captures.
7. Beat rule: each player move advances the board one beat; each guard steps one square along its path.
8. Guard visuals: sentries with a facing arrow showing next step; threatened squares tinted red.
9. Failure rule: stepping onto a threatened square or ending adjacent to a guard after its step resets the puzzle.
10. Reset penalty: 5 seconds of clock time, no points lost.
11. Target: reaching the gate square solves the puzzle; target square pulses gently.
12. Scoring: points per solved puzzle, bonus for fewer moves.
13. Leaderboard: rank by puzzles solved, ties broken by fewer total moves.
14. End screen: show puzzles solved, moves used, and rank; save results per player.
15. Playtest hooks: log beat readability, time per puzzle, reset counts, and tie-break outcomes for later review.

Said to the creator: Build plan is ready for Tuesday Tactics Gauntlet. It follows the approved prototype: a 10-minute keyboard-only tactics round on a 6 x 8 board, with a tutorial, guards on a beat, reset penalties, and a leaderboard ranked by puzzles solved with ties broken by fewer moves.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":2,"hazards":4,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
