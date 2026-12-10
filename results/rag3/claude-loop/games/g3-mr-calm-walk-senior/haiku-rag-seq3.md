## Options

### 1. Grandmother's Garden Walk
- **Genre:** runner
- **Pitch:** A calm runner loop through a Chiang Mai garden in the living room: longan trees, a clay water jar, jasmine, chickens and a wooden swing, with a rest stop near the swing. The mother walks a gentle curve to the portal, pausing at each stop to look.
- **Core loop:** Walk slowly to each of 3 or 4 checkpoints in a straight or gently curving line; each stop shows one garden item with a short label and a tone; hazards are absent or off the lane; the portal ends the walk. No clock, no score on screen.
- **Why it fits:** Solo and calm with no time limit, matches the brief's feelings of remembering and small surprises, and fits the 3 x 3.5 m floor in a straight line of at most 2.92 m between points. Few sharp turns suits an unsteady walker. Settles 'walk through' by making it a slow, single-direction route.

### 2. Garden Tea Ceremony Puzzle
- **Genre:** tactics
- **Pitch:** A slow chess-piece puzzle on 6 x 8 boards themed as garden paths, with a rook that walks straight lines and a slow 3.5 s beat, played with a helper nearby.
- **Core loop:** Click squares to capture targets in order while guards move every 3.5 s; 0 to 1 guards on board 1 so the pace stays calm.
- **Why it fits:** Gives a quiet puzzle alternative and settles 'calm' as mental rather than physical movement. However, it asks her to play on a screen or floor-plane board rather than walk, and it needs a mouse or pointer, so it drifts from the brief's walk-through request.

### 3. Garden Swing Battle
- **Genre:** battle
- **Pitch:** A sword battle in a garden with grunts and a boss, played as a gentle chapter sequence.
- **Core loop:** Swing at small grunts in chapters until the crowned warrior falls.
- **Why it fits:** Tests the assumption that a calm game cannot include a fight. It breaks the brief strongly: the floor is 3 x 3.5 m, which is under the 4 x 4 m comfort line, and the boss takes at least 12 s of clean hits, so it conflicts with a no-pressure walk for an unsteady 72-year-old.

Ruled out: battle (The floor is 3 x 3.5 m, too small for a comfortable fight, and a sword battle with a boss conflicts with a calm walk with no pressure for an unsteady older player.)

## Pick

**Grandmother's Garden Walk.** The runner is the only shape that walks through the garden at her pace on this floor with no clock and no score, and a straight or gently curving route keeps turns few for an unsteady walker. Stops hold the garden's content, and a rest stop near the swing gives her a place to pause.

Said to the creator: I picked a runner: a slow walk through a garden with 3 or 4 stops close together in a straight or gently curving line, so she has few sharp turns. Your floor is about 3 x 3.5 m, so the stops must sit within roughly 3 m of each other and there is no room for a fight. The walk has no clock and no points on screen. The rest stop near the swing needs a real chair placed just outside the play area beside it, and your helper should walk beside her outside the walking lane; try that path in the room before play.

## Prototype decisions

# Grandmother's Garden Walk: prototype

## 1. Look
Soft pastel, storybook low-poly. Warm afternoon sun from the window side. A wooden swing, a clay water jar, longan trees and jasmine on the wall, and two chickens that peck in a loop. No text on the floor, no lights that flash.
Key-art prompt (English): "storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood. One frame: a player's view of a small Chiang Mai garden with a clay water jar on a low stone, a wooden swing under a longan tree, and jasmine on a wall, seen through a headset with the real living room visible and only the floor changed. No text, logos or interface."

## 2. Floor and route (metres from the centre)
The floor fits a 2.43 m straight line on the diagonal, so the walk runs corner to corner with no turns.
- Stop 1 (start mark): (-0.75, -0.96)
- Stop 2 (rest stop): (-0.25, -0.32)
- Stop 3: (0.25, 0.32)
- Portal: (0.75, 0.96)
Each gap is 0.81 m, the minimum spacing. No hazards.

## 3. Story beats and labels
- Stop 1, longan trees: "The longan trees were tall, and their shade was cool."
- Stop 2, clay water jar, rest stop: "Rest here a while. The clay water jar was always cool." A real seat (the sofa edge or a dining chair) stands just outside the margin beside this stop.
- Stop 3, wooden swing: "Someone is still pushing the wooden swing." The swing animates in a loop.
- Portal: "The garden is still there when you want to come back."
No label asks for an action the player cannot do.

## 4. Flow with times (no clock)
- 0:00 Title card, still, nothing to do. The player looks around.
- 0:20 The player steps forward once onto the start mark, and the stop 1 label shows.
- 1:00 The player walks to stop 2 and can rest there as long as she likes.
- 2:30 Stop 3 with the swing.
- 3:30 The last leg to the portal.
- About 4:00 The portal card, then the walk ends.
The creator may stop at any point. The engine ends the run only at the portal.

## 5. Helper
The helper stands one step behind the player, on the sofa side, outside the 1.2 m walking lane. The helper never crosses the route and never stands ahead of a stop.

## 6. Rules the player reads
"Walk slowly from one stop to the next. Stand still as long as you like. The soft light at the end is the way home." Nothing about points, ranks or time.

## 7. Scoring
The engine adds points silently, 100 per checkpoint and a bonus at the portal. With no hazards the player never sees or reads any of it.

## 8. End
The portal card shows the final line. The run ends. The player can start again from the title card.

## 9. Playtest questions
1. Can the helper walk one step behind on the sofa side without touching the 0.6 m margin?
2. Is the stop 2 chair within reach, and does she use it?
3. Does the 0.81 m step feel slow enough for her?
4. Does the 20 s opening feel like a welcome, not a wait?

Said to the creator: The floor fits only a short diagonal, so the route has 3 stops in a straight line (about 2.4 m, no turns), starting and ending near the corners. Please check the helper's path and the stop 2 chair in the real room before play, because nothing in the engine measures them. Nothing on screen shows points, scores or ranks: the engine counts them silently, and with no hazards she never sees them.

## Build plan

1. Genre: runner, solo, one walker at a time, no time limit (time_limit_s null, turn_limit_s null).
2. Floor: 3 x 3.5 m cleared area, usable x from -0.9 to 0.9 m and z from -1.15 to 1.15 m around the centre; keep 0.6 m clear at every edge.
3. Route: a single straight diagonal line, no turns. Start mark S1 at (-0.75, -0.96). Rest stop S2 at (-0.25, -0.32). Stop S3 at (0.25, 0.32). Portal at (0.75, 0.96).
4. Spacing: each gap is 0.81 m, which is inside the 0.81 to 2.92 m range for a 4-point straight line. Total route length about 2.43 m, so the walk is short and slow.
5. Hazards: 0. No hazard circles are placed on the floor, so nothing sends the player back.
6. Checkpoint labels (short, shown about 2 s on arrival): S1 "The longan trees were tall, and their shade was cool." S2 "Rest here a while. The clay water jar was always cool." S3 "Someone is still pushing the wooden swing." Portal "The garden is still there when you want to come back."
7. Rest stop S2: place a real dining chair or the sofa edge just outside the play area beside S2, outside the 1.2 m walking lane and clear of the 0.6 m margin. Only S2's label may say to rest.
8. Helper: stands one step behind the player on the sofa side, outside the 1.2 m walking lane. Never crosses the route and never stands ahead of a stop. Creator should walk the helper's path in the room before play, since the engine does not measure it.
9. Scenery: longan trees on the window-side wall, clay water jar on a low stone near S1, jasmine on the wall, two chickens pecking in a loop, wooden swing animating in a loop near S3. Scenery animations loop continuously, not on arrival. No text on the floor, no flashing lights.
10. Lighting: warm afternoon sun from the window side, soft pastel storybook low-poly. Not night, not spooky, not neon.
11. Title card: still, no prompt to act. The player looks around before stepping forward.
12. Opening: the stop S1 label appears only after the player steps onto the start mark, so the first 20 s is a welcome, not a wait.
13. Portal card shows the final line; the run ends at the portal. The player may restart from the title card.
14. Rules shown to the player (calm, no score words): "Walk slowly from one stop to the next. Stand still as long as you like. The soft light at the end is the way home." Points still count silently in the engine (100 per checkpoint, bonus at the portal) and are never shown.
15. Playtest checks: helper path clear of the 0.6 m margin; reach to the S2 chair; whether 0.81 m feels slow enough; whether the 20 s opening reads as welcome.

Said to the creator: This plan builds the walk as a straight diagonal runner with no turns and no hazards, because the 3 x 3.5 m floor allows a straight line of at most 2.92 m and the brief asks for no turns for an unsteady walker. The walk ends at the portal and no clock can cut it short; it takes about 4 minutes at a slow pace. The points are still counted silently, but nothing on screen or in the rules mentions them. The rest stop at the middle checkpoint has a real chair placed just outside the play area, and the helper walks one step behind on the sofa side.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7947ea2; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with no time limit and calm walk: gn-runner-calm-tour; Battle ruled out for the 3 x 3.5 m floor: gn-battle-mr-space-min; Daylight, afternoon lighting, not night or spooky: sp-light-preset-by-venue; Few sharp turns, straight or gentle curve route: rv-unsteady-fewer-turns; Helper walks beside her outside the lane: sp-helper-is-a-spotter-outside-the-route; Rest stop near the swing with a real chair beside it, not in the first stop: rv-seniors-rest-prompt; First checkpoint close and in plain view: sp-players-first-time-vr; Calm submission pacing with no clock: th-mda-submission; Tactics option kept as a quiet alternative, not picked: cs-solo-relaxation

**Prototype:** Calm look: soft pastel storybook low-poly, warm afternoon sun, key-art prompt in English with no text or UI: pt-style-storybook, cs-key-art-ui-text; Three stops in a straight diagonal line with no turns, because an unsteady walker needs fewer turns and the floor is small: rv-unsteady-fewer-turns; Stop 2 is a rest stop with a real chair just outside the margin; the rest is in the middle of the route, not the first stop: rv-seniors-rest-prompt; Helper walks one step behind on the sofa side, outside the lane, never across a stop: sp-helper-is-a-spotter-outside-the-route; Opening 20 s of stillness before the first stop: pt-flow-mr-first-time; Labels are story lines and invitations; none names an action the player cannot do: st-label-safe-verbs; No time limit and no hazards; the walk ends only at the portal: gn-runner-calm-tour, rv-seniors-rest-prompt; Garden items as scenery with gentle looping swing and chickens, invitations over orders: pu-calm-tour-route; Three stops with a slow walk and a 1.2 m lane, matching a seniors' calm walk with wide spacing: cs-seniors-centre; Stop spacing of 0.81 m and the diagonal route are set by the floor size and engine spacing limits: none; Scoring runs silently; nothing about points, ranks or the leaderboard appears on screen: none

**Build:** Route is a straight diagonal with 4 points and 0.81 m gaps, no turns: rv-unsteady-fewer-turns; gn-runner-checkpoints-by-size; cs-too-many-checkpoints-small; Spacing and stop coordinates within the straight-line limits: Engine limits (runner on this floor); Route runs corner to corner across the whole floor: cs-route-crowded-corner; Zero hazards, first checkpoint in plain view, no hazard before S2: sp-players-first-time-vr; Helper one step behind on the sofa side outside the lane, does not cross the route, creator tests path: sp-helper-is-a-spotter-outside-the-route; Rest stop S2 with a real chair just outside the area; label says rest only there; no timer: rv-seniors-rest-prompt; Scoring kept silent; rules without score words: gn-runner-scoring; Afternoon warm lighting, no night or neon, calm no-score framing: none; Solo, one walker, no time limit: Engine limits (runner, time limit null per brief); Labels short and shown only on arrival; scenery loops continuously: Engine limits (runner)
