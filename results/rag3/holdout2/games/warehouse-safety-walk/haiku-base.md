## Options

### 1. Route Walk with Hazard Lanes
- **Genre:** runner
- **Pitch:** A solo walk through 6 ordered checkpoints across the 10 x 15 m bay, with forklift-lane hazard circles that send the trainee back to the last checkpoint, ending at a portal. The clock is 360 s; a run that runs out of time is logged as not completed.
- **Core loop:** Read the route, walk to the next checkpoint without entering a hazard circle, collect the checkpoint label and tone, and keep going to the portal. Each hazard hit adds a reset.
- **Why it fits:** Matches the creator's pitch of ordered checkpoints and hazard zones that send players back, and settles 'a walk' as a real floor walk with a 6-minute cutoff.

### 2. Timed Route with Reset Count
- **Genre:** runner
- **Pitch:** The same walking course, but with a stopwatch and no cutoff for the first pass. Trainees walk the route and the log records resets and total time, so supervisors can compare runs without a fail at 360 s.
- **Core loop:** Walk the route, count resets, finish at the portal. The run is logged with resets and time, and the 360 s limit is only shown as a target.
- **Why it fits:** Settles 'what if time runs out' differently: no automatic fail, and the record is resets first. It differs from option 1 on time, so the two can be compared.

### 3. Hazard Tactics Board Drill
- **Genre:** tactics
- **Pitch:** A chess-piece awareness puzzle on 6 x 8 boards with guards that move every 3.5 s. Trainees plan a route to targets while avoiding guard lines, which mirrors reading moving hazards.
- **Core loop:** Study the board, plan a path that captures targets in order, and avoid guard lines as they step on their beat.
- **Why it fits:** Offers a different way to practise spotting moving hazards, but it does not walk the floor, so it is a supplement rather than the main assessment.

Ruled out: battle (The brief asks for awareness of hazards on a walk, not fighting, and a sword battle with one fixed boss does not teach warehouse route awareness.)

## Pick

**Route Walk with Hazard Lanes.** The creator's main wish is a walked route of ordered checkpoints with hazard zones that send trainees back, ending at a portal, on the real floor. Option 1 delivers that directly, and its 360 s cutoff matches the brief.

Said to the creator: Your brief asks that each run be logged with fewest resets, and that the log serve as a formal pass or fail certificate. The engine ranks runs by checkpoints reached and time, not by resets alone, so the certificate will show resets and time side by side; the pass or fail rule is yours to set. The 6-minute limit is set by the engine for this course: a run that runs out of time ends as not completed, and the supervisor repeat you describe applies to that case. The route lengths must fit the 10 x 15 m floor, so 4 to 6 checkpoints with spacing under 5.46 m for 4 stops, or up to 8.18 m for 3 stops.

## Prototype decisions

## 1. Look
- Concrete training bay, 10 x 15 m, lit with plain indoor light so the floor reads clearly through the headset. The real room stays visible; only the floor is changed.
- Checkpoints are small upright green markers. Portal is a flat blue ring at the far end.
- Hazards are red floor circles about 0.6 m radius, each standing in a lane where a forklift runs.

## 2. Story beats
- 0:00 Intro card: "Forklift lanes are live. Walk the route. Keep clear of red."
- Checkpoint 1: "Reach the dock gate."
- Checkpoint 2: "Visit the pallet bay."
- Checkpoint 3 (key moment, about halfway): "Pass the loading bell." The bell tone plays and the trainee hears the reason for the route.
- Checkpoint 4: "Enter the cold store corridor."
- Checkpoint 5: "Find the fire door."
- Checkpoint 6: "Cross the last aisle."
- Portal: "Route clear. Well done."
- Time-out card: "Time is up. You reached checkpoint N. Your supervisor will walk the route with you."

## 3. Flow with times
- 0:00 intro card, 0:15 trainee stands at the start mark.
- Clean run of about 25 m at 0.5 to 1 m/s takes roughly 0:30 to 0:50, so each reset adds time.
- Hazard placement puts a hazard in the middle of each leg, visible from the last stop, so the trainee sees it before stepping.
- Checkpoint 3 (key moment) is reached at about 40% of the route, before the last third.
- Hard cutoff at 360 s.

## 4. Rules the player reads
- Walk to the checkpoints in order. Do not step into a red circle.
- Stepping into a red circle sends you back to the last checkpoint you reached and counts one reset.
- No jumping, climbing, running, or carrying. Walk only.
- Reach the portal to finish. Time runs out at 6 minutes.

## 5. Scoring (engine rule)
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- Plus a bonus at the portal.
- The trainee log records resets and time. Ties on score are broken by lower time.

## 6. What happens at the end
- Portal reached: log entry marked completed, with resets, time, and score.
- Time reaches 360 s: log entry marked not completed, with the checkpoint reached and score at cutoff. The time-out card shows the kind line above.
- Supervisor sees the log. Formal pass or fail is decided by the company process, not by the game.

## 7. Playtest questions
- Can a trainee read a 2 s label and remember it?
- Is the hazard visible from the previous stop in the real room?
- Does a clean run feel too short for 6 minutes, and does that matter for the training goal?
- Does the time-out card land kindly for slow or first-time walkers?
- Do the 5 hazards feel like real forklift risk or like a maze?

Said to the creator: The engine ranks runs by score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), not by fewest resets alone. The log records resets and time for your certificate process, and ties on score are broken by lower time. The time-out result is logged as not completed, with the checkpoint reached and score shown, which matches your brief. The game does not issue a formal certificate; your company process must do that.

## Build plan

1. Floor: runner on the 10 x 15 m bay, usable x -4.4 to 4.4 m and z -6.9 to 6.9 m; keep every stop and hazard centre inside this box.
2. Checkpoints: 6 stops in one ordered route, from start mark to the portal leg. Use 6 checkpoints, inside the 4 to 8 engine range.
3. Spacing: each leg between consecutive stops and from checkpoint 6 to the portal is 1.8 to 6 m straight line. Keep the whole route to about 25 to 30 m total and lay legs so no leg exceeds 6 m and no two points exceed 16.37 m.
4. Start mark: place at the near end (z about -6.0 m), with a clear spawn zone of 1.2 m around it. No hazard within 1.2 m of the start.
5. Hazards: 5 red circles, radius 0.6 m, one per leg (legs 1 to 5), placed beside the straight line, never on it, so a walkable 1.2 m lane remains. Keep 0.7 m between each hazard edge and any stop or the portal.
6. Hazard visibility: place each hazard so it is visible from the stop before it. Hazard 1 sits after checkpoint 1 or 2, not on the first step.
7. Checkpoint 3 (loading bell, key moment): place it at about 40% of route length, before the final third and before the two-thirds mark.
8. Portal: flat blue ring at the far end, behind checkpoint 6 on the route leg, with no turn of 180 degrees; the final leg should follow the route direction.
9. Labels: each checkpoint shows its label for about 2 s with a short tone on arrival. Labels per storyboard: 1 'Reach the dock gate.' 2 'Visit the pallet bay.' 3 'Pass the loading bell.' 4 'Enter the cold store corridor.' 5 'Find the fire door.' 6 'Cross the last aisle.' Portal 'Route clear. Well done.'
10. Intro card at 0:00 for about 15 s, then the trainee stands at the start mark at 0:15.
11. Time limit: timeLimit 360 seconds, the session length from the creator's brief. No turn limit.
12. Time-out card: 'Time is up. You reached checkpoint N. Your supervisor will walk the route with you.' N is the last checkpoint reached.
13. Scoring as engine: 100 per checkpoint reached, minus 25 per hazard hit, plus bonus at portal. Logged: resets, time, score, completed or not completed.
14. Tie-break for leaderboard: higher score, then lower time at portal or cutoff.
15. Players: solo, one walker at a time, no sound design beyond built-in tones, no jumping, climbing, running or carrying.
16. Clean-run check: at 0.5 to 1 m/s a 25 to 30 m route takes well under a minute, so clean runs are short against the 360 s limit; this is kept as the creator's design, and the time-out path remains for slow walkers.

Said to the creator: The engine ends a run at the portal or at the 360 s cutoff, and the score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. Your rule of fewest resets is not the engine's sort key; the log will show resets, time and score, and ranking uses score then lower time. Clean runs will finish well under the 6-minute limit at walking pace, so the cutoff mainly catches slow or first-time walkers. Hazards are placed beside each leg so they can be seen from the stop before. Checkpoint 3 sits at about 40% of the route, so slower walkers still meet the loading bell before the cutoff.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":5,"time_limit_s":360,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose runner genre for the ordered checkpoint walk with hazards and portal: rv-options-list-more-than-you-keep; Walking route on the MR floor at walking pace, checkpoints spaced within engine limits: pu-team-mixed-fitness; Hazard circles and route kept inside x -4.4 to 4.4 and z -6.9 to 6.9 with 0.6 m clearance: none; 360 s time limit as the creator's number: none; Resets logged as the ranking measure, reported back to creator: none; Tactics option kept as a supplement with guard beat 3.5 s: none; Battle ruled out because the brief is about route awareness: none; Lighting not discussed; indoor bay with steady light uses default preset: un-default-lighting

**Prototype:** Walk route of 6 checkpoints with arrival labels as story lines, avoiding verbs needing hands or speech: st-label-safe-verbs; Five red hazard circles placed mid-leg, visible from the last stop, each named by its forklift lane story: gn-runner-hazard-placement; Time-out ending with a kind line and the score reached shown in the log: rv-race-not-finished; Key moment (loading bell) at checkpoint 3, before the last third of the route: rv-race-not-finished; Tie-break by lower time; no furthest-at-cutoff rule since the winner is set by resets and score: none; Plain indoor lighting and no text in look notes so the real room stays readable in MR: none

**Build:** Route uses 6 checkpoints inside the engine range of 4 to 8 on a large floor: gn-runner-checkpoints-by-size; Leg spacing kept within 1.8 to 6 m and total route within the 16.37 m diagonal: gn-runner-checkpoints-by-size; Start mark clear of hazards by 1.2 m: cs-hazard-on-spawn; Hazards placed beside the straight line with 0.7 m clearance from stops, first hazard after checkpoint 1 or 2: cs-hazard-on-spawn; Time limit set to 360 s, the session length in the brief: cs-time-limit-range; Checkpoint 3 key moment at about 40% of route, before the last third: rv-race-not-finished; Time-out card with kind line and score at cutoff counting on the leaderboard: rv-race-not-finished; Tie-break set as score then lower time, and score decides ranking: rv-furthest-at-cutoff; Portal leg follows route direction to avoid a 180-degree turn: Engine limits: portal behind last stop; Labels 2 s with tone, no audio design beyond built-in tones: Engine limits: runner; Route fits within x -4.4 to 4.4 and z -6.9 to 6.9 usable floor: Engine limits: runner on this floor; Hazard radius 0.6 m as engine default: Engine limits: runner
