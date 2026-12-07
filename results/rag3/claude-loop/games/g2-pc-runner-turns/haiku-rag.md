## Options

**Option A: Rooftop Dash (runner, race for rivals)**
- Genre: runner on PC, keyboard. One course, 90 s turns, score decides.
- Pitch: Night-city rooftops, neon signs, rain. Two of you take turns, each walks the same rooftop route and the furthest, fastest run wins.
- Core loop: Walk to checkpoints in order, dodge red hazard circles that send you back, reach the portal before the horn.
- Why it fits: Settles "competitive" as a live race on a shared leaderboard, and "fast" as the time bonus. Distinct from the other two on genre and time.
- Settles the unclear word "furthest" by making the score decide, not distance.

**Option B: Neon Gauntlet (battle, chaptered with a boss)**
- Genre: sword battle, 5 chapters, one fixed boss.
- Pitch: Rain-soaked rooftops, fight through grunts, shields and a beast, then the crowned warrior.
- Core loop: Clear each chapter's goal, take the combo damage, score kills plus a speed and health bonus.
- Why it fits: A different goal structure and no clock, so it breaks the race assumption. Settles "together" as taking turns on the same score.

**Option C: Rooftop Keys (tactics, fastest clean run)**
- Genre: chess-piece puzzle, 4 boards of 6 x 8.
- Pitch: Pieces slip across rooftop grids while guards move on a beat.
- Core loop: Capture targets in order, avoid guards and tables, every hit adds 5 s.
- Why it fits: Shares the same boards for every player, so turns can be compared. Breaks the "you run" assumption in the brief.

## Pick

Option A, the rooftop race. The brief asks for a race, a 90 second turn and a score at the horn, and the runner is the only shape that gives a live race on one laptop with a visible leaderboard. Battle and tactics stay as later options.

## Prototype decisions

1. Look: dark night rooftops in rain, neon signs, cyan and red-pink racer markers. Creator decided theme.
2. Story beats: the player walks from the first rooftop to a neon portal, with one story card at the start and a sign at the midpoint.
3. Flow with times: 0:00 story card (3 s), turn of 90 s, horn ends the run at 90 s, score and leaderboard shown, then handover. Match is 15 min total across five turns each, and the same course is used by both players.
4. Rules the player reads: "Touch the stones in order", "Red circles send you back", "Reach the portal fast for a bonus".
5. Scoring: +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the finish. Score at horn counts.
6. End: the horn ends the run mid-jump and the distance-and-score so far is the result. A kind time-out line shows on the last card.
7. Tie-break: the time at the last checkpoint reached decides.
8. Playtest questions: Does a 90 s turn feel long enough? Do hazards land at the right moments? Is the portal reached often?

## Build plan

1. Runner on PC, keyboard controls.
2. 8 checkpoints, 2.5 to 9 m apart, route about 60 m.
3. Hazards about 0.8 m radius, two per leg from checkpoint 3 on.
4. Per turn timeLimit 40 s, since a clean run of this course takes about 25 s and a 90 s turn would always finish. Keep 90 s only if the creator accepts that the score decides.
5. Match length 900 s, five turns each.
6. Score: +100 per checkpoint, -25 per hazard step, +300 and time bonus at portal.
7. Leaderboard visible on a wall screen for the group.
8. Key moment placed by two thirds of the route.
9. Palette: background #0a0a1a to #16213e, player one #ff0055, player two #00d4ff, neutral #333333, accent #00ff9f.
10. Stop the timer and post the score when the horn sounds.

## Notes (not part of the design)

- Options A and B differ on genre, goal and time: [rv-options-list-more-than-you-keep], [un-word-competitive].
- Race choice: [gn-runner-race-vs-together].
- Score rules: [gn-runner-scoring].
- Time-out and tie-break: [rv-race-not-finished], [rv-furthest-at-cutoff].
- Palette: [pt-high-contrast-neon-versus-palette].
- Two-player key art: [pt-ka-two-player-race].
- Time limit: 40 s chosen so the cutoff decides, from the fact that a 90 s turn usually finishes the course.
- Checkpoint count and spacing: engine limits (runner on PC).
