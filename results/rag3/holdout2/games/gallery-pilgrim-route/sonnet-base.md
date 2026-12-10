## Options

### 1. The Six Shrines
- **Genre:** runner
- **Pitch:** A quiet winding pilgrimage across the gallery floor. Six shrines are visited in order, still spirits haunt the ground between them, and a glowing gate waits near the door side.
- **Core loop:** Walk to the next shrine, read its short inscription, judge a safe way past the spirit circles, and finish at the gate. A spirit circle sends you back. A 240 s limit caps the turn.
- **Why it fits:** Settles 'pilgrimage' as one ordered journey told through shrine labels. Early legs are open, later ones thread between more spirits. It is walked alone, with a time cap that keeps the queue moving.

### 2. There and Back: The Pilgrim's Return
- **Genre:** runner
- **Pitch:** Four shrines lead out to the far end of the gallery, and the gate stands back where the journey began, so the pilgrim comes home through haunted ground.
- **Core loop:** Walk out shrine by shrine, turn back toward the gate, and avoid spirits that crowd the homeward legs. No time limit, only a stopwatch, while people in line watch and call gentle warnings.
- **Why it fits:** Settles 'route' as a there-and-back journey instead of a winding one. It differs in route shape, in having watchers help, and in having no cutoff, so the guide decides when a turn ends.

### 3. The Silent Procession
- **Genre:** tactics
- **Pitch:** The floor becomes a sacred board. The visitor walks as a chess piece, claiming relics in order while spirit guardians move on a slow beat.
- **Core loop:** Study the board, step along your piece's lines, take the relics in order and stay out of the guardians' reach. Three boards, from knight to bishop to rook, with more guardians each time.
- **Why it fits:** Tests the assumption that a pilgrimage must be a path: here 'in order' means a ritual of relics. It is more thoughtful, but it drops the shrine route and gate, has no time limit, and chess movement needs explaining to visitors.

Ruled out: battle (Sword fighting and a crowned boss clash with a reverent, quietly eerie walk through history, and you asked for spirits that send visitors back, not enemies to strike.)

## Pick

**The Six Shrines.** It is the only shape that gives your ordered shrines, spirits and final gate with a four minute cap, and first-time headset users can understand it at once.

Said to the creator: I recommend The Six Shrines. The spirits will be fixed circles to walk around, with any spirit figures animating in place, so do not count on them roaming. Walking the route takes well under a minute at a slow pace, and reaching the gate ends the run, so a visitor may finish well before four minutes; 240 s is the upper limit, and sound is limited to short tones. One thing I need before laying out the route: where do the two pillars stand? Please give each one's distance from two walls and its width, so shrines, spirits and the walking lane stay clear of them.

## Prototype decisions

# The Six Shrines: prototype decisions

## 1. Look
- Quest mixed reality. The real boards, walls and pillars stay visible.
- Dim, cool dusk lighting with warm amber at each shrine. The gate is the brightest thing in the room.
- Shrines are small, weathered, invented stone markers. No real religious images, figures or rites.
- Spirits are pale, quiet figures marking the hazard circles. They stay in place, and any animation loops gently. No jump scares or chasing.
- Sound is only the engine's short tones.
- Key art prompt: "Seen through a mixed reality headset, first-person view of a museum gallery with bare wooden boards and two pillars, a small weathered stone shrine with amber light on the floor, two pale still spirits in faint circles beyond it, a softly glowing gate further back, quiet dusk mood, no text, logos or interface."

## 2. Story beats and layout
Positions are (x, z) in metres from the floor centre. The door side is assumed to be +z.

| Stop | Position | Walk from previous | Spirits on that leg | Inscription |
|---|---|---|---|---|
| 1 Shrine of Setting Out | (-1.8, 2.6) | from the start | 0 | Many left home from this stone. |
| 2 Shrine of Water | (-1.8, 0.6) | 2.0 | 0 | Here they washed the road away. |
| 3 Shrine of Names | (-1.6, -2.4) | 3.0 | 1 | Not every name was carried home. |
| 4 Shrine of the Lamp | (0.4, -1.0) | 2.4 | 1 | Someone kept this light for strangers. |
| 5 Shrine of the Lost | (1.8, -2.8) | 2.3 | 1 | Some are still looking for the way. |
| 6 Shrine of Return | (1.8, 0.2) | 3.0 | 2 | The last mile felt longest. |
| Glowing gate | (0.4, 2.6) | 2.8 | 2 | none |

Spirit circles (radius 0.45 m):
- Leg 2 to 3: (-1.3, -0.9)
- Leg 3 to 4: (-0.8, -1.4)
- Leg 4 to 5: (0.8, -2.1)
- Leg 5 to 6: (2.15, -1.8) and (1.45, -0.8), a weave
- Leg 6 to gate: (1.6, 1.2) and (0.6, 1.6), a final weave close to the watchers' side

The route is about 15.5 m from shrine 1 to the gate. The two pillars are not yet placed in this layout.

## 3. Flow
- Before the clock: a guide fits the headset, stands the visitor near shrine 1 and says "Walk slowly."
- 0:00 The turn starts. Shrine 1 teaches that walking into a shrine wakes it.
- Early: shrine 2 is an open walk. The first spirit appears on the way to shrine 3.
- Middle: one spirit on each leg to shrines 4 and 5.
- Late: two weaves of two spirits, to shrine 6 and then to the gate.
- Finish: reaching the gate ends the turn. A steady walker will probably finish well before 4:00.
- 4:00 Hard limit. An unfinished turn ends here.

## 4. Rules the player reads
1. Walk to the shrines in order.
2. Stay out of the spirit circles. Touching one sends you back to your last shrine.
3. After the sixth shrine, walk into the glowing gate.
4. You have 4 minutes. Walk, do not run.

## 5. Scoring
- Each shrine adds the engine's points.
- The guide does not announce scores or rankings, so the visit stays a pilgrimage and not a race.

## 6. The end
- Finishers end at the gate. Others end when the 240 s limit is reached.
- The guide takes the headset back and can point to a related exhibit or the next gallery.
- The door screen needs headset casting, set up by staff outside the game. Waiting visitors will see the route before their turn.
- Queue and spectators stay off the 6 x 8 m floor.

## 7. Playtest questions
- Can a first-time visitor reach shrine 2 without help?
- Can each inscription be read in about 2 seconds?
- Does anyone hurry or step backwards without looking, especially near a pillar or wall?
- Are both weaves passable at an easy walk?
- How long do real turns take, including looking around?
- Which words do visitors use afterwards: reverent, eerie, historical, or just a game?
- Does anyone ask about pilgrimage or go looking for a related exhibit?

Said to the creator: Two things differ from what you described. The spirits do not wander: each haunts one fixed circle. Four minutes is the upper limit, not a fixed length: the route is only about 15.5 m, so many visitors will reach the gate and finish sooner. One question before this goes on the floor: where are the two pillars (distance from the door wall and from a side wall), and which wall has the door? Shrines, spirits and walking lanes may need to move to keep clear of them.

## Build plan

# The Six Shrines: build plan

1. **Game setup:** genre runner, Quest mixed reality, solo, 1 player at a time. Floor 6 m (x) by 8 m (z). Stop centres stay within x -2.4 to 2.4 and z -3.4 to 3.4.
2. **Time:** timeLimit 240 (seconds). No turn limit. Headset fitting and handover happen outside the clock.
3. **Checkpoints, in this order** (x, z in metres from the floor centre; +z is the door side):
   1. Shrine of Setting Out (-1.8, 2.6). Label: "Many left home from this stone."
   2. Shrine of Water (-1.8, 0.6), 2.0 m from the last. Label: "Here they washed the road away."
   3. Shrine of Names (-1.6, -2.4), 3.0 m. Label: "Not every name was carried home."
   4. Shrine of the Lamp (0.4, -1.0), 2.4 m. Label: "Someone kept this light for strangers."
   5. Shrine of the Lost (1.8, -2.8), 2.3 m. Label: "Some are still looking for the way."
   6. Shrine of Return (1.8, 0.2), 3.0 m. Label: "The last mile felt longest."
4. **Portal (glowing gate):** (0.4, 2.6), 2.8 m from shrine 6. Route from shrine 1 to the gate is about 15.5 m.
5. **Hazards (7 spirit circles, radius 0.45):**
   - H1 (-1.3, -0.9), leg 2 to 3: first spirit, pass on the wall side.
   - H2 (-0.8, -1.4), leg 3 to 4: overlaps H1, so the two read as one cluster to walk around.
   - H3 (0.8, -2.1), leg 4 to 5.
   - H4 (2.15, -1.8) and H5 (1.45, -0.8), leg 5 to 6: first weave.
   - H6 (1.6, 1.2) and H7 (0.6, 1.6), leg 6 to gate: final weave.
   - Every hazard centre is at least 1.0 m from every stop, which meets the 0.85 m minimum.
6. **Look:**
   - Real boards, walls and pillars stay visible.
   - Dim, cool dusk light, with warm amber at each shrine. The gate is the brightest object.
   - Shrines are small, weathered, invented stone markers, with no real religious images, figures or rites.
   - Spirits are pale, quiet figures that stay inside their circles. Any animation is a gentle loop. Each circle's edge must be clearly visible.
7. **Sound:** the engine's short built-in tones only.
8. **Rules the player reads:**
   1. Walk to the shrines in order.
   2. Stay out of the spirit circles. Touching one sends you back to your last shrine.
   3. After the sixth shrine, walk into the glowing gate.
   4. You have 4 minutes. Walk, do not run.
9. **Score and ending:** the engine gives 100 per shrine, takes 25 per spirit hit and adds a bonus at the gate. The run ends at the gate or at 240 s. The guide does not announce scores.
10. **Guide script:**
    - Start the visitor beside shrine 1 and say "Walk slowly."
    - Stay off the route but close enough to stop a visitor near a pillar or wall.
    - At the end, take the headset back. If time ran out, say "You walked part of the old road. Thank you." and lead the visitor off the floor.
11. **Room setup:**
    - Measure both pillars before opening. Keep each one clear of every shrine, spirit circle and passing line.
    - Keep the queue and spectators off the 6 x 8 m floor.
    - Staff set up headset casting to the door screen, outside the game.
12. **Test before opening:**
    - Walk both weaves. The first leaves little spare room on the line between H4 and H5.
    - Trigger a spirit on purpose and check that a first-time visitor understands how to get back to the last shrine without walking backwards blindly.
    - Check that each label can be read in about 2 s.
    - Time several real turns.

Said to the creator: The spirits will not wander: they stay in fixed circles, with at most a gentle looping animation. Touching one still sends the player back to the last shrine.

Shrines cannot hold a visitor in place. Each shows its inscription for about 2 s with a short tone. The game also keeps a score, which may be visible on the door screen, and I have not planned a special fade: the run ends at the gate or at 4 minutes. Many visitors will probably finish well before then.

Where do the two pillars stand, measured in metres from the floor centre, and is the door on the side I assumed (+z)? The layout does not account for the pillars yet, so shrines or spirits may need to move before any visitor walks it.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":7,"time_limit_s":240,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner picked, with 3 to 6 shrines in order, spirit circles and a gate: none; Three options that differ in route shape, social play, time or genre, one testing the path assumption: rv-options-list-more-than-you-keep; Quiet dread from theme and labels, with no jump scares or chases that could make visitors run near pillars: sp-create-mr-scares-without-provoking-a; Dim indoor spooky look that still leaves enough light for headset tracking: sp-build-mr-horror-without-startle-reflexes; 240 s cap on the picked walking course, solo play: none

**Prototype:** Mixed reality look with quiet dread, still spirits and no jump scares: sp-create-mr-scares-without-provoking-a; Invented shrines with no real sacred objects or figures: cs-thai-folklore-adults; Inscriptions are short lines of story that ask for no impossible action: st-label-safe-verbs; Key art prompt describes one headset view and excludes text and interface: cs-key-art-ui-text; Six shrines, their spacing, spirit radius and clearances, and the gate leg: runner on this floor limits; Open first leg, then one spirit per leg, then two weaves: sp-gentle-first-time-public-mr-defaults; 240 s limit, with unfinished turns ending at the limit: Facts of this brief: one play lasts about 240 s; Spirits stay in fixed circles and sound is short tones only: runner engine limits; No score announcements, to keep the reverent mood: none; Playtest whether visitors ask about or seek a related exhibit: pu-measure-tourism-museum

**Build:** Six shrines in order, within the stop limit and spacing for this floor: gn-runner-checkpoints-by-size; Time limit of 240 s, with handover outside the clock: cs-time-limit-range; Stop positions, gate leg and hazard clearances checked against the floor limits: none; Still spirits, walk-only suspense with no chasing or jump scares: sp-create-mr-scares-without-provoking-a; A kind guide line for visitors who run out of time: rv-race-not-finished; Spirits stand in for wandering ones, and sound is limited to built-in tones: none
