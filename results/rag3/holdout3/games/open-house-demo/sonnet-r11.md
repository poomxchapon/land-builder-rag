## Options

### 1. Open Day Tour
- **Genre:** runner
- **Pitch:** Buyers walk a bright loop of 5 glowing points, each labelled with a feature of the flat (for example 'Sunlit kitchen island'), and finish at a portal. Two red 'energy bill' hazard circles sit on the later legs. Couples take turns, one walker at a time.
- **Core loop:** Touch each glowing point in order, read its label, steer around the hazard circles, step into the portal. One turn has a 70 s cutoff so it ends by itself if the walker wanders off. Handover and results fit the 180 s session.
- **Why it fits:** It settles 'rooms' as zones of the one open-plan area and 'walk the flat' as a gentle route. The first point is close and there is no hazard before point 2. Turn-taking suits first-time couples on 6 x 5 m.

### 2. Beat the Best Tour
- **Genre:** runner
- **Pitch:** A shorter 4-point out-and-around route with a single bill hazard. Each buyer runs it once as a stopwatch run, and the result goes on a leaderboard shown at the open day.
- **Core loop:** Walk 4 points and the portal as fast as is comfortable, with each hazard hit sending you back. Times are compared across visitors, and a 60 s cutoff ends a wandering run.
- **Why it fits:** It settles 'memorable' as a friendly bragging score rather than a tour. It differs from option 1 in route shape, a stopwatch with a leaderboard, and a shorter turn. Visitors see no score pressure unless they want it.

### 3. Walk and Advise Puzzle
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on 3 boards of 6 x 8, laid out on the real floor in mixed reality. One partner moves while the other calls hints. Boards have 1 guard moving every 3.5 s.
- **Core loop:** Capture the targets in order, avoid guards, and compare times and hits with the other partner.
- **Why it fits:** It tests the assumption that the game must be a walk through the flat. It is a different genre, a hint-giving partner and a stopwatch. It drops the glowing-points tour that is the main wish, so it is there to test the idea and not to be picked.

Ruled out: battle (A sword fight does not suit a calm, aspirational walk-through of a flat, and it has no cutoff to end a wandering turn, so the tactics option took the third slot.)

## Pick

**Open Day Tour.** Option 1 is the only one that keeps the creator's main wish: walking glowing points that show off the flat, ending at a portal. It is gentle for first-time headset users, and its turn cutoff makes it end on its own.

Said to the creator: The hazards can be themed as red 'energy bill' circles, but the engine shows only circles and checkpoint labels, so the bill words cannot be written on the hazards themselves. Each checkpoint label shows for about 2 s, so room features should be short. The route keeps 0.6 m clear at each edge of the 6 x 5 m floor, so please confirm that furniture and onlookers stay outside it.

## Prototype decisions

1. **Look.** Real flat visible through the headset, with only the oak floor changed. Soft white and pale gold daylight tones. Each checkpoint is a glowing warm-gold ring. The two hazards are flat red circles. The portal is a tall pale-blue arch. Slow floating light motes as scenery. No flashing.

2. **Story beats (intro card, 3 sentences).** 'Welcome home. Follow the glowing points through your future flat. Keep out of the red circles: they are the energy bills you will not be paying.' Checkpoint labels carry the rest, as feature lines or story lines, with no action verbs. The intro card is the only place the hazards are named, because hazard circles carry no label.

3. **Route (metres from centre, 5 stops plus portal, all inside x +-2.4 and z +-1.9).**
- P1 'Sunlit kitchen island' (-1.8, -1.3)
- P2 'Room for a table of eight' (0.2, -1.5), 2.0 m from P1
- P3 'Garden light through the balcony doors' (1.9, -0.6), 1.9 m
- P4 'A calm reading corner' (1.2, 1.3), 2.0 m
- P5 'Space for the whole family' (-0.6, 1.4), 1.8 m
- Portal (-1.9, 0.3), 1.7 m
- Hazard 1 at (1.25, 0.2), beside leg P3 to P4, about 1.0 m from both stops
- Hazard 2 at (-1.0, 0.6), beside leg P5 to portal, about 0.9 m from P5 and the portal
- The route is a gentle loop with no 180 degree turn. The next glow is always visible. Each hazard leaves a lane wider than 1.2 m.

4. **Flow (180 s match, one walker at a time).**
- 0:00-0:20 intro card, look around, nothing threatens, nothing to do. A walker who is unsteady may start seated and stand when ready.
- 0:20-1:30 walker A, turn clock 70 s. P1 is close and the first hazard only appears after P3. A full walk takes about 20 to 40 s, so the 70 s cutoff is slack for looking around.
- 1:30-1:40 handover. A steps to the safe wall and B steps in.
- 1:40-2:50 walker B, same 70 s cutoff.
- 2:50-3:00 results for both walkers.

5. **Rules the player reads.** Walk into the glowing points in order. Stay out of the red circles: touching one sends you back to the last point you reached. Step into the blue portal to finish. Each turn ends by itself after 70 seconds.

6. **Scoring.** Points for each checkpoint reached, a time bonus for finishing through the portal, nothing taken away for a hazard beyond the walk back. Better result: more checkpoints, then the faster time. Ties on both are shown as a tie. If the clock ends a turn, the score counts the checkpoints reached. Friends on their own copy can use the leaderboard.

7. **End.** Portal or the 70 s cutoff ends the turn. After the second turn the results screen shows both walkers, then the game ends on its own.

8. **Safety.** Usable floor is 4.8 x 3.8 m after the 0.6 m edge clearance. Keep a 1.2 m clear lane. Spectators and the other buyer stand outside the route along a wall. Check the real flat for furniture, boxes and cables on the route before each open day.

9. **Playtest questions.** Do first-time buyers read the first label before moving? Do they understand the red circles from the intro card alone? Is 70 s too long or too short for a slow walker? Does the handover feel quick enough for a queue?

Said to the creator: 1) Hazards are plain red circles and cannot carry text, so 'high energy bills' appears only on the intro card, which tells buyers what the red circles mean. 2) Your 70 s cutoff is built as the run clock, so each walker's turn ends by itself. Two turns fit the 3 minute session: 20 s intro, 70 s turn, 10 s handover, 70 s turn, 10 s results.

## Build plan

1. Genre runner, Quest mixed reality, floor 6 x 5 m, usable x -2.4 to 2.4 and z -1.9 to 1.9. Solo, 1 walker at once, walkers take turns.
2. Plan: units 5, hazards 2, time_limit_s 70 (one turn, not the match), turn_limit_s null, players_at_once 1.
3. Start mark at (-0.2, -0.2), 1.9 m from P1, P1 in plain view. No hazard is near the start path before P2.
4. Checkpoints in order, each a warm-gold ring with its label (feature lines, no action verbs): P1 'Sunlit kitchen island' (-1.8, -1.3); P2 'Room for a table of eight' (0.2, -1.5), 2.0 m from P1; P3 'Garden light through the balcony doors' (1.9, -0.6), 1.9 m; P4 'A calm reading corner' (1.2, 1.3), 2.0 m; P5 'Space for the whole family' (-0.6, 1.4), 1.8 m. All legs are inside 1.2 to 4 m.
5. Portal: tall pale-blue arch at (-1.9, 0.3), 1.7 m from P5. Route is a loop with no 180 degree turn. Total route about 9.5 m.
6. Hazards: flat red circles, radius 0.45 m, no label. H1 (1.25, 0.2), 1.0 m from P3 and 1.1 m from P4. H2 (-1.0, 0.6), 0.9 m from P5 and 1.0 m from the portal. Edge to stop gap is at least 0.44 m, above the 0.4 m minimum. Each hazard sits close to its leg, so the walker steers around it on the open side (more than 1.2 m wide). Touching one sends the walker back to the last point reached.
7. Intro card, 2 sentences: 'Welcome home: follow the glowing points through your future flat. Keep out of the red circles, they are the energy bills you will not be paying.' This is the only place the hazards are named.
8. Match 180 s: 0:00-0:20 intro card, nothing threatens, walker may start seated. 0:20-1:30 walker A, 70 s turn clock. 1:30-1:40 handover to the safe wall. 1:40-2:50 walker B, 70 s clock. 2:50-3:00 results for both, then the game ends on its own.
9. Timing: a clean walk is about 10 to 20 s at 0.5 to 1 m/s plus detours, so the 70 s clock only cuts off walkers who wander. The score at cutoff counts. Last card for a cutoff reads kindly, for example 'A lovely look around. You reached 3 of 5 points.'
10. Scoring, as the engine does it: 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal. Rules text says exactly this. The better result is the higher score, and equal scores show as a tie.
11. Look: real flat visible, only the oak floor restyled, soft white and pale gold, slow floating light motes as scenery, no flashing. Checkpoint tone and 2 s label are the only arrival effects. No voice or music.
12. Safety: 0.6 m edge clearance kept, 1.2 m clear lane, spectators and the waiting buyer stand along a wall outside the route. Staff check for furniture, boxes and cables before each open day.

Said to the creator: 1. Scoring differs from the prototype: the engine takes 25 points off for every hazard hit and gives a bonus at the portal, but it has no separate time bonus. So the rules say the higher score wins, and the player is told hits cost 25 points, not 'nothing taken away'. 2. I shortened the intro card to 2 sentences (first-time headset users read less) and kept the energy bills line; also the hazards sit nearly on their legs, not beside them, so walkers steer around on the open side, and a clean walk is nearer 10 to 20 s than 20 to 40 s.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":2,"time_limit_s":70,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options chosen from more shapes, differing in genre, goal structure and time: rv-options-list-more-than-you-keep; Close first checkpoint and no hazard before point 2: sp-players-first-time-vr; One walker at a time, couples take turns, safe edge clearance: sp-gentle-first-time-public-mr-defaults; Per-turn cutoff of 70 s inside a 180 s session: none; Indoor steady default lighting with light, airy colours: un-default-lighting; Story kept to checkpoint labels, no dialogue: cs-npc-dialogue-wish; Tactics option uses 3 boards, 1 guard and a 3.5 s beat: none; Walking route within floor limits of 6 x 5 m with 0.6 m edges: none

**Prototype:** 5 checkpoints, 2 hazards, gaps about 1.7 to 2.0 m inside floor limits: Engine limits; 20 s calm start with no hazards, first stop close, first hazard after P3: pt-flow-mr-first-time; One walker at a time, turn-taking for couples, clear lane and spectators at the wall: sp-gentle-first-time-public-mr-defaults; Labels are feature lines with no impossible actions: st-label-safe-verbs; Story lives on the intro card and checkpoint labels, no characters talking: cs-npc-dialogue-wish; Wide gentle loop, open sightlines, soft daylight colours: pu-calm-tour-route; Order of events: intro, easy start, hazards on later legs, portal, results: pt-flow-runner-2min; 70 s run clock ends turns of walkers who wander, with a checkpoint-count tie rule: Engine limits; Hazard circles named only on the intro card and 180 s split into phases: none

**Build:** 5 checkpoints spaced 1.8 to 2.0 m on the 4.8 x 3.8 m usable floor: gn-runner-checkpoints-by-size; Spacing, hazard gap and lane checked against the engine limits: Engine limits; time_limit_s 70 as one turn, match 180 s from the phases, turn_limit_s null: cs-time-limit-range; Story only on the intro card and checkpoint labels, no talking characters: cs-npc-dialogue-wish; Close first checkpoint in view, no hazard before P2, intro card cut to 2 sentences: sp-players-first-time-vr; Score at cutoff counts and a kind time-out line on the last card: rv-race-not-finished; Winner decided by engine score, tie shown as a tie: rv-furthest-at-cutoff; Few checkpoints for a small room, replay comes from taking turns: cs-too-many-checkpoints-small
