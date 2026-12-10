## Options

### 1. Clinic Garden Stroll
- **Genre:** runner
- **Pitch:** A slow walk through a small garden on the clinic floor. Four markers are laid out on a gentle curve with no sharp corner, and the portal is a garden gate. Two or three soft stepping-around zones appear as flower beds. The third stop is a tea-bench rest stop with a real chair just outside the area.
- **Core loop:** Walk to the next marker, read its short label, step around a flower bed when one is in the way, and finish at the gate. If a bed is touched, the patient simply returns to the last marker and tries again. There is no countdown for the player, and the session ends at 10 minutes with a calm message to sit down.
- **Why it fits:** This settles 'markers' as ordered checkpoints and 'zones' as a few hazard circles. Few gentle turns suit unsteady walkers, the rest stop is built into the story, and nothing rushes anyone. The therapist reads the time per session.

### 2. Quiet Board Walk
- **Genre:** tactics
- **Pitch:** A calm chess-piece puzzle played by walking onto squares, using a rook so every move is a straight line. Three boards, each with one slow guard moving every 3.5 s and no cracked squares. The same boards every week let the therapist compare progress.
- **Core loop:** Pick the next square, walk to it, capture the targets in order, and avoid the guard's square. Each board adds one more target or table than the one before it.
- **Why it fits:** This settles 'step around zones' as guards and blocked squares, and it trains turning through the choice of route. It suits patients who like puzzles. The risk is that it can feel more demanding than a stroll, and the clock adds 5 s for each guard hit.

### 3. Slow Sword Garden
- **Genre:** battle
- **Pitch:** This option tests the assumption that walking between markers is the only way to practise turning. Three short chapters of slow grunts (speed 0.6) and one shield enemy, with no beast, then the fixed crowned boss. Patients step aside from attacks and make small sword swings.
- **Core loop:** Turn to face each slow enemy, take a small step out of its way, and strike. The chapters build from clear, to collect, to defend, and then the boss.
- **Why it fits:** This settles 'motivate' as active play with a goal. It would exercise balance and turning, but it asks for sword swings and quick direction changes from post-operative patients, so it is a test of the brief and not a recommended pick.

## Pick

**Clinic Garden Stroll.** Clinic Garden Stroll matches the creator's wish exactly: walking between markers and stepping around zones. It has the fewest and gentlest turns, a built-in rest stop, and no pressure, and retries feel like retries.

Said to the creator: 1) On a 4 x 3 m floor the usable walking area is about 2.8 x 1.8 m, so the route has 4 markers about 1 m apart on a gentle curve, not a long walk, and only a few flower-bed hazards. The rest-stop chair must be placed outside the area beside the third marker, and only that marker's label may say sit. 2) The 10-minute cutoff comes from the session length, and the player sees no score, points or ranking. The engine counts the time of each run, but I cannot confirm that it saves a per-patient history across weeks, so please note each patient's time yourself at the end of each session.

## Prototype decisions

1. **Look.** Mixed reality through the Quest, so the parallel bars, the room and the therapist stay visible and only the floor changes. Soft morning light, a pale lawn texture, flower beds as low round patches, a small stone arch as the garden gate. No dark or void floor. Labels sit at chest height.
2. **Story beats.** Intro card, 3 sentences: "A quiet garden has grown on this floor. Walk the path at your own pace, one marker at a time. The gate at the end is yours to reach." Labels carry the story and name only things that happen on arrival: Stop 1 "The garden path begins here." Stop 2 "Roses grow ahead. Take your time." Stop 3 "Tea bench: rest here if you wish. Your chair is beside you." Stop 4 "The garden gate is just ahead." The rest stop is the third of four stops, so every patient meets it before the final stretch. There is no talking character.
3. **Route and flow (metres from floor centre).** Stop 1 (-1.35, -0.80), Stop 2 (-0.53, -0.80), Stop 3 tea bench (0.24, -0.52), Stop 4 (0.87, 0.01), Gate portal (1.28, 0.72). Each leg is 0.82 m. Heading turns are 20 degrees at each stop and none is sharp: 0, 20, 40, 60 degrees. Flower bed 1 at (-0.30, -0.10) and bed 2 at (0.20, 0.30), both radius 0.35 m, both more than 0.65 m from every stop. Timeline: 0:00 intro card and helper check, then the walk; one pass is about 1 minute at a slow pace and the rest is looking around, resting and retries. Session cut-off at 10:00, even mid-course.
4. **Rules the player reads.** "Walk to each marker in order. Step around the flower beds. If you touch a bed you go back to your last marker and try again. There is no hurry. You can rest at the tea bench."
5. **Scoring.** The engine counts silently; nothing the patient sees mentions score, points or ranking. The therapist watches the run and the time.
6. **End.** Reaching the gate shows a warm welcome card. At 10 minutes the screen shows a calm card: "That is plenty for today. Please sit down and rest. Well done." It shows wherever the patient is on the route, and the therapist guides them to the chair.
7. **Playtest questions.** Do patients feel the beds are a real reason to turn, or do they walk past them without noticing? Is 0.82 m between markers too short to feel like a walk? Does the chair reached from stop 3 work for patients with a walker? Is the label text readable at the headset's distance for 85-year-olds? Does being sent back to the last marker feel like a retry?

Said to the creator: 1) The floor limits shaped the route: 4 markers can be only about 0.8 to 1.1 m apart in a line on 4 x 3 m, so one pass is short (about 3.3 m); the richness is in the labels, the rest stop and the two flower beds. The beds must sit at least 0.65 m from each marker, so they flank the path rather than block it, and patients step around them only if they drift. Tell me if you want them nearer the line. 2) The engine records points and one run, not a time per session, and the 600 s cut-off is set as the run limit. I cannot promise a weekly time record, so please time sessions yourself or check whether the tool shows run time. Nothing the patient reads shows score or a countdown.

## Build plan

1. Genre runner, solo, 1 player at once. plan.units 4, plan.hazards 2, plan.time_limit_s 600, plan.turn_limit_s null.
2. Floor: 4 x 3 m clear area, usable x -1.4 to 1.4 and z -0.9 to 0.9 m from centre. Mixed reality passthrough, no dark or void floor.
3. Checkpoints in order (x, z): Stop 1 (-1.35, -0.80), Stop 2 (-0.53, -0.80), Stop 3 tea bench (0.24, -0.52), Stop 4 (0.87, 0.01). Portal as a stone garden gate at (1.28, 0.72).
4. Legs, worked from the coordinates: 0.82 m, 0.82 m, 0.82 m, and Stop 4 to gate 0.82 m. All are inside the 0.81 to 3.33 m spacing limit. Headings 0, 20, 40, 60 degrees, so each turn is 20 degrees and none is sharp. No 180 degree turn.
5. Hazards (flower beds), radius 0.35 m: bed 1 at (-0.30, -0.10), bed 2 at (0.20, 0.30). Closest stop centre is 0.68 m (bed 1 to Stop 3) and 0.73 m (bed 2 to Stop 4), so the gap from bed edge to any stop is at least 0.33 m, above the 0.3 m minimum. Walking lane 1.2 m.
6. Bed 1 edge is about 0.23 m and bed 2 edge about 0.30 m from the straight line of the nearest leg. Keep these positions as approved; the playtest question on whether beds cause a real turn stays open.
7. Labels at chest height, large type: Stop 1 "The garden path begins here." Stop 2 "Roses grow ahead. Take your time." Stop 3 "Tea bench: rest here if you wish. Your chair is beside you." Stop 4 "The garden gate is just ahead." Only Stop 3 mentions rest, because only it has a real chair.
8. Real chair placed just outside the play area beside Stop 3, on the negative z side (about z -1.3), inside the room but past the 0.6 m margin. The therapist stands beside the patient and offers the rest there.
9. Intro card, 3 sentences: "A quiet garden has grown on this floor. Walk the path at your own pace, one marker at a time. The gate at the end is yours to reach." No talking character; no choices.
10. Rules card: "Walk to each marker in order. Step around the flower beds. If you touch a bed you go back to your last marker and try again. There is no hurry. You can rest at the tea bench."
11. Look: soft morning light, pale lawn texture, beds as low round patches, small stone arch for the gate. No timer, score, points or ranking shown anywhere to the patient. The engine counts silently.
12. End cards: reaching the gate shows a warm welcome card. At 600 s (10 min) the run is cut off wherever the patient stands and shows: "That is plenty for today. Please sit down and rest. Well done." The therapist walks the patient to the chair.
13. Timeline: 0:00 intro card and helper check, then a walk of about 1 minute at a slow pace, the rest is looking around, resting at the bench and retries, hard stop at 10:00.
14. Playtest: do the beds cause a real turn, is 0.82 m per leg too short, does the chair at Stop 3 work for walker users, is the label readable for 85-year-olds, does going back to the last marker feel like a retry.

Said to the creator: 1. The route fits the floor and the engine limits: 4 stops and the gate are each 0.82 m apart, turns are 20 degrees, and both beds keep the required gap from every stop. One thing to watch: the beds sit only about 0.23 and 0.30 m (edge) from the straight walking line, so a patient walking straight will not need to step around them. They only touch a bed if they drift. If you want a real turn, we can move a bed closer to a leg after the playtest.
2. For your weekly tracking: the engine silently counts 100 per stop, minus 25 per bed touch, plus a gate bonus, and the patient never sees it. Your own measure is time per session. I cannot confirm the engine reports run time, so keep a stopwatch or note the time yourself at first. Resting at the bench uses the same 10 minutes, which still leaves plenty after a pass of about 1 minute.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":2,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options that differ on genre, goal structure and time, with battle as the assumption-breaker: rv-options-list-more-than-you-keep; Pick the runner with a gentle curve, 4 markers and few turns: rv-unsteady-fewer-turns; Third marker is a rest stop with a real chair outside the area, no timer for the player: rv-seniors-rest-prompt; Calm walk with few hazards and familiar garden theme, no time pressure: cs-seniors-centre; 4 markers at most about 1.11 m apart, floor ranges, hazards kept few: runner floor limit; Battle offered with no beast and grunts and shields only, since the floor is 4 x 3 m: gn-battle-mr-space-min; Tactics with a rook, one guard and a 3.5 s beat, and the 5 s hit penalty noted: tactics engine limit; Nothing the player reads mentions score, points or ranking; 600 s match length ends the session: brief facts; Indoor steady light means the default or studio preset later: un-default-lighting

**Prototype:** Four stops on a slow curve with 20 degree turns, content put into labels: rv-unsteady-fewer-turns; Third stop is a tea bench rest stop with a real chair outside the area; sit only allowed there: rv-seniors-rest-prompt; Labels use story lines and arrival wording, no hand verbs, no NPC dialogue: st-label-safe-verbs; Story told on a 3 sentence intro card plus label order: cs-npc-dialogue-wish; Kind message at the 10 minute cut-off whatever the progress: rv-race-not-finished; Calm garden theme, bright light, no void floor, no score text: cs-seniors-centre; Coordinates, spacing, hazard clearance and 3 to 4 stops checked against floor: none; Time limit 600 s because the creator requires a safety cut-off; turn limit null: none; Engine does not give time per session; said so to the creator: none

**Build:** 4 stops plus gate, 0.82 m legs, within spacing and floor ranges: [gn-runner-checkpoints-by-size]; Gentle 20 degree turns, no 180 degree turn, content in the labels not more stops: [rv-unsteady-fewer-turns]; Tea bench as third stop with a real chair outside the area, sit/rest wording only at Stop 3: [rv-seniors-rest-prompt]; time_limit_s 600 to match the 10 minute session, turn_limit null, calm cut-off card wherever the patient is: [cs-time-limit-range]; Story only on intro card and labels, no talking character: [cs-npc-dialogue-wish]; Kind line on the time-out card for patients not at the gate: [rv-race-not-finished]; Beds 0.35 m radius with at least 0.3 m edge gap to every stop, lane 1.2 m, silent scoring: none
