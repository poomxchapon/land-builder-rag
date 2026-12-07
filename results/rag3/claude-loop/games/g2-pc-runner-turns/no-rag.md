# Rooftop parkour race: design (no-RAG arm)

## Options

### 1. Horn Run
- **Genre:** runner
- **Pitch:** Sprint across rain-slick neon rooftops for 90 seconds; your distance when the horn blows is your score.
- **Core loop:** Run to the next checkpoint, read the gap or hazard ahead, jump, land, keep speed. A hazard hit sends you back to the last checkpoint, which costs distance and time.
- **How they compete:** Both run the same course in turn. The further distance at the horn wins the round. First to 3 rounds out of 5 wins the evening.

### 2. Neon Gauntlet
- **Genre:** battle
- **Pitch:** Cut through rooftop gangs with a sword, one roof per chapter, and see how many roofs you clear in 90 seconds.
- **Core loop:** Fight 3 enemies, cross to the next roof, repeat, with a boss on roof 6.
- **How they compete:** Score is roofs cleared plus enemies killed on the current roof when the horn blows. Best of five turns each.

### 3. Signal Hop
- **Genre:** tactics
- **Pitch:** A courier hops a grid of rooftops, grabbing neon signs in order while patrol drones move on the beat.
- **Core loop:** Move one tile per beat, capture the next sign, dodge the drones, clear the board, load the next board.
- **How they compete:** Score is signs captured across boards in 90 seconds. Best of five turns each.

## Pick

I would build **Horn Run**. It is the pitch, almost word for word: a rooftop race, 90 seconds, distance at the horn. The runner engine already has checkpoints in order, hazards and a portal, so the score (metres along the course) falls out of what the engine tracks. Options 2 and 3 keep the timer and the theme but replace running with fighting or turn-taking, and neither feels fast. Two daily players want a skill ceiling, and a fixed course they can learn and shave gives them one.

## Prototype decisions

**Rules**
- One player runs at a time. The timer starts on the first movement key, not on load.
- Checkpoints must be touched in order. Hitting a hazard or falling off a roof returns you to the last checkpoint, with the clock still running.
- At 90.0 seconds the horn sounds and the run freezes, even mid-jump.

**Objective:** be as far along the course as possible at the horn.

**Fail state:** there is no game over. A mistake costs the distance back to the last checkpoint plus a 1 second respawn.

**Scoring**
- Score is metres along the course at the horn, shown to one decimal place.
- Reaching the portal early scores 640 m plus 5 m for each second left.
- The higher score wins the round. An exact tie is replayed.
- First to 3 rounds wins the match.

**Course and rounds**
- Each course is 640 m long with 32 checkpoints, one every 20 m, and a portal at the end.
- There are 3 courses. Rounds 1 and 2 use course A, rounds 3 and 4 use course B, and round 5 uses course C as the decider.
- Player 1 runs first in round 1. After that, the loser of the previous round runs second.
- Tuning target: a clean first attempt reaches about 420 m, and a practised run reaches 560 to 600 m. The portal should be reachable only by a near-perfect run.

**Difficulty ramp (within every course)**

| Stretch | Gaps | Hazards |
|---|---|---|
| 0 to 160 m | 2 to 3 m | 4 static |
| 160 to 320 m | 3 to 4 m | 8, half of them moving |
| 320 to 480 m | 4 to 5 m, narrow 1.5 m ledges | 12 |
| 480 to 640 m | 5 m, with height changes | 16, with two back to back |

**Controls**
- WASD to move, mouse to look, Space to jump, Shift to sprint, R to restart (only before the timer starts).
- These assume the engine offers jump and sprint. If sprint is missing, use a single run speed of about 7 m/s.

**Look, palette, lighting**
- Night city with wet roofs that reflect the signs.
- Near-black blue base (#0A0E1A). Magenta (#FF2D95) marks hazards only. Cyan (#00E5FF) marks the safe path and checkpoints. Amber (#FFB000) marks the portal.
- Light comes from the signs and a low moon. Rain streaks stay thin so they never hide a ledge.

**Feedback**
- Sound: footsteps that quicken with speed, a rising chime per checkpoint, a harsh buzz on a hazard hit, a tick each second for the last 10, and a long ship horn at zero.
- Visual: a cyan flash on each checkpoint, a magenta screen-edge flash on a hit, speed lines while sprinting, and a white freeze-frame at the horn.

**What the watching friend sees**
- A large distance counter top centre, the timer beside it, and a ghost marker on the course at the opponent's distance for this round ("MAX 512.4 m").
- The round score (for example 2 to 1) stays in the corner.

**Onboarding**
- No tutorial level. The first 40 m of course A is flat with one 2 m gap and one static hazard, placed before the first real choice.
- One line of key hints on the ready screen.

**Playtest questions**
1. Did the horn ever feel unfair, or did being cut off mid-jump feel good?
2. Does running second (seeing the target marker) decide too many rounds?
3. Were respawns too costly, too cheap, or about right?
4. After 15 minutes, did you want a rematch?

## Build plan

1. **Course A, "Sign District" (640 m, 32 checkpoints, 40 hazards)**
   - 0 to 160 m: 6 roofs, gaps of 2 to 3 m, 4 static steam vents.
   - 160 to 320 m: 7 roofs, gaps of 3 to 4 m, 4 vents, 4 swinging signs on a 2 second cycle.
   - 320 to 480 m: 8 roofs, 3 ledges 1.5 m wide, 12 hazards including sparking cables.
   - 480 to 640 m: 8 roofs, two 5 m gaps with a 2 m drop, 16 hazards, then the amber portal.
2. **Timer and scoring**
   - 90 second countdown, started on first input.
   - Score is course distance at 90.0 s. Portal bonus is 5 m per second left.
   - Respawn delay is 1 second.
   - A round is 2 runs, a match is 5 rounds, and the match ends early at 3 wins.
3. **Pass-the-laptop flow and HUD:** ready screen, run, result screen, hand over. Add the opponent ghost marker.
4. **Play course A for two full evenings and tune it to the distance targets** before building more.
5. **Course B, "Rail Yard Roofs":** same lengths and counts, with moving hazards on a 1.5 second cycle and more height changes.
6. **Course C, "Storm Tower":** same lengths, 48 hazards, narrow ledges from 160 m onward.

**Text shown to players**
- Ready screen: "ROUND 2 of 5. JO, you're up. Beat 512.4 m. Move to start."
- Key hint: "WASD run. Space jump. Shift sprint."
- Last 10 seconds: "10" down to "1" in amber.
- At the horn: "HORN! 538.7 m"
- Round result: "JO takes round 2 by 26.3 m. Rounds: 1 to 1. Pass the laptop."
- Match end: "JO wins the night, 3 to 2. Rematch?"
