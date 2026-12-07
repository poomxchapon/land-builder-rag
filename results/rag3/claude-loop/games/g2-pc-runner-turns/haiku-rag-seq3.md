## Options

### 1. Walking rooftop route, 90 s turns, checkpoint score
- **Genre:** runner
- **Pitch:** A night-city rooftop course on the laptop keyboard. Each player walks a route of 4 to 10 checkpoints under neon signs and rain. Hazard circles send you back a few steps. Gaps are void stretches with no ground, which you walk across.
- **Core loop:** Walk to the next checkpoint, weave past hazard circles, and reach the portal before the 90 s horn. The score is checkpoints and finish bonus minus hazard hits. Pass the laptop, and the best of five turns each wins.
- **Why it fits:** Keeps the creator's 90 s turns and best-of-five format. The player walks, so there is no jump. The void floor and hazards stand in for the parkour gaps. The engine scores by checkpoints, not raw distance, so the score is not the distance the creator asked for.

### 2. Walking rooftop route, 40 s turns, short match
- **Genre:** runner
- **Pitch:** The same walking rooftop course, but each turn is 40 s, so the whole evening is short and a rematch is quick.
- **Core loop:** Walk the route under a short horn, score checkpoints and hazard penalties, and pass the laptop after each turn. Best of five turns each.
- **Why it fits:** A clean run of the longest course takes about 41 s, so a 40 s horn decides the turn more often than 90 s does. It shortens the evening well below 15 minutes, which the creator may not want.

### 3. Fastest clean chess-piece run
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 board where the player captures targets in order while guards move on a beat. Each hit adds 5 s to the clock.
- **Core loop:** Capture targets in order, avoid guard lines, and clear all boards. Compare the fastest clean time on the leaderboard.
- **Why it fits:** Tests the challenge and rivalry feeling with a shared leaderboard. It drops the racing, parkour and distance score the creator asked for, so it breaks the main assumption of the brief.

Ruled out: battle (The brief is a distance race between two friends, not a sword fight. No combat was asked for, so battle does not fit.)

## Pick

**Walking rooftop route, 90 s turns, checkpoint score.** Option 1 keeps the creator's main wish: a rooftop race on one laptop with 90 s turns, passing the device, and best of five. The walk replaces the parkour jumps, and the void floor and hazards give the sense of gaps and pressure.

Said to the creator: The player walks in this tool: there is no jump, climb or sprint on PC. The void floor works as a gap to cross, hazard circles as obstacles to weave through, and the clock as pressure. Is a walking race still your game? The score is checkpoints (+100 each), minus 25 per hazard step, plus a finish bonus, not raw distance. A clean run of the longest course takes about 41 s, so a 90 s horn will usually not cut a run short. The match length also overflows: 10 turns of 90 s is 900 s before handovers and the countdown, and the match is capped at 900 s. Options: a 40 s turn (10 turns = 400 s plus handovers, which fits), or keep 90 s and play best of three.

## Prototype decisions

# Rooftop Walk Race: prototype plan

## 1. Look
- Night city rooftops in rain, neon signs in pink, cyan and amber on wet concrete.
- Camera at the player's eye height, looking along the route toward the glowing portal at the far end.
- Each checkpoint is a bright marker close to the path. Hazard circles are red and clearly visible on the floor.
- Void stretches: the rooftop floor ends and a dark rain-lit gap opens below. The player walks across it.

## 2. Story beats
- 0:00 card: "Rain on the rooftops. Get to the portal before the horn."
- Checkpoint 4 of 10 (about mid-route): a short memory line, e.g. "The old sign still hums up here."
- Last checkpoint: a line of story, no action promised.
- Time-out card (kind): "Time is up. You reached checkpoint N. Nice run."

## 3. Flow (one turn of 90 s, route of 10 checkpoints)
- 0:00 turn starts, short tone, label "Start the route" is avoided; first checkpoint label uses an arrival verb ("Reach the sign").
- 0:00-0:20 checkpoints 1-3, open straight path, no hazards.
- 0:20-1:00 checkpoints 4-7, hazard pairs and one void stretch.
- 1:00-1:10 calm stretch, no hazards, rain only.
- 1:10-1:30 checkpoints 8-10, densest hazards and the last void stretch.
- Portal: score, finish bonus, handover to the other player.

Route is built to be finishable: a clean run takes about 41 s at 2.4 m/s for the longest course, well under the 90 s turn. Expect most runs to finish.

## 4. Rules the player reads
- Walk with the keyboard to each checkpoint in order.
- Touch a red hazard circle and you are sent back a few steps.
- Checkpoints score 100 each. Each hazard hit costs 25.
- Reach the portal for a 300 finish bonus plus a time bonus.
- The horn ends the turn at 90 s. Your score at that moment counts, even mid-stretch.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 and a time bonus at the portal.
- Winner is decided by the score, not by checkpoints alone. This is the engine's rule. The creator's rule (furthest when the horn goes) differs: a player with more checkpoints can score lower after hazard hits.
- Tie-break: fewest hazard hits, then the earlier time at the last checkpoint reached.

## 6. What happens at the end
- Each turn ends at the portal or at the horn.
- After each turn the score is shown, then the laptop is passed.
- Best of five turns each. Results are compared after each turn, on one device.
- Match length: 10 turns of 90 s = 900 s before handovers, so the match fits the 15 minute target only with short handovers.

## 7. Playtest questions
- Does a 90 s turn feel too long for a walking course? Try a turn of about 40 s.
- Does the time-out card feel kind to a slow first-timer?
- Does the hazard penalty feel fair against the checkpoint score?
- Does the second player want a rematch straight away?
- Is the void stretch readable as a gap to cross?

Said to the creator: This is a walking race, not a parkour race: the player walks, there is no jump, climb or sprint. The void floor stands in for gaps, hazard circles for obstacles, and the 90 s horn for pressure. Keep the walking game or tell me what you would rather have. Also, the engine scores by checkpoints (+100 each, -25 per hazard step, plus a finish bonus), so the winner may differ from whoever is furthest. Our tie-break is fewest hazard hits, then earlier time at the last checkpoint. Note: the longest course takes about 41 s to run cleanly, so a 90 s turn will usually be finished and the horn will rarely decide. You may want a turn of about 40 s instead. The 15 minute match only fits 10 turns of 90 s with short handovers. Tell me which turn length you want.

## Build plan

1. Genre: runner, PC keyboard, take turns on one computer (player 1 at controls, player 2 in the group taking turns). No online race, no live leaderboard between devices.
2. Theme: night city rooftops, neon signs in pink, cyan and amber on wet concrete, rain. Camera at eye height looking along the route toward the portal.
3. Route: 10 checkpoints (units 10), spaced 2.5 to 9 m apart, first checkpoint and portal spaced by the same rule. Route length must stay within 99 m. Checkpoint markers close to the path.
4. Hazards: 8 red hazard circles, radius about 0.8 m, placed in pairs across checkpoints 4 to 10, densest between checkpoints 8 and 10.
5. Void stretches: two gaps where the rooftop floor ends and a dark rain-lit drop opens below. The player walks across them. Readable as a gap, marked by floor edge and rain light.
6. Controls: WASD to walk, mouse look, instant restart. No jump, climb, sprint, fight or shoot.
7. Turn length: 90 s per turn (creator's number). Horn at 90 s ends the run mid-route; score at that moment counts.
8. Time-out card: kind line stating the checkpoint reached and that the score counts, e.g. 'Time is up. You reached checkpoint N. Nice run.'
9. Story beats: 0:00 card 'Rain on the rooftops. Get to the portal before the horn.'; checkpoint 4 memory line 'The old sign still hums up here.'; last checkpoint story line with no action promised.
10. Key moment: the checkpoint 4 memory line and the first void stretch sit before two thirds of the route so slow players still meet them.
11. Flow: checkpoints 1-3 open and clear; checkpoints 4-7 hazard pairs and one void; calm rain-only stretch; checkpoints 8-10 densest hazards and last void.
12. Scoring (engine rule): +100 per checkpoint, -25 per hazard step, +300 finish bonus plus time bonus at the portal. Winner decided by score.
13. Tie-break: fewest hazard hits, then earlier time at the last checkpoint reached.
14. Result flow: after each turn show the score, then pass the laptop. Best of five turns each, compared after each turn on one device.
15. Rules card (3 to 5 lines): walk to each checkpoint in order; red circles send you back a few steps; checkpoints score 100, each hazard hit costs 25; reach the portal for 300 plus time bonus; the horn ends the turn at 90 s and your score then counts.
16. Clean-run check: longest course about 41 s at 2.4 m/s, so a 90 s turn will usually be finished and the cutoff rarely decides. Keep 90 s in the plan as the creator asked.
17. Match length: 10 turns of 90 s = 900 s before handovers; match fits the 15 minute target only with short handovers.
18. Sound: short built-in tones only; no music or voice designed in.
19. Checkpoint arrival: show label about 2 s, add points, play short tone. Nothing else happens there.
20. Playtest: verify turn length (try about 40 s), kindness of time-out card, hazard fairness, rematch desire, void readability.

Said to the creator: This is a walking course played on the keyboard, with no jumping, so the parkour gaps are void stretches you walk across and hazards send you back, as the approved plan says. The engine scores by checkpoints and points, not raw distance, so the winner is decided by score: 100 per checkpoint, minus 25 per hazard hit, plus a finish bonus. Your rule was furthest when the horn goes, and a player with more checkpoints can score lower after hazard hits, so the screen will show the score, not distance. Also, the longest course takes about 41 s to run cleanly, so a 90 s turn will usually be finished and the horn will rarely decide the winner. I kept your 90 s turn. If you want the horn to matter more, a turn of about 40 s is possible, but that changes the whole match length and is your call.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7947ea2; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":10,"hazards":8,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Say the player walks, offer void floor, hazards and clock in place of jumps: rv-wish-jump-climb; Three options from more than three shapes, differing on genre, time and goal; tactics option breaks the racing assumption: rv-options-list-more-than-you-keep; Runner on PC with keyboard, walked route, 4 to 10 checkpoints, checkpoint score: none; Keep the 90 s turn but explain the cutoff rarely decides; offer 40 s turn: none; Match length check: 10 turns of 90 s exceeds 900 s with handovers: none; Battle ruled out: the brief asks for a distance race, not combat: none; Tactics option as a fastest-clean-run with leaderboard: gn-tactics-race-leaderboard

**Prototype:** Walking race with void floor and hazards standing in for jumps: rv-wish-jump-climb; Time-out counts score, kind time-out card, key moment before last third: rv-race-not-finished; Clean-run time check and tie-break by hazard hits then time: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs and story lines: st-label-safe-verbs; Flow with a calm stretch and dense hazards late: pt-flow-runner-8min; Scoring by engine rule, 100 per checkpoint, -25 per hazard: rv-furthest-at-cutoff; Camera at walking height along route for key art: pt-ka-runner-camera; Route of 10 checkpoints, 8 hazards, 90 s turns, one player at the controls: none

**Build:** PC keyboard walking, no jump, WASD and instant restart: sp-pc-controls; Time limit set to the 90 s turn, not the 15 min match: cs-time-limit-range; Time-out card is kind and states the score counts; key moment placed before two thirds of route: rv-race-not-finished; Tie-break by fewest hazard hits then time at last checkpoint; score decides winner: rv-furthest-at-cutoff; Scoring fixed at +100, -25, +300 plus time bonus; rules card 3 to 5 lines: gn-runner-scoring; Route 10 checkpoints, spacing 2.5 to 9 m, within 99 m; clean run 41 s: none; Hazard placement in pairs, denser late, void stretches as walkable gaps: none; Take-turns mode on one computer, no online or live leaderboard: none; Checkpoint arrival uses label, points and tone only; no music or voice: none
