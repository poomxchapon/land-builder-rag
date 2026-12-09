## Options

### 1. Star Path
- **Genre:** runner
- **Pitch:** Ava or Leo walks a short lane of 3 to 4 star checkpoints across the living room, steps around small lava puddles, and reaches a magic door on the sofa side.
- **Core loop:** Walk to the next star, avoid the lava circles (a hit sends you back to the last star), reach the door. Turns are 3 minutes; the session ends when the time sound plays or the door is reached.
- **Why it fits:** Fits a 3.5 x 3 m floor with a short loop; the walk is gentle and safe for a 6-year-old; both siblings can finish without any scoring pressure.

### 2. Lantern Trail
- **Genre:** runner
- **Pitch:** A slightly longer route of 4 stars with one lava puddle placed after the second star, so the path changes direction once before the door.
- **Core loop:** Walk the star route in order, avoid the lava puddles, carry the lantern journey to the portal. Each turn is 3 minutes and then the other sibling takes over.
- **Why it fits:** Gives a different route shape with a single change of direction, which differs from Star Path in its turn and hazard placement while staying on the same walking genre.

### 3. Friendly Foes Chapter
- **Genre:** battle
- **Pitch:** A sword battle with grunts only, against a single gentle boss at the end, in a setting that reads as cosy toy-soldier play.
- **Core loop:** Clear grunts with sword swings, reach the boss, and win the fight. Clock counts up with no time limit.
- **Why it fits:** Tests the brief's assumption that battle cannot work in a living room; the floor is 3.5 x 3 m and battle needs at least 3 x 3 m, so it is a valid but borderline test option, not a recommendation.

Ruled out: tactics (The brief's floor is 3.5 x 3 m, so tactics squares would be cramped at about 0.4 m each; the engine requires at least 3 x 3 m and the cramped result would be unfair for a 6-year-old.); battle (Battle is technically allowed at 3 x 3 m, but the floor only leaves about 2 m of fighting space and no beast is allowed, so it feels cramped and conflicts with the creator's wish for a gentle, fair game.)

## Pick

**Star Path.** Star Path is the clearest fit for a shared living room and the brief's wish for a fair, short, cosy walk. It keeps both siblings able to reach the door, and the 3-minute turn respects the wish for a timed session.

Said to the creator: I picked Star Path as a short walking course with 3 to 4 stars and lava puddles, ending at a magic door. Each turn is 3 minutes and then a sound tells the twins to swap. Because you asked for no winner, the game will not show a score or ranking; both can reach the door. Lighting will use the default indoor preset to match your living room lights.

## Prototype decisions

## Star Path: prototype plan

**Look**
- Living room in mixed reality on the Quest 3. The real room stays visible; only the floor is changed.
- Floor reads as solid: the walking lane is kept visually empty. Hazards are flat glowing ember marks on the floor, about 0.35 m radius, not a lava skin covering the floor.
- Stars are small glowing star markers at the checkpoints; the magic door is a soft-lit arch placed on the sofa side of the route.
- Warm, calm palette (deep amber, soft gold, dark blue floor glow). No scary effects.
- Sofa is treated as an obstacle and kept outside the route.

**Story beats**
- Intro card (2 to 3 sentences): a magic door is waiting across the living room, and the stars will light the way. Avoid the lava puddles.
- Checkpoint labels carry the story in order, using arrival verbs only (for example: "Reach the first star", "Light the second star", "Pass the last star to find the door").
- No characters, no talking, no choices.

**Flow (one turn, 180 s)**
- 0:00 Intro card, player sees the route.
- 0:10 Walk to checkpoint 1 (straight, no hazards).
- 0:30 Hazard pair beside the lane.
- 0:50 Checkpoint 2.
- 1:10 Hazard circle that bends the lane.
- 1:30 Checkpoint 3 with the best view of the door.
- 1:50 Walk to the portal on the sofa side.
- The run ends at the portal, or when the 180 s time sound plays.

The route has 3 to 4 checkpoints on a loop inside x -1.15 to 1.15 m and z -0.9 to 0.9 m, spaced 0.81 to 2.92 m apart, with a walking lane 1.2 m wide.

**Rules the player reads**
- Walk to each star in order.
- Stay out of the lava circles. Touching one sends you back to the last star.
- Reach the magic door to finish.
- Each turn lasts 3 minutes. A sound tells you to swap.
- Everyone keeps about 1.2 m apart when sharing the floor.

**Scoring**
- The engine scores 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal.
- The creator wants no visible winner. The kids see no score. The engine still records it, so the adult may view it.
- Both players reaching the door is the success state. No winner is announced.

**What happens at the end**
- Reaching the portal: a warm final card says the door has opened for both players.
- Time-out: a kind card says how far the player got (for example: "You lit three stars. Your turn is done, well walked."). The helper walks them out. The score reached counts on the adult view.
- The key moment (the portal glowing on the sofa side) comes before the last third of the route, so a slow player still sees it.

**Playtest questions**
- Can a 6-year-old see the ember marks clearly on the floor?
- Does 3 minutes feel right for one walk through the route?
- Do both siblings reach the door in a normal turn?
- Does the sofa-side portal read well from the TV view?
- Is the lane wide enough to walk without touching the sofa or coffee table?
- Does sharing the floor stay calm with 1.2 m between them?

Said to the creator: This is a runner, walking from star to star in order and keeping out of the lava circles to reach the magic door, as you asked. The engine's score takes 25 points off per lava hit and adds points per star, but the kids will see no score and no winner is announced; both reaching the door is the success. Each turn is 3 minutes and ends with a sound. The route fits your floor, with the sofa kept outside the walking lane.

## Build plan

1. Genre: runner. Floor limits: x -1.15 to 1.15 m, z -0.9 to 0.9 m (0.6 m edge margin kept). Walking lane 1.2 m wide.
2. Start point (not a stop): (-1.00, -0.70). The player walks in from here.
3. Checkpoint 1: (-0.90, -0.60). Label: 'Reach the first star'. Distance from start: about 0.14 m, so the start leg is only a short step.
4. Checkpoint 2: (0.00, 0.30). Label: 'Light the second star'. Distance from checkpoint 1: 1.27 m.
5. Checkpoint 3: (0.90, -0.50). Label: 'Pass the last star to find the door'. Distance from checkpoint 2: 1.20 m.
6. Magic door (portal): (1.00, 0.70), soft-lit arch on the sofa side (assumed to be the +x edge; confirm before build). Leg from checkpoint 3: 1.20 m, within the 0.81 to 2.92 m spacing. The route turns at checkpoint 3, which is allowed.
7. Lava hazard A: circle, radius 0.35 m, centre (-0.80, 0.20). Beside the lane between checkpoints 1 and 2. Centre distance to checkpoint 1 is 0.81 m and to checkpoint 2 is 0.81 m, both above the 0.65 m needed for the 0.3 m clearance.
8. Lava hazard B: circle, radius 0.35 m, centre (0.12, -0.48). Sits on the leg from checkpoint 2 to checkpoint 3 and bends the lane. Centre distance to checkpoint 2 is 0.78 m and to checkpoint 3 is 0.78 m.
9. Total hazards: 2 (the plan's count). The prototype flow's hazard pair is shown as hazard A plus hazard B at the planned timings.
10. Route length is about 4 m (start to door). Walking at 0.5 to 1 m/s takes under 10 s, so the rest of the 180 s turn is looking around and waiting for the next player.
11. Time limit: timeLimit = 180 s, one turn. players_at_once = 1. Do not set null: the turn sound at 180 s is the session end.
12. Floor clearance check: sofa and coffee table must stay outside the 1.2 m lane and the 0.6 m edge margin. Verify on the real floor during setup.
13. Stop-to-stop spacing check: 0.81 to 1.27 m for all legs, inside the 4-stop limit of 0.97 m for a straight line; the route is not straight, so the limit is not triggered.
14. Intro card (2 sentences): 'A magic door is waiting across the living room. Light the stars to show the way, and step around the lava puddles.'
15. On-screen rules: walk to each star in order; touching a lava circle sends you back to the last star; reach the magic door to finish; the turn ends at the door or at 180 s; the score reached at time-out counts.
16. Scoring (engine, hidden from the kids): 100 per checkpoint, minus 25 per lava hit, plus a bonus at the door. The adult view can show it. No winner is announced; both players reaching the door is the success state.
17. Portal glow is a looping scenery animation visible from the start, so the key moment is seen early, well before the last third of the route.
18. Arrival at each star: engine shows its label for about 2 s, adds points, plays a short tone. No other event is triggered there.
19. Portal end card: 'The door has opened for you both.'
20. Time-out card: 'You lit N stars. Your turn is done, well walked.' N is the number of stars reached. The helper walks the player out.
21. Audio: built-in tones only (arrival tone and the 180 s turn-swap tone). No music, no voice.
22. Players: one at a time, taking turns; the second player walks the same route on their turn, and players keep about 1.2 m apart on the shared floor.

Said to the creator: The plan sets 2 lava circles, so the prototype's hazard pair and the bending circle are built as 2 hazards: one beside the lane and one that bends it. The route uses 3 stars, the number the plan fixes, and the sofa side is assumed to be the +x edge, so confirm it before build. The score is recorded and shown only in the adult view, no winner is announced, and both reaching the door is the success state, as you asked.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":2,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}

**Options:** Runner genre as the lead option for a living room floor: cs-living-room-family; Gentle, shared first MR session with no scares: sp-gentle-first-mr-for-young-child; Default indoor lighting matching living room lights: sp-light-preset-by-venue; Three options chosen to differ in route shape and hazard placement: rv-options-list-more-than-you-keep; Battle excluded because the floor is under 4 x 4 m and beast play is not possible: gn-battle-mr-space-min; Tactics excluded because the floor is cramped for the board size: gn-battle-mr-space-min; Route stop spacing kept within the 3 to 4 checkpoint limits on the 2.3 x 1.8 m walkable area: none; No winner and no score shown, as the creator asked: none; Session length set to 180 s with a timed sound to swap turns: none

**Prototype:** Runner genre with 3 checkpoints, walk in order, hazard circles send back, portal ends the run: cs-living-room-family; Intro card carries the story; checkpoint labels use arrival verbs; no NPC dialogue: cs-npc-dialogue-wish; Checkpoint labels are arrival verbs such as reach, light, pass: st-label-safe-verbs; Hazards as flat ember marks on solid floor, lane kept empty, no floor skin: sp-floor-art-keeps-feet-visible; Route inside the floor limits, 3 checkpoints with 0.81 to 2.92 m spacing, lane 1.2 m, 0.6 m edge margin: limit: runner on this floor; Time-out counts the score reached and a kind time-out line; key moment placed before last third: rv-race-not-finished; Shared floor rule of about 1.2 m between players on a small floor: rv-shared-route-spacing; Score kept from kids, no winner announced, both reaching the door is success: none; Two-minute-style flow with about 20 s between checkpoints: pt-flow-runner-2min; No intro-card scoring or tie-break needed since no winner is decided: rv-furthest-at-cutoff; Warm calm palette and no scary effects for a 6-year-old: cs-living-room-family

**Build:** 3 checkpoints on a loop-free route inside the floor limits: gn-runner-checkpoints-by-size; Small room: 3 to 6 checkpoints, not 8 or more: cs-too-many-checkpoints-small; Checkpoint spacing between 0.81 and 1.27 m, within engine limits: gn-runner-checkpoints-by-size; timeLimit 180 seconds, one turn, not minutes and not null: cs-time-limit-range; Story on the intro card and checkpoint labels only, no NPCs or dialogue: cs-npc-dialogue-wish; Score at time-out counts; kind time-out card; helper walks player out: rv-race-not-finished; Portal glow visible from the start, before the last third of the route: rv-race-not-finished; No furthest-at-cutoff winner rule; no winner announced: rv-furthest-at-cutoff; Hazard clearance 0.65 m centre-to-stop so the 0.3 m edge gap holds, radius 0.35 m: none; Sofa side portal placed at (1.00, 0.70), +x edge assumed: none; Two lava circles instead of three, to match the plan's hazards count: none; Built-in tones only for arrival and turn-swap; no music or voice: none
