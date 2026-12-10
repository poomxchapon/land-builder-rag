## Options

### 1. Stepping Trail
- **Genre:** runner
- **Pitch:** The patient walks a clear-floor path of numbered checkpoints in order. Soft hazard zones mark areas to step around and send them back to the last checkpoint. A portal at the end signals completion.
- **Core loop:** Step to the next checkpoint, avoid hazard circles, reach the portal. Session auto-stops at five minutes; each run's time is saved per patient.
- **Why it fits:** Runner is built for walking through ordered checkpoints in mixed reality on a real floor, which matches the 3 by 4 metre room and the sequencing goal. Returning to the last checkpoint keeps the pace unhurried, and the portal gives a clear sense of finishing.

### 2. Sword Chapters
- **Genre:** battle
- **Pitch:** A sword fight against one fixed boss across chapters.
- **Core loop:** Swing, block, and strike a boss in timed exchanges.
- **Why it fits:** Battle centres on combat and a fixed boss, which requires fast reactive swings and does not train stepping to targets on the floor. It would also likely feel rushed for the patients.

### 3. Beat Guard Puzzle
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 by 8 board where guards move on a beat.
- **Core loop:** Plan piece moves around guards that step on a rhythm.
- **Why it fits:** Tactics is a seated or board-based puzzle. It does not use whole-body stepping on a floor, so it would not practise the rehab movement and does not fit the mixed-reality setup.

Ruled out: battle (Requires fast combat swings that conflict with the encouraged, never-rushed feeling and do not train stepping.); tactics (Board-based puzzle with no whole-body floor movement, so it cannot practise the target stepping the rehab needs.)

## Pick

**Stepping Trail.** Stepping Trail is the only option that uses runner's real-floor mixed reality and sequential checkpoints to train stepping to targets. Its hazard zones and portal map directly onto the pitch, and it can be capped at five minutes with per-patient times recorded.

Said to the creator: Going with the runner genre as a Stepping Trail on your treatment room floor. Your 3 by 4 metre space and the Quest mixed-reality setup fit this well. Plan to keep sessions to five minutes with a hard stop, and each patient's completion time will be saved so you can track week-to-week change. Check that the floor is clear and non-slip, and keep a spotter with the patient during play as you described. Please confirm the hazard zones and checkpoint spacing are sized for your patients' safe reach before the first session.

## Prototype decisions

# Stepping Trail: Prototype Decisions

1. **Look**
   - Clear, high-contrast checkpoints on the floor: numbered discs, 1 to 8, placed along a winding path that fits inside the 3 by 4 metre room.
   - Hazard zones are soft, muted circles in a calm colour (for example pale amber), clearly distinct from checkpoints. No flashing, no strobing, no sudden sounds.
   - The portal at the end is a gentle glowing arch, shown only after the last checkpoint.
   - Mixed reality passthrough stays on so the patient always sees the room and the clinician.

2. **Story beats**
   - Light framing only: the patient is guiding a traveller along a trail of lanterns to a home at the end.
   - Beat 1: Trail begins, first lantern lights up at checkpoint 1.
   - Beat 2: Each checkpoint reached lights the next lantern with a soft chime.
   - Beat 3: Portal opens at the end with a warm message: "You made it along the whole trail."
   - No failure story. Returning to a checkpoint is framed as "resting at the last lantern."

3. **The flow, with times**
   - 0:00 to 0:20: Intro card and a short calibration prompt. Clinician confirms floor is clear.
   - 0:20 to 0:30: Tutorial. Checkpoint 1 lights; patient steps to it. Hazard circle shown once, with a gentle reset if stepped on.
   - 0:30 to 4:30: Main run. Patient walks checkpoints 1 to 8 in order. Hazards send them back to the last checkpoint with a calm pause of about 3 seconds.
   - 4:30 to 5:00: Session wraps up. If the portal is not yet reached, the run ends at the last checkpoint reached.
   - 5:00: Hard stop. The session ends immediately even mid-path.

4. **Rules the player reads**
   - "Step to the next lit lantern, in order."
   - "Step around the soft circles. If you step on one, you rest at the last lantern."
   - "Take your time. There is no rush."
   - "Stop whenever you feel tired. Your clinician will end the session."

5. **Scoring**
   - Primary measure: time to reach the portal (or furthest checkpoint if not reached), recorded per patient per run.
   - Secondary counts, saved per run: checkpoints reached, number of hazard resets.
   - No leaderboard. No comparison between patients.
   - Scores show only as personal progress against the patient's own previous runs.

6. **What happens at the end**
   - Portal reached: celebration card, a gentle chime, and a summary of time and checkpoints reached. The clinician sees the saved record.
   - Time limit hit: session stops at 5:00 with a calm "Well done for trying today" message. Progress so far is saved.
   - No game-over screen with failure wording.

7. **Playtest questions**
   - Does the patient feel encouraged and capable, rather than rushed?
   - Is the five-minute cap felt as natural, or does it feel abrupt?
   - Are the hazard circles clear enough to avoid without needing to look down for long?
   - Does the 3 second reset pause feel fair?
   - Is the lantern path comfortable within 3 by 4 metres for a range of mobility levels?
   - Does the clinician find the saved time and count data useful week to week?
   - Does the patient need a seated option, or a shorter path for lower stamina?

Said to the creator: I've written the Stepping Trail prototype as a runner with 8 ordered checkpoints, 4 soft hazard circles, and a hard 5-minute session cap that stops even mid-path. Each run saves its time and checkpoint count per patient, with no leaderboard or comparisons. Playtest questions are listed at the end, including fatigue, hazard clarity, and whether a seated or shorter path is needed.

## Build plan

1. Genre: runner, 1 player, MR passthrough on for Quest, PC keyboard fallback for testing.
2. Floor: fit the path inside a 3 m by 4 m area. Keep all checkpoints and hazards at least 0.5 m from the room edge.
3. Checkpoints: create 8 numbered lantern discs (1 to 8) placed along a winding path, in order. Use high-contrast colours and a clear gap between each disc.
4. Hazards: create exactly 4 soft muted circles in pale amber. Place them between checkpoints so the patient must step around them. No flashing, strobing, or sudden sounds.
5. Portal: create one gentle glowing arch at the end, hidden until checkpoint 8 is reached.
6. Checkpoint logic: only the next lit lantern is active. Reaching it lights it and plays a soft chime.
7. Hazard logic: stepping on a hazard returns the player to the last checkpoint reached, with a calm pause of 3 seconds. Increment the hazard reset counter.
8. Timer: set a session limit of 300 seconds. At 300 seconds, end the session immediately, even mid-path, and show the message "Well done for trying today".
9. Wrap-up window: from 270 to 300 seconds, if the portal is not reached, end the run at the last checkpoint reached.
10. Intro: show an intro card and a calibration prompt, with a clinician confirmation that the floor is clear before the run starts.
11. Tutorial: light checkpoint 1 and show one hazard circle once. Reset gently if stepped on.
12. Rules text shown to the player: "Step to the next lit lantern, in order." / "Step around the soft circles. If you step on one, you rest at the last lantern." / "Take your time. There is no rush." / "Stop whenever you feel tired. Your clinician will end the session."
13. Completion: on portal reached, show a celebration card with the message "You made it along the whole trail.", a gentle chime, and a summary of time and checkpoints reached.
14. Data to save per run, keyed to the patient: time to portal (or furthest checkpoint if not reached), checkpoints reached, hazard resets, and the run timestamp.
15. Progress view: show only the patient's own run history for comparison. No leaderboard and no cross-patient comparison.
16. Audio: use soft chimes only. No sudden or loud sounds.
17. Accessibility: keep hazard circles large and clearly distinct from checkpoints. Keep the path comfortable within the floor area for varied mobility levels.
18. Failure wording: do not include any game-over screen or failure text.
19. Testing: verify the 300-second hard stop, the 3-second reset pause, the 270 to 300 second wrap-up, and that data saves on every exit path.
20. Future option (not in this build): a seated mode and a shorter path for lower stamina, noted for playtesting.

Said to the creator: The build plan for Stepping Trail is ready. It covers 8 lantern checkpoints, 4 soft hazard circles, a portal shown after checkpoint 8, a 5-minute hard stop, a 3-second reset pause, and per-patient saved time and counts with no leaderboard. Next I can start building it.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":4,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
