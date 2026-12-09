## Options

### 1. Garden Loop
- **Genre:** runner
- **Pitch:** A calm walk through a flower garden on a 4 x 3 m floor: three to four checkpoints in a straight line, each showing a garden stop (a bench, a pond, a herb bed) with a label that invites a pause, ending at a portal the patient reaches at their own pace.
- **Core loop:** Walk to each checkpoint in order, read its label, pass a gentle hazard circle if one is placed, reach the portal. Hazards send the player back to the previous checkpoint as a retry, with no penalty shown.
- **Why it fits:** Runner fits a slow, controlled walk on a small floor. A straight line of stops keeps turns to a minimum for unsteady walkers, and timeLimit can be null so no clock pressures the patient. Stops are spaced within the 0.81 to 3.33 m range so the route fits the floor.

### 2. Market Rest Route
- **Genre:** runner
- **Pitch:** A walk through an old market with one rest stop placed in the middle of the route (a tea stall), where a real chair sits just outside the play area and the label invites a pause.
- **Core loop:** Walk in a straight line between market stalls, pause at the tea stall where a real chair is offered by the helper, continue to the portal. Hazards are few or none.
- **Why it fits:** Adds a story-reason rest stop for older patients who tire from the headset. The rest sits in the middle of the route, not the first stop, and costs nothing because there is no timer.

### 3. Balance Puzzle Board
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 board with a rook (straight walks) and a 3.5 s guard beat, offered as a quiet puzzle alternative for patients who enjoy thinking over walking.
- **Core loop:** Move the rook to capture targets in order while guards move on the slow beat. Hearts and the clock are the engine's default; no time limit applies.
- **Why it fits:** Offers a seated-friendly alternative in the same clinic, though tactics needs at least 3 x 3 m of floor and the 4 x 3 m room satisfies this. It settles whether patients want a mental task instead of walking.

Ruled out: battle (The floor is 4 x 3 m, which is under the 4 x 4 m needed for a comfortable battle, and battle is built around fast enemies and combat, which conflicts with a calm, non-pressured session for patients after surgery.)

## Pick

**Garden Loop.** The creator's main wish is a walk between markers that practises turning and balance safely. The garden runner keeps a straight line of stops with few turns, which suits unsteady walkers, and timeLimit null meets the no-pressure requirement. Stops are spaced within engine limits for this floor.

Said to the creator: The engine keeps the completion time per session as the record you asked for, but the player never sees a score or ranking. Turns with unsteady walkers are kept to a straight line of stops. Hazards are kept few and placed with clear gaps, so no patient is pushed hard. The session ends at 10 minutes on the match clock, even mid-route, with a calm message to sit down.

## Prototype decisions

1. Look: Quest mixed reality, real treatment room visible, only the floor changes into a calm garden: a soft green path strip, a low rose bed at checkpoint 1, a wooden bench at checkpoint 2 with a real chair beside it just outside the area, a herb bed at checkpoint 3, and a garden gate at the portal. Hazard: one shallow round pond edge of pale stones, 0.7 m across. Morning-style soft light. Labels at chest height.

2. Story beats: intro card (3 sentences): 'A quiet garden is open this morning. Walk slowly along the path from bed to bed. Rest whenever you like.' Checkpoint labels: 1 'Reach the rose bed'; 2 'Rest by the garden bench' (the only stop with a real chair; the helper offers the rest here); 3 'Find the herb bed'; portal 'Enter the garden gate'.

3. Layout (floor coordinates, metres from centre, z = 0 for all stops): start beside checkpoint 1 at x -1.20; checkpoint 2 at x -0.35; checkpoint 3 at x 0.50; portal at x 1.35. Each leg is 0.85 m, inside the 0.81 to 3.33 m range. The route is one straight line with no sharp turns. Hazard circle centre at x 0.08, z 0.50, radius 0.35: its edge is 0.31 m from checkpoints 2 and 3, and it sits beside the walking line, so the patient steps slightly to the side of it.

4. Flow with times: 0:00 intro card, 10 s, then the helper stands beside the patient. Walk checkpoint 1 to 2 (about 15 to 20 s at a slow walk), rest at checkpoint 2 as long as wished, then checkpoint 3 and the portal. A clean run takes about one minute; the rest is the patient's own pace, with no clock shown. After the portal the helper may start another go from checkpoint 1. The session ends at 600 s in any case, mid-course if needed.

5. Rules the player reads: 'Walk along the path to each flower stop, in order. If you step on the pond edge, you return to the last stop. Take your time. Rest by the bench whenever you like.'

6. Scoring: the engine counts 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. None of this is shown to the player. The clinician view shows, per go, the run time, the hazard hits and the checkpoints reached, so the week-to-week trend is visible.

7. End of run: at the portal the calm line 'You have reached the garden gate. Rest here for as long as you like.' At the 600 s cut-off: 'Well done today. Let's sit down now.' with the helper beside the patient. No score or ranking on either screen.

8. Playtest questions: Does the pond edge read as something to step around, or is it missed? Is the real chair easy to reach from the bench stop? How long does a clean go take for patients after knee and hip operations? Does any patient feel rushed by the end message?

Said to the creator: The route is a straight line of three flower stops and the portal, with one pond-edge hazard, so there are no sharp turns for unsteady walkers. I set the engine time limit to 600 s so the session always ends at 10 minutes, even though the pitch said null; the patient sees no clock and the cut-off only shows the calm end line. The engine records run time, hazard hits and checkpoints per go for you; it does not rank players, since this is a solo calm game.

## Build plan

1. Genre: runner, solo, one walker at a time, no time limit: timeLimit null for the go. Session cut-off is 600 s for the whole session (creator's number), applied as the session end, not a per-run limit.
2. Floor: 4 x 3 m clinic room, mixed reality on Quest; only the floor changes to a garden. Usable area is x -1.4 to 1.4, z -0.9 to 0.9.
3. Checkpoints (3, straight line, z = 0): CP1 rose bed at x -1.20 (start beside it); CP2 wooden bench at x -0.35, with real chair just outside the play area; CP3 herb bed at x 0.50. Portal (garden gate) at x 1.35, z 0.
4. Leg spacing: start-to-CP1 is the approach; CP1 to CP2 0.85 m; CP2 to CP3 0.85 m; CP3 to portal 0.85 m. All legs are inside 0.81 to 3.33 m and the route is one straight line, so no sharp turns.
5. Hazard: one pond edge, circle centre x 0.08, z 0.50, radius 0.35 m. Edge clearance to CP2 is 0.31 m and to CP3 is 0.31 m (both at least 0.3 m). Hazard sits beside the lane; walking lane is 1.2 m wide, so the patient steps slightly to the side.
6. Hazard response: on hit, return to the previous checkpoint (the last stop reached). No penalty shown.
7. Rest stop: CP2 is the only rest stop; its label invites a pause; helper offers rest there. It is mid-route, not the first stop. The label may say rest only at CP2 because a real chair sits beside it.
8. Intro card: 3 sentences exactly as the approved prototype: 'A quiet garden is open this morning. Walk slowly along the path from bed to bed. Rest whenever you like.' Shown for about 10 s, then helper stands beside patient.
9. Labels (engine shows each for about 2 s on arrival, with a tone): CP1 'Reach the rose bed'; CP2 'Rest by the garden bench'; CP3 'Find the herb bed'; portal 'Enter the garden gate'.
10. Rules card (player reads): 'Walk along the path to each flower stop, in order. If you step on the pond edge, you return to the last stop. Take your time. Rest by the bench whenever you like.'
11. Scoring: engine counts 100 per checkpoint, minus 25 per hazard hit, plus portal bonus. Nothing about points, score, bonus, ranking or leaderboard is shown to the player in goal, rules, HUD or story.
12. Clinician view: per go, show run time, hazard hits, checkpoints reached. No ranking. Week-to-week trend is a clinician-side record only.
13. Turn and go flow: one go is one walk from CP1 to the portal. After the portal, the helper may start another go from CP1. No clock is shown during a go.
14. Portal end: calm line 'You have reached the garden gate. Rest here for as long as you like.' Stay on this card until the helper moves on.
15. Session cut-off at 600 s: show 'Well done today. Let's sit down now.' with helper beside patient. Applies mid-course.
16. Clean-run estimate: about 3.4 m total route at 0.5 to 1 m/s is under a minute. Do not stretch any timeline over it.
17. Layout check: all stops within x -1.4 to 1.4 and z -0.9 to 0.9; no stop in a corner; helper space kept beside the route.
18. Sound: short built-in tones only; no voice or music is designed.
19. Playtest questions to keep in the build notes for the creator: pond edge readability, chair reach from CP2, clean-go time for knee and hip patients, rushed-feeling at the end message.

Said to the creator: The build keeps your three-checkpoint straight route, with the bench stop as the only rest stop and the pond edge as the one hazard. Nothing the patient reads mentions points, score or ranking, and the clinician view shows run time, hazard hits and checkpoints reached per go. The 600 s cut-off ends the session, not each walk, so a single walk has no time limit and no clock.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":1,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a straight line of stops for a calm walk: rv-unsteady-fewer-turns; Rest stop placed in the middle of the route with a real chair beside it: rv-seniors-rest-prompt; No battle option because the floor is too small for comfortable combat: gn-battle-mr-space-min; No time limit on individual runs, no score shown to the player: cs-solo-relaxation; Stops spaced within engine limits for the 4 x 3 m floor: none; Tactics option listed as puzzle alternative with slow beat: cs-seniors-centre; Calm garden theme with soft studio or morning lighting: sp-light-preset-by-venue

**Prototype:** Straight line route with three stops and no sharp turns for an unsteady walker: rv-unsteady-fewer-turns; Stop spacing of 0.85 m and portal leg inside the engine range: limit: runner spacing; Bench stop mid-route with a real chair beside it outside the area, offered by the helper, label says rest only there: rv-seniors-rest-prompt; Labels use arrival verbs (reach, rest, find, enter) and no hand or speech verbs: st-label-safe-verbs; Invitation-style garden labels and soft morning light: pu-calm-tour-route; Solo play with no leaderboard, no visible score or countdown: cs-solo-relaxation; Calm time-out line and kind end message on the last card, with the helper walking the patient out: rv-race-not-finished; Single hazard placed off the walking line to keep the walk gentle: none; Intro card story of three sentences, no NPC dialogue: cs-npc-dialogue-wish

**Build:** Runner genre, three checkpoints in a straight line, 0.85 m legs, no sharp turns: rv-unsteady-fewer-turns; gn-runner-checkpoints-by-size; engine limits; Checkpoint count of 3 on the 4 x 3 m floor: gn-runner-checkpoints-by-size; Rest stop at CP2 (mid-route) with a real chair outside the area, label says rest only there: rv-seniors-rest-prompt; timeLimit null for each go; 600 s applied as session cut-off, not per-run limit: cs-time-limit-range; Story on intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Hazard circle at x 0.08, z 0.50, radius 0.35, keeping 0.3 m clearance from stops: engine limits; Hazard returns player to previous checkpoint; no penalty shown: none; Calm end line at portal and session cut-off message; no score or ranking shown: none; Scoring (100 per checkpoint, minus 25 per hit, portal bonus) kept silent; clinician view shows run time, hits, checkpoints: none; Solo play, one walker at a time: none
