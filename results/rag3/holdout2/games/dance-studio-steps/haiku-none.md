## Options

### 1. Studio Stepping Stones
- **Genre:** runner
- **Pitch:** Students travel across the 7 by 9 metre studio floor in mixed reality, hitting floor marks in a set order and weaving past hazard circles that send them back to the last mark, finishing at a glowing portal.
- **Core loop:** Hit the next mark in sequence, avoid the circles on the way, reach the portal before the 90-second timer ends; a hit circle returns the player to the previous checkpoint.
- **Why it fits:** Runner is the only built genre that is about moving through space on a floor. Ordered marks teach spatial sequencing, circles teach awareness of the area around the body, and the timed run fits a 90-second turn that ends in a freeze pose.

### 2. Mirror Duel Chapters
- **Genre:** battle
- **Pitch:** Students take on a sword fight against a single boss across chapters, using full-body swings in the studio.
- **Core loop:** Swing to strike, dodge boss attacks, progress through chapters until the boss falls.
- **Why it fits:** Battle is built around one fixed boss and sword combat, which pulls focus toward attacking rather than the graceful, spatially aware travel the studio is meant to teach.

### 3. Beat Guard Board
- **Genre:** tactics
- **Pitch:** Students solve chess-piece puzzles on a 6 by 8 board while guards move on a beat.
- **Core loop:** Plan piece moves that avoid guards moving in time to the music, reach the goal square.
- **Why it fits:** Tactics is a seated, board-based puzzle genre, which does not use the floor, the full-body movement, or the travel across the room that the studio warm-up needs.

Ruled out: battle (Sword combat centres on attacking one boss, not on traversing the floor with spatial awareness, and does not match the dance-across-a-stage feel.); tactics (A chess-piece board puzzle is seated and grid-based, so it cannot use the studio floor or the full-body travel the students need.)

## Pick

**Studio Stepping Stones.** Runner is the only option that asks students to travel across the floor, hit marks in order, and dodge hazards, which matches the spatial awareness goal and the graceful, playful feel. Its timed structure fits the 90-second turn and the freeze-and-step-out ending.

Said to the creator: Runner fits best. Marks on the sprung floor will guide students in order, and circles that send them back to the last mark will build spatial awareness. Each turn is about 90 seconds and ends with a freeze pose, and the mirror wall can show the class the run as it happens. Please confirm the floor layout is 7 by 9 metres with mirrors on one wall, and that the Quest mixed reality setup can track the sprung floor for mark placement.

## Prototype decisions

# Studio Stepping Stones: Prototype Decisions

1. **Look**
   - Sprung studio floor, 7 by 9 metres, mirrored wall as the backdrop.
   - Floor marks are soft glowing discs, numbered in the order to hit them.
   - Hazard circles are dim amber rings on the floor that pulse slowly.
   - The finish is a tall, gently glowing portal at the far end of the floor.
   - Palette is warm and stage-like: soft gold, cream, and deep blue lighting.

2. **Story beats**
   - A light opening cue: the portal shimmers on and the marks ignite one by one.
   - A short framing line: "Dance your path across the stage."
   - Each mark hit gives a soft chime and a small bloom of light.
   - A hit circle dims the player's path back to the last mark with a gentle reset sound.
   - Ending: the portal blooms, the player's final pose is held, and the class claps.

3. **The flow, with times**
   - 0:00 to 0:10: Calibration and a short cue to find the first mark.
   - 0:10 to 1:20: Main run. Mark, weave, mark, weave, with circles placed between marks.
   - 1:20 to 1:30: Final stretch toward the portal, with the timer visible.
   - At 1:30 the run ends whether or not the portal is reached. Player freezes in a pose.
   - 1:30 to 1:45: Freeze pose, score shown to the class, player steps out.

4. **Rules the player reads**
   - "Hit the marks in number order."
   - "Stay clear of the amber rings. Touching one sends you back to your last mark."
   - "Reach the portal before time runs out."
   - Rules appear as a single card before the first turn and are not repeated mid-run.

5. **Scoring**
   - Points for each mark hit in order.
   - Bonus for reaching the portal.
   - Time recorded for the best-time board, with a tie-break on fewer resets.
   - No penalty for resets beyond the time they cost.

6. **What happens at the end**
   - Portal reached: bloom effect, class claps, time posted to the board.
   - Time runs out: player holds a freeze pose, the distance reached is shown, class claps for effort.
   - Either way, the player steps out and the next student starts.

7. **Playtest questions**
   - Can a beginner finish the first three marks within the first 30 seconds?
   - Do the circles read clearly from a distance on the mirror screen?
   - Is ninety seconds enough for an advanced student to finish without rushing?
   - Do students understand the reset without a reminder mid-run?
   - Does the freeze pose feel like a satisfying end for a dancer?

**Plan numbers:** 12 units (marks), 6 hazards (circles), 90 second time limit, 90 second turn limit, one player at a time.

Said to the creator: I've written the prototype plan for Studio Stepping Stones: 12 ordered marks, 6 hazard circles, a 90-second run inside a 90-second turn, one player at a time. Playtest questions are included so you can check beginners, circle visibility on the mirror screen, and the freeze-pose ending with your class.

## Build plan

1. **Genre and device:** Build a `runner` game for Quest mixed reality, played on a real floor measuring 7 m by 9 m, with a mirror wall as the backdrop.
2. **Players:** One player at a time, ages 9 to 16, with no overlap between turns.
3. **Timing:** Calibration 0:00 to 0:10. Main run 0:10 to 1:20. Final stretch 1:20 to 1:30 with a visible timer. Hard stop at 90 seconds (`time_limit_s` = 90). Turn limit 90 seconds.
4. **Units (marks):** Create 12 numbered floor marks (`units` = 12), shown as soft glowing discs in hit order 1 to 12.
5. **Hazards (circles):** Create 6 dim amber pulsing rings on the floor (`hazards` = 6), placed between marks.
6. **Mark hit behaviour:** Require marks to be hit in strict number order. Each hit plays a soft chime and a small light bloom, and awards points.
7. **Hazard behaviour:** Touching an amber ring sends the player back to the last mark hit, with a gentle reset sound and a dimmed path back.
8. **Finish:** A tall, gently glowing portal at the far end of the floor. Reaching it gives a bonus and a bloom effect.
9. **Opening cue:** The portal shimmers on, then the marks ignite one by one.
10. **Rule card:** Show one card before the first turn with the three rules: hit marks in number order; stay clear of amber rings; reach the portal before time runs out. Do not repeat it mid-run.
11. **Scoring:** Points per mark in order, a bonus for reaching the portal, and best time recorded with a tie-break on fewer resets. No penalty for resets beyond lost time.
12. **Time-out ending:** Player holds a freeze pose, distance reached is displayed, class claps for effort.
13. **Success ending:** Portal blooms, final pose is held, time posted to the best-time board, class claps.
14. **End sequence:** 1:30 to 1:45 freeze pose and score shown to the class, then the player steps out and the next student starts.
15. **Look:** Sprung studio floor, warm stage palette of soft gold, cream, and deep blue lighting.
16. **Playtest checks to instrument:** Time to hit the first three marks, circle visibility from the mirror screen, whether an advanced player finishes without rushing, whether resets are understood without a reminder, and whether the freeze pose reads as a satisfying end.

Said to the creator: Your build plan is ready: 12 numbered marks, 6 amber hazard rings, a 90-second run with a freeze-pose finish, and one student at a time on the Quest. I've also included checks for the playtest questions so you can see how beginners and advanced students get on.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":6,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}
