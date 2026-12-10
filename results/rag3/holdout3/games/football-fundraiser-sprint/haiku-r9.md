## Options

### 1. Quick Club Dash
- **Genre:** runner
- **Pitch:** A PC runner through a green and gold football-club course: 6 checkpoints as training cones, hazards as swinging ball-machine arms, ending at the club portal. Each go is one solo run.
- **Core loop:** Walk the ordered cones with WASD, dodge hazard circles (each hit sends you back and costs 25 points), reach the portal. Score is 100 per cone plus 300 and a time bonus on finish, posted to the live leaderboard.
- **Why it fits:** Matches 'race through a course' and the dribbling feel. Keyboard fits a laptop under a gazebo. Solo, one at a time, with a shared leaderboard that suits the queue. Checkpoints run about 41 s or less, so the 90 s cutoff mostly stops only stuck players, which is noted below.

### 2. Penalty Shootout Tactics
- **Genre:** tactics
- **Pitch:** A 6 x 8 board puzzle where the player's piece collects targets as if chasing a ball past defenders, with green and gold guards sweeping lines on a beat.
- **Core loop:** Click squares with the mouse to capture 2 to 6 targets in order while guards move every 1.5 to 3.5 s. Each hit adds 5 s; the leaderboard ranks by boards cleared, then by time.
- **Why it fits:** Uses mouse input, so it works on a laptop. Boards are the same for everyone, so players compare lines. Has no 90 s cutoff, which conflicts with the brief's wish for a cutoff and is flagged below.

### 3. Sword Keeper Chapter Run
- **Genre:** battle
- **Pitch:** A short battle through three robot-factory chapters of grunts and shields, ending at a crowned boss. Reach the boss and clear it before the 90 s cap.
- **Core loop:** Melee with WASD and mouse, combo hits for 4 damage. Clear enemies per chapter, then take on the boss, which needs at least 12 s of clean hits and usually several times that.
- **Why it fits:** Gives the most action feeling. It breaks the assumption that a race is the only form: it is a fight, and it is included to test that assumption. It is not the pick because it is not a race and the boss would rarely finish in 90 s.

Ruled out: none (All three genres fit PC use; none is excluded by the brief.)

## Pick

**Quick Club Dash.** The brief asks for a race through a course with a fastest-time leaderboard and a 90 s cutoff, and a runner is the only genre that makes that the core. A runner also fits a laptop and a keyboard, and the winning rule (fastest finish) maps directly onto the score. Option 2 was rejected because it removes the time cutoff and the time race; option 3 was rejected because it is not a race.

Said to the creator: A 90 s cutoff will not decide much: the longest course takes about 41 s to run cleanly, so most runs will finish before the cut. I kept your 90 s in the plan. If you want the cutoff to matter, a turn of about 40 s or a decision by score alone would fit better; only you can change the number. The fastest-finish rule stays as you described.

## Prototype decisions

## Quick Club Dash: prototype plan

**Plan numbers:** 6 checkpoints (units 6 is the count of checkpoints plus portal, see note below), 6 hazard circles, 90 s cutoff per go, solo play, 1 player at a time.

### 1. Look
- PC, laptop keyboard (WASD), daylight-friendly.
- Green and gold club colours: pitch-green ground, gold cones as checkpoints, gold-and-green portal as the club gate.
- Hazards are swinging ball-machine arms with a clear circular danger zone, drawn in white and red so they read in sunshine.
- Bright, flat lighting; no dark neon, so the picture is not washed out under the gazebo.
- No text in the scene itself; score and timer are interface.

### 2. Story beats
- Opening card: a short line about training for the new kits, then the first cone.
- Checkpoint labels use arrival verbs only, for example "Reach the first cone", "Pass the gold cone", "Visit the ball machine", "Enter the club gate".
- Best moment (the view across the pitch at checkpoint 4) sits by two thirds of the route, so slower players still see it.
- Final card: the portal, then the score and a time.

### 3. Flow (about 41 s clean run, 90 s cutoff)
- 0:00 opening card and first view.
- 0:08 checkpoint 1, an easy straight.
- 0:20 first hazard pair.
- 0:30 checkpoint 3.
- 0:45 checkpoint 4, the best view.
- 1:00 tight zig-zag of hazards.
- 1:15 checkpoint 6, the last cone.
- 1:20 portal and score (clean run finishes well before 90 s).
- 1:30 cutoff: a go still running ends here, the score reached counts.

### 4. Rules the player reads
- Walk the cones in order with WASD.
- Touching a hazard circle sends you back to the last cone and costs 25 points.
- Reach the portal to finish.
- Each go lasts 90 seconds. If you run out of time, the score you reached counts on the board.

### 5. Scoring
- 100 per cone reached.
- minus 25 per hazard hit.
- +300 and a time bonus at the portal.
- Live leaderboard shows the finish time for finishers and the score for time-outs.
- Winner: fastest finish. Ties go to whoever reached the finish first.

### 6. What happens at the end
- Finishers see the time and the leaderboard position.
- Time-outs see a kind line such as "Great effort, you reached cone 4. Try again."
- The helper walks the player out of the gazebo queue area.

### 7. Playtest questions
- Do children under 8 reach the portal in one go?
- Is the hazard pair at 0:20 fair in bright sunshine?
- Does the cone label show long enough to read in two seconds?
- Does the queue move at about one go every 90 seconds?
- Do time-out players still feel the route was worth playing?

Said to the creator: The course takes about 41 seconds to run cleanly at most, so the 90 second cutoff will rarely decide a run; most players will finish, and the time will decide the winner. I kept your 90 second cutoff and built the score-at-time-out rule so slow players still get a result. If you want a shorter go, a turn of about 40 seconds is the most that fits; only you can change the number. Ties go to whoever reached the finish first, and the winner is the fastest finish.

## Build plan

1. Genre: runner, PC keyboard (WASD), solo, 1 player at once.
2. Units: 6 checkpoints (6 cones) plus the portal, route spacing 2.5 to 9 m, longest route is 99 m; keep this route at about 6 checkpoints and 6 hazard circles, radius about 0.8 m each.
3. Time limit: 90 s per go, set as the engine time limit (within runner limits, 90 s is not 'minutes'); a clean run takes about 41 s or less, so the cutoff mainly stops stuck players.
4. Scoring as built by engine: +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the portal.
5. Winner: fastest finish on the leaderboard at 4pm; ties go to whoever finished first. Time-outs show score reached on the board, not a time.
6. Rules (3 to 5 short lines, matching engine): 'Walk the cones in order.' 'Red circles send you back to the last cone and cost 25 points.' 'Reach the club gate to finish.' 'Each go lasts 90 seconds; the score you reached counts if time runs out.'
7. Look: pitch-green ground, gold cones as checkpoints, gold-and-green portal as the club gate, hazards as swinging ball-machine arms with white and red danger circles, bright flat lighting, no text in the scene.
8. Checkpoint labels (shown about 2 s, arrival verbs only): 'Reach the first cone', 'Pass the gold cone', 'Visit the ball machine', 'Enter the club gate' style labels; keep each under about 4 words.
9. Opening card: a short line about training for the new kits, then the first cone.
10. Flow: checkpoint 1 at about 8 s, first hazard pair about 20 s, checkpoint 3 about 30 s, checkpoint 4 (best view across the pitch) about 45 s, so it sits by two thirds of the route, tight zig-zag hazards about 60 s, checkpoint 6 about 75 s, portal and score about 80 s.
11. Time-out ending: score and cone reached shown on the board, kind line such as 'Great effort, you reached cone 4. Try again.', helper walks the player out of the queue area.
12. Playtest checks: under-8 finish rate, fairness of the 20 s hazard pair in sunshine, label legibility in 2 s, queue pace of about one go per 90 s.
13. Fairness note for the creator: a clean run takes about 41 s, so the 90 s cutoff will rarely decide the winner; the leaderboard ranks finishers by time and time-outs by score.

Said to the creator: The course is built as a keyboard runner with 6 cones, 6 hazard circles and the club gate. Each go is cut off at 90 seconds, as you asked. A clean run takes about 41 seconds on PC, so most players will finish before the cutoff, and the cutoff mainly stops stuck players. Time-outs keep the score they reached on the board, and finishers are ranked by time, with ties going to whoever finished first. If you would like the cutoff to matter more, a turn of about 40 seconds or a score-based winner are both possible; tell me which you prefer.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":6,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Genre choice: runner for a timed course race on a keyboard: cs-pc-gamers; Three genres offered with distinct goal structures and ways of playing: rv-options-list-more-than-you-keep; Solo race on own copy with shared live leaderboard for the queue: th-keep-versus-rounds-short-symmetric-and; Tactics option uses same boards for every player and time-based ranking: gn-turn-taking-tactics-time-trial; Robot-factory theme for the battle option: cu-robots; Battle option kept as a rule-breaking test, not picked: rv-options-list-more-than-you-keep; Leaderboard as the social hook; spectators cheer and watch the board: th-mda-fellowship; Runner course 4 to 10 checkpoints, 2.5 to 9 m apart, about 41 s clean run: none; Turn length left at 90 s and explained, not silently changed: none; Tactics beat chosen within 1.5 to 3.5 s range: none; Battle boss timing at least 12 s of clean hits: none

**Prototype:** Walk cones in order with WASD, hazards send player back for 25 points: none; Score at time-out counts and shows on the leaderboard, with a kind last line: rv-race-not-finished; Best moment placed by two thirds of the route: rv-race-not-finished; Tie-break is who reached the finish first; winner is fastest finish: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs such as reach, pass, visit, enter: st-label-safe-verbs; Bright flat daylight palette, no dark neon: pt-high-contrast-neon-versus-palette; Turn of 90 s kept as creator asked; shorter turn offered in reply: limit: PC longest course about 41 s clean; Hazard arms read as ball-machine arms, not robots: none; Flow timing of checkpoints about 20 s apart with a best view at checkpoint 4: pt-flow-runner-2min

**Build:** Runner genre on PC with WASD, solo, 1 player at once: none; 6 checkpoints and 6 hazards kept within engine route length (99 m max) and spacing: Engine limits: runner on PC; 90 s time limit kept, within runner timing; explained that cutoff rarely decides: Facts of this brief; Engine limits: runner on PC; Scoring +100/-25/+300 with time bonus, 3-5 rules matching the engine: [gn-runner-scoring]; Time-out ending: score counts on board, kind line, helper walks player out: [rv-race-not-finished]; Best moment (checkpoint 4 view) placed about two thirds along the route: [rv-race-not-finished]; Tie-break by first finisher and score shown for time-outs; winner decided by finish time: [rv-furthest-at-cutoff]; Robot-free ball-machine theme, bright daylight visuals, no laser effects: [cu-robots]; Labels short and shown about 2 s, no scene text, no audio design: Engine limits: runner
