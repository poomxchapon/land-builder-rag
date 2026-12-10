## Options

### 1. Checkpoint Dash
- **Genre:** runner
- **Pitch:** Pupils run a looping checkpoint course across the 10 by 12 metre hall in Quest mixed reality, ducking around hazard circles that send them back to the last checkpoint, and finish by stepping into a portal.
- **Core loop:** Run to the next checkpoint, dodge hazard circles to avoid being sent back, reach the portal, and log the best time on the class leaderboard before the whistle.
- **Why it fits:** The runner genre is built for ordered checkpoints, hazard circles and a portal finish, and mixed reality walking on a real floor matches the sports hall setting. The two-minute turns fit the whistle-stop timing, and the leaderboard gives the competitive feel without any sprinting risk if hazards are sized and spaced for walking pace.

### 2. Chapter Duel
- **Genre:** battle
- **Pitch:** Pupils fight a single fixed boss through chapters with sword strikes.
- **Core loop:** Swing, block and strike the boss across chapters until it falls.
- **Why it fits:** It has no checkpoints, hazard circles or portal, and its sword combat encourages swinging and close contact, which conflicts with the safety requirement and the fitness goal.

### 3. Guard Beat Puzzle
- **Genre:** tactics
- **Pitch:** Pupils solve chess-piece puzzles on a 6 by 8 board while guards move on a beat.
- **Core loop:** Plan moves on a board, time them against the guard beat, and reach the goal.
- **Why it fits:** It is a seated, thinking activity with no checkpoints, hazard circles or portal, so it would not deliver the running and fitness unit the teacher wants.

Ruled out: battle (Sword combat with one fixed boss has no checkpoints or portal and encourages swinging and close contact, which is unsafe for a class of 30 in a hall.); tactics (Chess-piece puzzles on a 6 by 8 board are seated and cerebral, with no running, hazards or portal, so they cannot deliver the fitness unit.)

## Pick

**Checkpoint Dash.** Checkpoint Dash is the only option that matches the brief: ordered checkpoints, hazard circles that send players back, a portal finish, walking-scale movement in mixed reality on a real floor, two-minute turns and a class leaderboard. Hazard circles and checkpoint spacing should be set so pupils walk or jog rather than sprint into walls.

Said to the creator: Checkpoint Dash is the best fit for the fitness unit. Please mark out the 10 by 12 metre clear zone with no fixed obstacles inside it. Two headsets cannot run the whole class at once, so plan turns in rotation with the leaderboard for best times. Keep hazard circles at walking pace and check the boundary so pupils stay inside the marked area. The whistle should pause or end the game as you asked.

## Prototype decisions

# Checkpoint Dash: Prototype Decisions

1. **Look**
- Mixed reality on Quest, overlaid on the 10 x 12 m sports hall clear zone.
- Checkpoints are glowing floor rings, numbered in order. The next one is brighter.
- Hazard circles are amber floor discs, 1.2 m across, with a soft pulse. They read clearly from a distance and look like cones to walk around, not objects to crash into.
- The portal is a tall blue arch at the far end of the course.
- Hall-friendly palette: high contrast, no dark floors or fast flashing.

2. **Story beats**
- Minimal. A calm voice says: "Reach each ring in order. Avoid the amber circles. Step through the arch to finish."
- Beat 1: Start chime and countdown.
- Beat 2: First checkpoint reached, short cheer.
- Beat 3: Hazard touched, gentle buzz and a return to the last ring.
- Beat 4: Portal reached, finish fanfare and time readout.
- Beat 5: Whistle, the course fades out.

3. **The flow, with times**
- 0:00 to 0:10: Pupil stands on the start ring. Countdown 3, 2, 1, go.
- 0:10 onward: Run to checkpoint 1, then 2, and so on around the looping course. Each checkpoint is 6 to 10 m apart.
- Hazard hit: Pupil is returned to the last checkpoint reached, with a 2-second freeze and a buzz. Clock keeps running.
- Finish: Stepping into the portal stops the timer and logs the time.
- 2:00: Whistle or timer ends the turn. Course fades and the current best is shown.
- Between turns: 30 seconds to swap runners and reset.

4. **The rules the player reads**
- Hit every ring in order.
- Touching an amber circle sends you back to your last ring.
- Walk, do not sprint. Stop if you feel unwell.
- The portal ends your run. Your time is your score.
- The whistle ends the turn even if you are mid-course.

5. **Scoring**
- Score is the finishing time in seconds, lower is better.
- Unfinished runs score the number of rings reached, shown separately and never ranked above a finish.
- Every hazard hit adds a 3-second penalty, so pupils cannot rush through and benefit.
- Class leaderboard shows best time per pupil, updated after each turn.

6. **What happens at the end**
- Whistle stops play for every device at the same moment.
- Leaderboard appears on the headset and the teacher's screen.
- Pupils walk back to the sideline. Hazards and rings fade out.

7. **Playtest questions**
- Are amber circles big and visible enough for 11 to 13 year olds at walking pace?
- Is 6 to 10 m between rings the right length for a two-minute turn across different fitness levels?
- Does the 3-second penalty discourage sprinting without making slower pupils feel hopeless?
- Does the 2-second freeze after a hit feel fair, and does it need to be longer or shorter?
- Can two headsets run in parallel without interfering with each other's floor tracking?
- Do pupils keep to walking pace, or do they try to race and collide?
- Is the whistle sync reliable when the teacher uses a physical whistle or a tablet timer?

## Plan numbers
- Units: 6 checkpoint rings, plus 1 portal.
- Hazards: 8 amber circles.
- Time limit: 120 seconds per turn.
- Turn limit: 120 seconds.
- Players at once: 1 (two headsets available, so up to 2 can run in parallel for testing).

Said to the creator: I've drafted the Checkpoint Dash prototype: 6 numbered checkpoint rings, a portal finish, and 8 amber hazard circles, all in a 10 by 12 metre clear zone. Each pupil gets a two-minute turn, a hazard hit sends them back to the last ring with a 3-second penalty, and the best times go on the class leaderboard. Turns run one runner at a time, with 2 headsets available for parallel testing. The playtest list at the end covers hazard size, course length, and whistle sync, which are the things to check first on the hall floor.

## Build plan

# Checkpoint Dash: Build Plan

1. Genre: runner. Device: Quest mixed reality, overlaid on the 10 x 12 m sports hall clear zone.
2. Units: 6 checkpoint rings plus 1 portal (7 total).
3. Checkpoint spacing: 6 to 10 m apart, laid out as a looping course inside the 10 x 12 m zone.
4. Checkpoints: glowing floor rings, numbered in order. Next ring is brighter.
5. Hazards: 8 amber floor discs, 1.2 m diameter each, with a soft pulse.
6. Hazard hit: return to last checkpoint reached, 2-second freeze, gentle buzz. Penalty: +3 seconds added to the clock.
7. Portal: tall blue arch at the far end of the course. Stepping through stops the timer and logs the time.
8. Time limit per turn: 120 seconds. Whistle or timer ends the turn for all devices at the same moment, even mid-course.
9. Players at once: 1. Turn swap window: 30 seconds between turns for reset.
10. Scoring: finishing time in seconds, lower is better. Unfinished runs score rings reached, shown separately and never ranked above a finish.
11. Leaderboard: best time per pupil, class-wide, updated after each turn. Shown on headset and teacher screen.
12. Story beats: start chime and countdown (3, 2, 1, go); first checkpoint cheer; hazard buzz; finish fanfare with time readout; whistle fades course.
13. Voice line: "Reach each ring in order. Avoid the amber circles. Step through the arch to finish."
14. Palette: high contrast, no dark floors, no fast flashing.
15. Safety: walking pace only. Show rules at start: walk, do not sprint; stop if unwell.
16. Start sequence: 0:00 to 0:10 pupil on start ring, countdown, then run.
17. End sequence: whistle stops all devices, hazards and rings fade, pupils walk to sideline.
18. Playtest flags: amber circle visibility at walking pace; spacing fit across fitness levels; penalty balance; freeze duration (2 s); parallel headset tracking with 2 devices; whistle sync with physical whistle or tablet timer.

Said to the creator: The build plan for Checkpoint Dash is ready. It sets up 6 checkpoint rings and a portal across the 10 x 12 m hall, 8 amber hazard circles, a 120-second turn limit, and one player at a time. Hitting a hazard sends the pupil back to the last ring with a 2-second freeze and a 3-second time penalty. Best times go on a class leaderboard, and the whistle stops every headset at once. The plan also lists the playtest checks to run with your two headsets.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":7,"hazards":8,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}
