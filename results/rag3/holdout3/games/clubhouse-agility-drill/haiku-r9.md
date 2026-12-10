## Options

### 1. Solo Footwork Gauntlet
- **Genre:** runner
- **Pitch:** A single walking course of 6 checkpoints on the 12 x 8 m floor, with hazard circles to swerve around. Each player walks it alone; the clock is capped at 60 s and the fastest time tops the leaderboard.
- **Core loop:** Walk to each marker in order, weave around hazard circles that send you back to the last checkpoint, reach the portal before 60 s runs out.
- **Why it fits:** The 60 s cap and the fastest-time leaderboard match the brief directly. Walking stands in for footwork, since the runner has no sprint or jump: the player walks, so quick feet come from tight weaving around hazards and a route that turns. This settles 'sharpest' as fastest clean run.

### 2. Turn-Taking Relay Race
- **Genre:** runner
- **Pitch:** Players take turns on the same course. Each attempt is compared on the leaderboard, and teammates on the bar TV call out hints as the player walks.
- **Core loop:** One player walks the course while the others watch and call route hints; the attempt ends at the portal or at the 60 s cap.
- **Why it fits:** It uses the watchers the brief already has. A friend who watches and calls hints is the one real form of playing together here, so teammates have a role without any shared-play rules that cannot be built. It settles 'taking turns' as sequential attempts that compare times.

### 3. Chapter Clash Footwork
- **Genre:** battle
- **Pitch:** A short battle in 3 chapters of grunts and shields, with a boss at the end. Footwork is the stepping in and out of enemy rings while swinging the sword.
- **Core loop:** Step into rings, swing at grunts and shields, step back to dodge the boss's charge, and keep the clock moving.
- **Why it fits:** It breaks the assumption that the drill must be a walking course. Stepping and swinging give real movement, but the battle has no time cap, so the 60 s limit from the brief cannot be applied. Only use this if the creator wants a fight instead of a race.

Ruled out: tactics (The brief asks for footwork through markers and zones, not chess-style puzzles, and tactics needs 3 x 3 m of floor with a different feel than a timed race.)

## Pick

**Solo Footwork Gauntlet.** The solo runner keeps the creator's main wish: a timed walking course where players are ranked by fastest time, with the 60 s cap they asked for. Quick feet come from weaving tightly around hazards on a route that turns.

Said to the creator: The player walks, not runs or jumps: the runner has no sprint, jump or climb, so the footwork comes from weaving around zones on a turning route. The 60 s cap is enforced by the engine, so a player still on the course at 60 s is a fail. The engine ranks by the fastest time you asked for, but the drinks rule is yours to apply to the bottom three, since the game only posts the leaderboard.

## Prototype decisions

## 1. Look
- Indoor function room, real ceiling and walls stay visible. Only the floor carries the course.
- Flat, high-contrast floor markers: a numbered ring for each checkpoint, and red hazard discs about 1.2 m across.
- Portal is a single standing ring at the far end, lit in a warm colour so it reads under room lights.
- No skybox, no fog, no neon walls.

## 2. Story beats
- Intro card (3 sentences): "The pitch is cleared. Six markers, one clock. Weave through the danger zones without touching them."
- Checkpoint labels carry the only story: "Find the first marker.", "Cross the gap in the line.", "Pass the shadow on your left.", "Reach the halfway ring.", "Enter the narrow lane.", "Reach the last marker."
- Final card: "Through. Your time is on the board."

## 3. Flow (60 s cap)
- 0 s: intro card, player at start.
- 0 to about 10 s: checkpoint 1 (easy straight).
- About 10 to 25 s: checkpoint 2, first hazard pair beside the lane.
- About 25 to 40 s: checkpoint 3 and 4, a turn, then a hazard pair across the lane.
- About 40 to 50 s: checkpoint 5, the tightest weave (key moment, placed in the last third of the route).
- About 50 to 60 s: last checkpoint and walk to portal. Time-out at 60 s counts as a fail with the score reached.

## 4. Route (coordinates in metres, centre of floor = 0,0)
- Start (-4.0, -2.8). Checkpoints: C1 (-2.4, -2.8), C2 (-0.6, -1.8), C3 (1.2, -0.4), C4 (2.6, 1.2), C5 (3.8, 2.4)? Leg lengths 1.8 to 2.6 m, all inside the 1.8 to 6 m spacing and within the x and z range.
- Portal at (4.8, 2.9), 1.1 m from C5 with a turn of about 40 degrees.
- Hazards: H1 (-1.4, -2.2), H2 (0.2, -1.0), H3 (2.0, 0.4), H4 (3.2, 1.8). Each about 0.6 m radius with at least 0.7 m clear of every stop.
- Lane 1.2 m wide.

## 5. Rules the player reads
- Walk to each marker in order. Stay out of the red zones.
- A hit sends you back to the last marker you reached.
- 60 seconds per attempt. Time-out counts with the checkpoints you reached.
- Score: 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal.

## 6. Scoring and winner
- Creator's rule: fastest time wins the leaderboard. Engine shows the score at the portal, so the leaderboard ranks by time for clean runs; a run cut off at 60 s ranks below every finisher and is ordered by checkpoints reached, then by score.
- Tie-break: time at the last checkpoint reached, then fewest hazard hits.

## 7. End
- Portal ends the run and shows time, checkpoints and hazard hits.
- Time-out card: "Time. You reached marker 4 of 6. Good legs, go again."
- Helper walks slow players out of the floor.

## 8. Playtest questions
- Does a clean run take longer than one turn? Target about 40 to 50 s for a fit player.
- Does the tightest weave (about 40 to 50 s) feel like beating a defender in a tight space?
- Are the labels readable in two seconds from the start line?
- Does the time-out card land kindly for players who do not finish?
- Do the hazards cause hits on the turn, not on the straight?

Said to the creator: The player walks between checkpoints in order and keeps out of the red hazard zones; there is no jumping, sprinting or climbing, so quick feet come from tight weaving and a turning route. The engine ends a go at the portal or at 60 s; a run cut off at 60 s counts as a fail with the checkpoints it reached, and ranks below every finisher. Your leaderboard rule of fastest time is kept for finishers, and the score shown is 100 per checkpoint minus 25 per hazard hit, plus a portal bonus. The floor is 12 by 8 m, so the route is kept within x -5.4 to 5.4 and z -3.4 to 3.4 with stops 1.8 to 6 m apart.

## Build plan

1. Genre: runner. Device: Quest mixed reality. Play mode: solo, 1 walking at once. Floor 12 x 8 m, hard laminate, tables cleared.
2. Usable floor for stop centres: x from -5.4 to 5.4 and z from -3.4 to 3.4 (metres, centre of floor 0,0). Every stop and hazard sits inside this range.
3. Stops in order: Start (-4.2, -2.8). C1 (-2.2, -2.8), label 'Find the first marker.' C2 (-0.2, -1.6), label 'Cross the gap in the line.' C3 (1.6, 0.0), label 'Pass the shadow on your left.' C4 (2.8, 1.8), label 'Reach the halfway ring.' C5 (4.1, 0.2), label 'Enter the narrow lane.' C6 (3.6, 3.0), label 'Reach the last marker.' Portal (5.2, 0.6).
4. Leg lengths: Start to C1 2.00 m, C1 to C2 2.33 m, C2 to C3 2.41 m, C3 to C4 2.16 m, C4 to C5 2.06 m, C5 to C6 2.84 m, C6 to portal 2.88 m. All checkpoint legs are between 1.8 and 6 m.
5. Six checkpoints, one portal. Route length from start to portal is about 16.7 m.
6. Hazards: radius 0.6 m, red discs. Every hazard centre is at least 1.3 m from every stop (0.6 m radius plus 0.7 m clear). H1 (-1.66, -1.43) beside leg C1 to C2. H2 (1.30, -1.47) beside leg C2 to C3. H3 (1.45, 1.40) beside leg C3 to C4. H4 (4.23, 1.63) beside leg C4 to C5. Each hazard sits about 0.9 to 1.0 m off the lane centre line so it cuts into the 1.2 m lane and forces a swerve.
7. Lane: 1.2 m wide along every leg. Floor markers are flat and high contrast: a numbered ring per checkpoint, a red disc per hazard, one warm-coloured standing ring at the portal.
8. Hazard hit: player is sent back to the last marker reached. Hazards are on the turns of the route, not the straights.
9. Key weave: H3 and H4 sit on legs C3 to C4 and C4 to C5, which fall between about 40 % and 66 % of the route. The tightest weave (H4) is placed by two thirds of the route.
10. Time limit: 60 s per attempt, set as the length of one turn. At 60 s play stops and the run counts as a fail with the checkpoints reached and the score so far.
11. Score: 100 per checkpoint (600 for all six), minus 25 per hazard hit, plus the portal bonus from the engine. Score at portal is shown on the board.
12. Leaderboard: clean finishers ranked by fastest time. Time-out runs sit below all finishers and are ordered by checkpoints reached, then score. Tie-break in both groups: time at the last checkpoint reached, then fewest hazard hits.
13. Intro card (3 sentences): 'The pitch is cleared. Six markers, one clock. Weave through the danger zones without touching them.'
14. Final card at portal: 'Through. Your time is on the board.' Portal ends the run and shows time, checkpoints reached and hazard hits.
15. Time-out card: 'Time. You reached marker N of 6. Good legs, go again.' with N the checkpoints reached.
16. Checkpoint labels show for about 2 s on arrival with a short tone and points added. No other action happens there. No NPCs, no dialogue, no choices, no branching. No music or voice; only short built-in tones.
17. Scenery: no skybox, no fog, no neon walls. Real room ceiling and walls stay visible; only the floor carries the course.
18. Helper walks slow players off the floor after a time-out.
19. Expected clean run at a walk of 0.5 to 1 m/s (assumption): about 17 to 35 s. Playtest against the 40 to 50 s target and the tightest-weave feel.

Said to the creator: The build walks the course and keeps out of the red zones, which stands in for footwork because the runner allows no sprint or jump.

I changed your route to fit the floor: your list had five checkpoints, so I added the sixth and moved stops and hazards so every leg is at least 1.8 m and every hazard is at least 1.3 m from every stop, and the portal turn is now sharper than 40 degrees.

As drawn, a clean run takes about 17 to 35 s at a walk, so the 40 to 50 s target and the 60 s cap will rarely be reached; a longer course would need more checkpoints or hazards than the plan has.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":60,"turn_limit_s":60,"players_at_once":1}

**Options:** Choose the solo walking runner over a battle, because the brief asks for markers and zones: rv-options-list-more-than-you-keep; Walking stands in for sprinting and jumping, with hazards and a turning route in their place: rv-wish-jump-climb; Turn-taking with friends watching and calling hints, since the brief says teammates watch: th-single-headset-short-race; Indoor lighting matched to the function room's steady light: un-default-lighting; Route stops spaced within the 12 x 8 m floor limits, with 4 to 8 checkpoints: none; 60 s cap on each attempt and a fail if not through: none; Battle option kept to show a non-walking alternative, with no time limit: none

**Prototype:** Only the floor changes in MR; real walls and ceiling stay visible, no skybox or fog: pt-ka-mr-no-fake-walls; Story lives on the intro card and checkpoint labels; no NPCs or dialogue: cs-npc-dialogue-wish; Labels use arrival verbs (find, cross, pass, reach, enter): st-label-safe-verbs; Walking, no jumping or sprinting; quick feet come from weaving and turns: rv-wish-jump-climb; Time-out counts with checkpoints reached; kind time-out card; key moment in last third: rv-race-not-finished; Clean run longer than one turn; tie-break by time at last checkpoint then fewest hazard hits; checkpoints reached ranks cut-off runs: rv-furthest-at-cutoff; Walking pace and 2 to 3 m stop spacing kept for mixed fitness, no running: pu-team-mixed-fitness; Six checkpoints and four hazards within 60 s with about 20 s between key beats: pt-flow-runner-2min; Route coordinates kept inside the floor limits and stop spacing rules: none; Single player at once, 60 s cap from creator brief: none

**Build:** Time limit 60 s set as the length of one turn, with time-out counting checkpoints and score: cs-time-limit-range; Six checkpoints with legs between 1.8 and 6 m for a medium floor: gn-runner-checkpoints-by-size; Key weave placed by two thirds of the route, kind time-out card, helper walks slow players out, time-out score counts: rv-race-not-finished; Story carried by intro card and checkpoint labels only, no NPCs or dialogue: cs-npc-dialogue-wish; Tie-break by time at last checkpoint then fewest hazard hits; time-outs ranked by checkpoints reached then score: rv-furthest-at-cutoff; Winner is fastest time, so no furthest-at-cutoff ranking rule beyond the tie-break: none; Hazard centres at least 1.3 m from every stop (0.6 m radius plus 0.7 m clear): engine limit: hazard clearance; All stops and hazards kept within x -5.4 to 5.4 and z -3.4 to 3.4: engine limit: floor range; Lane 1.2 m wide, hazards offset about 0.9 to 1.0 m off the lane centre line: engine limit: lane width; Flat floor markers, no skybox, fog or neon; portal as a single warm ring: none
