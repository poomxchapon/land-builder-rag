## Options

### 1. The Garden Path
- **Genre:** runner
- **Pitch:** A calm mixed reality walk on a straight diagonal across the treatment room: three garden stops, then a portal home. Soft zones sit beside the line as places not to step.
- **Core loop:** Step to each of 3 checkpoints in order, about 1.1 m apart, keeping out of 2 hazard circles beside the path. A hazard sends the patient back. The portal finishes the run. 300 s limit, default indoor lighting.
- **Why it fits:** It is stepping to targets in sequence with a clear finish and no planned turns on the way to the portal. It settles "never rushed": the 5 minutes is a fatigue stop far longer than the walk needs, not a target to beat.

### 2. Stepping Stones
- **Genre:** runner
- **Pitch:** A winding brook crossing for patients ready to practise changes of direction, with you calling cues from beside them.
- **Core loop:** Walk 4 checkpoints in a gentle-paced zigzag, about 1.4 m apart, stepping around hazard circles placed near the turns, then on to the portal. You watch and call the next step. 300 s limit.
- **Why it fits:** It settles "stepping to targets" as direction changes and foot placement, not just walking forward. It is harder than The Garden Path, and the turns are where an unsteady patient is most at risk.

### 3. Quiet Chessboard
- **Genre:** tactics
- **Pitch:** A stepping and planning puzzle with no guards: the patient plays a rook and visits targets in order across the floor.
- **Core loop:** 3 boards of 6 x 8 squares, no guards or cracked squares, with 2, then 3, then 4 targets captured in order. Tables block lines from board 2, so each board asks for more planning.
- **Why it fits:** It tests the assumption that "in sequence" means one fixed path: here the patient works out how to reach each target. It has no portal and no automatic 5-minute stop, so it meets fewer of your needs.

Ruled out: battle (Sword swinging and dodging enemies is not stepping practice, it adds fall and fatigue risk against your wish for patients never to feel rushed, and it cannot stop at 5 minutes.)

## Pick

**The Garden Path.** It keeps everything central to your request (ordered stepping targets, zones that send the patient back, a portal ending and a 5-minute cutoff) with the fewest turns for someone recovering from a stroke.

Said to the creator: 1. The 5-minute limit covers one play only, and a walk this short will probably take under a minute. If a patient repeats it, the limit does not add up across runs, so please time the whole session yourself and stop them at 5 minutes.
2. I can't confirm that the tool keeps a separate time history for each patient from week to week, or records a time for an unfinished run. Plan to write each patient's time in your own notes after every run, and compare only runs on the same course.

## Prototype decisions

# The Garden Path: prototype decisions

**Plan numbers:** 3 checkpoints, 1 portal, 2 hazards, time limit 300 s, no turn limit, 1 player, Quest mixed reality.

**Layout** (metres from the floor centre; x runs across the 3 m side, z along the 4 m side)

| Point | x | z |
|---|---|---|
| Stop 1 | -0.78 | -1.20 |
| Stop 2 | -0.26 | -0.40 |
| Stop 3 | 0.26 | 0.40 |
| Portal | 0.78 | 1.20 |
| Hazard A | 0.80 | -0.52 |
| Hazard B | -0.80 | 0.52 |

- Each leg is about 0.95 m, and stop 1 to portal is about 2.86 m in one straight line.
- Each hazard has a 0.35 m radius. Its edge is about 0.6 m from the walking line, and more than 0.3 m from every stop.

## 1. Look
- The real treatment room stays visible, with default indoor lighting and no void floor.
- Each stop is a small garden marker: lavender, then a birdbath, then sunflowers. The portal is a garden gate.
- Hazards are flat flower beds with a clear edge, so they read as places not to step.
- Scenery stays low and off the walking line.

## 2. Story beats
- **Intro card:** "The garden is quiet this morning. Walk the path at your own pace. Step around the flower beds. The gate at the end leads home."
- **Stop 1:** "You found the lavender. A good start."
- **Stop 2:** "The birdbath. Pause here as long as you like."
- **Stop 3:** "The sunflowers. The gate is just ahead."
- **Portal:** the walk is complete.

## 3. Flow
| Time | What happens |
|---|---|
| Before the run | Therapist fits the headset, stands the patient at the start and takes a spotting position |
| 0:00 | Intro card and first view |
| Patient's pace | Stop 1, then stop 2 (hazard A to one side), then stop 3 (hazard B to the other side), then the portal |
| On finishing | Score screen. Therapist notes the time and hazard hits |
| 5:00 | The run stops, even mid-path |

There are no target times between stops.

## 4. Rules the player reads
1. Walk to each garden stop in order.
2. Keep your feet out of the flower beds. Stepping in one sends you back and takes 25 points off.
3. Go through the gate to finish.
4. The walk stops after 5 minutes. A faster finish can add bonus points, but there is no need to hurry.

## 5. Scoring
- 100 points per stop (300 in total), minus 25 per hazard hit, plus the engine's bonus at the portal.
- For rehab progress, the therapist records finish time, stops reached, hazard hits, and any rests or physical support. The score alone does not show these.

## 6. What happens at the end
- **Finished:** the patient reaches the gate and sees the score. Therapist line: "You walked the whole garden."
- **Time limit:** stops reached still count. Therapist line: "You reached the birdbath today. Well done." (name the stop reached). Record it as not finished, not as a 300 s finish.
- **Either way:** the therapist steadies the patient, removes the headset and guides them to a chair outside the play area.

## 7. Playtest questions (try without a patient first)
1. Where does a hazard hit send the player, and does getting there need a turn? Is that safe with a spotter?
2. Where does the run start in relation to stop 1?
3. Can the spotter stay beside the patient at stop 1 and the portal, which are near corners?
4. Can the patient see the next stop and the hazard edges without looking sharply down or aside?
5. Is 2 seconds long enough to read each label?
6. Where can the finish time be read, and is it still there after the headset is closed?
7. Does the score or bonus make the patient hurry?
8. Are 0.95 m legs right, or should they be about 0.81 m or 1.1 m?

Said to the creator: 1. Please plan to record each patient's time yourself. The engine ends a run with a score (100 per stop, minus 25 per hazard hit, plus a portal bonus), and I can't confirm that it saves times per patient from week to week. A run stopped at 5 minutes has no finish time, so note the stops reached instead.
2. I shortened the gaps from about 1.1 m to about 0.95 m, to leave you a little more room to spot near the corners. Before using it with a patient, walk it yourself and step into a flower bed to check where it sends you and whether getting back needs a turn.

## Build plan

# The Garden Path: build plan

1. **Game:** genre runner, Quest mixed reality, play mode solo, 1 walking at once. The therapist spots the patient and is not a second player.
2. **Time limit:** `timeLimit` = 300 (seconds). No turn limit. The run ends at the portal or at 300 s, even mid-path.
3. **Floor:** 3 m (x) by 4 m (z), measured from the centre. Stops and portal stay within x -0.9 to 0.9 and z -1.4 to 1.4.
4. **Checkpoints, in order:**
   1. Stop 1, lavender: x -0.78, z -1.20
   2. Stop 2, birdbath: x -0.26, z -0.40
   3. Stop 3, sunflowers: x 0.26, z 0.40
5. **Portal (garden gate):** x 0.78, z 1.20.
6. **Route check:** each leg is 0.95 m (minimum 0.81 m). Stop 1 to portal is 2.86 m in one straight line, about 33 degrees off the long side, with no planned turns between them.
7. **Hazards (flat flower beds, radius 0.35 m):**
   - A: x 0.80, z -0.52
   - B: x -0.80, z 0.52
   - Each edge is about 0.60 m from the walking line and at least 0.7 m from the nearest stop or portal.
8. **Look:** real room visible, default indoor lighting, no void floor. Use the closest available models for lavender, birdbath, sunflowers and gate. Give the flower beds a clear edge. Add no other scenery on or near the 1.2 m walking lane.
9. **Intro card:** "The garden is quiet this morning. Walk the path at your own pace. Step around the flower beds. The gate at the end leads home."
10. **Checkpoint labels (each shows for about 2 s):**
    1. "The lavender. A good start."
    2. "The birdbath. Take a breath."
    3. "Sunflowers. The gate is ahead."
11. **Rules the player reads:**
    1. Walk to each garden stop in order.
    2. Keep your feet out of the flower beds. Stepping in one sends you back and takes 25 points off.
    3. Go through the gate to finish.
    4. The walk stops after 5 minutes. A faster finish can add bonus points, but there is no need to hurry.
12. **Scoring (engine):** 100 per checkpoint (300 in total), minus 25 per hazard hit, plus the engine's bonus at the portal.
13. **Sound and events:** only the built-in label, points and short tone at each stop. No voice, music or arrival animation.
14. **Therapist routine (outside the game):**
    - Before: clear the floor, place a real chair just outside the play area near the birdbath, fit the headset and take the spotting position.
    - Rest: offer it when needed and steady the patient to the chair. The 300 s limit is not described as pausing for a rest.
    - After a finish: say "You walked the whole garden."
    - After a time-out: name the last stop reached, for example "You reached the birdbath today. Well done."
    - Record: date, finish time (or "not finished"), stops reached, hazard hits, rests and physical support.
    - Then steady the patient, remove the headset and guide them to a chair.
15. **Test without a patient before clinical use:**
    1. Where a hazard hit sends the player, and whether getting there needs a turn or a backward step.
    2. Where the run starts relative to stop 1.
    3. Whether the spotter can stay beside the patient at stop 1 and the portal.
    4. Whether the next stop and hazard edges are visible without looking sharply down or aside.
    5. Whether each label can be read in 2 s.
    6. Where the finish time can be read, and whether it is still there afterwards.
    7. Whether the bonus makes the player hurry.

Said to the creator: - **Week-to-week times:** I can't confirm that the tool saves a time history for each patient, so write down each finish time yourself. The score is not a substitute: it mixes stops, hazard hits and a finish bonus.
- **Before a patient tries it:** walk it yourself and trigger a flower bed. The straight path has no planned turns, but being sent back may mean turning or retracing steps.
- I shortened the stop labels so they are quicker to read. The birdbath no longer says "as long as you like", because the 5 minute limit still applies.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":2,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Three checkpoints about 1.1 m apart on a straight diagonal, inside the 3 x 4 m floor: none; Prefer the route with the fewest turns for the picked option: rv-unsteady-fewer-turns; Three options that differ in route, role of the physiotherapist, genre and time, with one testing the fixed path assumption: rv-options-list-more-than-you-keep; Default indoor lighting for a clinic room: un-default-lighting; No battle option: gn-battle-mr-space-min

**Prototype:** Straight diagonal with 3 stops and a portal, no planned turns: rv-unsteady-fewer-turns; Legs of about 0.95 m, inset from the corners for the spotter: none; Two 0.35 m hazards set outside the 1.2 m walking lane and clear of all stops: none; Story told on the intro card and checkpoint labels: cs-npc-dialogue-wish; Labels use arrival lines and no actions the patient cannot do: st-label-safe-verbs; Middle stop invites a pause without telling the patient to sit: rv-seniors-rest-prompt; 300 s fatigue stop with a kind ending that counts stops reached: rv-race-not-finished; Therapist records time and hits because the engine shows a score: none

**Build:** Runner with a 300 s limit that ends the run even mid-path: cs-time-limit-range; 3 checkpoints and a portal, 0.95 m apart, inside the floor ranges: none; One straight diagonal with no planned turns: rv-unsteady-fewer-turns; Story carried by the intro card and short checkpoint labels: cs-npc-dialogue-wish; Real chair near the middle stop, with no label telling the patient to sit: rv-seniors-rest-prompt; Kind time-out line that names the stop reached, with stops still counting: rv-race-not-finished
