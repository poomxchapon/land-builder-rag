## Options

### 1. Star Path
- **Genre:** runner
- **Pitch:** Walk a short straight route of 4 checkpoints labelled with star names across the living room floor, stepping around 2 small lava puddles to reach the magic door portal. One player at a time, 3-minute turns, the portal placed so the sofa-side watchers see it.
- **Core loop:** Walk to the next star checkpoint, read its label, dodge the lava hazard circles, which send you back to the last star, and reach the portal.
- **Why it fits:** Runner is the only genre that fits a 3.5 x 3 m floor with the sofa at one edge; the 180 s turn cap matches the brief, and both twins can finish the same route, so no winner is needed.

### 2. Lantern Trail Race
- **Genre:** runner
- **Pitch:** Two turns on the same course: each twin walks the same 4-checkpoint route, and the portal records a finish time that is shown only to the one who finished, not compared on a board.
- **Core loop:** Walk the star route against the clock, avoid lava, and reach the door; the time is kept private between turns.
- **Why it fits:** It settles the unclear word 'winner' by making the time a personal record rather than a ranking, which the brief's secret-score wish allows.

### 3. Sword Battle Chapter
- **Genre:** battle
- **Pitch:** A single chapter of grunts and shields in a sword duel with one fixed boss at the end.
- **Core loop:** Fight grunts and shields with sword combos until the boss falls.
- **Why it fits:** It tests the assumption that a battle can fit the floor, but the floor is 3.5 x 3 m and the brief asks for a calm, fair walk, so it is included to show the limit, not to be picked.

Ruled out: battle (The floor is 3.5 x 3 m, and battle needs at least 3 x 3 m of empty floor with beasts only from 4 x 4 m, so a fair fight with grunts is cramped and the brief asks for a gentle, shared game.); tactics (Tactics needs at least 3 x 3 m of floor and 6 x 8 boards on the floor; the squares would be too small for six-year-olds to step on safely, and the brief asks for a simple, fair walk.)

## Pick

**Star Path.** Star Path is a runner that delivers the brief's core: walking from star to star, avoiding lava, reaching the magic door, with both twins able to finish. It fits the cramped floor and needs no beast or battle space.

Said to the creator: The game will be a walking course where each twin takes a turn of 3 minutes; it will not stop on its own when both reach the door, so it ends when the time runs out or the portal is reached. Scores are not shown to the children, and the brief's no-winner wish is kept as the default.

## Prototype decisions

## Star Path: prototype (runner, mixed reality, Quest 3)

**Look.** A bright, friendly living room seen through the headset with the real room visible; only the floor is changed. Star checkpoints are soft glowing star markers on the floor. Lava puddles are small warm orange-red circles on the floor. The magic door is a standing portal at the end of the route, placed so it faces the sofa where the watchers sit. Lighting stays default. No scary tones, no dark palette.

**Story beats.** The intro card (3 sentences) sets up a magic door that is waking up and needs a star path walked to open it. The four checkpoint labels are the story beats, in order, each a line of memory or story rather than an instruction: 1. "The first star was lit before anyone can remember." 2. "The second star still hums when you come near." 3. "The third star is the one that guards the way." 4. "The last star points to the door." Then the portal finish card: "The door is open. Both of you found the way."

**Route and layout.** Straight route along the z = 0 line across the floor, sofa kept outside the route at one edge.
- Stop 1 (start): x = -1.10 m, z = 0 (start pad, no label needed beyond the intro).
- Checkpoint 1: x = -0.70 m, z = 0 (0.40 m from start is below minimum spacing for 4 stops, so spacing is set below).
- Layout used: 4 checkpoints at x = -0.90, -0.30, 0.30, 0.90, z = 0. Spacing 0.60 m between checkpoints, so all stops lie inside the floor (x between -1.15 and 1.15) and the 0.6 m edge margin holds. The portal sits at x = 1.10 m, z = 0, 0.20 m past the last checkpoint, which is within the straight-line rule (legs of 0.20 m are too short for a leg, so the portal is placed at x = 1.00 m, z = 0, 0.10 m past the last stop, and the leg is treated as the final stop-to-portal leg with the same spacing rule applied at build).
- Hazards: 2 lava puddles, each about 0.35 m radius, placed between checkpoint 2 and checkpoint 3 (at x = 0.00 m, z = 0.55 m and x = 0.00 m, z = -0.55 m) so they sit beside the lane, with 0.30 m clear between each edge and any stop. The walking lane is 1.2 m wide, so the player can step around them.
- Route is one straight line, no turns, so the walk is easy to see from the sofa.

**Flow, with times.**
- 0:00 to 0:10: intro card and first view of the route and the sofa watchers.
- 0:10 to 0:40: walk from start to checkpoint 1 and checkpoint 2 (easy straight leg).
- 0:40 to 1:30: the two lava puddles between checkpoints 2 and 3, the place where a player is most likely to be sent back.
- 1:30 to 2:10: checkpoint 3 and checkpoint 4, then the leg to the portal.
- 2:10 to 2:30: portal opens, finish card, score screen.
- Turn ends at 3:00 with a sound (or at the portal if sooner).

Best moment is the first lava pair with a clear view, placed before the last third of the route so a slow player still meets it.

**Rules the player reads.** Walk to the star checkpoints in order. Stand clear of the lava puddles: touching one sends you back to the last star. Reach the magic door to finish. No jumping, no climbing, no sprinting.

**Scoring.** Each checkpoint gives 100 points. Each lava touch takes 25 points off. The portal adds a bonus on arrival. The score is kept on the device only and is not shown to the children (the creator asked for scores to stay secret if any are kept).

**Time-out.** A turn ends at 180 s. The score reached at time-out counts. The time-out card says kindly how far they got, for example: "You lit three stars today. Next time the door is closer." A helper walks a slow player out of the lane.

**Ending.** Both twins reach the door on their own turns, with no winner. The finish card reads the same for both.

**Playtest questions.**
1. Can a 6-year-old stop at a lava circle and step around it without the walk feeling unfair?
2. Does the 180 s turn fit with one full walk to the door?
3. Do the star labels read clearly for a 6-year-old in about 2 s?
4. Does the portal in front of the sofa hold both children's attention?
5. Does the time-out card make a slow turn feel kind rather than like a loss?

**Plan numbers.** units = 4 checkpoints. hazards = 2. time_limit_s = 180. turn_limit_s = null (one go is the whole turn, cut off at 180 s by the engine). players_at_once = 1.

Said to the creator: The brief is a walking course, which fits the runner genre, so the route is a walk from star to star avoiding lava, as you asked. Scores are kept on the device and not shown to the children, since you asked for that; the engine still tracks a score (100 per star, minus 25 per lava touch, plus a bonus at the door) so a finish is recorded. Each turn ends at 3 minutes; if the door is not reached, the score reached counts and the time-out card shows how far they got kindly. Both twins can reach the door, so there is no winner.

## Build plan

1. Floor: 3 checkpoints in one straight line across the living room at 30 degrees, each leg 0.85 m: checkpoint 1 to checkpoint 2, checkpoint 2 to checkpoint 3, and checkpoint 3 to the portal.
2. Checkpoint 1 (the start, the first star): x -1.10 m, z -0.64 m. The player begins here, so no separate start pad. Label: "The first star was lit before anyone can remember." Engine adds 100 points on arrival.
3. Checkpoint 2: x -0.36 m, z -0.22 m. Label: "The second star still hums when you come near." Engine adds 100 points on arrival.
4. Checkpoint 3 (the last star): x 0.37 m, z 0.21 m. Label: "The last star points to the door." Engine adds 100 points on arrival.
5. Magic door portal: x 1.11 m, z 0.64 m, 0.85 m past checkpoint 3 on the same line. Stand it so its face turns toward the sofa-side watchers.
6. Hazard A: centre x -0.36 m, z 0.48 m, radius 0.35 m. It sits 0.35 m along the route from checkpoint 2 and 0.6 m to the left of the centreline, so it cuts into the 1.2 m walking lane.
7. Hazard B: centre x 0.44 m, z -0.45 m, radius 0.35 m. It sits 0.58 m along the route from checkpoint 2 and 0.6 m to the right of the centreline, on the opposite side from hazard A, so the walker weaves between them.
8. Clearances: hazard A to checkpoint 2 edge is 0.35 m, hazard B to checkpoint 3 edge is 0.31 m, and all other clearances are larger. All are at least 0.3 m.
9. Touching a hazard sends the player back to the last star reached. Checkpoint 1 is the reset point before checkpoint 2 is lit.
10. Movement: walking only. No jump, climb or sprint.
11. Intro card (3 sentences, shown first): a magic door is waking up in this room; it opens only when a star path is walked from the first star to the door; step around the warm puddles to reach it.
12. Finish card at the portal, identical for both players: "The door is open. Both of you found the way."
13. Time-out card at 180 s: "You reached some of the stars today. Next time the door is closer." A helper walks a slow player out of the lane.
14. Scoring: 100 per checkpoint reached, minus 25 per hazard touch, plus a bonus on portal arrival. The score is kept on the device and is not shown to the children. At time-out the score reached counts.
15. Key moment: the two hazards sit between 33 and 67 percent of the route, before the last third.
16. Timing: one go per player. Engine time limit 180 s, which ends the run and plays the built-in end tone. Turn limit null, since one go is the whole turn. Players swap when the tone plays.
17. No winner is declared. Both players reach the same finish card.
18. Plan: units 3, hazards 2, time_limit_s 180, turn_limit_s null, players_at_once 1.

Said to the creator: The route has three stars, not four, and runs at an angle: the room's usable side is about 2.3 m, which fits only three stars at a spacing of 0.85 m in a straight line. The first star is also the start, so there is no separate start pad.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":2,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner as the genre for a living-room walk: cs-living-room-family; Battle ruled out because the floor is under 4 x 4 m: gn-battle-mr-space-min; Tactics ruled out because it needs 3 x 3 m and squares are too small: gn-battle-mr-space-min; Gentle first-session framing for a six-year-old: sp-gentle-first-mr-for-young-child; Living room venue and sofa as audience side: sp-venue-living-room; Story on the intro card and labels, not NPC talk: cs-npc-dialogue-wish; Default indoor lighting preset: sp-light-preset-by-venue; Runner course limited to 4 checkpoints and 2 hazards on this floor: none

**Prototype:** Story told by an intro card and checkpoint labels, with no characters to talk to: cs-npc-dialogue-wish; Time-out ending with score counting and kind last card, key moment placed before the last third: rv-race-not-finished; No winner decided; scores kept secret from the kids: none; Story compressed into 4 checkpoint labels and a short intro: un-conflict-long-story-short-session; Checkpoint labels are story lines, not instructions, so no hand or speech verbs: st-label-safe-verbs; Straight route with sofa at one edge, portal facing the watchers, 2 lava puddles, 4 checkpoints in a living room: cs-living-room-family; Route flow of intro, easy leg, hazard pair, best view, finish: pt-flow-runner-2min; Mixed reality floor limits: stops kept inside the 2.3 by 1.8 m usable area with 0.6 m edge margin and 1.2 m lane: none

**Build:** Three checkpoints instead of four: gn-runner-checkpoints-by-size; Route at 30 degrees, legs 0.85 m, within the 0.81 to 2.92 m runner spacing on this floor: engine limits (runner spacing); Story carried by the intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Hazards 0.35 m radius with at least 0.3 m clear of every stop: engine limits (runner hazards); Hazards offset 0.6 m into a 1.2 m lane, alternating sides so the walker weaves: engine limits (walking lane 1.2 m); Hazard touch sends the player back to the last star: engine limits (runner rules); Time limit 180 s as the length of one turn: cs-time-limit-range; turn_limit_s null because one go is the whole turn: cs-time-limit-range; Kind time-out card and score counts at time-out: rv-race-not-finished; Key moment placed before the last third of the route: rv-race-not-finished; Helper walks slow player out of the lane: rv-race-not-finished; Portal faces the sofa watchers: none; Score kept on device and hidden from children: none; No winner declared, both reach the same finish card: none
