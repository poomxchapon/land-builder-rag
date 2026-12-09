## Options

### 1. Potholes Run
- **Genre:** runner
- **Pitch:** A short walk along a street course of 8 checkpoints. Hazard circles read as potholes and opening car doors, and touching one sends you back to the last checkpoint.
- **Core loop:** Walk ordered checkpoints from start to portal with the keys, steer around 6 hazard circles, and try to finish fastest on a stopwatch with a 120 s cutoff.
- **Why it fits:** Keyboard-only walking suits a laptop counter. The 120 s cutoff keeps each try under 2 minutes, and the stopwatch gives a clear fastest time for the monthly list.

### 2. Car Door Gauntlet
- **Genre:** runner
- **Pitch:** A denser course of 10 checkpoints where the hazards cluster in the second half, so the first part is gentle and the end is cheeky.
- **Core loop:** Walk 10 checkpoints in order, dodging up to 12 hazard circles that are placed tighter near the end, and aim for the fastest finish within the 120 s limit.
- **Why it fits:** The authored ramp lets newcomers finish while experienced players chase a better time. It is more demanding but risks many resets that stretch the wait for the next person.

### 3. Three Laps Count
- **Genre:** runner
- **Pitch:** A loop that the player walks as many times as possible in 120 s, with the score counting checkpoints reached and hazards subtracted.
- **Core loop:** Walk the same checkpoints repeatedly, avoiding hazards, and see how many checkpoints you collect before the clock stops at 120 s.
- **Why it fits:** It breaks the assumption that the winner is decided by the fastest single finish, because it scores volume rather than time. It would change the monthly winner rule, so it is not recommended.

Ruled out: battle (The creator asked for dodging and getting to the finish, not a sword fight. Battle is melee with a fixed boss and does not match the speedy, cheeky dodging feel.); tactics (Tactics boards are played with the mouse on PC, and the creator said the laptop is keyboard only with no mouse needed.)

## Pick

**Potholes Run.** Potholes Run keeps the fastest-time winner the creator asked for, stays inside the 120 s limit, and fits keyboard-only play on a laptop. The 8 checkpoints with 6 hazards give a clean run of about 23 s, so newcomers can finish and try again within the waiting window.

Said to the creator: The winner will be decided by the fastest finishing time on the stopwatch, as you asked, with each try capped at 120 s. Because a clean run takes about 23 s, the cutoff will rarely end a run, so the time itself will decide the monthly list.

## Prototype decisions

# Potholes Run: prototype

## 1. Look
- Warm, flat-shaded street in late afternoon light, with a grey asphalt lane, a kerb line and a row of bike-shop style shopfronts.
- Hazard circles are drawn as dark pothole rings with a cracked rim, and as open car doors shown as bright red circles with a door-edge line.
- Checkpoints are small glowing street markers. The portal is a bright archway at the end of the street.
- Simple HUD: stopwatch at top left, hazard count at top right. No other text in the scene beyond the stopwatch and the score line.

## 2. Story beats
- Start card (shown before the first run): "The shop bell is ringing. Reach the end of the street before the bikes are ready."
- Checkpoint labels follow the street in order, using arrival verbs only:
  1. "Pass the bike rack."
  2. "Pass the coffee cart."
  3. "Cross the crosswalk."
  4. "Pass the bus stop."
  5. "Visit the flower stall."
  6. "Pass the parked van."
  7. "Cross the bridge."
  8. "Enter the last block."
- Portal label: "Enter the shop."

## 3. Flow with times (120 s cutoff)
- 0 to 8 s: open straight to checkpoint 1, no hazards.
- 8 to 30 s: checkpoints 1 to 2, first pair of hazards.
- 30 to 55 s: checkpoint 3, a stretch with a view and a pause in hazards.
- 55 to 90 s: checkpoints 4 to 6, the densest hazards, a tight zig-zag of car doors.
- 90 to 120 s: checkpoints 7 to 8 and the portal.
- At 120 s the run ends and resets for the next player.

## 4. Rules the player reads
- Walk with the keys in order through the 8 checkpoints to the portal.
- Touching a hazard circle sends you back to the last checkpoint you reached.
- The stopwatch runs from the start. A run ends at the portal or at 120 s.
- Leaving early resets the course for the next person.

## 5. Scoring (engine rule)
- +100 per checkpoint reached.
- -25 per hazard hit.
- At the portal: +300 for finishing plus a time bonus.
- The leaderboard lists finish times for the month. The fastest finish takes the monthly 10 percent service discount.

## 6. What happens at the end
- Finishing shows the time and score, then the top of the monthly list.
- A run that reaches 120 s without finishing shows the score and does not enter the fastest-time list.
- On the 1st of each month the list is wiped by the shop.

## 7. Playtest questions
- Does the 120 s cutoff feel fair for a first run by a customer who has never played?
- Are the car-door circles readable as a threat from a standing distance?
- Does the rest stretch between checkpoints 3 and 4 feel calm enough to breathe?
- Do customers try again after a reset, or leave?
- Is one hazard hit (-25) enough of a cost to make the time matter?

## Plan numbers
- 8 checkpoints, 6 hazard circles, 120 s time limit, 1 player at once.

Said to the creator: This is a walking course on the laptop, with keys only: you walk the 8 checkpoints in order and steer around the hazard circles, with no jumping or fighting. The engine ends a run at the portal or at 120 s, and the score is +100 per checkpoint, -25 per hazard hit, and +300 plus a time bonus at the finish. The monthly winner is the fastest finish, which the engine will show on the leaderboard. Because the course is about 41 s on a clean run, the 120 s cutoff only decides runs that get sent back several times.

## Build plan

1. Genre: runner, PC keyboard only (no Quest or real floor).
2. Plan: units 8, hazards 6, time_limit_s 120, turn_limit_s null, players_at_once 1.
3. Route: 8 ordered checkpoints, spacing 2.5 to 9 m, portal after checkpoint 8. Longest possible route here is 99 m; the planned route must stay inside that limit.
4. Keys: walk only (no jump, climb, sprint). Hazard circles send the player back to the last checkpoint reached.
5. Hazards: 6 circles, drawn as dark pothole rings with cracked rims and bright red open-car-door circles with a door-edge line. Radius about 0.8 m. Place the densest zig-zag of car doors between checkpoints 4 and 6 (55 to 90 s), and keep a hazard-free stretch between checkpoints 3 and 4 for breathing room.
6. Timeline: checkpoints 1 to 2 at 8 to 30 s with first pair of hazards; checkpoint 3 at 30 to 55 s with a view and few hazards; checkpoints 4 to 6 at 55 to 90 s with densest hazards; checkpoints 7 to 8 and portal at 90 to 120 s.
7. Key moment (the densest car-door zig-zag and the bridge view) sits before the last third of the route so slower players still meet it.
8. Scoring as engine: +100 per checkpoint, -25 per hazard hit, +300 and time bonus at portal. Leaderboard ranks finish times for the month; a run that hits 120 s without finishing shows its score and does not enter the fastest-time list.
9. Time-out: the run ends at 120 s and resets. The last card says how far the player got, in kind words, and the helper walks them out if needed.
10. Start card: "The shop bell is ringing. Reach the end of the street before the bikes are ready."
11. Checkpoint labels (arrival verbs only, shown about 2 s): "Pass the bike rack." / "Pass the coffee cart." / "Cross the crosswalk." / "Pass the bus stop." / "Visit the flower stall." / "Pass the parked van." / "Cross the bridge." / "Enter the last block." Portal label: "Enter the shop."
12. Look: warm flat-shaded late-afternoon street, grey asphalt lane, kerb line, bike-shop style shopfronts. Checkpoints as small glowing street markers; portal as bright archway. HUD: stopwatch top left, hazard count top right, plus the score line only.
13. Rules shown to player (3 to 5 short lines): walk the checkpoints in order to the portal; red circles and potholes send you back; leaving early resets the course; a run ends at the portal or at 120 s.
14. Audio: short built-in tones only; no music or voice.
15. Reset: when a run ends or the player leaves, the course resets for the next person.

Said to the creator: The course is built as a walking runner on the shop laptop with the keys, 8 checkpoints and 6 hazard circles, under a 120 s limit. One note: the longest possible course here takes about 41 s to walk cleanly, so the 120 s cutoff will rarely decide a run; the fastest finish will still decide the monthly winner. If you want the cutoff to bite, a turn of about 40 s or a score-based winner would do it, and only you can make that change. Finishing time still decides the monthly discount as you asked.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":8,"hazards":6,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Genre is runner, played with the keyboard on the laptop: none; Three options chosen to differ on genre goal, way of playing and time, with one assumption-breaking option not picked: rv-options-list-more-than-you-keep; Each try capped at 120 s and winner decided by fastest time: pu-busy-booth-two-minute-score-loop; Early checkpoints have fewer hazards so the first stretch is gentle for beginners: sp-untimed-practice-opening; Eight checkpoints with 6 hazard circles, spacing about 6 m: none; Solo play, one player at a time, with a 120 s cutoff from the brief: none; Route and hazard counts kept within engine limits (4 to 10 checkpoints, 2.5 to 9 m spacing, at most 12 hazards): none

**Prototype:** Walking course of 8 checkpoints and 6 hazard circles, keys only, one player at a time: cu-fit-runner-routes; Checkpoint labels use arrival verbs (pass, cross, visit, enter) and no hand or speech verbs: st-label-safe-verbs; Escape-style story is not used; the street is a calm errand: none; Flow: open start, first hazard pair, calm view stretch, densest zig-zag, then portal: pt-flow-runner-8min; Calm stretch placed between checkpoints 3 and 4 after the opening: pt-flow-runner-5min; Key art not produced in this step; look described as one frame of play with no text: cs-key-art-ui-text; Two-player race art is not used because the play mode is solo: pt-ka-two-player-race; Cutoff of 120 s set from the creator's brief and kept as the run limit: none

**Build:** Genre runner, PC keyboard, Quest not used: none; Plan numbers 8 units, 6 hazards, 120 s limit, null turn limit, 1 player: cs-time-limit-range; Time limit kept at 120 s with note that clean run is about 41 s: rv-furthest-at-cutoff; Time-out ends the run; score counts; kind last card; key moment before last third: rv-race-not-finished; Scoring +100, -25, +300 with time bonus, 3 to 5 rules: gn-runner-scoring; Hazard spacing, checkpoint spacing and route length limits: none
