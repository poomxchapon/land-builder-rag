## Options

### 1. Sports Hall Checkpoint Sprint
- **Genre:** runner
- **Pitch:** Walk a 5-6 checkpoint route marked on the sprung floor, weaving past hazard circles that send you back to the last checkpoint. Reach the portal before the 120 s clock runs out.
- **Core loop:** Read the route, walk to each checkpoint in order, time each leg against the clock and steer around hazards to keep pace.
- **Why it fits:** Matches the pitch directly: real-floor walking, ordered markers, zones that send players back, and a fastest-finish leaderboard with a 120 s cutoff.

### 2. Chapter Duel Warm-Up
- **Genre:** battle
- **Pitch:** A sword battle in 3 chapters of grunts against one crowned boss, played with the sword on the sports hall floor.
- **Core loop:** Clear grunts with sword hits, survive and reach the boss, then land clean combos on it.
- **Why it fits:** Offers a sporty, urgent feel but drops the walking-through-markers idea and the fixed 120 s rotation fit, since battle has no time limit and a boss fight may outlast a turn.

### 3. Floor Tactics Board
- **Genre:** tactics
- **Pitch:** Walk a chess-piece puzzle on a floor-sized 6 x 8 board, capturing targets in order while guards move on a beat.
- **Core loop:** Plan a route for your piece, step onto squares, and avoid guard lines before the beat moves them.
- **Why it fits:** Gives a shared, comparable board for all students, but needs thinking time rather than purposeful movement, so it fits the sporty urgency less well.

Ruled out: battle (The creator wants walking only with no running, and battle is melee combat with no time limit, so it does not fit the 2-minute rotation or the walk-based feeling.)

## Pick

**Sports Hall Checkpoint Sprint.** Runner is the only shape that gives sporty purposeful walking, a 120 s cutoff that matches the turn length, and a checkpoint-count fallback for players who do not finish.

Said to the creator: The game will be a walking course on the sports hall floor, with checkpoints and hazard circles. The leaderboard will rank by fastest finish, then by checkpoints reached, and a player who has not finished when the 120 s clock stops will be ranked by checkpoints reached. Run in solo mode, one student at a time.

## Prototype decisions

## 1. Look
- Setting: the sports hall, half-marked 12 x 10 m floor in mixed reality, real room visible, only the floor changes.
- Palette: bright, readable colours on the sprung wood (white route markers, amber checkpoints, red hazard circles, a green portal). Neutral gym lighting, no neon or horror tones.
- Hazards are flat red circles on the floor, no jump-scare props, nothing placed near the walls.

## 2. Story beats
- Card 0 (story, on start): "The sprint circuit is open. Reach the gate before the clock stops you."
- Checkpoint labels use arrival verbs only: C1 "Reach the first marker.", C2 "Pass the blue beacon.", C3 "Enter the mid-court gate.", C4 "Visit the far corner.", C5 "Find the last cone."
- Portal label: "Cross the finish line."
- Story is light; the drive is pace and timing.

## 3. The flow (120 s, 5 checkpoints, walking only)
- 0:00 start card and first view.
- 0:10 checkpoint 1, a straight walk.
- 0:30 first hazard pair beside the lane.
- 0:50 checkpoint 3, the middle of the floor, the best view of the hall.
- 1:10 tight hazard step before checkpoint 4.
- 1:30 checkpoint 5 (the last stop).
- 1:40 leg to the portal, a single turn.
- 1:50 portal and score. At 2:00 the turn ends in any case.
- Key moment: checkpoint 3 at the centre, placed by about the middle of the route, so slow players still reach it.
- Each checkpoint is 3 to 5 m from the next, all inside the 12 x 10 m area and kept 0.6 m from every edge.

## 4. Rules the player reads
- Walk to each marker in order. Stay out of the red circles.
- A hazard sends you back to the last checkpoint you reached.
- You have 120 seconds. Walking only: no running, jumping or climbing.
- When time runs out, your run stops and your score counts.

## 5. Scoring
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- Bonus at the portal for finishing.
- Leaderboard: fastest finish first; a run cut off is ranked by checkpoints reached.
- Tie-break: the time at which the last checkpoint was reached (earlier wins).
- The engine score takes 25 points off per hazard step, so a run that got further can score lower. The leaderboard ranks by checkpoints first, then the tie-break, so the rule is kept as the creator asked.

## 6. End of the run
- Finish: "You reached the gate." with time and score.
- Time-out: "Good effort. You reached checkpoint N." with score; the helper walks the player out.
- A clean run takes about 40 to 60 s at 0.5 to 1 m/s over roughly 30 m, so it is shorter than one turn. Cut-off runs are possible for slow players; ranking covers this case.

## 7. Playtest questions
- Can a first-timer read the route at a glance from the start card?
- Does the hazard circle read clearly on the sprung floor?
- Does a slow walker still reach checkpoint 3 before the cutoff?
- Are the label verbs understood without explanation?
- Is 120 s enough for the class to rotate in the planned time?

Said to the creator: This is a walking course with no jumping or fighting, as you asked; the player walks the marked route and avoids the red hazard circles. The run is cut off at 120 s and the score at that moment still counts. The leaderboard ranks by fastest finish first, then by checkpoints reached, with the time of the last checkpoint as the tie-break. The engine score takes 25 points off each hazard hit, so a run that got further can show a lower score; the leaderboard uses checkpoints reached first, so that is what decides the ranking. The 120 s turn is the longest part of the flow; a clean run finishes well inside it.

## Build plan

1. Genre: runner, solo play. One student at the controls, the rest of the class taking turns. Quest mixed reality on the sports hall floor, walking only (no jump, climb or sprint).
2. Floor usable area: x from -5.4 to 5.4 m, z from -4.4 to 4.4 m (0.6 m kept clear at every edge).
3. Time: game.timeLimit = 120 s and turn limit = 120 s. The run stops at 120 s in any case.
4. Start: first view at (0.0, -4.0), facing +z. Story card on start: 'The sprint circuit is open. Reach the gate before the clock stops you.'
5. Checkpoint C1 at (0.0, -2.0), label 'Reach the first marker.'
6. Checkpoint C2 at (2.6, 0.6), label 'Pass the blue beacon.'
7. Checkpoint C3 at (-2.2, 0.0), label 'Enter the mid-court gate.' This is the key moment, placed about 13 m along the 24 m route, before the last third.
8. Checkpoint C4 at (-3.6, 3.4), label 'Visit the far corner.' Kept 1.0 m from the z edge and 2.4 m from the x edge so the helper has room beside it.
9. Checkpoint C5 at (1.2, 3.2), label 'Find the last cone.'
10. Portal at (3.6, -1.6), label 'Cross the finish line.' The leg C5 to portal is one turn.
11. Leg lengths: start to C1 2.0 m; C1 to C2 3.7 m; C2 to C3 4.8 m; C3 to C4 3.7 m; C4 to C5 4.8 m; C5 to portal 5.4 m. Total about 24.4 m. Every spacing is inside 1.8 to 6 m. Walking lane 1.2 m wide along each leg.
12. Hazards: flat red circles, radius 0.6 m, no props, none near walls. Hazard A (1.0, -0.8), hazard B (-0.2, -0.6), hazard C (-2.9, 1.9), hazard D (-1.2, 3.7). Each hazard centre is at least 1.4 m from every stop centre, so the edge gap is at least 0.7 m.
13. Hazard hit: the player returns to the last checkpoint reached (the start point before C1). Each hit costs 25 points.
14. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, plus a 100-point bonus at the portal for finishing.
15. Ranking: finished runs first, by lowest time. Cut-off runs next, by most checkpoints reached. Tie-break at equal checkpoints: earlier time at which the last checkpoint was reached wins. The leaderboard uses this ranking, not the on-screen score.
16. Finish screen: 'You reached the gate.' with time and score.
17. Time-out screen: 'Good effort. You reached checkpoint N.' with score. The helper walks the player out.
18. Helper stands clear of all stops and hazards, never inside a 0.6 m edge margin. Spectators stay along the long wall outside the floor area.
19. Audio: short built-in tones only. Do not rely on sound or voice for any cue; the labels and the view carry the route.
20. Playtest checks: start card readable at a glance; red circles read on sprung wood; slow walker reaches C3 before 120 s; label verbs understood without explanation; 120 s turn fits the class rotation.

Said to the creator: Built as the walk-only course you asked for: students walk the sports hall floor through five ordered markers and keep out of red hazard circles, with no jumping, climbing or fighting. On screen, each run's score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, so a run that got further can show a lower score. The leaderboard does not use that score: it ranks by fastest finish first, then by checkpoints reached for cut-off runs, as you asked. Two cut-off runs with the same checkpoint count are split by the earlier time at which they reached that checkpoint.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Chose runner genre for real-floor walking with ordered checkpoints and a 120 s cutoff: th-single-headset-short-race; Kept turns short and used a cutoff with checkpoint count as the fallback ranking: pu-edu-class-rotation; Route kept within the 12 x 10 m floor with 0.6 m edge margin and 4-8 checkpoints: none; Battle ruled out because walking only and no time limit conflict with the brief: none

**Prototype:** Walking-only flow on a 120 s clock, five checkpoints, portal at the end: pt-flow-runner-2min; Key moment at checkpoint 3, placed by the middle of the route: rv-race-not-finished; Time-out ending with kind line and score counted on the leaderboard: rv-race-not-finished; Clean-run time kept shorter than one turn; tie-break by time of last checkpoint and score rule stated: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs only (reach, pass, enter, visit, find, cross): st-label-safe-verbs; Bright gym lighting, no horror or sudden scares, hazards as flat circles: sp-create-mr-scares-without-provoking-a; Session length and single player at the controls for class rotation: pu-edu-class-rotation; Route kept inside the floor limits with 0.6 m edge margin and 0.7 m hazard clearance: none

**Build:** Time limit set to 120 s, equal to one turn, with a cut-off at 120 s for every run: cs-time-limit-range; Five checkpoints plus portal on a 12 x 10 m floor (usable side 8.8 m), spaced 3.7 to 5.4 m: gn-runner-checkpoints-by-size; Time-out screen with kind line and checkpoint count; helper walks player out; key moment before last third: rv-race-not-finished; Clean run about 24 m, shorter than one turn, so ranking by checkpoints covers cut-off runs; tie-break by earlier time at last checkpoint reached: rv-furthest-at-cutoff; Stop coordinates, hazard positions and 0.7 m clearance checked against engine floor limits and hazard edge rule: none; Portal bonus of 100 points, since the creator did not give one: none; Leaderboard follows creator rule of fastest finish first, with on-screen score kept separate: none
