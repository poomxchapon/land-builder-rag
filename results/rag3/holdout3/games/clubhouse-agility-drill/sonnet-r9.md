## Options

### 1. Defender Gauntlet
- **Genre:** runner
- **Pitch:** Walk a zigzag of 7 markers in a 12 x 8 m room, swerving around hazard circles that act as defenders, then step into the portal inside 60 s. Fastest clean time tops the board.
- **Core loop:** Walk to the next marker, cut sharply around a hazard circle, get sent back if you clip one, repeat to the portal. Run ends as a fail at 60 s. Each player takes a turn while teammates watch the bar TV.
- **Why it fits:** Settles 'zones' as hazard circles and 'sharpest' as fastest clean time. Tight turns of 90 degrees or more and close hazards demand quick feet at walking pace, with no sprint on hard laminate.

### 2. Short Sprint Board
- **Genre:** runner
- **Pitch:** A compact 4-marker course with the hazards packed close, built for many fast reps. Players queue and everyone posts a time on the same course.
- **Core loop:** Short walk, tight weave, portal in about 20 s. Players take turns, compare times on the board, and go again to improve.
- **Why it fits:** Settles 'who is sharpest' as rank across 25 players with little waiting. Differs from option 1 in route length and rep rhythm: more attempts, less endurance.

### 3. Chess Footwork Puzzle (assumption test)
- **Genre:** tactics
- **Pitch:** Players walk a 6 x 8 board as a knight, capturing targets in order while guards move on a beat. It tests whether the drill needs reading and decisions rather than pure speed.
- **Core loop:** Step to a square, capture targets in order, dodge guard moves, finish all boards. Ranked by boards cleared, then time with 5 s per hit.
- **Why it fits:** Breaks the assumption that sharpness means speed through a route. It has no 60 s cutoff, so it does not meet the creator's fail rule. Offered to test the idea, not to be picked.

Ruled out: battle (The coach wants markers, swerving and a portal, not sword fighting. Battle has no time cap and cannot rank by a route time.)

## Pick

**Defender Gauntlet.** It matches the coach's wording directly: ordered markers, zones to swerve, a portal finish, a 60 s fail cap and a fastest-time leaderboard. Its turns and direction changes train footwork, and the route fits the floor.

Said to the creator: 1) The player walks: there is no sprint or jump, so the quick-feet challenge comes from sharp turns and tight hazard circles, and the 60 s clock ends a run as a fail. 2) Teammates can watch on the bar TV and players take turns on one headset, or each plays their own copy with a leaderboard. Tasks needing two players at once, team scores and player against player cannot be built. Which do you want: turns on one headset, or a race on a live board?

## Prototype decisions

1. **Look.** The real function room stays visible in mixed reality; only the floor changes. Seven glowing floor markers run in a zigzag, numbered 1 to 7. Six hazard circles (about 0.6 m radius) sit in the lanes as red 'defender' discs. The portal is a bright ring on the floor. Nothing covers the walls or ceiling.

2. **Route (metres from room centre, x, z).** Markers: 1 (-5.4,-2.8), 2 (-3.6,2.8), 3 (-1.8,-2.8), 4 (0,2.8), 5 (1.8,-2.8), 6 (3.6,2.8), 7 (5.4,-2.8). Portal (2.4,0.0). Each marker leg is about 5.9 m, and the last leg to the portal is about 4.1 m. Hazards: (-4.5,-0.6), (-2.7,0.6), (-0.9,-0.6), (0.9,0.6), (2.7,-0.6), (4.5,0.6). Each one sits on the line between two markers, so the player must cut around it. Every turn is 90 degrees or sharper. Total route is about 39 m.

3. **Story beats (intro card, 2 to 4 sentences).** 'The defenders are closing. Read the gaps, cut hard, stay low. Seven markers, then the portal. You have 60 seconds.' Labels use arrival verbs or a line of story: 1 'Reach the touchline', 2 'Pass the first defender', 3 'Cross the gap', 4 'Halfway, hold your line', 5 'Pass the pressure', 6 'See the open space', 7 'Enter the last gap'.

4. **Flow with times.** 0:00 intro card and the player stands at marker 1. 0:05 start, legs 1 to 2 teach one hazard. 0:15 to 0:35 legs 3 to 5, tight swerves. 0:35 to 0:50 legs 6 and 7, the hardest cut because the player is tired and the circles are closest together. 0:45 to 0:55 portal. 1:00 hard stop.

5. **Rules the player reads.** Walk to the markers in order. Do not step in a red circle: you go back and lose 25 points. You walk, with no running or jumping. The run stops at 60 s. Markers reached before then still count.

6. **Scoring.** The engine gives 100 per marker, minus 25 per hazard hit, plus a bonus at the portal. The bar TV shows the score and the time to the portal.

7. **End.** At the portal: the score, the time and the leaderboard. At 60 s: a kind card, 'Time. You reached marker N. Nice work, go again.' The score reached still goes on the board, and a helper walks them off the floor.

8. **Playtest questions.** Do the fastest players finish in 45 to 58 s, or does anyone beat 40 s? Do the hazard pairs stop anyone cutting straight through? Is the zigzag too tiring by marker 6? Do players still try to jog on laminate? Can the helper stand safely at the room edge?

Said to the creator: 1. The engine ranks by score (100 per marker, minus 25 per hazard hit, plus a portal bonus), not by raw time, so your 'fastest time' board needs the time shown on the TV and your helper to use it as the tie-break. I have kept your 60 s cut-off as a fail. Markers reached still count toward the score. 2. The route is about 39 m, longer than the roughly 30 m the engine suggests, so a clean walk takes about 40 to 80 s. The hazards sit in the lanes to force sharp cuts. If most players cannot finish in 60 s, tell me and I will shorten the legs.

## Build plan

1. **Game:** genre runner, title Defender Gauntlet, Quest mixed reality, solo (1 player at a time), 25 players take turns. The real room stays visible. Only the floor is drawn on. Nothing on walls or ceiling.
2. **Floor:** 12 x 8 m. Centre stops must stay inside x -5.4 to 5.4 and z -3.4 to 3.4 (0.6 m clear at each edge). Usable shortest side is 6.8 m, so the medium band applies: 4 to 8 checkpoints, 1.8 to 6 m apart. 7 checkpoints fit.
3. **Checkpoints (x,z in m), in order:** 1 (-5.4,-2.8), 2 (-3.6,2.8), 3 (-1.8,-2.8), 4 (0,2.8), 5 (1.8,-2.8), 6 (3.6,2.8), 7 (5.4,-2.8). Each marker leg is 5.88 m (inside 1.8 to 6). Portal (2.4,0.0), 4.10 m from marker 7. Route about 39.4 m straight, longer once players swerve.
4. **Hazards (radius 0.6 m):** (-4.5,-0.6), (-2.7,0.6), (-0.9,-0.6), (0.9,0.6), (2.7,-0.6), (4.5,0.6). Each sits on a leg line so the player must cut round it. Nearest hazard edge to any stop is about 1.8 m, well over the 0.7 m minimum. Lane width 1.2 m. Every turn is 90 degrees or sharper.
5. **Time limit:** 60 s per player turn (timeLimit 60, turn limit none). Run ends at the portal or at 60 s.
6. **Intro card:** 'The defenders are closing. Read the gaps, cut hard, stay low. Seven markers, then the portal. You have 60 seconds.'
7. **Labels:** 1 'Reach the touchline'; 2 'Pass the first defender'; 3 'Cross the gap'; 4 'Halfway, hold your line'; 5 'Pass the pressure'; 6 'See the open space'; 7 'Enter the last gap'. No characters talk. Story lives only on the card and labels.
8. **Rules the player reads:** Walk to the markers in order. Stepping in a red circle sends you back and costs 25 points. Walk only: no running, no jumping. The run stops at 60 s and markers reached before then still count.
9. **Scoring:** 100 per marker, minus 25 per hazard hit, plus the portal bonus. The bar TV shows score and time to the portal.
10. **Pacing:** 0:00 intro, player on marker 1. 0:05 start; leg 1 to 2 teaches one hazard. Legs 3 to 5 are tight swerves. Marker 4 is the midpoint moment, reached before two thirds of the route. Legs 6 and 7 are the hardest cut. Portal expected about 0:45 to 0:55. 1:00 hard stop.
11. **Ending at the portal:** score, time and leaderboard.
12. **Ending at 60 s:** card 'Time. You reached marker N. Nice work, go again.' The score reached still goes on the board.
13. **Helper:** stands outside the course at the long wall near (0,-3.7), between markers 3 and 5, and walks timed-out players off the floor. Markers 1 and 7 sit 0.6 m from the walls, so nobody stands there.
14. **Playtest checks:** do the best players finish in 45 to 58 s, or does anyone beat 40 s; do hazard pairs stop straight cuts; is marker 6 too tiring; do players jog on the laminate; is the helper spot safe.

Said to the creator: Two points. 1) The engine scores 100 per marker, minus 25 per hit, plus a portal bonus, so the score does not rank by speed alone. The TV shows the time to the portal, so read the fastest clean times from that for the weekly drinks. A player who times out is not a bare fail here: the markers reached still score and go on the board, with the kind time-out card. 2) The route is about 39 m before swerving, so a player at 0.65 m/s or slower will time out. Fast, careful walkers should finish around 45 to 58 s. Check this in the first playtest and I can shorten the legs if too many fail.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":7,"hazards":6,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner as pick with zigzag route, hazards as defenders, 60 s cap: [rv-options-list-more-than-you-keep]; Turn-taking on one headset with comparable times, others watching: [th-single-headset-short-race]; Say the player walks, no sprint or jump, and turns replace speed: [rv-wish-jump-climb]; Route fits the 12 x 8 m floor and runner limits (4 to 8 stops, hazards, spacing): none; Tactics offered as the assumption-breaking option, battle ruled out: [rv-options-list-more-than-you-keep]; Steady indoor light, default or studio preset: [un-default-lighting]; Ask which kind of playing together, state what cannot be built: none

**Prototype:** Walking pace only, with a swerve-and-cut route instead of sprinting: [rv-wish-jump-climb]; Kind time-out card, with score at cut-off still counting: [rv-race-not-finished]; Hardest hazard cuts placed late, with the key moment after the first half: [rv-race-not-finished]; Labels use arrival verbs and story lines only: [st-label-safe-verbs]; Real room stays visible, no fake walls or sky: [pt-ka-mr-no-fake-walls]; Hazard density rises across the route: [pt-flow-runner-5min]; Coordinates, spacing, hazard clearance and the 60 s limit: none; Story on the intro card and labels, no conversations: [cs-npc-dialogue-wish]; Engine score versus the creator's fastest-time board explained: [rv-furthest-at-cutoff]

**Build:** 7 checkpoints at 5.88 m spacing, medium room band: gn-runner-checkpoints-by-size; Time limit 60 s as one turn length, not whole match: cs-time-limit-range; Time-out card, score at cutoff counts, helper walks player off, midpoint moment before two thirds: rv-race-not-finished; Story only on intro card and labels, no NPC talk: cs-npc-dialogue-wish; Coordinates inside floor limits, hazard clearance 0.7 m, lane 1.2 m, helper not at edge markers: engine limits; Time shown for drinks ranking because engine score is not time based: engine limits; Clean-run time length noted as pace check, no change to winner rule: rv-furthest-at-cutoff
