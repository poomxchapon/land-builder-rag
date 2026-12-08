## Options

### 1. Quiet Relay
- **Genre:** tactics
- **Pitch:** Visitors move a chess-style piece across 6 x 8 boards projected on the foyer floor, reaching a cipher key while guards tick on a shared beat. Each move is a code step: step on a guard's beat and you are caught, step between beats and you slip through.
- **Core loop:** Read the guard rhythm, plan a route of piece moves that stays in the gaps, execute the moves in sync with the beat, reach the key, advance to a harder board before the 8-minute timer runs out.
- **Why it fits:** Directly matches the codebreaking theme and the 'move like a chess piece, sneak past ticking guards' pitch. Board puzzles reset cleanly for the next visitor and suit one player at a time.

### 2. Checkpoint Spy Run
- **Genre:** runner
- **Pitch:** Visitors walk a mixed-reality floor route through ordered checkpoints, dodging hazard circles that send them back, ending at a portal. Each checkpoint reveals one digit of a code.
- **Core loop:** Walk to the next checkpoint, avoid hazard circles that reset progress, collect the code digit, reach the portal, and log the best time for the daily leaderboard.
- **Why it fits:** Physical walking suits a 5 x 6 m rubber-floored area and the foyer setting. Checkpoints and leaderboard fit the eight-minute runs. However, the chess-piece movement and guard-beat mechanics from the pitch are not present.

### 3. Cipher Duel
- **Genre:** battle
- **Pitch:** Visitors fight a sword battle in chapters against one fixed boss, where each strike follows a cipher pattern the player must crack.
- **Core loop:** Observe the boss's attack pattern, decode it, strike in the gaps, progress through chapters until the boss falls or time runs out.
- **Why it fits:** Offers a clear win state, but the sneaking and chess-piece elements are missing and combat is a poor fit for families and school groups in a shared foyer.

Ruled out: battle (Sword combat conflicts with the sneaky, clever spy feel and is less suited to a mixed-age foyer audience.); runner (Walking checkpoints captures the physical foyer setting but drops the chess-piece movement and guard-beat sneaking that define the pitch.)

## Pick

**Quiet Relay.** Quiet Relay is the only option that delivers the core pitch: chess-piece movement, guards ticking on a beat, and a sneaky codebreaking feel. The tactics genre suits one player at a time, resets cleanly for the next visitor, and supports a daily best-run leaderboard.

Said to the creator: Recommended direction: Quiet Relay (tactics). It keeps the chess-piece movement and beat-timed guards from your pitch, fits one-at-a-time play with an 8-minute reset, and supports a daily best-run leaderboard. Checkpoint Spy Run is a viable alternative if you want more physical movement on the floor.

## Prototype decisions

# Quiet Relay: Prototype Decisions

1. **Look**
   - Quest mixed reality, projected 6 x 8 board on the 5 x 6 m foyer rubber floor, one tile per roughly 0.6 m square.
   - Dark-teal board with pale cyan grid lines, a bright brass cipher key on the far corner, and guard tiles that glow amber on their beat and dim between beats.
   - Player piece is a small silver knight-shaped marker with a soft pulse. Cipher glyphs float faintly along the edges as flavour.

2. **Story beats**
   - Intro: a calm voice says a courier must carry a cipher key across a guarded vault floor without being caught.
   - Board 1 opens: "The guards keep time. Step on their beat and you are seen."
   - Mid-run: the key is reached on board 1, then board 2 unlocks with a faster beat, and the voice warns "They are listening harder now."
   - Timeout: an alarm sounds, the voice says "Signal lost. Resetting the vault for the next courier." The board resets.
   - Success: the key is secured, a badge is awarded, and the voice says "Cipher cracked."

3. **The flow, with times**
   - 0:00 to 0:20: intro and a short tutorial on one board with one guard.
   - 0:20 to 0:30: player reads the beat and plans a route (planning is free, no time cost).
   - 0:30 onward: player executes piece moves on the beat. Each move takes one beat.
   - Board 1 target: reach the key in under 2 minutes.
   - Boards 2 and 3 follow, each faster.
   - 8:00: timer ends, alarm sounds, board resets for the next visitor.

4. **Rules the player reads**
   - The piece moves like a chess knight, one jump per beat.
   - Guards tick on a shared beat. A tile lit amber on the beat is a guarded tile.
   - Stepping onto a guarded tile on its beat means you are caught and sent back to the board start.
   - Stepping between beats slips you through safely.
   - Reach the brass key to advance to the next board.

5. **Scoring**
   - Points for each board cleared, bonus for fewer total moves, bonus for less time used.
   - Each player's best run goes on the daily leaderboard on the foyer screen.
   - Badge awarded for clearing at least board 2.

6. **What happens at the end**
   - Cleared run: badge, score posted, voice congratulates.
   - Timeout: alarm in story, board resets, next visitor steps up.

7. **Playtest questions**
   - Do 10-year-olds understand the beat rule within the tutorial?
   - Is board 1 solvable in under 2 minutes by a first-time player?
   - Does the knight move feel clear on the floor projection?
   - Is the 8-minute limit enough for two boards?
   - Do school groups queue well, and is the reset fast enough?
   - Do guard tiles read clearly from standing height?

Said to the creator: I've written the prototype decisions for Quiet Relay: a 6 x 8 knight-move board with guards on a shared beat, three escalating boards, an 8-minute limit with an alarm reset, and a single player at a time. The plan has 1 unit, 4 hazards (guard tiles), a 480-second time limit, no turn limit, and 1 player at once. Playtest questions cover beat readability for ages 10 and up, route solvability on board 1, and queue flow for school groups.

## Build plan

1. Genre: tactics. Board size 6 x 8 tiles, one tile per roughly 0.6 m square on the 5 x 6 m rubber floor, Quest mixed reality projection.
2. Visuals: dark-teal board, pale cyan grid lines, bright brass cipher key in the far corner, silver knight-shaped player marker with soft pulse, faint cipher glyphs along board edges.
3. Guard tiles glow amber on their beat and dim between beats. Shared beat drives all guards.
4. Movement: player piece moves like a chess knight, one jump per beat. Each move consumes exactly one beat.
5. Hazard count: 4 guard tiles total across the run (plan value hazards = 4).
6. Catch rule: stepping onto an amber (on-beat) guarded tile sends the player back to the board start.
7. Safe rule: stepping onto a tile between beats slips through safely.
8. Planning phase: 0:20 to 0:30 is free, no time cost. Execution starts at 0:30.
9. Intro sequence 0:00 to 0:20 includes voice intro and a one-board, one-guard tutorial.
10. Board 1: reach the brass key, target under 2 minutes. Clearing it unlocks board 2 with a faster beat and the voice line "They are listening harder now."
11. Board 3 follows, faster again. Advance from board to board on key pickup.
12. Timer: 480 s (8 minutes) total. Turn limit: none (turn_limit_s null). Players at once: 1.
13. Timeout: alarm sounds, voice says "Signal lost. Resetting the vault for the next courier." Board resets for next visitor.
14. Success: key secured, badge awarded (badge requires clearing at least board 2), voice says "Cipher cracked."
15. Scoring: points per board cleared, bonus for fewer total moves, bonus for less time used.
16. Each player's best run posts to daily leaderboard on foyer screen.
17. Voice and story lines use the exact strings from the prototype decisions.
18. Playtest checks to instrument: beat rule comprehension for ages 10+, board 1 solvable under 2 minutes, knight move clarity on projection, 8 minutes enough for two boards, queue and reset speed, guard tile readability from standing height.

Said to the creator: The build plan for Quiet Relay is ready. It sets up a 6 x 8 knight-move tactics board on the foyer floor with 4 guard tiles, an 8-minute timer, and one player at a time. Board 1 targets a key pickup under 2 minutes, then board 2 unlocks with a faster beat. Timeout resets the board and the badge requires clearing at least board 2.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":1,"hazards":4,"time_limit_s":480,"turn_limit_s":null,"players_at_once":1}
