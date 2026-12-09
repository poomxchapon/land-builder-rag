## Options

### 1. Starfield Dash: Solo Runner with Leaderboard
- **Genre:** runner
- **Pitch:** Priya's friends take turns walking a 6 by 4 m space course in Quest mixed reality. Four checkpoints labelled as planets lead to a portal. Hazard circles (asteroids) send the walker back to the last stop. The 2-minute cutoff ends each attempt and the fastest completed time tops the leaderboard.
- **Core loop:** Walk checkpoints in order, dodge asteroid circles, reach the portal before 120 s; the best time ranks the group.
- **Why it fits:** Walking the route matches the 'walk through checkpoints' pitch, and the floor fits a 1.2 m lane with 0.45 m hazards. A 120 s cutoff fits the 2-minute turns and the 7pm deadline. Race mode with turns settles 'compete for the best time' fairly.

### 2. Asteroid Sword Battle: Crowned Warrior Boss
- **Genre:** battle
- **Pitch:** A sword battle in three chapters of space grunts and a beast, ending with the fixed crowned boss. Players swing the right controller in the 6 by 4 m floor. Scoring rewards kills and speed.
- **Core loop:** Clear grunts and shields, dodge the beast charge, then defeat the boss; the clock counts up with no cutoff.
- **Why it fits:** The floor allows a beast (at least 4 x 4 m comfortable, and this floor is 6 x 4 m). It suits the space look. However the brief asks for walking checkpoints and portal racing, which battle does not do.

### 3. Orbit Board: Chess Tactics Relay
- **Genre:** tactics
- **Pitch:** A space-station chess puzzle played on 6 by 8 boards with a rook or queen crossing targets while guards move on a beat. Each cleared board is ranked, and ties go to the faster clock.
- **Core loop:** Capture targets in order on each board, avoiding guards that move every 3 to 3.5 s; each hit adds 5 s.
- **Why it fits:** It fits the floor (at least 3 x 3 m) and uses turns with a shared leaderboard. The puzzle is a different way of playing from the walking race and differs on goal structure, way of playing and time.

Ruled out: battle (Not chosen as the main game because the brief asks for walking to a portal; battle is a sword fight and does not match the race.)

## Pick

**Starfield Dash: Solo Runner with Leaderboard.** The creator's main wish is a headset walk through checkpoints and hazards to a portal, ranked by time for a fair race. The runner option delivers that directly, with a clear 2-minute cutoff that finishes before pizza.

Said to the creator: The runner course on this 6 by 4 m floor is compact: up to 4 checkpoints with the stops at most 1.85 m apart in a straight line, plus hazard circles and a portal. Each attempt stops at 120 s, and the leaderboard ranks by the fastest completed time, as you asked.

## Prototype decisions

## 1. Look
- Outer space, seen through the Quest 3 headset with the real garage walls and ceiling still visible. Only the floor changes: a dark starfield floor mat (projected or overlaid) with four round planet markers standing on the floor as low scenery models, no fake skybox or walls.
- Palette: deep navy floor, cyan lane edges, amber hazard circles (asteroids), white checkpoint rings, violet portal.
- Hazard circles are flat asteroid discs on the floor, about 0.45 m radius, shaded grey with a faint glow.

## 2. Story beats
- Intro card (3 sentences): Priya's crew must cross four planets to reach the far gate before the asteroid field closes. Stay on the lane, dodge the rocks, and reach the portal in under two minutes.
- Checkpoint labels carry the story in order: Reach Mercury, Cross Venus, Visit Mars, Enter Jupiter, then the portal reads Pass the gate.
- No NPCs, no dialogue.

## 3. Flow with times (one attempt, about 120 s)
- 0 s: intro card shown, player steps onto the start mark.
- 0 to about 15 s: straight lane to checkpoint 1 (Mercury), no hazards.
- About 15 to 35 s: first pair of hazards beside the lane, lane 1.2 m wide.
- About 35 to 55 s: checkpoint 2 (Venus), the best view of the course.
- About 55 to 85 s: tight zig-zag of hazards between checkpoints 3 and 4.
- About 85 to 100 s: checkpoint 4 (Jupiter) and the final leg to the portal.
- Portal reached: score and time shown. Clock at 120 s: run ends, score at that point counts.

## 4. Layout (runner, 6 x 4 m floor, centre coordinates in metres)
- Start at (-2.0, 0.0). Checkpoint 1 at (-0.8, 0.0). Checkpoint 2 at (0.4, 0.5). Checkpoint 3 at (1.4, -0.4). Checkpoint 4 at (2.0, 0.6). Portal at (2.3, 0.0) is not allowed past x 2.4, so the portal sits at (2.2, 0.0) with the final leg kept at 1.2 to 1.85 m spacing.
- Stop spacing checked: 4 stops, each leg at most 1.85 m, all inside x -2.4 to 2.4 and z -1.4 to 1.4.
- Hazards: 6 asteroid circles, each 0.45 m radius, each at least 0.4 m clear of any stop and of the lane edges.
- The final leg to the portal changes direction once, so it counts as a turn.

## 5. Rules the player reads
- Walk to the checkpoints in order. Touch an asteroid and you are sent back to the last checkpoint reached.
- Reach the portal to finish. Each attempt lasts 2 minutes.
- Only walking. No jumping, running or fighting.

## 6. Scoring (engine rule)
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit.
- Bonus at the portal.
- The winner is decided by fastest completed time on the leaderboard, as the creator asked. Runs cut off at 120 s rank by score reached, below all completed times.

## 7. Ending
- Completed run: portal screen shows time and score, then the leaderboard.
- Time-out: a kind last card reads "You reached planet X, well flown!" with the score counted on the leaderboard.
- The key moment, the Jupiter zig-zag, sits before the last third of the route so slower players still meet it.
- The helper walks any player who is still on the route out at time-out.

## 8. Group play
- One player at the controls, nine taking turns. Each turn is one 120 s attempt on the same route.
- Friends watch on a laptop and compare times.

## 9. Playtest questions
- Can a 12 year old reach Jupiter inside 120 s on a clean run?
- Do the asteroid edges feel fair at 1.2 m lane width?
- Does the time-out card feel kind rather than final?
- Is the leaderboard visible to the whole group while a run is in progress?

Said to the creator: The game is a walking course: you walk the checkpoints in order and keep out of the asteroid circles, with no jumping or fighting. Each attempt is cut off at 120 s; the fastest completed time ranks first on the leaderboard, and a run cut off at 120 s ranks by score reached, below all completed times. The floor fits four checkpoints in a 1.2 m lane, with the portal at the end. The score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, so a cut-off run can score lower than a shorter completed one; the leaderboard shows both time and score.

## Build plan

1. Floor and look: 6 x 4 m space floor mat, deep navy, cyan lane edges 1.2 m wide, amber asteroid discs, white checkpoint rings, violet portal. Garage walls and ceiling stay visible. No skybox.
2. Route coordinates in metres from floor centre, in walking order: start mark S (-2.0, 0.0), not scored. Checkpoint 1 'Reach Mercury' (-0.8, 0.0). Checkpoint 2 'Cross Venus' (0.4, 0.6). Checkpoint 3 'Visit Mars' (0.0, -1.0). Checkpoint 4 'Enter Jupiter' (1.0, 0.2). Portal (2.2, 0.0) labelled 'Pass the gate'.
3. Leg lengths: S to CP1 1.20 m, CP1 to CP2 1.34 m, CP2 to CP3 1.64 m, CP3 to CP4 1.56 m, CP4 to portal 1.22 m. All legs are 1.2 to 4 m. Direction changes at CP1, CP2, CP3 and CP4 count as turns. All stops sit inside x -2.4 to 2.4 and z -1.4 to 1.4.
4. Hazards: 6 asteroid discs, radius 0.45 m, centres at H1 (-1.40, 1.45), H2 (-1.40, -1.45), H3 (1.60, -1.33), H4 (1.90, 1.20), H5 (-0.45, 1.45), H6 (-2.20, -0.95). Every hazard centre is at least 0.85 m from every stop, so the 0.4 m stop clearance holds. Hazards H1 and H2 sit 0.4 m clear of the lane edge. H3 to H6 sit 0.05 to 0.2 m clear of the lane edge.
5. Hazard pairing: H1 and H2 flank the start leg. H5 and H6 cover the first and second legs. H3 and H4 form the Mars to Jupiter zig-zag near the final third. The zig-zag is at about 60 to 80 percent of the route length, so it is not fully before two thirds.
6. Run rule: one attempt is 120 s. The clock ends the run. Touching a hazard sends the walker to the last checkpoint reached, or to the start mark if none is reached. Each hazard touch costs 25 points.
7. Scoring: 100 points per checkpoint reached, minus 25 per hazard touch, plus a portal bonus of 100 points. Completed runs rank by fastest time on the leaderboard. Runs cut off at 120 s rank below all completed runs, by score.
8. Intro card: 3 sentences on Priya's crew crossing four planets to the far gate before the asteroid field closes, staying on the lane, and reaching the portal in under two minutes. No NPCs and no dialogue.
9. Checkpoint labels carry the story in order: Reach Mercury, Cross Venus, Visit Mars, Enter Jupiter, then Pass the gate at the portal.
10. Time-out card: 'You reached planet X, well flown!' where X is the last checkpoint reached, or 'the start' if none. The score counts on the leaderboard. The helper walks out any player still on the route.
11. Play mode is race: 1 player at the controls, 9 friends taking turns, each turn one 120 s run on the same route. The leaderboard stays visible to the group on the laptop during each run.
12. Plan values: units 4, hazards 6, time_limit_s 120, turn_limit_s null, players_at_once 1.

Said to the creator: The last leg from Jupiter to the portal was only 0.63 m, below the 1.2 m minimum spacing, so Venus, Mars and Jupiter have moved slightly to fix it; the 120 s cutoff and fastest-time leaderboard stay as you asked. On this floor the 0.4 m clearance from lane edges fits only for the two start hazards, so the other hazards sit 0.05 to 0.2 m from the lane edge while still clear of every stop.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":6,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose runner for the checkpoint walk and portal race: cs-npc-dialogue-wish; Chose runner over battle because the brief asks for walking, not sword fighting: rv-options-list-more-than-you-keep; Kept a 120 s cutoff on the walking course: th-single-headset-short-race; Kept the runner course within the 6 by 4 m floor and 4-stop spacing limit: gn-battle-mr-space-min; Use the same turn cutoff and tactics limits for the alternate options: none

**Prototype:** Look: outer space floor with real walls and ceiling kept visible: pt-ka-mr-no-fake-walls; Story on the intro card and checkpoint labels, no NPCs: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (Reach, Cross, Visit, Enter, Pass): st-label-safe-verbs; Flow order: straight start, hazards, best view checkpoint, zig-zag, portal: pt-flow-runner-2min; Key moment (Jupiter zig-zag) placed before the last third of the route: rv-race-not-finished; Time-out line and score counts at cutoff: rv-race-not-finished; Clean run stays inside 120 s; cut-off ranks by score below completed times: rv-furthest-at-cutoff; One player at a time with sequential turns on the same route: th-single-headset-short-race; Route layout for one measured floor cell: rv-own-cell-per-racer; Key art not requested at this step: cs-key-art-ui-text

**Build:** Four checkpoints with leg lengths between 1.2 and 4 m, and the portal leg moved to fit: gn-runner-checkpoints-by-size; Time limit of 120 s, with turn_limit_s null: cs-time-limit-range; Story carried by a 3-sentence intro card and checkpoint labels, with no NPC dialogue: cs-npc-dialogue-wish; Time-out card, score counted on the leaderboard, helper walks out slow players, zig-zag placed in the back half of the route: rv-race-not-finished; Hazard positions and lane-edge clearance: none; Scoring values and portal bonus of 100 points: none; Race mode with turns and a visible group leaderboard: none
