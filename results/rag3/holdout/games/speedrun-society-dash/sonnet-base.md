## Options

### 1. The Perfect Line
- **Genre:** runner
- **Pitch:** A long, vicious time attack. Ten checkpoints, about 90 m, and hazard clusters that each offer a tight, fast gap or a wider, safer way round. A clean run takes just under 40 seconds. There is no cutoff, so everyone can finish and then hunt for a better line.
- **Core loop:** Read the next cluster, choose the tight gap or the wide arc, steer it with WASD, get sent back if you clip a circle, reach the portal, restart and shave the line.
- **Why it fits:** Settles 'perfect routes' as the shortest line you can steer through the hazards between ordered checkpoints. It starts readable and tightens to a final gauntlet, which gives experienced players a course to learn and the crowd a clear climax.

### 2. Sudden Cutoff
- **Genre:** runner
- **Pitch:** A short sprint of five checkpoints, about 42 m and 18 seconds if clean, with a 30 second limit. One or two mistakes may be survivable, but a messy run times out.
- **Core loop:** Launch, commit to a line at once, absorb or avoid each knockback, beat the cutoff to the portal, retry.
- **Why it fits:** Settles 'brutally hard' as a run you can fail outright. It differs from The Perfect Line in route length and in having a cutoff, and its quick rounds suit three heats of players on 12 machines.

### 3. The Needle
- **Genre:** runner
- **Pitch:** A compact maze of eight checkpoints, about 36 m, packed with hazards and with no time limit. The target is a run with zero hazard hits, and speed matters much less.
- **Core loop:** Study the gap, inch through it, protect your clean run, finish, compare scores.
- **Why it fits:** Tests the assumption that 'fast' is the heart of the contest, reading 'clean' as precision first. It differs in goal and in using no cutoff on a short, dense route. It is here for comparison, since your players want a speedrun.

Ruled out: battle (You said keyboard only, and battle needs the mouse to aim and swing.); tactics (You said keyboard only, and tactics is played by clicking squares with the mouse. It is also not the fast checkpoint route you described.)

## Pick

**The Perfect Line.** It gives the most room for route knowledge to separate strong players, and every loss of time comes from a line you chose or a steering mistake. A 40 second course is also long enough to follow on stream and short enough for many retries.

Said to the creator: 1. The leaderboard result is a score, not a pure clean time: 100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the finish. A hit does not disqualify a run, and I cannot promise times to the hundredth, so for an official fastest clean time, have marshals check recordings of the top runs. 2. Walking speed is fixed at 2.4 m/s with no sprint or jump, and the route cannot branch. Shortcuts will be tight gaps between hazards that beat the safer, wider path.

## Prototype decisions

# The Perfect Line: prototype decisions

**Plan:** 10 checkpoints, 26 hazards (about 0.8 m radius), route about 90 m, no time limit, no turn limit, 1 player per PC, race mode.

## 1. Look
- Near-black stone floor, hot red hazard circles, one cool bright colour for checkpoints and the portal. The line must read at a glance on a lab monitor and on a stream.
- Scenery stays low and off the route, so no hazard is hidden.
- Hazard names by section: "cinders", "cracks", "the teeth".

## 2. Story beats (checkpoint labels)
1. First mark. Find your line.
2. The cinders begin.
3. Wide is safe. Safe is slow.
4. Tight gaps from here.
5. The long weave is behind you.
6. Halfway was the easy half.
7. The teeth.
8. No spare room.
9. Hold your nerve.
10. One cluster left.

## 3. Course and flow
Leg lengths from start to portal, in metres: 7, 7, 8, 8, 9, 8, 9, 8, 9, 9, 8 (total 90).
Hazards per leg: 0, 1, 2, 2, 3, 2, 3, 3, 3, 4, 3 (total 26).

Times are estimates for a clean run at 2.4 m/s, before the extra distance of steering round circles.

| About | Section | What it asks |
|---|---|---|
| 0 s | Start to checkpoint 2 | Read the floor, meet the first circle |
| 6 s | To checkpoint 4 | Pairs: choose the tight gap or the wide arc |
| 12 s | To checkpoint 5 | The one slalom: three alternating circles on a 9 m leg |
| 16 s | To checkpoint 7 | The exit angle from one cluster sets up the next |
| 23 s | To checkpoint 9 | Offset triples where the nearest gap is not the fastest line |
| 30 s | To checkpoint 10 | Four circles, the hardest leg |
| 34 to about 39 s | To the portal | A final three-circle gate, not a slalom |

Every cluster sits mid-leg, is visible from the previous checkpoint, and has both a tight line and a wider way round. Gap widths are tuned in playtest so the tight line is always passable with the keys.

## 4. Rules the player reads
- Move with WASD. There is one speed: no sprint and no jump.
- Reach the 10 checkpoints in order, then enter the portal.
- Touch a red circle and you are sent back. It also costs 25 points.
- There is no time limit.
- Your line is your speed.

## 5. Scoring
- 100 per checkpoint, minus 25 per hazard step, plus 300 and a time bonus at the portal.
- Society tournament rule (run by the organisers, not by the game): a clean run has no hazard hits, and the fastest clean run wins.

## 6. End of a run and of the tournament
- A run ends at the portal, with the score and the leaderboard.
- With 12 PCs and about 30 players, run heats of 12, 12 and 6.
- Suggested: give each heat the same fixed window for repeat attempts, called by a marshal, then stream a final between the top runners.
- Suggested: record the screens of contending runs, so clean runs and close times can be checked.

## 7. Playtest questions
1. Does the board show a run time, to what precision, and does it rank by time or score?
2. Do the time bonus and score separate two clean runs that are very close?
3. Where exactly does a hit send you, and does that feel fair?
4. Can you tell from the screen whether you clipped a circle or just missed it?
5. Is each tight line really faster than the wide arc with keyboard steering?
6. Does a strong player's clean run land near 40 s, and how many attempts does the first one take?
7. Do two experienced players find different lines?
8. Can the crowd and stream viewers see the next cluster and understand the risk?

Said to the creator: The Perfect Line is a 90 m course with 10 checkpoints and 26 hazards, with a clean run of about 40 seconds and no time limit. Everyone moves at the same speed with no sprint or jump, so the shortcuts are tighter lines through the hazards.

1. **Winner and timing:** the game scores points (100 per checkpoint, minus 25 per hit, plus 300 and a time bonus at the portal). I can't confirm that its leaderboard ranks by clean time or shows hundredths. Check this on a lab PC before the tournament. If it doesn't, judge clean runs from screen recordings, which are only as precise as their frame rate.
2. **Lab setup:** 30 players on 12 machines means heats, so I suggest 12, 12 and 6, then a streamed final.

## Build plan

# Build plan: The Perfect Line

1. **Setup:** genre runner, PC, WASD, race mode, 1 player per PC. 10 checkpoints, 26 hazards of 0.8 m radius, time limit null, turn limit null. Route 90 m, about 37.5 s in a straight line at 2.4 m/s, a little more with steering.

2. **Look:** near-black stone floor, hot red hazard circles, one cool bright colour for checkpoints and portal. Keep scenery low, off the route and clear of the wide ways round. Name hazards "cinders" (legs 2 to 5), "cracks" (legs 6 to 8) and "the teeth" (legs 9 to 11).

3. **Route shape:** leg lengths in order: 7, 7, 8, 8, 9, 8, 9, 8, 9, 9, 8 m. Headings from the start's forward direction, in degrees: 0, 25, -20, 20, 0, -30, 15, -25, 20, 0, -15. Legs 1 to 10 end at checkpoints 1 to 10, and leg 11 ends at the portal.

4. **Hazard notation:** (s, d) is the circle centre, with s metres along the leg and d metres sideways from the straight line (minus is left, plus is right). Gap means the clear width between circle edges.

5. **Hazard layout (26 total):**

| Leg | Count | Centres (s, d) | What it asks |
|---|---|---|---|
| 1 | 0 | none | Read the floor |
| 2 | 1 | (3.5, 0.3) | Shave it on the left or swing right |
| 3 | 2 | (4, -0.9), (4, 1.7) | 1.0 m gap, slightly right |
| 4 | 2 | (4, -1.45), (4, 0.95) | 0.8 m gap, slightly left |
| 5 | 3 | (2.5, -0.5), (4.5, 0.5), (6.5, -0.5) | The only slalom |
| 6 | 2 | (3, 0.4), (5.2, -0.7) | The first pass sets the angle for the second |
| 7 | 3 | (3.5, -0.6), (3.5, 1.6), (5.8, 0.5) | 0.6 m gap, then cut back left |
| 8 | 3 | (3, -1.6), (3, 0.6), (5.2, -0.2) | 0.6 m gap, then pick a side at once |
| 9 | 3 | (3.2, -1.15), (3.2, 1.05), (5.8, 0) | 0.6 m gap straight into a blocker |
| 10 | 4 | (3, -0.55), (3, 1.55), (6, -1.55), (6, 0.55) | Two 0.5 m gaps joined by a diagonal |
| 11 | 3 | (3.5, -1.15), (3.5, 1.15), (5.8, 0) | Final gate: 0.7 m gap, then one last dodge |

6. **Fairness checks:**
   - Every cluster can be passed round its outer edge as the wider way.
   - Each cluster is visible from the previous checkpoint on a lab monitor.
   - No circle covers a checkpoint, the start, the portal or the place a hit sends the player.
   - No wide way round runs into a circle from another leg.
   - All 12 PCs use the identical course.

7. **Checkpoint labels:**
   1. First mark. Find your line.
   2. The cinders begin.
   3. Wide is safe. Safe is slow.
   4. Tight gaps from here.
   5. The long weave is behind you.
   6. Halfway was the easy half.
   7. The teeth are close.
   8. No spare room.
   9. Hold your nerve.
   10. One cluster left.

8. **Rules shown to the player:**
   - Move with WASD. Reach the 10 marks in order, then the portal.
   - Red cinders, cracks and teeth send you back and cost 25 points.
   - Each mark is worth 100 points.
   - The portal gives 300 points plus a time bonus. There is no time limit.

9. **End of a run:** the portal ends it and shows the engine's score and leaderboard. The score is 100 per checkpoint, minus 25 per hazard step, plus 300 and the time bonus.

10. **Tournament (run by organisers):** heats of 12, 12 and 6, each with the same marshal-called window for repeat attempts, then a streamed final. The fastest run with no hazard hits wins. Record contending screens and compare times from the recordings.

11. **Playtest before the event:**
    - Confirm the 0.5 m and 0.6 m gaps are passable with keys, including the diagonal on leg 10. If the player's body counts in a hit, widen every gap to match.
    - Time the tight line against the wide way on each cluster. Move circles where the tight line is not faster.
    - Check where a hit sends the player and that near misses read clearly.
    - Check what time and precision the screen shows, and whether the time bonus separates close clean runs.

Said to the creator: - The game's leaderboard goes by score (checkpoints, hit penalties and a time bonus), and I can't promise it shows times or hundredths of a second. For "fastest clean time", have marshals check for zero hits and compare screen recordings. Recordings are only as precise as their frame rate, so test this before the tournament and agree how to settle ties.
- The gap widths (down to 0.5 m) are starting values. Playtest them with the keyboard before the event, so the course is brutal but every tight line can really be made.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":10,"hazards":26,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** All three options are runners; battle and tactics ruled out because they need a mouse: rv-options-list-more-than-you-keep; Options differ in route shape and in stopwatch, cutoff or precision goal: rv-options-list-more-than-you-keep; WASD controls, quick restarts and dense hazards on PC: sp-pc-controls; Route lengths, checkpoint counts and clean run times: runner on PC limit; Shortcuts are tight gaps rather than branches: runner limit: no branching; Everyone races their own copy of the same course with a shared leaderboard: th-keep-versus-rounds-short-symmetric-and; Told the creator how the score differs from fastest clean time: runner on PC limit

**Prototype:** Look: high-contrast floor, named hazards, scenery kept clear of the route: [gn-runner-hazard-placement]; Checkpoint labels are story lines with no impossible actions: [st-label-safe-verbs]; 10 checkpoints, 90 m, legs of 7 to 9 m: limit; Clusters sit mid-leg and are visible from the previous stop: [gn-runner-hazard-placement]; One slalom on a 9 m leg, none right before the portal: [gn-runner-hazard-slalom]; Readable start that ramps to a hardest leg near the end, with no rest stretch: [un-default-difficulty]; No time limit, so every player can finish: none; Rules state one speed, ordered checkpoints and send-back on hits: limit; Scoring as the engine computes it: limit; Clean-run winner rule, heats and screen recordings handled by organisers: none; Playtest questions on timing, fairness, lines and spectators: none

**Build:** 10 checkpoints on a 90 m PC route with legs of 7 to 9 m: gn-runner-pc; Leg lengths, hazard radius and clean-run estimate kept inside engine limits: none; One slalom only, on a 9 m leg, away from the portal: gn-runner-hazard-slalom; Checkpoint labels are story lines or arrival cues, with no impossible actions: st-label-safe-verbs; Short player rules that match the real score and name the hazards: gn-runner-scoring; Loop is spot the checkpoint, choose a line, avoid hazards, touch it: th-core-loop-per-genre; Gap widths tighten from 1.0 m to 0.5 m so each stage asks more: none; Organisers decide the clean-time winner from screen recordings: none
