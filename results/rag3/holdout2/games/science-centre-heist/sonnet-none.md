## Options

### 1. Cipher Floor
- **Genre:** runner
- **Pitch:** You are a spy crossing a secret chessboard laid over the foyer floor in mixed reality. Reach the code stations in order, avoid the alarm zones and escape through the portal.
- **Core loop:** Read the floor, plan a safe route, walk to the next checkpoint, and go back if you step into a hazard circle. The portal ends the run.
- **Why it fits:** It is the one kind of game here that is walked on a real floor in Quest. Route planning keeps the sneaky, clever spy feel, with chess and codebreaking carried by the theme.

### 2. Knight's Cipher
- **Genre:** runner
- **Pitch:** Each checkpoint is a knight's move from the last. Visitors follow the L-shaped trail between alarm zones to spell out a codeword.
- **Core loop:** Work out where the knight's move leads, walk safely to that checkpoint, collect its letter and continue to the portal.
- **Why it fits:** It brings chess thinking into a headset floor walk. The knight's move is a theme and route layout, not an enforced movement rule, and the letters depend on the tool supporting checkpoint labels.

### 3. Silent Gambit
- **Genre:** tactics
- **Pitch:** Move as a chess piece across 6 x 8 boards and slip past guards that move on a beat.
- **Core loop:** Watch the guards' pattern, choose a legal chess move, advance on the beat and clear the board.
- **Why it fits:** It is the closest match to your chess and ticking guards idea, but the tool does not offer it as a walked Quest mixed reality game, so it misses your device and floor.

Ruled out: battle (A sword fight against a boss does not suit sneaking or codebreaking.); custom (The tool builds only runner, battle and tactics games, so it cannot build a new headset chess stealth game.)

## Pick

**Cipher Floor.** You confirmed Quest mixed reality on a real floor, and only the runner is offered that way. Cipher Floor is also simple to pick up for families and school groups taking turns. If chess moves and ticking guards matter more than the headset, choose Silent Gambit instead.

Said to the creator: Your idea cannot be built here exactly as pitched. The chess-piece puzzle with ticking guards is not offered as a walked game in Quest mixed reality. The headset floor game is a checkpoint walk with hazard circles that send you back, so it has no enforced chess moves, and you should not expect moving or ticking guards. The boards would be seen through the headset, not projected onto the floor.

Please also plan for these, as I cannot confirm the tool provides them: the eight minute limit, the alarm and automatic reset, a leaderboard that resets daily and shows on the foyer screen, and badge awarding. A leaderboard is available for players racing on their own copy, but check that it works for visitors sharing a headset. Staff may need to handle timing, resets and badges.

Before opening, test the layout inside your 5 by 6 metre area with a clear margin at the ropes, have a staff member watch each player, and check the headset maker's current age and account rules for children aged 10 and up.

## Prototype decisions

# Cipher Floor: prototype decisions

## 1. Look
- A dim chessboard grid is laid over a 4 x 5 m play space inside the 5 x 6 m roped area, leaving a 0.5 m margin on every side. The real foyer stays visible.
- 5 code stations are glowing chess pieces, numbered 1 to 5: pawn, knight, bishop, rook, queen. Only the next one is brightly lit.
- 7 alarm zones are flat red circles about 0.7 m across, each marked with a guard symbol so colour is not the only cue. They stay in place.
- Gaps between alarm zones on the intended routes are at least 0.8 m.
- The exit portal appears after station 5.
- Chess and codebreaking are the theme. The player walks freely, guards do not move, and there is no cipher to solve.

## 2. Story beats
1. Briefing: "Agent, five code pieces are hidden on the enemy's board. Collect them in order and get out before the alarm."
2. Station 1: "First piece secured."
3. Station 3: "Halfway through the code. Watch your step."
4. Station 5: "Code complete. The exit is open."
5. Portal: "You're out. Report to the desk, Agent."
6. Time out: "Alarm! The building is locked down."

## 3. Flow and times
Times are estimates for a first-time player, to be checked in playtests.

| Stage | Time |
|---|---|
| Staff fit the headset and check the rope area is empty | about 1 min, before the clock |
| Briefing and rules, standing at the start mark | 0:00 to 0:30 |
| Stations 1 and 2: wide gaps, learn the alarm zones | 0:30 to 1:30 |
| Stations 3 and 4: tighter routes, a short way and a safe way | 1:30 to 3:00 |
| Station 5 and portal: plan a route across the busiest part | 3:00 to 4:00 |
| Hard limit | 8:00 |

## 4. Rules the player reads
1. Walk, never run.
2. Visit the code pieces in number order.
3. Do not step into a red circle.
4. If you do, walk back to your last code piece (or the start) to carry on.
5. After the fifth piece, step into the portal.
6. You have 8 minutes.

## 5. Scoring
- Only finished runs are ranked. Fastest time wins.
- Setting off an alarm costs the time it takes to walk back.
- Each player's best run of the day goes on the daily leaderboard for the foyer screen. Players use a nickname, not a real name.

## 6. What happens at the end
- Escape: the portal closes, the time is shown, and staff hand over the badge.
- Time out: the story alarm sounds and the board resets for the next visitor.
- Either way, staff wipe the headset and fit the next player at the start mark.

## 7. Playtest questions
1. How long do ages 10 to 12 and adults take? Is 8 minutes ever reached?
2. Do players walk, or do they rush and lunge near the rope?
3. Is it clear where to go after setting off an alarm?
4. Can players see the circles near their feet without strain?
5. Does it feel sneaky and clever, or only like avoiding spots?
6. After watching others, is the route too easy to copy?
7. Does the foyer lighting and floor keep the board steady in the headset?
8. How many visitors get through in an hour?

Said to the creator: I've planned 5 code stations, 7 alarm zones and an 8 minute limit, one player at a time. This differs from your pitch: you walk freely rather than moving like a chess piece, and the alarm zones stay still instead of ticking like guards. Badges are handed out by your staff. Please check that the daily leaderboard can be shown on your foyer screen and that the board resets between visitors as described. I expect most runs to take about 4 minutes, but a full 8 minute run plus fitting would mean only about 6 or 7 visitors an hour, so test this before a school group visits. Also check Meta's current age and account rules for your 10 to 12 year olds.

## Build plan

# Cipher Floor: build plan

1. **Game type:** runner, walked in Quest mixed reality with passthrough on. One player at a time. 5 ordered checkpoints, 7 static hazard circles, 1 exit portal, 480 s time limit, no turn limit.
2. **Play space:** 4.0 x 5.0 m, centred in the 5 x 6 m roped area (5 m side along the 6 m side), with a 0.5 m margin all round. Draw a dim 8 x 10 grid of 0.5 m squares. The grid is decoration only.
3. **Coordinates:** metres, written (x, y). x runs 0 to 4 across and y runs 0 to 5 away from the start edge.
4. **Start mark:** (0.5, 0.4). Tape a physical mark here and use it to align the board before each session.
5. **Checkpoints** (trigger radius 0.35 m, large number on each):
   - 1, pawn: (3.3, 0.6)
   - 2, knight: (0.6, 1.9)
   - 3, bishop: (3.4, 2.6)
   - 4, rook: (0.6, 3.8)
   - 5, queen: (3.0, 4.6)
6. **Checkpoint states:** the next one is bright, later ones are dim, collected ones show a tick. A checkpoint counts only in number order.
7. **Alarm zones** (radius 0.35 m, flat red with a guard symbol, never move):
   - A: (0.35, 1.1)
   - B: (1.8, 1.5)
   - C: (3.5, 1.7)
   - D: (0.95, 2.8)
   - E: (2.45, 3.1)
   - F: (2.2, 4.6)
   - G: (3.65, 4.0)
8. **Spacing:** zone centres are at least 1.5 m apart, so the gap between any two circles is at least 0.8 m.
9. **Intended routes** (waypoints for testing, not shown to players):
   - Start to 1: straight.
   - 1 to 2: via (1.5, 0.9).
   - 2 to 3: straight.
   - 3 to 4, short way (about 3.8 m), between D and E: via (1.85, 2.35) and (1.6, 3.5).
   - 3 to 4, safe way (about 4.9 m), outside D: via (1.8, 2.25), (0.25, 2.2) and (0.25, 3.4).
   - 4 to 5: via (1.6, 3.8) and (3.0, 4.0).
   - 5 to portal: via (3.0, 4.0) and (1.6, 3.9).
10. **Portal:** (1.0, 4.6), trigger radius 0.35 m. It appears only after checkpoint 5.
11. **Alarm rule:** entering a circle sounds a short alert and pauses progress. An arrow and a highlight point to the last collected checkpoint (or the start). Progress resumes when the player reaches it. Collected pieces are kept and the clock keeps running. Other circles do not trigger again during the walk back.
12. **Timer:** the 30 s briefing is read at the start mark, inside the 480 s. Show the time remaining where it does not cover the floor.
13. **Story text:**
    - Briefing: "Agent, five code pieces are hidden on the enemy's board. Collect them in order and get out before the alarm."
    - Checkpoint 1: "First piece secured."
    - Checkpoint 3: "Halfway through the code. Watch your step."
    - Checkpoint 5: "Code complete. The exit is open."
    - Portal: "You're out. Report to the desk, Agent."
    - Time out: "Alarm! The building is locked down."
14. **Rules shown at the start:** Walk, never run. Visit the code pieces in number order. Do not step into a red circle. If you do, walk back to your last code piece (or the start). After the fifth piece, step into the portal. You have 8 minutes.
15. **Scoring:** only finished runs are ranked, fastest time first. Keep each nickname's best run of the day. No real names.
16. **End and reset:** on escape, close the portal and show the time; staff hand over the badge. On time out, play the story alarm. In both cases reset all checkpoints, the portal and the timer for the next visitor.
17. **Checks before opening:**
    - Walk every route in item 9 in the headset without triggering a zone.
    - Confirm the board stays aligned with the taped mark under foyer lighting.
    - Confirm the circles are readable near the feet.
    - Time players aged 10 to 12 and adults.
    - Confirm how the daily leaderboard gets onto the foyer screen.
    - Have a staff member watch the rope area during every run.

Said to the creator: The build plan is ready, with positions for all 5 code pieces, 7 alarm zones and the portal on a 4 x 5 m board. The positions are worked out on paper, so walk every route in the headset before opening. Please also check how the daily leaderboard will get onto your foyer screen. As in the prototype, the guards stay still and chess and codebreaking are the theme, so describe it to visitors as a spy walk and not a cipher puzzle.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":7,"time_limit_s":480,"turn_limit_s":null,"players_at_once":1}
