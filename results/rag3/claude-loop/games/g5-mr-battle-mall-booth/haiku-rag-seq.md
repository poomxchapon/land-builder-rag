## Options

### 1. Chili Gate Dash
- **Genre:** runner
- **Pitch:** Players walk a short route of 3 checkpoints on the 1.8 by 2.8 m floor, dodging red chili-smoke hazard rings, then reach a portal. Prik the red chili mascot welcomes them at the start and cheers at the finish.
- **Core loop:** Walk to checkpoint 1, dodge hazards, reach checkpoints 2 and 3 in order, then enter the portal before 120 s runs out. A hit on a hazard sends the player back to the last checkpoint.
- **Why it fits:** Runner fits a 4 by 3 m booth with a queue, a clean 3 by 3 m play area, and one player at a time. The first checkpoint sits 2 m ahead in plain view, so first-timers can look around safely. Checkpoints are kept 0.81 to 3.33 m apart and the route stays inside the walking floor.

### 2. Snack Crumb Brawl
- **Genre:** battle
- **Pitch:** A three-chapter sword fight against grunts and shields, with snack crumbs as the enemies, ending at the folklore boss. Chapter 1 has no beast.
- **Core loop:** Swing the sword to clear each chapter's enemies, then face the boss. Score comes from kills and chapter clears.
- **Why it fits:** Battle gives the full hero feeling and a score to beat. It needs 3 by 3 m of empty floor, which the booth can clear if the queue sits outside it. The mall setting limits it to a small arena with grunts and shields, since beasts need 4 by 4 m for a comfortable charge.

### 3. Monsoon Stair Race
- **Genre:** runner
- **Pitch:** Two players take turns on a runner route with 4 checkpoints, and the daily leaderboard shows each run as it finishes. Red rain rings are the hazards to step out of.
- **Core loop:** Each player walks the checkpoints in order and avoids rain rings. Times are compared on a leaderboard screen facing the walkway.
- **Why it fits:** It breaks the assumption that the game must be a combat fight, and it gives the crowd a live race to watch. Turns keep the queue moving at about 25 players an hour.

### 4. Prik's Beast Gate
- **Genre:** battle
- **Pitch:** A two-chapter battle with a large beast in chapter 2, arriving through a red warning ring before the boss.
- **Core loop:** Clear the grunts, dodge the beast's charge, then fight the boss.
- **Why it fits:** Offers a bigger challenge, but the floor is 3 by 3 m, so the beast's 2.8 m warning ring is tight. Dropped in favour of the simpler battle option.

Ruled out: tactics (The brief asks for a fast fight with a monster and a score to beat, and tactics is a board puzzle with guards that move on a beat, which does not match the energy of the booth.)

## Pick

**Chili Gate Dash.** Chili Gate Dash suits a walk-up audience of mixed ages and first-time VR players, and it fits the booth floor and the 2-minute round. The short 3-checkpoint route gives a clear finish the crowd can watch.

Said to the creator: Quest headsets are for players aged 10 and over, with a supervising adult, and younger children can cheer as watchers or try the PC version. Spectators see bodies moving, not the virtual floor, so the leaderboard and finish portal should face the crowd. The booth floor is 3 by 4 m, so the play area must stay clear of the queue and the giveaway table. Shooting is not available in these engines, so the 'shots' from the monster become red hazard rings to step out of or a sword fight.

## Prototype decisions

# Chili Gate Dash: prototype plan

## Look
- Daytime, bright indoor mall light. Not night, not spooky, not neon.
- Floor: a 1.8 by 2.8 m walking area inside the 3 by 4 m booth carpet. Clean, open, no void edges.
- Prik, the red chili mascot, stands at the start in a friendly pose and cheers at the finish. Hazards are red chili-smoke rings, low and readable, drawn at about 0.35 m radius.
- Checkpoints are glowing gates with a simple chili-red marker.

## Story beats (labels, 5 short)
The intro card is 2 to 3 sentences: Prik the chili needs help getting home through his smoky gate.
1. Start: "Meet Prik"
2. Checkpoint 1: "Light the first gate"
3. Checkpoint 2: "Cross the smoke"
4. Checkpoint 3: "Visit the last gate"
5. Portal: "Home, Prik!"

## Flow (120 s)
- 0:00 to 0:15 Standing still. Prik welcomes the player. Nothing threatens them. Players look around.
- 0:15 Walk to checkpoint 1, a straight 2 m ahead, no hazards on the way.
- About 0:35 First hazard pair beside the lane between checkpoints 1 and 2.
- About 0:55 Checkpoint 2, a short turn.
- About 1:15 Tight hazard zig-zag between checkpoints 2 and 3. This is the key moment, placed before the last third.
- About 1:40 Checkpoint 3.
- About 1:50 Portal. Prik cheers, score shows.
- 2:00 Play stops whether or not the portal was reached.

## Layout and numbers
- 3 checkpoints, 3 hazards each side of the route lane in the zig-zag, 4 hazards total.
- Checkpoint spacing stays between 0.81 and 3.33 m. Hazards about 0.35 m radius, at least 0.3 m clear of every stop and the lane edge. Walking lane 1.2 m wide, kept inside x -0.9 to 0.9 and z -1.4 to 1.4.

## Rules the player reads
- Walk to the gates in order: 1, 2, 3, then the portal.
- Touch a smoke ring and you go back to the last gate you reached.
- You have 120 seconds. The score you reached at time-out counts.

## Scoring
- Base points for each checkpoint and for the portal.
- Each hazard step takes 25 points off.
- The leaderboard uses the score, so a player who reached further can score lower. The daily top score wins.
- Tie-break: the time at the last checkpoint reached, earlier wins.

## End
- Portal reached: Prik cheers, the score is shown, and the player is walked out.
- Time-out: a kind line on the last card, such as "Prik is proud you came this far. Great try!" The score counts and is shown on the leaderboard. The helper walks the player out.

## Playtest questions
1. Can a first-timer look around safely in the first 15 seconds?
2. Do children reach the zig-zag before time runs out?
3. Is the 120 s finish reachable for a good player with few hazard steps?
4. Can the crowd read the TV view and cheer the portal?
5. Is the lane clear of the booth edges and the queue?

Said to the creator: I built the plan as a daytime Chili Gate Dash for one walker at a time, with 3 checkpoints, 4 hazard rings and a 120 s limit. The first 15 s are a calm look-around with Prik, and the zig-zag sits before the last third so slower players still meet it. At time-out the score counts and a kind line is shown. I kept the lane inside the floor and the checkpoints within the 0.81 to 3.33 m spacing.

## Build plan

1. Genre: runner. Walking course on the 1.8 x 2.8 m floor (x -0.9 to 0.9, z -1.4 to 1.4), inside the 3 x 4 m booth carpet.
2. Time limit: 120 s, single attempt, no turn-based timer beyond that. Play stops at 120 s whether or not the portal is reached.
3. Players: 1 walking at a time, solo turns with a daily leaderboard. Lighting preset: daytime bright indoor mall light, not night, spooky, or neon.
4. Checkpoints: 3 gates plus a portal. Checkpoint 1 is 2.0 m straight ahead of the start, in plain view, with no hazard before it. Place checkpoints so every pair is 0.81 to 3.33 m apart in a straight line and all sit inside the lane.
5. Lane: walking lane 1.2 m wide, kept inside x -0.9 to 0.9 and z -1.4 to 1.4.
6. Hazards: 4 total, each a red chili-smoke ring of about 0.35 m radius. Keep at least 0.3 m clear between each hazard edge and every checkpoint or the lane edge.
7. Hazard placement: 2 hazards as a pair beside the lane between checkpoints 1 and 2 (about 0:35). 2 hazards in a tight zig-zag, one each side of the route lane, between checkpoints 2 and 3 (about 1:15). No hazard before checkpoint 1 or in the spawn area.
8. Timeline targets: standing intro 0:00 to 0:15; walk to checkpoint 1 at 0:15; checkpoint 2 near 0:55; zig-zag key moment by about 1:15 (before the last third); checkpoint 3 near 1:40; portal near 1:50.
9. Hazard effect: touching a ring sends the player back to the last checkpoint reached. Each hazard step costs 25 points.
10. Scoring: base points for each checkpoint and the portal; minus 25 per hazard step. Leaderboard uses the score at time-out or at portal. Tie-break: earlier time at the last checkpoint reached wins.
11. Clean-run check: a good player with few hazard steps should reach the portal near 1:50 at the earliest, which is longer than one turn would allow only if the builder confirms the walking pace; keep the portal beyond the 120 s mark for a slow run so a cut-off run is possible.
12. Time-out ending: play stops at 120 s. Show the score on the leaderboard, show the kind last card ("Prik is proud you came this far. Great try!"), and have the helper walk the player out.
13. Portal ending: Prik cheers at the finish, the score is shown, and the player is walked out.
14. Intro card: 2 to 3 sentences saying Prik the chili needs help getting home through his smoky gate.
15. Story labels in order: "Meet Prik", "Light the first gate", "Cross the smoke", "Visit the last gate", "Home, Prik!".
16. Visual: Prik stands at the start in a friendly pose; checkpoints are glowing chili-red gates with a simple marker.
17. Keep the first 15 seconds calm: no hazards, no timer pressure beyond the global 120 s.
18. Verify the layout against the engine limits before handing off: count checkpoints (3, within 3 to 4), spacing (0.81 to 3.33 m), hazard clearance (at least 0.3 m), and lane bounds.

Said to the creator: The build plan for Chili Gate Dash is ready. It is a 120-second runner on your 1.8 by 2.8 m floor with 3 gates, the portal, and 4 chili-smoke hazards placed so first-timers have a calm first 15 seconds and the zig-zag lands before the last third. Runs cut off at time-out still count their score on the leaderboard and get a kind closing line.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 43e4153; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":3,"hazards":4,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Chose runner over battle for the mixed-age walk-up audience: cs-short-queue-friendly-mall-battle; Set the age floor of 10 and up with a supervising adult, and PC for younger children: sp-quest-minimum-age-10; First checkpoint 2 m ahead in plain view, no hazard before checkpoint 2: sp-players-first-time-vr; Kept the play area clear of queue and giveaway, and placed the finish toward the crowd: sp-mall-booth-fast-turnover-layout; Spectators told that they see bodies, not the virtual floor, so the leaderboard and finish face them: un-hidden-assumption-spectators-see; Daylight indoor preset, no night, spooky or neon look: sp-light-preset-by-venue; Reframed the monster's fireballs as red hazard rings, since shooting is not buildable: cs-shooting-wish; Limited battle beasts to avoid a 3 by 3 m charge: gn-battle-mr-space-min; Chose a 2-minute round for turnover: none

**Prototype:** Standing still with Prik for 15 s before the first task, so first-timers look around safely: pt-flow-mr-first-time; Short intro card and 5 story labels; longer story kept out: un-conflict-long-story-short-session; Time-out ending: score counts, kind line, helper walks player out: rv-race-not-finished; Key zig-zag placed before the last third of the route: rv-race-not-finished; Tie-break by time at the last checkpoint reached; score decides the leaderboard: rv-furthest-at-cutoff; Arrival-based verbs on labels (Light, Cross, Visit, Home): st-label-safe-verbs; One readable wow moment (Prik and the smoke rings) with a small skill moment, TV view for the crowd: cs-ninety-second-booth-with-queue; Three checkpoints in order, ending at a portal, about 20 s apart: pt-flow-runner-2min; Daytime lighting, no spooky or neon preset: none; Walking lane and checkpoint spacing kept within engine floor limits: none; Scoring 25 points off per hazard step, creator chose runner genre: none

**Build:** Calm first minute: first checkpoint 2 m ahead in plain view, no hazard before checkpoint 2 region, intro at 0:00-0:15: sp-players-first-time-vr; Hazards placed between stops, beside the lane, with clearance from stops and spawn: cs-hazard-on-spawn; Hazard pair between checkpoints 1 and 2, zig-zag between 2 and 3 as the key moment before the last third: rv-race-not-finished; Time-out ending: score counts and shows on leaderboard, kind last card, helper walks player out: rv-race-not-finished; Portal placed beyond a slow clean run so cut-off runs are possible; tie-break by earlier time at last checkpoint reached: rv-furthest-at-cutoff; Checkpoint count 3 and spacing 0.81 to 3.33 m on the 1.8 by 2.8 m floor: gn-runner-checkpoints-by-size; Spawn and checkpoint spacing kept small for a small floor: cs-too-many-checkpoints-small; Time limit set to 120 s matching the session length: cs-time-limit-range; Floor bounds x -0.9 to 0.9, z -1.4 to 1.4, lane 1.2 m wide, hazard radius 0.35 m: none; Daytime bright mall lighting, not night or neon: none
