## Options

### 1. Gauntlet Run
- **Genre:** runner
- **Pitch:** A checkpoint route through a tightly designed course of hazard circles that knock the player back to the last checkpoint, ending at an exit portal. Hazards are placed to create visible shortcuts that skilled players can exploit and novices must learn to avoid.
- **Core loop:** Read the route, execute a clean run through checkpoints, take a hazard knockback only when a mistake is made, adjust the line, and retry to shave hundredths off the time.
- **Why it fits:** Matches the exact request: keyboard-only PC play, a clean-time leaderboard with hundredth-second resolution, ordered checkpoints, brutal hazard zones, and shortcut-rich layouts that reward perfect routes. Mixed reality is optional and not needed for the lab setup.

### 2. Chapter Duel
- **Genre:** battle
- **Pitch:** A chaptered sword fight against one fixed boss, where each chapter tests timing and reads.
- **Core loop:** Observe boss patterns, block or strike at the right moment, and advance chapters.
- **Why it fits:** Competitive, but it does not center on route optimization, shortcuts, or hazard-based knockback, and a single fixed boss gives less variety for a tournament of routes.

### 3. Beat Guards
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 board where guards move on a beat and the player must reach a goal.
- **Core loop:** Plan moves against guard timing, solve the puzzle, and minimize moves or time.
- **Why it fits:** Rewards precision and planning, but the request is about a fast physical-style route through hazards and a timed run, which this genre does not deliver.

Ruled out: battle (Centers on a single fixed boss fight and sword combat rather than a route with checkpoints, hazards, and shortcuts for speedrunning.); tactics (Turn-based-style chess puzzle on a small board does not match a timed route with hazard zones and a leaderboard of fastest clean runs.)

## Pick

**Gauntlet Run.** The runner genre is the only option that directly delivers the requested route through ordered checkpoints, knockback hazard zones, shortcuts, a portal finish, and a shared fastest-clean-time leaderboard. It also suits keyboard PCs and streaming of top runs.

Said to the creator: Going with the runner genre, the Gauntlet Run concept: ordered checkpoints, hazard circles that knock players back, shortcut-friendly hazard placement, and an exit portal, timed to the hundredth of a second on the shared leaderboard. It runs on the keyboard PCs in the lab, and the top runs can be streamed. Mixed reality is available later but is not needed for this event.

## Prototype decisions

# Gauntlet Run: Prototype Decisions

1. **Look**
   - Genre: runner. Keyboard-only PC, one player at the controls, with rivals on their own copies and a shared leaderboard.
   - Visual style: high-contrast course on a dark floor. Checkpoints are bright rings, hazard circles are red and pulse before they are active, and the exit portal is a cyan ring.
   - Clear shortcut lanes are marked with faint floor stripes so skilled players can read them and novices can learn them.

2. **Story beats**
   - Minimal framing: a single line on the start screen, "Read the route. Earn every hundredth."
   - No cutscenes. The course itself is the story.

3. **The flow, with times**
   - Start timer at 0.00 s when the first movement key is pressed.
   - Checkpoint 1 through checkpoint 6 are ordered. Each checkpoint is passed only in sequence.
   - Hazard circles knock the player back to the last checkpoint (about 0.5 s recovery before control returns).
   - Exit portal ends the run. Final time is displayed to the hundredth of a second.
   - Reset to start is instant on R.

4. **Rules the player reads**
   - Touch a red hazard circle: knocked back to the last checkpoint.
   - Checkpoints must be taken in order.
   - Only the clean time counts. Any knockback is recorded on the run.
   - Reach the portal to finish.

5. **Scoring**
   - Leaderboard ranks by clean finish time, to 0.01 s.
   - Ties broken by fewer knockbacks, then earlier finish timestamp.
   - Runs with zero knockbacks are flagged as clean.

6. **What happens at the end**
   - Portal triggers a results screen showing time, knockback count, and rank on the shared board.
   - Top runs are available for replay and for the society stream.

7. **Playtest questions**
   - Do novices find the shortcut lanes within three attempts?
   - Does the 0.5 s recovery feel fair or punishing?
   - Are the hazard timings readable enough that every knockback feels like the player's own mistake?
   - Do hundredth-second differences feel meaningful on the leaderboard?

**Plan numbers:** 6 checkpoints (units), 14 hazard circles, no time limit, no turn limit, 1 player at once per copy.

Said to the creator: Prototype plan is ready for Gauntlet Run: a 6-checkpoint runner course with 14 hazard circles, no time or turn limit, and one player per copy. It ends at an exit portal with hundredth-second times on a shared leaderboard, and includes playtest questions to check the shortcut lanes and knockback feel.

## Build plan

# Gauntlet Run: Build Plan

1. **Genre and device:** runner, keyboard-only PC, one player at the controls per copy.
2. **Units (checkpoints):** 6, ordered CP1 through CP6, each passed only in sequence.
3. **Hazard circles:** 14 red circles, each pulses before becoming active, each knocks the player back to the last checkpoint.
4. **Knockback recovery:** 0.5 s before control returns.
5. **Exit portal:** 1, cyan ring, ends the run and shows the results screen.
6. **Timer:** starts at 0.00 s on the first movement key press; displayed to 0.01 s.
7. **Time limit:** none (null).
8. **Turn limit:** none (null).
9. **Players at once per copy:** 1.
10. **Reset:** instant on R.
11. **Visual style:** high-contrast course on a dark floor; checkpoints as bright rings; hazards in red; portal in cyan.
12. **Shortcut lanes:** marked with faint floor stripes, placed so skilled players can exploit them and novices can learn to avoid hazards.
13. **Start screen line:** "Read the route. Earn every hundredth."
14. **Cutscenes:** none.
15. **Scoring:** rank by clean finish time to 0.01 s. Ties broken by fewer knockbacks, then earlier finish timestamp. Runs with zero knockbacks are flagged clean.
16. **Results screen:** time, knockback count, rank on shared board; top runs available for replay and stream.
17. **Multiplayer:** each copy runs separately with a shared leaderboard.
18. **Mixed reality:** not included.

Said to the creator: The build plan for Gauntlet Run is set: a 6-checkpoint keyboard-only runner with 14 hazard circles, a 0.5 s knockback recovery, a cyan exit portal, and a hundredth-second leaderboard with clean-run flags. No time or turn limits, one player per copy.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":14,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
