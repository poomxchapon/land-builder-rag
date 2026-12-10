## Options

### 1. Depot Dash
- **Genre:** runner
- **Pitch:** A short, bright sprint through your depots in delivery order, dodging hazard circles to reach the finish portal before 90 seconds run out.
- **Core loop:** Steer with the keyboard to the next named depot, time your way past hazard circles, get sent back if you touch one, finish at the portal, post your time and hand over the keyboard.
- **Why it fits:** It is what you asked for. The rules are clear within seconds for non-gamers, setbacks are visible to the whole canteen, and times compare directly.

### 2. Rush Hour Run
- **Genre:** runner
- **Pitch:** The same depot route, with fewer checkpoints and tightly packed hazards, so nearly every go has a spectacular setback.
- **Core loop:** Dash into a crowded stretch, risk the tight gap or take the wider way round, get sent back, try again against the clock.
- **Why it fits:** It gives the most laughs and tension, but players who haven't gamed in years may often fail to finish, which makes department averages harder to score.

### 3. The Long Haul
- **Genre:** runner
- **Pitch:** A grand tour of more depots with gentle hazards at first and a nasty final approach to the portal.
- **Core loop:** Learn the controls on the easy opening legs, keep up speed through the middle, then survive the last gauntlet.
- **Why it fits:** Beginners get early success and gamers can fight over seconds at the end, but longer goes mean a slower queue.

Ruled out: battle (A sword fight against a fixed boss has no depot route or finish portal, and is harder for occasional players.); tactics (A chess-piece puzzle is quiet and thoughtful, not a loud dash.)

## Pick

**Depot Dash.** Depot Dash suits a mixed crowd best. Aim for a clean run of about 30 to 45 seconds, leaving room for mistakes inside the 90 second limit. Put a gentle opening first and the funniest hazards near the end.

Said to the creator: Four people racing on screen at once is not possible on your single PC: one player is at the controls at a time. You can take turns on the big screen with colleagues watching. Racing on separate copies with a leaderboard is also supported, but it does not put four racers on one screen. With about 60 staff, 90 seconds each is up to 90 minutes of play before handovers, so allow around two hours or limit the number of players per department. Please check in a test build that the 90 second cut-off works as you want, as I can't confirm the tool enforces it. Plan to work out department averages yourselves, and decide beforehand how an unfinished run counts (for example as 90 seconds). Send me your depot names in route order. Also, by 'the boss crashes', do you mean your own manager having a go and hitting hazards, or a boss character in the game? The dash has no boss character, so I have assumed you mean your real boss.

## Prototype decisions

# Depot Dash: prototype decisions

## 1. Look
- Bright, flat, top-down depot yard that reads from the back of the canteen.
- 5 checkpoints, each a large depot sign with its number and name. Names are placeholders (Depot 1 to Depot 5) until you send the real ones.
- 8 hazard circles in bold red with a warning edge, clearly different from the checkpoints.
- The next depot is highlighted. The finish portal is the biggest, brightest object on the course.
- The countdown is large and always visible.

## 2. Story beats
1. The last parcel of the quarter has to go out.
2. Depots 1 and 2: easy pickups, one hazard on each leg, so new players learn the keys.
3. Depots 3 and 4: two hazards on each leg.
4. Depot 5: two hazards, the last squeeze.
5. Portal: parcel delivered.

## 3. Flow and times
| Part | Time |
|---|---|
| Next player sits down, gives name and department | about 20 s |
| Run | 90 s at most |
| Result read out, hand over | about 10 s |

- Aim for a clean run: 35 to 45 s. A first-timer with a few knock-backs: 60 to 80 s.
- All 60 staff at up to 2 minutes each is about 2 hours. For a 1 hour slot, have about 30 people play, the same number from each department.

## 4. Rules the player reads
- Move with the keyboard.
- Visit the depots in order, 1 to 5, then enter the portal.
- Touch a red circle and you are sent back to your last depot. The clock keeps running.
- At 90 seconds you are out. Next driver!

## 5. Scoring
- Your score is your finish time. Lower is better.
- One scored go per person. Practice goes would favour whoever queues twice.
- For the department average, a run that times out counts as 90 s.
- The department with the lowest average wins. The host works out the averages from the leaderboard times and a note of each player's department.
- Each department needs at least 3 players to qualify.

## 6. What happens at the end
- Finishers see their time and go on the leaderboard.
- Timed-out players see how many depots they reached, then hand over.
- After the last run, the host announces the fastest driver and the winning department.

## 7. Playtest questions
- Can someone who last played Pac-Man reach Depot 2 without help?
- Do most first-timers finish inside 90 s? If fewer than about two in three do, shrink or remove hazards.
- Can the back of the canteen see who got knocked back, and is it funny?
- Do later players gain much by watching the course first? If so, consider the order departments play in.
- How long does a real handover take?

Said to the creator: The plan is 5 depots, 8 hazard circles and a 90 second cut-off. Four people racing on screen at once isn't possible here: one player is at the controls at a time. Instead, people can take turns on the big screen, or race on their own copies and compare times on a leaderboard. I've planned for turns, so everyone can watch the crashes. Plan to add up department averages yourselves. At about 2 minutes per person, all 60 staff would take around 2 hours. Please send me your depot names in delivery order, and if you have more or fewer than 5, tell me which to use.

## Build plan

# Depot Dash: build plan

1. **Game type:** runner, PC, keyboard, one player at a time on the canteen screen.
2. **Yard:** 40 x 24 m, flat and bright, top-down, with the whole course visible at once. Coordinates below are (x, y) in metres from the bottom-left corner.
3. **Player:** starts at (3, 4). Speed 4 m/s. Arrow keys and WASD both work. No jump, sprint or other buttons.
4. **Depots (checkpoints, radius 1.2 m), visited in this order:**
   - Depot 1 (35, 4)
   - Depot 2 (35, 20)
   - Depot 3 (19, 7)
   - Depot 4 (3, 20)
   - Depot 5 (3, 11)

   Each has a large sign with number and name. Highlight only the next one. Names stay as placeholders until the real ones arrive.
5. **Finish portal:** (33, 9), radius 1.5 m, the brightest object on the course. It works only after all 5 depots.
6. **Hazards:** 8 bold red circles with a warning edge. Each slides back and forth, centred on the point given. "Period" is one full there-and-back.

| No. | Leg | Centre | Radius | Slides | Each way | Period |
|---|---|---|---|---|---|---|
| 1 | Start to D1 | (19, 4) | 1.2 m | up and down | 2.5 m | 5 s |
| 2 | D1 to D2 | (35, 12) | 1.2 m | left and right | 2.5 m | 5 s |
| 3 | D2 to D3 | (29.7, 15.7) | 1.2 m | across the path | 2.5 m | 4 s |
| 4 | D2 to D3 | (24.3, 11.3) | 1.2 m | across the path | 2.5 m | 4.5 s |
| 5 | D3 to D4 | (13.7, 11.3) | 1.2 m | across the path | 2.5 m | 4 s |
| 6 | D3 to D4 | (8.3, 15.7) | 1.2 m | across the path | 2.5 m | 4.5 s |
| 7 | D4 to D5 | (3, 17) | 1.0 m | left and right | 2.5 m | 3.5 s |
| 8 | D4 to D5 | (3, 14) | 1.0 m | left and right | 2.5 m | 4 s |

7. **Knock-back:** touching a red circle returns the player to the last depot reached, or to the start. The clock keeps running. Control returns after 1 s. Add a loud crash sound, a screen shake and a large "CRASH!" message.
8. **Clock:** a large 90 s countdown, starting on the first movement key. At 0 the run ends, shows "Time's up" and the number of depots reached (0 to 5), then "Next driver!".
9. **Before each run:** the player enters name and department, for example "Sam - Transport". Show the four rules:
   - Move with the arrow keys or WASD.
   - Visit depots 1 to 5 in order, then enter the portal.
   - Touch a red circle and you go back to your last depot. The clock keeps running.
   - At 90 seconds you are out.
10. **Leaderboard:** finish times to 0.1 s, fastest first, with name and department. One scored go per person, enforced by the host.
11. **Department result (worked out by the host):** average each department's times, counting a timed-out run as 90 s. At least 3 players to qualify. Lowest average wins. Note timed-out players by hand.
12. **Test before the party:**
    - The straight route is about 125 m, or about 31 s of pure movement. A clean run should take 35 to 45 s.
    - At least two in three first-timers should finish. If not, shrink hazards to 0.9 m radius or lengthen their periods by 1 s.
    - Check that no hazard touches a player waiting at the start or at a depot.
    - Check whether hazards 4 and 5 stray into the final run to the portal, and whether that feels fair.
    - Check that signs and the countdown read from the back of the canteen.

Said to the creator: Here is the build plan for Depot Dash. Four people racing on the same screen isn't possible with this tool, because each game has one player at the controls. The plan has people take turns on the big screen and compare times on the leaderboard. If you have spare PCs, people could also race on their own copies.

The host will need to work out the department averages and keep a note of anyone who times out. For the laughs, put the boss at the keyboard: every knock-back gets a big "CRASH!". Please send me your five depot names in delivery order, and do one test run on the canteen screen with a few non-gamers before the party.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":8,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}
