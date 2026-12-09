## Options

### 1. Shift Sprint: Solo Timed Runs
- **Genre:** runner
- **Pitch:** Staff walk one at a time through 5 checkpoints on a 15 x 10 m floor, dodging forklift-style hazard circles, in a timed run capped at 180 s. Each finish posts a time to a live shift leaderboard.
- **Core loop:** Read the route, walk to the next checkpoint, step around a hazard circle, and get sent back if you clip one. Finish at the portal or run out of time. Each run is one attempt on the board.
- **Why it fits:** Turn-based timed runs with a leaderboard suit the 'fastest time overall' rule and avoid unsafe simultaneous walking. The 180 s cap gives the requested time limit.

### 2. Shift Showdown: Chapter Battle
- **Genre:** battle
- **Pitch:** Players fight through 3 chapters of grunts and shields with a crowned boss at the end, racing the clock to clear the boss first. The fastest clear posts the top score.
- **Core loop:** Move, aim and swing the sword at enemies, clear each chapter, then take on the boss. Score comes from kills and chapter clears, with a speed bonus on a win.
- **Why it fits:** A single player at the controls keeps the floor safe, and the big open floor fits the battle space. It tests a different kind of skill from a walking race, which breaks the obvious assumption that the event must be a race at all.

### 3. Shift Puzzle: Board Relay
- **Genre:** tactics
- **Pitch:** Staff solve chess-piece boards in order, capturing targets while guards move on a beat. The total clock counts every board, and the most boards cleared ranks the leaderboard.
- **Core loop:** Pick the piece's route to capture each target in order, avoiding guards and blocked lines. Each hit adds 5 s to the clock.
- **Why it fits:** Turns over boards suit one player at a time and give a clear ranking. It needs at least 3 x 3 m of floor, which this space provides.

Ruled out: none (No genre is ruled out by the brief.)

## Pick

**Shift Sprint: Solo Timed Runs.** The creator's main wish is a headset race with checkpoints, hazards and a big leaderboard, and only the runner genre provides a walking course with a timed finish. Solo timed runs with a shared leaderboard keep the race feel and the bragging rights between shifts while keeping one person on the floor at a time.

Said to the creator: Only one person can walk the course at a time on this kind of floor, so the race becomes turn-based: each person walks their own timed run and the leaderboard compares times. Others can cheer from outside. The winner is the fastest single time, and the game does not total the best 10 times per shift; that total would need to be worked out from the posted results. Friends in different places cannot race in the same game; there is no voice chat or shared floor in this build.

## Prototype decisions

## Prototype: Shift Sprint (runner, race, 2 players side by side)

This is a solo timed walk for one staff member at a time, the day and night shifts compete on a shared leaderboard. The design below stays inside the engine's runner rules and the 15 x 10 m floor.

### 1. Look
- Empty concrete warehouse floor, painted lane markings in safety yellow for the walking route, and grey-blue hazard circles marked as forklift zones.
- Checkpoints are flat yellow discs on the floor, with a small beacon pillar. The portal is a green-lit bay door at the far end.
- Mood: busy, bright, peak-season rush. Lighting is cool white with amber warning tints.
- Key art prompt (for the picture maker, no text): one staff member seen through a headset with the real warehouse visible and only the floor changed, walking a yellow lane past a grey-blue hazard circle toward a green portal, a second blue-coloured avatar a step behind, bright studio light, no text, logos or interface.

### 2. Story beats
- Card 0 (story card, before start): "The dock is busy. Forklifts run the night shift's lane. Find the five marks and reach the bay."
- Checkpoints 1 to 5 each show a short arrival label (about 2 s) using arrival verbs only:
  - CP1: "Reach the first mark."
  - CP2: "Cross the loading lane."
  - CP3: "Find the bay ramp."
  - CP4: "Pass the pallet stack."
  - CP5: "Enter the portal bay."
- Portal: "Bay clear. Time logged."

### 3. Flow with times (180 s cap)
The route is a straight line of 5 stops on the floor, spaced so that the full route is well under the cap.

- Stop coordinates (metres from centre, x across, z along): start at (-6.0, -3.5); CP1 (-4.0, -3.0); CP2 (-2.0, -1.5); CP3 (0.0, 0.0); CP4 (2.0, 1.5); CP5 (4.0, 3.0); portal (6.0, 3.5).
- Spacing: each leg is about 2.5 m, the route length is about 15 m. A clean run at 0.5 to 1 m/s takes roughly 20 to 35 s, so the cutoff at 180 s is well beyond a clean run.
- Hazard circles (about 0.6 m radius, at least 0.7 m clear of any stop), 3 in total, placed beside the lane.

Timeline for a typical run:
- 0:00 story card and first view.
- 0:05 walk begins from start.
- about 0:10 CP1 reached, tone, label shown.
- about 0:20 hazard A on the lane between CP1 and CP2: a hit sends the player back to CP1.
- about 0:35 CP2 reached.
- about 0:50 CP3 reached (the best view point, the ramp).
- about 1:05 hazard B between CP3 and CP4.
- about 1:20 CP4 reached.
- about 1:35 CP5 reached.
- about 1:50 portal and score.
- 3:00 time limit: the run is cut off, the score so far is shown.

### 4. Rules the player reads
- Walk to each checkpoint in order. No jumping, climbing, running or carrying.
- Hitting a hazard circle sends you back to the last checkpoint you reached.
- A run ends at the portal, or at 180 s.
- Your score is the run's result. It is one attempt on the board.

### 5. Scoring (engine rule)
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- plus a bonus at the portal.
- Winner for the voucher: fastest finish time overall (creator's rule). For a run cut off at 180 s, the score shown is the points reached so far, and it counts on the board.
- Tie-break: when two scores match, the lower finish time (or, for cut-off runs, the time at the last checkpoint reached) wins the place.
- The creator's rule (fastest time) and the engine's score can disagree, see the note to the creator below.

### 6. What happens at the end
- Finish: the portal shows the time and score, then the run posts to the shift leaderboard.
- Time-out at 180 s: the last screen reads "Time's up. You reached checkpoint N. Every step counts, go again." The score at time-out counts on the board.
- The helper walks any cut-off player out of the floor.
- The leaderboard locks at 11pm for prize-giving. Each shift's best 10 times are totalled.

### 7. Playtest questions
- Does a clean run take under a minute at walking pace, and does a cut-off run still meet hazard B before the end?
- Is the lane width (1.2 m) enough for two staff walking near each other without collisions?
- Do the arrival labels fit the two-second window?
- Does a first-timer reach CP3 before the cutoff?
- Does the cut-off score sit fairly beside finished times?
- Is the day shift versus night shift totals clear on the board?

Said to the creator: The brief asks for a race, but on this engine two staff walk on their own copies, so this plan runs one player at a time with a shared leaderboard instead of side-by-side racing. Your rule 'fastest time overall' and the engine's score (100 per checkpoint, minus 25 per hazard hit, plus portal bonus) can rank players differently, so the shown leaderboard will use the score and the time as a tie-break; please confirm which one decides the voucher. The course is 5 checkpoints in a straight line within the 15 x 10 m floor, and a run is cut off at 180 s with its score still counted.

## Build plan

1. Genre and mode: runner, play mode race. Each headset runs one player on its own copy, on a separate taped area. Two copies run side by side; the leaderboard is shared by shift.
2. Floor: 15 x 10 m, usable x -6.9 to 6.9 m and z -4.4 to 4.4 m (0.6 m kept clear at every edge). Clear the spawn to 1.2 m (hall rule).
3. Time limit: game.timeLimit = 180 s (one run, walking course, matches the 3 min session). Null is not used.
4. Stops (x, z in metres from centre, in walk order):
   - Start (spawn): (-6.0, -3.5)
   - CP1 (-4.0, -3.0)
   - CP2 (-2.0, -1.5)
   - CP3 (0.0, 0.0), the bay ramp view point
   - CP4 (2.0, -1.0)
   - CP5 (4.0, 1.0)
   - Portal (6.0, 3.5)
5. Checkpoint count: 5 (within the 4 to 8 range for a 15 x 10 m floor). The route is not one straight line: CP1 to CP3 is straight, then the route bends at CP3 and again at CP4 and at the portal leg. Leg lengths: start to CP1 2.1 m, CP1 to CP2 2.5 m, CP2 to CP3 2.5 m, CP3 to CP4 2.2 m, CP4 to CP5 2.8 m, CP5 to portal 3.2 m. Each is within 1.8 to 6 m. Total route about 15.3 m.
6. Walking lane: 1.2 m wide, centred on the route legs. No stop sits in a corner. Two staff walking side by side need about 1.2 m each, so keep the lane separate from the other copy's lane.
7. Hazards (3 forklift-zone circles, radius 0.6 m, offset 1.0 m from the lane centre so the lane edge clips them):
   - Hazard A at (-3.6, -1.45), between CP1 and CP2, on the lane's left side. It is the first hazard, after CP1.
   - Hazard B at (1.45, 0.39), between CP3 and CP4, on the lane's left side.
   - Hazard C at (3.71, -0.71), between CP4 and CP5, on the lane's right side, so B and C do not overlap.
   - Every hazard edge keeps at least 0.7 m from every stop edge (centre distance at least 1.3 m from each stop).
8. Hazard effect: a hit sends the player back to the last checkpoint reached (or to the start before CP1).
9. Route timing: clean run about 15 to 31 s at 0.5 to 1 m/s. The cut-off at 180 s is well beyond a clean run. Key moment CP3 sits at about 7.1 m of 15.3 m (46 percent), before the last third.
10. Arrival labels (about 2 s each, arrival verbs only): CP1 "Reach the first mark." CP2 "Cross the loading lane." CP3 "Find the bay ramp." CP4 "Pass the pallet stack." CP5 "Enter the portal bay." Portal: "Bay clear. Time logged."
11. Story card before start: "The dock is busy. Forklifts run the night shift's lane. Find the five marks and reach the bay."
12. Scoring (engine): 100 per checkpoint reached (5 checkpoints = 500), minus 25 per hazard hit, plus a portal bonus of 100 on finish. Maximum score 600.
13. Tie-break: lower finish time wins. For runs cut off at 180 s, the time at the last checkpoint reached decides.
14. End states:
   - Finish: the portal shows time and score, then the run posts to the shift leaderboard.
   - Time-out at 180 s: the last card reads "Time's up. You reached checkpoint N. Every step counts, go again." The score at time-out is posted. A helper walks the player off the floor.
15. Leaderboard: each run posts one attempt. Day and night shift best 10 times are totalled and shown. The board locks at 11pm.
16. Art: flat yellow checkpoint discs with beacon pillars, safety-yellow lane markings, grey-blue hazard circles, green-lit bay door portal. Cool white light with amber warning tints. No text in key art.
17. Sound: built-in short tones only, one tone on each checkpoint arrival. Do not design around music or voice.
18. Playtest checks: clean run under one minute, cut-off runs still reach CP3 or beyond, first-timers reach CP3 before the cut-off, lane clear for two side-by-side players, labels fit the 2 s window, board shows day and night totals clearly.

Said to the creator: The approved five-stop straight line breaks the engine's straight-line limit at this length, so the route bends after CP2; the walk is still five checkpoints with hazards between stops, and each run still stops at 180 s. The fastest finish time wins the voucher as you asked, but the engine ranks the board by score (checkpoints minus hazard hits plus portal bonus), so a faster run with hazard hits can sit below a slower clean one. Tell me if the board should rank finished runs by time instead.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":3,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}

**Options:** Turn-based timed runs with a leaderboard instead of simultaneous walking: cs-race-small-room; Each player walks alone while others cheer from outside: un-conflict-race-in-small-room; Offer several genre shapes and keep three that differ: rv-options-list-more-than-you-keep; Battle option uses a single player at the controls: th-single-headset-short-race; Runner course of 5 checkpoints within the 15 x 10 m floor limits and 180 s cap: none; Indoor warehouse with steady light, no theme conflict: un-default-lighting; Race on a large floor as turns rather than simultaneous: sp-group-race-vs-shared

**Prototype:** Solo sequential runs with a shared leaderboard, one player at a time: th-single-headset-short-race; Time-out ending: the score reached counts, a kind last line, helper walks player out: rv-race-not-finished; Key moment (CP3 ramp view) placed before two-thirds of the route: rv-race-not-finished; Cut-off clean-run time longer than one turn; tie-break by time at last checkpoint or lower time: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs only (reach, cross, find, pass, enter): st-label-safe-verbs; Key art prompt: one frame, two players with a visible leader, no text or UI: cs-key-art-ui-text; Two avatars, one a step ahead, distinct colours in key art: pt-ka-two-player-race; Route fits 15 x 10 m floor, stops within engine spacing and edge margins: none; Scoring uses engine rule of 100 per checkpoint, minus 25 per hazard, plus portal bonus: none

**Build:** Time limit set to 180 s, a single walking run: cs-time-limit-range; 5 checkpoints for a 15 x 10 m floor, legs 1.8 to 6 m: gn-runner-checkpoints-by-size; First hazard after CP1, hazards placed between stops beside the lane, gaps kept from stops: cs-hazard-on-spawn; Hazard hit sends the player back to the last checkpoint; time-out screen and helper walk-out: rv-race-not-finished; Key moment CP3 placed before the last third of the route: rv-race-not-finished; Score at time-out counts on the board; tie-break by time at last checkpoint: rv-furthest-at-cutoff; Each headset runs one player, two copies race side by side, shared shift board: th-single-headset-short-race; Route bends after CP2 to avoid straight-line stop limits; coordinates kept inside the floor range: none; Portal bonus set to 100 points (creator gave no number): none; Hazard offset 1.0 m from lane centre so the 1.2 m lane edge clips it: none
