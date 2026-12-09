## Options

### 1. Dribble Dash
- **Genre:** runner
- **Pitch:** A keyboard walk past defender cones on a green pitch in club green and gold. Touch 8 ball-marker checkpoints in order, dodge 10 defender circles that send you back, then reach the golden goal portal. Fastest finish wins the signed ball.
- **Core loop:** Steer with the keys to the next ball marker, weave round the defender circles, and get to the portal as fast as you can. The stopwatch runs and the finish time goes on the leaderboard. The 90 s cutoff is kept, and a go that does not finish posts no time.
- **Why it fits:** It is the only shape that can enforce the creator's 90 s cutoff and rank by finish time. It settles 'race' as a solo stopwatch run against the day's leaderboard. A course of 8 checkpoints at 6 m apart takes about 22 s clean, so the queue keeps moving, and bold flat colours stay readable in bright sun.

### 2. Set Piece Puzzle
- **Genre:** tactics
- **Pitch:** Play a chess piece across 3 pitch-themed boards, capturing targets in order while guards sweep on a beat. Use the mouse, one player at a time.
- **Core loop:** Click squares to capture the targets in order, avoid the guards' squares, and clear all 3 boards. The clock counts every board and each hit adds 5 s. The leaderboard ranks by boards cleared, then by time.
- **Why it fits:** It settles 'quick' as a thinking challenge instead of a reflex one, and every player gets the same boards so dads can compare lines. It cannot cut a go off at 90 s, because tactics has no time limit. Mouse play on a laptop is fine, but it fits football-style dribbling less well.

### 3. Cup Final Boss
- **Genre:** battle
- **Pitch:** A sword battle in 3 chapters against grunts, ending with a fixed crowned boss. Fastest clear wins.
- **Core loop:** Move with W A S D, aim with the mouse, and swing with left click. Clear each chapter's enemies, then beat the boss. The clock counts up and the result posts at the end.
- **Why it fits:** This is the option that tests the assumption that the game must be a race through a course. It settles 'fastest time' as the quickest boss kill. The boss alone needs at least 12 s of clean hits, and in practice a full 3-chapter go runs far longer than a fete queue allows. It also cannot enforce the 90 s cutoff, so it is not meant to be picked.

## Pick

**Dribble Dash.** The creator wants a fast, sporty dribbling race with a 90 s cutoff and a fastest-time winner, and only the runner supports a cutoff, a stopwatch and a time leaderboard. It is also short enough for about 150 goes.

Said to the creator: 1) I kept your 90 s cutoff, but the longest possible course takes only about 41 s to run cleanly, so almost everyone will finish before the cutoff and it will rarely decide anything. My plan is an 8-checkpoint course that takes about 22 s clean. If you want the cutoff to matter, I can set a limit of about 40 s, or you can decide the winner by score instead of time. Only you can change that number. 2) Scores and times come from the engine, so I cannot add a rule that gives ties to whoever got there first. Please check how the leaderboard orders equal times before 4pm.

## Prototype decisions

1. Look
- A flat green pitch with white line markings, bold gold ball markers for checkpoints, red-orange defender cones with a circle on the ground for hazards, and a gold goal portal. Club green and gold with strong flat colours and dark outlines, so it stays readable in bright sun on a laptop. No neon and no glow. Hazards are told apart by shape and a dark ring, not by colour alone.
- Key art prompt: a behind-the-player view of a small figure in a green kit weaving between orange cones on a bright pitch, a gold glowing goal portal ahead, low sun, no text, logos or interface.

2. Story beats
- Start: you are the new striker and the whistle is about to go.
- Eight ball markers in order. Labels use arrival verbs only, shown for about 2 s: 1 Reach the centre spot. 2 Enter the touchline. 3 Cross the halfway line. 4 Pass the corner flag. 5 See the crowd on the bench. 6 Reach the penalty spot. 7 Enter the box. 8 Cross the six-yard line.
- Best moment: the tight cone zig-zag between markers 5 and 6, which is two thirds of the way along, then the golden goal portal. Slow players still meet it.

3. Flow with times (9 legs of 6 m, 54 m, about 22 s clean at 2.4 m/s)
- 0 s: start card with the rules, then an easy straight to marker 1 with no hazards (about 2.5 s).
- Markers 1 to 3: the first pair of single cones, then cones in pairs (about 8 s).
- Marker 4 to 5: a wider gap with cones on both sides.
- Markers 5 to 6: the tight zig-zag, the hardest part (about 5 s clean).
- Marker 7 and 8, then the portal at about 22 s for a clean run. Most first-timers should take 30 to 50 s with a few hits.
- 90 s: the run is cut off.

4. Rules the player reads
- Use the keys to walk to the gold markers in order.
- Stay out of the orange cone circles. If you touch one you are sent back.
- Reach the golden goal to stop the clock. Your run is cut off at 90 seconds.
- If you do not reach the goal, no time goes on the leaderboard.

5. Scoring
- The engine score is 100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the portal. The fete winner is the fastest finish time on the leaderboard at 4pm. Ties go to whoever got the time first, so the helper keeps the order of goes.

6. The end
- Finish: a card with your time and the board position.
- Cut off at 90 s: a kind card saying how many markers you reached, for example Great effort, you reached marker 5! The helper walks the child out cheerfully. No time is posted, as the creator asked.

7. Playtest questions
- Do 6 year olds finish in under 90 s and understand the keys without help?
- Does the zig-zag between markers 5 and 6 split fast dads from slow kids without making kids give up?
- Can the gold and orange be seen at a glance on a laptop in direct sun?
- Does a go plus the handover stay near 2 minutes so the queue keeps moving?
- How many goes tie within a second?

Said to the creator: 1) The player walks to markers and steers around the cones, with no kicking, dribbling or tackling. The football feeling comes from the pitch, cones and colours, not from ball skills. 2) Your 90 s cutoff is kept, but a clean run of this course takes only about 22 s, and even the longest possible course takes about 41 s. So the cutoff will mostly catch only very slow or lost players, and the winner is decided by finish time, not the cutoff. If you want the cutoff to matter and the queue to move faster, you could choose a limit of about 40 s, or decide by score instead. Only you can change that number. Note the engine's score also subtracts 25 per hazard hit, so the fastest finisher may not have the highest score. I rank by finish time as you said.

## Build plan

1. Genre runner, PC with keyboard, solo, 1 player at once. Theme: green pitch, club green and gold, flat bold colours, dark outlines, no glow.
2. Plan numbers: units 8, hazards 10, time_limit_s 90, turn_limit_s null, players_at_once 1.
3. Route: 9 legs of 6 m each (start to marker 1, between markers, marker 8 to portal), 54 m total, about 22.5 s clean at 2.4 m/s. All spacing is inside the 2.5 to 9 m limit.
4. Checkpoints (gold ball markers, arrival labels about 2 s): 1 Reach the centre spot. 2 Enter the touchline. 3 Cross the halfway line. 4 Pass the corner flag. 5 See the crowd on the bench. 6 Reach the penalty spot. 7 Enter the box. 8 Cross the six-yard line. Then the golden goal portal.
5. Hazards, 10 orange cone circles of about 0.8 m radius with a dark ring and cone shape (not colour alone): leg 1 = 0, leg 2 = 1, leg 3 = 2 (pair), leg 4 = 1, leg 5 = 2 (wide gap, one each side), leg 6 = 3 (tight zig-zag between markers 5 and 6, the hardest part), leg 7 = 1, legs 8 and 9 = 0.
6. Best moment: the zig-zag ends at marker 6, which is at 36 m, two thirds of the route, so slow players still meet it before the cutoff.
7. Time: 90 s limit, run is stopped at 90 s. Start card with the rules before the clock starts.
8. Rules shown (4 lines): Walk to the gold ball markers in order. Orange cone circles send you back. Reach the golden goal to stop the clock and earn the bonus. The run stops at 90 seconds.
9. Score is the engine's: +100 per marker, -25 per cone hit, +300 and a time bonus at the portal. No extra stars, coins or combos.
10. End cards: finish card with score and board position, with the finish time read from the stopwatch. Cut-off card with a kind line naming the last marker reached, for example Great effort, you reached marker 5.
11. Helper notes (outside the game): note each finish time and the order of goes, since ties go to whoever set the time first. Walk children out cheerfully after a cut-off.

Said to the creator: Two things to know. First, the longest PC course takes only about 41 s to run cleanly, and this 54 m course takes about 22 s, so your 90 s cutoff will rarely stop anyone fast; most adults will finish well inside it. I kept 90 s as you asked. If you want the cutoff to matter, I can shorten it to about 40 s, or you can decide the winner by score instead; only you can change that number. Second, the engine ranks by score (100 per marker, minus 25 per cone hit, plus a finish bonus), not purely by finish time, so a faster player with more cone hits could rank lower. The finish card shows the time, so the helper should write down the fastest time for the 4pm winner and keep the order of goes for ties. A go that is cut off keeps its score on the engine board, but the helper should not count it for the signed ball.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":8,"hazards":10,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** Kept three shapes that differ on genre, goal structure and kind of time, and made the battle option the assumption breaker: rv-options-list-more-than-you-keep; Chose a solo stopwatch runner with a leaderboard as the way of playing with others, so onlookers can watch and the board settles the winner: th-mda-fellowship; Kept the 90 s cutoff as a hard stop with a visible timer, and no time posted if the go is not finished: th-sixty-second-party-round; Used 8 checkpoints and 10 hazard circles, inside the limits of 4 to 10 checkpoints and at most 12 hazards: runner on PC limits; Chose bold green and gold flat visuals and no laser effects because of the bright sunshine: cu-robots; Offered a 40 s turn or deciding by score because the 90 s cutoff will rarely decide a PC runner: runner on PC limits; Included tactics as a second shape that is solo on the mouse with a time ranking: gn-turn-taking-tactics-time-trial; Treated all three genres as available on PC and picked by feeling and player skill: gn-cross-pc-genres

**Prototype:** Keep the 90 s limit and a solo stopwatch run with no time posted for non-finishers: none; Explain that the cutoff will rarely decide the winner and offer about 40 s or score: [rv-furthest-at-cutoff]; Kind last card for runs that time out, with the helper walking the child out: [rv-race-not-finished]; Best moment (the zig-zag) placed at two thirds of the route: [rv-race-not-finished]; Flow order: easy straight, first hazards, best section, tight zig-zag, last checkpoint, portal: [pt-flow-runner-2min]; Checkpoint labels use arrival verbs only: [st-label-safe-verbs]; Bold flat colours with no neon, because bright sun washes neon out: [pt-high-contrast-neon-versus-palette]; Key art prompt describes one frame and ends with no text, logos or interface: [cs-key-art-ui-text]; 8 checkpoints at 6 m, 10 hazards, 9 legs, about 22 s clean, all inside runner PC limits: none

**Build:** time_limit_s 90 kept as the creator's number, with the note that it rarely decides: cs-time-limit-range; Route of 8 markers at 6 m, 10 hazards, within engine limits and about 22 s clean: engine limits; Zig-zag at 36 m (two thirds) so slow players meet the best moment: rv-race-not-finished; Kind cut-off card naming markers reached, helper walks child out: rv-race-not-finished; Creator's no-time-posted rule on cut-off kept over the card's suggestion to post the score: none; 4 short rules matching the real score, no invented collectibles: gn-runner-scoring; Told the creator the cutoff will rarely decide and that score and time can differ: rv-furthest-at-cutoff; Tie-break by first to set the time, kept by the helper: rv-furthest-at-cutoff; Flat bold colours with no glow for bright sun: cu-robots
