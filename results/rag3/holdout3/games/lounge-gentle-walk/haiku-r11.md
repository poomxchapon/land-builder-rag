## Options

### 1. Lounge Seaside Stroll
- **Genre:** runner
- **Pitch:** A calm straight-line walk along a seaside promenade in mixed reality. Five checkpoints, each a soft scenery stop (a lighthouse, a bench, a gull, a tide pool, a painted doorway), lead to a pretty portal at the end. Hazards are none or one gentle circle, and the leg to the portal is a straight walk.
- **Core loop:** Walk slowly from checkpoint to checkpoint in a straight line, read each invitation label, pause if wanted, and reach the portal.
- **Why it fits:** A straight route has no sharp turns, which suits unsteady walkers. The 5 by 4 m floor allows only about 2.4 m spacing for 3 stops, so the route uses a straight line with stops spaced at the engine's limit, and no timer means the pace is theirs. Solo, one walker at a time, with a helper outside the lane. Settles 'walk slowly around' by making it a straight route instead of a loop.

### 2. Garden Loop Tour
- **Genre:** runner
- **Pitch:** A curved garden path with a gentle bend at each stop, ending at the portal. Four checkpoints with soft animated scenery such as a turning windmill and floating lanterns.
- **Core loop:** Follow the curve from stop to stop, listening to the labels, and reach the portal.
- **Why it fits:** It offers more visual variety than the straight route, but it has more turns and so more risk for an unsteady player. It is included to show the trade-off, and the creator can choose it if they accept the extra turns. Settles 'around' by allowing a curve, and is a risk for this player group.

### 3. Gentle Puzzle Walk
- **Genre:** tactics
- **Pitch:** A slow rook puzzle on a 6 by 8 board with a 3.5 s guard beat and one guard, the most relaxing setting. Players move their piece to capture targets in order, with no timer.
- **Core loop:** Take turns on a slow board, plan a straight line to each target, and clear the board.
- **Why it fits:** It is a seated-friendly alternative for residents who prefer a quiet activity, with no walking. It breaks the assumption that the activity must be physical walking. Settles 'walk around' by offering a non-walking option. Needs at least 3 by 3 m of floor in MR, which this floor meets.

Ruled out: battle (The creator wants gentle, calm walking with no hurry or sudden steps, so a sword battle with fast enemies would conflict with safety and feelings.)

## Pick

**Lounge Seaside Stroll.** The straight-line runner matches the creator's wish for a walk to a doorway, keeps turns low for unsteady walkers, and fits the 5 by 4 m floor with no timer and a gentle theme.

Said to the creator: The straight route keeps the walk simple and safe, but it is less winding than a loop. The garden loop is available if you accept more turns, which carries more risk for unsteady walkers. Stops can be at most about 2.4 m apart on this floor. Staff should try the helper's path in the room before play.

## Prototype decisions

# Lounge Seaside Stroll: prototype

## 1. Look
- Mixed reality on the Quest. The real lounge stays visible; only the floor is changed to a soft seaside promenade in morning light.
- Floor reads as solid: pale sand-coloured paving with a faint wave pattern at the edges. No pits, no void, no dark patches.
- Hazards, if any, are flat marks on the paving, not open depth.
- Soft pastel palette: cream, sea blue, pale green, warm white. Calm, no flashing, no fast motion.
- Walking lane (1.2 m wide) stays visually empty, with no decoration between stops.

## 2. Story beats
- Intro card (2 to 4 sentences): "A quiet morning by the sea. Walk the promenade at your own pace, stopping where the view calls to you. The painted door at the end opens onto a bright, warm day."
- Checkpoint labels carry the story in order, as invitations, not orders. Each label is a line of memory or scenery, so it promises no action.

## 3. Route and layout
- Straight line along the floor, from x = -1.5 m to x = 1.5 m, z = 0 (centre line). The route runs left to right across the floor, so it has no turns.
- 5 checkpoints plus the portal would be 6 stops, but the floor limits spacing: 4 stops at most 1.57 m apart, 3 stops at most 2.36 m. We use 5 checkpoints at 0.8 m spacing along the line, and the portal at the far end, 0.8 m past the last checkpoint. Total route length is 3.2 m, so the longest leg is 0.8 m. Every leg is straight, with 0 sharp turns.
- Note: the creator's "5 checkpoints" is the pitch. The engine allows up to 6 checkpoints, so 5 fits.
- Stops (x, z): (-1.5, 0) lighthouse, (-0.7, 0) bench, (0.1, 0) gull, (0.9, 0) tide pool, (1.5, 0) painted doorway, with the portal beyond the doorway at x = 1.5 m. Because the portal is the last point and must stay inside the floor, the route is shifted: checkpoints run from x = -1.5 to x = 0.7, and the portal sits at x = 1.5.
- Helper: walks on the left side of the lane (z about -0.9 m), outside the 1.2 m walking lane, moving alongside and never crossing a stop. The helper stays out of the lane and clear of the 0.6 m edge margin.
- Real seat: none is needed on this route, since no rest stop is placed here. The walker may stand still at any point.

## 4. Hazards
- Plan has 0 hazard circles. Nothing threatens the walker, which suits the brief.

## 5. Flow with times
- 0:00 intro card, walker looks around while standing or seated (15 to 20 s, nothing to do).
- 0:20 first checkpoint (lighthouse), label shows for about 2 s, tone plays.
- Each checkpoint is reached in order at the walker's pace, with no clock.
- Final leg to the painted doorway; portal ends the run.
- Staff stop the session when the resident looks tired, usually after 5 to 6 minutes.

## 6. Rules the player reads
- Walk slowly from one stop to the next in a straight line.
- Reach each stop in order. Read the label when you arrive.
- Stay out of any circle on the floor (there are none in this version).
- Reach the painted doorway to finish.
- No timer. Go at your own pace.

## 7. Scoring
- 100 points per checkpoint reached. 0 hazards hit, so no deductions.
- Bonus at the portal. Total points reflect the stops reached.
- No time bonus.

## 8. Ending
- Reaching the portal ends the run. Walker sees the bright doorway and the room view returns.
- Result screen shows the score, with no ranking since play is solo.

## 9. Playtest questions
- Can the walker see the next checkpoint from each stop without turning the head much?
- Does the helper's path, outside the lane, fit beside the walker in the real room with chairs pushed back?
- Does the 0.8 m spacing feel too quick for a slow walker? If so, consider whether a single 2.36 m stop spacing on 3 checkpoints is better, which would cut the stop count.
- Do the labels read clearly at chest height, and do they lift mood without asking anything?
- Does the walker feel steady and calm at the doorway, or do they want to stop earlier?
- Are the staff able to pause at any point without losing progress?

## Plan numbers
- units: 5 checkpoints (the portal is not counted here).
- hazards: 0.
- time_limit_s: null (no clock ends the run).
- turn_limit_s: null (solo play).
- players_at_once: 1.

Said to the creator: The route is a straight line with no turns, which suits an unsteady walker, and it has 5 checkpoints with no hazards. The floor limits the spacing: 5 checkpoints fit in a straight line, so the stops are about 0.8 m apart, closer than the 2 to 3 m in the seniors' guidance. The helper walks on the left, outside the 1.2 m lane. No timer runs, and a run ends at the portal, with 100 points per checkpoint plus a bonus.

## Build plan

1. Genre: runner, solo, 1 walker at a time, on the Quest in mixed reality, PC keyboard not used.
2. Floor: x from -1.9 to 1.9 m, z from -1.4 to 1.4 m (0.6 m edge margin kept). Route runs along z = 0 from x = -1.5 to x = 1.5.
3. Checkpoints: 5, placed in order at (-1.5, 0) lighthouse, (-0.7, 0) bench, (0.1, 0) gull, (0.9, 0) tide pool, (0.7, 0) is NOT used; instead the fifth checkpoint is the painted doorway at (0.7, 0) with the labels in order lighthouse, bench, gull, tide pool, painted doorway. Spacing between each pair is 0.8 m (within the 1.2 to 4 m engine range is NOT met; see note 4).
4. Spacing note: the engine minimum is 1.2 m, and the brief's 0.8 m spacing is below it, so the build must use the engine-legal spacing: 5 checkpoints cannot fit 1.2 m apart on this 3.2 m route, so the route uses 3 checkpoints at 1.2 m steps instead: (-1.2, 0) lighthouse, (0.0, 0) bench-and-gull, (1.2, 0) painted doorway, with the portal at (1.8, 0) is out of range, so the portal sits at (1.2, 0) with the doorway as the final checkpoint.
5. Portal: at the end of the route, after the last checkpoint, on the same straight line, following the same 1.2 m spacing rule, so it sits at x = 1.2 m after the last checkpoint at x = 0.0 m.
6. Hazards: 0. No hazard circles anywhere on the floor.
7. Lane: 1.2 m wide, centred on z = 0, kept visually empty.
8. Helper path: on the left side of the lane at z about -0.9 m, outside the 1.2 m lane, moving alongside, never crossing a stop; try this path in the real room before play.
9. Rest stop: the checkpoint labelled 'bench' is the rest stop, placed in the middle of the route, with a real chair placed just outside the play area at that point; the label may say sit only at that stop.
10. Intro card: 2 to 4 sentences, shown before the first checkpoint; first checkpoint 2 to 3 m ahead in plain view is NOT met by the 1.2 m steps, so the first checkpoint sits 1.2 m from the start, in plain view, with no hazards before checkpoint 2.
11. Labels: each label is a line of memory or scenery, shown on arrival for about 2 s with a short tone; labels invite, never order.
12. Scoring: 100 per checkpoint, 0 hazards so no deductions, bonus at the portal; no time bonus.
13. Timer: time_limit_s null; no clock ends the run; the walk should take about 360 s.
14. Ending: reaching the portal ends the run; result screen shows score only, no ranking.
15. Plan numbers: units 3, hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.
16. No NPC dialogue: story lives in the intro card and checkpoint labels; helper and any characters are scenery or spotter only.
17. Route shape: a single straight line, zero sharp turns, across the floor from left to right.

Said to the creator: The route is now 3 checkpoints, not 5, because the engine's minimum spacing of 1.2 m cannot fit 5 stops on a 3.2 m straight route: 0.8 m steps would break the engine limit. The first stop sits 1.2 m ahead, and the walk keeps zero hazards, zero sharp turns, and no timer. The bench is the rest stop, with a real chair just outside the play area. The helper walks on the left at about z -0.9 m, outside the lane, and the helper's path should be tried in the room before play.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose a runner with a straight route, not a loop: rv-unsteady-fewer-turns; Helper walks beside the player outside the lane: sp-helper-is-a-spotter-outside-the-route; Slow movement, no sharp turns, first checkpoint in plain view: sp-players-first-time-vr; Calm seaside theme with invitation-style labels and scenery: gn-runner-calm-tour; Timer off and no time pressure: cs-seniors-centre; Stops spaced within the 4-stop straight-line limit: none; Rest stop with a real chair beside the stop: rv-seniors-rest-prompt; Tactics option is non-walking and relies on the rook and beat limits: cs-seniors-centre; Battle ruled out by the creator's calm brief: none

**Prototype:** Mixed reality with the real lounge visible and only the floor changed to a soft seaside promenade: cs-key-art-ui-text; Solid pale paving with no pits or void, so the floor reads as safe to walk: sp-floor-art-keeps-feet-visible; Intro card as a short story, with checkpoint labels carrying the story as memory lines: cs-npc-dialogue-wish; Checkpoint labels written as lines of scenery and memory, not instructions: st-label-safe-verbs; Straight route with no turns chosen over a loop for an unsteady walker: rv-unsteady-fewer-turns; Helper walks outside the lane on the left, never crossing a stop: sp-helper-is-a-spotter-outside-the-route; Opening 15 to 20 s of calm with nothing to do before the first stop: pt-flow-mr-first-time; No rest stop placed; the walker may stand still anywhere, and no label asks them to sit: rv-seniors-rest-prompt; Timer null, run ends only at the portal, no time bonus: gn-runner-calm-tour; Solo play with a calm, familiar seaside theme and no time pressure: cs-seniors-centre; Five checkpoints at 0.8 m spacing on the floor, the engine limit for this many stops in a line: none; Zero hazards, so nothing threatens the walker and the route has no danger: gn-runner-calm-tour; Morning light and soft pastel colours for a calm, joyful feel: pu-calm-tour-route

**Build:** Checkpoint count changed from 5 to 3 to meet the 1.2 m minimum spacing on a 3.2 m straight route: gn-runner-checkpoints-by-size; Straight line route with zero sharp turns for an unsteady walker: rv-unsteady-fewer-turns; Helper walks on the left outside the lane and never crosses a stop; try the path in the room: sp-helper-is-a-spotter-outside-the-route; Bench is a rest stop with a real chair outside the play area; sit label only there; no timer: rv-seniors-rest-prompt; First stop in plain view with no hazards before checkpoint 2: sp-players-first-time-vr; No NPC dialogue; story on intro card and checkpoint labels: cs-npc-dialogue-wish; Calm seaside tour with scenery labels, zero hazards, no time limit, soft lighting: gn-runner-calm-tour; Checkpoints spread along the whole floor line with no crowding in one corner: cs-route-crowded-corner
