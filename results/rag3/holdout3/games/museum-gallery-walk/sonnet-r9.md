## Options

### 1. Frozen Valley Crossing
- **Genre:** runner
- **Pitch:** Visitors walk a winding path of six glowing markers across the real gallery floor, each one a stop in an Ice Age valley. Mammoth and sabre-tooth models stand beside the route, not on it. Cracking-ice circles send walkers back a step. The last leg ends at a shimmering portal on the queue side.
- **Core loop:** Walk to the next glowing marker, read its one-fact label, steer around the ice-crack circles, repeat until the portal. At 300 s play stops and a gentle thank-you card appears instead of 'game over'.
- **Why it fits:** It is the walk the museum asked for. It settles 'danger zones' as a few cracking-ice circles and 'next marker' as a learning order of facts. The route is a gentle zigzag of about 2.5 m legs that fits the 6.8 x 4.8 m usable floor. It has no score or ranking, in line with the creator's wish.

### 2. Family Guide Walk
- **Genre:** runner
- **Pitch:** A shorter walk of four markers on a loop that hugs the long wall where the queue stands. The ice-crack circles sit in the middle of the floor. The wearer walks while a parent or sibling on the safe wall side calls out directions, and the steward stays beside the wearer.
- **Core loop:** The wearer walks marker to marker, and the watching family calls 'left around the crack!' The wearer reaches the portal near the family, then the next child steps in. A 300 s cutoff ends the turn gently.
- **Why it fits:** It settles 'parents queuing' as active helpers rather than passive watchers. Spectators see only bodies, so the family's voices become the shared experience. The route differs from option 1 in shape (a loop along the wall) and in how others take part (a coach who calls hints).

### 3. Bishop on the Ice Sheet
- **Genre:** tactics
- **Pitch:** The visitor plays a chess bishop crossing a frozen lake. Squares of ice are laid out on the real floor, and each board has glinting targets to capture in order. Cracked squares and slow-moving guards add danger.
- **Core loop:** Pick a square to move the bishop, capture the targets in order, and avoid guards and cracked ice. Each board is a new puzzle, and the same boards are given to every visitor.
- **Why it fits:** This is the option that tests the assumption that visitors must walk marker to marker. It settles 'danger zones' as moving guards and cracked squares. It is not meant to be picked, because it drops the creator's main wish of walking the real room from marker to marker, and its clock and hit penalties run against a gentle ending.

Ruled out: battle (The creator wants visitors to walk the room avoiding danger zones, not swing a sword at a boss. A battle also keeps a clock that counts up and posts scores, against 'no scores'.)

## Pick

**Frozen Valley Crossing.** It is the only option that fully delivers the walk from glowing marker to glowing marker, with wonder and a little danger, for children 7 to 12 within a 5 minute turn. It keeps the queue's view simple, with the portal as the moment the crowd can cheer.

Said to the creator: Two points. First, a full walk of this route takes well under a minute, so the 5 minutes covers fitting the headset and looking around at the models. The game stops at 300 s with a thank-you, but most visitors will finish earlier at the portal. Second, people at the entrance screen and in the queue see only bodies walking, not the virtual ice, so I put the portal on the queue side as the moment they can cheer, and there is no score or leaderboard.

## Prototype decisions

1. Look
- Mixed reality through the Quest, so the real carpet and walls stay visible and only the floor is changed. Frosted blue-white glow on the floor, pale aurora tint, soft indoor-lit snow.
- Checkpoints are glowing ice-blue markers. Cracking-ice circles are dark blue with white fracture lines. The portal is a shimmering pale-gold ring.
- Mammoth and sabre-tooth models stand beside the route, never on it. Keep all models at least 1.2 m from the lane.
- Key art prompt: a family seen through a headset in an empty gallery, real room visible, a glowing marker and a cracked-ice circle on the carpet, a large mammoth model beside the path, cool soft light, no text, logos or interface.

2. Story (intro card, 3 sentences, no characters to talk to)
The valley is frozen, and the ice is waking up. Walk marker to marker and learn who lived here. Go around the cracks and reach the shimmering portal.

3. Route (metres from floor centre, x then z, queue side at +x)
- Start near the entry corner, about (-3.4, -2.4).
- C1 (-3.0, -1.6): label 'Woolly mammoths grew coats two layers thick.'
- C2 (-1.6, 0.4), 2.44 m from C1: 'See the sabre-tooth: its teeth were as long as a hand.'
- C3 (-0.2, -1.6), 2.44 m: 'Cave bears slept the cold months away.'
- C4 (1.2, 0.4), 2.44 m: 'Visit the great mammoth: it weighed as much as four cars.' This is the key moment, at two thirds of the route, so slow walkers still meet it.
- C5 (2.0, -1.8), 2.34 m: 'Woolly rhinos used their horns to sweep away snow.'
- C6 (3.0, 0.4), 2.42 m: 'Cross the last ice: the valley is almost behind you.'
- Portal (3.2, 2.0), 1.61 m from C6, on the queue side. It continues the same direction, so no extra turn.
- Route length about 13.7 m. At 0.5 to 1 m/s that is roughly 15 to 30 s of walking; the rest of the 5 minutes is reading, looking at the models and steering round cracks.

4. Hazards (4 ice-crack circles, radius 0.45 m, each 0.85 m or more from every stop)
- H1 (-2.0, -0.9) beside the line of leg 1, a gentle first one.
- H2 (0.4, -0.5) on the line of leg 3, so the walker steps around it.
- H3 (2.3, -0.6) on the line of leg 5.
- H4 (2.6, 1.3) beside the last leg, so the finish needs one more careful step.
- Density rises from leg 1 to leg 5, then the last leg is calm.

5. Flow with times
- 0:00 steward fits the headset, intro card.
- 0:20 walk to C1 and C2, learn that cracks send you back.
- 1:00 to 2:00 C3 and C4, the mammoth moment.
- 2:00 to 3:30 C5 and C6, denser cracks, time to look around.
- Most visitors reach the portal by about 3:30. The portal card says well done.
- 5:00 at the latest, play stops.

6. Rules the player reads
- Walk to the glowing markers in order.
- Keep out of the ice cracks. If you step in one, you are sent back.
- Walk slowly. There is no need to run.
- Reach the portal to finish.

7. Scoring
- The engine counts 100 per marker, minus 25 per crack, plus a bonus at the portal. The creator wants no scores, so the design shows no score or leaderboard to visitors or on the queue screen. The queue screen shows the visitor's view and the current label only.

8. End
- At the portal: a warm 'Well done, explorer' card.
- At 300 s: play stops and a card reads 'Thank you for crossing the frozen valley. The ice will be waiting when you come back.' It does not say game over. The steward then walks the visitor out. Visitors who are still mid-route are told kindly how far they got.

9. Playtest questions
- Do children 7 to 12 read each label before walking on?
- Do they step round the cracks or hurry through?
- Is a crack sent-back annoying or fun for the youngest?
- Do the mammoth and the sabre-tooth models draw the eye without blocking the lane?
- Can a parent stand beside the route without being on it?
- Does anyone reach 300 s, and does the thank-you card feel kind?

Said to the creator: The engine still counts points (100 per marker, minus 25 per crack, plus a portal bonus). Because you want no scores, this design shows none and the queue screen shows only the visitor's view, so please check that your setup can hide the score. Also, the real route is only about 14 m, so most visitors will finish well before 300 s; the 5 minutes mostly goes on reading and looking, and the thank-you card is a safety net.

## Build plan

1. Game: genre runner, solo, 1 walker at once, Quest mixed reality, real room visible. Time limit 300 s. No turn limit.
2. Floor: gallery 8 x 6 m. Centre-of-stop range x -3.4 to 3.4, z -2.4 to 2.4 (6.8 x 4.8 m usable, small class: 3 to 6 stops, 1.2 to 4 m apart). Queue side is +x. Lane 1.2 m wide. Steward calibrates the floor centre before each visitor.
3. Checkpoints (6, in order, x then z): C1 (-3.0,-1.6); C2 (-1.6,0.4); C3 (-0.2,-1.6); C4 (1.2,0.4); C5 (2.0,-1.8); C6 (3.0,0.4). Portal (3.2,2.0). Player start about (-3.4,-2.4), not a stop.
4. Leg lengths from the coordinates: C1-C2 2.44 m, C2-C3 2.44, C3-C4 2.44, C4-C5 2.34, C5-C6 2.42, C6-portal 1.61. All inside 1.2 to 4 m. Route C1 to portal 13.7 m, about 14.6 m with the start walk. At 0.5 to 1 m/s that is about 15 to 30 s of walking. The rest of the 5 minutes is looking and reading.
5. Turns: the path zigzags, and the last leg continues the same direction to the portal, so it is not a back-track.
6. Hazards (4 ice-crack circles, radius 0.45 m, centre at least 0.85 m from every stop): H1 (-2.0,-0.9) nearest stop C1 at 1.22 m; H2 (0.4,-0.5) nearest C4 at 1.20 m; H3 (2.3,-0.6) nearest C6 at 1.22 m; H4 (2.6,1.3) nearest portal at 0.92 m and C6 at 0.99 m. Note H4 is on the last leg, so the last leg is not fully calm: it needs one careful step to the right of the circle (about 0.35 m of free floor beside it before the edge margin). Keep it as the final small test.
7. Key moment: C4 is stop 4 of 6, at two thirds of the route, so slow walkers still meet the great mammoth.
8. Labels (engine shows each about 2 s, so keep short): C1 'Mammoths wore coats two layers thick.' C2 'Sabre-tooth teeth were as long as a hand.' C3 'Cave bears slept through the cold months.' C4 'The great mammoth weighed as much as four cars.' C5 'Woolly rhinos swept snow with their horns.' C6 'Last ice! The valley is almost behind you.' Steward may read each aloud for the youngest.
9. Scenery (animated models loop all the time, no effect on arrival): great mammoth at (0.2, 2.0), footprint radius 0.6 m or less, 1.89 m from C4 and farther from the rest of the lane. Sabre-tooth at (-3.1, 1.2), footprint radius 0.45 m or less, 1.69 m from leg C1-C2. Both keep at least 1.2 m clear of the lane edge line. Nothing else stands on the route.
10. Look: frosted blue-white floor glow, pale aurora tint, soft indoor-lit snow. Checkpoints glowing ice-blue. Cracks dark blue with white fracture lines. Portal pale-gold shimmering ring.
11. Intro card (3 sentences): 'The valley is frozen, and the ice is waking up. Walk marker to marker and learn who lived here. Go around the cracks and reach the shimmering portal.' No characters to talk to.
12. Rules shown to the player: Walk to the glowing markers in order. Keep out of the ice cracks; if you step in one you are sent back. Walk slowly, there is no need to run. Reach the portal to finish. Play stops after 5 minutes.
13. Scoring: the engine counts 100 per marker, minus 25 per crack, plus a portal bonus. Nothing of this is shown to visitors or on the queue screen. The queue screen shows only the visitor's view and the current label.
14. End: at the portal a warm 'Well done, explorer' card. At 300 s play stops and the card reads 'Thank you for crossing the frozen valley. The ice will be waiting when you come back.' No 'game over' wording. The steward tells a mid-route visitor kindly how far they got and walks them out.
15. Flow: 0:00 headset fitted and intro card; 0:20 C1 and C2; 1:00 to 2:00 C3 and C4; 2:00 to 3:30 C5 and C6; most reach the portal by about 3:30; 5:00 play stops.
16. Playtest: do children read each label in its 2 s; do they step round cracks; is the send-back fun for the youngest; can a parent stand beside the route clear of the lane; does anyone reach 300 s and does the card feel kind.

Said to the creator: 1. The engine shows each marker label for only about 2 seconds, which is short for a 7 year old, so I trimmed the six labels to shorter lines with the same facts and suggest the steward reads them aloud if needed. 2. The engine still counts points internally (100 per marker, minus 25 per crack), but the design shows no score or leaderboard anywhere, as you wanted. Also, crack H4 sits on the last leg, so that leg needs one careful step rather than being fully calm.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options kept from a longer list, one breaking the walking assumption: rv-options-list-more-than-you-keep; Runner picked with portal and key moment on the queue side: un-hidden-assumption-spectators-see; Markers in learning order with models beside the route and one-fact labels: cs-museum-dinosaurs; Story carried by the intro card and labels, no talking characters: cs-npc-dialogue-wish; Calm, no jump-scare pacing for children: un-audience-feelings-set-family-pace; Gentle danger through circles and theme, not chases: sp-create-mr-scares-without-provoking-a; Indoor steady light, so default lighting with a cold ice look: un-default-lighting; Legs about 2.5 m, 4 to 6 stops within the 6.8 x 4.8 m usable floor: runner on this floor limit; 300 s cutoff with a gentle end card, no ranking: creator facts

**Prototype:** Six markers in a zigzag with legs of about 2.4 m inside x +/-3.4 and z +/-2.4: Engine limits; Four ice-crack circles at least 0.85 m from every stop, denser mid-route, calm last leg: pt-flow-runner-5min; Labels are one fact each, in learning order, or an arrival verb (see, visit, cross): st-label-safe-verbs; Animal models stand beside the route as scenery, not on it: cs-museum-dinosaurs; Story told on the intro card and labels, no talking characters: cs-npc-dialogue-wish; Key moment (great mammoth) at checkpoint 4 of 6, and a kind time-out card: rv-race-not-finished; Gentle danger: cracks only, no scares, walking pace, steward and queue as watchers: cs-gentle-family-ghost-market-walk; Key art prompt describes one real frame through the headset and ends with no text, logos or interface: cs-key-art-ui-text; Time-out at 300 s with a thank-you card instead of game over; no visible score: none

**Build:** Six checkpoints and leg spacing 1.61 to 2.44 m on the 6.8 x 4.8 m usable floor: gn-runner-checkpoints-by-size; Hazard centres at least 0.85 m from every stop, lane 1.2 m, models 1.2 m clear of the lane: Engine limits (runner); Time limit 300 s, taken from the 5 minute session: cs-time-limit-range; Story only on the intro card and marker labels, models are still scenery: cs-npc-dialogue-wish; Great mammoth at C4, two thirds along the route, and a kind time-out card with steward walking visitors out: rv-race-not-finished; Labels shortened because the engine shows them for about 2 s: Engine limits (runner); No score or leaderboard shown, engine score kept hidden: none
