## Options

**Option A: Garden Stroll (runner, solo, no clock).** Genre: runner. Goal structure: a loop through 4 checkpoints, each a scene from a Chiang Mai garden (longan tree, clay water jar, jasmine, chickens, wooden swing), ending at a portal. Way of playing: solo, one walker, her son stands beside her outside the walking lane. Time: none. Settles the unclear word "calm" by making every stop a place to pause and look. Why it fits: no hazards to fear, no clock, and a straight line suits an unsteady walker.

**Option B: Garden Tactics (tactics, rook, 3.5 s beat).** Genre: tactics. Goal structure: 3 boards of 6 x 8 squares, a rook captures targets in order, with 0 guards on board 1 and at most 1 guard on boards 2 and 3. Way of playing: solo, the same boards for every player. Time: none, the engine clock counts silently. Settles "small surprises" by letting her solve a quiet puzzle at her own pace. Why it fits: rook walks are straight, and a 3.5 s beat is the gentlest the engine allows.

**Option C: Breathing Garden (runner, out-and-back, rest stops).** Genre: runner. Goal structure: 3 checkpoints in a straight out-and-back line, with two rest stops ("Rest by the water jar", "Sit under the swing"). Way of playing: solo, with the helper offering a seat. Time: none. Settles "remembering" by letting the labels name her own childhood places. Why it fits: fewest turns of the three, and rest is built into the route.

## Pick

Option A. It has the fewest sharp turns, no hazards, no clock, and each stop shows a remembered object. Option C is close, but it has only three stops and would feel thin for a five-minute visit. Option B adds a puzzle she did not ask for, and the creator described nothing to win.

## Prototype decisions

1. **Look (creator's call, from the brief):** a soft morning-style garden seen through the headset, with the real living room visible and only the floor changed. Lighting preset: studio, because the room is lit in the afternoon with the lights on. Palette: warm pastel greens, clay orange, jasmine white. Art prompt: "storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood" [pt-style-storybook]. Lighting preset follows the venue [sp-light-preset-by-venue].
2. **Story beats (designer's call):** the intro card reads "Take a slow walk through a garden you once knew." The four stops are: the longan tree, the clay water jar, the jasmine, the wooden swing. Each label invites a pause, for example "Listen to the chickens by the jar" [pu-calm-tour-route] [cs-make-each-checkpoint-a-bedtime-story].
3. **Flow with times (designer's call):** 0:00 the first 20 s is standing still and looking around, with nothing threatening [pt-flow-mr-first-time]. 0:20 checkpoint 1, the longan tree, 2.5 m ahead in plain view [sp-players-first-time-vr]. 1:30 checkpoint 2, the water jar. 2:30 checkpoint 3, the jasmine, which is the rest stop with a chair outside the area [rv-seniors-rest-prompt]. 3:30 checkpoint 4, the swing. 4:30 the portal. Total about 5 minutes.
4. **Rules the player reads (designer's call):** "Walk slowly to each garden place." "Stop as long as you like." "Reach the gate when you are ready." Three short lines, with no score or points shown [gn-runner-scoring].
5. **Scoring (engine counts silently, nothing shown):** no score, bonus, ranking or leaderboard in the goal, the rules, the HUD or the story.
6. **End (designer's call):** at the portal, the swing creaks softly and the view holds for a moment. No fanfare, no bonus text.
7. **Playtest questions (designer's call):** Does she look around before the first step? Does she pause at the jasmine without being asked? Does the helper's path stay outside the lane?

## Build plan

1. Mode: tactics is not used. Build a runner, solo, one walking at once.
2. Floor: x from -0.9 to 0.9, z from -1.15 to 1.15, with the coffee table moved and the sofa on one side, the window on the other.
3. Checkpoints: 4, placed in a loop with stops at (0.0, -0.9), (0.7, -0.2), (-0.5, 0.3), (0.2, 1.0). Spacing: 1.0 m, 1.1 m, 1.2 m, 1.4 m, all within 0.81 to 2.92 m.
4. Hazards: 0.
5. Walking lane: 1.2 m wide. The helper stands beside the player, outside the lane, on the window side, and never crosses the next stop [sp-helper-is-a-spotter-outside-the-route].
6. Route: a gentle loop with few sharp turns, kept to slow movements [rv-unsteady-fewer-turns].
7. Rest: the jasmine stop has a real chair just outside the play area, and the helper offers it there [rv-seniors-rest-prompt].
8. timeLimit: null.
9. Lighting preset: studio.
10. Labels at chest height, short and gentle.
11. Before play, the creator tries the helper's path in the room, since nothing in the engine measures it [sp-helper-is-a-spotter-outside-the-route].
12. Play length: about 300 s, with the portal at 4:30.

## Notes (not part of the design)

- Genre runner, solo, timeLimit null: brief (no clock, solo) and [gn-runner-calm-tour].
- Route shape and sharp turns: [rv-unsteady-fewer-turns].
- Rest stop and chair: [rv-seniors-rest-prompt].
- Helper placement: [sp-helper-is-a-spotter-outside-the-route].
- Lighting studio: [sp-light-preset-by-venue].
- Art style: [pt-style-storybook].
- Checkpoint count 4 for a small floor: [gn-runner-checkpoints-by-size].
- Opening standstill: [pt-flow-mr-first-time].
- Label wording: [pu-calm-tour-route].
- Intro card wording: [st-feel-submission-words].
