## Options

### 1. Open-plan tour
- **Genre:** runner
- **Pitch:** Buyers follow glowing points around the empty living area. Four labelled checkpoints show off the windows, the kitchen end, the oak floor and the balcony door, then a portal ends the walk. One hazard circle labelled 'high energy bills' sends the player back to the last checkpoint.
- **Core loop:** Walk to the next checkpoint in order. Touch a hazard and return to the last checkpoint. Reach the portal to finish.
- **Why it fits:** A runner needs no clock, so the route ends on its own within about 3 minutes even if buyers wander. The route fits the 4.8 by 3.8 m safe area inside the 0.6 m edge clearance. The first checkpoint is close and in plain view, with no hazard before checkpoint 2.

### 2. Sunlit loop with a turn clock
- **Genre:** runner
- **Pitch:** The same flat, but the route loops back past the start. Each player's run has a 60 s limit, shown as a countdown, and the points from the checkpoints go on a leaderboard for the open day.
- **Core loop:** Collect checkpoints in order within 60 s. Points add up on the board. A hazard sends the player back and costs time.
- **Why it fits:** It tests whether a visible clock and a score make buyers keen to try again. It differs from the tour on time (a 60 s limit against no clock) and on goal (points against a finish). Scores add pressure, so it is kept as a fallback for a second visit.

### 3. Estate puzzle board
- **Genre:** tactics
- **Pitch:** Buyers move a knight across a 6 by 8 board to capture targets in order while guards move every 3.5 s. The idea is a chess puzzle about the flat's rooms, played on a tablet at the desk.
- **Core loop:** Plan a path with the knight, capture the targets in order, and avoid the guards on each board.
- **Why it fits:** It would test whether a seated puzzle works better than walking, but it drops the walk through the flat that the creator asked for, so it is not picked.

Ruled out: battle (Sword combat and a fixed crowned boss clash with the light, airy and aspirational feel the creator wants for buyers who are often using a headset for the first time.)

## Pick

**Open-plan tour.** The open-plan tour is the only option that keeps the walk through the empty flat. A runner needs no clock, so it ends on its own inside about 3 minutes, and it suits first-time headset users at an open day.

Said to the creator: The floor is 6 by 5 m, but the safe walking area is about 4.8 by 3.8 m because of the 0.6 m edge clearance. The engine runs one walker at a time, so couples take turns, and the 3-minute length covers all their turns together. The only story is on the intro card and the checkpoint labels, since there is no speech or music.

## Prototype decisions

## Prototype: Open-plan tour (runner, solo, MR)

**Look.** Seen through the Quest headset with the real room visible; only the floor is changed. Bright, steady indoor light, soft warm-white and pale oak tones. Glowing checkpoint points are small, clean discs at about floor level, easy to read against the new oak. No neon, no flashing, no dark or night effects. Hazard circles are a muted amber ring, clearly different from the checkpoints but not alarming.

**Story beats.** Intro card (3 sentences): "Welcome to the show flat. Follow the lights to see each room." Checkpoint labels, in order:
1. "Find the big windows." (near the entrance, in plain view, no hazard before checkpoint 2)
2. "See the kitchen end."
3. "Feel the solid oak floor."
4. "Visit the balcony door."
Then the portal: "Step through to finish the tour."

Labels use arrival verbs only (find, see, visit). Nothing asks the player to touch or pick anything up.

**Flow with times (about 180 s total match, one player at a time).**
- 0:00 to 0:20 intro card and a still start. The player looks around, no hazard, no task.
- 0:20 to 0:40 walk straight to checkpoint 1 (the first stop is close and visible).
- 0:40 to 1:10 walk to checkpoint 2 with one hazard pair on the route, kept well clear of the lane.
- 1:10 to 1:30 rest stretch: walk to checkpoint 3 along the open oak floor, no hazards.
- 1:30 to 2:20 walk to checkpoint 4 at the balcony door, with a second hazard placed off the direct line.
- 2:20 to 2:50 leg to the portal, with a gentle turn, then the portal.
- 2:50 to 3:00 results card.

The match is about 180 s, so timing has slack for handover between buyers. Any single run is one turn and is not limited by a clock.

**Layout (metres from centre, inside x -2.4 to 2.4, z -1.9 to 1.9, with 0.6 m edge clearance).** Stops run in a gentle line about 1.8 to 2.0 m apart, kept within the safe area. The route is a single open path with a 1.2 m walking lane, and no stop sits in a corner. Spectators and furniture stay outside the lane, along a safe wall.

**Rules the player reads.** "Walk to each light in order. Touch an amber ring and you return to the last light. Reach the portal to finish." This states what the game does: the engine returns the player to the last checkpoint.

**Scoring.** A point on each checkpoint reached. No time bonus, no leaderboard, no score pressure. The hazard "high energy bills" sends the player back to the last checkpoint and is shown as a gentle, slightly ironic note on the results card, not as a penalty that feels punishing.

**What happens at the end.** Reaching the portal shows the results card (checkpoints seen), then the next buyer takes over. A run also ends on its own if the buyer wanders off the route, because the run is bounded by the four stops and the portal, so the walk always finishes within about 3 minutes.

**Playtest questions.**
1. Did the buyer stand still long enough to look around before the first task?
2. Did the labels make each room feel worth seeing?
3. Did the hazard read as a fun point about bills, or as confusing?
4. Did the buyer stay inside the lane, and did any spectator end up on the route?
5. Did the full walk finish within about 3 minutes?

Said to the creator: This is a walking tour, so buyers walk between checkpoints in order and keep out of hazard circles; there is no jumping, climbing, fighting or shooting. The floor is 4.8 by 3.8 m inside the edge clearance, so the route uses four checkpoints and one player at a time. I kept the first checkpoint close and in plain view, with no hazard before checkpoint 2, and added a still opening so first-time headset users can look around. The 'high energy bills' hazard is shown as a light, ironic note on the results card rather than a harsh penalty, and the labels are arrival lines so nothing asks a buyer to do something the headset cannot do.

## Build plan

1. Genre: runner, solo, one walker at a time, Quest mixed reality on the show flat floor.
2. Floor: usable area x from -2.4 to 2.4 m and z from -1.9 to 1.9 m (0.6 m edge clearance kept).
3. Checkpoints: 4 labelled stops in order, plus the portal. Stop 1 about 2.0 m ahead of spawn in plain view near the entrance, with no hazard before checkpoint 2. Stops run in one gentle straight line 1.8 to 2.0 m apart, none in a corner. Stop 4 is at the balcony door.
4. Stop labels, in order: 'Find the big windows.', 'See the kitchen end.', 'Feel the solid oak floor.', 'Visit the balcony door.'. Portal label: 'Step through to finish the tour.'
5. Hazards: 2 amber rings, about 0.45 m radius, each with at least 0.4 m clear to every stop edge. Hazard 1 sits between stops 2 and 3, beside the straight line. Hazard 2 sits between stops 3 and 4, off the direct line. Label on hazard 1 and its results-card note: 'high energy bills'. Hazard 2 uses the same label.
6. Lane: a single open 1.2 m walking lane along the route. Keep spectators and furniture outside it along a safe wall.
7. Route length: under 20 m total, so the walk finishes well within about 3 minutes. Final leg to the portal has one gentle turn.
8. Timing: intro card 0 to 20 s (2 sentences: 'Welcome to the show flat. Follow the lights to see each room.'), then walk. No clock ends the run: time_limit_s is null, turn_limit_s is null.
9. Scoring: 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, as the engine shows. No time bonus or leaderboard.
10. Results card: checkpoints seen, and a gentle note on any hazard hit.
11. Rules card read by the player: 'Walk to each light in order. Touch an amber ring and you return to the last light. Reach the portal to finish.'
12. Plan values: units 4, hazards 2, time_limit_s null, turn_limit_s null, players_at_once 1.
13. Lighting: steady indoor warm-white and pale oak tones, no flashing, no dark effects.

Said to the creator: The walk is a solo runner with 4 checkpoints, 2 amber hazards and a portal, as you asked. Nothing on a clock ends a run, so a buyer who wanders off route is still brought back to the last light and the walk finishes on its own within about 3 minutes. The engine's score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, and the results card will show that.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick a runner with a walk through the flat and a portal at the end: cs-first-time-vr-expo; First checkpoint close and in plain view; no hazard before checkpoint 2: sp-players-first-time-vr; Story carried by the intro card and checkpoint labels, not by talking characters: cs-npc-dialogue-wish; Steady indoor light matching the show flat: un-default-lighting; Gentle start with no score pressure in the main option: sp-gentle-first-time-public-mr-defaults; Three options chosen from a longer list, differing on genre, goal and time: rv-options-list-more-than-you-keep; Battle ruled out because sword combat clashes with the light, airy tone: none; Route kept within the 180 s match length, with a solo walker and turn handovers: none

**Prototype:** Walk-only route, hazards send player back to last checkpoint, no jump or fight: none; Still 15-20 s opening before first task, no hazards early: pt-flow-mr-first-time; Labels use arrival verbs (find, see, visit), no hand or speech verbs: st-label-safe-verbs; No NPCs; story on intro card and checkpoint labels: cs-npc-dialogue-wish; One player at a time, first step obvious and safe, lane and edge clearance kept, spectators outside route, no scares or score pressure: sp-gentle-first-time-public-mr-defaults; Four checkpoints with a rest stretch at mid-session and hazards in the middle and late acts: pt-flow-runner-8min; Steady indoor light, no neon or flashing: sp-create-mr-scares-without-provoking-a; Stops spaced within engine limits, open sightlines to next checkpoint: pu-calm-tour-route; Key art prompt avoided; no text or UI in the prototype visuals: cs-key-art-ui-text; Stop spacing and lane width fixed to engine limits (1.2 m lane, 0.6 m edge, max 2.04 m between stops in a 4-stop line): none

**Build:** Four checkpoints in one straight line, 1.8 to 2.0 m apart, inside the usable floor: [gn-runner-checkpoints-by-size]; First checkpoint 2 m ahead in plain view, no hazard before checkpoint 2: [sp-players-first-time-vr]; Hazards placed between stops beside the line, with gaps to every stop and none at spawn: [cs-hazard-on-spawn]; Gentle indoor lighting, single 1.2 m lane, spectators kept outside the route, no punishing hazards: [sp-gentle-first-time-public-mr-defaults]; Story carried by the intro card and checkpoint labels, no NPC dialogue: [cs-npc-dialogue-wish]; Small room held to 4 stops, not more: [cs-too-many-checkpoints-small]; Solo, one walker, no clock, route under 20 m: none
