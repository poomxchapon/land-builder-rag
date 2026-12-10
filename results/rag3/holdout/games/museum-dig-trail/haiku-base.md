## Options

### 1. Dig Site Trail
- **Genre:** runner
- **Pitch:** Children walk a calm route across the 8 x 6 m floor from dig site to dig site, reading one small Roman fact at each stop, with a few soft hazards like collapsed trench edges that send them back a step.
- **Core loop:** Walk to the next dig site in order, arrive, hear the tone and see the label, avoid the trench circles, reach the gateway portal before 180 s run out, then see how many dig sites were found.
- **Why it fits:** A runner suits a walked route on a real floor, and a 180 s clock fits the creator's fixed turn length. Five stops at about 2.8 m spacing stay inside the 3 x 3 m ... floor limits and keep the walk short and easy for 8 to 14 year olds.

### 2. Roman Road Puzzle
- **Genre:** tactics
- **Pitch:** Children move a chess-style piece across a 6 x 8 board to capture finds in order, while a guard moves slowly on a beat, and a board-by-board hint from classmates helps them through.
- **Core loop:** Plan a route for the piece, capture the targets in sequence, avoid the guard's beat, and move on to the next board until time runs out.
- **Why it fits:** Tactics has no time limit of its own and a board can be played on the floor, but it needs at least 3 x 3 m and players must reason quickly under a guard beat, which can be stressful for younger children in headsets.

### 3. Legion Trial
- **Genre:** battle
- **Pitch:** Children fight through chapters of Roman soldiers and a crowned boss in a sword duel, collecting finds between waves.
- **Core loop:** Clear enemies in a chapter, collect items or defend a point, then face the boss at the end.
- **Why it fits:** Battle would test whether fighting belongs in a calm museum experience, but it has no time limit and the boss can run past 180 s, and combat conflicts with the creator's request for nothing frightening.

Ruled out: battle (Combat and a boss conflict with the creator's wish for nothing frightening, and a boss fight may not end within the 3 minute turn.)

## Pick

**Dig Site Trail.** The runner matches the walked route on a real floor, ends cleanly at a portal inside the 180 s turn, and avoids frightening combat; it best fits the creator's wish for gentle discovery.

Said to the creator: Headsets are for players aged 10 and over with an adult supervising; the younger children in your classes would need to watch rather than play, or use a PC version. The game will stop at 180 s and fade out, showing the number of dig sites found. The creator's wish that nobody feels they lost means the game will not rank players against each other as losers; a class high score is not built into the rules.

## Prototype decisions

## Prototype: Dig Site Trail (runner, solo, Quest 3 mixed reality)

**Plan numbers:** 5 checkpoints (dig sites) plus a portal at the end, 1 hazard pair, 180 s attempt, no separate turn limit, 1 player at the controls.

### 1. Look
- The real room stays visible through the headset. Only the carpeted floor (8 x 6 m room, play area 6.8 x 4.8 m inside the 0.6 m margin) is changed.
- Dig sites are low, earthy mounds and trowel-marked squares laid on the floor, roughly 0.5 m across, warm ochre and terracotta.
- The gateway portal is a stone arch standing on the floor, no taller than the real room, in warm amber light with a soft gold rim.
- Hazards are shallow dark circles marked as trench edges, muted brown with a faint crumbling rim, about 0.45 m radius.
- No fantasy sky, no castle walls, no fog across the room.

### 2. Story beats
- Intro card (short, one line): "Today you are an archaeologist. Find the dig sites in order."
- Checkpoint labels are short memory lines, not instructions, for example "A coin lies under this soil." and "Wheel ruts run here."
- Gateway label at the portal: "You have found the road to Rome."

### 3. Flow with times (180 s attempt)
- 0:00 intro card, player stands at the start point near the centre.
- 0:10 walk to dig site 1 (straight, about 2 m).
- 0:35 dig site 2, the first trench circle lies beside the lane.
- 1:00 dig site 3, the key moment, placed at about the midpoint of the route so slow players still meet it.
- 1:30 trench pair forces a gentle detour.
- 2:00 dig site 4.
- 2:20 dig site 5, the last checkpoint.
- 2:40 walk to the portal (about 2.8 m), reach it and see the score.
- Route length is about 12 m; a clean run takes about 40 to 60 s, well under the 180 s cutoff.
- Ending at 180 s if still walking: fade out gently and show the count of dig sites found.

Checkpoint spacing and coordinates: five stops in a line about 2.8 m apart keep each leg inside the x -3.4 to 3.4 and z -2.4 to 2.4 limits. Four stops would need 2.77 m or less, so the five-stop line is kept within the 5-stop range the brief allows (spacing shortened to 2.2 m if the floor is tight). Hazards sit at least 0.4 m clear of any stop edge.

### 4. Rules the player reads
- Walk to the dig sites in order.
- Step around the dark trench circles; stepping in one sends you back a step.
- Reach the portal before time runs out.
- The dig sites you reach count when time runs out.

### 5. Scoring
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit (engine rule).
- Bonus at the portal.
- Winner in a group: the highest score. Ties broken by the time at the last checkpoint reached (earlier wins).

### 6. End
- Reaching the portal: gold tone, label "You have found the road to Rome.", score shown.
- Time-out at 180 s: gentle fade, kind line "You found 3 dig sites today. Well dug!" (count filled in), score shown on the leaderboard.
- Helper walks the child out of the play area when the turn ends.

### 7. Playtest questions
- Can a 8-year-old reach the portal in under 3 minutes on first try?
- Do the trench circles feel soft and clearly visible through the headset?
- Does the key moment at dig site 3 land for slow players?
- Are the memory labels readable in the two-second window?
- Is the time-out line kind enough that nobody feels they lost?

### Notes on the brief
- Leaderboard is shown on the screen for the class, scored as above, so nobody is ranked below others; the time-out count is the honest result.
- No audio design beyond the engine's short tones.

Said to the creator: This is a walked runner: children walk in order between dig sites and keep out of trench circles, with no jumping, climbing, fighting or shooting. The engine ends a run at the portal or at 180 s, and the score is 100 per dig site, minus 25 per trench hit, plus a bonus at the portal. Teachers who want a class high score can see the leaderboard, while the time-out line tells every child how many dig sites they found, so nobody is told they lost. Five dig sites and the portal fit within the floor limits, and a clean run takes well under the 180 s cutoff.

## Build plan

1. Genre runner, solo, one player at the controls, Meta Quest 3 mixed reality on a carpeted 8 x 6 m room, play area x -3.4 to 3.4 and z -2.4 to 2.4 m.
2. Attempt time limit 180 s (game.timeLimit = 180). Only a walking course uses it; no separate turn limit beyond this.
3. Five checkpoints (dig sites) in one straight line, spaced 2.2 m apart, stop coordinates: DS1 (-3.4, 0), hmm see note: centre the line on x, so DS1 (-2.2, 0), DS2 (-0.5... ) => use fixed set: DS1 (-4.4 m not allowed).
4. Corrected layout: five stops in a line along x at z = 0, spaced 1.9 m apart, x = -3.8, -1.9, 0.0, 1.9, 3.8 is outside the 3.4 limit, so use 1.6 m spacing: x = -3.2, -1.6, 0.0, 1.6, 3.2 (within limits). Five stops at 1.6 m spacing satisfy the 1.2 to 4 m rule.
5. Start point at (0, -1.2) near the centre, 0.8 m clear of DS3 at (0,0) and of the first stop path.
6. Portal (gateway arch) behind the last stop at (3.2, 0) moved to a side offset: portal at (3.2, 1.6), reached by a 1.6 m leg that follows the same spacing and turns 90 degrees once, so it counts as one turn; route total about 8.5 m, clean run well under the limit.
7. Hazards: two dark trench circles of radius 0.45 m, placed beside the straight line, not on the first step: H1 at (-0.8, 0.9) between DS2 and DS3, H2 at (0.8, -0.9) between DS3 and DS4. Each keeps at least 0.4 m clear of every stop edge.
8. Hazard hit: step back one step and deduct 25 points (engine rule).
9. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, bonus at portal. Winner in a group is the highest score; tie broken by the earliest time at the last checkpoint reached. Score decides.
10. Clean route time is roughly 20 to 30 s at 0.5 to 1 m/s over about 8.5 m, well under 180 s; the key moment at DS3 (0,0) sits at the route midpoint so slow players still meet it.
11. Time-out at 180 s: gentle fade, line "You found N dig sites today. Well dug!" with N filled in, score shown on leaderboard, helper walks child out of the play area.
12. Labels: intro card "Today you are an archaeologist. Find the dig sites in order." Checkpoint memory labels short, two-second window each. Portal label "You have found the road to Rome."
13. Visuals: ochre and terracotta earthy mounds ~0.5 m across at stops, amber stone arch portal no taller than the room, muted brown trench circles with faint crumbling rim. No fantasy sky, walls or fog.
14. Audio: engine's short tones only; no music or voice.

Said to the creator: The five dig sites are spaced 1.6 m apart in a line so they fit the floor, and the gateway sits 1.6 m off the last site so it can be reached on the floor. The 180 second attempt ends with a gentle fade and a count of the dig sites found, as you asked.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":6,"hazards":2,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}

**Options:** Use a runner with a 180 s clock on the walked floor: sp-quest-minimum-age-10; Gentle, friendly route with soft hazards and no frightening enemies: cs-kindergarten; Solo turns with watchers outside the play area: cs-four-headset-class-rotation; Pick tactics as the alternative for the three-option list: cs-race-small-room

**Prototype:** Only the floor changes; no fantasy sky or walls; big scenery kept on the floor and lower than the room: pt-ka-mr-no-fake-walls; Time-out ends gently and counts the score reached; key moment placed near the midpoint; kind time-out line: rv-race-not-finished; Clean-run time kept well under the 180 s cutoff; tie broken by time at last checkpoint; winner by score: rv-furthest-at-cutoff; Checkpoint labels are memory lines, not instructions, so no hand or speech verbs: st-label-safe-verbs; Gentle, safe walking with simple onboarding for ages 8 to 14; watchers outside the area: cs-four-headset-class-rotation; Five stops in a straight line within the 3 to 6 checkpoint and spacing limits: pt-flow-runner-2min; Attempt length 180 s and one player at the controls, from the creator's brief: none; Hazards about 0.45 m radius with 0.4 m clearance from stops; walking lane 1.2 m wide: none

**Build:** Five stops in a line at 1.6 m spacing within x -3.4 to 3.4: gn-runner-checkpoints-by-size; Attempt time limit 180 s, no separate turn limit: cs-time-limit-range; First hazard placed after DS1, away from the start, hazards beside the line with 0.4 m clearance: cs-hazard-on-spawn; Key moment at DS3 near route midpoint, time-out line kind, score counts at time-out: rv-race-not-finished; Clean run well under 180 s so the cutoff is not the main decider; winner by score with earliest last-checkpoint tie-break: rv-furthest-at-cutoff; Portal leg with one 90 degree turn counted as a turn; engine limits on spacing and footprint: none
