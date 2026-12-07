## Options

### 1. Stepping Stones Trail
- **Genre:** runner
- **Pitch:** Floor targets appear in a fixed order across the 3 x 5 m space. The patient steps onto each glowing stone in sequence, with longer strides scoring bonus progress, and reaches a doorway at the end.
- **Core loop:** Show the next target, the patient walks to it, the stone lights and the next one appears. Hazard spots near the path send them back a few steps as a gentle retry.
- **Why it fits:** The fixed order and target stepping match the clinical goal of rehearsing gait, and the runner genre already supports checkpoints, hazards and a portal ending within 10 minutes.

### 2. Turning Gates Walk
- **Genre:** runner
- **Pitch:** Checkpoints are placed so the patient must turn at set points, such as pivoting around a marker before continuing toward the next gate, with hazard circles along the route.
- **Core loop:** Reach a gate, complete a turn toward the marked side, then walk on to the next gate. Touching a hazard returns the patient to the last gate.
- **Why it fits:** Deliberate turning placements target the turning goal directly, and the runner format keeps the session calm and paced with a clear finish.

### 3. Parallel Bar Path Custom
- **Genre:** custom
- **Pitch:** A slower, clinician-paced route that uses the parallel bars as a visual landmark, with a mix of stepping targets and turns, short rest markers and a doorway finish.
- **Core loop:** Walk a short section, pass a rest marker to pause, then continue. The clinician can adjust the spacing between targets for each session.
- **Why it fits:** It fits the varying abilities week to week, but building a new custom genre adds work beyond the tool's three built-in games.

Ruled out: battle (A sword battle with a fixed boss adds combat and swinging motions that do not match gait rehabilitation and could add risk for unsteady patients.); tactics (Chess-piece guards moving on a beat on a 6 x 8 board do not reflect walking on a real floor and would not train stepping or turning.)

## Pick

**Turning Gates Walk.** Turning Gates Walk uses the runner structure the tool already supports and gives the turning and stride goals a direct place in the route, while keeping the session simple and encouraging. Clinician-set checkpoint spacing can handle the varying abilities.

Said to the creator: Before this goes to patients: Quest mixed reality with people relearning to walk needs a clinician within arm's reach at all times, a stop or pause option that is easy to reach, and no fast or sudden visual changes. Please check the clearance around the bars and the floor surface for trip hazards. Also, recording patient names in weekly time notes stores health information, so please confirm the clinic's privacy and data-handling rules first; using an anonymous ID or initials would reduce risk. Finally, the game's timing, hazard placement and spacing should be set by you, not by the default values, since abilities vary so much.

## Prototype decisions

# Turning Gates Walk: Prototype Decisions

1. **Look**
   - Mixed reality on Quest 3, with the parallel bars and the physiotherapist visible at all times.
   - Gates are soft, low-contrast markers on the floor (a thin ring with a direction arrow). Gates on the left and right are colour-coded only by arrow shape, so they remain readable for low-vision users.
   - Hazard spots are muted amber circles, clearly visible but not alarming.
   - Play area is 3 m x 5 m, with the parallel bars along one long side as a safe reference edge.

2. **Story beats**
   - No narrative. A single calm framing line at the start: "Walk to each gate and turn toward the arrow."
   - At the end, a short doorway message: "Well done. Today's walk is complete."

3. **The flow, with times**
   - 0:00 to 0:15: Intro panel. The therapist confirms the patient is ready and starts.
   - 0:15 to 9:30: Walking loop. The patient reaches gates in a fixed order, performs the marked turn at each turning gate, and avoids hazard spots.
   - 9:30 to 10:00: Final stretch. Remaining gates stay visible, and the session can end with a doorway.
   - At 10:00 the game pauses and shows "Well done." If the patient finishes early at the doorway, they may choose to walk again.

4. **The rules the player reads**
   - Walk to the highlighted gate in order.
   - At a turning gate, pivot toward the arrow before continuing.
   - Touching a hazard spot sends you back to the last gate, with a gentle "Try again" cue.
   - Being sent back is a small reset, never a penalty or a fail state.

5. **Scoring**
   - No winner and no competitive score.
   - The session logs: gates reached, turns completed, hazard resets, and total walking time. Patient names are entered by the therapist and stored only in the clinic's own records (not sent externally).
   - Weekly comparison is shown to the therapist as a simple time trend.

6. **What happens at the end**
   - Time up or doorway reached: pause, show "Well done," and display the session summary to the therapist.
   - Early finish: offer a repeat with one tap.

7. **Playtest questions**
   - Are gate distances comfortable for patients with a range of step lengths?
   - Does the turn cue read clearly at a glance from the bars?
   - Do hazard resets feel like a retry rather than a punishment?
   - Is 10 minutes the right length, or do patients tire earlier?
   - Is the turn-count logging useful for the weekly progress record?

**Plan numbers**
- Units (checkpoints/gates): 8
- Hazards: 5
- Time limit: 600 seconds (10 minutes)
- Turn limit: none (turns are counted, not timed)
- Players at once: 1

Said to the creator: I've written the prototype decisions for Turning Gates Walk: 8 gates, 5 hazard spots, a 10-minute session, one player at a time, and no turn time limit. Turns are counted rather than timed, and hazard resets are framed as a gentle retry. Patient names stay in your clinic's records only.

## Build plan

1. Genre: runner (PC keyboard or Quest 3 mixed reality on a real floor).
2. Play area: 3 m x 5 m, parallel bars along one long side as a safe reference edge.
3. Units (gates): 8 checkpoints, placed in a fixed order.
4. Turning gates: place a set of gates that require a pivot toward the arrow before continuing. Gates show a thin ring on the floor with a direction arrow; left and right are distinguished by arrow shape, not colour.
5. Hazards: 5 muted amber circles along the route. Touching one returns the player to the last gate.
6. Hazard reset cue: gentle "Try again" message, no penalty or fail state.
7. Time limit: 600 seconds (10 minutes). Turn limit: none (turns are counted, not timed).
8. Players at once: 1.
9. Intro panel (0:00 to 0:15): frame line "Walk to each gate and turn toward the arrow." Therapist confirms readiness and starts.
10. Walking loop (0:15 to 9:30): gates in fixed order, turn at marked gates, avoid hazards.
11. Final stretch (9:30 to 10:00): remaining gates stay visible; doorway ends the session.
12. Time up or doorway reached: pause and show "Well done. Today's walk is complete." Display session summary to therapist.
13. Early finish: offer one-tap repeat.
14. Session logs: gates reached, turns completed, hazard resets, total walking time.
15. Patient name: entered by therapist, stored only in clinic records, never sent externally.
16. Weekly trend: show therapist a simple time trend of sessions.
17. No winner, no leaderboard, no competitive score.
18. Playtest focus: gate distance comfort, turn cue readability from the bars, whether resets feel like retries, whether 10 minutes suits patients, usefulness of turn-count logging.

Said to the creator: The build plan is set: a 3 by 5 metre runner with 8 gates, 5 hazards, a 10-minute limit, and one player at a time. Turning gates use arrow shapes, hazards send the patient back to the last gate with a gentle retry cue, and the session ends with a summary for you.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":5,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
