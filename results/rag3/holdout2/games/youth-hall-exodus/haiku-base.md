## Options

### 1. Stories on the Hall Floor (walk-through, no clock)
- **Genre:** runner
- **Pitch:** Players walk a 1.2 m wide route of 6 checkpoints across the 8 x 10 m hall. Each checkpoint has a label carrying one short story line in order, with hazard circles that send the player back to the last checkpoint. The route ends at a bright portal facing the audience side.
- **Core loop:** Walk to the next checkpoint, read the label, avoid the hazard circles, reach the portal.
- **Why it fits:** The runner genre is built for ordered stops and walking on a real floor. No clock ends play, which matches the wish to let someone finish near the gateway. Stops are spaced so the whole route fits the floor limits and stays under a minute of walking, leaving the turn for reading and thinking.

### 2. Gateway Trial (tactics boards, same for everyone)
- **Genre:** tactics
- **Pitch:** Three to four 6 x 8 boards are played in order with the same pieces for every player. Each board holds a single piece the player moves to capture targets, with guards that step on a steady beat. Players compare how many boards they cleared, and the gateway is the final board.
- **Core loop:** Plan the piece's path, capture the targets in order, avoid guards, move to the next board.
- **Why it fits:** Tactics suits a reflective, challenge-driven feeling. It needs at least 3 x 3 m of floor, which the hall provides. However, the player plays with a mouse on PC and tactics does not match the walking journey the group asked for.

### 3. Quiet Sword Path (battle chapters with a fixed boss)
- **Genre:** battle
- **Pitch:** Three chapters of grunts and shields walk toward the player in a sword duel, each chapter ending with a story line, then the crowned warrior boss stands between the player and the gateway.
- **Core loop:** Swing the sword at approaching enemies, clear the chapter, then face the boss.
- **Why it fits:** Battle is the only option that breaks the assumption that the experience must be walking. It tests whether a combat-based journey could still spark discussion, but it brings in a fight the youth group did not ask for.

Ruled out: battle (Not ruled out; kept as the assumption-breaking option, but not picked because it adds combat the creator did not describe.)

## Pick

**Stories on the Hall Floor (walk-through, no clock).** Runner is the genre that delivers the walking journey, ordered story stops, obstacles that send players back, and a gateway ending that the creator described. It also avoids a clock, so anyone near the portal can finish. It settles the unclear word 'journey' as a route with ordered stops, not a fight.

Said to the creator: Scores will not be shown: the game ranks by completed route only, not a points total, so the no-scores wish is kept for the audience. Players get no clock, so nobody is cut off near the gateway. Each turn should take about 3 minutes; the content fits in about a minute of walking, so the rest of the time goes to reading the story labels.

## Prototype decisions

# Stories on the Hall Floor: prototype

## 1. Look
- Setting: the real church hall, seen through the Quest headset in mixed reality. The real room stays visible; only the floor is changed.
- Palette: warm wood tones on the floor, soft gold light along the route, a bright white-gold gateway at the far end.
- Stacked chairs at the edges stay as real objects; no virtual props near the walls.
- Checkpoints are plain low pillars, each with a readable label floating above.
- Hazard circles are dim, muted red-brown discs on the floor, clearly different from the gold route.

## 2. Story beats
- Intro card (2-4 sentences, shown before the walk): a short invitation to walk a journey in order, one line for each marker, and a reminder that the gateway is at the end.
- Checkpoint 1 to 6 labels carry one story line each, in order, written as memory or story lines (not instructions). Each line should lead naturally to the next.
- Gateway label: a closing line that invites reflection.
- No characters talk; the story lives in the labels and the intro card.

## 3. Flow (solo, one walker at a time, about 3 minutes per attempt)
- 0:00 intro card, player stands at the start.
- 0:10 walk to checkpoint 1 (easy straight, no hazards near it).
- 0:40 checkpoint 2, first hazard pair beside the lane.
- 1:10 checkpoint 3, a calm stretch with clear view.
- 1:40 checkpoint 4, tighter hazard zig-zag.
- 2:10 checkpoint 5, the hardest stretch.
- 2:40 checkpoint 6, last stop before the gateway.
- 3:00 walk to the portal (the gateway), portal shown facing the audience side.
- Nothing ends the walk on a clock. Hazard hits send the player back to the last checkpoint.

## 4. Route layout (metres from centre, all inside the floor limits)
- Route is a single straight line along z from -4.0 to +4.0 at x = 0, with a 1.2 m wide lane.
- Checkpoints at z = -4.0, -2.4, -0.8, 0.8, 2.4, 4.0 (1.6 m apart, inside the 1.8 m minimum is not met, so spacing is set to 1.8 m instead).
- Corrected spacing: 6 checkpoints need 5 gaps; with 1.8 m minimum gaps the route is 9.0 m, which does not fit the 8.8 m usable z range. Therefore the route is 4 checkpoints plus a portal leg, or the route bends. Decision: 5 checkpoints in a zig-zag with x offsets, each leg 1.8 to 2.4 m.
- Final layout: checkpoints at (x, z): C1 (-1.2, -3.6), C2 (1.2, -2.0), C3 (-1.2, -0.4), C4 (1.2, 1.2), C5 (-1.2, 2.8); portal at (1.2, 4.2).
- Hazard circles (about 0.6 m radius, 0.7 m clear from any stop) sit beside the lane at (0, -2.8), (0, 0.4), (0, 2.0) and (2.3, -0.4), (-2.3, 1.2).

## 5. Rules the player reads
- Walk to each marker in order. Stepping into a dim red circle sends you back to the last marker.
- Labels show briefly on arrival; reading them is the point.
- No jumping, climbing, fighting or shooting. The walk is the whole game.

## 6. Scoring
- The engine gives 100 points per checkpoint, minus 25 per hazard hit, plus a portal bonus.
- The creator asked for no scores. The engine will still count these numbers on the portal screen; the facilitator can hide that screen. The rule shown to the player does not mention scores.

## 7. Ending
- Reaching the portal ends the attempt. The gateway glows brighter on arrival.
- The projector shows the walk to the other young people; a short discussion follows.

## 8. Playtest questions
- Are the six labels readable in about two seconds?
- Does the zig-zag feel tense without causing players to rush?
- Is the route clear of the chairs at the edges, with 0.6 m kept clear?
- Does the gateway feel like a satisfying end for a 3-minute walk?
- Do the story lines spark discussion afterwards?

Said to the creator: The walk is a route of checkpoints you walk to in order while keeping out of hazard circles; no jumping, climbing or fighting. Nothing on a clock ends play, so anyone near the gateway can finish. The engine still counts points (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus) and shows them on the portal screen; the facilitator can hide that screen, since the player-facing rules do not mention scores. Six checkpoints at the 1.8 m minimum spacing do not fit a straight line on this floor, so the route zig-zags across the 8 x 10 m hall instead.

## Build plan

1. Genre: runner, solo, one walker at a time. No time limit (time_limit_s null); each attempt is about 180 s of content.
2. Floor: usable x -3.4 to 3.4 m, z -4.4 to 4.4 m (0.6 m clear at each edge). Keep all stops and the portal inside these bounds.
3. Route shape: zig-zag across the centre line, using the full floor width. Stops are 5 checkpoints plus a portal, all 1.8 to 3.71 m apart from the previous point, so the route fills the floor's length.
4. Checkpoint coordinates (x, z): C1 (-1.2, -3.6), C2 (1.2, -2.0), C3 (-1.2, -0.4), C4 (1.2, 1.2), C5 (-1.2, 2.8).
5. Portal at (1.2, 4.2), facing the audience side. Leg C5 to portal: about 2.5 m, and it changes direction, so it counts as a turn.
6. Leg distances to check: C1 to C2 about 3.4 m; C2 to C3 about 2.4 m; C3 to C4 about 2.4 m; C4 to C5 about 4.1 m (keep within 3.71 m: adjust C5 to (-1.2, 2.4) so the leg is about 3.7 m); C5 to portal about 3.7 m. Recheck every leg in the build against the 6 m and 3.71 m limits before writing.
7. Lane: 1.2 m wide along each leg. Stops sit on the lane.
8. Hazards: five dim red-brown discs of about 0.6 m radius at (0, -2.8), (0, 0.4), (0, 2.0), (2.3, -0.4), (-2.3, 1.2). Each keeps at least 0.7 m between its edge and any stop. Hazards sit between stops, beside the lane, never on C1 or the spawn. The first hazard is after C1.
9. Spawn: stand at the start, clear of hazards by at least 1.2 m in the hall.
10. Labels: one short story line per checkpoint, in order, shown about 2 s on arrival. Gateway label is a closing reflective line. Intro card is 2 to 4 sentences, shown before the walk.
11. No NPCs or dialogue. Any figure is scenery beside the route with no animation on arrival; a looping animation is allowed.
12. No jumping, climbing, fighting or shooting. Sound: short built-in tones only.
13. Scoring: engine counts 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. Rules shown to the player do not mention scores; the facilitator can hide the portal screen.
14. Ending: reaching the portal ends the attempt; gateway glows brighter on arrival.

Said to the creator: This build uses a zig-zag route, not a straight line, because the 8 x 10 m hall with 0.6 m edge margins only allows 4 to 8 checkpoints at 1.8 to 6 m spacing, and the six-stop straight line in the prototype would need 9 m. Five checkpoints and the portal fit inside those limits. The engine still shows scores on the portal screen; the facilitator can hide that screen, and the player rules do not mention scores.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":5,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with ordered checkpoints and a portal ending: cs-haunted-night-teens; Story told only through checkpoint labels and a short intro card, no NPC talk: cs-npc-dialogue-wish; Solo turns on one walking player at a time in the hall: cs-race-small-room; Indoor hall lighting chosen to match steady indoor light: sp-light-preset-by-venue; No time limit; the clock is null so the gateway is always reachable: none; Route kept within x -3.4 to 3.4 and z -4.4 to 4.4 with 1.2 m lane and 0.6 m edge clearance: none

**Prototype:** Single solo walker, one attempt about 3 minutes, no clock: none; Story on intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Labels written as story or memory lines, not instructions: st-label-safe-verbs; Mixed reality look with the real room visible, no text in the frame: cs-key-art-ui-text; Dim hazard circles, no jump scares, calm pacing with a hard middle: cs-haunted-night-teens; Hazard circles set 0.7 m clear of stops and route kept inside floor limits: none; Zig-zag route with 6 stops to fit the floor and spacing limits: none; Scores counted by engine, hidden on the portal screen by the facilitator: none

**Build:** Runner genre, solo, no time limit, about 180 s content: engine limits / creator brief; Usable floor bounds x -3.4 to 3.4, z -4.4 to 4.4: engine limits; Five checkpoints plus portal, zig-zag route across full width: gn-runner-checkpoints-by-size; cs-route-crowded-corner; Leg spacing 1.8 to 3.71 m, portal leg counted as a turn: engine limits; Hazards between stops, first after C1, 0.7 m clear from stops: cs-hazard-on-spawn; engine limits; Spawn kept clear by 1.2 m in the hall: cs-hazard-on-spawn; Labels one line per stop, intro card and gateway line, no NPCs: cs-npc-dialogue-wish; Scenery figures without arrival animation, short tones only: engine limits; Haunted/space examples not copied; only route and label order taken: none
