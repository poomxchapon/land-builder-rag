## Options

### 1. Grandmother's Garden Walk
- **Genre:** runner
- **Pitch:** A calm guided walk through a Chiang Mai garden of longan trees, a clay water jar, jasmine, chickens and a wooden swing, ending at a portal the player steps through when ready.
- **Core loop:** Walk slowly to each of 3 checkpoints in a near-straight line; each label names a scene (the jasmine, the water jar, the swing) and one stop is a rest stop with a real chair beside it outside the play area. No hazards or at most one far from the line. The player walks on to the portal.
- **Why it fits:** Settles 'calm walk' by using a runner with no clock and no hazards, which suits an unsteady 72-year-old on a 3 x 3.5 m floor. A straight route keeps turns to a minimum. The helper walks beside her, outside the lane.

### 2. Garden Walk with a Gentle Loop
- **Genre:** runner
- **Pitch:** The same garden walk, but the route curves slowly back toward the start so she sees the scenes again from the other side.
- **Core loop:** Three checkpoints along a slow curve rather than a line, with a rest stop placed late in the route. The curve is gentle but still changes direction, so the helper must move with her at a slow pace.
- **Why it fits:** Tests whether a looping route adds value to the memory theme. It is weaker on this floor because the curve adds turns and the return leg brings the player near the helper, which is the risk the brief warns about.

### 3. Chicken Yard Puzzle
- **Genre:** tactics
- **Pitch:** A quiet chess-piece puzzle on a 6 x 8 board where a rook walks straight lines between garden objects while slow guards (chickens) move every 3.5 s.
- **Core loop:** Click through 2 to 3 targets in order on a board of up to 3 boards, with 0 to 1 guards on board 1. Puzzle-minded play replaces the walk.
- **Why it fits:** Offers a seated, low-movement alternative, but the brief asks for a walk through the living room, so it would change the main activity and is not the pick.

Ruled out: battle (Her floor is 3 x 3.5 m, which the engine allows for battle only with no beast, and the brief asks for calm with nothing to win, so combat does not match.)

## Pick

**Grandmother's Garden Walk.** The creator asked for a calm walk she can do in the living room with no clock, and the straight-line runner with a rest stop matches that. It keeps turns to a minimum for an unsteady walker and places the content in what each stop shows.

Said to the creator: I picked a straight-line garden walk with three stops, no time limit and no hazards. The floor is too small for a loop without sharp turns, so the walk runs in one line and the content sits in what each stop shows. A rest stop with a real chair beside it, outside the play area, invites her to pause. Please try the helper's path in the room before she plays, because the engine cannot measure it.

## Prototype decisions

# Grandmother's Garden Walk: prototype plan

## 1. Look
- Setting: a calm Chiang Mai garden seen through a Quest headset in the real living room. Only the floor is changed; the sofa, window and room stay visible.
- Light: afternoon sun, gentle and bright, no night, no spooky or neon lighting.
- Palette and style: soft pastel, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood.
- Scenery: longan trees, a clay water jar, jasmine, chickens, a wooden swing. Each is one stop on the route.
- Key art prompt (English, one frame of real play): "Seen through a Quest headset with the real living room visible and only the floor changed: a storybook low-poly garden in soft pastel colours, a clay water jar beside a jasmine bush under gentle warm afternoon sun, a few chickens, painterly gradients on flat facets, calm cozy mood, no text, logos or interface."

## 2. Layout and route
- Floor: 3 x 3.5 m cleared area, centred on the room. Usable play area x -0.9 to 0.9 m, z -1.15 to 1.15 m, with 0.6 m kept clear at each edge.
- Route: a straight line, zero sharp turns. The only movement is walking forward along one axis.
- Stops: 3 checkpoints plus the portal, spaced 1.4 m apart (checkpoints at z = -1.15 + ... set so the whole line sits inside the range). Concretely: checkpoint 1 at z = -1.0, checkpoint 2 at z = -0.2, checkpoint 3 at z = 0.6, portal at z = 1.1 (leg 0.5 m; the last leg is a straight walk, so it adds no turn).
- Note on spacing: 3 checkpoints in a straight line may sit at most 1.46 m apart; the spacing above (0.8 m, 0.8 m, 0.5 m) fits that limit.
- Hazards: none. Keep hazard count at 0 so the route stays calm and there is nothing to walk around.
- Rest stop: checkpoint 3 (the late stop, not the first) is the rest stop. A real chair stands just outside the play area beside that stop.
- Helper: stands beside her on the sofa side, outside the walking lane, moving along with her at the same slow pace, never crossing the next stop. Try the helper's path in the room before play, because the engine does not measure it.

## 3. Story beats and flow (about 300 s; this is the expected length, not a limit)
- 0:00 Intro card: "Take a slow walk through the garden." Player stands still and looks around for about 20 s, helper beside her. She may start seated and stand when ready.
- 0:20 Checkpoint 1, label: "The longan trees, heavy with fruit." Arrival is a line of memory, no action.
- 1:30 Checkpoint 2, label: "The clay water jar, cool in the shade." Walk slowly on.
- 2:40 Checkpoint 3, rest stop, label: "Sit a while by the swing." Only at this stop, because a real chair sits beside it outside the area. She may rest as long as she likes.
- 3:30 She rises when ready and walks the last short straight leg to the portal. The chickens and jasmine are present as scenery in the loop, not as hazards.
- Portal: a soft glow. She steps through when ready. No countdown, no ending pressure.

## 4. Rules the player reads
- Intro card: "Take a slow walk through the garden. Stop whenever you like."
- Labels only use memory or story lines and the rest-stop invitation; no hand, speech or jump verbs.
- No words about points, score, bonus, ranking or leaderboard anywhere in the goal, rules, HUD or story.
- No sounds designed around; the built-in short tone plays on arrival.

## 5. Scoring and end
- Engine counts points silently (100 per checkpoint, no hazard hits possible with zero hazards, plus portal bonus). Nothing is shown to the player.
- Ending: the portal ends the visit. Nothing cuts a go off; time limit is null.

## 6. Playtest questions
- Time each half of the route: does she walk slower in the second half and stop to look?
- Does she rest at checkpoint 3 when invited, or hurry past?
- After the visit, ask one question: on 1 to 5, how calm do you feel now compared with before?
- Watch the helper's path in the real room: is the lane clear and is she steady on every step?

Said to the creator: This plan keeps the walk you asked for: a straight route through the garden, no hazards and nothing to win, with you beside her on the sofa side. Because the floor is only about 3 by 3.5 m, the route is a single straight line with no turns, which suits her steadiness. The engine still counts points silently, but nothing on screen mentions them. Please try your path beside her in the room before playing, since the engine does not measure it. Checkpoint 3 is the rest stop with a real chair just outside the area.

## Build plan

1. Genre: runner, solo, 1 walker at a time, time_limit_s null, turn_limit_s null, hazards 0, units 4 (3 checkpoints plus portal).
2. Floor: cleared area x -0.9 to 0.9 m, z -1.15 to 1.15 m, 0.6 m kept clear at each edge. Walking lane 1.2 m wide, centred on x = 0.
3. Route: straight line along z, zero turns. Checkpoint 1 at (0, -1.0); checkpoint 2 at (0, -0.2); checkpoint 3 at (0, 0.6); portal at (0, 1.1).
4. Spacing check: CP1 to CP2 = 0.8 m, CP2 to CP3 = 0.8 m, CP3 to portal = 0.5 m. Three stops in a line must be at most 1.46 m apart; all legs fit.
5. Hazards: none. No hazard circles placed. Keep the route clear so nothing needs to be walked around.
6. Checkpoint 1 is the first stop, 2 m from the start, in plain view, with no hazards before checkpoint 2.
7. Checkpoint 3 is the rest stop. Its label invites a pause. Place one real chair just outside the play area beside checkpoint 3, on the sofa side, outside the lane. The label may say sit only at this stop.
8. Labels (no points, score, bonus, ranking or leaderboard words; no hand, speech or jump verbs):
   - CP1: "The longan trees, heavy with fruit."
   - CP2: "The clay water jar, cool in the shade."
   - CP3: "Sit a while by the swing."
   - Portal: soft glow, no countdown.
9. Intro card (2 sentences): "Take a slow walk through the garden. Stop whenever you like." Player starts still for about 20 s looking around, helper beside her.
10. Scenery: longan trees, clay water jar, jasmine, chickens, wooden swing as looping ambient models placed beside the lane, not on it and not as hazards.
11. Lighting: afternoon sun, soft pastel palette, painterly gradients on flat facets, warm and calm. Not night, not spooky, not neon. Room stays visible; only the floor is changed.
12. Scoring: engine counts 100 per checkpoint plus portal bonus silently. Nothing about points is shown to the player.
13. Ending: the portal ends the visit. Nothing cuts a go off.
14. Helper: stands on the sofa side, just outside the 1.2 m walking lane, at the same slow pace as the player, moving forward with her. The helper never crosses the next stop. Keep all movement slow.
15. Before play, walk the helper's path in the real room with the coffee table moved, because the engine does not measure it.
16. Sound: only the built-in short tone on arrival. Do not design around audio.
17. Playtest notes: time each half, check whether she rests at checkpoint 3, ask the 1 to 5 calm question after the visit, check the helper's lane.

Said to the creator: This is a straight-line walk with no hazards and no turns, so it keeps the route as calm as you asked; the portal at the end is a forward walk, not a turn back. The engine counts points silently, and nothing on screen will mention them. The rest stop at the third checkpoint needs a real chair set just outside the area beside it, on the sofa side, and the helper should walk that path in the room before your mother plays, since the engine cannot measure it.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 90364ec; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner over battle and tactics for a calm walk: gn-runner-calm-tour; Straight route with few turns for an unsteady walker: rv-unsteady-fewer-turns; Helper walks beside the player outside the lane, path tested in the room: sp-helper-is-a-spotter-outside-the-route; Rest stop in the middle or late route with a real chair beside it: rv-seniors-rest-prompt; No time limit, no points shown to the player: th-mda-submission; First checkpoint close and in plain view, no hazards early: sp-players-first-time-vr; Daylight afternoon lighting for a living room with lights on: sp-light-preset-by-venue; Runner stops limited to 3, spaced under 1.46 m in a line on this floor: none

**Prototype:** Calm garden in Chiang Mai, afternoon light, no night or spooky look: cs-key-art-ui-text; Key art prompt framed as one real-play view with the room visible, ending in no text or UI: cs-key-art-ui-text; Storybook low-poly soft pastel style line: pt-style-storybook; Straight route with zero sharp turns for an unsteady walker: rv-unsteady-fewer-turns; Helper beside her on the sofa side, outside the lane, never crossing the next stop, and a trial in the room: sp-helper-is-a-spotter-outside-the-route; Start with about 20 s of standing still and looking around; she may start seated: pt-flow-mr-first-time; Checkpoint 3 as a late rest stop with a real chair outside the area; the label says sit only there; time limit null: rv-seniors-rest-prompt; Stops as memory lines (longan trees, water jar) rather than hand or speech verbs: st-label-safe-verbs; Gentle wording on the intro card and calm sensory labels, no countdown or danger words: st-feel-submission-words; Playtest by timing each half and asking a 1 to 5 calm rating, not a clinical scale: pu-measure-calm; Three checkpoints plus portal, spaced 0.8, 0.8 and 0.5 m along one line to fit the 1.46 m limit and the floor: none; Zero hazards, since the brief asks for nothing to win and a calm walk: none; Scenery stops and the chickens and jasmine as loop scenery, not hazards: none

**Build:** Route is a straight line with zero turns, three checkpoints at 0.8, 0.8 and 0.5 m spacing: rv-unsteady-fewer-turns; gn-runner-checkpoints-by-size; cs-route-crowded-corner; cs-too-many-checkpoints-small; Three checkpoints chosen for a small floor under 2.5 m usable side: gn-runner-checkpoints-by-size; cs-too-many-checkpoints-small; Hazards set to zero: rv-unsteady-fewer-turns; First checkpoint 2 m ahead in plain view, no hazards before checkpoint 2: sp-players-first-time-vr; Checkpoint 3 as the rest stop with a real chair outside the area; label says sit only there; no timer: rv-seniors-rest-prompt; Helper on the sofa side outside the lane, moving at the same slow pace, never crossing the next stop; path tried in the room: sp-helper-is-a-spotter-outside-the-route; Scoring is silent and no points words in labels, rules or HUD: none; Afternoon lighting, pastel palette, no night or neon: none; Portal ends the visit, time limit null: none; Walking lane 1.2 m wide, straight route within x -0.9 to 0.9 and z -1.15 to 1.15: none
