## Options

### 1. Seaside Stroll
- **Genre:** runner
- **Pitch:** A short straight walk along a gentle diagonal of the lounge floor. Three checkpoints with scenery labels lead to a pretty doorway portal. No hazards, no clock, no turns.
- **Core loop:** Walk slowly to the next marker, read its label, look around at the seaside scenery, then walk on. The last leg ends at the doorway portal. Checkpoint 2 is the rest stop, with a real chair placed just outside the play area.
- **Why it fits:** It settles 'safety is everything' as no sharp turns and no hazards. It settles 'slowly' as about 1.5 m between stops and no timer. The carer walks beside the resident, outside the lane. Studio lighting matches the real indoor light.

### 2. Pass the Shell Walk
- **Genre:** runner
- **Pitch:** A slightly longer out-and-back route with 5 checkpoints along the floor, played by residents in turns while the others watch and cheer from chairs. No hazards and no clock.
- **Core loop:** Each resident walks the same route at their own pace, then hands the headset over after the portal. The single 180 degree turn happens at the far stop, slowly, with the carer beside them.
- **Why it fits:** It settles 'residents' as a group activity and gives the watchers a part. It has more stops but one full turn, and the full turn is a real risk for unsteady walkers. Pick it only if the creator wants a richer route.

### 3. Quiet Rook Puzzle
- **Genre:** tactics
- **Pitch:** Break the assumption that this must be a walk: a calm rook puzzle on 3 boards with 0 guards and the slowest 3.5 s beat, played as straight, slow steps.
- **Core loop:** Pick the next square for the rook to capture the targets in order, board by board, with no guards to avoid.
- **Why it fits:** It settles 'marker to marker' as puzzle steps instead of floor walking. It is the most thoughtful and the least physical option. It drops the doorway walk the creator asked for, so it is here only to test the assumption.

Ruled out: battle (The creator wants a slow, gentle walk that never makes anyone hurry or step suddenly, and sword fighting needs fast movement.)

## Pick

**Seaside Stroll.** It is the only option with no turns at all, no hazards and no clock, and it keeps the walk from marker to marker to a pretty doorway that the creator asked for.

Said to the creator: 1) The 5 x 4 m floor leaves a walkable area of about 3.8 x 2.8 m, so the route is short: 3 checkpoints about 1.5 m apart plus the doorway, with no hazards. The richness goes into the checkpoint labels and scenery, not more stops. 2) The carer should walk beside or just behind the resident, outside the walking lane, never across the next stop. Please try that path in the room before play, put one real chair just outside the area at checkpoint 2 for rests, and check with a doctor or clinical lead that each resident is fit to take part.

## Prototype decisions

## Prototype: Seaside Stroll

**Plan numbers:** 3 checkpoints, 0 hazards, time limit null, turn limit null, 1 player at once.

### 1. Look
- Mixed reality on a Quest. The real lounge stays visible and only the floor is changed: a pale sand path with a soft blue-green sea shimmer at the edges. No void floor.
- Studio lighting that matches the real indoor light. Soft, warm and even, with no flashing and no dark areas.
- Scenery models beside the lane, never on it: a small fishing boat, a striped beach hut, a lighthouse and a few gulls with slow looping animation, plus a turning windmill-style pennant. They keep at least 0.6 m from the walking lane.
- The portal is a pretty doorway: an arch of shells and pale flowers that opens onto a sunny beach.
- Labels sit at chest height in large, plain type.

### 2. Route (metres from the floor centre, one straight diagonal, no turns)
- Checkpoint 1: (-1.44, -1.08)
- Checkpoint 2, the rest stop: (-0.48, -0.36)
- Checkpoint 3: (0.48, 0.36)
- Portal: (1.44, 1.08)
- Each leg is 1.2 m (0.96 across, 0.72 along). The whole route is 3.6 m. Every point is inside the x and z limits and none is in a corner.
- The carer walks on one side of the lane, beside and just behind the resident, and never crosses ahead to the next stop.
- A real chair stands at checkpoint 2 on the carer's side, about 1 m outside the lane and outside the play area.

### 3. Story beats and labels
The intro card has 3 sentences: "The tide is calm and the sun is warm. Walk gently along the shore, one marker at a time. A pretty doorway waits at the end of the sand."
- Checkpoint 1: "The sea breeze begins here."
- Checkpoint 2: "A harbour bench is beside you. Sit and rest if you wish." This is the only label that mentions sitting, because a real chair stands at this stop.
- Checkpoint 3: "The gulls circle over the old pier."
- Portal: the doorway to the beach.
- No label asks for a hand action or speech.

### 4. Flow with times (a guide, not a clock)
- 0:00 to 0:20: stand or sit at the start, look around at the sea and boat. Nothing is asked of the resident. They may begin seated and stand when ready.
- 0:20 to 1:30: walk to checkpoint 1, then checkpoint 2. The label shows for about 2 s on arrival.
- 1:30 to 3:00: rest at checkpoint 2. The carer offers the chair and the resident looks at the scenery. There is no penalty for resting.
- 3:00 to 5:00: walk to checkpoint 3 and look at the gulls and pier.
- About 5:00 to 6:00: walk to the portal and look at the beach beyond.
- Walking itself takes under a minute at 0.5 to 1 m/s. Most of the 6 minutes is looking, resting and talking with the carer. Staff stop the session when the resident looks tired.

### 5. Rules the player reads
1. Walk slowly to the glowing marker, then on to the next one in order.
2. Read each label. There is no hurry and no clock.
3. Your carer walks beside you, off the path.
4. At the second marker a real chair is waiting if you want a rest.
5. Walk through the doorway to finish.

### 6. Scoring
- The engine gives 100 per checkpoint, so 300 for three, plus a bonus at the portal. With no hazards nothing is taken away.
- The score is shown quietly at the end. Staff can ignore it, and there is no race or leaderboard pressure.

### 7. What happens at the end
- The run ends when the resident walks through the doorway portal, or when staff take the headset off. Nothing in the game cuts a go off.
- A short warm tone and the final card show "You reached the doorway." Staff can restart for another stroll.

### 8. Playtest questions (with staff, in the room, before any resident plays)
- Can the carer walk the helper path beside the lane for the whole route without crossing it or bumping furniture?
- Does the 0.6 m clear edge and the chair position at checkpoint 2 leave enough room to sit down and stand up safely?
- Is 1.2 m between stops comfortable, or does it feel too short and fussy for a slow walker?
- Can residents read the labels at chest height in the 2 s they show? Do they want them to stay longer?
- Does the 20 s still start feel long enough for first-time headset users?
- Does the studio lighting look right against the real light, and do the animated gulls distract or please?


Said to the creator: 1) The engine fits a straight line of 3 checkpoints plus the portal only if each leg is at most 1.57 m, so I set 1.2 m legs (3.6 m in total) instead of about 1.5 m. That also keeps every stop off the corners so the carer has room beside the resident. 2) The engine always scores 100 per checkpoint plus a portal bonus, so a score will show at the end even though you did not ask for one. It is harmless, and staff can ignore it. Please try the carer's path and the chair at checkpoint 2 in the real lounge before any resident plays, because the engine cannot measure them.

## Build plan

1. Genre runner, mixed reality on Quest, solo, 1 player at once. Plan: units 3, hazards 0, time_limit_s null, turn_limit_s null.
2. Floor: clear 5 x 4 m flat carpet. Engine limits for the stop centres are x from -1.9 to 1.9 and z from -1.4 to 1.4. Real floor stays visible, no void floor. Only the floor is restyled: pale sand lane with a soft blue-green shimmer at the edges. Walking lane 1.2 m wide.
3. Route, one straight diagonal, 0 turns, metres from floor centre: Checkpoint 1 (-1.44, -1.08). Checkpoint 2 rest stop (-0.48, -0.36). Checkpoint 3 (0.48, 0.36). Portal (1.44, 1.08). Each leg is 1.2 m (0.96 across, 0.72 along), at the 1.2 m minimum spacing. Route is 3.6 m. No point is in a corner and all are inside the limits.
4. Start: the resident begins standing or seated at the lane start on the near side of checkpoint 1, facing along the diagonal, so the walk never doubles back past the floor centre. Staff place them there. The first marker is in plain view, with no hazards anywhere.
5. Hazards: none. Nothing is taken from the score. Score is 100 per checkpoint (300) plus the portal bonus, shown quietly at the end.
6. Lighting: studio lighting matched to the real indoor light, soft, warm, even, no flashing, no dark areas.
7. Scenery, all beside the lane and at least 0.6 m from it, never on it: fishing boat, striped beach hut, lighthouse, a few gulls with slow looping animation, and a turning pennant. Animations loop all the time, not on arrival. Models are still, with no speech.
8. Portal: an arch of shells and pale flowers opening onto a sunny beach, at (1.44, 1.08).
9. Intro card, 3 sentences: "The tide is calm and the sun is warm. Walk gently along the shore, one marker at a time. A pretty doorway waits at the end of the sand."
10. Labels at chest height in large plain type, shown about 2 s on arrival with a short tone. Checkpoint 1: "The sea breeze begins here." Checkpoint 2: "A harbour bench is beside you. Sit and rest if you wish." Checkpoint 3: "The gulls circle over the old pier." Only checkpoint 2 mentions sitting. No label asks for a hand action or speech.
11. Rest stop: a real chair stands about 1 m outside the lane and outside the play area, on the carer's side, at checkpoint 2. It is the middle stop, not the first. No timer, so resting costs nothing.
12. Carer as spotter: walks on one side of the lane, beside and just behind the resident, outside the lane, and never crosses ahead to the next stop. Staff try the carer's path and the chair in the room before any resident plays, because the engine cannot measure it.
13. Pacing guide, not a clock: 20 s settling at the start, about 1 min walking to checkpoint 2, rest about 1.5 min, walk to checkpoint 3 and look around, then walk to the portal by about 5 to 6 min. At 0.5 to 1 m/s the 3.6 m walk takes under 10 s of pure walking, so most of the session is looking, resting and talking. Staff stop the session when the resident looks tired.
14. End: the run ends at the portal. The final card reads "You reached the doorway." with a short warm tone. Staff can restart. No race, no leaderboard shown.
15. Playtest with staff first: carer path beside the lane, chair clearance for sitting and standing, 1.2 m spacing comfort, label readability in 2 s, gull animation (pleasing or distracting), light match.

Said to the creator: 1) The label at each stop shows for about 2 s and the engine cannot hold it longer, so the carer may want to read it aloud with the resident; the engine also ends the run only at the doorway, so staff stopping the session is outside the game, as you described. 2) The route keeps the approved 1.2 m legs, which is the engine minimum, and the start point is wherever the resident stands, so please place them at the lane start before checkpoint 1 facing the diagonal, and try the carer's path and the chair in the room before any resident plays.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with no hazards and no time limit: gn-runner-calm-tour; Three options chosen from more candidate shapes, one breaking the walking assumption: rv-options-list-more-than-you-keep; Straight route with no turns, richness in the stops: rv-unsteady-fewer-turns; Carer stands outside the walking lane and tries the path first: sp-helper-is-a-spotter-outside-the-route; Rest stop in the middle with a real chair outside the area: rv-seniors-rest-prompt; First checkpoint close and in plain view, no hazards: sp-players-first-time-vr; Studio or default lighting for an indoor lounge: un-default-lighting; Battle ruled out, tactics rook offered as the quiet alternative: cs-seniors-centre; Spacing and route length from the floor limits: none

**Prototype:** Straight diagonal route with no turns, 3 checkpoints, 1.2 m legs, portal on the same line: rv-unsteady-fewer-turns; Leg length 1.2 m and coordinates kept inside the floor range and the 4-stop spacing limit: runner on this floor engine limit; Carer walks beside and behind the resident outside the lane and never crosses ahead; creator told to test it in the room: sp-helper-is-a-spotter-outside-the-route; Checkpoint 2 is the rest stop with a real chair outside the area, no timer, and the sit wording only at that stop: rv-seniors-rest-prompt; Labels use scenery lines and memory-style statements, with no hand or speech verbs: st-label-safe-verbs; Story told by the intro card and labels, with scenery models and no NPC talk: cs-npc-dialogue-wish; 0 hazards, no time limit, studio lighting, no void floor, scenery-pointing labels: gn-runner-calm-tour; About 20 s of looking around and an optional seated start before the first walk: pt-flow-mr-first-time; Calm seaside scenery, soft lighting and no dense props: pu-calm-tour-route; Quest mixed reality with seated rest and no void floor for first-time elderly users: cs-seniors-centre; Play mode solo with one resident at a time, as the creator chose: none; Score shown quietly with no race or leaderboard focus, because the engine scores 100 per checkpoint plus a portal bonus: none

**Build:** Straight diagonal with no turns and 3 checkpoints: rv-unsteady-fewer-turns; Legs of 1.2 m, inside the 1.2 to 4 m spacing and the floor x and z limits: engine limits; Checkpoint count 3 for a small floor: gn-runner-checkpoints-by-size; Carer walks beside and just behind, outside the lane, never crossing ahead: sp-helper-is-a-spotter-outside-the-route; Checkpoint 2 as the middle rest stop with a real chair and sit label only there, time limit null: rv-seniors-rest-prompt; Calm first minute: 20 s settle, first marker in plain view, no hazards, no void floor: sp-players-first-time-vr; No hazards, no clock, studio lighting, labels pointing at scenery: gn-runner-calm-tour; Story only in intro card and labels, scenery models are still and silent: cs-npc-dialogue-wish; Route spread along one diagonal, none in a corner, 0.6 m edge kept: cs-route-crowded-corner; Scoring and end described as the engine does it (100 per checkpoint, portal bonus, ends at portal): engine limits
