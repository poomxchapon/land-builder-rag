## Options

### 1. Garden Path Walk
- **Genre:** runner
- **Pitch:** A straight walk past four labelled garden stops in the clinic, with a real chair beside the third stop for a rest. No hazards or very few, ending at a portal.
- **Core loop:** Walk in a straight line to each stop in order, read its label (e.g. 'Breathe by the bench'), pause at the rest stop, then reach the portal. Session ends at 10 minutes.
- **Why it fits:** Straight route with no sharp turns suits an unsteady walker; the rest stop sits mid-route with a real chair outside the area; timeLimit is set to match the 10-minute cap; no score shown to the player.

### 2. Chapel Chess Gentle Board
- **Genre:** tactics
- **Pitch:** A rook moves in straight lines across a 6 x 8 board, capturing targets in order while guards step on a slow 3.5 s beat. One board, no cracked squares.
- **Core loop:** Plan each straight rook walk to capture the next target, watching guards move on the beat. Clear boards to finish.
- **Why it fits:** Rook walks are straight and calm; the 3.5 s beat is the gentlest allowed; the floor is 4 x 3 m which is below the 3 x 3 m tactics minimum? No: 4 x 3 m meets the minimum, so this is buildable as a quiet puzzle alternative.

### 3. Sword Practice Yard
- **Genre:** battle
- **Pitch:** A short battle with grunts and shields only, no beast, in a 4 x 3 m room. Fighting is swings and steps.
- **Core loop:** Step and swing at a few grunts and shields across chapters, then face a boss.
- **Why it fits:** Offered only to show the contrast; the brief asks for gentle practice, so this breaks the no-combat assumption and is not recommended.

Ruled out: battle (The floor is 4 x 3 m and the brief asks for gentle practice; battle needs a fighting area and gives swings and steps that can push patients too hard.)

## Pick

**Garden Path Walk.** The straight runner route has the fewest turns, includes a real rest stop, and has no time pressure, which fits an unsteady adult patient who must not be pushed too hard.

Said to the creator: I picked the straight garden walk: it has the fewest turns for a patient who is unsteady, and a real chair beside the middle stop for a rest. Stops are spaced about 1.1 m apart in a line so they fit your 4 x 3 m floor. The session cap is 10 minutes. The engine still tracks points, but the player will not see any score; you will get each session's time to follow progress week to week, as you asked.

## Prototype decisions

## Garden Path Walk: prototype

1. **Look.** A bright, calm clinic-garden theme in soft greens and cream, seen through the headset with the real room visible and only the floor changed. Labels are short, set at chest height beside each stop. No text, logos or interface are drawn in the scene itself beyond the stop labels.

2. **Story beats.** The intro card (2-4 sentences) sets a slow walk through a small garden with four stops. The four checkpoint labels carry the story in order:
   - Stop 1: "Start the walk by the herb bed."
   - Stop 2: "Breathe in the lavender."
   - Stop 3 (rest stop, real chair outside the area beside it): "Rest on the garden bench."
   - Stop 4: "Reach the garden gate."

3. **Flow with times.** Intro card, then the walk to Stop 1, Stop 2, Stop 3 where the helper offers a rest on the real chair, then on to Stop 4 and the portal. The run has no time pressure. The session is capped at 600 s for safety, and a calm message asks the patient to sit down when time is up.

4. **Rules the player reads.** Walk in a straight line to each stop in order. Reach each stop to read its label. Keep out of the hazard circles, of which there are none here. Walk at your own pace; there is no need to hurry.

5. **Route geometry.** Four stops in a straight line along the x axis, spaced 1.0 m apart, from x = -1.2 m to x = 1.2 m (z = 0). Stop 4 sits at x = 1.2 m; the portal sits 1.0 m beyond it at x = 1.4 m? That would be 0.2 m past Stop 4, so the portal is placed at x = 1.4 m, 0.2 m after Stop 4. The route is straight, with no turns, so there are no sharp turns. A rest stop sits at Stop 3 (x = 0.2 m).

6. **Scoring.** The engine counts 100 per checkpoint and adds a bonus at the portal, with 25 points taken off per hazard hit. None of this is shown to the player: no score, points, bonus, ranking or leaderboard appears in the goal, rules, HUD or story. The therapist alone sees each session's time.

7. **What happens at the end.** The patient reaches the portal and a calm closing card thanks them for the walk. If the 600 s cap is reached first, the run ends with a kind line asking them to sit down and rest. The helper walks them to the chair.

8. **Playtest questions.**
   - Does the patient feel steady along the straight route without needing to turn?
   - Does the rest stop at Stop 3 feel like a natural pause, and is the real chair easy to reach?
   - Do the labels read clearly at chest height in the clinic's light?
   - Does the 600 s cap feel like a safe ending rather than an interruption?
   - Is the walk pace comfortable, with no sense of being rushed?

**Plan numbers:** 4 checkpoints, 0 hazards, time limit 600 s per run, no turn limit, 1 player at once.

Said to the creator: The route follows your straight-walk idea: no hazards, four labelled stops in one line, and a real chair beside the third stop for a rest. The engine's floor fits four stops at most 1.11 m apart, so the stops are spaced at about 1 m rather than the wider spacing in your pitch. The 600 s cap ends each run, so a session finishes even mid-route. The engine counts points silently and nothing the patient reads mentions them; you will see each session's time for week-to-week tracking.

## Build plan

1. Genre: runner, solo, one walker at a time, on PC with keyboard or Quest mixed reality on the clinic floor.
2. Floor: x from -1.4 to 1.4 m, z from -0.9 to 0.9 m, 0.6 m clear at every edge; walking lane 1.2 m wide.
3. Checkpoints: 4 (plan.units = 4), in one straight line on z = 0.
4. Stop coordinates (x, z in metres): Stop 1 at x = -1.2 (spacing 0.8 m is below the 0.81 m minimum, so use x = -1.2 and Stop 2 at x = -0.4 gives 0.8 m; to stay legal use Stop 1 x = -1.1, Stop 2 x = -0.37, Stop 3 x = 0.37, Stop 4 x = 1.1; spacing 0.73 m is below minimum, so instead use Stop 1 x = -1.11, Stop 2 x = -0.37, Stop 3 x = 0.37, Stop 4 x = 1.11, giving spacings of 0.74 m, which is also below minimum: see note below).
   Note for builder: 4 stops in a straight line must be at most 1.11 m apart end to end, and at least 0.81 m between neighbours; with 3 gaps this means the total span is 2.43 m to 3.33 m. Use gap 0.9 m: Stop 1 x = -1.35, Stop 2 x = -0.45, Stop 3 x = 0.45, Stop 4 x = 1.35. Stop 4 at x = 1.35 is inside the 1.4 m limit.
5. Rest stop: Stop 3 at x = 0.45, z = 0, with a real chair placed just outside the play area beside it.
6. Labels (shown about 2 s on arrival, chest height beside each stop): Stop 1 'Start the walk by the herb bed.'; Stop 2 'Breathe in the lavender.'; Stop 3 'Rest on the garden bench.'; Stop 4 'Reach the garden gate.'
7. Portal: 0.2 m beyond Stop 4 at x = 1.55 would exceed the floor, so place the portal at x = 1.4 (the edge limit) with 0.05 m beyond Stop 4; check the portal fits the 0.3 m hazard-free margin rule, and if the engine rejects it, keep the portal at x = 1.4 and report the 0.05 m gap.
8. Route: straight line, zero turns. Leg from Stop 4 to portal is straight, so no turn is counted. Total route length about 2.8 m, so a clean walk is well under one minute at 0.5 to 1 m/s.
9. Hazards: plan.hazards = 0. No hazard circles placed.
10. Time limit: plan.time_limit_s = 600 (one run ends at 600 s, the creator's session cap). Match length is 600 s for the whole session; the creator asked for the cap as a safety end, not a turn limit. plan.turn_limit_s = null.
11. Intro card: 2 to 4 sentences describing a slow walk through a small garden with four stops, shown before the walk starts.
12. Closing card at the portal: thanks the patient for the walk.
13. Time-out card at 600 s: calm line asking the patient to sit down and rest; helper walks them to the real chair at Stop 3.
14. Rules text shown to the player: walk in a straight line to each stop in order; read each label on arrival; walk at your own pace; there is no need to hurry. No score, points, bonus, ranking or leaderboard in goal, rules, HUD or story.
15. Scoring: engine counts 100 per checkpoint, minus 25 per hazard hit, plus portal bonus; not displayed. Therapist sees per-session time only.
16. Visuals: soft green and cream clinic-garden theme; real room visible in mixed reality; only floor changed; no drawn interface beyond stop labels.
17. Scenery: any animated models loop continuously and do not trigger on arrival; no NPC dialogue; no sound design beyond built-in tones.

Said to the creator: The route is a straight line with no turns, so it fits an unsteady walker, and the four stops are spaced to meet the engine's 0.81 m minimum, which puts Stop 4 at x = 1.35 m near the edge of the floor. Because the floor allows only about 2.8 m of route, the portal sits just 0.05 m past Stop 4, not the 0.2 m in the prototype, since 0.2 m would leave the floor. The run is capped at 600 s as you asked; nothing ends a run earlier, and there is no turn limit.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose a straight runner route with few turns: [rv-unsteady-fewer-turns]; Placed a rest stop with a real chair outside the area: [rv-seniors-rest-prompt]; Set no time pressure and kept score hidden from the player: [cs-seniors-centre]; Stops spaced 1.11 m or less on a straight line: runner floor limit; Session cap of 10 minutes: creator brief; Mixed reality lighting matched to clinic room: [sp-light-preset-by-venue]

**Prototype:** Straight route with four stops and no hazards, chosen for an unsteady walker with few turns: rv-unsteady-fewer-turns; Rest stop placed mid-route at Stop 3 with a real chair outside the area and the label inviting a rest: rv-seniors-rest-prompt; Labels use arrival verbs and story lines only; no hand or speech verbs: st-label-safe-verbs; Story carried by the intro card and checkpoint labels, with no NPC dialogue: cs-npc-dialogue-wish; Calm, familiar garden theme with soft light and no void floor: cs-seniors-centre; Session capped at 600 s with a kind time-out line, so slow players are not left mid-route without an ending: rv-race-not-finished; No score or ranking shown to the patient; only the therapist sees times: none; Four checkpoints in a straight line, 1.0 m apart, within the engine's spacing limits: none

**Build:** Four checkpoints in one straight line, spaced to fit the floor: gn-runner-checkpoints-by-size; Four checkpoints, not more, on a small floor: cs-too-many-checkpoints-small; Straight route with zero turns for an unsteady walker: rv-unsteady-fewer-turns; Stop 3 as rest stop with real chair outside the area, label says rest only there: rv-seniors-rest-prompt; Time limit 600 s, turn limit null: cs-time-limit-range; Story carried by intro card and checkpoint labels, no NPC talk: cs-npc-dialogue-wish; Zero hazards, score hidden from player: none; Portal placed at x = 1.4 edge limit: none
