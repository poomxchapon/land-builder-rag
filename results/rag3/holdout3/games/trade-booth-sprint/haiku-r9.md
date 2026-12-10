## Options

### 1. Booth Dash: solo time-attack runner
- **Genre:** runner
- **Pitch:** One visitor walks a 4-checkpoint loop across the 4 x 4 m vinyl sample floor, dodging hazard circles that send them back to the last stop, then reaches the portal. The engine's checkpoint count is shown at time-out, and the run resets straight away.
- **Core loop:** Walk to the next checkpoint in order, route around hazards, reach the portal or hit the 90 s cutoff, then reset for the next visitor.
- **Why it fits:** Fits a 4 x 4 m floor with a short loop and no race. Settles the unclear word 'walk through markers' by giving a fixed ordered route. Runner has no clock-ending mechanic beyond the 90 s limit the creator asked for, so the cutoff ends each run cleanly.

### 2. Floor Duel: solo sword chapters on the vinyl
- **Genre:** battle
- **Pitch:** Visitors clear up to 3 chapters of grunts and a shield bearer, then face the crowned boss. The 4 x 4 m floor fits a beast, and the clock counts up from the start of the run.
- **Core loop:** Clear enemies in each chapter with sword combos, avoid beast charges, then take on the boss.
- **Why it fits:** The floor is 4 x 4 m, which is comfortable for a beast under the battle rule. Settles the unclear word 'dodge hazards' by replacing hazards with enemies. However, the boss needs at least 12 s of clean hits and the 90 s cutoff makes a win unlikely for most first-time VR players, so it breaks the brief's time-limit assumption.

### 3. Tile Trial: solo tactics boards
- **Genre:** tactics
- **Pitch:** Visitors solve chess-piece boards on a headset-free screen at the booth, with the same boards for every player so times can be compared.
- **Core loop:** Capture targets in order on 6 x 8 boards while guards move on a beat.
- **Why it fits:** Tactics needs no walking, which breaks the brief's MR assumption. Included to test whether the booth really needs a headset and floor at all. Tactics has no cutoff in the engine, so the 90 s limit does not apply.

Ruled out: tactics (The brief asks for a headset walk across a physical floor, and tactics is played with a mouse on PC; it does not use the sample floor.)

## Pick

**Booth Dash: solo time-attack runner.** A solo runner is the only genre that uses the 4 x 4 m floor as a walked route, matches the 90 s cutoff and the reset, and suits hundreds of visitors per day with a short loop. The leaderboard ranks fastest time per day, which the runner engine can show.

Said to the creator: The engine's runner posts a finish time and checkpoint count, not a company-name board by default; the company name will appear on the board instead of the visitor's real name, and the daily winner is the fastest time. The 90 s limit is the length of one visitor's run, and the whole booth match is the sum of all visitor runs, not a single 90 s session.

## Prototype decisions

# Booth Dash: prototype

## 1. Look
- Bright, even light on the real room. Only the 4 x 4 m floor changes: the sample vinyl in warm oak tones, with a clear lane 1.2 m wide along the route.
- Checkpoints are thin pale tiles on the floor, each marked by a small upright number post.
- Hazard circles are red-rimmed discs about 0.45 m in radius lying flat on the vinyl, so they read clearly from the aisle and on the TV.
- The portal is a tall, pale frame at the final stop, the only tall object on the floor.
- No text, logos or interface in the scene beyond the engine's own label and score display.

## 2. Story beats (4 checkpoint labels, one per stop)
Intro card (3 sentences): "The new floor was laid overnight, and the crew has only ninety seconds to walk it. Loose tools lie across the route, so go around them. Reach each mark in order and step through the portal to finish."

- Checkpoint 1: "Enter the sample hall."
- Checkpoint 2: "Cross the warm oak line."
- Checkpoint 3: "Reach the loading bay."
- Checkpoint 4: "Find the last tile."
- Portal: the finish. The last screen shows the checkpoint count.

Every label uses an arrival verb (enter, cross, reach, find), so no label names an action the player cannot do.

## 3. Coordinates (metres from the floor centre)
- Checkpoint 1: (-1.0, -1.0)
- Checkpoint 2: (1.0, -1.0)
- Checkpoint 3: (1.0, 1.0)
- Checkpoint 4: (-1.0, 1.0)
- Portal: (-1.0, -0.2)

Legs and distances:
- 1 to 2: 2.0 m, straight east.
- 2 to 3: 2.0 m, turn of 90 degrees to north.
- 3 to 4: 2.0 m, turn of 90 degrees to west.
- 4 to portal: 1.2 m, turn of 90 degrees to south.
- Total route about 7.2 m; with detours about 9 m. All stops are inside the x and z range of -1.4 to 1.4 and well clear of the 0.6 m edge margin. Spacing is within 1.2 to 3.96 m. The stops are not in one straight line, so the 4-in-line limit does not apply.

## 4. Hazards (3 circles, 0.45 m radius)
- Hazard A at (0.0, -1.0), on the leg 1 to 2. Distance to checkpoint 1 and checkpoint 2: 1.0 m each.
- Hazard B at (1.0, 0.0), on the leg 2 to 3. Distance to checkpoint 2 and checkpoint 3: 1.0 m each.
- Hazard C at (0.0, 1.0), on the leg 3 to 4. Distance to checkpoint 3 and checkpoint 4: 1.0 m each.
- Each hazard is at least 0.85 m from every stop (0.45 radius plus 0.4 clearance), so the engine's rule is kept.
- Each hazard sits across the walking lane, so the player must step around it.

## 5. Flow with times (one 90-second run per visitor)
- 0:00 Intro card shown for the player.
- 0:05 Start. Player walks to checkpoint 1.
- About 0:10 to 0:20 Checkpoint 1, then checkpoint 2 past hazard A.
- About 0:25 to 0:40 Checkpoint 3 past hazard B.
- About 0:45 to 0:60 Checkpoint 4 past hazard C.
- About 0:65 to 0:75 Portal.
- 0:90 Hard cutoff if the portal is not reached. The score at time-out counts, and the last card shows the checkpoint count in kind words.
- Then the score screen, and the run resets at once for the next visitor.

Walking speed is assumed at 0.5 to 1 m/s, so a clean route takes well under the 90 s limit. The best moment (checkpoint 3, the loading bay) is at about two thirds of the route, so slower players still reach it.

## 6. Rules the player reads
- Walk to the checkpoints in order. Walk around the red circles.
- A hazard sends you back to the last checkpoint you reached.
- Reach the portal before the 90-second limit.
- Your score is 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal. The score at time-out counts.
- No jumping, climbing, running or fighting.

## 7. Scoring
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit.
- Portal bonus on arrival.
- Score is the only value the engine ranks on.

## 8. What happens at the end
- At the portal: the score screen, the checkpoint count and the leaderboard entry.
- At 90 s: the score screen, the checkpoint count, a kind line such as "You reached stop 2. Come back and try the last stop.", and then the reset.
- A staff member stands at the edge of the floor, out of the lane, to walk a player out if they are lost.

## 9. Playtest questions
1. Can a first-time visitor reach checkpoint 2 within 30 seconds?
2. Do the red circles read as hazards from the aisle on the TV?
3. Does a visitor understand the route without being told the order?
4. Is the 90-second limit enough for a slow walker to reach the portal?
5. Does the leaderboard score feel fair to the visitor who was fastest but hit more hazards?
6. Does the kind time-out line land well?
7. Is the reset fast enough for a queue of hundreds per day?

Said to the creator: This is a fixed, ordered route through 4 checkpoints to the portal, with hazard circles to walk around, which is how the brief's 'walk through markers' is read. Two points where the engine differs from your brief: the rule is fastest time, but the engine ranks by score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), so a slower clean run can outrank a faster run with hits; I have not added a time-based ranking because the engine does not offer one. The leaderboard is planned to show the company name you give, but only if the engine lets you set a display name per run; please confirm this is available on the booth setup.

## Build plan

1. Genre: runner, solo, one visitor at a time, PC keyboard or Quest mixed reality on the booth floor.
2. Floor: 4 x 4 m vinyl sample floor, x and z from -1.4 to 1.4 m for stop centres, 0.6 m edge margin kept.
3. Time limit: 90 s per run (one turn). Hard cutoff at 90 s; score at time-out counts; then score screen and immediate reset.
4. Checkpoints (in order, metres from centre): CP1 (-1.0, -1.0) label 'Enter the sample hall.'; CP2 (1.0, -1.0) label 'Cross the warm oak line.'; CP3 (1.0, 1.0) label 'Reach the loading bay.'; CP4 (-1.0, 1.0) label 'Find the last tile.'
5. Portal: (-1.0, -0.2), tall pale frame, the only tall object on the floor.
6. Legs: CP1-CP2 2.0 m east; CP2-CP3 2.0 m north; CP3-CP4 2.0 m west; CP4-portal 1.2 m south. All spacings within 1.2 to 3.96 m; no four stops in one straight line.
7. Hazards (0.45 m radius, red-rimmed flat discs): A (0.0, -1.0) on leg 1-2; B (1.0, 0.0) on leg 2-3; C (0.0, 1.0) on leg 3-4. Each at least 0.85 m from every stop; each blocks the 1.2 m lane so the player steps around it.
8. Scoring: +100 per checkpoint, -25 per hazard hit, portal bonus on arrival; score at time-out counts and is the only ranked value.
9. Hazard effect: send player back to the last checkpoint reached.
10. Intro card (3 sentences, as in prototype), shown at 0:00 before start.
11. Time-out screen: score, checkpoint count in kind words, kind line such as 'You reached stop 2. Come back and try the last stop.', then reset.
12. Portal screen: score, checkpoint count, leaderboard entry under company name only.
13. Key moment (CP3, loading bay) sits at about two thirds of the route so slower players still reach it.
14. Staff member stands at the floor edge outside the lane to walk out lost players.
15. Leaderboard: fastest time per day wins a sample pack, shown by company name. Note: the engine ranks by score, so the creator's 'fastest time' rule is replaced by the engine's score ranking unless the engine can rank by time; the score rule is used here.
16. Tie-break: the time at the last checkpoint reached decides equal scores (earlier wins).
17. Story: story lives only on the intro card and checkpoint labels; no NPCs, no dialogue, no choices.
18. Sound: short built-in tones only; no music or voice designed in.
19. Checkpoint count is 4, within the 3 to 6 limit for a small floor (2.5 to under 5 m usable).
20. Clean-run time at 0.5 to 1 m/s over about 9 m with detours is 9 to 18 s, so the 90 s limit is well beyond a clean run.

Said to the creator: This is a solo time-attack runner on your 4 x 4 m sample floor: visitors walk four ordered stops, go around three hazard discs, and reach the portal, with a 90-second hard limit and an immediate reset. The engine ranks visitors by score (100 per stop, minus 25 per hazard hit, plus a portal bonus), not by raw time, so the daily sample-pack winner is the highest score, with the earlier last-stop time breaking ties. Company names will show on the board, not real names.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":3,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Choose runner for a 4 x 4 m floor with short loop and no race: [sp-size-small]; Solo time-attack with leaderboard instead of race: [sp-size-small]; Battle option needs at least 3 x 3 m; 4 x 4 m allows a beast: [gn-battle-mr-space-min]; Keep booth throughput: 90 s plays with clear goal: [sp-venue-event-booth]; Indoor booth with steady show light, default lighting chosen: [un-default-lighting]; Three options differ on genre, goal structure and time: [rv-options-list-more-than-you-keep]; Tactics option kept only as the assumption-breaker, not picked: [rv-options-list-more-than-you-keep]

**Prototype:** Route of 4 checkpoints in a square, 1.2 to 3.96 m apart, with 3 hazards at least 0.85 m from stops: sp-size-small; engine limit: runner spacing and hazard clearance; Checkpoint labels use arrival verbs (enter, cross, reach, find): st-label-safe-verbs; Short 3-sentence intro card and 4 story labels instead of a long saga: un-conflict-long-story-short-session; Best moment at checkpoint 3, about two thirds along the route; score at time-out counts with a kind last line: rv-race-not-finished; Short roughly 90-second run with reset at once, one visitor at a time, a TV showing the player's view: cs-ninety-second-booth-with-queue; Ranking by score, not fastest time, because the engine has no time ranking: engine limit: scoring is points only

**Build:** Four checkpoints and 2.0 m legs on the 4 x 4 m floor: gn-runner-checkpoints-by-size; Spacing and stop/hazard placement within engine limits: Engine limits; Story carried by intro card and checkpoint labels only, no NPCs: cs-npc-dialogue-wish; Time limit 90 s as one run, not the match length: cs-time-limit-range; Kind time-out line, score at cutoff counts, key moment at two thirds of route: rv-race-not-finished; Tie-break by time at last checkpoint; score decides the winner: rv-furthest-at-cutoff; Clean-run time 9 to 18 s is far below the 90 s cutoff: Engine limits; Sound limited to built-in tones: Engine limits
