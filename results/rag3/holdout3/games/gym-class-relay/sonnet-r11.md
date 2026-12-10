## Options

### 1. Hall Dash: marker course
- **Genre:** runner
- **Pitch:** One student walks a course of 6 floor markers in order across the marked half of the hall, steering around 6 hazard zones that send them back to the last marker, and ends at a portal. The 120 s cutoff stops the turn, and the checkpoints reached still count.
- **Core loop:** Walk to the next marker, read its label, plan a path around the zones, keep moving with purpose, reach the portal before 120 s. Hazards send the walker back, so a clean line is faster than a rushed one. The route zigzags with markers 3 to 5 m apart so there are real turns, and the portal sits beside the waiting students so the finish is visible.
- **Why it fits:** This is exactly what was asked for: ordered markers, zones that send you back, walking only. It settles 'zones that send them back' as hazard circles with a set-back rule, and 'urgent' as a hard 120 s clock plus a shared leaderboard (fastest finish, then most checkpoints). A turn is short, so 28 students rotate through easily.

### 2. Living Chess Floor
- **Genre:** tactics
- **Pitch:** The floor becomes a 6 x 8 chess board. The student walks as a chess piece, capturing targets in order while guards step on a 3.5 s beat. Every student gets the same boards, so classmates can compare lines.
- **Core loop:** Read the board, pick the capture order, step to the right square, dodge the guards' beat. A hit adds 5 s. Boards are ranked by boards cleared, then by time.
- **Why it fits:** It settles 'urgent' as the guards' beat rather than a dash, so there is no running risk. It differs from the runner in genre, goal structure and time: the engine has no time limit, so the teacher would stop the 120 s turn by hand. Watchers can call hints from the wall.

### 3. Hall Guardian (breaks the 'walk a route' assumption)
- **Genre:** battle
- **Pitch:** The student stands in the middle of the area and fights waves of enemies in 3 chapters with a sword, ending against one boss. Enemies come to the player, so there is no route.
- **Core loop:** Swing the sword at approaching enemies, clear each chapter, face the boss. The clock counts up, and the score comes from kills and cleared chapters.
- **Why it fits:** This tests whether the brief's 'markers in order' is the real need or only a way to get students moving with purpose. It settles 'urgent' as combat pressure, but sword swings are arm-heavy and invite lunging, which is a safety worry. It is not the pick, because it drops the markers-and-zones idea the creator asked for.

## Pick

**Hall Dash: marker course.** It is the only option that keeps the creator's main wish: walking through ordered markers and avoiding zones that send you back. It fits a 12 x 10 m floor, a 120 s turn and 28 students taking turns, and the engine has no sprint, so it suits the no-running rule.

Said to the creator: 1) The game cannot enforce walking. It has no sprint, but a student could still hurry in the real hall. Put a floor-edge rule and a helper at the portal, and keep the course turns gentle with markers 3 to 5 m apart. 2) The game ranks as you described (fastest finish, then most checkpoints), but I cannot confirm that it keeps a whole term of best times. Please keep your own written copy of each class's results. The hall's steady lights mean I will use a studio lighting preset, which matches the real light.

## Prototype decisions

## Prototype: Hall Dash marker course

**Setup.** One Quest headset in mixed reality, the 12 x 10 m marked area, spectators along one safe wall. Route 6 checkpoints, 6 hazard circles, portal. The route stays inside x -5.4 to 5.4 and z -4.4 to 4.4 (metres from the centre).

### 1. Look
- Bright sporty look with high-contrast colours that read under hall lights. Markers are glowing floor discs. Hazards are red-orange circles about 0.6 m in radius. The portal is a tall light arch.
- The real hall stays visible and only the floor changes. Keep the walls and the 0.6 m edge clear.
- Key art prompt: a first-person view through a headset of a wooden sports hall floor with the real hall visible, a glowing blue marker disc ahead, two orange hazard circles on the floor, and classmates cheering by the far wall in bright daylight from the hall windows; no text, logos or interface.

### 2. Route (centre coordinates in metres, x then z)
- Start beside marker 1.
- M1 (-4.8, -3.6), label: "Reach the baseline. Walk with purpose."
- M2 (-1.8, -3.0), 3.1 m from M1, label: "Cross the first gate."
- M3 (-3.6, 0.0), 3.5 m on, label: "Pass the far corner."
- M4 (0.0, 0.6), 3.7 m on, label: "See the whole hall from centre court." This is the best view and it falls at two thirds of the route or earlier.
- M5 (3.0, -2.4), 4.2 m on, label: "Enter the home stretch."
- M6 (4.2, 1.8), 4.4 m on, label: "Reach the last marker. The portal is close."
- Portal (4.8, 3.8), 2.1 m from M6, on the side of the waiting students so the finish is visible.
- Total route about 21 m, with turns at every marker.
- Hazards (each at least 1.3 m from every stop):
  - H1 (-3.3, -2.9) on the M1 to M2 leg.
  - H2 (-2.7, -1.5) on the M2 to M3 leg.
  - H3 (-1.8, 0.3) on the M3 to M4 leg.
  - H4 (1.5, -0.9) on the M4 to M5 leg.
  - H5 (3.6, -0.3) on the M5 to M6 leg.
  - H6 (3.6, 3.2) beside the last leg to the portal.
- Hazards sit on or beside the straight lines, so the walker has to step around them. The zigzag at M3 to M5 is the tightest.

### 3. Flow with times
- 0 s: the helper puts the headset on the student and the clock starts. A short view of the course.
- 0 to 15 s: an easy leg to M1 and M2 with one hazard (H1).
- 15 to 40 s: H2 and H3 teach the step-around, M3 turns the route.
- 40 to 60 s: M4 at centre court, the best view, then the tight zigzag with H4 and H5.
- 60 to 90 s: M6 and the last hazard H6, then the portal.
- A brisk walk finishes in roughly 40 to 70 s. At 120 s play stops where the student is.

### 4. Rules the player reads
- Walk, never run. Reach the 6 markers in order.
- Step around the red circles. If you touch one you go back to the last marker you reached.
- Finish at the portal. Play stops at 120 s and the markers you reached still count.

### 5. Scoring
- The engine gives 100 per marker, minus 25 per hazard hit, plus a bonus at the portal.
- Class ranking: fastest finish first, then most markers reached. The helper reads the time from the clock and the markers from the score. Tie-break: the earlier time at the last marker reached.

### 6. End
- Portal reached: the finish screen shows the score and the time.
- Time-out at 120 s: the last card says kindly how far they got, for example "Great effort, you reached marker 4." The helper walks them out and passes the headset on. The markers reached count.

### 7. Playtest questions
- Do students walk, or does the clock make them hurry? Do the hazards feel fair?
- Does the headset pass on in under 30 s so 28 turns fit the lesson?
- Can the waiting students see the portal and cheer? Are the 1.2 m lanes clear of walls and equipment?
- Is 120 s too generous when a clean walk takes about 45 s?

Said to the creator: Two things differ from what you wanted. 1) The engine scores 100 per marker, minus 25 per hazard hit, plus a portal bonus, and it does not rank by fastest finish or keep a whole-term leaderboard. So the game will show the score, and you read the time from the clock and keep the term's best times in your own list, ranked by time then markers. 2) The route is about 21 m, so a brisk walk finishes in about 45 to 70 s and the 120 s cutoff will rarely bite; it only catches students who stall or take many hazard hits, and their markers still count.

## Build plan

1. Genre runner, solo, one Quest headset in mixed reality. Area 12 x 10 m, spectators along one safe wall. Plan: units 6, hazards 6, time_limit_s 120, turn_limit_s null, players_at_once 1.
2. Checkpoints (x, z in m), all inside x -5.4..5.4 and z -4.4..4.4: M1 (-4.8,-3.6); M2 (-1.8,-3.0) 3.1 m on; M3 (-3.6,0.0) 3.5 m; M4 (0.0,0.6) 3.7 m; M5 (3.0,-2.4) 4.2 m; M6 (4.2,1.8) 4.4 m. Every leg is inside 1.8 to 6 m. Labels as in the prototype.
3. Portal (4.8,3.8), 2.1 m from M6, on the side of the waiting students. Total route about 21 m with a turn at every marker. M4 (the best view) is about 49 percent of the way along the route, before two thirds.
4. Hazards, radius 0.6 m: H1 (-3.3,-2.9); H2 (-2.7,-1.5); H3 (-1.8,0.3); H4 (1.5,-0.9); H5 (3.6,-0.3); H6 (3.6,3.2). Each is at least 1.3 m from every stop (closest is H6 to the portal at 1.34 m). Touching one sends the walker back to the last marker reached. Lane width 1.2 m.
5. Clock: 120 s, play stops where the student stands. A brisk walk of 21 m takes about 25 to 45 s; allow extra time for reading labels and stepping around circles, so a realistic turn is 40 to 70 s. The rest of the time is slack, not more route.
6. Rules shown to the player: walk, never run; reach markers 1 to 6 in order; step around red circles or go back to the last marker; finish at the portal; at 120 s play stops and markers reached still count.
7. Scoring (engine): 100 per marker, minus 25 per hazard hit, plus a portal bonus. The finish screen shows score and time.
8. Time-out: the last card says kindly how far they got, for example 'Great effort, you reached marker 4.' The helper walks the student out and passes the headset on.
9. Class ranking is done by the helper from the clock and the markers: fastest finish first, then most markers reached; tie-break is the earlier time at the last marker reached. Finishers always rank above non-finishers.
10. Keep the real hall visible, walls and the 0.6 m edge clear, no running, no loud or chase effects. Bright high-contrast colours: blue marker discs, orange-red hazards, tall light arch portal.

Said to the creator: Two things to know. 1) The game does not store results: it shows one score and one time per go, and the 'whole term's best times' leaderboard has to be kept by you or the helper (for example a sheet by the station) using fastest finish, then most markers, then the earlier time at the last marker. The engine score (100 per marker, minus 25 per hazard hit) is not the same as your ranking, so do not rank by score alone. 2) A brisk walk of the 21 m route should take well under a minute, so 120 s is generous on purpose: students never need to run, and slower walkers still reach the portal or most of the markers.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":6,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options chosen from more shapes, differing on genre, goal and time, with one that breaks the assumption: rv-options-list-more-than-you-keep; Sequential turns of 120 s on one headset with a shared leaderboard: th-single-headset-short-race; Studio lighting for a steadily lit sports hall: sp-light-preset-by-venue; No lighting question was asked, because the venue answers it: un-default-lighting; Watchers wait outside the play area, and the portal sits on the audience side: pu-edu-class-rotation; Runner uses 6 checkpoints 3 to 5 m apart and 6 hazards, within 4 to 8 checkpoints, 1.8 to 6 m spacing and at most 12 hazards: none; Tactics guard beat 3.5 s and no time limit in the engine: none; Walking only, so no sprint, jump or chase moments: sp-create-mr-scares-without-provoking-a

**Prototype:** 6 checkpoints, 6 hazards, spacing 3 to 4.4 m, all inside the floor limits and 1.3 m hazard clearance: engine limits; Time-out keeps markers reached, with a kind last card and the helper walking the student out: rv-race-not-finished; Best view at M4, before two thirds of the route, so slow students still meet it: rv-race-not-finished; Named a tie-break and said the clean-run time is well under a turn, so the cutoff rarely bites: rv-furthest-at-cutoff; Labels use arrival verbs only (reach, cross, pass, see, enter) and no body actions: st-label-safe-verbs; Key art prompt describes one headset view of the real hall with only the floor changed, ending with no text, logos or interface: cs-key-art-ui-text; Walking only with a limit a brisk walk beats, effort from turns and step-arounds: pu-fit-no-running-mr; Spectators watch from one safe wall and the portal sits beside them, so the queue can cheer: cs-ninety-second-booth-with-queue; Flow order: easy first leg, first hazards, best view, tight zigzag, last marker, portal: pt-flow-runner-2min; Told the creator the engine score differs from the fastest-time term leaderboard, so the teacher keeps times: none

**Build:** Time limit 120 s, equal to one student's turn, turn_limit null: cs-time-limit-range; 6 checkpoints, legs 3.1 to 4.4 m, portal leg 2.1 m, all inside engine limits: gn-runner-checkpoints-by-size; Kind time-out card, markers reached count, M4 key view at about 49 percent of route: rv-race-not-finished; Named tie-break and ranking by time then markers, not by engine score; did not lengthen the course to force cutoffs because the creator ranks by fastest finish: rv-furthest-at-cutoff; Walking only, generous 120 s clock, effort from turns and step-arounds: pu-fit-no-running-mr; Spectators on one safe wall, calm cues, no chase effects: sp-create-mr-scares-without-provoking-a; Checked every coordinate, spacing, hazard clearance of 1.3 m and floor bounds: none
