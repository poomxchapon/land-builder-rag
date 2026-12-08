## Options

### 1. Garden Path Walk
- **Genre:** runner
- **Pitch:** A calm flower-garden route of 4 checkpoints in a straight line across the treatment room, ending at a portal, with no hazards so the patient focuses on stepping to each target in order.
- **Core loop:** Walk to checkpoint 1, then 2, then 3, then 4, then the portal; each label names the next target. A timer of 300 s applies to the walk.
- **Why it fits:** A straight route has no sharp turns for an unsteady walker. Four stops at 1.11 m spacing fit the 1.8 x 2.8 m walking area and the 2 x 2.8 m playable zone. The portal ends the session so the patient feels finished. Settles 'practise stepping to targets in sequence' by making the order the whole game.

### 2. Market Stall Rest Route
- **Genre:** runner
- **Pitch:** A 4-stop straight garden walk where stop 3 is a tea stall with a real chair just outside the area, and the label invites a pause before the final steps to the portal.
- **Core loop:** Walk to each stop in order; at the tea stall the helper offers a seated rest, then the patient continues to the portal. Timer runs but a rest costs nothing because the timer does not punish stillness within the 300 s.
- **Why it fits:** Settles 'fatigue is a real risk' by building rest into the story instead of removing the timer. The rest stop sits in the late part of the route, not stop 1. Straight spacing keeps turns to zero.

### 3. Stepping Stones Race Against Yourself
- **Genre:** runner
- **Pitch:** Four checkpoints in a straight line, each marked as a stepping stone, with one hazard circle placed beside the lane between stops 2 and 3 to test accuracy without forcing sideways steps.
- **Core loop:** Reach each stone in order; a hazard sends the patient back to the previous stone. The 300 s clock records time saved for week-to-week comparison.
- **Why it fits:** Settles 'each patient's time saved' by making the clock the measured outcome. The hazard is kept 0.3 m from any stop and off the lane centre, so it does not require side steps. This option tests the assumption that a clock is needed at all: it is included to check whether the creator really wants timed play.

Ruled out: battle (The floor is 3 x 4 m, below the 4 x 4 m needed for a beast, and the brief asks for calm, non-rushed play; battle also needs melee dodging that conflicts with the stepping goal.); tactics (The brief asks for stepping to targets on the floor, not puzzle play, and tactics would need a 3 x 3 m free area plus a second player layout not described in the brief.)

## Pick

**Garden Path Walk.** The creator's main wish is a sequence of steps to targets ending at a portal, with a 5-minute cap and no rushing. Option 1 delivers that with the fewest turns and no hazards, which suits patients aged 40 to 85 recovering from stroke. Option 2 is the fallback if fatigue shows up in early sessions.

Said to the creator: The timer is 300 s and applies to the walk; the rule shown to the patient will say time saved, not a rush. The engine's time limit is a hard stop at 300 s, which matches your 5-minute maximum. Each patient's time saved is recorded for comparison. Please confirm you want a hard 300 s stop rather than a soft warning.

## Prototype decisions

# Garden Path Walk: prototype

## 1. Look
A calm flower garden seen through the Quest headset in mixed reality. The real treatment room stays visible; only the floor changes into a soft green garden path, with four small flower beds marking each stop. Light is the room's own daylight. Palette: muted greens, soft yellows and white petals, no dark areas, no void floor.

## 2. Story beats
The intro card (2-4 sentences) sets the scene: a quiet garden path leads from the gate to a gate of light at the far end. Each checkpoint label carries a short line of story or memory rather than a command, for example: "The first bloom opens by the gate." The order of the labels is the story.

## 3. Flow with times (300 s limit, walking course)
- 0:00 Intro card, then first view of the straight path.
- 0:10 Checkpoint 1 at x 0.00, z -1.11 (flower bed by the start). Label shows about 2 s.
- 0:30 Checkpoint 2 at x 0.00, z -0.56.
- 0:50 Checkpoint 3 at x 0.00, z 0.00 (centre, a rest stop with a real chair just outside the area beside it).
- 1:10 Checkpoint 4 at x 0.00, z 0.56.
- 1:30 Portal at x 0.00, z 1.11, reached by a straight leg of the same spacing. Portal opens and the session ends.
- Remaining time is a buffer; the walk for a typical patient takes well under two minutes.

All stops sit on one straight line along z, so the route has no turns. The last checkpoint to the portal is the same straight line.

## 4. Rules the player reads
- Walk to each flower in the order shown. The next target is named on the label.
- Keep out of the hazard circles (none in this build). No jumping, climbing or reaching beyond the path.
- Stop walking whenever you need to; there is no penalty for resting.
- The session ends at the portal or when the 5-minute timer runs out.

## 5. Scoring
- 100 points per checkpoint reached.
- 0 hazard hits (no hazards), so no deductions.
- Portal bonus on arrival.
- Winner for the clinic's record: time saved (the creator's rule). The engine shows checkpoints reached and total score alongside the time; time is the figure recorded for week-to-week comparison.

## 6. What happens at the end
At the portal the portal opens and a closing card appears: a short kind line, for example "You reached the gate. Well walked." If time runs out before the portal, the last card says how far the player got, in kind words (for example "You reached three of the four flowers today. That is a good walk."). The helper walks the patient out beside them.

## 7. Playtest questions
- Does the patient feel encouraged at each label, not rushed?
- Is the rest stop at checkpoint 3 used, and does the helper offer a chair there?
- Is the five-minute limit comfortable, or does the walk end too early or too late?
- Are the labels clear to read from standing height in the headset?
- Does the patient notice the order of the flowers without being told twice?

Said to the creator: This build follows your brief: a straight path of four checkpoints along one line, ending at the portal, with no hazard circles, so the patient steps to each target in order. Walking only, no jumping or reaching. Because the floor is 1.8 by 2.8 m of walking area, four stops fit at 1.11 m spacing, which is the widest the floor allows for four stops in a line. Your rest-stop idea is placed at checkpoint 3, with a real chair just outside the play area. The session is capped at 300 s; if time runs out, the last card says how far the patient got. Your time-saved record is the figure the clinic will track week to week, and the engine also shows checkpoints reached and score so you can compare.

## Build plan

1. Genre: runner, solo, one walker at a time, on the Quest mixed-reality floor.
2. Floor: x from -0.9 to 0.9 m, z from -1.4 to 1.4 m, centre at (0,0); keep 0.6 m clear at every edge per engine limits.
3. Route: straight line along z, no turns. Checkpoint 1 at (0.00, -1.11); checkpoint 2 at (0.00, -0.56); checkpoint 3 at (0.00, 0.00) as the rest stop; checkpoint 4 at (0.00, 0.56); portal at (0.00, 1.11).
4. Spacing check: every gap is 0.55 m or 0.56 m, within the 0.81 to 3.33 m range for stops and at most 1.11 m for four stops on a straight line.
5. Hazards: none (hazards = 0). No hazard circles are placed.
6. Walking lane: 1.2 m wide, centred on x = 0.
7. Rest stop: checkpoint 3 at (0,0). Its label invites a pause, and a real chair is placed just outside the play area beside that stop. No label says sit at any stop without a real chair.
8. Checkpoint labels (each shown about 2 s on arrival, carrying the next target and a short memory line, no commands beyond naming the next flower):
   - Label 1: "The first bloom opens by the gate. Next: the second bed."
   - Label 2: "A quiet bed waits ahead. Next: the rest bench by the chair."
   - Label 3: "Pause here if you like, a rest by the garden. Next: the fourth bed."
   - Label 4: "Almost at the gate of light. Next: the gate."
   - Portal label: "Gate of light."
9. Intro card (3 sentences): "A quiet garden path leads from the gate to a gate of light at the far end. Walk to each flower in the order shown. Rest whenever you need to."
10. Time limit: timeLimit 300 seconds (the creator's session length); this is the only time limit. Rest costs nothing, and there is no penalty for resting.
11. Scoring: 100 points per checkpoint reached, no hazard deductions, portal bonus on arrival. Primary recorded figure for week-to-week comparison is time taken; checkpoints reached and total score are shown alongside.
12. Timeline: intro card, then straight path view; checkpoint 1 at about 0:10; checkpoint 2 at about 0:30; checkpoint 3 at about 0:50; checkpoint 4 at about 1:10; portal at about 1:30, portal opens and session ends. Remaining time is buffer.
13. Time-out: if the 300 s limit ends before the portal, the score reached counts and shows, and the last card reads: "You reached three of the four flowers today. That is a good walk." (adjusted to the actual count). The helper walks the patient out.
14. Closing card at portal: "You reached the gate. Well walked."
15. Look: real room visible; floor changes to a soft green garden path with four flower beds marking stops; muted greens, soft yellows, white petals, no dark areas, no void floor. Daylight from the room.
16. No NPCs, no dialogue, no branching endings; story lives on intro card and checkpoint labels only.
17. Audio: short built-in tones on arrival only; do not design around sound.
18. Scenery animations, if any, loop continuously and do not trigger on arrival.

Said to the creator: This build follows your brief: a straight garden route of four flower checkpoints ending at a portal, with no hazards, played solo on the Quest in mixed reality. The session is capped at 300 seconds, and resting costs nothing. Time taken is the recorded figure for week-to-week comparison, with checkpoints reached and score shown alongside. Checkpoint 3 is the rest stop, with a real chair just outside the play area beside it.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner route on the 3 x 4 m floor: sp-players-limited-mobility; Straight route with no sharp turns: rv-unsteady-fewer-turns; Rest stop placed in middle or late route with a real chair: rv-seniors-rest-prompt; Calm garden theme with no void floor: cs-seniors-centre; No dialogue, story carried by labels: cs-npc-dialogue-wish; Indoor studio lighting for a treatment room: sp-light-preset-by-venue; No battle, floor below 4 x 4 m: gn-battle-mr-space-min; Timed walk ending at portal, 300 s: none

**Prototype:** Runner genre, straight route of 4 checkpoints, no hazards, ending at portal: none; Stops spaced 1.11 m apart on one straight line to fit the floor: [Engine limits: runner on this floor]; Checkpoint labels carry story or memory lines instead of commands: [st-label-safe-verbs]; Intro card sets the scene in 2-4 sentences; no NPC dialogue: [cs-npc-dialogue-wish]; Straight route with no sharp turns for an unsteady walker: [rv-unsteady-fewer-turns]; Rest stop at checkpoint 3 with a real chair outside the area, no time penalty for resting: [rv-seniors-rest-prompt]; Time-out ending with kind last card showing how far the player got: [rv-race-not-finished]; Calm flower-garden theme, no void floor, no dark lighting, walking pace: [cs-seniors-centre]; Time saved recorded as the winner measure, checkpoints and score shown alongside: none

**Build:** Route as straight line along z with four checkpoints and portal at 0.55-0.56 m gaps: [gn-runner-checkpoints-by-size]; Straight route with no turns for an unsteady walker: [rv-unsteady-fewer-turns]; Checkpoint 3 as rest stop with real chair beside it, not first stop: [rv-seniors-rest-prompt]; No sit label except at the stop with a real chair: [rv-seniors-rest-prompt]; timeLimit 300 s, rest costs nothing: [cs-time-limit-range]; Score at time-out counts and time-out card kind, helper walks out: [rv-race-not-finished]; Story on intro card and checkpoint labels, no NPCs or dialogue: [cs-npc-dialogue-wish]; Engine limits on floor, spacing, lane width, audio and animation behaviour: none; Hazards set to zero per brief: none
