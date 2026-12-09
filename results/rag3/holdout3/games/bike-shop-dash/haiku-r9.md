## Options

### 1. Pothole Dash
- **Genre:** runner
- **Pitch:** A short walking course on the laptop. Six checkpoints lead to the portal, and the hazard circles are drawn as potholes and swinging car doors. Each run is capped at 120 s, and the fastest finish this month takes the top spot.
- **Core loop:** Walk with the keys through a 35 m course, hitting six checkpoints in order and dodging potholes that send you back. The first leg is gentle so newcomers learn the controls, and later legs are tighter. The run ends at the portal, and the time is posted to the monthly leaderboard.
- **Why it fits:** It is a short, one-player walking course, and a clean run takes about 15 s, so people can try several times while waiting. Early legs are gentle and later legs are tighter, which gives the speedy, weaving feel the owner asked for. A monthly fastest-time list fits the owner's winner rule directly.

### 2. Long Block Weave
- **Genre:** runner
- **Pitch:** A longer course of ten checkpoints across roughly 99 m, with the same pothole and car-door hazards. It rewards steady, careful weaving rather than a quick sprint.
- **Core loop:** Walk a long route with ten checkpoints, dodging hazards that send you back to the last checkpoint. A clean run takes about 41 s, and the 120 s cap still applies, so a run that goes badly can still finish.
- **Why it fits:** It stays under the two-minute session limit and uses the same keyboard walking. The longer route gives a more involved run for people who stay to watch the board, and the time list still decides the winner.

### 3. Points Dash
- **Genre:** runner
- **Pitch:** The same six-checkpoint course, but the leaderboard ranks by points rather than by time. Each checkpoint adds points and each hazard step takes some away, all within the 120 s play cap.
- **Core loop:** Walk the course for the highest score in 120 s, collecting checkpoint points and losing points for each hazard step. A run that finishes early can still score, and the leaderboard is ranked by points.
- **Why it fits:** It is solo and under two minutes, and the leaderboard stays visible to people waiting. It tests whether a points race would be more fun than a fastest-time race, but it changes the owner's winner rule.

Ruled out: battle (The owner said the shop laptop is keyboard only with no mouse, but battle aiming on PC uses the mouse, so it cannot be played as asked.); tactics (The owner said the laptop is keyboard only with no mouse, but tactics boards on PC are played by clicking squares with the mouse, so it cannot be played as asked.)

## Pick

**Pothole Dash.** Pothole Dash keeps the owner's fastest-time winner rule, fits a keyboard-only PC, and gives a clean run of about 15 s so customers can retry while they wait. The ramp from gentle first leg to tighter later legs covers the mix of adult and child players without needing a difficulty setting.

Said to the creator: On PC the character walks with the keys. It cannot jump, climb or sprint, so the course is a walking dodge course. Battle and chess-puzzle games need the mouse, so I ruled them out for a keyboard-only counter laptop. The fastest-time list will rank the winner, but I cannot confirm from here that the list can be wiped on the 1st, so please check that part with the tool before the first monthly reset.

## Prototype decisions

# Pothole Dash: prototype plan

1. **Look**: A bike-shop-style lane seen from the player's eye, in daylight. Potholes are dark, rimmed circles on grey tarmac. Car doors are pale panels that swing open at the edge of the path. Hazard circles are drawn to read as potholes and doors, with a warm yellow path marking the route. Palette: grey road, yellow guide line, red hazard rims, green checkpoint glow.

2. **Story beats**: A short card on start: "Get through the lane before the next customer is called." The portal is "The workshop door." Checkpoint labels are places passed or short arrival lines, e.g. "Past the bike rack", "Round the van", "Under the awning", "Past the tyre stack", "By the open door", "Through to the workshop".

3. **Flow with times**:
 - 0:00 start card and first view.
 - 0:05 to 0:20 checkpoint 1, an easy straight with no hazards.
 - 0:20 to 0:45 checkpoint 2, one hazard pair at the side.
 - 0:45 to 1:10 checkpoint 3 and 4, tighter zig-zag with potholes and doors.
 - 1:10 to 1:35 checkpoint 5 and 6, densest hazards.
 - About 1:40 portal, then the score and monthly board.
 - The clock is 120 s. A clean run is about 15 s of walking, so there is room for several tries in one session.

4. **Rules the player reads**: Walk with the arrow keys or WASD. Hit the six checkpoints in order. Touching a pothole or an open car door sends you back to the last checkpoint and costs 25 points. The run ends at the portal or when the 120 s clock runs out.

5. **Scoring**: +100 per checkpoint, -25 per hazard hit, +300 at the portal, plus a time bonus. The monthly board ranks by fastest finish time, as the creator asked.

6. **End of run**: Reaching the portal posts the time to the monthly leaderboard. A run that hits the 120 s limit before the portal ends with no time posted. If someone leaves halfway, the next person starts a fresh run.

7. **Playtest questions**:
 - Do newcomers finish checkpoint 1 without help?
 - Does the second half feel tighter without feeling unfair?
 - Do people try again within one wait?
 - Are the potholes and doors read correctly at a glance?
 - Does the board stay readable for the monthly reset on the 1st?

Said to the creator: This is a solo walking course: you walk between six checkpoints in order and keep out of the pothole and car-door circles. There is no jumping, climbing or fighting. The engine ends a run at the portal, or at the 120 s limit if you do not reach it. The score is 100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the portal. The monthly winner is still the fastest finish time, as you asked; the score is shown for players but does not decide the winner. The 120 s limit fits within a clean run's 15 s and the course's 35 m route, so it will rarely decide a run.

## Build plan

1. Genre: runner, PC keyboard (WASD or arrow keys). No real floor.
2. Route: 6 checkpoints in order, 35 m total course, spaced 2.5 to 9 m apart, portal at the end.
3. Checkpoint labels (shown about 2 s on arrival): "Past the bike rack", "Round the van", "Under the awning", "Past the tyre stack", "By the open door", "Through to the workshop".
4. Start card: "Get through the lane before the next customer is called." Portal label: "The workshop door".
5. Leg 1 (checkpoint 1): straight, no hazards, teaches the controls.
6. Leg 2 (checkpoint 2): one hazard pair at the side.
7. Legs 3 to 4 (checkpoints 3 and 4): zig-zag with potholes and car doors.
8. Legs 5 to 6 (checkpoints 5 and 6): densest hazards, the tightest section.
9. Hazards: 8 total, about 0.8 m radius. Pothole = dark rimmed circle on grey tarmac. Car door = pale panel swinging open at the path edge. Touching either sends the player back to the last checkpoint and costs 25 points.
10. Visuals: daylight bike-shop lane, grey road, yellow guide line on the route, red hazard rims, green checkpoint glow.
11. Score: +100 per checkpoint, -25 per hazard hit, +300 at the portal plus a time bonus.
12. Time limit: 120 s per run, as the creator set. A run that reaches the time limit before the portal ends with no time posted.
13. Time-out ending: the last card says a kind line about how far the player got. Rules state that the run ends at time-out with no time posted.
14. Leaderboard: monthly board ranks by fastest finish time. Board must be wipeable on the 1st.
15. Run reset: if a player leaves midway, the next player starts a fresh run.
16. Rules card (3 to 5 short lines): walk with arrow keys or WASD; hit checkpoints in order; red potholes and car doors send you back and cost 25 points; reach the portal fast for a bonus.
17. Players at once: 1.
18. Playtest focus: newcomers finishing leg 1 unaided, tightness of the second half, retries within one wait, readability of potholes and doors, board readability at monthly reset.

Said to the creator: The game is built as a PC keyboard runner, not on the Quest floor, since the shop laptop is the target. A clean run takes about 15 s, so the 120 s limit will rarely decide a finish. If you want the time limit to decide who is furthest when time runs out, a turn of at most about 40 s would do it; that change is yours to make. Winners are decided by fastest finish time on the monthly board, as you asked.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":8,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick a runner course with an untimed, gentle first leg so newcomers can learn the controls: sp-untimed-practice-opening; Use an authored ramp from gentle early legs to tighter later legs instead of a difficulty setting: th-flow-no-adaptive-difficulty; Keep the session under two minutes with a 120 s cap and a visible leaderboard for people waiting: pu-busy-booth-two-minute-score-loop; Use six checkpoints at 5 m spacing so a clean run is about 15 s, inside the PC runner limits: none; Keep the 120 s play length and walking-only movement from the engine limits: none; Keep the monthly fastest-time winner rule the owner asked for: none; Offer three different runner shapes and pick the one that keeps the owner's winner rule: rv-options-list-more-than-you-keep

**Prototype:** Look: daylight lane with potholes and car doors drawn as hazard circles: cs-key-art-ui-text; Checkpoint labels as places passed, not hand actions: st-label-safe-verbs; Escape-like framing: a lane closing before the next customer, with the time limit named in story: st-escape; Flow in four stages: easy start, tighter middle, densest end, with a short clean run: pt-flow-runner-2min; Keep 6 checkpoints and 8 hazards, inside the 4 to 10 checkpoint limit: pt-flow-runner-2min; 120 s time limit set from the brief, ends a run that does not reach the portal: none; Monthly leaderboard by fastest finish, with the score shown but not deciding the winner: none; Solo play, one player at a time, reset for the next person if someone leaves: none

**Build:** Runner on PC keyboard, 6 checkpoints, 35 m route: engine limits: runner on PC; 120 s limit kept at the creator's number: facts: one play lasts 120 s; Time-out ending with kind last card and no time posted: rv-race-not-finished; Key moment placed in legs 3 to 6, before the last third: rv-race-not-finished; Score rules: +100, -25, +300 plus time bonus, 3 to 5 rule lines: gn-runner-scoring; Monthly fastest-finish leaderboard, winner by fastest time: facts: what ends a go and decides the winner; Hazards as potholes and car doors, 0.8 m radius: engine limits: runner; Single player at once, fresh run on leave: facts: play mode solo
