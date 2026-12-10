## Options

### 1. Fete Dash: Lap of Honour
- **Genre:** runner
- **Pitch:** A short walking course through a green-and-gold stadium-style track with 6 checkpoints, each a ball-dribbling gate, and hazard circles (defenders) that send the player back a few steps.
- **Core loop:** Walk the course in order, touch each checkpoint for points, dodge hazard circles, reach the portal; the fastest clean finish tops the leaderboard.
- **Why it fits:** Runner is the only genre that gives a clear fastest-time race, which matches the signed-ball prize. The 90 s cutoff is kept but a clean run of any course is about 20 to 30 s, so the score and time bonus decide the winner. Dribbling-past-defenders feeling maps to hazard circles.

### 2. Penalty Shootout Gauntlet
- **Genre:** battle
- **Pitch:** A short battle in chapters where a green-and-gold striker fights off grunt defenders in a neon stadium, ending with a crowned warrior boss.
- **Core loop:** Sword attacks against waves of grunts and shields, then one boss fight; chapter clears add points and a speed bonus on a win.
- **Why it fits:** Battle suits sporty energy, but a fixed boss fight takes far longer than a 90 s queue slot allows for many players, and there is no clock that ends a run, so it breaks the quick-queue need. It is included to test the brief's assumption that quick and fast means a race.

### 3. Boots On: Ball Route Puzzle
- **Genre:** tactics
- **Pitch:** A chess-style puzzle where a green-and-gold knight collects 3 targets in order across 3 boards while guards sweep attacked squares every few seconds.
- **Core loop:** Plan moves so the piece captures each target in order without being hit by a guard, then clear the next board; the clock counts all boards and the leaderboard ranks by boards cleared, then time.
- **Why it fits:** Tactics gives a shared fixed set of boards for fair comparison and a clear time, but it asks for thought rather than speed, so it settles the word fast by ranking on boards cleared before time.

## Pick

**Fete Dash: Lap of Honour.** Runner is the only option whose main thing is a fast race to a finish line, which is what the fete needs for a quick queue and a fastest-time prize. Its 90 s cutoff will rarely decide a run, so the score and finish time will.

Said to the creator: A clean run of any course in this game takes about 20 to 40 s, so the 90 s cutoff will almost never stop anyone. Keeping 90 s is fine, but a turn of about 40 s would make the queue move faster. Only you can change that number.

## Prototype decisions

## Fete Dash: Lap of Honour, prototype plan

1. **Look:** A green-and-gold stadium-style track, seen from the player's eye view walking down the course. Bright, simple shapes that read clearly in daylight. Palette: deep green turf, gold checkpoint gates, white lines, and a neutral grey for hazard circles marked as defenders. Keep UI minimal: score and timer only.

2. **Story beats:** A short intro card reads: "Walk the lap. Touch every gate. Keep away from the defenders." Checkpoint labels use arrival verbs only: "Reach the first gate", "Pass the wing", "Visit the corner flag", "Cross the centre line", "Find the keeper's post", "Ring the bell". No hand verbs, no speech, no sitting or jumping. The key moment, the centre-line gate with a crowd-style tone, sits at about two thirds of the route, so slower players still reach it.

3. **Flow (times from the route, plan.units = 6 checkpoints):** Intro card (about 3 s). Easy straight to checkpoint 1 (about 6 s walking). First pair of hazards (about 4 s). Checkpoint 2 with the best view. Tight zig-zag of hazards before checkpoint 4. Key moment at checkpoint 4, roughly two thirds of the route. Checkpoints 5 and 6, then the portal. A clean run of this course is about 25 s, well inside the 90 s turn, so the score and time bonus decide the winner.

4. **Rules the player reads:** Walk the course in order with the keys. Touch each gate for points. Keep out of the defender circles, which send you back a few steps. Reach the portal to finish. Each go stops at 90 seconds. If you do not reach the portal, your score at time-out still counts and shows on the leaderboard.

5. **Scoring:** +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. The winner is decided by score, with a time-bonus tie-break: the faster finish wins, and on an exact tie the first to finish wins.

6. **What happens at the end:** A finish shows the time, score and leaderboard position. A time-out shows a kind line such as "Great effort, you got to gate 4. Have another go!" and the score at that point is recorded. Helpers walk slow finishers out of the course.

7. **Playtest questions:** Can a seven-year-old reach the key moment within 90 s? Do the defender circles feel like dribbling past defenders? Is the 25-point hazard cost noticed without a number on screen? Does a clean run of about 25 s feel fast enough for a queue of 150 goes?

**Plan numbers:** units 6, hazards 6, time_limit_s 90, turn_limit_s null, players_at_once 1.

Said to the creator: The 90 s cutoff is kept as you asked. A clean run of this 6-checkpoint course takes about 25 s, so most players will finish and the cutoff will rarely decide the winner; the score and time bonus do. If you want the cutoff to matter more, I can set a shorter turn of about 40 s, or leave it as is. Ties go to the earlier finish, as you asked.

## Build plan

1. Genre: runner, PC keyboard, solo, 1 player at once.
2. Plan numbers: units 6, hazards 6, time_limit_s 90, turn_limit_s null, players_at_once 1.
3. Route: 6 checkpoints at 2.5 to 9 m spacing, total route at most 99 m, walked with the keys in order to the portal.
4. Checkpoint labels, in order: "Reach the first gate", "Pass the wing", "Visit the corner flag", "Cross the centre line", "Find the keeper's post", "Ring the bell". Arrival verbs only, no hand verbs, speech, sitting or jumping.
5. Key moment: the centre-line gate (checkpoint 4) sits at about two thirds of the route, with its crowd-style tone.
6. Hazards: 6 grey defender circles, about 0.8 m radius. Place 2 near the start, a tight zig-zag of hazards before checkpoint 4, and 1 after the key moment. Each hit costs 25 points and sends the player back a few steps.
7. Look: green turf, gold checkpoint gates, white lines, grey hazard circles, bright daylight-readable shapes. Minimal UI: score and timer only.
8. Intro card (about 3 s): "Walk the lap. Touch every gate. Keep away from the defenders."
9. Scoring: +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. Winner: highest score, tie-break by faster finish, then first to finish on an exact tie.
10. Rules (3 to 5 short lines): walk gates in order; touch each gate for points; defender circles send you back; reach the portal to finish; each go stops at 90 s and the score at time-out counts on the leaderboard.
11. Time-out ending: show the score reached and a kind line such as "Great effort, you got to gate 4. Have another go!". The helper walks slow finishers out.
12. Finish screen: time, score and leaderboard position.
13. Clean run is about 25 s, well inside the 90 s turn, so the score and time bonus decide the winner, not the cutoff.

Said to the creator: The game is a walking course on a laptop keyboard, as you described, with no jumping, climbing, fighting or shooting. A clean run of this 6-checkpoint course takes about 25 s, so almost everyone will finish inside the 90 s go; the cutoff will rarely decide the winner, and the score and time bonus will. If you want the cutoff to matter more, a turn of at most about 40 s would do it, but that shortens every go, so tell me if you want that change. Only you can change the 90 s number. Slow players who time out keep their score on the leaderboard, with a kind line and a helper to walk them out.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":6,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** Three genres chosen, each with a different goal structure and time setting, instead of one per genre by habit: rv-options-list-more-than-you-keep; Runner chosen as the fastest-time race that fits a quick queue on a laptop: gn-cross-pc-genres; Race on own copy with a leaderboard and a fixed same course for fairness: th-keep-versus-rounds-short-symmetric-and; Green-and-gold defenders as circles and checkpoints as ball gates for the sporty feel: none; Battle option kept only to test the quick-race assumption, not picked: rv-options-list-more-than-you-keep; Runner 90 s cutoff explained as not deciding the winner, with 40 s offered as an option: none; Six checkpoints and six hazard circles kept within runner limits (4 to 10 checkpoints, at most 12 hazards): none; Tactics option gives boards 3 with 3 targets and guard beats within 1.5 to 3.5 s: none

**Prototype:** Time-out keeps score and shows a kind line, helpers walk slow players out: rv-race-not-finished; Key moment placed at checkpoint 4, about two thirds along the route: rv-race-not-finished; Tie-break by time at the last checkpoint, score decides the winner: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs such as reach, pass, visit, cross, find, ring: st-label-safe-verbs; Green and gold palette for turf, gates and hazards: none; Clean run about 25 s, kept inside the 90 s cutoff: none

**Build:** Runner genre, PC keyboard, solo, 1 player at once: none; Plan numbers units 6, hazards 6, time_limit_s 90, turn_limit_s null: cs-time-limit-range; Route spacing and 99 m maximum route, hazard radius 0.8 m: none; Arrival-verb checkpoint labels and no hand verbs or speech: none; Key moment at checkpoint 4, about two thirds of the route: rv-race-not-finished; Hazard placement and 25-point hazard cost: gn-runner-scoring; Green and gold, grey defender circles, bright daylight-readable look: none; Score at time-out counts, kind time-out line, helper walks slow finishers out: rv-race-not-finished; Winner by score with time-bonus tie-break, first to finish on exact tie: rv-furthest-at-cutoff; Rules limited to 3 to 5 lines naming real score and gates: gn-runner-scoring; Robot or factory theme not used, daylight setting kept: cu-robots
