## Options

### 1. The Knight's Route
- **Genre:** runner
- **Pitch:** A chess-themed route puzzle walked on your cafe floor in mixed reality. Players visit marked squares in order and thread between danger circles that send them back.
- **Core loop:** Study the floor, plan a line to the next checkpoint, walk it, avoid the hazard circles, and finish at the portal. Replay to improve your result.
- **Why it fits:** It is the only one of the three game kinds listed as walkable on a real floor in Quest mixed reality. Tight, deceptive layouts can reward planning, though it is less brainy than a true chess puzzle.

### 2. Beat the Guards
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on 6 x 8 boards where you slip past guards that move on a beat.
- **Core loop:** Read the guard pattern, choose a legal piece move, advance on the beat, and solve the board.
- **Why it fits:** It matches your chess pieces, rhythmic guards and serious board gamers best. However, the tool does not list it as playable in a headset or walked on a floor.

### 3. Gambit Gauntlet
- **Genre:** runner
- **Pitch:** A series of chess opening themed floor routes, each offering a tempting short line through tight gaps and a safer long way round.
- **Core loop:** Pick a line, walk the checkpoints in order, recover from mistakes, and reach the portal.
- **Why it fits:** It works on your floor and gives confident players a risk to take, but it leans more on careful walking than deep puzzle solving.

Ruled out: tactics (Closest to your idea, but floor-walked mixed reality is not a listed way to play it.); battle (A sword fight against a fixed boss does not suit a chess puzzle.)

## Pick

**The Knight's Route.** You confirmed a Quest in mixed reality on a real floor, and the runner is the option that supports that. The trade-off is significant: you get chess-flavoured route planning, not chess-piece movement or guards stepping to a beat.

Said to the creator: Please decide this before we go further: I can't promise your idea as pitched. The floor-walked headset game (runner) has checkpoints, hazard circles that send you back and a final portal. It does not enforce chess moves or offer guards stepping to a beat. The puzzle with those features (tactics) is not listed as playable on a headset or your floor. I recommend the runner if walking the floor matters most. If the chess puzzle matters most, choose tactics and expect to give up the floor-walking headset experience.

The tool offers a leaderboard for players racing on their own copy, but I can't confirm a Monday reset or automatic saving of the best result when a 15 minute slot ends. Plan for staff to time slots and note weekly results unless these are confirmed. I also can't confirm how scores from several customers sharing one headset are kept apart.

Before opening it to customers, test it on your 4 by 5 metre tiled corner with the Quest boundary set, a clear margin at the edges, no spills or loose chairs, and a staff member nearby.

## Prototype decisions

# The Knight's Route: prototype decisions

## 1. Look
- Mixed reality: the cafe stays visible, with a chessboard-styled route laid over the tiled floor.
- Play area is 3.5 x 4.5 m inside the 4 x 5 m corner, leaving a 25 cm margin on every side.
- Checkpoints are glowing numbered squares, 1 to 6. The next one is brightest.
- Hazards are 8 flat red circles, about 50 cm across, styled as squares under enemy attack.
- The portal is a gold ring marked with a crown.
- Nothing tall or solid-looking, so players can still see real people and furniture.

## 2. Story beats
1. Start: "The king is waiting. Your knight must carry word across a watched board."
2. Checkpoints 1 and 2, the opening: wide gaps that teach the circles.
3. Checkpoints 3 and 4, the middlegame: the short-looking line is blocked or tight, and a wider line is safer.
4. Checkpoints 5 and 6, the endgame: the route doubles back, so planning two squares ahead pays off.
5. Portal: "Message delivered. Nicely played."

## 3. Flow in a 15-minute slot (suggested times)
| Time | What happens |
|---|---|
| 0:00 to 2:00 | Staff fit the headset, check the corner is clear, player reads the rules |
| 2:00 to 4:00 | First run, learning the board |
| 4:00 to 14:00 | Replays to find a cleaner, faster line |
| 14:00 to 15:00 | Best result saved and shown, headset handed back |

A first run should take about 60 to 90 seconds and a practised one about 30 to 45. These are estimates to test. The 900 second limit covers the whole slot, including fitting.

## 4. Rules the player reads
- Walk to the squares in order, 1 to 6, then enter the portal.
- Stay out of the red circles.
- Touch a circle and you are sent back: return to your last checkpoint to carry on. The clock keeps running.
- Stop and think whenever you like, but thinking is on the clock.
- Walk, do not run or jump.

## 5. Scoring
- Only finished runs count.
- Best result is the fastest finished run. The walk back is the penalty for a mistake.
- Ties go to the run with fewer send-backs.
- Everyone plays the same layout for the whole week, on their own copy.
- The leaderboard is to reset every Monday.

## 6. What happens at the end
- After each run: time, send-backs and personal best, with a "Run again" choice.
- When the slot ends: the best finished run is saved to the leaderboard. An unfinished run is discarded.
- A player with no finished run sees the furthest checkpoint reached, which is not ranked.
- Saving at slot end and the Monday reset are requirements to confirm in the build. If the reset is not automatic, staff need a manual way to start a new week.

## 7. Playtest questions
1. Do serious board gamers find the route brainy, or is it solved after two runs?
2. Does anyone say or show that they feel clever when a line works?
3. Does racing the clock push people to hurry on the tiled floor?
4. Is the 25 cm margin enough next to the cafe's walls and furniture?
5. Are 50 cm circles fair for different foot sizes and strides?
6. Is it clear when you have been sent back and where to go?
7. Do players still want to replay at minute 10?
8. Can spectators copy the best line and gain an unfair advantage on the weekly board?

Said to the creator: I've planned 6 checkpoints, 8 danger circles and a portal inside your 4 x 5 m corner, with the fastest finished run counting as each player's best. This version is a walking route puzzle with a chess theme: it does not enforce knight moves or have guards stepping to a beat, which you described in your pitch. If those matter most, the tactics kind is closer, but it isn't listed as walkable in mixed reality. Please also treat saving at the end of a slot and the Monday leaderboard reset as things to check in the build, as I haven't confirmed either.

## Build plan

1. **Genre and device:** "runner", Quest mixed reality with passthrough on, one player, walked on the real floor. 6 checkpoints, 8 static hazards, 1 portal.
2. **Play area:** 3.5 m wide (x) by 4.5 m long (y), centred in the 4 x 5 m corner with a 0.25 m margin on all sides. Origin (0, 0) is the near left corner of the play area. All positions below are centres in metres. Keep every marker flat, with no walls or tall objects.
3. **Start:** (0.40, 0.40).
4. **Checkpoints** (glowing numbered squares, suggested 0.40 m side, next one brightest, count only in order): 1 (2.90, 0.60); 2 (0.80, 1.50); 3 (2.90, 2.10); 4 (0.60, 2.80); 5 (2.90, 3.90); 6 (1.70, 3.00).
5. **Portal:** gold ring with a crown at (0.60, 3.90), suggested diameter 0.50 m. It activates only after checkpoint 6.
6. **Hazards** (flat red circles, radius 0.25 m): H1 (1.40, 0.85); H2 (2.00, 1.55); H3 (1.85, 1.80); H4 (1.75, 2.45); H5 (1.75, 3.45); H6 (2.30, 3.45); H7 (1.15, 3.45); H8 (3.25, 2.90).
7. **Intended lines** (waypoints are for testing only, never shown to players):
   - Start to 1, and 1 to 2: straight.
   - 2 to 3: the straight line is blocked. Go via (2.00, 1.10).
   - 3 to 4: the straight line is blocked. Go via (1.90, 2.95).
   - 4 to 5: the straight line is blocked. Go via (2.90, 3.00).
   - 5 to 6: the straight line is blocked. Go back via (2.90, 3.00).
   - 6 to portal: the straight line is blocked. Go via (0.60, 3.00).
8. **Send-back:** touching a circle sends the player back. They walk to the last checkpoint reached (or the start) to resume. Hazards and checkpoint progress stay inactive until they get there. The clock keeps running, and the send-back count goes up by 1. Show a clear message, a sound and a highlight on the return square. Check that the return walk cannot trigger another send-back.
9. **Timing:** each run's clock starts when the player leaves the start and stops at the portal. The slot limit is 900 s and includes about 120 s of fitting and rules, so start the slot timer when staff begin fitting. Show the time left in the slot.
10. **Text:**
    - Start: "The king is waiting. Your knight must carry word across a watched board."
    - Rules: "Walk to squares 1 to 6 in order, then enter the portal. Stay out of the red circles. Touch one and walk back to your last square. Thinking is on the clock. Walk, do not run or jump."
    - Finish: "Message delivered. Nicely played."
11. **After each run:** show time, send-backs, personal best and "Run again".
12. **Ranking:** finished runs only. Fastest time wins, and ties go to fewer send-backs.
13. **Slot end:** save the best finished run to the leaderboard and discard any unfinished run. With no finished run, show the furthest checkpoint, unranked.
14. **Week:** same layout for everyone all week. The leaderboard resets every Monday. Confirm the tool supports saving at slot end and an automatic reset. If it does not, give staff a manual "new week" action.
15. **Test before opening:**
    - Walk every line in item 7 in the headset. Some gaps are narrow, so check how the headset detects a touch (head position or feet) and adjust positions if a line is unfair.
    - Confirm the layout stays aligned to the floor across sessions and the 0.25 m margin is safe.
    - Aim for a first run of 60 to 90 s and a practised run of 30 to 45 s. These are untested estimates.
    - Watch whether players rush, and whether spectators can copy the best line.

Said to the creator: Your build plan is ready, with positions for all six squares, the eight danger circles and the crown portal. The layout has not been walked yet, so test it in the headset on your floor before customers play, especially the narrow gaps. Saving at the end of a slot and the Monday reset still need to be confirmed in the build. As a reminder, this version has still danger circles, not guards that step to a beat, and players walk freely instead of moving like a chess piece.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":8,"time_limit_s":900,"turn_limit_s":null,"players_at_once":1}
