## Options

### 1. Grandmother's Garden Loop
- **Genre:** runner
- **Pitch:** A slow, straight-ish walk through a gentle garden: longan tree, clay water jar, jasmine, chickens, wooden swing. Four stops, no hazards, the portal opens beside the swing.
- **Core loop:** Walk to a stop, look at the scenery it points to, pause as long as you like, walk on to the next stop. Each stop shows one remembered item and a short line of memory text.
- **Why it fits:** Calm, remembering and small surprises with no clock. Spacing 2 to 2.9 m keeps turns few and gentle, which suits her unsteady footing. Settles 'garden from her childhood' by letting each stop hold one memory rather than a route of many turns.

### 2. Garden Walk with a Rest Stop
- **Genre:** runner
- **Pitch:** The same garden walk, but one stop is a tea stall in the garden where the label invites a pause, with a real chair just outside the floor.
- **Core loop:** Walk to each stop, and at the tea stall sit down, rest and look around before going on. Three stops total, one of them a rest.
- **Why it fits:** Standing still is tiring for a 72-year-old in a headset. Settles 'a little unsteady' by giving a built-in reason to pause without any time pressure.

### 3. Quiet Jasmine Puzzle
- **Genre:** tactics
- **Pitch:** A slow rook puzzle on a single board where the player collects a few jasmine flowers by walking straight lines, with the guards moving on a slow beat.
- **Core loop:** Move the rook in straight lines to capture the targets in order, with the guards moving on a 3.5 s beat. Only one board is played.
- **Why it fits:** Offers a different way of playing with a quiet puzzle instead of a walk. Settles 'what does calm mean' by giving a thinking pace rather than a walking one. Risk: a 3 x 3 m floor is the minimum and her floor is about 3 x 3.5 m, so this is tight but allowed.

Ruled out: battle (The creator wants nothing to win and no rushing. Battle needs fighting and a boss, which goes against the calm feeling asked for, and its enemies would be a poor fit for a first-time headset user.)

## Pick

**Grandmother's Garden Loop.** The garden walk is what the creator described, and a runner with few gentle turns and no hazards is the calmest fit for an unsteady walker in a 3 x 3.5 m room. Stops carry the memories, so the walk stays varied without more turns.

Said to the creator: Plan: a calm garden walk in your living room with four stops (longan tree, clay water jar, jasmine, chickens, wooden swing), no hazards, no time limit, and the portal beside the swing. Keep the route to slow, gentle movement. Your mother should have you standing beside her, outside the walking path, moving with her and never crossing in front of a stop. Before she puts the headset on, try walking this route with her in the room to check you have clear space, and clear the coffee table and sofa edges. A chair just outside the play area lets her rest at any stop. Suggested lighting: the afternoon daylight preset. Please check with her doctor first if she has any balance concerns, as Meta's guidance advises for older users.

## Prototype decisions

# Grandmother's Garden Loop: prototype plan

## Look
- Quest mixed reality in the living room, cleared floor about 3 x 3.5 m, real sofa and window visible. Only the floor changes; the room stays visible.
- Afternoon daylight, soft colour, no night, no neon, no dark look.
- Storybook low-poly palette: soft pastel, gentle painterly gradients, warm afternoon sun, calm cozy mood.
- Scenery at four stops: longan tree, clay water jar, jasmine, a wooden swing with chickens nearby.
- Keep the route in a straight or gently curved line so the walk has few turns. No hazards.

## Story beats
- Intro card (invitation): "Take a slow walk through the garden of your childhood."
- Stop 1, longan tree: label "Rest in the shade of the longan tree" (rest stop, real chair just outside the area).
- Stop 2, clay water jar: label "Look at the water jar" with one short memory line.
- Stop 3, jasmine: label "Breathe in the jasmine" with one short memory line.
- Stop 4, wooden swing: label "Sit for a moment by the swing" with one short memory line. The portal opens beside the swing.
- Each stop shows one remembered item and one short memory line. Nothing to win.

## Flow (about 5 minutes, the player stops when they want)
- 0:00 to 0:20: stand still, look around the room and the floor. No prompts.
- 0:20 to 1:30: walk to stop 1 (longan tree), pause as long as wanted.
- 1:30 to 2:40: walk to stop 2 (water jar).
- 2:40 to 3:50: walk to stop 3 (jasmine).
- 3:50 to 5:00: walk to stop 4 (swing); the portal opens beside it. Player walks through when ready.

## Spacing and floor (checked against the limits)
- Floor x from -0.9 to 0.9 and z from -1.15 to 1.15, with 0.6 m kept clear at each edge. Stops placed on a gentle line, 2.0 to 2.9 m apart, all inside the walking area.
- Four checkpoints, no two further apart than 2.92 m.
- Walking lane 1.2 m wide. Zero hazards.

## Helper
- The helper stands beside the player, just behind them, outside the walking lane, on the sofa side. They move along with the player and never cross the next stop.
- Keep all movement slow. Rest offer happens at stop 1 only.
- Try the helper's path in the real room before play; the engine does not measure it.

## Rules the player reads
- Walk to each stop in order. Look at what it shows and read the line. Walk on when ready.
- No goals, no counting, no failure. A hazard is not used.

## Scoring
- No score, points, bonus, ranking or leaderboard shown anywhere. Any silent counter is not mentioned to the player.

## End
- Portal opens beside the swing. A soft closing line: "The garden is still here when you want to visit." Player may stay or leave.
- timeLimit null; no countdown or alarm words.

## Playtest questions
- Does she pause at the rest stop without being asked?
- Does the helper's path feel safe when she turns?
- Does each memory line match what she remembers, or does she want to change the items?
- Is five minutes too long or too short for her?
- Does the lighting feel warm in the afternoon?

Said to the creator: I built the plan around a straight-ish line of four stops, since for an unsteady walker fewer turns matter more than extra stops. The longan tree stop is a rest stop with a real chair just outside the area, and the helper walks beside her outside the lane. Please try the helper's path in your living room before play, because the engine cannot measure it. The portal opens beside the swing. Nothing on screen mentions points or time.

## Build plan

1. Genre: runner. Players: 1 (solo). Time limit: null. Hazards: 0. Lighting: afternoon daylight, warm and soft, no night, no neon, no dark look.
2. Floor (engine limits, 0.6 m kept clear at every edge): x from -0.9 to 0.9, z from -1.15 to 1.15. Walking lane 1.2 m wide along the route.
3. Route shape: one straight diagonal line across the whole floor, zero sharp turns, so the walk stays gentle for an unsteady walker.
4. Stop 1, longan tree (rest stop): (-0.90, -1.15). Label: "Rest in the shade of the longan tree". Memory line: one short line. Place a real chair just outside the cleared area, about 0.5 m beyond this stop and off the lane. Offer the rest here only.
5. Stop 2, clay water jar: (-0.30, -0.38). Label: "Look at the water jar". One short memory line.
6. Stop 3, jasmine: (0.30, 0.38). Label: "Breathe in the jasmine". One short memory line.
7. Stop 4, wooden swing, with chickens nearby: (0.90, 1.15). Label: "Sit for a moment by the swing". One short memory line.
8. Spacing check: each step is 0.97 m (stop 1 to 2, 2 to 3, 3 to 4). Total route 2.92 m, the engine maximum. All stops lie inside the floor limits.
9. Portal: centre at (-0.50, 0.90), about 1.4 m from stop 4 and about 0.95 m off the lane, on the side away from the sofa. Opens after stop 4. Player may walk through when ready.
10. Helper: stands beside and just behind the player, on the sofa side, about 0.9 m from the lane centreline, outside the 1.2 m lane. Moves with the player at the same slow pace and never crosses the next stop.
11. Movement: slow only. No hazards, no fast or sudden motion.
12. Intro card, two sentences: "Take a slow walk through the garden of your childhood." Player starts near the centre of the floor, in plain view of stop 1, with no prompts for the first 20 seconds.
13. Rules shown to the player (3 lines): "Walk to each stop in order." "Look at what it shows and read the line." "Walk on when you are ready." No score, points, bonus, ranking, leaderboard or counter anywhere in the goal, rules, HUD or story.
14. End card: "The garden is still here when you want to visit." Player may stay or leave.
15. Before play: walk the helper's path in the real room, especially the turn from stop 2 to stop 3, and confirm the sofa side. The engine does not measure the helper path.

Said to the creator: The four stops fit the room, but the 2.0 to 2.9 m spacing in the plan cannot be met in a straight line on this floor. Three gaps of 2 m would need 6 m, and the longest distance on the floor is 2.92 m. So I placed the four stops on one straight diagonal, 0.97 m apart. The walk has no sharp turns, which suits unsteady footing, but the stops sit closer than planned. If you prefer wider spacing, the alternative is three stops at 1.46 m on the same line, with the swing as the last stop. Please confirm which you want. Also check the helper path, the chair position and the portal position in the real room before she plays.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 43e4153; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a calm route and no hazards: gn-runner-calm-tour; No time limit and no score shown to the player: th-mda-submission; Few gentle turns for an unsteady walker: rv-unsteady-fewer-turns; Helper stands beside the player, outside the walking lane, and the route is slow: sp-helper-is-a-spotter-outside-the-route; Rest stop with a chair outside the play area: rv-seniors-rest-prompt; Calm first minute: first checkpoint close and in plain view: sp-players-first-time-vr; Daylight lighting preset matched to the afternoon living room: sp-light-preset-by-venue; Three options chosen from five or six candidate shapes, differing on genre and way of play: rv-options-list-more-than-you-keep; Garden theme with no battle: cs-seniors-centre

**Prototype:** Straight-ish route with four stops and no sharp turns, for an unsteady walker: rv-unsteady-fewer-turns; Helper stands beside and behind the player, outside the walking lane, and walks along, never across the next stop: sp-helper-is-a-spotter-outside-the-route; Try the helper's path in the room before play: sp-helper-is-a-spotter-outside-the-route; Standing-still intro of about 20 seconds before any prompt: pt-flow-mr-first-time; Longan tree stop is a named rest stop with a real chair outside the area, and timeLimit null: rv-seniors-rest-prompt; Each stop shows one remembered item and a short memory line, like a page in a story: cs-make-each-checkpoint-a-bedtime-story; Storybook low-poly soft pastel afternoon palette: pt-style-storybook; Invitation-style intro card and labels using arrival verbs (rest, look, breathe, sit): st-feel-submission-words; Arrival verbs used for labels: st-label-safe-verbs; Four stops spaced 2.0 to 2.9 m apart on the 3 x 3.5 m floor, inside the limits: none; No time limit, no score or leaderboard shown, daylight not night lighting: none; Ending with the portal beside the swing and a soft closing line: cs-seniors-centre

**Build:** Four stops in a small floor, usable side under 2.5 m: gn-runner-checkpoints-by-size; Straight diagonal route with zero sharp turns for an unsteady walker: rv-unsteady-fewer-turns; Route spread across the full floor diagonal, not one corner: cs-route-crowded-corner; Stop 1 as a labelled rest stop with a real chair outside the area, rest offered only there, timeLimit null: rv-seniors-rest-prompt; Helper beside and behind the player, outside the lane, never crossing the next stop, try in room before play: sp-helper-is-a-spotter-outside-the-route; Calm first minute, first stop in plain view, two-sentence intro card: sp-players-first-time-vr; Stop spacing of 0.97 m because 2.0 m spacing is impossible straight on this floor: limit: runner spacing 0.81 to 2.92 m, max 2.92 m on this floor; Zero hazards and no score or time words in the rules: brief: calm game, no score shown, hazards 0; Afternoon daylight lighting, not night: brief: afternoon, no dark look
