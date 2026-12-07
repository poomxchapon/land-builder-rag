## Options

### 1. Razor Line
- **Genre:** runner
- **Pitch:** One brutal course of ordered checkpoints where every section has a wide safe path and a tight shortcut threaded between hazard circles.
- **Core loop:** Run to the next checkpoint, choose the safe line or the risky gap, get sent back if you clip a hazard, learn the line, restart and shave time to the portal.
- **Why it fits:** It rewards practice and perfect routing, every mistake is visibly your own, and viewers can see at once when the leader goes for a shortcut.

### 2. Crossroads
- **Genre:** runner
- **Pitch:** Checkpoints are laid out so the path doubles back through a shared hazard field, and the best racing line through one leg sets up the next.
- **Core loop:** Study the field, plan the whole route, run it through the checkpoints in order, then refine the angles of approach to cut distance.
- **Why it fits:** It puts route planning ahead of reflexes and gives experienced players room to find different lines.

### 3. Three Trials
- **Genre:** runner
- **Pitch:** One continuous course in three acts: tight weaving, then long risky cuts, then a final gauntlet before the portal.
- **Core loop:** Clear each act checkpoint by checkpoint, balance speed against the risk of being sent back, and finish with the hardest stretch under pressure.
- **Why it fits:** It tests different skills and builds to a tense finish for the stream and the crowd in the lab.

Ruled out: battle (A sword fight against one fixed boss does not give you route finding or shortcuts through checkpoints.); tactics (A chess-piece puzzle with guards moving on a beat is about planning moves, not racing a fast route.); custom (The tool only builds runner, battle and tactics games, and runner already matches your pitch.)

## Pick

**Razor Line.** A safe line and a shortcut in every section is the most direct way to be punishing but fair. Anyone can finish, only precise players can win, and each gamble is easy to follow on stream.

Said to the creator: Check these before you plan the tournament around them. (1) The tool offers racing on separate copies with a leaderboard, but I have not confirmed that it times to the hundredth of a second or that one leaderboard syncs across 12 lab PCs. Test both on two machines, and have a backup such as screen recordings and a hand-kept results sheet. (2) Decide what 'clean time' means: no hazard hits at all, or any finished run with the time lost to knockbacks counted. I suggest the second for ranking, because a brutal course with a no-hit rule could leave few or no finishers. Also check whether the tool can record hits if you want a no-hit category. (3) With about 30 players and 12 machines you will need at least three heats. Later heats may learn routes by watching, so keep the course and stream hidden from waiting players, or give everyone equal practice time. (4) I have not assumed any spectator view for the stream. Plan on screen capture from the lab PCs.

## Prototype decisions

# Razor Line: prototype decisions

## 1. Look
- Dark floor with a thin bright route grid, so shapes read clearly on lab monitors and on the stream.
- Hazards are solid red circles with a hard white rim. The rim is the exact edge of the knock-back, with no hidden padding.
- The next checkpoint is a tall cyan marker with its number. Later checkpoints are dim.
- The exit portal is gold and visible from far off.
- The safe path and the shortcut get no labels. Players find the lines by reading the gaps.

## 2. Story beats
1. Start: "The Razor Line. One course. Your mistakes only."
2. Checkpoints 1 to 3: warm-up, with wide gaps and obvious shortcuts.
3. Checkpoints 4 to 7: the squeeze, with tighter gaps and larger detours.
4. Checkpoints 8 to 10: the razor, where the best shortcuts sit between close circles.
5. Portal: "Line complete." followed by your time.

## 3. Flow with times
Target times are estimates to confirm in playtest.
- Briefing: about 1 minute, rules on screen.
- Practice: 20 minutes of free runs to learn the course.
- Tournament: 25 minutes, unlimited restarts, best clean time counts.
- One run: a perfect shortcut line aims for about 75 seconds. A careful safe line aims for about 120 seconds.
- Final: the crowd and stream review the leaderboard and the leader's run.

Practice and tournament windows are run by your organisers by the clock. The game itself has no time limit.

With about 30 players and 12 machines, run three heats of up to 12. Each heat gets the same practice and tournament time, shortened if the room booking requires it. Within a heat, everyone plays their own copy at once.

## 4. Rules the player reads
1. Move with the keyboard.
2. Touch the checkpoints in order.
3. Touch a red circle and you are sent back to your last checkpoint. The clock keeps running.
4. Every section has a wide safe way and a tight fast way.
5. Reach the portal to post a time.
6. A clean run means no hazard touched. Only clean runs count for the title.
7. Restart as often as you like.

## 5. Scoring
- Winner: the fastest clean time to the portal on the shared leaderboard.
- Times are shown to the hundredth of a second, if the tool's timer supports it. This must be checked before the event.
- A run with a knock-back can be finished for practice but does not count for the title. If the leaderboard cannot filter these out, a marshal checks the winning run, or players restart after any hit.
- Ties: the player who set the time first ranks higher, judged by organisers.

## 6. What happens at the end
- The portal shows your time and whether the run was clean, then offers an instant restart.
- When the heat window closes, organisers freeze the standings.
- The best clean time across all heats takes the title. The top three are announced to the room and the stream.

## 7. Playtest questions
1. Can your strongest runner finish clean within 20 minutes of practice? Can a typical member?
2. Does every knock-back feel like the player's own mistake? Does any rim look clear but still hit?
3. Does each shortcut save enough time (aim for 3 to 6 seconds) to be worth the risk?
4. Is there an unintended skip that breaks the course?
5. Does the timer show hundredths, and does the leaderboard separate clean runs?
6. Can stream viewers tell when the leader takes a shortcut?
7. Do all 12 lab machines run at the same speed and handle diagonal key presses the same way?

Said to the creator: Razor Line is planned as 10 checkpoints and 40 hazard circles, getting tighter in three stages, with no in-game time limit. Each player runs their own copy, and with 12 machines for about 30 people I suggest three heats. Before the tournament, please check two things in a test run: that times show to the hundredth, and that the leaderboard can tell clean runs from runs with a knock-back. I have not confirmed either. The run times of about 75 to 120 seconds are targets for your playtest to confirm.

## Build plan

# Razor Line: build plan

1. **Build target:** genre runner, PC, keyboard only. One player per copy, up to 12 copies at once. No time limit and no turn limit. Every machine gets the identical fixed course, with no randomness.
2. **Course:** start, then checkpoints 1 to 10 in strict order, then the gold exit portal. That is 11 legs and 40 static hazard circles. The portal opens only after checkpoint 10.
3. **Movement:** one constant run speed V, suggested 5 m/s. Diagonal movement is normalised to the same speed. Movement and timing must not depend on frame rate. If the tool fixes a different speed, scale every leg length to keep the times in item 6.
4. **Sizes:** player collision radius 0.3 m (0.6 m wide). Hazard radius 0.8 to 2.0 m. A knock-back happens exactly when the player's body touches the white rim, with no padding.
5. **Hazards and gaps** (gap means clear space between two rims):

| Legs (named by end checkpoint) | Hazards per leg | Total hazards | Shortcut gap | Safe path minimum width |
|---|---|---|---|---|
| 1 to 3, warm-up | 3 | 9 | 1.4 m | 3.0 m |
| 4 to 7, squeeze | 4 | 16 | 1.1 m | 2.5 m |
| 8 to 10, razor | 5 | 15 | 0.85 m | 2.2 m |
| 10 to portal, run-out | 0 | 0 | none | open |

6. **Leg times and path lengths at 5 m/s:**

| Legs | Shortcut each | Safe each | Saving each |
|---|---|---|---|
| 1 to 3 | 6 s (30 m) | 9.5 s (47.5 m) | 3.5 s |
| 4 to 7 | 7 s (35 m) | 11.5 s (57.5 m) | 4.5 s |
| 8 to 10 | 8 s (40 m) | 13.5 s (67.5 m) | 5.5 s |
| Run-out | 5 s (25 m) | 5 s (25 m) | 0 s |

   The totals are 75 s on the shortcut line and 120 s on the safe line.
7. **Shortcut design:** each of legs 1 to 10 has one wide safe path and one tight shortcut. In the warm-up the shortcut is a straight, obvious gap. In the squeeze it has one change of direction. In the razor it has two, each workable with 8-direction key input. No path is labelled. Block any route that skips more than the intended shortcut.
8. **Knock-back:** return to the last touched checkpoint, or to the start before checkpoint 1. The clock keeps running and the run is marked not clean. Place every respawn point at least 2 m from any rim.
9. **Checkpoints and look:** touch radius 1.0 m. The next checkpoint is a tall cyan numbered marker and later ones are dim. Use a dark floor with a thin bright grid, solid red hazards with a hard white rim, and a gold portal visible from far off. The camera should show the whole of the current leg, including both paths.
10. **Timer:** starts on the first movement input and stops on portal contact. Show it on screen as seconds with two decimals.
11. **Restart:** one key restarts the whole run instantly, resetting the timer, checkpoints and clean mark. Offer it during the run and on the finish screen.
12. **Text:** start: "The Razor Line. One course. Your mistakes only." Finish: "Line complete." followed by the time and CLEAN or NOT CLEAN.
13. **Rules on screen:**
    1. Move with the keyboard.
    2. Touch the checkpoints in order.
    3. Touch a red circle and you are sent back to your last checkpoint. The clock keeps running.
    4. Every section has a wide safe way and a tight fast way.
    5. Reach the portal to post a time.
    6. Only clean runs (no hazard touched) count for the title.
    7. Restart as often as you like.
14. **Leaderboard:** shared, ranked by fastest clean time. If it cannot exclude runs that are not clean, a marshal checks the leading times. Organisers settle ties (earlier time wins) and run the heat clock.
15. **Check before the event:** hundredths on both timer and leaderboard, clean-run filtering, equal speed on all 12 machines, real shortcut savings of 3 to 6 s, and no unintended skips.

Said to the creator: I've written the build plan: 10 checkpoints, 40 fixed hazards, and shortcuts that get tighter in three stages, aiming for about 75 seconds on the fast line and 120 on the safe one. The speed, sizes and gap widths are my starting values, so tune them in playtest. Before the tournament, confirm that the leaderboard shows hundredths and can separate clean runs. If it can't filter them, have a marshal check the leading times.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":10,"hazards":40,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
