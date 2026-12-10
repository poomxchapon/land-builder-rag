## Options

### 1. Starfield Dash
- **Genre:** runner
- **Pitch:** Nine girls take turns walking a five-stop space route across the garage floor, dodging asteroid circles to reach a portal. Each run is timed, and the fastest finished time tops the leaderboard. It settles 'compete' by making the ranking a plain stopwatch time on one shared course.
- **Core loop:** Walk to stop 1, then 2, 3, 4 and 5 in order, steering around asteroid hazards that send you back to the last stop. Reach the portal before the 120 s cutoff. Five stops zigzag between 1.2 and 4 m apart, with about 2.3 m between neighbours, all inside the 6 x 4 m floor.
- **Why it fits:** Matches the creator's fastest-time rule exactly, works on one headset with turn-taking, and fits the walkable floor. The 2-minute cutoff suits each go.

### 2. Starfall Champion
- **Genre:** battle
- **Pitch:** One player at a time fights a chapter of space grunts and a beast, then the crowned boss, with a sword in mixed reality. It settles 'compete' by ranking scores rather than times, so speed only counts as a bonus.
- **Core loop:** Swing the sword to clear grunts and shields, dodge the beast's charge, then defeat the boss. Score comes from kills, cleared chapters and a speed and health bonus on a win.
- **Why it fits:** The 6 x 4 m floor fits a beast and meets the 3 x 3 m minimum. It is a strong alternative for a sword-loving group, but it has no clock, so it drops the fastest-time rule the creator asked for.

### 3. Starboard Boards
- **Genre:** tactics
- **Pitch:** Players solve chess-piece puzzles on 6 x 8 space boards, with guards that move on a beat. It settles 'compete' by ranking boards cleared first and time second, which breaks the assumption that the game is a walk at all.
- **Core loop:** Move the single player piece to capture targets in order while avoiding guards that move every 3 to 3.5 s. Each hit adds 5 s to the clock, and you have 3 hearts.
- **Why it fits:** It is a different loop and a different ranking. It needs the mouse on PC or at least 3 x 3 m of floor in mixed reality, and it does not rank by plain fastest time, so it is kept only to test the walking assumption.

## Pick

**Starfield Dash.** The runner is the only option that keeps the creator's walkable checkpoints, hazards and portal, and ranks players by plain fastest time. It works on one headset in turns and fits the 6 x 4 m floor.

Said to the creator: The leaderboard will rank finished runs by time, and each run stops at 120 s. The five stops must fit the garage floor, so the course is a zigzag rather than a long straight line. Lighting will use a studio preset because the garage light is steady.

## Prototype decisions

## 1. Look
- Outer space garden of stars on a dark navy floor. Asteroid hazards are grey-brown rock circles about 0.45 m in radius. Stops are glowing cyan beacons, and the portal is a violet ring.
- Mixed reality: only the floor changes. The real garage walls and ceiling stay visible. No fake sky or skybox. Scenery stands on the floor and is kept lower than the real room.
- Rug over the drain stays put; the course is laid out to avoid it, or the rug area is treated as a hazard-free zone.

## 2. Story beats (on intro card and checkpoint labels only)
Intro card (3 sentences): The Starfield garden is drifting, and its last portal is failing. Five beacons still burn along a safe lane through the asteroids. Walk the lane, stay clear of the rocks, and reach the portal before the light fades.
Checkpoint labels use arrival verbs (reach, pass, visit, light):
- Stop 1: "Light the first beacon."
- Stop 2: "Pass the drifting moon."
- Stop 3: "Visit the silent station."
- Stop 4: "Reach the fifth beacon's lane."
- Stop 5: "Reach the last beacon."
- Portal: "Enter the portal."
At time-out: "Time is up. Your score counts. Well walked."

## 3. Flow (120 s per go, about 20 s between stops)
- 0:00 Intro card, player stands at start.
- 0:10 Stop 1, easy straight leg.
- 0:30 First hazard pair beside leg 2.
- 0:50 Stop 3 (best view of the garden, mid-route, before two-thirds mark).
- 1:10 Tight zig-zag hazards before stop 4.
- 1:30 Stop 5.
- 1:40 Portal, run ends, score and time shown.
- 2:00 Cutoff; time-out card if the portal is not reached.
Key moment (stop 3 view) sits before the last third, so slow players still meet it.

## 4. Layout (6 x 4 m floor, 5 stops)
- Stops lie in a zig-zag across the centre, all within x -2.4 to 2.4 and z -1.4 to 1.4 m, with 1.2 to 4 m spacing and about 2.3 m between neighbours.
- Each stop is at least 0.4 m clear of any hazard edge; walking lane 1.2 m wide.
- Route total is about 15 m; a clean run takes well under 40 s, so the cutoff is well beyond one turn.
- The leg from stop 5 to the portal goes straight forward, no reversal.
- Helper stands at the open edge of the cell, not in a corner.

## 5. Rules the player reads
- Walk to each beacon in order. Touch an asteroid and you return to the last beacon.
- Reach the portal before the 2-minute cutoff.
- A run ends at the portal or at time-out.
- Score: 100 per beacon, minus 25 per asteroid hit, plus a portal bonus.
- Winner: fastest finished time on the leaderboard. A run cut off at time-out ranks by score, below all finished runs.
- Tie-break: lower time at the last checkpoint reached, then fewer hazard hits.

## 6. Scoring
- 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus at finish.
- Leaderboard shows finished time first; unfinished runs show score and checkpoints reached.

## 7. Ending
- Finishing: portal tone, score and time shown, then next player.
- Time-out: "Time is up. Your score counts. Well walked." Helper walks the player out of the lane.

## 8. Playtest questions
- Does one lap take under 2 minutes for a first-timer?
- Do asteroid hits send players back too far or just far enough?
- Is the stop 3 view seen by every player, including slow ones?
- Does the rug or drain interfere with any stop or hazard?
- Do the labels read clearly in the two seconds shown?
- Is 25 points per hit felt as fair by the players?

Said to the creator: The game is a walking course: players walk between checkpoints and avoid asteroid circles, with no jumping, shooting or climbing, as briefed. The engine will show a score of 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, and the leaderboard ranks finished runs by fastest time as you asked. A run cut off at 120 seconds ranks below all finished runs by score, and ties go to the lower time at the last checkpoint reached. The floor allows at most about 2.8 m between three stops and 1.85 m between four, so the five-stop route is laid out as a tight zig-zag inside the 6 x 4 m floor.

## Build plan

1. Format: runner, race mode, 1 player at the controls, 9 girls taking turns. Turn limit and game time limit: 120 s per go.
2. Floor: 6 x 4 m cleared garage floor. Usable area x -2.4 to 2.4 m, z -1.4 to 1.4 m (0.6 m margin kept clear at every edge). Rug over the drain: treat the rug area as hazard-free and keep all stops and hazards off it.
3. Look: dark navy floor with star-garden scenery standing on the floor, kept lower than the real room. No skybox and no fake walls or ceiling; real garage stays visible. Asteroids are grey-brown rock circles, radius 0.45 m. Stops are glowing cyan beacons. Portal is a violet ring.
4. Checkpoints: 5 stops in a zig-zag across the centre, all centre points within x -2.4 to 2.4 and z -1.4 to 1.4. Spacing between consecutive stops 1.2 to 4 m, about 2.3 m between neighbours. Keep each stop at least 0.4 m clear of any hazard edge. Stops in a corner are not allowed; the helper stands at the open edge of the cell.
5. Hazards: 6 asteroid circles, radius 0.45 m, placed in the hazard pairs beside leg 2, before stop 3 and in the tight zig-zag before stop 4. Each hazard edge at least 0.4 m from any stop. Walking lane 1.2 m wide.
6. Portal leg: from stop 5 the route goes straight forward to the portal with no reversal. Keep it within the same spacing limits as the other legs.
7. Route length about 15 m (within the 20 m walkable ceiling at 0.5 to 1 m/s). A clean run is well under 40 s, so the 120 s cutoff is well beyond one turn.
8. Flow: 0:00 intro card at start. 0:10 stop 1 (straight leg). 0:30 first hazard pair beside leg 2. 0:50 stop 3 (key view, mid-route, before two-thirds mark). 1:10 tight zig-zag hazards before stop 4. 1:30 stop 5. 1:40 portal, run ends, score and time shown. 2:00 cutoff.
9. Intro card, 3 sentences: The Starfield garden is drifting, and its last portal is failing. Five beacons still burn along a safe lane through the asteroids. Walk the lane, stay clear of the rocks, and reach the portal before the light fades.
10. Checkpoint labels (shown about 2 s on arrival): Stop 1 "Light the first beacon." Stop 2 "Pass the drifting moon." Stop 3 "Visit the silent station." Stop 4 "Reach the fifth beacon's lane." Stop 5 "Reach the last beacon." Portal "Enter the portal." Time-out "Time is up. Your score counts. Well walked."
11. No NPCs or dialogue. Helper and any scenery are still models beside the route only; the labels carry all story lines.
12. Scoring (engine rule): 100 per checkpoint, minus 25 per hazard hit, plus portal bonus at finish. Leaderboard shows finished time first; unfinished runs show score and checkpoints reached, ranked below all finished runs.
13. Tie-break: lower time at the last checkpoint reached, then fewer hazard hits.
14. Ending: finish plays portal tone, shows score and time, then next player. Time-out shows the time-out label, the helper walks the player out of the lane.
15. Audio: built-in short tones only. No music, voice or player sound is designed.
16. Scenery animations loop continuously, not on arrival.
17. Checkpoint count: 5 is within the 3 to 6 range for a small (2.5 to under 5 m usable) floor, spacing 1.2 to 4 m.

Said to the creator: The leaderboard follows your rule: fastest finished time ranks first. The game engine also records a score (100 per stop, minus 25 per hazard hit, plus a portal bonus), and unfinished runs at the 2-minute cutoff rank by that score below all finished times. The course keeps to the 6 x 4 m floor and the rug area is kept hazard-free.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":6,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Use the runner genre with a fastest-time leaderboard and turn-taking on one headset: th-single-headset-short-race; Keep three options that differ in genre, goal, way of playing and time: rv-options-list-more-than-you-keep; Five stops zigzagging 1.2 to 4 m apart inside x -2.4 to 2.4 and z -1.4 to 1.4: engine limit: runner on this floor; Each run is capped at 120 s and the portal ends it: engine limit: runner time and play rules; Studio lighting for an indoor garage with steady light: sp-light-preset-by-venue; Story lives on the intro card and checkpoint labels, not in conversations: cs-npc-dialogue-wish

**Prototype:** Mixed reality look: only the floor changes, real walls and ceiling stay visible, no skybox: pt-ka-mr-no-fake-walls; Story carried on the intro card and in checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (light, pass, visit, reach, enter): st-label-safe-verbs; Key moment at stop 3, before the last third of the route, and a kind time-out line: rv-race-not-finished; Clean run well under one turn; tie-break by time at last checkpoint then hits; score ranks cut-off runs: rv-furthest-at-cutoff; Route kept to one cell on the floor, single player at the controls: rv-own-cell-per-racer; Short 2-minute flow with about 20 s between stops: pt-flow-runner-2min; Outer space look kept as neon-free garden of stars; no key art prompt needed at this step: none

**Build:** Runner format, race mode, one player at controls with turn-taking, 120 s go and time limit: cs-time-limit-range; Five checkpoints within the small-floor count and 1.2 to 4 m spacing: gn-runner-checkpoints-by-size; Story only on intro card and checkpoint labels, no NPC dialogue; helper is a scenery model: cs-npc-dialogue-wish; Stops kept off the cutoff-limited route; key stop 3 view placed before two-thirds mark; time-out ending with score counting and helper walks player out: rv-race-not-finished; Clean run well under 40 s so the 120 s cutoff is beyond one turn; tie-break by checkpoint time then hits; ranking by checkpoints/score decided by score: rv-furthest-at-cutoff; Floor bounds x -2.4 to 2.4 and z -1.4 to 1.4, 0.4 m hazard clearance, 1.2 m lane, straight portal leg, no corner stops: none; Rug area treated as hazard-free zone: none; Built-in tones only, no audio design; scenery animation loops: none
