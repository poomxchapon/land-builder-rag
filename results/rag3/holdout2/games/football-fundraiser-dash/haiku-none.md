## Options

### 1. Pitch Dash
- **Genre:** runner
- **Pitch:** A 60-second dash along checkpoints laid out in the shape of a football pitch, with hazard circles (sliding tackles, puddles, cones) that send the player back to the last checkpoint. The run ends at a goal-shaped portal, and the checkpoint count at time-up is the score.
- **Core loop:** Sprint through pitch-shaped checkpoints, dodge hazard circles that reset you to the last checkpoint, reach as many as possible before the 60-second timer ends, then post your score to the leaderboard.
- **Why it fits:** Keyboard runner on a laptop suits a fete table. Sixty seconds matches the one-pound-a-go format, the checkpoint count is an instantly readable score that competitive dads and kids both grasp, and the frantic restarts deliver the cup-final chaos the brief asks for.

### 2. Penalty Shootout Battle
- **Genre:** battle
- **Pitch:** A sword-battle chapter structure where the player fights one fixed boss goalkeeper through rounds, with the score tied to how many rounds are survived.
- **Core loop:** Swing at the keeper, read its dive, survive rounds, and log the number of rounds won as the score.
- **Why it fits:** Fits the football theme loosely, but sword combat is a poor match for keyboard play at a fete, the one-boss structure gives no clean checkpoint score, and the round-based pacing does not deliver the rapid dash energy requested.

### 3. Beat Keeper Tactics
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 board where guards move on a beat and the player must slip pieces past them to a goal square, scored by puzzles solved in a minute.
- **Core loop:** Study the beat pattern, move a piece through the gaps, reach the goal, and repeat for as many puzzles as possible in 60 seconds.
- **Why it fits:** Quick puzzles can be scored in a minute, but the brief asks for fast and chaotic play, and the deliberate, reading-heavy rhythm of a beat-timed puzzle runs against that feel and suits a crowd of kids poorly.

Ruled out: battle (Sword combat relies on one fixed boss and chapter pacing, which does not map to a 60-second score based on checkpoints, and keyboard sword play is awkward for a fete audience.); tactics (Beat-timed chess puzzles reward slow reading rather than the fast, chaotic energy requested, and they are harder for six-year-olds to pick up at a busy table.)

## Pick

**Pitch Dash.** The runner genre is the only one that combines a keyboard-friendly control scheme, a visible checkpoint count that works as a score in 60 seconds, a clear pitch-shaped layout that matches the club theme, and the frantic hazard-reset tension the brief asks for. It also fits the one-pound-a-go, beat-the-record format for both children and competitive adults.

Said to the creator: Going with the runner genre, Pitch Dash: a 60-second keyboard dash through pitch-shaped checkpoints with hazard circles that reset you, ending at a goal portal. Score equals checkpoints reached at time-up. Each player needs their own leaderboard entry, so the system must separate entries that share a surname. The winner is the top score at 4pm and receives a signed ball.

## Prototype decisions

# Pitch Dash: Prototype Decisions

1. **Look**
   - A top-down, side-on football pitch layout in green with white line markings.
   - Checkpoints are white chalk-style rings placed along the pitch lines (halfway line, penalty spots, corners, centre circle).
   - Hazard circles are drawn as brown sliding-tackle marks, blue puddles, and orange cones.
   - The goal-shaped portal is a net-backed goal at the far end, flashing when reachable.
   - Keyboard-only HUD: large checkpoint count top-left, 60-second countdown top-right.

2. **Story beats**
   - No narrative. A short title card reads "Kit Fund Dash: 60 seconds to score."
   - Start card: "Reach the goal. Avoid the tackles."
   - End card: shows checkpoint total and the leaderboard position.

3. **The flow, with times**
   - 0s: Countdown 3-2-1 (3 seconds), player spawns at the kick-off checkpoint.
   - 3s to 60s: Player sprints through checkpoints in pitch order. Each hazard hit sends the player back to the last checkpoint with a 1-second respawn pause.
   - At 60s: Timer ends, input locks, score is shown for 3 seconds.
   - Goal portal is reached at any point: the run ends early with a bonus of one extra checkpoint count and a goal celebration (2 seconds), then the score screen.
   - About 10 to 12 seconds to reach the goal on a clean run, so a full clean run is possible but a rare outcome.

4. **The rules the player reads**
   - Arrow keys or WASD to run. Spacebar to dodge-jump over puddles and cones.
   - Touch a hazard circle and you are sent back to the last checkpoint.
   - Checkpoint count at time-up is your score.
   - Reach the goal to finish early for a bonus checkpoint.

5. **Scoring**
   - Score = number of checkpoints reached during the 60 seconds.
   - Goal bonus = +1 checkpoint if the goal is reached early.
   - Ties broken by fastest time to the last checkpoint.
   - Each player gets their own leaderboard entry, even with a shared surname.

6. **What happens at the end**
   - Score screen with checkpoint count, rank, and leaderboard position.
   - Leaderboard resets at 4pm for the signed-ball prize.
   - Attract screen returns after 5 seconds of no input.

7. **Playtest questions**
   - Is 60 seconds long enough for kids aged 6 to 8 to reach at least 3 checkpoints?
   - Do hazard resets feel fair, or does the respawn pause feel punishing?
   - Does the checkpoint count read clearly from a distance at the fete table?
   - Do competitive adults try to exploit a shortcut past checkpoints?
   - Is the keyboard layout comfortable for a child standing at a laptop?

**Plan numbers:** 12 checkpoint units along the pitch, 8 hazard circles, 60-second time limit, no turn limit, 1 player at a time.

Said to the creator: I've written the Pitch Dash prototype plan: a 60-second keyboard runner with 12 pitch-shaped checkpoints, 8 hazard circles, and a goal portal worth a bonus checkpoint. The plan covers the look, flow, rules, scoring, end screen, and playtest questions, set for one player at a time on the fete laptop.

## Build plan

1. **Genre:** runner (PC keyboard; Quest mixed-reality walking variant is optional and not required for the fete build).
2. **Scene:** top-down side-on football pitch, green base, white line markings (halfway line, centre circle, penalty boxes, corner arcs).
3. **Checkpoints:** 12 units, white chalk-style rings placed in pitch order: kick-off, halfway line, centre circle, penalty spots, corners.
4. **Hazards:** 8 circles total, distributed as 3 brown sliding-tackle marks, 3 blue puddles, 2 orange cones. Touching any hazard resets the player to the last checkpoint.
5. **Goal portal:** one net-backed goal at the far end, flashing when reachable; reaching it ends the run early.
6. **Timer:** 60 seconds total, countdown 3-2-1 before the clock starts (3 s lead-in).
7. **Respawn pause:** 1 second after each hazard hit before control returns.
8. **Controls:** Arrow keys or WASD to run; Spacebar to dodge-jump over puddles and cones.
9. **HUD:** large checkpoint count top-left, 60-second countdown top-right.
10. **Scoring:** score = checkpoints reached at time-up; goal bonus = +1 checkpoint on early finish; tie-break = fastest time to last checkpoint.
11. **Goal celebration:** 2-second animation before score screen.
12. **Score screen:** shown for 3 seconds at time-up with checkpoint total, rank, and leaderboard position.
13. **Leaderboard:** one entry per player (no shared-surname merging); resets at 16:00 for the prize.
14. **Attract screen:** title card "Kit Fund Dash: 60 seconds to score." and start card "Reach the goal. Avoid the tackles." Returns after 5 seconds of no input.
15. **Players at once:** 1. No turn limit.
16. **Playtest checks:** confirm 6-8 year olds reach at least 3 checkpoints in 60 s; confirm respawn pause feels fair; confirm checkpoint count is legible from a distance; watch for shortcuts past checkpoints; confirm keyboard layout is comfortable for a child.

Said to the creator: The build plan is ready: 12 checkpoints, 8 hazards, a 60-second timer, one player at a time, and a leaderboard that resets at 4pm for the signed-ball prize. Next up is building the pitch scene and wiring up the keyboard controls.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":8,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}
