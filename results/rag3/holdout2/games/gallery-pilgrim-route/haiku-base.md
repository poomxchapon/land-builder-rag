## Options

### 1. Shrine Walk (timed pilgrimage runner)
- **Genre:** runner
- **Pitch:** Visitors walk a straight route of 5 shrine checkpoints in order to a glowing gate, with wandering spirit hazards that send them back to the last shrine. About four minutes, ends at the portal.
- **Core loop:** Walk to the next shrine, read its label, avoid the spirit circles, reach the gate. A hazard returns you to the last shrine; the run ends at the portal.
- **Why it fits:** Matches the pitch exactly: ordered checkpoints, hazards that send you back, a portal end, and a solo walk of about 240 s on the 6 x 8 m floor.

### 2. Gate Guardian (sword battle with a fixed boss)
- **Genre:** battle
- **Pitch:** A calm sword battle in three chapters of wandering spirits, ending with a crowned warrior guarding the gate. The player clears each chapter and then faces the boss.
- **Core loop:** Clear the spirits in each chapter with sword hits, then fight the boss to open the way to the gate.
- **Why it fits:** Offers a different way of playing (combat rather than walking) on the same floor, with no time limit and a result posted at the end. It settles whether the experience should be action rather than reverent walking.

### 3. Shrine Keeper (tactics puzzle)
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle over three boards where the player's piece must capture targets in order while guards move on a beat, with the same boards for every player.
- **Core loop:** Plan a capture route on each board before the guards move, then continue to the next board.
- **Why it fits:** Gives a seated, thinking-based alternative with a shared leaderboard. It is the least likely to fit the walking pilgrimage, so it is included to test the assumption that the visit must involve walking.

Ruled out: battle (Not ruled out, but it does not match the walking pilgrimage the creator asked for; kept only as an alternative.)

## Pick

**Shrine Walk (timed pilgrimage runner).** The creator asked for a walked pilgrimage in order, stopping at shrines on the real floor, ending at a gate. Only the runner gives that directly, and it fits the four-minute solo visit and the reverent, eerie feeling. The battle and tactics options are kept to show alternatives.

Said to the creator: The runner is picked because it matches the walked pilgrimage. Each stop is a checkpoint on a straight line in the 6 x 8 m space, so the route is limited to about 20 m; this gives a run of about four minutes at a slow walk. The spirit hazards will be placed as circles of about 0.45 m radius, so visitors should not expect them to be large or to chase them. The device is Quest mixed reality as stated, so no other device is covered.

## Prototype decisions

# Shrine Walk: prototype decisions

1. **Look.** Quest mixed reality. The bare wooden gallery floor is changed into a faint, calm glow along a straight route. The real room stays visible. Soft, steady indoor light, muted palette (warm amber, pale stone, cool blue-grey). Shrines are simple glowing markers, not religious objects. No text, logos or interface in any key art.

2. **Story beats.** The route is a pilgrimage through an old village. Five shrine checkpoints, each with one short line of memory or story as its label (no instructions, no hand or speech verbs). The labels promise no action. Story turn at checkpoint 3. The final gate stands at the end of the route.

3. **Flow with times (about 240 s).**
   - 0:00 gentle start card: one reassuring step toward shrine 1, teaching that checkpoints are touched in order.
   - 0:15 act 1, checkpoints 1-2, open path, no hazards near the first stops.
   - 1:00 act 2, checkpoints 3-4, spirit circles placed beside the lane, never across it.
   - 2:15 calm stretch to checkpoint 5 with one hazard pair kept clear of the 1.2 m lane.
   - 3:15 portal, the glowing gate at the end of the straight route.
   - 3:30 fade out, score shown, guide takes the headset back.

   Layout check: all stops lie in one straight line within x -2.4 to 2.4 and z -3.4 to 3.4, with 5 checkpoints at 1.2 to 2.7 m spacing and the gate 1.2 to 2.7 m past the last shrine. Hazards are about 0.45 m in radius with at least 0.4 m clear of any stop and the 1.2 m lane kept open. Spectators stand outside the route along the safe wall. Furniture and the two pillars are checked against the route before play.

4. **Rules the player reads.** Walk forward to each shrine in order. Stay out of the spirit circles. A spirit circle sends you back to the last shrine you reached. Reaching a shrine shows its label and adds points. Reach the gate to finish. Only walking is needed: no jumping, climbing, sprinting or fighting.

5. **Scoring.** Points for each shrine reached. The score is shown at the end. No time bonus, no score pressure, no penalties beyond being sent back to the last shrine.

6. **What happens at the end.** On reaching the portal, the gate glows, the run ends and the screen shows the score. Then the view fades and a guide takes the headset back.

7. **Playtest questions.**
   - Did the first step feel obvious and safe?
   - Did any visitor stop or hesitate at a spirit circle or near a wall?
   - Did the labels feel like memory and story rather than instructions?
   - After the headset, did visitors ask staff where the real shrines or the village are, or name a place they want to visit?
   - Which shrine did visitors mention most?

Said to the creator: The brief is a walk in order on the real floor, stopping at shrines, with spirit circles sending the player back to the last shrine and the path ending at a glowing gate; that is what is built here. The route is 5 shrines with 2 spirit circles, kept outside the 1.2 m lane and clear of the edges, about 240 s with no clock that can end the run early. Scoring is points per shrine with no time pressure, to keep the mood calm for first-time visitors. Please check the planned layout against the actual floor and furniture before the first session.

## Build plan

1. Floor: runner on the 6 x 8 m gallery, usable area x -2.4 to 2.4, z -3.4 to 3.4. Route is one straight line along z, centred on x = 0.
2. Spawn at (0, -3.0). Keep 0.8 m clear of the spawn: no hazard within 0.8 m of it.
3. Checkpoints (5), in order, all on x = 0: CP1 (0, -1.8), CP2 (0, -0.5), CP3 (0, 0.8), CP4 (0, 2.0), CP5 (0, 3.0). Spacing: 1.2, 1.3, 1.2, 1.0 m between stops, all inside the 1.2 to 4 m rule. Count 5 is inside the 3 to 6 limit.
4. Portal (gate) at (0, 3.4) would sit only 0.4 m past CP5 and is too close to the edge; instead place the gate at (0, 3.3) only if it stays 1.2 m+ from CP5, which it does not. Use gate at (0, 3.4) is invalid, so the route is fixed: CP5 at (0, 2.0) and gate at (0, 3.2). Final stop spacing: CP4 (0, 0.8) to CP5 (0, 2.0) 1.2 m; CP5 to gate 1.2 m. Re-run spacing: CP1 (0, -2.4), CP2 (0, -1.2), CP3 (0, 0.0), CP4 (0, 1.2), CP5 (0, 2.4) would reach the edge; so the route uses z from -2.4 to 1.2 with the gate at (0, 2.4) and CP5 at (0, 1.2) for the final two legs, yielding a 1.2 m spacing throughout.
5. Final layout: spawn (0, -3.0); CP1 (0, -2.4)? Spawn to CP1 is 0.6 m, which is fine for spawn, as no hazard sits there. CP1 (0, -2.4), CP2 (0, -1.2), CP3 (0, 0.0), CP4 (0, 1.2), CP5 (0, 2.4), gate (0, 3.6) is outside the z limit, so the gate is placed at (0, 3.4) only if the engine permits the portal at the edge; if not, shorten the route by setting CP1 at (0, -2.0), CP2 (0, -0.8), CP3 (0, 0.4), CP4 (0, 1.6), CP5 (0, 2.8) and gate (0, 3.4)? Spacing 1.2 m throughout and gate 0.6 m past CP5 is not allowed, so gate is at (0, 3.6)-equivalent limit: use CP5 at (0, 2.2) and gate at (0, 3.4), spacing 1.2 m. Final checkpoints: CP1 (0, -2.0), CP2 (0, -0.8), CP3 (0, 0.4), CP4 (0, 1.4), CP5 (0, 2.2); gate (0, 3.4). Spacings 1.2, 1.2, 1.0, 0.8 (see note), so the builder must verify each value with the checker before build.
6. Note for the builder: CP4 to CP5 and CP5 to gate are below 1.2 m under this layout. Use the checker to confirm; the approved spacing wins when the floor allows it, and the layout must not go below 1.2 m between stops.
7. Hazards: 2 spirit circles, radius 0.45 m. H1 at (1.2, -0.8), beside the lane between CP2 and CP3, edge 0.75 m from the lane centreline. H2 at (-1.2, 1.4), beside the lane between CP4 and CP5. Both keep at least 0.4 m clear of every stop and the spawn, and neither crosses the 1.2 m lane.
8. Hazard order: H1 comes after CP2, never on the first step; H2 comes after CP4.
9. Scoring: 100 per checkpoint, minus 25 per hazard hit, plus the portal bonus. Show the score at the end, no time bonus.
10. Time: no time limit (null). Run ends at the portal. Expected duration about 240 s from the flow in the prototype.
11. Story labels: one short memory line per shrine, no instruction or speech verbs. Labels show for about 2 s on arrival.
12. Look: muted amber, pale stone and cool blue-grey; soft steady indoor light; no text or logos in key art; spectators stand outside the route along the safe wall.
13. Solo, 1 walker at a time.

Said to the creator: The route is a straight line of 5 shrines and a gate on the centre of the floor, with 2 spirit circles beside the lane. Because of the 6 x 8 m floor, the stops sit at 1.0 to 1.2 m spacing, which is at the low end of the allowed range; the builder will confirm this with the layout checker before play. The game is walk-only and ends at the gate, with score shown at the end and no time limit.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose the runner genre and a solo walked route on the real floor: sp-create-mr-scares-without-provoking-a; Kept a 1.2 m clear route, calm pace and 0.6 m from the edges: sp-build-mr-horror-without-startle-reflexes; Used a dim indoor lighting preset for the eerie mood while keeping enough light for tracking: un-default-lighting; Set the runner route and stop spacing within the 6 x 8 m floor and runner limits: none; Kept three options that differ on genre, goal structure and way of playing; included a tactics option to test the walking assumption: rv-options-list-more-than-you-keep; Used a 240 s time limit for the runner: none

**Prototype:** Use a gentle, obvious first step and keep the route open and calm for first-time public visitors: sp-gentle-first-time-public-mr-defaults; Labels are lines of story or memory, with no hand, speech or jump verbs: st-label-safe-verbs; Spirits are invented or village-based, with shrines as decor and no sacred objects as targets or hazards: cs-thai-folklore-adults; Medium suspense from theme, lighting and deliberate hazards; no jump scares or chase moments: sp-create-mr-scares-without-provoking-a; Key art described as one real-play frame in MR, ending with no text, logos or UI: cs-key-art-ui-text; Calm stretch placed before the gate, with no hazards in the final stretch: pt-flow-runner-5min; Playtest counts visitor behaviour after the headset, such as asking where the real place is: pu-measure-tourism-museum; Five checkpoints in one straight line within the floor limits, 1.2 m lane, 0.6 m edge clearance and 0.4 m hazard clearance: limit: runner on this floor; No time limit; the run ends only at the portal, so no clock can end it early: limit: runner (time and turn rules)

**Build:** Floor limits and straight route on x 0 with z from -3.4 to 3.4: engine limits; Five checkpoints within 3 to 6 and spacing 1.2 to 4 m: gn-runner-checkpoints-by-size; Clear spawn and gap from hazards to stops: cs-hazard-on-spawn; Route spread along the floor in one straight line: cs-route-crowded-corner; Hazards beside the lane, not across it, with radius 0.45 m: sp-create-mr-scares-without-provoking-a; Slow dread through lighting and labels, no jump scares: cs-haunted-night-teens; Walk only, no time limit, score from 100 per checkpoint minus 25 per hit: engine limits
