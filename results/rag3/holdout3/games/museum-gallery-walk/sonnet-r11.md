## Options

### 1. Frozen Valley Crossing
- **Genre:** runner
- **Pitch:** Visitors cross the gallery as an ice-age valley. They walk 5 glowing markers in a zigzag: a mammoth herd, a saber-tooth ledge, a cave-painting wall, a thawing river and the ice gate. 6 cracking-ice circles send them back to the last marker. The portal stands by the entrance side of the floor, so the queue sees the finish.
- **Core loop:** Walk to the next marker, read a one-fact label, steer round the ice cracks, repeat, then step through the portal. At 300 s play stops and a thank-you ending shows.
- **Why it fits:** It settles 'danger zones' as cracking ice, a little danger without any chase. It also settles 'five minutes' as a hard cutoff with a gentle end. The legs are short and the lane is wide for ages 7 to 12.

### 2. Mammoth Trail Loop
- **Genre:** runner
- **Pitch:** A calm learning walk in a ring around the room. 6 markers follow the order of the ice age: grass plains, mammoth, cave bear, hunters' camp, glacier, thaw. 4 thin-ice patches sit between stops. The portal sits back near the start, where the steward and the next family wait.
- **Core loop:** Walk the ring marker by marker, with a fact on each label. Dodge a few ice patches, then step into the portal beside the queue. There is no clock, and the steward ends the turn if the queue grows.
- **Why it fits:** It settles 'experience, not scores' as a learning order instead of a challenge. A loop route and no clock make it differ from the first option on route shape and time. It suits a wonder-led, calmer visit.

### 3. The Single Ice Bridge
- **Genre:** runner
- **Pitch:** This one breaks the 'use the whole floor' assumption. It uses only the far half of the room with 3 markers and a dense field of 10 cracked-ice circles. The near half stays clear for the steward, parents and the queue. The portal is at the end of the bridge.
- **Core loop:** Pick a careful line through the ice field to each of 3 markers, restart from the last marker on a crack, and reach the portal. The 300 s cutoff ends the turn gently.
- **Why it fits:** It settles 'danger' as the main challenge instead of a story tour, with a tighter and safer play space. It is a test of the assumption that the whole room should be walked, and it is not meant to be picked.

Ruled out: battle (The creator wants visitors to walk from one marker to the next, not swing a sword at enemies and a boss.); tactics (The creator wants visitors to walk the real room, not move a chess piece on a 6 x 8 board.)

## Pick

**Frozen Valley Crossing.** It gives the walk from one glowing marker to the next across the real room, with wonder from the labels and scenery and a little danger from cracking ice. The 300 s cutoff matches the queue, and the portal on the entrance side gives the queue a finish to watch.

Said to the creator: Two things to know. First, the queue sees only bodies walking and reacting, not the virtual ice. The portal by the entrance side is where they will see the finish, so tell me where the queue stands. Second, the game still adds points at each checkpoint and ends at 300 s. You asked for no scores and a gentle thank-you, so I will keep points out of the intro and write the thank-you into the intro and final label wording.

## Prototype decisions

1. Look. The real room stays visible and only the carpet is changed. Pale blue frost glow marks each of the 5 markers. Hazards are 6 flat cracking-ice circles (0.45 m radius), drawn as thin white-blue crack marks on solid ground, never as holes, so feet stay visible. The lane between them stays bare. Big still models stand beside the route, not on it: a mammoth herd, a saber-tooth on a ledge, a painted cave wall, a thaw stream and an ice arch. The portal is a cold blue ring at the entrance side so the queue sees the finish.

2. Layout (metres from centre, x -3.4 to 3.4, z -2.4 to 2.4). Marker 1 Mammoth herd (-3.0,-1.8). Marker 2 Saber-tooth ledge (-1.0,1.2), 3.61 m from 1. Marker 3 Cave-painting wall (0.0,-1.6), 2.97 m. Marker 4 Thawing river (1.4,1.2), 3.13 m. Marker 5 Ice gate (3.0,-1.2), 2.88 m. Portal (3.0,1.8), 3.0 m from marker 5. Total route about 15.6 m, 5 direction changes in the zigzag. Every leg is between 1.2 and 4 m.

3. Story on the intro card (3 sentences): The great ice is cracking. Cross the valley from the herd to the ice gate. Follow the glow and step round the cracks. Labels (facts or story lines, no actions the visitor cannot do): 1 'A mammoth herd crossed here, 12,000 years ago.' 2 'Saber-tooth cats watched from high ledges.' 3 'People painted animals on cave walls.' 4 'Spring thaw made rivers where ice had been.' 5 'Beyond the gate, the ice age ends.'

4. Flow with times. 0 to 20 s: steward fits the headset, intro card. Leg 1 to 2 teaches cracks with 1 hazard. Leg 2 to 3 has 1, leg 3 to 4 has 1, so the first legs stay readable. Leg 4 to 5 (the thawing river, the key moment, reached before two thirds of the route time) has 1, and the last leg to the ice gate and portal has 2, the densest part. A clean walk at 0.5 to 1 m/s takes about 16 to 31 s of walking, so a typical visit is 2 to 4 minutes with looking around. At 300 s play stops.

5. Rules the player reads. Walk to the glowing markers in order. Stay out of the cracking ice: if you touch it you go back to the last marker you reached. Step into the portal to finish. The visit ends after 5 minutes.

6. Scoring and end. The engine counts 100 per marker, minus 25 per crack touched, plus a portal bonus. This is kept as quiet background and is not shown as a goal or a leaderboard on the queue screen. The end card is the same warm thank-you for finishers and for time-out: 'Thank you for crossing the frozen valley.' A time-out card adds 'You got as far as marker N. The steward will walk you out.' No 'game over'.

7. Playtest questions. Do children aged 7 to 12 notice and step round the cracks without running? Is the 0.15 m clearance beside a crack easy for a child to judge? Does the queue understand the story from the screen? Do slow visitors finish before 300 s? Does the steward have clear room beside each marker?

Said to the creator: 1) You said no scores, but the engine always counts points (100 per marker, minus 25 per crack, plus a portal bonus). I keep them out of sight and show only the story and finish on the queue screen. 2) The route is about 15.6 m, so most visitors finish in well under 5 minutes; 300 s works as a gentle safety cutoff with a thank-you card, not a real time pressure.

## Build plan

1. Game: genre runner, title Frozen Valley Crossing, solo, 1 visitor walking at once, Quest mixed reality, real room visible. Floor 8 m by 6 m, centres within x -3.4 to 3.4 and z -2.4 to 2.4.
2. Plan numbers: units 5, hazards 6, time_limit_s 300, turn_limit_s null, players_at_once 1.
3. Checkpoints in order (x,z in metres): 1 Mammoth herd (-3.0,-1.8). 2 Saber-tooth ledge (-1.0,1.2), 3.61 m from 1. 3 Cave-painting wall (0.0,-1.6), 2.97 m. 4 Thawing river (1.4,1.2), 3.13 m. 5 Ice gate (3.0,-1.2), 2.88 m. Portal (3.0,1.8), 3.0 m from 5. Route about 15.6 m, every leg between 1.2 and 4 m, 5 direction changes.
4. Hazards: 6 cracking-ice circles, radius 0.45 m, each at least 0.85 m from any stop. H1 (-2.3,-0.1) on leg 1-2. H2 (-0.8,-0.3) on leg 2-3. H3 (0.4,0.0) on leg 3-4. H4 (1.9,-0.2) on leg 4-5. H5 (3.2,-0.2) and H6 (2.8,0.9) on the last leg to the portal, staggered so the visitor steps round each in turn. Lane width 1.2 m, so every hazard leaves a free side wider than the lane needs. A hit sends the visitor back to the last marker reached.
5. Look: pale blue frost glow on each marker. Hazards are flat white-blue crack marks on solid ground, never holes. Lane stays bare. Still scenery beside the route, not on it: mammoth herd near marker 1, saber-tooth on a ledge near 2, painted cave wall near 3, thaw stream near 4, ice arch near 5. Portal is a cold blue ring at the entrance side (3.0,1.8).
6. Intro card (3 sentences): The great ice is cracking. Cross the valley from the herd to the ice gate. Follow the glow and step round the cracks.
7. Checkpoint labels (shown about 2 s): 1 A mammoth herd crossed here, 12,000 years ago. 2 Saber-tooth cats watched from high ledges. 3 People painted animals on cave walls. 4 Spring thaw made rivers where ice had been. 5 Beyond the gate, the ice age ends.
8. Rules the player reads: Walk to the glowing markers in order. Stay out of the cracking ice: if you touch it you go back to the last marker you reached. Step into the portal to finish. The visit ends after 5 minutes.
9. Hazard density by leg: 1, 1, 1, 1, then 2 on the last leg, so the last stretch is the busiest. The key moment, the thawing river (marker 4), is reached at about 12.7 m of the 15.6 m route, so slow visitors meet it before time runs out. Check this against the two-thirds rule: marker 4 is at 9.7 m, which is 62 percent of the route.
10. Time: play stops at 300 s. A clean walk at 0.5 to 1 m/s is about 16 to 31 s, a typical visit 2 to 4 minutes with looking around.
11. End cards: finish card and time-out card both open with 'Thank you for crossing the frozen valley.' Time-out adds 'The steward will walk you out.' No 'game over' wording anywhere.
12. Scoring: engine counts 100 per marker, minus 25 per hazard hit, plus a portal bonus. It is not written in the rules or on any card and is not offered as a goal. No leaderboard is set up.
13. Steward: keep 0.6 m clear edge margin, so no marker sits in a corner and the steward has room beside each stop.

Said to the creator: 1. The engine always counts a score (100 per marker, minus 25 per crack touched, plus a portal bonus) and it cannot be turned off, so it runs quietly in the background. I left it out of the rules and cards and set up no leaderboard, so nothing on the queue screen presents it as a goal. 2. The end cards use fixed wording, because the engine cannot be relied on to fill in 'marker N': both the finish and the time-out say 'Thank you for crossing the frozen valley', and the time-out adds 'The steward will walk you out.' Also, marker labels show for only about 2 seconds, so each is kept to one short fact.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":6,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre for all three options, with battle and tactics ruled out: [rv-options-list-more-than-you-keep]; Third option breaks the whole-floor assumption and is not to be picked: [rv-options-list-more-than-you-keep]; Portal on the entrance side and a note that spectators see only bodies: [un-hidden-assumption-spectators-see]; Story told by short one-fact labels in learning order, with scenery beside the route and no NPC talk: [cs-museum-dinosaurs]; No dialogue, so story sits on the intro and labels: [cs-npc-dialogue-wish]; Gentle hazards and no chase or sudden scares for children 7 to 12: [un-audience-feelings-set-family-pace]; Indoor steady light, so the default lighting suits the ice theme with no conflict: [un-default-lighting]; Cutoff of 300 s, 3 to 6 stops, at most 12 hazards, and spacing inside the floor: Engine limits: runner on this floor; One walker at a time with a steward beside: Facts of this brief: solo, 1 walking

**Prototype:** Labels are one fact or story line, no hand or body verbs: st-label-safe-verbs; Story lives on a 3-sentence intro card and the order of labels, models are still scenery beside the route: cs-npc-dialogue-wish; Checkpoint order follows a learning order with big models beside the route and one fact each: cs-museum-dinosaurs; Kind time-out line and key moment (thawing river) placed before two thirds of the route: rv-race-not-finished; Hazards as flat crack marks, bare lane, 0.45 m radius, no floor that looks like a drop: sp-floor-art-keeps-feet-visible; Hazard density rises, one per leg then two on the last leg: pt-flow-runner-5min; Coordinates, 5 markers, 6 hazards, spacing 1.2 to 4 m, floor margins: engine limits; 300 s cutoff with a gentle ending, one wearer, no leaderboard shown: none

**Build:** 5 checkpoints and 6 hazards, spacing 1.2 to 4 m, hazards 0.85 m or more from every stop: gn-runner-checkpoints-by-size; time limit 300 s, written in seconds, matching the 5 minute session: cs-time-limit-range; time-out ends with a kind thank-you line and the steward walking them out, no game over: rv-race-not-finished; key moment at marker 4, before two thirds of the route: rv-race-not-finished; story told by intro card and checkpoint labels, scenery models stand beside the route, no talking characters: cs-npc-dialogue-wish; hazard positions, lane width, coordinate bounds, score kept in background, generic end text: none; floor limits x/z range, 0.4 m hazard-to-stop clearance, 1.2 m lane, label shown about 2 s: none
