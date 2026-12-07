## Options

**Option 1: Rooftop Runner Race (runner)**
- Genre: Endless-style parkour runner with a timed run.
- Pitch: Leap between neon-lit rooftops in the rain, dodging antennae, vents, and drones, and push the furthest distance before the horn.
- Core loop: Run, jump, slide across ordered checkpoints; hazard circles send you back to the last checkpoint; the run ends at the portal or when the horn sounds.
- Why it fits: It is a direct match for a 90-second turn-based race on one keyboard, and distance is an easy, shared score.

**Option 2: Neon Blade Chapters (battle)**
- Genre: Chaptered sword duel against one boss.
- Pitch: Duel a rain-soaked rooftop boss in short chapters of strikes and dodges.
- Core loop: Read the boss's telegraphs, parry or dodge, land hits, advance chapters.
- Why it fits: Strong neon-and-rain mood, but a single boss fight does not give the 90-second, distance-based race the friends asked for.

**Option 3: Rooftop Guard Beat (tactics)**
- Genre: Chess-piece puzzle on 6 x 8 boards with beat-timed guards.
- Pitch: Slide a piece across a rain-slick grid of rooftops while guards patrol on a rhythm.
- Core loop: Plan moves, time them to the guard beat, reach the goal square.
- Why it fits: Good for thinking, but it is turn-paced and puzzle-based, which clashes with the fast, head-to-head feeling the pair wants.

## Pick

Option 1, the Rooftop Runner Race. It matches the pitch exactly: a keyboard game on one laptop, 90-second turns, and distance as the score. Its fast pace fits the "it should feel fast" request, and its hazard-and-checkpoint structure gives both players a clear skill to beat each other on. The night-city, neon, and rain theme fits naturally into rooftops and signs. The tactics option is too slow and the battle option has no distance race.

## Prototype decisions

1. **Look:** Night city rooftops under steady rain. Neon signs in magenta and cyan along the edges, wet reflective tiles, and a dim blue sky. Hazards are bright orange circles so they read instantly. The player is a small dark figure with a clear light trail.

2. **Story beats:** None beyond a title card: "Rooftop Race, 90 seconds." The horn is the only narrative moment, and the portal is the finish for a run that makes it.

3. **Flow with times:**
   - 0:00 Countdown "3, 2, 1" (3 seconds), then GO.
   - 0:03 to 1:30 Run. Checkpoints appear every roof gap. The player can run, jump, and slide.
   - 1:30 Horn sounds. The run ends immediately, even mid-air.
   - 1:31 Score card shows distance. Hand the laptop over.
   - Best of five turns each, roughly 15 minutes total.

4. **Rules the player reads:** Reach each checkpoint in order. Touching an orange hazard circle sends you back to the last checkpoint. Reaching the portal at the end of a rooftop completes the course and adds a bonus. Distance is what counts when the horn goes.

5. **Scoring:** Score equals distance covered in meters, counted from the start line to where the horn ends the run. Reaching the portal adds a fixed bonus of 50 meters. Ties go to the player who reached the furthest checkpoint first.

6. **What happens at the end:** After five turns each, the total score decides the winner. Show a simple results screen with both totals and each turn's distance, then offer a rematch.

7. **Playtest questions:**
   - Does a 90-second run feel long enough to matter but short enough to stay tense?
   - Are the hazard circles readable in rain at a glance?
   - Does the horn ending feel fair when mid-jump?
   - Do both players feel the score is decided by skill, not luck?

## Build plan

1. Build a single runner game for PC with keyboard controls.
2. Set up a 90-second timer with a 3-second countdown before each turn.
3. End the run immediately when the timer hits 90 seconds, even mid-air.
4. Place ordered checkpoints along each rooftop course.
5. Add orange hazard circles that send the player back to the last checkpoint when touched.
6. Add a portal at the end of the course that grants a 50-meter bonus.
7. Track distance in meters from the start line to the point where the run ends.
8. Show a score card for 5 seconds after each turn, then prompt a handoff.
9. Run five turns per player, alternating turns, and total each player's score.
10. Show a final results screen with both totals, each turn's distance, and a rematch option.
11. Apply the night-city theme: rain particles, neon signs in magenta and cyan, wet tile reflections, and bright orange hazards.
12. Tie-break by the furthest checkpoint reached, earliest first.
13. Keep a single-player mode fully in sync with the two-player rules so a third friend can watch.
