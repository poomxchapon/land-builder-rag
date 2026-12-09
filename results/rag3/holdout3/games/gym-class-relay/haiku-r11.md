## Options

### 1. Corridor Sprint Relay
- **Genre:** runner
- **Pitch:** A walking course of 6 checkpoints laid out in a gentle zigzag across the 12 x 10 m floor, with 5 hazard circles that send the player back to the last stop. The portal sits on the far side. Each student tries once per turn, and the best time goes to the term leaderboard.
- **Core loop:** Read the next checkpoint label, walk to it without touching a hazard, and keep a steady pace until the portal. Each hazard costs a walk back, so the route rewards looking ahead.
- **Why it fits:** Walking-only runner matches the insurance limit and the sporty, purposeful feel. A 120 s clock with a finish time fits the fastest-finish leaderboard, and checkpoint count covers students who do not finish.

### 2. Beacon Hunt Score Run
- **Genre:** runner
- **Pitch:** A runner with 8 checkpoints spread in a loose ring, where the player chooses nothing but the order is fixed. Hazards are placed so that the fastest finish requires a tight line. Scoring is by checkpoints reached within the 120 s cutoff.
- **Core loop:** Walk the ring steadily, reach each checkpoint in order, and avoid hazard circles that force a walk back. Pace matters because the clock stops play at 120 s.
- **Why it fits:** Settles the phrase 'reach the end' by making the cutoff the main test, so students who do not finish still score on checkpoints. Same walking-only runner rules apply.

### 3. Tactics Board Walk
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 board laid out on the floor, with the player moving a knight through targets while guards step on a beat. Each student plays the same board, so times are comparable across the class.
- **Core loop:** Plan the next capture while the guards move every 3.5 s, reach each target in order, and keep hearts. Time is added per board hit.
- **Why it fits:** Tests the assumption that the course must be a walk. It differs from the runner on genre, goal and time (no cutoff), but needs a clear 3 x 3 m space and asks students to stand still to think, which conflicts with the urgent feel the creator asked for.

Ruled out: battle (The creator asked for walking only, with no running, and the battle genre is a sword fight with a fixed boss, which does not match the walk-through-markers brief.)

## Pick

**Corridor Sprint Relay.** Corridor Sprint Relay keeps the creator's main wish: walking the real floor through ordered markers and avoiding zones that send players back. It fits the 2-minute turn, the fastest-finish leaderboard with checkpoint count as tiebreak, and the sporty urgent mood. The 6 checkpoints and 5 hazards stay inside the engine limits on this floor.

Said to the creator: Walking-only is set in the engine's runner, so students will walk and cannot jump, climb or sprint. The leaderboard ranks by fastest finish, then checkpoints reached; students who do not finish within 120 s still have their checkpoint count recorded, as you asked. Check the sports hall floor is marked to 12 x 10 m with clear edges before the session.

## Prototype decisions

## Corridor Sprint Relay: prototype

### Look
- Mixed reality on the 12 x 10 m sports hall floor. Only the floor changes: the real wooden gym lines, walls and lights stay visible.
- Checkpoints are glowing white floor rings with a short vertical marker. Hazards are red-orange floor circles about 0.6 m in radius.
- Indoor lighting only, so the hazard colour stays readable. No dark or spooky preset.
- Walking pace and a clear lane 1.2 m wide, drawn as a faint floor strip between stops.

### Story beats
This is a timed relay through the hall. Each stop is a leg of the run and its label is one short line of feeling, not an order.

### Stops and hazards (x, z in metres from the centre)
- Start and checkpoint 1: (-4.2, -3.0), label "Enter the old hall, the clock starts."
- Checkpoint 2: (-1.8, -3.0), label "Cross the first gap."
- Checkpoint 3: (-1.8, 1.0), label "Find the lamp in the corner."
- Checkpoint 4: (2.4, 1.0), label "See the whole hall from here." This is the best view.
- Checkpoint 5: (2.4, -3.0), label "Light the way ahead."
- Checkpoint 6: (4.8, -3.0), label "Reach the last stop before the door."
- Portal: (4.2, 2.6), behind a 5.66 m leg from checkpoint 6.
- Hazards: H1 (-3.0, -1.4), H2 (0.0, -0.8), H3 (0.3, 2.6), H4 (0.8, -2.0), H5 (3.6, -1.4).
- Leg lengths: 2.4, 4.0, 4.2, 4.0, 2.4, 5.66 m. The route is about 22.7 m. Every stop is at least 0.6 m from the floor edge, and every hazard is at least 1.3 m from every stop.

### The flow, with times
At a walk of 0.5 to 1 m/s, a clean run takes about 23 to 45 s. The rest of the 120 s is for slower walkers and looking around.
1. Start tone and the first label at checkpoint 1.
2. Straight walk to checkpoint 2 with H1 on the open side.
3. Checkpoint 3 with H2 between the legs.
4. Checkpoint 4, the best view across the hall, at about 10.6 m of the route. This comes before the last third, so slow players still see it.
5. A tight run of H4 and H5 before checkpoint 5 and checkpoint 6.
6. The last leg to the portal and the final score tone.
7. At 120 s the run stops, whether or not the portal was reached.

### Rules the player reads
- Walk to each checkpoint in order. Stepping into a red circle sends you back to the last checkpoint reached.
- Walking only. No running, jumping or climbing.
- One attempt is 120 s. The score at the time-out counts.

### Scoring (engine)
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- Bonus at the portal.
- The engine shows this score on screen and at the end.

### Leaderboard and end
- Ranking as the creator asked: fastest finish time first, then most checkpoints reached.
- For runs cut off at 120 s, the one with more checkpoints ranks higher. If checkpoints are tied, the earlier time at the last checkpoint reached ranks higher.
- The last screen gives a kind line: "You reached checkpoint 4 of 6. Good pace, go again." The helper walks slow players out of the hall.

### Playtest questions
1. Can a normal 13 to 14 year old reach the portal inside 120 s without running?
2. Does the best view at checkpoint 4 get noticed, or is it lost in the walk?
3. Are the five hazards clear enough to read on the floor, and does a hit feel fair?
4. Does the relay turn-taking keep the next student ready, or does waiting feel long?
5. Do the arrival labels get read in the two seconds they are shown?

Said to the creator: Your walking-only course with a 2-minute turn for each student is kept as asked: students walk the marked floor in order and avoid hazard circles, with no jumping, climbing, fighting or shooting. A clean run is about 23 to 45 s, so most finish inside the 120 s turn, and the rest are ranked by checkpoints reached. The engine's own score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, and is shown on screen. The term leaderboard ranking by fastest finish, then most checkpoints, is kept as you asked, but it is applied outside the engine's score, so the on-screen score and the leaderboard order can differ.

## Build plan

1. Venue and mode: Quest mixed reality on the 12 x 10 m sports hall floor. Play area is x -5.4 to 5.4 and z -4.4 to 4.4 metres from the centre, keeping 0.6 m clear at every edge. Solo mode: one player at the controls, 28 students taking turns.
2. Genre runner, walking only: no jump, climb or sprint. Only the floor changes: the real gym lines, walls and lights stay visible. Indoor lighting only, no dark preset. Draw a faint 1.2 m wide lane strip between stops.
3. Checkpoints, in order (x, z in metres from centre):
   - CP1 (-4.2, -3.0), start. Label: "Enter the old hall, the clock starts."
   - CP2 (-1.8, -3.0). Label: "Cross the first gap."
   - CP3 (-1.8, 1.0). Label: "Find the lamp in the corner."
   - CP4 (2.4, 1.0). Label: "See the whole hall from here."
   - CP5 (2.4, -3.0). Label: "Light the way ahead."
   - CP6 (4.8, -3.0). Label: "Reach the last stop before the door."
   - Portal (4.2, 2.6).
   CP1 counts as reached when the run starts (start tone and label). Six checkpoints in total.
4. Leg lengths from the coordinates: CP1 to CP2 2.4 m, CP2 to CP3 4.0 m, CP3 to CP4 4.2 m, CP4 to CP5 4.0 m, CP5 to CP6 2.4 m, CP6 to portal 5.63 m. Route total 22.63 m. Every leg is within 1.8 to 6 m.
5. Hazards: five red-orange circles, radius 0.6 m: H1 (-3.0, -1.4), H2 (0.0, -0.8), H3 (0.3, 2.6), H4 (0.8, -2.0), H5 (3.6, -1.4). Every hazard centre is at least 1.3 m from every stop centre (closest pair H4 to CP5 at 1.89 m). No two hazards overlap (closest pair H2 and H4 at 1.44 m).
6. Hit rule: entering a hazard circle sends the player back to the last checkpoint reached. Each hit costs 25 points.
7. Scoring: 100 points per checkpoint reached, minus 25 per hazard hit, plus a bonus at the portal. The score shows on screen and on the end card. The score does not decide ranking.
8. Time: one attempt is 120 s. Play stops at 120 s whether or not the portal is reached, and the score at time-out counts. Plan time_limit_s is 120. turn_limit_s stays null.
9. Pacing: a clean run is about 23 to 45 s at 0.5 to 1 m/s, so most students finish inside the turn. Best view CP4 sits at 10.6 m of the 22.63 m route (47 percent), before the last third.
10. Leaderboard ranking: runs that reach the portal rank by fastest finish time. Runs cut off at 120 s rank below all finishers, by checkpoints reached (more is higher). If checkpoints are tied, the earlier time at the last checkpoint reached ranks higher. Keep each student's best time across the term.
11. Arrival: the label shows for about 2 s at each checkpoint with the arrival tone. Start tone at CP1, final score tone at the portal. No other events, no voice, no music, no scenery animation.
12. Time-out end card: "You reached checkpoint N of 6. Good pace, go again." with N set to the checkpoints reached. The teacher or helper walks slow players out of the hall; this is not an engine event.
13. Playtest checks to log: finish rate inside 120 s, whether CP4 is noticed, hazard readability on the floor, turn-taking wait, and whether the 2 s labels are read.

Said to the creator: The course is built as you asked: students walk the real floor through the markers in order and keep out of the hazard zones, one student at a time. The leaderboard ranks by fastest finish, then most checkpoints, as you asked; the on-screen score is shown but does not decide the rank. Also, the leg from checkpoint 6 to the portal measures 5.63 m from the coordinates, not the 5.66 m in the prototype, so the build uses 5.63 m.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":5,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre on the walking floor with a 120 s cutoff: th-single-headset-short-race; Keep the course to 6 checkpoints and 5 hazards in the sprung hall: pu-edu-class-rotation; Lighting left at engine default for an indoor hall with steady light: sp-light-preset-by-venue; Checkpoints at 1.8 to 6 m spacing with stops inside the 12 x 10 m floor and 0.6 m edge clearance: limit: runner on this floor; Hazards kept at about 0.6 m radius with 0.7 m clearance from stops: limit: runner hazard circles; Three options chosen so two differ on genre, goal and time: rv-options-list-more-than-you-keep

**Prototype:** Walking-only MR runner with 6 checkpoints and 5 hazards across the 12 x 10 m floor: none; Best moment at checkpoint 4, before the last third of the route, and a kind time-out line: rv-race-not-finished; Tie-break by checkpoints reached, then earlier time at the last checkpoint: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs (enter, cross, find, see, light, reach) and no hand or speech verbs: st-label-safe-verbs; Single headset passed on in a timed turn with the group taking sequential attempts: th-single-headset-short-race; Flow order: start, straight stop, hazard pairs, best view, tight zig-zag, last stop, portal and score: pt-flow-runner-2min; Hazards kept 1.3 m or more from every stop and stops inside the floor edges: none

**Build:** Six checkpoints in a zigzag across the floor, legs 1.8 to 6 m apart: gn-runner-checkpoints-by-size; Floor coordinates, leg lengths and hazard clearances checked against the engine limits: none; Hazard radius 0.6 m, 1.3 m clearance from stops, no hazard overlap: none; 120 s time limit equal to one student's turn: cs-time-limit-range; Best view CP4 placed at 47 percent of the route, before the last third: rv-race-not-finished; Score at time-out counts, kind end card for runs not finished: rv-race-not-finished; Ranking by finish time, then checkpoints; cut-off tie-break by time at last checkpoint; checkpoints (not score) decide: rv-furthest-at-cutoff; Walking-only MR on the real floor with indoor lighting, as the brief asks: none
