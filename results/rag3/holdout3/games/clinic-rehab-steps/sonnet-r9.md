## Options

### 1. Garden Path Steps
- **Genre:** runner
- **Pitch:** A slow walk along one gentle line of three stops in the treatment room, ending at a soft portal. One or two small zones sit beside the lane, and stepping around them is the turning and balance practice. If a patient touches a zone they simply start that leg again, with a kind label. The middle stop is a rest stop, with a real chair just outside the floor area.
- **Core loop:** Walk to the next stop, read its label, step around the zone beside the lane, reach the portal. A touched zone sends the patient back to the previous stop to retry. No countdown shows. The session is cut at 10 minutes with a calm message to sit down.
- **Why it fits:** Settles 'markers' as 3 stops on one line with at most 1.66 m between them, so the route has very few turns and no zigzag. Keeps the lane 1.2 m wide with the zones off to the side, so you can stand beside the patient. The rest stop uses a real chair, and there is no timer pressure on the patient. The run time is counted silently so you can compare weeks.

### 2. Quiet Rook Walk
- **Genre:** tactics
- **Pitch:** A calm puzzle where the patient moves a rook in straight lines across a few boards and collects targets in order. There is one slow guard at most, moving on the gentlest 3.5 s beat. A guard hit is a small retry, not a loss.
- **Core loop:** Look at the board, pick the next square for the rook, reach each target in order, and clear the board. Then move to the next board, which adds one thing, such as a table or a second target.
- **Why it fits:** Settles 'step around zones' as thinking and planning around guards instead of walking a route. It suits patients who prefer a puzzle and gives less walking practice than option 0, though the straight rook lines keep turns gentle. It uses a different goal structure and a different kind of time (a stopwatch that adds time for hits, with no time limit). It is the alternative for a week when the patient wants a change.

### 3. Hold the Hearth
- **Genre:** battle
- **Pitch:** A gentle sword game on the 4 x 3 m floor with only grunts and shields and no beast. The patient steps aside from slow enemies and swings. This option tests the assumption that the exercise has to be a walk between markers.
- **Core loop:** Clear a few small chapters of slow enemies by stepping and swinging, then face the fixed boss. Rest comes between chapters.
- **Why it fits:** Settles 'motivate' as action instead of a calm route. It asks for fast reactions, sword swings and dodging, which suits post-operative knees and hips worse. It is here to test the assumption and should not be picked.

## Pick

**Garden Path Steps.** It is the closest to what you described: walking between markers on your floor and stepping around zones. It keeps turns few and gentle for unsteady walkers, has a real rest stop, and has no time pressure on the patient.

Said to the creator: 1) The floor allows only 3 or 4 stops at most 1.66 m apart in a line, so the route is short and the turning practice comes from stepping around zones and from the final turn to the portal, not from many stops. 2) The patient sees no time, score or ranking, to keep it calm. I cannot promise a saved per-patient record by name, so please note each session time yourself or read it from the result after the run.

## Prototype decisions

1. **Look (creator: calm MR, I chose the styling).** Seen through the headset, the real room stays visible, including the parallel bars and the therapist. Only the floor changes: soft morning light, a pale garden path 1.2 m wide, and warm stepping stones as stops. The two zones are low flower beds, not red danger discs. The portal is a soft glowing arch. There is no void floor and no dark lighting.
2. **Route (limits).** The route is one straight line along x at z = 0: stop 1 (-1.40, 0), stop 2 rest stop (-0.45, 0), stop 3 (0.50, 0), portal (1.40, 0). Legs are 0.95 m, 0.95 m and 0.90 m, all inside the 0.81 to 1.66 m rule. The whole route is 2.8 m with no turns. Zone A is at (-0.925, 0.55), 0.73 m from the nearest stop. Zone B is at (0.025, -0.55), also 0.73 m from the nearest stop. Both are about 0.35 m in radius and reach into the lane, so the patient steps around with a small sidestep on alternating sides. That is the turning and balance practice, with no sharp turn.
3. **Rest stop.** Stop 2 is the rest stop. A real chair stands just outside the floor area on the +z side at about (-0.45, 1.3). The therapist stands on the other side. Only this stop's label mentions sitting, because only here is there a real seat.
4. **Story beats (labels, no dialogue).** Intro card, 2 to 4 sentences: 'A quiet garden path lies ahead. Walk at your own pace. Flower beds sit beside the path, so step around them. A chair waits at the middle stone.' Stop 1: 'Reach the first garden stone'. Stop 2: 'Halfway there. The chair beside you is ready if you want a rest'. Stop 3: 'Pass the last stone, the arch is close'. Portal: 'Well walked, the garden is yours'. A touched bed shows 'Gentle reset, try again from the last stone'.
5. **Flow with times.** 0:00 intro card and therapist check. 0:30 walk to stop 1. A clean pass of 2.8 m at 0.5 to 1 m/s takes about 3 to 6 s of walking, so most of the time is looking around, resting and retrying. Rest at stop 2 is as long as the patient wants. Portal reached, then a calm end card. Within the 10 minutes the therapist can restart for another pass. Hard cut at 600 s.
6. **Rules the player reads.** 'Walk to each stone in order. Step around the flower beds. If you touch one, you go back one stone and try again. Take your time.' There is no countdown, score or ranking on screen.
7. **Scoring and end.** The engine counts 100 per stop, minus 25 per bed touched, plus a portal bonus. This is hidden from the patient and shown nowhere in the game. At 600 s, even mid-course, the run ends with the card: 'That is enough for today. Please sit down and rest. You did well.' It is the same kind line for anyone who did not reach the portal.
8. **Playtest questions.** Is a 0.73 m gap beside a zone enough room for a patient with a walking aid to sidestep? Does the chair on the +z side suit your usual helper position? Do patients read the bed reset as a retry and not a failure? Is one 2.8 m pass too short, so that repeats feel dull?

Said to the creator: 1) The engine does not log or show a time per session. It counts points silently (100 per stop, minus 25 per bed touched, plus a portal bonus), and a run ends at the portal or at 600 s. For week-to-week tracking, please time each session with a stopwatch or note when the portal was reached. Nothing the patient reads shows score or time. 2) The floor limits the route to 3 stops in a straight line, about 0.95 m apart, so one pass is only 2.8 m. The beds are the turning practice as small sidesteps, and extra passes happen by restarting within the 10 minutes.

## Build plan

1. Genre runner, solo, 1 player walking, Quest mixed reality (real room visible). Floor 4 x 3 m, 0.6 m kept clear at every edge, so stop centres stay inside x -1.4 to 1.4 and z -0.9 to 0.9.
2. Plan numbers: 3 checkpoints, 2 hazards, time_limit_s 600, turn_limit_s 600, players_at_once 1.
3. Route, one straight line along x at z = 0, no turns: stop 1 (-1.40, 0); stop 2 rest stop (-0.45, 0); stop 3 (0.50, 0); portal (1.40, 0). Legs 0.95 m, 0.95 m, 0.90 m (limit 0.81 to 1.66 m for 3 stops in a line). Total 2.8 m. Lane 1.2 m wide.
4. Hazards, each about 0.35 m radius: zone A at (-0.925, 0.55), zone B at (0.025, -0.55). Each is 0.73 m from its nearest stop centre, so 0.38 m from the edge to the stop (limit 0.3 m). Both reach into the lane, so the patient sidesteps on alternating sides.
5. Look: real room stays visible, including the parallel bars and the therapist. Only the floor changes: soft morning light, pale path, warm stepping stones as stops, low flower beds as zones, a soft glowing arch as the portal. No void floor, no dark lighting, no red discs.
6. Rest stop: stop 2. Real chair just outside the floor at about (-0.45, 1.3) on the +z side. Therapist stands on the -z side. Only stop 2's label mentions a chair or rest.
7. Intro card: 'A quiet garden path lies ahead. Walk at your own pace. Flower beds sit beside the path, so step around them. A chair waits at the middle stone.'
8. Labels: stop 1 'Reach the first garden stone'. Stop 2 'Halfway there. The chair beside you is ready if you want a rest'. Stop 3 'Pass the last stone, the arch is close'. Portal 'Well walked, the garden is yours'. Bed touched: 'Gentle reset, try again from the last stone'. No dialogue, no NPCs.
9. Rules the player reads: 'Walk to each stone in order. Step around the flower beds. If you touch one, you go back one stone and try again. Take your time.' No countdown, score, points or ranking on screen.
10. Hidden scoring: engine counts 100 per stop, minus 25 per bed touched, plus a portal bonus. Never shown to the patient.
11. End: portal reached gives a calm end card, and the therapist may restart for another pass. Hard cut at 600 s even mid-course with the card: 'That is enough for today. Please sit down and rest. You did well.' The same kind line applies to anyone who did not reach the portal. The therapist walks the patient to the chair.
12. Timing: clean pass about 3 to 6 s of walking at 0.5 to 1 m/s. Rest at stop 2 is as long as the patient wants. No timer or time bonus on screen.
13. Playtest questions: is 0.73 m enough room for a walking aid; does the +z chair suit the therapist's usual position; is the bed reset read as a retry; is one 2.8 m pass too short so repeats feel dull.

Said to the creator: 1. The engine does not record or show time per session. It only keeps a hidden score (100 per stop, minus 25 per bed touched, plus a portal bonus), so for week-to-week comparison please note each patient's time yourself with a watch from the first step to the portal, and the hidden score will help only as a rough check on resets. 2. I kept your hard cut at 600 s with the calm sit-down card, even though a rest stop would normally suit having no time limit at all; the patient sees no countdown, and resting at the chair is not penalised.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":2,"time_limit_s":600,"turn_limit_s":600,"players_at_once":1}

**Options:** Three options chosen to differ on genre, goal structure and kind of time, with battle as the assumption-breaking option: rv-options-list-more-than-you-keep; Few stops on one gentle line, with the turn at the portal planned with the helper beside: rv-unsteady-fewer-turns; Middle stop as a rest stop with a real chair outside the area, no time limit on a turn: rv-seniors-rest-prompt; Calm wide spacing, no pressure, slow tactics with a rook as the quiet alternative: cs-seniors-centre; Route limited to 3 stops at most 1.66 m apart, lane 1.2 m, on a 4 x 3 m floor: runner on this floor limit; Battle kept to grunts and shields with no beast on a 4 x 3 m floor: gn-battle-mr-space-min; Tactics guard beat at 3.5 s with at most one guard: tactics engine limit; No score, points or ranking shown to the patient: calm game fact

**Prototype:** 3 stops plus portal in one straight line, 0.9 to 0.95 m legs, no turns: rv-unsteady-fewer-turns; 2 beds at 0.73 m from stops, alternating sides, 1.2 m lane: engine limits; Middle stop is the rest stop with a real chair outside the floor; only that label mentions sitting: rv-seniors-rest-prompt; Labels use arrival verbs (reach, pass) or story lines, no dialogue: st-label-safe-verbs; Story lives on the intro card and labels, no NPC talk: cs-npc-dialogue-wish; Hard cut at 600 s with a kind sit-down message that also covers unfinished runs: rv-race-not-finished; No score, ranking, leaderboard or countdown shown to the patient; points hidden: none; Calm morning light, garden theme, no void floor: cs-seniors-centre; Time per session is not recorded by the engine, so the therapist times it herself: none

**Build:** Straight line of 3 stops with 0.95, 0.95, 0.90 m legs and portal leg 0.90 m, no turns: [rv-unsteady-fewer-turns]; 3 stops and spacing inside the floor limits, zones 0.73 m from stops with 0.38 m edge gap: [gn-runner-checkpoints-by-size]; Stop 2 as middle rest stop with real chair outside the floor, and only that label mentions rest: [rv-seniors-rest-prompt]; time_limit_s 600 to match the 10 minute session, not set from route length: [cs-time-limit-range]; Kind cut-off card for patients who do not reach the portal, and the therapist walks them out: [rv-race-not-finished]; Story told on intro card and labels only, no dialogue: [cs-npc-dialogue-wish]; Hidden score, no score or countdown shown, and time per session noted by the therapist because the engine shows only score: none; Three checkpoints kept, replay by restarting within the 10 minutes rather than adding stops: [cs-too-many-checkpoints-small]
