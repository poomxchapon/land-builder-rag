## Options

### 1. Glowing Friends Straight Walk
- **Genre:** runner
- **Pitch:** A straight walk along the long side of the playroom. Three glowing friends stand beside the route, and the last leg leads to a magic door. There are no hazards, so there is nothing to be sent back from.
- **Core loop:** Walk to the first friend and read its label, walk to the second friend, which is the rest stop, then the third, then step through the door. The route has 3 stops about 1.2 m apart in one line, then the portal 1.2 m further on, and no turns. The stops sit at x -1.9, -0.7 and 0.5, and the portal at 1.7. The route is about 3.6 m in all. A real chair stands outside the floor at stop 2, and its label invites a rest. The helper walks beside or just behind the child, outside the 1.2 m lane, on the side away from any drip stand. There is no time limit.
- **Why it fits:** This settles 'follow glowing friends' as looping scenery models beside labelled stops, because characters cannot talk. A straight line gives an unsteady child or one with a drip stand no turns, and the no-hazard route means they can never fail. Each stop carries its own small story instead of adding more stops.

### 2. Lantern Path With One Gentle Wobble
- **Genre:** runner
- **Pitch:** A slow, wide curve across the floor with three friends and a door. One soft hazard circle is a puddle of mist that is never near a stop. Stepping into it simply returns the child to the last friend, who is waiting with a cheer.
- **Core loop:** The child walks a gentle curve of 3 stops and a portal, with one slow turn of well under 90 degrees. They steer around the one hazard and, if they touch it, go back to the previous stop with no penalty and no clock. Nurses or friends watch from a mat outside the floor and call hints. The hazard is kept at least 0.4 m clear of every stop and out of the walking lane where possible, so a drip stand can pass.
- **Why it fits:** This settles 'brave' by adding one small, safe choice of path. The label wording makes being sent back feel like a game rather than failing. It has one more turn than the straight walk, so the creator must weigh that for the unsteadiest children.

### 3. Door Race With the Ward Board
- **Genre:** runner
- **Pitch:** Each child takes a turn on the same route and their finish goes on a shared board that the ward can see. The route runs out to a door and back.
- **Core loop:** The child walks out to 3 stops and back to the portal, with a full 180 degree turn at the far stop. There is no time limit, but the board ranks results.
- **Why it fits:** This option tests the assumption that the game must be private and calm, by adding a race and a leaderboard. It is likely a poor fit, because ranking on time would pressure slow walkers and the out-and-back turn is risky. It is here to be tested, not picked.

Ruled out: battle (The creator wants gentle walking and never failing. A sword fight with health bars and a boss pushes children to swing and dodge, and being hit would feel like failing.); tactics (A chess-piece puzzle played on boards does not get children out of bed and walking to a door, which is the main aim.)

## Pick

**Glowing Friends Straight Walk.** It has no turns, no hazards, a real rest stop and no clock, which fits children who have been in bed for weeks and must feel safe and proud. The helper has a clear place beside the lane.

Said to the creator: 1) Meta sets a minimum age of 10 for Quest, and an adult must supervise, so children aged 5 to 9 cannot officially use the headset. Your main wish of a headset walk fits ages 10 to 14 with you or a nurse beside them. For the younger children, a PC version or being a cheering watcher would work instead. 2) Please try the helper's path and the drip stand's path in the room before play, and place the real chair outside the floor at stop 2, because nothing in the game measures either.

## Prototype decisions

## Prototype: Glowing Friends Straight Walk

**1. Look**
Mixed reality on Quest, with the real playroom visible and only the vinyl floor changed. It is soft and warm, with gentle night-light colours: honey gold, soft teal and lilac. Three glowing friend models stand just beside the route, each with its own looping animation: Pip the glow-fox, Bloom the lantern snail and Nova the star-owl. A shimmering magic door (the portal) stands at the end. There are no hazards, no dark void and no sudden sounds.

**2. Story beats (intro card, 3 sentences)**
"The glowing friends have been waiting for you. Walk slowly past each one to reach the magic door. Rest whenever you like, there is no hurry."
- Stop 1, x -1.9: "Pip the glow-fox is so glad you came."
- Stop 2, x -0.7 (rest stop): "Bloom the lantern snail is resting. A real chair is beside you, so sit if you like."
- Stop 3, x 0.5: "Nova the star-owl will light the way to the door."
- Portal, x 1.7: the magic door, with a gentle glow.

**3. Flow and times**
The route is a straight line at z 0 with 1.2 m between every point: stops at x -1.9, -0.7 and 0.5, then the portal at x 1.7. The route is 3.6 m with no turns. At 0.5 to 1 m/s the walking takes about 4 to 8 seconds in all. Most of a go is looking at the friends and resting, and there is no clock. Each label shows for about 2 s on arrival. The helper walks beside or just behind the child, outside the 1.2 m lane, on the side away from any drip stand. A real chair stands outside the floor at stop 2.

**4. Rules the player reads**
- Walk slowly to each glowing friend in order.
- Step into the magic door at the end.
- Stop and rest whenever you like.

**5. Scoring**
The engine gives 100 points per checkpoint, so 300 for the three stops, plus a bonus at the portal. There are no hazards, so nothing is ever taken away and nobody is sent back. The points are a small "well done", not a contest.

**6. End**
The run ends when the child steps into the portal. Nothing ends it earlier. The helper can stop the game at any time if the child is tired.

**7. Playtest questions**
- Can the helper's path beside the lane, away from the drip stand, be walked comfortably in the real room? Try it before play.
- Is the chair at stop 2 reachable and stable, and does it feel like an invitation rather than a demand?
- Do the labels read easily in about 2 s for a 5-year-old and for a 14-year-old?
- Does the short 3.6 m walk feel like enough encouragement, or does a child want to go again?
- Does the headset feel safe for a child with a drip stand and wheels on vinyl?

Said to the creator: 1) The friends are still scenery that glows and moves in a loop beside the route, so they do not walk with the child around the playroom. The game is one straight 3.6 m line with 3 stops and a magic door, which keeps it free of turns. 2) The engine will show points (100 per stop plus a portal bonus) and cannot hide them. With no hazards nothing is ever lost. The walk is only a few seconds long, so please try the helper's path and the chair in the real room before the first child plays.

## Build plan

1. Genre runner, mixed reality on Quest, solo, 1 player at once. Floor: clear 5 x 4 m vinyl area, 0.6 m kept clear at every edge.
2. plan.units = 3 checkpoints, plan.hazards = 0, plan.time_limit_s = null, plan.turn_limit_s = null.
3. Route: one straight line at z 0, no turns. Stop 1 at x -1.9, stop 2 at x -0.7, stop 3 at x 0.5, portal at x 1.7. Each leg is 1.2 m, so the route is 3.6 m. The walking lane is 1.2 m wide (z -0.6 to 0.6).
4. Intro card (3 sentences): "The glowing friends have been waiting for you. Walk slowly past each one to reach the magic door. Rest whenever you like, there is no hurry."
5. Stop 1 (x -1.9, z 0), label: "Pip the glow-fox is so glad you came." Scenery model Pip at x -1.9, z -0.9, looping animation.
6. Stop 2 (x -0.7, z 0), the rest stop, label: "Bloom the lantern snail is resting. A real chair is beside you, so sit if you like." Scenery model Bloom at x -0.7, z -0.9, looping animation. A real, stable chair stands just outside the play area at about x -0.7, z 1.5, on the helper's side, away from the drip stand. This is the only label that mentions sitting.
7. Stop 3 (x 0.5, z 0), label: "Nova the star-owl will light the way to the door." Scenery model Nova at x 0.5, z -0.9, looping animation.
8. Portal at x 1.7, z 0: the magic door with a gentle glow. Stepping in ends the run.
9. Scenery models sit outside the lane on one side, and the helper uses the other side, so nothing blocks the lane.
10. Helper: walks beside or just behind the child at about z 0.9 to 1.2, outside the lane, on the side away from any drip stand, moving along with the child and never crossing ahead of the next stop. Before play, the helper walks this path in the real room, because the engine cannot measure it.
11. Look: honey gold, soft teal and lilac, warm night-light glow, real room visible, only the floor changed. No dark void, no sudden sounds. Only the engine's short built-in tones play on arrival.
12. Scoring: engine gives 100 per checkpoint (300) plus a portal bonus. No hazards, so nothing is subtracted and nobody is sent back.
13. Rules text for the player: Walk slowly to each glowing friend in order. Step into the magic door at the end. Stop and rest whenever you like.
14. Timing: each label shows about 2 s on arrival. Walking is about 4 to 8 s at 0.5 to 1 m/s, the rest is looking and resting. No clock. The helper can stop the game at any time.
15. Playtest checks: helper path in the room, chair reach and stability on vinyl, label readability for ages 5 and 14, drip stand wheels clear of the lane, whether children want to go again.

Said to the creator: The engine can only walk children between checkpoints in order, so "follow friends around the playroom" is built as a short straight walk of 3.6 m past three still glowing friends, with the labels carrying what the friends would say. The engine also always shows points (100 per stop plus a portal bonus); it cannot hide them, so they appear as a small "well done" and nothing is ever taken away.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner only, with battle and tactics ruled out: [rv-options-list-more-than-you-keep]; Three options that differ on route shape, rest stop and playing with others, with one option that tests the main assumption: [rv-options-list-more-than-you-keep]; Straight route with no turns and content in each stop: [rv-unsteady-fewer-turns]; Rest stop at stop 2 with a real chair outside the floor, and no time limit: [rv-seniors-rest-prompt]; Helper walks outside the lane beside or behind the child, and the route is tried before play: [sp-helper-is-a-spotter-outside-the-route]; Friends as scenery models beside labelled stops, with no dialogue: [cs-npc-dialogue-wish]; Age floor of 10 for Quest told to the creator: [sp-quest-minimum-age-10]; Spacing of 1.2 m with 3 stops plus the portal, which fits the 3.8 m width: none; No hazards or only one soft one, time limit null: [cs-kindergarten]; Default indoor lighting for a steady-lit playroom: [un-default-lighting]

**Prototype:** Three stops in a straight line with the portal 1.2 m further, 3.6 m in all, no turns: rv-unsteady-fewer-turns; Spacing 1.2 m and stop positions inside the floor limits: Engine limit: runner floor, 3 to 6 checkpoints, spacing; Friends are still looping scenery models beside the stops, with the story in labels and a short intro card: cs-npc-dialogue-wish; Labels are story lines using no hand or speech verbs; 'sit' appears only at stop 2, which has the real chair: st-label-safe-verbs; Stop 2 is the rest stop, in the middle of the route, with a real chair outside the floor: rv-seniors-rest-prompt; Helper walks beside or just behind the child, outside the lane, away from the drip stand; creator told to try the path: sp-helper-is-a-spotter-outside-the-route; No hazards, so being sent back never happens and the child cannot fail: cs-kindergarten; Time limit null and turn limit null, because nothing may cut a child off: Engine limit: plan.time_limit_s and turn_limit_s; Three stops only, with a short intro and simple route for first-time VR children: th-first-vr-short-round-simplicity; Gentle, cute friends with no scares or sudden sounds, slow pace: cs-gentle-family-ghost-market-walk; Score shown as the engine computes it (300 plus portal bonus, no deductions), stated honestly: Engine limit: runner scoring; One child plays at a time with a nurse or play specialist beside them: none

**Build:** 3 checkpoints, 1.2 m apart in a straight line, portal 1.2 m further on: [gn-runner-checkpoints-by-size]; Straight line with no turns for unsteady walkers and drip stands, richness put into each stop: [rv-unsteady-fewer-turns]; Friends as looping scenery models beside labelled stops, story on intro card and labels: [cs-npc-dialogue-wish]; Helper walks outside the lane on the side away from the drip stand, try the path before play: [sp-helper-is-a-spotter-outside-the-route]; Stop 2 is the rest stop with a real chair outside the area, only that label says sit, no time limit: [rv-seniors-rest-prompt]; No hazards, no time limit, gentle friendly animals, no sudden sounds, staff outside the route: [cs-kindergarten]; Cute, slow, wonder-focused look with no frightening imagery: [cs-gentle-family-ghost-market-walk]; Coordinates within x -1.9 to 1.9 and z -1.4 to 1.4, lane 1.2 m, labels 2 s, engine scoring and portal end, sound only built-in tones: engine limits
