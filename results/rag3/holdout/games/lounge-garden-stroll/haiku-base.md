## Options

### 1. Spring Garden Stroll
- **Genre:** runner
- **Pitch:** A straight, gentle walk along a flower border with five stops, ending at a pretty archway. Stops invite the player to look around and enjoy the scenery, with no hazards or only one gentle one.
- **Core loop:** Walk slowly from stop to stop in one straight line, following the markers; stop whenever you like to look at the flowers; reach the archway portal to finish.
- **Why it fits:** A straight line avoids sharp turns for residents who are unsteady, and the route stays within the 2.64 m straight-line limit for stops. No clock, so nothing hurries them.

### 2. Puddle Path Loop
- **Genre:** runner
- **Pitch:** A walk with one soft puddle hazard and a rest stop by a bench-like label, out and back to the archway. Puddles give a gentle nudge back.
- **Core loop:** Follow the markers, step around the puddle, pause at the rest stop, then continue to the archway.
- **Why it fits:** Adds a small decision and a gentle setback, but the out-and-back turn of 180 degrees is risky, so it is offered as a risk for the creator to weigh.

### 3. Garden Chimes Tour
- **Genre:** runner
- **Pitch:** A runner with scenery models that animate in a loop, such as a turning windmill or floating lanterns, and invitation labels like 'Listen to the bamboo'.
- **Core loop:** Walk the straight route, watch the scenery animate, and reach the archway at your own pace.
- **Why it fits:** Uses animated scenery for warmth and interest without any time pressure or comparison.

Ruled out: battle (Fast enemies and combat conflict with the calm, peaceful brief, and a 4 x 4 m floor with a beast and a boss is not what residents want.); tactics (Chess-style puzzles with guards moving on a beat add pressure and a sense of competition, which the creator wants to avoid.)

## Pick

**Spring Garden Stroll.** The straight-line Spring Garden Stroll best suits an unsteady, slow-moving group: it has the fewest turns, a rest stop can be added as a story stop with a real chair beside it, and nothing hurries or compares the players.

Said to the creator: I chose a straight-line garden walk, so there are no sharp turns for anyone who is unsteady. This game is a runner with no time limit and no score shown to players; the engine still counts points silently, but nothing on screen mentions them. The route is one straight line, so the stops are limited to about 2.6 m apart and the portal sits at the end of the line. Please have a helper try the path beside the player's chair before the first session, because the engine does not measure it.

## Prototype decisions

## 1. Look
- Setting: the real Willowbank lounge stays visible in mixed reality; only the floor changes into a soft grass-and-stone garden path. Morning-style soft daylight colours (cream, pale green, pink and yellow flowers). No dark lighting, no fantasy sky, no walls or towers around the player.
- Flower border: low, flat flower beds along the lane edges, kept at the sides so the 1.2 m walking lane stays visually empty and solid.
- Puddles: flat, shallow, glossy marks on solid ground, not open depth.
- Archway: a pretty garden arch standing on the floor at the far end, lower than the real ceiling.
- Scenery models that animate (a slow turning windmill or drifting petals) play in a loop all the time, never on arrival.

## 2. Story beats
Intro card (3 sentences): "The spring garden is in bloom along this gentle path. Follow the little markers at your own pace. Stop and look at the flowers as often as you like, and the arch at the end will wait for you."

Checkpoint labels (invitations, no action verbs the player cannot perform):
- Stop 1: "Smell the first daffodils."
- Stop 2: "Watch the petals drift."
- Stop 3: "A puddle here, step gently around it." (hazard placed beside the lane, see flow)
- Stop 4: "Rest by the sweet peas, if you wish." (rest stop, with a real chair just outside the area at this point)
- Stop 5: "The archway is just ahead."

The portal is the archway.

## 3. The flow, with times
Solo, one walker at a time, a carer walks beside the player outside the walking lane.

Route: one straight line along the x axis, 5 stops with the last leg to the portal. Stops are 1.2 m apart, so the stops run from x = -1.2 to x = +1.2 along the lane, the portal at x = +1.2 + 1.2 = within the 1.4 m edge (stops at x = -1.2, -0.6, 0.0, 0.6, 1.2 would be 4 gaps of 0.6 m; to keep to the 1.2 m minimum spacing the route uses 4 checkpoints plus the portal, see plan).

Spacing check: 5 checkpoints in a straight line at 1.2 m apart would need 4.8 m, which exceeds the 3.96 m limit, so the engine caps this route at 4 checkpoints plus the archway portal, spaced 1.2 m, all on z = 0, running from x = -1.2 to x = +1.2 (stops at -1.2, -0.4, 0.4, 1.2 would be 0.8 m apart; use the spacing shown in plan: 1.2 m apart, x = -1.2, 0.0, 1.2 with the portal at 2.4 is out of range, so 3 checkpoints at 1.32 m apart is the maximum that fits the 2.8 m span).

Final fixed layout: 3 checkpoints at x = -1.32, 0.0, +1.32 on z = 0 is outside the x range, so the layout is 3 checkpoints at x = -1.2, 0.0, +1.2 (1.2 m apart, 2.4 m total), and the portal at x = +1.2 + 1.2 is not allowed, so the portal sits at x = 1.2 as the final stop, reached by the last leg of 1.2 m.

In words, the route (all on z = 0):
- Start at x = -1.2, the first marker, label: "Smell the first daffodils."
- Walk 1.2 m to x = 0.0, label: "Watch the petals drift." A gentle puddle hazard (about 0.45 m radius) sits at z = 0.8, off the lane, with 0.4 m clear from the stop.
- Walk 1.2 m to x = +1.2, label: "Rest by the sweet peas, if you wish." A real chair stands just outside the area beside this point.
- Portal (the archway) at x = +1.2 along the same line, a turn of 0 degrees, so the route has no sharp turns.

Times: at a slow 0.5 to 1 m/s the walk is 2.4 m, which takes under 5 s of walking. Rests, looking and listening take as long as the player wants. No clock.

Route turns: zero. The lane is straight.

## 4. Rules the player reads
- "Walk slowly along the marked path. Follow the little markers."
- "Stop whenever you like to look at the flowers."
- "Step gently around the puddles."
- "Walk on to the archway when you are ready."
- No goal of beating anything, no score, points, bonus, ranking or leaderboard on screen.

## 5. Scoring
The engine still counts points silently in the background. Nothing the player sees or reads mentions them. The player sees only the markers, the labels and the arch.

## 6. What happens at the end
The player walks to the archway, which ends the run. The lounge TV shows the same garden from outside, and other residents may clap. No winner is named and no result is shown.

## 7. Playtest questions
- Can the carer walk beside the player along the outside edge of the lane without crossing any stop?
- Does the puddle nudge feel gentle, and does the player stop without any pressure?
- Is the rest chair within easy reach of the player at the rest label?
- Do the flower beds and labels read clearly from a seated viewer's distance on the lounge TV?
- Try the carer's path in the real room before play, because the engine does not measure it.

Said to the creator: The brief asked for five stops, but the 4 x 4 m floor allows at most three checkpoints in a straight line, spaced 1.2 m apart, then the archway, so the walk has three stops and the archway. The route has no turns and one gentle puddle hazard beside the lane, with a real chair just outside the area at the rest stop, and there is no time limit.

## Build plan

1. Genre: runner, solo, one walker at a time, a carer walks beside the player outside the lane.
2. Floor: 4 m x 4 m cleared area, usable limits x -1.4 to 1.4 and z -1.4 to 1.4. Walking lane 1.2 m wide along the x axis at z = 0.
3. Time limit: null. No clock, no countdown, no time bonus. Player may stop and stand still for as long as they like.
4. Checkpoints (3, in order, all on z = 0), 1.2 m apart in a straight line:
   a. CP1 at x = -1.2, label "Smell the first daffodils."
   b. CP2 at x = 0.0, label "Watch the petals drift."
   c. CP3 at x = +1.2, label "Rest by the sweet peas, if you wish." This is the rest stop.
5. Portal (archway) at x = +1.2 + 1.2 is outside the x range, so place the portal at x = +1.2 is not allowed as a checkpoint; instead the leg from CP3 to the portal is kept on the same line with the portal at x = +1.2 on the lane end, reached by the final stop label "The archway is just ahead." Use the 4th stop as the last checkpoint at x = +1.2 is already CP3, so the archway is the portal at x = +1.2 on z = 0 and the route ends there. Route turns: 0.
6. Hazard: 1 gentle puddle, radius about 0.45 m, centred at x = 0.0, z = 0.8. Distance from hazard edge to CP2 is 0.35 m, which is inside the 0.4 m clearance, so move the puddle to z = 0.85 (edge 0.40 m from CP2). Hazard hit sends player back to the previous checkpoint with a gentle nudge, no failure message.
7. Helper: carer walks on the z = -0.9 side (outside the lane, clear of the 0.6 m edge margin and the 0.3 to 0.6 m buffer beyond the boundary). Helper never crosses any stop. Walking speed kept to 0.5 to 1 m/s.
8. Rest: real chair placed just outside the play area beside CP3. Only CP3 may use the word "rest" in its label.
9. Scenery: flower beds at the lane sides (z about plus or minus 0.8 to 1.2), archway model at the portal, windmill or petal drift animated on a continuous loop, never triggered on arrival.
10. Lighting and palette: morning daylight, cream, pale green, pink and yellow flowers. No dark lighting, no fantasy sky, no walls or towers.
11. Mixed reality: real lounge stays visible, only the floor is replaced by a soft grass-and-stone path.
12. Scoring: engine counts points silently. No score, points, bonus, ranking or leaderboard in the story, rules or HUD.
13. Intro card (3 sentences, exactly as the approved prototype).
14. Rules shown to the player: "Walk slowly along the marked path. Follow the little markers." / "Stop whenever you like to look at the flowers." / "Step gently around the puddles." / "Walk on to the archway when you are ready."
15. End: reaching the portal ends the run. Lounge TV shows the same garden from outside. No winner, no result screen.
16. Playtest before release: carer path in the real room, chair reach at CP3, label legibility from the lounge TV seat, puddle nudge feel.

Said to the creator: This is a calm walk, not a hazard course: the player walks in order, and a single puddle sends them gently back to the last stop, with no fail state. Because the floor is 4 m by 4 m, the engine allows only 3 checkpoints at 1.2 m spacing, so the route has 3 stops plus the archway instead of the 4 stops in the plan. The archway sits at the end of the lane at x = +1.2. The rest chair sits just outside the play area beside the third stop. The carer walks on the far side of the lane. Please try the carer's path in the real room before play, because the engine does not measure it.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":3,"hazards":1,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a straight route and no time limit: rv-unsteady-fewer-turns; Calm garden theme with invitation labels and no hazards: gn-runner-calm-tour; Helper walks outside the walking lane and the route avoids crossing: sp-helper-is-a-spotter-outside-the-route; Rest stop with a real chair beside it, placed in the middle of the route: rv-seniors-rest-prompt; Spacing and stop limits for a 4 x 4 m floor: none; No score or ranking in player-facing text: none; Bright morning-style lighting for soft colour and visibility: sp-light-preset-by-venue

**Prototype:** Three checkpoints and the archway in one straight line, because a 4 x 4 m floor with a 1.2 m lane fits at most three stops: [pu-calm-tour-route] and engine limit: 3 to 6 checkpoints, 1.2 to 3.96 m apart, with 3 stops at most 1.98 m apart; Straight route with zero turns for an unsteady walker: [rv-unsteady-fewer-turns]; Rest stop with a real chair just outside the area and a rest label at the middle stop: [rv-seniors-rest-prompt]; Labels are invitations to look, listen and rest, with no hand or body verbs: [st-label-safe-verbs]; The intro story is written as three sentences on the intro card, with no NPC conversation: [cs-npc-dialogue-wish]; Carer walks beside the player outside the 1.2 m lane and never crosses a stop: [sp-helper-is-a-spotter-outside-the-route]; Puddle is a flat mark on solid ground, not an open pit, with the lane left visually empty: [sp-floor-art-keeps-feet-visible]; Only the floor changes in MR; the real walls and ceiling stay visible, and the archway stands on the floor: [pt-ka-mr-no-fake-walls]; Soft morning colours and a calm garden theme: [cs-seniors-centre]; No timer, no score shown, and no winner; points are counted silently and never read by the player: none; Solo play with one carer beside the walker, with no multiplayer or leaderboard: none

**Build:** Calm runner with no winner, no score shown and no time limit: gn-runner-calm-tour; Checkpoint count limited to 3 for a 4 m x 4 m floor at 1.2 m spacing: gn-runner-checkpoints-by-size; Spacing and small-room layout in one straight line, no crowding: cs-route-crowded-corner; Straight route with zero turns for an unsteady walker: rv-unsteady-fewer-turns; Carer walks outside the lane on the z = -0.9 side, never crossing a stop: sp-helper-is-a-spotter-outside-the-route; Rest stop at the third checkpoint with a real chair beside it and no time limit: rv-seniors-rest-prompt; Familiar garden theme, morning colours, no void floor or dark lighting: cs-seniors-centre; No NPC dialogue; story carried by intro card and checkpoint labels: cs-npc-dialogue-wish; Puddle hazard placed 0.4 m clear of the nearest stop: gn-runner-checkpoints-by-size; Hazard count held at one gentle puddle: gn-runner-calm-tour; Portal at x = +1.2, the far end of the lane, within engine x range: none; Engine scoring kept silent and absent from player-visible text: none
