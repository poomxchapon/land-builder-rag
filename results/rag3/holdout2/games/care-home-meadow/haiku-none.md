## Options

### 1. Gentle Stepping Stones
- **Genre:** runner
- **Pitch:** A slow walk across the common room from one glowing flower to the next. Each flower lights up as it is reached. Puddles of light ripple on the floor as hazard circles; touching one gently sends the walker back to the last flower, with a soft chime and no penalty beyond starting that stretch again. The path ends at a shining doorway of light.
- **Core loop:** Walk to a flower, see it bloom, step around the puddles, reach the next flower, repeat until the doorway of light opens.
- **Why it fits:** Runner matches the walk-through-checkpoints request directly, and mixed reality lets residents keep sight of the room, their handrails and their carer. Checkpoints give a natural pace with no time limit, and setbacks are a gentle return rather than failure.

### 2. Meadow Lantern Walk
- **Genre:** runner
- **Pitch:** Residents follow a trail of small lantern-flowers across a quiet meadow projected onto the room. Hazard circles look like dew pools; stepping into one dims the nearest lantern and returns the walker to the previous lantern, where it brightens again. The journey closes at a glowing archway.
- **Core loop:** Light a lantern by reaching it, avoid dew pools, progress to the next lantern, and finish at the archway.
- **Why it fits:** Same runner structure with a softer, more magical theme. The dimming-and-brightening return feels calm rather than punishing, which suits the peaceful and safe feelings the residents should have.

### 3. Blossom Bridge Puzzle
- **Genre:** tactics
- **Pitch:** A chess-style puzzle on a 6 by 8 board of flower tiles where guards move on a beat. The resident steps a piece across the board to reach a glowing doorway.
- **Core loop:** Plan a move, watch the guards step on the beat, move the piece, and reach the doorway.
- **Why it fits:** Tactics would add a thinking challenge, but it does not involve walking across the room, which is the core of the request. It is included only to show the alternative was considered.

Ruled out: battle (Sword combat with a fixed boss is not calm or peaceful and would not suit residents with walking frames or the goal of a gentle, magical experience.); tactics (A board puzzle does not use walking across the floor, so it misses the core physical activity the care home wants.)

## Pick

**Gentle Stepping Stones.** Gentle Stepping Stones is a runner, which is the only genre that involves physically walking the room in mixed reality on a real floor. Its checkpoint-and-return structure matches the request for slow, sequential flower visits, puddles that send residents back, and a doorway of light at the end. Because nothing cuts the player off, the pace can stay as slow as each resident needs.

Said to the creator: Runner is the best fit: residents will walk the room with the headset on in mixed reality, moving from flower to flower with puddles that send them back and a doorway of light at the end, with no time limit. Keep the handrails and the carer close, and check the floor is clear of trip hazards before each session. The design uses no competition, so residents watching on the TV will see a peaceful journey, not a race.

## Prototype decisions

# Gentle Stepping Stones: Prototype Decisions

1. **Look**
   - Mixed reality on Quest, passthrough so the common room, handrails and carer stay visible.
   - Glowing flowers placed on the floor as soft warm-coloured discs, about 0.6 m across, with gentle pulsing light.
   - Puddles are shimmering pale-blue light ripples on the floor, about 0.8 m across, drifting slowly.
   - The final doorway is a tall, soft white-gold arch at the far wall of the 4 by 5 m floor.

2. **Story beats**
   - Beat 1: A single flower glows near the start. The walker is invited to step toward it.
   - Beat 2: Each flower reached blooms into a larger, brighter flower with a soft tone.
   - Beat 3: Light puddles ripple across the floor between flowers, a gentle hint rather than a threat.
   - Beat 4: After the last flower, the shining doorway of light opens with a warm chime and stays open.

3. **The flow, with times**
   - 0:00 to 0:15: Welcome and calibration. Carer confirms the walker is ready and handrails are in reach.
   - 0:15 onward: Walker crosses the room flower by flower. Each stretch is untimed; a typical crossing takes about 10 minutes.
   - Per flower: the flower blooms in about 1.5 s with a soft chime. Walker then moves to the next flower.
   - On a puddle touch: a soft chime plays, the walker is gently returned to the last flower over about 2 s, and that stretch restarts.
   - Ending: the doorway opens over about 3 s, a gentle fanfare plays, then the scene holds with no cutoff.

4. **The rules the player reads**
   - Walk to the next glowing flower at your own pace.
   - Step around the light puddles.
   - If you touch a puddle, you return to the last flower. There is no penalty.
   - Take as long as you like. Nothing will end the walk early.

5. **Scoring**
   - No score, no lives, no ranking. Progress is shown only as flowers bloomed out of the total.
   - No leaderboard is used. Watchers on the TV see the same live view, with no winners or losers.

6. **What happens at the end**
   - The doorway of light opens and stays open.
   - A calm closing message appears: well done, and the walk is complete.
   - No automatic timeout. The carer decides when to remove the headset.

7. **Playtest questions**
   - Are the flowers easy to see and reach for walkers using frames?
   - Do puddle returns feel gentle, or do they cause frustration or distress?
   - Is the floor size and spacing right for a 4 by 5 m room with handrails?
   - Does the carer have a clear, easy way to pause or stop at any time?
   - Do residents find the chimes and light calming, and is anyone overstimulated?
   - Does the whole group on the TV stay engaged and feel included?

**Plan numbers:** 8 flowers (units), 6 hazard puddles, no time limit, no turn limit, 1 player at once.

Said to the creator: I've set up Gentle Stepping Stones as a slow, untimed walk: 8 glowing flowers, 6 gentle puddles that return the walker to the last flower with no penalty, and a doorway of light at the end that stays open. There's no time limit, no turn limit, and one walker at a time with their carer beside them, so nothing cuts anyone off. The room stays visible through passthrough, and the TV shows the same view with no scores or winners. Please test the spacing and handrail reach with a resident using a frame before the first session.

## Build plan

1. Genre: runner. Device: Quest mixed reality (passthrough) with keyboard fallback on PC.
2. Play area: 4 m by 5 m floor; handrails along one wall kept visible; doorway at far wall.
3. Checkpoints (units): 8 glowing flowers, placed as warm-coloured discs about 0.6 m across with gentle pulsing light.
4. Flower bloom: about 1.5 s, soft chime, grows into a larger brighter flower.
5. Hazards: 6 shimmering pale-blue light puddles, about 0.8 m across, drifting slowly; they are gentle hints, not threats.
6. Puddle touch: soft chime, walker returned to last flower over about 2 s, current stretch restarts; no penalty, no score loss.
7. Time limit: none (time_limit_s null). Turn limit: none (turn_limit_s null).
8. Players at once: 1. Watchers on TV see the same live view; no leaderboard, no ranking.
9. Progress display: flowers bloomed out of 8 only.
10. Welcome/calibration phase: 0:00 to 0:15; carer confirms readiness and handrail reach.
11. Final beat: after flower 8, doorway of light (tall soft white-gold arch) opens over about 3 s with warm chime and gentle fanfare, then stays open.
12. Closing message: calm text saying well done and the walk is complete; no automatic timeout or cutoff.
13. Carer controls: a clear pause and stop control available at all times; carer removes headset when finished.
14. Visual/audio intensity: keep chimes soft and light calm; avoid flashing or sudden motion.
15. Playtest checks: flower visibility for frame users, puddle return gentleness, spacing fit for 4 by 5 m, carer control clarity, overstimulation, TV group engagement.

Said to the creator: The build plan is ready: 8 glowing flowers, 6 gentle puddles, no time or turn limits, one walker at a time, with a pause and stop control for your carer and a soft doorway of light at the end.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
