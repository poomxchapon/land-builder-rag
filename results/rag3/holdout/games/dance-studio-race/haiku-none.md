## Options

### 1. Checkpoint Dash
- **Genre:** runner
- **Pitch:** Dancers sprint through a sequence of glowing checkpoints across the studio, hitting each in order while dodging hazard circles that send them back to the last checkpoint. A portal at the end closes the run and posts the time to the leaderboard.
- **Core loop:** Read the next checkpoint, move to it with footwork, twist, side-step or jump around hazard circles, reach the portal, see your time, race again.
- **Why it fits:** Runner is the only genre built around walking a route on a floor and avoiding zones, which matches the warm-up movement goal. Mixed reality on Quest 3 lets dancers see the studio's mirrors and walls. Fastest time to the portal gives the leaderboard the competitive race they want.

### 2. Chapter Battle
- **Genre:** battle
- **Pitch:** Dancers take turns fighting one fixed boss in sword chapters, swinging to attack and dodging its strikes.
- **Core loop:** undefined
- **Why it fits:** Gives strong energetic action but centres on arm swings and a single fixed target rather than moving the whole body around a room, so it weakly serves the foot-movement warm-up.

### 3. Beat Guards
- **Genre:** tactics
- **Pitch:** Dancers move chess-style pieces across a 6 by 8 board while guards step on each beat, planning routes to the goal.
- **Core loop:** Wait for the beat, plan a move, step the piece, avoid guard reach, reach goal.
- **Why it fits:** Rhythm link is appealing, but the board is small and turn-based, so it gives little whole-body movement and cannot use the 10 by 10 metre floor.

Ruled out: battle (Centres on arm swings and one fixed boss, so it works the upper body and leaves the feet largely still.); tactics (Turn-based on a small 6 by 8 board, so it cannot use the 10 by 10 metre floor or produce the movement the studio wants.)

## Pick

**Checkpoint Dash.** Checkpoint Dash is the only option that makes dancers travel across the full floor, dodge zones with twists, side steps and jumps, and race on a timed leaderboard, which covers the warm-up, the flash, and the winner-picks-music prize.

Said to the creator: Pick Checkpoint Dash (runner). Before building, confirm with the studio that the sprung floor is safe for fast sprints and jumps, and that hazard zones can be placed with clear space between headsets. Splitting into groups on the floor is only advisable with a staff spotter and marked lanes. Racing on separate copies with a shared leaderboard fits the plan.

## Prototype decisions

# Checkpoint Dash: Prototype Decisions

1. **Look**
   - Runner genre, mixed reality on Quest 3, shown over the real 10 m x 10 m sprung wooden studio floor.
   - Checkpoints are glowing rings on the floor, lit in a bright accent colour. The next checkpoint is brighter with a light beam pointing to it.
   - Hazard circles are pulsing red discs on the floor, drawn with a warning flicker so they read as danger from a distance.
   - The portal is a tall shimmering arch at the far wall, with a flash when a run closes.
   - Music-video energy: strobing edges, bright colour pulses on each checkpoint hit, and a short celebration burst at the portal.

2. **Story beats**
   - A light-hearted framing: dancers are sprinting through a glowing circuit to reach a portal before the beat drops.
   - Beat 1 (start): a countdown and a short intro cue.
   - Beat 2 (mid-route): the route gets tougher, with more hazard circles appearing near the later checkpoints.
   - Beat 3 (finish): the portal opens and the run ends with a result card.

3. **The flow, with times**
   - 0 to 5 s: countdown (3, 2, 1, go) with the first checkpoint lit.
   - 5 s onward: the player moves to each checkpoint in order. The next checkpoint is always the only one that counts.
   - Each hazard hit sends the player back to the last checkpoint reached, with a 1 s reset and a flash.
   - On the final checkpoint, the portal opens. Reaching it stops the timer.
   - 0 to 10 s after finish: result card shows the time and leaderboard position. Then the player can race again.

4. **Rules the player reads**
   - Hit the glowing checkpoints in order.
   - Stay out of the red hazard circles. Touching one sends you back to the last checkpoint.
   - Reach the portal to finish. Fastest time wins.
   - Use footwork, twists, side-steps and jumps to move around hazards.

5. **Scoring**
   - No points. The score is the finish time in seconds, with one decimal place.
   - Each hazard reset adds a 1 s penalty to the run's time.
   - The leaderboard ranks runs by lowest adjusted time. Ties go to the earlier finish.

6. **What happens at the end**
   - Reaching the portal closes the run, plays the celebration, and posts the adjusted time to the leaderboard.
   - The top finisher is shown on the leaderboard screen. The studio winner picks the end-of-term show music.

7. **Playtest questions**
   - Is the hazard spacing safe for a sprung floor with 24 dancers, and do players stop and start the way we want?
   - Do dancers see the hazards and checkpoints clearly through the mixed reality view?
   - Is a 1 s reset penalty enough to feel fair without slowing the flow?
   - Do the warm-up movements (twists, side-steps, jumps) feel natural in short runs?
   - Do players need a rest between runs, and how long should the gap be?
   - Are the four headsets enough to keep the queue short for 24 dancers?

Said to the creator: I've written the Checkpoint Dash prototype decisions: look, story beats, the timed flow, the rules, scoring, the end-of-run result, and playtest questions. The plan uses 12 checkpoints, 10 hazard circles, no time limit, no turn limit, and one player at a time, which keeps each headset's run safe on the 10 m x 10 m floor. Each hazard hit adds a 1 second penalty, and the leaderboard ranks by adjusted finish time. Before the games day, test the hazard spacing and reset feel with a few dancers.

## Build plan

1. Genre: runner. Platform: Meta Quest 3, mixed reality passthrough, with PC keyboard as a fallback.
2. Play space: 10 m x 10 m sprung wooden studio floor. Map the floor to real-world coordinates at setup.
3. Players at once: 1. Quest sessions run one dancer at a time, with four headsets shared across a queue.
4. Route: 12 checkpoints, in order, laid out across the floor so the route covers the full studio.
5. Checkpoint visuals: glowing accent-coloured rings on the floor. The next checkpoint is brighter and has a light beam pointing to it. Only the next checkpoint counts.
6. Checkpoint hit: colour pulse and a short sound. Advance the target index.
7. Hazards: 10 pulsing red floor discs with a warning flicker. Place them between checkpoints, with more of them near the later checkpoints (beat 2 ramp).
8. Hazard spacing: keep a clear gap between hazards and walls, and between hazards and other hazards, so dancers can side-step and jump without collisions on the sprung floor.
9. Hazard hit: 1 s reset with a flash. Return the player to the last checkpoint reached. Add 1 s to the run's penalty total.
10. Countdown: 0 to 5 s, showing 3, 2, 1, go. First checkpoint is lit at the start of the countdown.
11. Timer: starts at go (5 s). Runs until the portal is reached.
12. Portal: a tall shimmering arch at the far wall. It opens when the final checkpoint is hit. Reaching it stops the timer and closes the run.
13. Finish: play the celebration burst and flash. Compute adjusted time = finish time + penalties, to one decimal place.
14. Result card: show 0 to 10 s after finish, with the adjusted time and leaderboard position. Then allow an immediate restart.
15. Leaderboard: rank by lowest adjusted time. Ties go to the earlier finish timestamp.
16. Scoring: no points. Display finish time in seconds with one decimal.
17. Rules screen: show the four rules (hit checkpoints in order, avoid red discs, reach portal, use footwork, twists, side-steps and jumps).
18. Safety: confirm the play area is clear before each run. Do not allow two dancers on the floor at once.
19. Playtest logging: record hazard hits, resets, queue wait time, and per-run rest gap so the playtest questions can be answered.
20. Queue: plan for four headsets serving 24 dancers. Log queue length during the event.

Said to the creator: The build plan for Checkpoint Dash is ready. It covers a 12-checkpoint route, 10 hazard discs, a 1 s reset penalty, and a portal finish, all for Quest 3 mixed reality on your 10 m x 10 m sprung floor. It runs one dancer at a time, with the extra logging needed to answer the playtest questions.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":10,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
