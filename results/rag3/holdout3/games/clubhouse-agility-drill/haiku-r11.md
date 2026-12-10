## Options

### 1. Walk Gauntlet (solo clock)
- **Genre:** runner
- **Pitch:** A single walker runs a 6-checkpoint route across the 12 x 8 m floor, weaving between hazard circles, with a 60 s cutoff and a fastest-time leaderboard.
- **Core loop:** Walk to each labelled checkpoint in order, swerve around hazards that send you back, reach the portal before the 60 s clock ends.
- **Why it fits:** The brief asks for quick feet and a hard cutoff; a runner with a walking route and a clock matches the fastest-time leaderboard directly. Walking, not sprinting, is what the engine offers, so the course uses turns and tight hazard spacing to push quick footwork.

### 2. Chapter Duel (timed sword drill)
- **Genre:** battle
- **Pitch:** A sword battle in 3 chapters with grunts and shields, weaving and swinging on the floor, ending in a crowned boss.
- **Core loop:** Step out of enemy rings and swing to clear each chapter, then take down the boss.
- **Why it fits:** Gives footwork through movement and swings, and the score rewards speed and health left. It is not a cutoff drill, so it tests a different skill from the brief's clock-based race.

### 3. Board Relay (tactics clock)
- **Genre:** tactics
- **Pitch:** Three boards of 6 x 8 squares where the player moves a knight through targets while guards move every 3.5 s, with the total clock counting every board.
- **Core loop:** Clear each board's targets in order, avoiding guards, while the clock runs across boards.
- **Why it fits:** Everyone plays the same boards, so times compare fairly. It breaks the assumption that the drill must be physical, but it fits the floor (3 x 3 m minimum for MR tactics) and the leaderboard.

Ruled out: battle (Not ruled out by the brief; kept as a second option that tests combat footwork instead of the route.)

## Pick

**Walk Gauntlet (solo clock).** The runner is the only option that matches the brief's core ask: footwork through ordered markers and swerving around zones, ending at a portal, with a 60 s fail cutoff and a fastest-time leaderboard. The player walks rather than sprints, so the course should lean on tight turns and hazard spacing for pressure.

Said to the creator: In the runner the player walks: there is no jump, no sprint and no climb, so the drill is quick footwork at walking pace on the hard floor. The 60 s cap is enforced by the game, and the winner is decided by fastest time, but the three slowest will be ranked on the leaderboard; the drinks rule is yours to apply each week.

## Prototype decisions

# Walk Gauntlet (solo clock): prototype

## Look
- Real room: 12 x 8 m cleared function room, hard laminate floor. Only the floor carries the course: pale lane markers, six lamp posts, five grey hazard stones, and a portal arch. Real walls and ceiling stay visible.
- Scenery stands on the floor and is lower than the room. No fantasy skybox, no fake walls.
- Palette: warm amber lamps on dark grey stones, so hazards read clearly under studio lighting.

## Story beats
- Intro card (3 sentences): "The lamps are going out one by one. Walk the route before the dark reaches the orchard gate. Keep clear of the grey stones."
- The story lives in the checkpoint labels, in order. There are no characters to talk to.

## Coordinates (metres from centre; x -5.4 to 5.4, z -3.4 to 3.4)
- Start: (-4.5, -2.5)
- C1 (-4.0, 2.4) label: "Reach the first lamp."
- C2 (-1.6, 2.4) label: "Cross the old bridge."
- C3 (0.8, 0.0) label: "Visit the chapel steps."
- C4 (3.2, -2.0) label: "Find the river stone."
- C5 (1.4, -2.6) label: "Pass the mill wheel."
- C6 (-2.0, -1.0) label: "Enter the orchard gate."
- Portal (-4.6, 1.0) label: "Reach the portal."

Leg lengths: start to C1 4.9 m, C1 to C2 2.4 m, C2 to C3 3.4 m, C3 to C4 3.1 m, C4 to C5 1.9 m, C5 to C6 3.8 m, C6 to portal 3.3 m. Total about 23 m. Every leg is inside the 1.8 to 6 m spacing. The portal leg and most legs change direction, so the walk is a continuous series of turns.

## Hazards (radius 0.6 m, centre at least 1.3 m from any stop)
- H1 (-0.4, 1.2), on C2 to C3, blocks the lane mid-leg.
- H2 (1.95, -0.96), on C3 to C4.
- H3 (-0.23, -1.83), on C5 to C6.
- H4 (-3.27, -0.02), on C6 to portal.
- H5 (-4.32, -0.71), on start to C1, 1.8 m from start.
- Hazards are 1.2 m or more apart from each other. The 1.2 m walking lane is blocked by each hazard, so the player must swerve.

## Flow with times (clean run at about 0.7 m/s, estimate)
1. 0-4 s: intro card.
2. About 7 s: reach C1, first tone and label. Swerve past H5 on the way.
3. About 10 s: reach C2.
4. About 15 s: reach C3, past H1.
5. About 20 s: reach C4, the best view across the floor. Key moment, at about 60% of the route, before the last third.
6. About 22 s: reach C5, past H2.
7. About 28 s: reach C6, past H3.
8. About 33 s: portal, past H4. Score screen.

A clean run takes about 33 s, so a 60 s clock leaves room for swerves and recovery. Slower players reach C4 and still meet the key moment.

## Rules the player reads
- Walk the route in order. You do not need to run.
- Keep out of the grey stones. A stone sends you back and costs 25 points.
- 60 seconds per go. If you have not reached the portal by then, the go ends as a fail and keeps the score you reached.

## Scoring (engine)
- 100 points per checkpoint reached (600 for six).
- Minus 25 points per hazard hit.
- Plus a bonus at the portal.
- The board shows each finished go with its time and score.

## End
- Portal reached: score screen with time and checkpoints.
- Time up: last card reads "Time's up. You reached {n} of 6 lamps. Walk back with your helper." The score reached counts on the board.

## Playtest questions
- Do first-timers reach C4 before the 60 s cut-off?
- Do the stones feel like swerves rather than dead ends?
- Does the walking pace still push quick feet for players who want to run?
- Is the story on the intro card and labels enough, or do players ask what the lamps are for?

Said to the creator: The player walks, not runs: there is no sprint, so the quick feet come from tight turns and five hazard stones spaced to force swerves. The engine ranks runs by score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), not by pure fastest time, and a go cut off at 60 s is a fail that keeps its score. The board shows time and score, and the slowest-three drinks rule has to be run by you outside the game.

## Build plan

1. Genre: runner, solo, one walker at a time, on the 12 x 8 m floor (x -5.4 to 5.4, z -3.4 to 3.4).
2. Plan: units 6, hazards 5, time_limit_s 60, turn_limit_s null, players_at_once 1.
3. Intro card: 3 sentences exactly as in the prototype, shown for about 4 s before the walk starts.
4. Checkpoints in order with labels: C1 (-4.0, 2.4) "Reach the first lamp."; C2 (-1.6, 2.4) "Cross the old bridge."; C3 (0.8, 0.0) "Visit the chapel steps."; C4 (3.2, -2.0) "Find the river stone."; C5 (1.4, -2.6) "Pass the mill wheel."; C6 (-2.0, -1.0) "Enter the orchard gate."
5. Start at (-4.5, -2.5). Portal at (-4.6, 1.0), label "Reach the portal."
6. Leg lengths to check in the layout: start to C1 4.9 m, C1 to C2 2.4 m, C2 to C3 3.4 m, C3 to C4 3.1 m, C4 to C5 1.9 m, C5 to C6 3.8 m, C6 to portal 3.3 m. All within 1.8 to 6 m. Total about 23 m.
7. Hazards (radius 0.6 m, 0.7 m clearance from any stop): H1 (-0.4, 1.2); H2 (1.95, -0.96); H3 (-0.23, -1.83); H4 (-3.27, -0.02); H5 (-4.32, -0.71). Each hazard sends the walker back to the last checkpoint reached and costs 25 points.
8. Hazards are at least 1.2 m apart and each blocks the 1.2 m walking lane, forcing a swerve.
9. Scoring: 100 per checkpoint reached (max 600), minus 25 per hazard hit, plus a portal bonus. The leaderboard ranks fastest finish time; a run cut off at 60 s is a fail and shows the score reached.
10. Time-out: at 60 s the run ends as a fail, the score reached counts on the board, and the last card reads "Time's up. You reached {n} of 6 lamps. Walk back with your helper."
11. Key moment: arriving at C4 (about 60% along the route, before the last third) with the full-floor view.
12. Rules card: walk in order, no running needed, stones send you back for 25 points, 60 s per go and a time-out counts the score reached.
13. Engine: no NPCs, no dialogue, no branching; labels and the intro card carry all story. Audio is only the short checkpoint tone.
14. Floor scenery: lane markers, six lamp posts, five grey hazard stones, portal arch, all standing on the floor and below room height, no skybox or fake walls. Lamps amber, stones dark grey.
15. Check every stop is at least 0.7 m clear of hazard edges and no stop sits in a corner without room for a helper.

Said to the creator: This is a walking course with a 60 s clock, so a clean run takes about 33 s and slower players still reach the C4 key moment. Ranking is by fastest finish time as you asked; a cut-off run is a fail and shows the score it reached, so it does not win on distance. The engine scores 100 per checkpoint and takes 25 off per hazard hit, so a player who reached further can score lower than one who finished cleanly; the leaderboard uses finish time.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":5,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking course with hazards and a 60 s cutoff: rv-wish-jump-climb; Three options that differ on genre, goal and time: rv-options-list-more-than-you-keep; Lighting not set: indoor hall, steady light: un-default-lighting; Chapter duel timed as a battle option: cs-fitness-challenge; Tactics relay as a comparable-times board drill: cs-office-team-building

**Prototype:** The player walks the course; quick feet come from turns and hazard spacing, not sprinting: rv-wish-jump-climb; Story is told on a short intro card and in the checkpoint labels, with no characters to talk to: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (reach, cross, visit, find, pass, enter): st-label-safe-verbs; Time-up ending: the score reached counts, a kind last card, and the key moment at C4 sits before the last third: rv-race-not-finished; MR key art stays on the floor; real walls and ceiling stay visible: pt-ka-mr-no-fake-walls; Walking pace and 2 to 3 m spacing so mixed-fitness helpers and players can join: pu-team-mixed-fitness; Flow runs straight route, hazard pairs, a view checkpoint, then a zig-zag to the portal: pt-flow-runner-2min; Hazards placed 1.3 m or more from any stop and 1.2 m or more from each other, with 5 hazards and 6 stops in bounds: engine limit: hazard clearance and floor bounds

**Build:** Plan: 6 units, 5 hazards, 60 s time limit, null turn limit, 1 player: [cs-time-limit-range]; Course size and checkpoint count and spacing fit the 12 x 8 m floor: [gn-runner-checkpoints-by-size]; Time-out ending: score counts, kind last card, key moment at C4 before last third: [rv-race-not-finished]; Clean run about 33 s, well under the 60 s clock; ranking by finish time, score shown but not deciding: [rv-furthest-at-cutoff]; Story only on intro card and checkpoint labels, no NPCs: [cs-npc-dialogue-wish]; Hazards, stops and portal coordinates and leg lengths taken from the approved prototype and engine limits: none
