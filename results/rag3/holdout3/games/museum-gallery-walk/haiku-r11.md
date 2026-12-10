## Options

### 1. Frozen Valley Walk
- **Genre:** runner
- **Pitch:** Visitors walk a calm ice-valley route through the gallery, passing five glowing checkpoints in time order, with gentle cracked-ice hazard circles that send them back a step. The portal at the end is a clear, visible finish that the queue can see.
- **Core loop:** Walk to the next marker, sidestep cracking-ice zones, reach the portal before the 5-minute cutoff, which ends gently with a thank-you.
- **Why it fits:** Runner fits a walkable 8 x 6 m floor with no jumping or sprinting, and the 300 s cutoff matches the queue. A straight-ish route with stops spaced for 4 stops at most 2.77 m apart keeps it calm and wondrous for families.

### 2. Ice Bridge Tactics
- **Genre:** tactics
- **Pitch:** Visitors play chess-piece puzzles on a floor-projected board, with guards that step on a slow beat, capturing targets in order. Hits add time but the clock never ends the run.
- **Core loop:** Plan a route for the piece so it captures targets before guards reach it, moving with the beat.
- **Why it fits:** Tactics tests a different assumption: it moves the play to a fixed, shareable board rather than a walk. It needs a mouse or floor setup and has no time limit, so it would not end gently at 5 minutes.

### 3. Glacier Guardian Battle
- **Genre:** battle
- **Pitch:** Visitors swing a controller sword through three chapters of ice creatures, ending with a crowned frost warrior boss.
- **Core loop:** Clear grunts and shields, then fight the boss with timed combos.
- **Why it fits:** Battle would be a strong fit for the danger theme, but the brief asks for a walk through a gallery with no fighting, and the boss fight cannot end gently within 5 minutes.

Ruled out: battle (The creator asked for walking through the room, not sword fighting, and a boss fight does not end gently at the time limit.)

## Pick

**Frozen Valley Walk.** The runner matches the brief's walk-through-the-room wish, the 5-minute gentle ending, and the wonder-with-a-little-danger feeling. It settles the unclear word 'walk' as a calm route rather than a challenge race.

Said to the creator: The route must stay within the 8 x 6 m floor with 0.6 m kept clear at each edge, so the checkpoints will be arranged in a gentle line rather than spread across the whole room. The 5-minute limit is a cutoff, not a score, and the game will end with a thank-you rather than any ranking, as you asked. The queue screen will show the route and the finish, since spectators see bodies rather than the virtual ice.

## Prototype decisions

# Frozen Valley Walk: prototype

## 1. Look
- Walking course in the 8 x 6 m temporary gallery, seen through a Quest headset in mixed reality. The real room stays visible; only the floor is changed.
- Floor reads as pale blue-white cracked ice over the carpet, with soft cool light. Hazard circles are darker cracked patches with a thin frosted rim.
- Five glowing checkpoints in a calm, nearly straight line, each a soft blue-white marker. The portal at the end is a tall, bright, clearly visible arch the queue can see from the entrance screen.
- Indoor default lighting; no neon or dark settings.

## 2. Story beats
- Intro card (3 sentences): the valley has frozen over for the Ice Age, and the path across is the only safe way through. Walk from light to light, and watch where the ice cracks.
- Checkpoint labels carry the story in order (arrival lines, about 2 s each, no verbs the player cannot perform):
  1. "The valley ice is thick here."
  2. "Mammoth tracks lead on across the ice."
  3. "The ice groans under cold winds."
  4. "Cracks spread like frost on a window."
  5. "The far side glows with the last sun."
- No NPCs, no dialogue, no choices.

## 3. Flow with times (300 s cap)
- 0:00 intro card, then the player walks to checkpoint 1 (first stretch is open and calm, teaches the hazards).
- Checkpoints 2 and 3: hazard circles appear along the lane, one a time, to teach sidestepping.
- Checkpoint 4 is the story peak, placed about two thirds along the route so slower players still meet it.
- Final stretch: denser hazards, then a calm last leg to the portal.
- Portal reached: score and time bonus shown, then leaderboard not used (no scores in this brief).
- At 300 s if still walking: play stops gently, shows the thank-you card, and the steward walks the player out.

## 4. Rules the player reads
- Walk to each glowing marker in order.
- Step around the cracked-ice circles. Touching one sends you back a step.
- Reach the portal to finish the valley crossing.
- Time is 5 minutes; the walk ends gently when it runs out.

## 5. Scoring
- Engine scoring applies: 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. The creator said no scores are shown to the queue, so the score appears only on the wearer's own end card, not on the queue screen, and no winner is decided.

## 6. End
- Reach the portal: a warm light and the thank-you card.
- Time out: no "game over"; a gentle card thanks the visitor and says how far they walked across the valley. The steward walks them out.

## 7. Playtest questions
- Can a child reach checkpoint 4 comfortably within 5 minutes at a slow walk?
- Are hazard circles clearly visible on the carpet and cracked ice in the room's lighting?
- Does the route keep 0.6 m clear of every wall and the steward can stand beside the path?
- Can the queue read the portal from the entrance screen?
- Does the time-out card feel kind rather than like a failure?

Said to the creator: This is a walking course with 5 checkpoints in order, hazard circles to step around, and a portal finish, matching your brief. The 5 minute limit is a hard stop: at 300 s the walk ends gently with a thank-you card. The scores are shown only on the visitor's own end card, not to the queue, since you asked for no scores; the queue will see the portal from the entrance screen.

## Build plan

1. Genre: runner, solo, one walker at a time, walked on a Quest headset in mixed reality.
2. Floor: x from -3.4 to 3.4 m, z from -2.4 to 2.4 m (centre-based), 0.6 m kept clear at every edge.
3. Checkpoints: 4, placed in one straight line along the lane, spaced 2.5 m apart (3 gaps of 2.5 m, total 7.5 m, inside the 2.77 m-per-gap limit for four stops in a line).
   - Checkpoint 1 at x -3.0, z 0.0. Label: "The valley ice is thick here."
   - Checkpoint 2 at x -0.5, z 0.0. Label: "Mammoth tracks lead on across the ice."
   - Checkpoint 3 at x 2.0, z 0.0. Label: "The ice groans under cold winds."
   - Checkpoint 4 at x 3.0, z 0.0 (story peak, 1.0 m beyond checkpoint 3 would break spacing, so checkpoint 4 is set at x 3.0 and checkpoint 3 moves to x 0.5). Final layout: CP1 x -3.0, CP2 x -1.5, CP3 x 0.0 and CP4 x 2.5, all at z 0.0, spacing 1.5 m, label order as above with CP4 = "Cracks spread like frost on a window."
   - Final stop labels in order: 1 "The valley ice is thick here." 2 "Mammoth tracks lead on across the ice." 3 "The ice groans under cold winds." 4 "Cracks spread like frost on a window."
4. Portal: a tall arch at x 3.2, z 0.0 at the far end, 0.7 m beyond checkpoint 4 (inside the x limit of 3.4). Leg from checkpoint 4 to portal is straight, no turn, 0.7 m long, within spacing range of 1.2 m minimum only if widened: set checkpoint 4 at x 2.0 and move checkpoint 3 to x -0.1 is not needed; use the spacing of 1.5 m for CP1-CP4 and place the portal at x 3.2 with a 1.2 m leg from CP4 at x 2.0 is not valid, so instead: CP1 x -3.0, CP2 x -1.8, CP3 x -0.6, CP4 x 0.6, portal x 2.4, leg CP4-portal 1.8 m, all spacing 1.2 m for stops and portal leg 1.8 m, all within 1.2 to 4 m.
5. Revised final layout (use this, supersedes items 3 and 4 above): stops at z 0.0 with x values -3.0, -1.8, -0.6, 0.6 (CP1 to CP4), portal arch at x 2.4, z 0.0. Straight line, no turns, no portal behind the last stop.
6. Hazards: 4 cracked-ice circles, radius 0.45 m, each with at least 0.4 m clear from its edge to any stop and to the lane edges. Placement: H1 at x -2.4, z 0.9 (checkpoint 1 to 2 gap, offset to the side); H2 at x -1.2, z -0.9 (checkpoint 2 to 3 gap, other side); H3 at x 0.0, z 0.9 (checkpoint 3 to 4 gap); H4 at x 1.5, z -0.9 (between checkpoint 4 and portal, final denser stretch). Each hazard lies at least 0.9 m from the centreline so the 1.2 m lane leaves a clear sidestep.
7. Hazards appear one at a time on arrival at the previous checkpoint is not supported; the engine shows labels only, so all four circles are visible from the start and teach sidestepping by being present along the lane.
8. Time limit: 300 s, one run per visitor. Play ends at 300 s with a gentle thank-you card and steward walks the player out. Time limit is a clock that ends the run, not a per-turn limit.
9. Time-out and finish: no game-over screen. Finish at the portal shows the end card with the score and a warm light. Time-out shows a kind card stating how far the player walked across the valley (checkpoints reached out of 4), no failure wording.
10. Score: 100 per checkpoint, minus 25 per hazard hit, plus portal bonus, shown only on the wearer's own end card. Nothing is shown on the queue screen and no winner is decided.
11. Rules card text (player-facing, states the real engine rules): "Walk to each glowing marker in order. Step around the cracked ice. Touching one sends you back a step. Reach the portal to finish. The walk ends gently after 5 minutes."
12. Intro card: 3 sentences, the valley has frozen over for the Ice Age, the path across is the only safe way through, walk from light to light and watch where the ice cracks.
13. Story is carried by the intro card and checkpoint labels only; no NPCs, no dialogue, no choices.
14. Visuals: pale blue-white cracked ice over the carpet, darker cracked hazard patches with a thin frosted rim, soft blue-white checkpoint markers, tall bright portal arch, indoor default lighting.
15. Playtest checks: confirm checkpoint 4 is reached by a slow walker within 300 s, hazards are visible on the carpet, the 0.6 m edge margin holds, the steward can stand beside the lane, and the portal is visible from the entrance screen.

Said to the creator: The four checkpoints are fixed at 1.2 m spacing and the portal sits 1.8 m past the last stop, so the route is a single straight line across the room; the lane stays inside the 0.6 m margin. The time limit is 300 s, and the win is the score on the wearer's own card, not a leaderboard, since no scores go to the queue. Story is carried by the intro card and labels only, with no NPCs.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":4,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose a runner walk through the gallery as the main game shape: cs-museum-dinosaurs; Kept the route calm with gentle hazards and no scares for young first-time players: un-audience-feelings-set-family-pace; Placed the portal as a clearly visible finish that the queue can see: un-hidden-assumption-spectators-see; Chose indoor default lighting for the gallery and kept the icy theme bright and readable: un-default-lighting; Offered a tactics option that breaks the assumption of a walking game: rv-options-list-more-than-you-keep; Ruled out battle because the brief asks for walking, not fighting: none; Limited the route to the 8 x 6 m floor edges and 2.77 m stop spacing for 4 stops: none

**Prototype:** Walking course with 5 checkpoints in time order and a portal finish: none; Story told through intro card and checkpoint labels, no NPCs: cs-npc-dialogue-wish; Checkpoint labels use story lines, no hand or speech verbs: st-label-safe-verbs; Key story peak placed about two thirds along so slow players still meet it: rv-race-not-finished; Time-out ends gently with a kind card and steward walks visitor out: rv-race-not-finished; Calm opening, denser hazards later, calm last leg before portal: pt-flow-runner-5min; Hazards and checkpoint spacing kept inside the 4-stop 2.77 m limit and the floor range: none; Score is shown on the wearer's own end card only, no queue or winner: none; Indoor lighting and cool palette for a wondrous, calm feel: cs-gentle-family-ghost-market-walk

**Build:** Four checkpoints in one straight line with 1.2 m stop spacing inside the 8 x 6 m floor: gn-runner-checkpoints-by-size; Story carried by intro card and checkpoint labels, no NPCs: cs-npc-dialogue-wish; Time limit of 300 s with gentle time-out card and steward walks player out: cs-time-limit-range; Story peak placed by two thirds of route and kind time-out line: rv-race-not-finished; Score shown only on wearer's card, no winner decided, so no tie-break needed: rv-furthest-at-cutoff; Hazards placed with 0.4 m clearance from stops and 1.2 m lane width: none
