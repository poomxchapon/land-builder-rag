## Options

**1. Garden Walk (runner, Quest mixed reality)**
- Genre: Walking runner in mixed reality.
- Pitch: A soft garden overlay appears on her real living room floor. She walks from the gate past the longan trees, the clay water jar, the jasmine, the chickens and the wooden swing to a gate of light.
- Core loop: Walk to the next checkpoint. A small bloom and chime confirm it. Hazard circles (a puddle, a crossing chicken) gently return her to the last checkpoint with no penalty.
- Why it fits: Her body moves through the real room, the cleared floor is the path, and the route is the remembered garden. Nothing is timed or counted.

**2. Lantern Duel (battle)**
- Genre: Chaptered sword battle with one fixed boss.
- Pitch: She fights a lantern-lit spirit guardian in a temple courtyard.
- Core loop: Swing at openings, dodge, and advance chapter by chapter.
- Why it fits: It needs quick reflexes and lunging, which clash with her unsteady footing and her wish for calm.

**3. Jasmine Board (tactics)**
- Genre: Chess-piece puzzle on 6 by 8 boards with guards that move on a beat.
- Pitch: She guides one piece across a garden board while guards step to a slow drum.
- Core loop: Plan a move, watch the beat, step through the gap.
- Why it fits: It suits remembering, but it has a right answer and beat pressure. It is seated puzzle work rather than the shared walk she wants.

## Pick

Option 1, Garden Walk. It is the only option that uses her real floor and gives her a walk she can take at her own pace beside her son. The battle and tactics options add pressure and reflexes that work against the calm goal. Hazards stay because the tool requires them, but they are softened into garden details so they teach without scolding.

## Prototype decisions

**Look.** Soft morning-gold light, muted greens, a warm clay tone for the jar, white jasmine. Low, slow camera movement and no sudden sounds. Passthrough stays visible at the room edges so she can see the sofa and window.

**Story beats.** Five beats, one per checkpoint: the gate and longan trees, the clay water jar, the jasmine row, the chickens, the wooden swing. Each beat has one short line of text and one soft ambient sound (water being poured, a rooster far off, a swing creaking).

**Flow with times.**
- 0:00 to 0:30: The gate opens and longan trees appear around her. Checkpoint 1 at 0:25.
- 0:30 to 1:30: Path to the water jar. Checkpoint 2 at 1:10. A puddle hazard near 1:00 returns her to checkpoint 1 if touched.
- 1:30 to 2:30: Jasmine row. Checkpoint 3 at 2:00.
- 2:30 to 3:30: Chickens cross the path. Their circles move slowly, and a chicken that steps onto her circle shifts away instead of sending her back. Checkpoint 4 at 3:20.
- 3:30 to 4:30: Wooden swing. Checkpoint 5 at 4:10. She may sit on the sofa at any point.
- 4:30 to 5:00: The gate of light becomes the portal. Walking into it ends the walk.

Total length is about five minutes.

**Rules the player reads.** Three short lines, shown once on the gate: "Walk slowly." "Touch a puddle and the path brings you back, gently." "Stop whenever you wish." No button or controller is needed. Her son stands beside her and may call a pause.

**Scoring.** None. No counts, no stars, no times shown. The only feedback is a bloom and a chime at each checkpoint.

**What happens at the end.** The portal opens into a soft fade back to the living room. The screen shows one line, "Thank you for walking home," and then fades out. There is no score screen and no replay prompt.

**Playtest questions.**
1. Did she stop to look at anything without being asked?
2. Did any sound or motion startle her?
3. Did a checkpoint or hazard bring up a memory she wanted to share?
4. Could she turn at each corner without stepping outside the cleared floor?

## Build plan

1. Use runner mode with Quest mixed reality. Set the cleared floor to 3.0 by 3.5 metres.
2. Build a single gentle S-curve path that fits inside the floor with at least 0.5 metre margin on each side.
3. Place five checkpoints at the beats above, each with a bloom and chime.
4. Place three hazard circles: a puddle near 1:00, a slow-moving chicken cluster near 2:50, and a puddle near 4:00.
5. Set hazard reset to return to the last checkpoint with a 1 second soft fade and no penalty sound.
6. Cap walking speed at 0.6 metres per second.
7. Set total path length to about five minutes, with the portal at the end.
8. Turn off score, timers, leaderboard, and any on-screen counter.
9. Keep passthrough at 30 percent opacity at the room edges so the sofa and window stay visible.
10. Show the three rule lines on the gate, each for 8 seconds.
11. Test once with a seated tester standing beside the player to check the floor margin and reset behavior.
