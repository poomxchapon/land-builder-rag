## Options

### 1. Rush Hour Weave
- **Genre:** runner
- **Pitch:** Walk a street course with 8 checkpoints, 7 m apart, ending at a portal. Pothole and opening car door circles send you back. It is a stopwatch run with no cutoff, so a run takes about 26 s clean and a few tries fit easily in a wait.
- **Core loop:** Reach each checkpoint in order with the arrow keys or WASD, steer around 12 hazard circles, get sent back when you clip one, then step through the portal and see your score on the top list.
- **Why it fits:** It settles 'little course' as a medium street of 63 m that feels like weaving through traffic. It is keyboard only, far under 2 minutes, and a clean fast line scores best, so repeat attempts have a point.

### 2. The Long Commute
- **Genre:** runner
- **Pitch:** A long course with 10 checkpoints, 9 m apart (99 m), only 6 widely spaced hazards, and a 120 s limit. A clean run takes about 41 s, so the limit only catches someone who stalls or keeps getting sent back.
- **Core loop:** Keep a steady pace over a long route, avoid the few hazards, and beat the 120 s limit. The run ends at the portal or when time runs out, then the score posts.
- **Why it fits:** It settles 'under 2 minutes' as a hard cap that also resets a run if someone walks away. It suits adults and kids who want a relaxed run, but it is less cheeky and tense than a dense course.

### 3. Pothole Slalom
- **Genre:** runner
- **Pitch:** A tiny, tightly packed course: 4 checkpoints 2.5 m apart and 12 hazard circles crowded between them, with a stopwatch and no cutoff. A run takes about 10 s if clean, so everyone in the queue can watch each try.
- **Core loop:** Thread through the dense hazards in about 10 s, retry straight away, and chase a better score. Each run is a quick, watchable attempt.
- **Why it fits:** It tests the assumption that a course should be a journey. It settles 'dodge things' as the whole game and makes the leaderboard a bragging contest. It is the least like a course, so pick it only if short and punchy is the real wish.

Ruled out: battle (The sword battle needs the mouse to aim and click, and you want keyboard only with no mouse.); tactics (The chess boards are played by clicking squares with the mouse, and you want keyboard only.)

## Pick

**Rush Hour Weave.** It gives a real course with a start, middle and finish, a clean run of about 26 s, and room for 12 hazards to give the traffic-weaving feel, with no cutoff pressure on anyone's first try.

Said to the creator: 1) The top list ranks by score (+100 per checkpoint, -25 per hazard hit, +300 for finishing plus a time bonus), so it rewards clean and fast runs but is not strictly the fastest time. 2) I cannot confirm the tool has a way to wipe the list on the 1st, so check that before you promise the monthly 10 percent off, or note the winner from the list at month end yourself. The obstacles are circles, so I can theme them as potholes and car doors but they will not animate opening.

## Prototype decisions

1. **Look.** A daytime city street seen from above and behind, with a bike lane running ahead. Cyclist-style avatar, bright asphalt, painted lane lines. Six pothole circles (dark patches with cracked edges) and six car-door circles (a parked car with a door swung out). Light is clear midday so hazards read at a glance. Checkpoints are cones and bike-rack markers. The portal is a glowing green arch at the shop door.
2. **Story beats.** Leave the shop and weave down the street back to the shop door. Labels are short and promise only things that happen on arrival: 1 Cross the bike lane, 2 Pass the bus stop, 3 See the corner cafe, 4 Reach the parked vans, 5 Pass the taxi rank, 6 Enter the crossing, 7 See the shop sign, 8 Reach the last lamp post. Then the portal.
3. **Flow with times.** 8 checkpoints, 7 m apart, portal 7 m after the last one: 63 m, about 26 s clean at 2.4 m/s. 0-7 s: an easy straight with one pothole pair beside the path to teach the hazards (checkpoints 1-2). 7-14 s: car doors alternate left and right (checkpoints 3-4). 14-20 s: the tight zig-zag, the densest hazards (checkpoints 5-6). 20-26 s: two more hazards, then a clear dash to the portal (checkpoints 7-8). Typical first tries take 40-60 s with a few send-backs. A 120 s cap ends any abandoned run so the laptop resets for the next person.
4. **Rules the player reads.** Move with arrow keys or WASD. Reach the 8 checkpoints in order. Touching a pothole or an open car door sends you back and costs 25 points. The portal ends the run. A run also ends after 120 s.
5. **Scoring.** The engine scores 100 per checkpoint, minus 25 per hazard hit, plus 300 at the portal plus a time bonus. A clean fast line scores best. The top list is ranked by this score.
6. **End.** At the portal the run shows the score and the top list, then returns to the start for the next customer. At 120 s the run ends the same way. The list stays visible to people waiting.
7. **Playtest questions.** Do first-time adults finish in under 60 s? Do the car doors read as doors at a glance? Is the zig-zag fair for kids? Does anyone feel a hit unfairly? Does the score order match the fastest-time order often enough for the monthly prize?

Said to the creator: 1) The engine ranks the top list by score (100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the portal), not by raw time alone, so the best time and the top score usually match but can differ if someone hits more hazards; note the time yourself or check the winner by hand on the 1st. 2) I cannot promise a list wipe or the 10 percent discount inside the game, so plan to clear the list and give the discount yourself; I set a 120 s cap so a run left halfway resets on its own.

## Build plan

1. Genre runner on PC, keyboard only (arrow keys or WASD), one player at a time, title Rush Hour Weave.
2. 8 checkpoints, 7 m apart. Start to checkpoint 1 is 7 m and checkpoint 8 to the portal is 7 m. Route is 56 m, about 23 s clean at 2.4 m/s. Plan: units 8, hazards 12, time_limit_s 120, turn_limit_s null, players_at_once 1.
3. Checkpoint labels in order: Cross the bike lane, Pass the bus stop, See the corner cafe, Reach the parked vans, Pass the taxi rank, Enter the crossing, See the shop sign, Reach the last lamp post. Portal is a green arch at the shop door.
4. 12 hazard circles, radius about 0.8 m: 6 potholes and 6 car doors. Legs 1-2: 2 potholes beside the path as a teaching pair. Legs 3-4: 3 car doors alternating left and right. Legs 5-6: the tight zig-zag with 5 hazards (2 potholes, 3 car doors), the densest part, reached about 62 percent along the route. Legs 7-8: 2 hazards, then a clear dash to the portal.
5. Look: daytime street from above and behind, bright asphalt, painted lane lines, cyclist avatar, cones and bike-rack markers as checkpoints.
6. Rules shown to the player (4 lines): Walk with arrow keys or WASD. Touch the 8 cones and racks in order. Potholes and open car doors send you back and cost 25 points. Reach the green portal fast for a bonus; at 120 s the run stops and the score you reached counts.
7. Score is the engine's: 100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the portal. No coins, stars or combos.
8. End: at the portal or at 120 s show the score and the top list, with a kind line on a time-out such as how many stops you reached, then reset to the start for the next customer. The list stays visible.
9. Playtest: first-time adults finish under 60 s, doors read as doors, zig-zag fair for kids, hits feel fair, score order matches time order.

Said to the creator: 1. The route is 56 m, not 63 m: the engine uses the same spacing from the start to checkpoint 1 and from checkpoint 8 to the portal, so a clean run is about 23 s. I kept your 120 s cap, but nearly everyone will finish well before it, so it only resets an abandoned run. If you want the cap to matter, a turn of about 40 s would do it, but only you can change that number.
2. The top list is ranked by the engine's score (checkpoints, minus hits, plus portal and time bonus), not by raw fastest time, so the monthly 10 percent winner would be the top score. A fast run with a hit can rank differently from the quickest run. I also cannot promise a wipe button for the 1st, so please check how the list is cleared before relying on it.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":8,"hazards":12,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Ruled out battle and tactics because they need the mouse; all three options are runners: Engine limits; Kept three shapes that differ in route length, hazard density and whether a cutoff exists: rv-options-list-more-than-you-keep; Runs kept far under 2 minutes with a visible score list for people waiting: pu-busy-booth-two-minute-score-loop; Course length and time estimates from the 2.4 m/s walk speed and 2.5 to 9 m spacing: Engine limits; No difficulty settings promised; one fixed course for everyone: th-flow-no-adaptive-difficulty; Told the creator ranking is by score, and that a monthly wipe is unconfirmed: none

**Prototype:** 8 checkpoints 7 m apart, 63 m, about 26 s clean: pu-busy-booth-two-minute-score-loop; 120 s cap so abandoned runs reset, based on the 2 minute play limit: pu-busy-booth-two-minute-score-loop; Street course theme with named stops in order: cu-fit-runner-routes; Checkpoint labels use arrival verbs only (cross, pass, see, reach, enter): st-label-safe-verbs; Flow: easy straight, first hazard pair, zig-zag, last checkpoint, portal: pt-flow-runner-2min; Hazard density rises then eases before the portal, not flat: pt-flow-runner-5min; Score and keys follow engine runner limits (2.4 m/s, 100/-25/+300): none

**Build:** Kept time limit at 120 s and explained it rarely decides: cs-time-limit-range; Score at time-out counts and a kind last line for unfinished runs: rv-race-not-finished; Densest zig-zag placed by about 62 percent of the route so slow players meet it: rv-race-not-finished; 4 short rules matching the real engine score, no invented collectibles: gn-runner-scoring; Route 56 m with 7 m legs including start and portal legs, 8 checkpoints, 12 hazards, PC keyboard: Engine limits: runner on PC; Told creator the list ranks by score, not fastest time: none
