## Options

### 1. Depot Dash
- **Genre:** runner
- **Pitch:** Players sprint through a row of checkpoints named after the company's depots, dodging hazard circles that knock them back to the last checkpoint, and reach the finish portal to log a time. Departments race for the best average.
- **Core loop:** Sprint between depot checkpoints, avoid knockback hazards, reach the portal, post time to leaderboard, next player steps up within the 90-second limit.
- **Why it fits:** Matches the pitch exactly: checkpoints named after depots, knockback hazards, a finish portal, a fastest-time leaderboard, and a hard 90-second cap suited to rotating players. Keyboard-only PC play works, and the runner's simple controls suit players who haven't gamed since Pac-Man. Four-racer on-screen mode is supported by the race option.

### 2. Boss Crash Battle
- **Genre:** battle
- **Pitch:** Players fight a sword battle through chapters to reach a single fixed boss, with the boss as the comedic centerpiece for the room to cheer at.
- **Core loop:** Chapter combat with sword strikes, progress toward the fixed boss, defeat or fall to the boss, hand off to the next player.
- **Why it fits:** Delivers the laughing-at-the-boss moment, but the chapter structure and fixed boss don't fit a 90-second hard cap well, and it gives no natural per-run time for a leaderboard or department averages.

### 3. Puzzle Sprint
- **Genre:** tactics
- **Pitch:** Players solve chess-piece puzzles on 6 x 8 boards while guards move on a beat, racing to finish each board.
- **Core loop:** Move pieces to solve a board before guards catch the player, advance to the next board, time the run.
- **Why it fits:** Has timing and a leaderboard, but its puzzle-solving pace and thinking demand conflict with loud, fast party play and the wide mix of players, and it lacks the checkpoint and knockback energy the pitch asks for.

Ruled out: battle (Fixed boss and chapter structure do not produce a clean timed run for leaderboards, and the cap cuts the chapters short.); tactics (Puzzle-solving pace and planning demands clash with fast, loud party play and do not match the checkpoint and knockback concept.)

## Pick

**Depot Dash.** Depot Dash is the only option that matches the requested checkpoints, knockback hazards, finish portal, and timed competition. Its short runs fit the 90-second cap and rotating players, and it supports the department leaderboard directly.

Said to the creator: Going with Depot Dash as a runner: checkpoints named after your depots, hazard circles that knock players back, a finish portal, and per-run times feeding a department leaderboard within the 90-second limit. Four-racer on-screen mode is in scope as a race option. The boss-crash moment from the battle genre was not picked because it doesn't fit the timed format; it can be revisited if you want a separate bonus.

## Prototype decisions

# Depot Dash: Prototype Decisions

1. **Look**
   - Side-on or slight top-down 2D lane with a bright, flat palette so the big canteen screen reads well from across the room.
   - Each checkpoint is a labelled depot sign (e.g. "North Hub", "Dockside", "Warehouse 4") with a glowing marker.
   - Hazard circles are bold red rings that pulse before they strike.
   - The finish is a large spinning portal.
   - A four-lane strip is shown when several players race, each lane in a different colour with a name tag.

2. **Story beats**
   - Minimal. A one-line intro card: "Deliveries are late. Get the parcel to HQ before the clock runs out."
   - Each depot sign gives a short quip on pass ("Dockside: mind the crates!").
   - The finish card reads "Delivered!" with the player's time.

3. **The flow, with times**
   - 0:00 Intro card (3 s), then countdown 3-2-1 (3 s).
   - 0:06 Run starts. Player sprints from the start line through the checkpoints in order.
   - Each checkpoint is a sign that, when touched, becomes the player's respawn point.
   - Hazard circles knock the player back to the last checkpoint with a short stun (about 0.8 s).
   - Target run length: 45 to 70 s for a skilled player, with a hard cap of 90 s from run start.
   - Finish portal: touching it stops the clock and shows the time.
   - At 90 s the run ends automatically and the next player steps up.

4. **The rules the player reads**
   - "Reach every depot in order."
   - "Red circles send you back to the last depot you passed."
   - "Reach the portal to log your time. You have 90 seconds."
   - Controls shown on the intro card: arrow keys or WASD to move, space to sprint.

5. **Scoring**
   - Score is the completion time in seconds (lower is better).
   - Incomplete runs within 90 s are logged as DNF and excluded from averages.
   - Leaderboard lists individual best times. Department score is the mean of each department's best times across the event.

6. **What happens at the end**
   - Finish: time logged, leaderboard updates, next player prompted.
   - Timeout: "Out of time" card, run logged as DNF, next player steps up.
   - When the event ends, the screen shows the department ranking and the top individual times.

7. **Playtest questions**
   - Is 90 s enough for a first-timer to finish a run, or should the route be shorter?
   - Do the knockback hazards feel fair, or too punishing?
   - Does the four-lane race stay readable on the canteen screen?
   - Do the depot quips get laughs, or do they slow the flow?
   - Are the controls learnable in one attempt for players who have not gamed in years?

**Plan numbers:** 8 checkpoint units, 6 hazard circles, 90 s time limit, no turn limit, up to 4 players at once.

Said to the creator: I've written the Depot Dash prototype decisions: a bright, readable look for the canteen screen, depot-named checkpoints, six knockback hazard circles, a 90-second hard cap per run, and up to four lanes racing at once. Scoring uses completion time, with department averages for the competition. Playtest questions cover route length, hazard fairness, and whether the four-lane view stays readable on the big screen.

## Build plan

1. **Genre:** runner (2D side-on or slight top-down lane, keyboard on PC, bright flat palette readable on a large canteen screen).
2. **Checkpoints (units):** 8 depot checkpoints, in order, each a labelled sign (e.g. North Hub, Dockside, Warehouse 4) with a glowing marker. Touching one makes it the respawn point.
3. **Hazard circles:** 6 bold red rings that pulse before striking; touching one sends the player back to the last checkpoint passed with an ~0.8 s stun.
4. **Finish:** one large spinning portal after the last checkpoint. Touching it stops the clock and shows the time.
5. **Time limit:** 90 s hard cap from run start; the run ends automatically at 90 s and is logged as DNF.
6. **Turn limit:** none.
7. **Players at once:** up to 4 (race mode with four coloured lanes and name tags).
8. **Intro sequence:** intro card for 3 s ("Deliveries are late. Get the parcel to HQ before the clock runs out." plus controls: arrow keys or WASD to move, space to sprint), then a 3-2-1 countdown for 3 s; run starts at 0:06.
9. **Rules card text:** "Reach every depot in order." / "Red circles send you back to the last depot you passed." / "Reach the portal to log your time. You have 90 seconds."
10. **Depot quips:** one short line shown on each checkpoint pass (e.g. "Dockside: mind the crates!"). Keep them brief so they do not slow the flow.
11. **Finish card:** "Delivered!" with the player's time.
12. **Timeout card:** "Out of time", run logged as DNF, next player prompted.
13. **Scoring:** completion time in seconds, lower is better. DNF runs excluded from averages.
14. **Leaderboards:** individual best times list; department score = mean of each department's best times across the event.
15. **Event end screen:** department ranking plus top individual times.
16. **Playtest checks to build in:** log finish rate, average time, and DNF count so route length and hazard difficulty can be tuned (target finish time 45 to 70 s for a skilled player).

Said to the creator: Build plan is ready for Depot Dash: 8 depot checkpoints, 6 hazard circles, a 90-second limit with no turn limit, and up to 4 players racing at once on the canteen screen. The intro card, countdown, rules text, quips, finish and timeout cards, and department leaderboard all follow the approved prototype. I also added logging for finish rate, average time, and DNF count so you can check whether the route and hazards are fair during the party.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":6,"time_limit_s":90,"turn_limit_s":null,"players_at_once":4}
