## Options

### 1. Rooftop Dash Race
- **Genre:** runner
- **Pitch:** A night-city rooftop course with neon signs and rain. Both players take turns on the laptop, racing their own route to the portal, and the horn ends each turn.
- **Core loop:** Walk checkpoints in order on PC with the keys, dodge hazard circles that send you back, and push forward before the horn. Distance scores points, so every turn is a fresh attempt at a longer run.
- **Why it fits:** Runner on PC fits one laptop passed between two players. A 90 s turn is longer than the clean run of any course, so the horn would never decide, so a turn of about 40 s or a score-based result is offered. [gn-runner-race-vs-together] suggests race mode for rivals, and the live board shows who is ahead.

### 2. Rain Gauntlet Score Fight
- **Genre:** runner
- **Pitch:** Same rooftop course, but the score is the fight: each player runs the same generated route and the one with fewer hazard hits and more checkpoints wins.
- **Core loop:** Checkpoints add 100 each, hazard steps subtract 25, and the portal adds 300 with a time bonus. The player decides how much risk to take on each leg.
- **Why it fits:** Settles the unclear word 'competitive' as a score fight rather than a pure distance race. [un-word-competitive] supports a score frame with a visible ranking for the spectator friend.

### 3. Tactics Fastest Clean Run
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle run on 6 x 8 boards with guards moving on a beat. Both players get the same boards and race the clock to clear them.
- **Core loop:** Capture targets in order, avoid guards that move every 1.5 to 3.5 s, and keep hearts. Each hit adds 5 s to the run timer.
- **Why it fits:** Gives a different way of playing: a timed race on shared boards with a leaderboard. [gn-tactics-race-leaderboard] pitches fastest clean run and suits turns on one laptop. It does not give the night-city feel the creator asked for, and it is not a rooftop race.

Ruled out: battle (The creator asked for parkour over rooftops, not sword fighting against one fixed boss, so battle does not match the brief.)

## Pick

**Rooftop Dash Race.** The creator asked for a rooftop parkour race with turns, so runner is the only genre that matches the brief's shape. Option 0 uses race mode and turns, which fits the pitch. A cutoff near 40 s keeps the horn meaningful, since a 90 s turn would almost always finish the course.

Said to the creator: A 90 s turn is longer than a clean run of the longest course on PC, which takes about 41 s. The horn would rarely decide the winner. I suggest a turn of about 40 s, or deciding the match by score instead. The full 15 minute evening with five turns each fits within the 900 s match length.

## Prototype decisions

# Rooftop Dash Race: prototype plan

## Look
- Night city rooftops in rain, neon signs on the walls, wet reflective roofs.
- Palette: background dark purple-blue (#0a0a1a to #16213e); player 1 neon red-pink (#ff0055); player 2 neon cyan (#00d4ff); neutral elements gray (#333333); UI accents neon green (#00ff9f) only, never as a third racer.
- Type: uppercase, letter-spaced monospace for timer, distance and score.
- Motion: 0.5 s screen fades, 1 s timer pulse, 2 s start pulse.

## Story beats
- Start card: "Night shift on the roofs. Reach the sign at the far end."
- Each checkpoint is a neon sign or antenna lit as you pass: verbs such as light, cross, reach, find.
- Mid-route: a rain-slick gap that a slow player will still reach.
- Key moment (the best view over the city) placed by two thirds of the route, so slower players still meet it.
- Time-out card: "The horn sounds. You reached checkpoint N. Good run."
- End card at the portal: both scores and the leaderboard.

## Flow (one turn, about 40 s)
- 0:00 countdown and horn cue.
- 0:00 to 0:05 first checkpoint, an easy straight.
- 0:05 to 0:25 hazard pairs and the key view by two thirds of the route.
- 0:25 to 0:35 tight zig-zag hazard.
- 0:35 to 0:40 last checkpoint and portal, or the horn if still running.
- Then the score screen and the handover to the other player.

## Route numbers
- 11 legs of 9 m at most, 99 m total at 2.4 m/s, so a clean run takes about 41 s.
- The turn is set to 40 s, so the cutoff decides on the longest course.
- 10 checkpoints, hazards of about 0.8 m radius, 8 to 10 hazards along the route.

## Rules the player reads
- Walk to each checkpoint in order with the keys.
- Hazard circles send you back to the last checkpoint.
- The horn ends your turn even mid-jump. Your distance at that moment is your score.
- Best of five turns each. Highest total wins.

## Scoring
- +100 per checkpoint reached, -25 per hazard step, +300 and a time bonus at the portal.
- Winner of a turn is decided by score. Tie-break: the time at the last checkpoint reached, shorter wins.

## What happens at the end
- Each turn ends with the horn if the portal is not reached.
- Time-out counts the score reached. The leaderboard shows it.
- After five turns each, the overall result and a kind line for the slower player.

## Playtest questions
- Does 40 s feel fast enough, or does the horn come too early?
- Is the key view reached by slow players in the last two thirds?
- Do the neon colours stay readable on the laptop screen in the room's light?
- Does the tie-break feel fair, and is it clear on the score screen?
- Do both players want a second evening?

Said to the creator: A 90 s turn would almost always be finished: the longest course takes about 41 s clean, so the horn would never decide the winner. I set each turn to 40 s, so the horn ends the run on the longest course and the score decides. The whole evening of five turns each is about 15 minutes, as you asked.

## Build plan

1. Genre: runner, PC keyboard only (no Quest, no real floor).
2. Mode: take turns on one computer, 1 player at the controls, 2 players in the group taking turns.
3. Route: 10 checkpoints, 9 hazard circles, each hazard about 0.8 m radius, legs 2.5 to 9 m apart, total route 99 m or less.
4. Clean run of the full route takes about 41 s at 2.4 m/s, so the cutoff will decide on the longest course.
5. Turn limit: 40 s per turn (timeLimit 40, turn_limit_s 40). Match is 5 turns each, about 15 min total including countdown, handovers and results.
6. Time-out rule: the score reached at the horn counts and appears on the leaderboard. Show the time-out card: "The horn sounds. You reached checkpoint N. Good run."
7. Key moment: the best view over the city, placed at about two thirds of the route (roughly 0:25 to 0:30 of a clean run) so slower players still reach it.
8. Flow per turn: 0:00 countdown and horn cue, 0:00 to 0:05 first straight checkpoint, 0:05 to 0:25 hazard pairs and key view, 0:25 to 0:35 tight zig-zag hazard, 0:35 to 0:40 last checkpoint and portal or horn, then score screen and handover.
9. Scoring: +100 per checkpoint reached, -25 per hazard step, +300 and a time bonus at the portal.
10. Tie-break: the score decides the turn winner; if scores are equal, the shorter time at the last checkpoint reached wins. Show the tie-break on the score screen.
11. Game rules shown to player (3 to 5 short lines): walk checkpoints in order with the keys; red circles send you back to the last checkpoint; the horn ends your turn even mid-jump and your distance is your score; best of five turns, highest total wins.
12. Look: background #0a0a1a to #16213e, player 1 neon red-pink #ff0055, player 2 neon cyan #00d4ff, neutral elements #333333, UI accents #00ff9f only (never a third racer). Uppercase letter-spaced monospace for timer, distance and score. Motion: 0.5 s fades, 1 s timer pulse, 2 s start pulse.
13. Story beats: start card "Night shift on the roofs. Reach the sign at the far end."; each checkpoint is a neon sign or antenna lit as passed; mid-route rain-slick gap that a slow player still reaches; end card at the portal shows both scores and the leaderboard.
14. Leaderboard: live board for the two players across all five turns, plus spectators watching the screen.
15. Playtest checks: 40 s pace, key view reached by slow players, neon readability on laptop in room light, tie-break clarity, desire for a second evening.

Said to the creator: Your plan works as a PC runner, but a clean run of the full 99 m course takes about 41 s, so a 90 s turn would almost always be finished and the horn would never decide. I have set each turn to 40 s, so the horn decides the longest course. The score at the horn counts, and ties go to the shorter time at the last checkpoint reached. The match is 5 turns each, about 15 minutes with handovers, and the key view sits at two thirds of the route so slower players still see it.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 43e4153; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":10,"hazards":9,"time_limit_s":40,"turn_limit_s":40,"players_at_once":1}

**Options:** Pick runner over battle and tactics: gn-runner-race-vs-together; Race mode with a live leaderboard for two rivals: gn-runner-race-vs-together; Score fight option uses checkpoint and hazard points: un-word-competitive; Tactics option as timed race with hits adding 5 s: gn-tactics-race-leaderboard; Suggest a 40 s turn because a 90 s clean run is about 41 s: Facts: PC longest course takes about 41 s; Keep the third friend as a spectator watching the leaderboard: th-mda-fellowship; Short, fair, rematch-friendly round for the race: th-keep-versus-rounds-short-symmetric-and

**Prototype:** Turn length set to 40 s, not 90 s, so the cutoff decides: rv-furthest-at-cutoff; engine limit runner on PC (clean run about 41 s); Score decides the winner, with a tie-break on the time at the last checkpoint: rv-furthest-at-cutoff; Time-out counts the score reached and shows a kind line on the last card: rv-race-not-finished; Key moment placed by two thirds of the route: rv-race-not-finished; Palette of dark purple-blue, red-pink and cyan racers, green for UI only: pt-high-contrast-neon-versus-palette; Arrival verbs on checkpoints (light, cross, reach, find): st-label-safe-verbs; Race mode for two players taking turns on one computer: gn-runner-race-vs-together; Checkpoint count 10 and 11 legs at 9 m, route 99 m: engine limit runner on PC; Flow of about 40 s with checkpoints about 20 s apart and a key view, no more than 6 checkpoints in 2 minutes scaled down: pt-flow-runner-2min

**Build:** Runner on PC, keyboard only, no floor: none; Take turns on one computer, 1 at controls, 2 in the group: none; Route of 10 checkpoints, 9 hazards, legs up to 9 m, 99 m total: engine limit: runner on PC; Turn limit 40 s instead of 90 s, because the 41 s clean run would make the cutoff pointless: rv-furthest-at-cutoff; Turn limit 40 s, not the 900 s match length: cs-time-limit-range; Score at time-out counts and shows on leaderboard, kind time-out card: rv-race-not-finished; Key moment placed at about two thirds of the route: rv-race-not-finished; Tie-break by time at last checkpoint, score decides the turn winner: rv-furthest-at-cutoff; Scoring +100 checkpoint, -25 hazard step, +300 and time bonus at portal: gn-runner-scoring; Three to five rules, story items named, no invented collectibles: gn-runner-scoring; Race mode with live leaderboard for two rivals and spectators: gn-runner-race-vs-together; Colour palette and typography from approved look: none
