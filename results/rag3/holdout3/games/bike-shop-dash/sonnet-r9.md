## Options

### 1. Quick Weave
- **Genre:** runner
- **Pitch:** A short dash down one block of parked cars. Dodge potholes and opening car doors, touch 5 checkpoints in order, and reach the portal. A run takes about 25 to 40 seconds, so people can try again right away.
- **Core loop:** Walk with the keys to each checkpoint in order. A pothole or car door sends you back. The stopwatch runs until the portal, and the fastest time goes on the top list.
- **Why it fits:** It settles 'a little course' as a short sprint with a stopwatch and no cutoff. Kids and waiting adults can finish it on the first try, and it is quick enough for many attempts. It is the gentlest of the three.

### 2. Full Street Gauntlet
- **Genre:** runner
- **Pitch:** One long street of 10 checkpoints, 9 m apart, with potholes early and car doors in the second half. The route is about 99 m, a clean run takes about 41 s, and mistakes push real runs to 1 to 1.5 minutes. Newcomers can finish it, and the hazards give regulars something to master.
- **Core loop:** Walk the checkpoints in order and avoid the hazard circles. The stopwatch counts up to the portal. The fastest time ranks on the leaderboard. Early hazards are sparse and later ones are denser, so the difficulty ramp is fixed in the course itself.
- **Why it fits:** It settles 'get to the finish' as a full course with a clear skill gap between a clean run and a messy one. That gap makes the monthly best time worth chasing. It stays under 2 minutes, and a half-finished run is just left behind for the next person.

### 3. Beat the Green Light
- **Genre:** runner
- **Pitch:** A 7-checkpoint route of about 48 m with a hard 45 s cutoff. It breaks the assumption that the stopwatch alone decides the run. If the clock runs out, you do not finish, so detours cost you the whole run.
- **Core loop:** Race the cutoff through the checkpoints. Each hazard hit costs distance and time. Finishing before the cutoff gives the finish bonus and a time for the board.
- **Why it fits:** It settles 'speedy' as real time pressure. It is a test of the assumption, not a recommendation, because a cutoff can frustrate first-time and young players.

Ruled out: battle (The brief says keyboard only with no mouse, but on PC the sword battle needs the mouse to aim and swing.); tactics (The brief says keyboard only with no mouse, but on PC the chess boards are played by clicking squares.)

## Pick

**Full Street Gauntlet.** It gives a clean run of about 41 s and room for mistakes, so it stays under 2 minutes. It suits all ages with its early-easy, later-dense hazards, and it makes the fastest time on the leaderboard meaningful.

Said to the creator: 1) Only the runner can be played on keyboard alone, so all three options are runner courses. The sword battle and chess puzzle both need a mouse. 2) The fastest time on the leaderboard decides the winner, as you asked. Wiping the list on the 1st and giving the 10 percent discount happen outside the game, and I cannot promise the tool has a one-click wipe, so please check that before you rely on it.

## Prototype decisions

## Prototype: Full Street Gauntlet

**Plan numbers:** 10 checkpoints, 9 m apart, about 99 m route (start to first checkpoint and last checkpoint to portal use the same 9 m). 12 hazard circles (about 0.8 m radius). Time limit 120 s. One player at a time. Keyboard only, walking at 2.4 m/s. A clean run is about 41 s.

### 1. Look
A sunny daytime city street seen from above and behind the rider. Grey asphalt, painted lane lines, bright shop awnings on both sides. Potholes are dark round patches with cracked edges. Car doors are parked cars with a door swung open, the hazard circle sitting under the open door. Checkpoints are orange traffic cones with a glow. The portal is a bright bike-shop doorway at the end of the street. Warm, speedy, a bit cheeky. No audio design: only the engine's short tones.

### 2. Story beats
- Intro card: "Rush hour. Weave down the street to the shop door."
- Act 1 (checkpoints 1-4): potholes only, sparse, wide gaps.
- Act 2 (checkpoints 5-6): a calm stretch with one pothole each, a breather and a good view of the street ahead.
- Act 3 (checkpoints 7-10): car doors join the potholes, in pairs and zig-zags, densest near the end.
- Portal: the shop door.

### 3. Checkpoint labels (all describe places passed, no actions the player cannot do)
1 Past the bike lane, 2 Over the tram tracks, 3 Cross the bakery corner, 4 Pass the bus stop, 5 Reach the market stalls, 6 Enter the quiet square, 7 Past the parked vans, 8 Cross the taxi rank, 9 Pass the school gate, 10 The last junction.

### 4. Flow with times (clean run, mistakes add time)
- 0:00 intro card and first view of the street.
- 0:04 first walk. Checkpoint 1 at about 0:08 (18 m... first reached after 9 m, about 4 s of walking).
- 0:00-0:16 checkpoints 1-4 reached, hazards 1, 1, 2, 2 (6 potholes total near these stretches... see hazard split below).
- 0:20-0:26 checkpoints 5-6, calm stretch, 1 pothole each.
- 0:26-0:38 checkpoints 7-9, car doors in pairs and a zig-zag.
- 0:38-0:41 checkpoint 10 and the portal.
- Hazard split (12): checkpoints 1-4 stretches 4 potholes, checkpoints 5-6 stretches 2 potholes, checkpoints 7-10 and portal stretch 6 (car doors and potholes). Typical real runs take 1 to 1.5 min.
- 2:00 the clock ends the run if the player is still walking.

### 5. Rules the player reads
- Walk the cones in order with the arrow keys or WASD.
- Step into a pothole or an open car door circle and you are sent back and lose 25 points.
- Reach the shop door to finish.
- You have 2 minutes.

### 6. Scoring
Engine rule: +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. The faster you finish, the bigger the bonus, so a fast clean run ranks highest.

### 7. What happens at the end
At the portal: score and time shown, then the top scores list. If the 120 s runs out, the run ends with the points earned so far. Because a clean run is about 41 s, most players will finish before the clock, so the clock mainly resets a walked-away run for the next person. The next person starts a fresh run.

### 8. Playtest questions
- Do adults finish in 1 to 1.5 min on the first try, and do they try again?
- Do kids find the car doors readable as hazards?
- Does the calm stretch feel like a rest, or like a dull gap?
- Is the difference between a clean 41 s run and a messy one big enough to make the monthly win worth chasing?
- Does the 120 s cutoff reset cleanly when someone leaves halfway?

Said to the creator: 1) The course is what you asked for: walk the street, dodge potholes and car doors, reach the finish. The list ranks by the engine's score (+100 per checkpoint, -25 per hit, +300 and a time bonus at the finish), not by pure fastest time, so a faster clean run usually wins but a quick messy run could rank lower. 2) I could not confirm from the tool that the list can be wiped on the 1st or that it tracks months, so please check that before promising the 10 percent off; the prize itself would be handled by you at the shop. I set a 120 s limit, so a run left halfway ends and the next person starts fresh.

## Build plan

1. Genre: runner, PC, keyboard only (arrow keys or WASD), solo, 1 player at once.
2. Course: 10 checkpoints, 9 m apart, start to checkpoint 1 and checkpoint 10 to portal also 9 m. Route 99 m, walking 2.4 m/s, clean run about 41 s.
3. Time limit: 120 s (the creator's number). A clean run finishes well before it, so the cutoff mainly resets a walked-away run for the next person.
4. Hazards: 12 circles, radius about 0.8 m. Checkpoints 1-4 stretches: 4 potholes, sparse and wide. Checkpoints 5-6 stretches: 2 potholes (1 each), a calm breather with a view ahead. Checkpoints 7-10 and portal stretch: 6 hazards, car doors in pairs and a zig-zag mixed with potholes, densest near the end.
5. Look: sunny city street seen from above and behind. Grey asphalt, lane lines, bright awnings. Potholes are dark cracked round patches. Car doors are parked cars with an open door, the circle under the door. Checkpoints are glowing orange cones. Portal is a bright bike-shop doorway. Only the engine's short tones for sound.
6. Intro card: "Rush hour. Weave down the street to the shop door."
7. Checkpoint labels, places passed only: 1 Past the bike lane, 2 Over the tram tracks, 3 Cross the bakery corner, 4 Pass the bus stop, 5 Reach the market stalls, 6 Enter the quiet square, 7 Past the parked vans, 8 Cross the taxi rank, 9 Pass the school gate, 10 The last junction.
8. Rules shown to the player (5 short lines): Walk the cones in order with arrow keys or WASD. Potholes and open car doors send you back and cost 25 points. Each cone gives 100 points. Reach the shop door for 300 points plus a bonus for speed. You have 2 minutes, and the points you earned count if time runs out.
9. Score: engine rule only, +100 per checkpoint, -25 per hazard hit, +300 and time bonus at the portal. No stars, coins or combos.
10. End screens: at the portal show score and time, then the top scores list. At 120 s show a kind line ("Nice try, you made it to cone N. Have another go!") with the score so far, then reset to a fresh run for the next person.
11. Leaderboard: the list is ordered by score, which the engine computes with the time bonus. The shop's monthly prize goes to the fastest time, so the helper reads the time shown beside each score. The list must be wiped on the 1st by the shop owner.
12. Difficulty ramp is fixed in the course: sparse potholes, a calm stretch, then car-door pairs and zig-zags. The best moment (first car-door pair) sits at checkpoint 7, before the last third of the route's end.

Said to the creator: 1. Your 120 s limit is kept, but a clean run takes about 41 s, so the clock only resets a walked-away run and will not decide who wins. If you want the clock to matter, a turn of about 40 s or less would do it, but that would cut off most first-timers, so I kept 120 s. Your call.
2. The engine ranks by score (100 per cone, minus 25 per hazard, plus 300 and a speed bonus), not purely by fastest time. A faster clean run usually scores highest, but a slow run with no hits can sometimes outscore a fast run with hits. For your monthly prize, check the time shown next to each score. I could not confirm in the engine that the list can be wiped by a button on the 1st, so please check how to clear it before launch.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":10,"hazards":12,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Only runner options, because the keyboard-only rule excludes battle and tactics: [rv-options-list-more-than-you-keep]; Three runner shapes that differ in route length, hazard layout and how the run ends: [rv-options-list-more-than-you-keep]; Runs under 2 minutes with a visible leaderboard for people waiting: [pu-busy-booth-two-minute-score-loop]; A fixed ramp from sparse hazards to denser ones, with no difficulty settings: [th-flow-no-adaptive-difficulty]; 10 checkpoints at 9 m, about 99 m, about 41 s clean run; the cutoff option set at 45 s so it can bite: none; Solo play, 120 s maximum, winner by fastest time: none

**Prototype:** Street theme with 10 named stops in order: [cu-fit-runner-routes]; 10 checkpoints at 9 m, 99 m route, clean run about 41 s: [limit: runner on PC]; Labels use arrival verbs or places passed, no hand verbs: [st-label-safe-verbs]; Calm stretch at checkpoints 5-6 and rising hazard density, with car doors only in the second half: [pt-flow-runner-8min]; Time limit 120 s from the creator's 2 minute run, used as the reset for abandoned runs: [limit: one play lasts 120 s]; Told the creator that the list ranks by engine score and the monthly wipe is unconfirmed: [limit: engine scoring]; Ordered, short-run runner structure with a clear finish: [pt-flow-runner-2min]

**Build:** Kept time limit at 120 s, the creator's session length: cs-time-limit-range; Time-out ending with kind line and score counting, reset for next person: rv-race-not-finished; Rules written as 5 short lines matching real score, no invented items: gn-runner-scoring; Explained that 41 s clean run means the cutoff will not decide the winner and score differs from fastest time: rv-furthest-at-cutoff; 10 checkpoints at 9 m, 12 hazards of 0.8 m, keyboard walking at 2.4 m/s, labels shown only on arrival, tones only: none
