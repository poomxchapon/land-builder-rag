## Options

### 1. Last Minute Winner
- **Genre:** runner
- **Pitch:** Dash up a football pitch seen as a course, from your own goal to a goal-shaped portal, dodging slide tackles before the 60 seconds run out.
- **Core loop:** Run to the next numbered checkpoint, weave past hazard circles, get sent back if you touch one, and push on to raise your checkpoint count before time is up.
- **Why it fits:** It is simple enough for a six-year-old at the first few checkpoints, while the crowded penalty area at the far end gives competitive dads something to fail at. One straight attack feels like the last minute of a cup final.

### 2. Lap of the Pitch
- **Genre:** runner
- **Pitch:** Race round the markings: corner flags, halfway line, centre circle and both boxes, with traps getting tighter as you go and the goal portal at the very end.
- **Core loop:** Follow the ordered checkpoints round the pitch, choose between a safe wide line and a risky short cut past a hazard, and bank as many checkpoints as you can in 60 seconds.
- **Why it fits:** It is shaped like the pitch and has room for many checkpoints, so scores spread out and fewer players should tie.

### 3. Zigzag Through the Defence
- **Genre:** runner
- **Pitch:** Cut left and right through four lines of defenders, each line packed closer than the last, to reach the goal portal.
- **Core loop:** Spot the gap, sprint through to the checkpoint beyond it, and learn the route a bit better with each pound.
- **Why it fits:** It is the most chaotic of the three and easy to understand from watching the queue, which encourages another go.

Ruled out: battle (A sword fight against a boss has no pitch, checkpoints or dash to the goal.); tactics (A puzzle with guards moving on a beat rewards careful thought, not a fast and chaotic 60 seconds.)

## Pick

**Lap of the Pitch.** Your winner is decided by checkpoint count, so the course needs more checkpoints than a good player can clear in 60 seconds. A lap of the pitch has the most room for that. Easy early checkpoints give young children a score, and tighter later ones separate the best players. The length and difficulty will need testing with a few real players.

Said to the creator: Please check these before the fete. (1) I can't yet confirm that the tool can end a go at 60 seconds or rank the leaderboard by checkpoint count. Test both in the first build. If either is missing, use a phone timer and a paper score sheet. (2) Also check that the leaderboard keeps a separate entry for each player taking turns on one laptop and still has them after a restart. Give everyone a unique name, such as first name, surname initial and ticket number (Sam T 14). This keeps people who share a surname apart and avoids showing children's full names. (3) Decide now how to break a tie for the signed ball, for example a one-go playoff at 4pm. (4) Collect the pounds by hand, as the game options here don't include taking payment.

## Prototype decisions

# Lap of the Pitch: prototype decisions

## 1. Look
- Top-down football pitch with bright green stripes and thick white markings.
- Checkpoints are numbered footballs laid along the markings. The next one is large and flashing.
- Traps are red circles with a high-contrast edge, so they read by shape and brightness as well as colour.
- The final portal is a goal with a glowing net.
- A large countdown and checkpoint count can be read by the queue.

## 2. Story beats
- **Kick-off:** "Last minute of the cup final. Go!"
- **Checkpoints 1 to 8:** corner flags and touchlines, wide open.
- **Checkpoints 9 to 18:** halfway line and centre circle, first risky short cuts.
- **Checkpoints 19 to 28:** first penalty box, tighter traps.
- **Checkpoints 29 to 36:** second box and the run at goal.
- **Portal:** "GOAL!"

## 3. Flow and times
| Stage | Time |
|---|---|
| Pay a pound and enter a name | about 15 s |
| Read the rules | about 10 s |
| Play | 60 s |
| See score and hand over | about 10 s |

That is about 95 seconds a go, or roughly 35 goes an hour with a steady queue.

## 4. Rules the player reads
- Arrow keys to run.
- Hit the footballs in number order.
- Touch a red circle and you go back to your last checkpoint.
- Short cuts are faster but riskier.
- You have 60 seconds. Get as far as you can!

## 5. Scoring
- Score is the number of checkpoints reached when time runs out, up to 36. The goal portal comes after number 36.
- Reaching a checkpoint banks it. A trap costs time, never points.
- The first 8 checkpoints have no traps in the way, so a 6 year old can score. The other 28 share 18 traps, closer together towards the end.
- Each player has their own entry: first name plus a ticket number, such as "Sam 14". This keeps shared names and surnames apart without showing full names of children.
- Ties on checkpoints are likely at some point. Fete rule: tied leaders at 4pm get one more go each, repeated until one is ahead.

## 6. What happens at the end
- At 60 seconds: "Full time!", the score, and the leaderboard position.
- Reaching the goal early shows "GOAL!" and scores the full 36.
- At 4pm the top entry wins the signed ball, after any tie-break.
- A helper also writes each name, ticket number and score on paper as a backup.

## 7. Playtest questions
1. Can a 6 year old reach at least 5 checkpoints on a first go?
2. Does the best competitive adult stay short of 36 after several practice goes? If not, tighten the later traps or lengthen the route.
3. Do scores spread out, or bunch on the same few numbers?
4. Are the short cuts worth the risk?
5. Enter two players with the same name and different ticket numbers: do both stay on the leaderboard?
6. Does the leaderboard survive closing and reopening the game on the fete laptop?

Said to the creator: I've planned 36 checkpoints and 18 traps in a 60 second dash, with the first 8 checkpoints trap-free so little ones can score. The 36 is an estimate meant to keep even the keenest dad from finishing, so please test it before the fete. Ties can still happen, so I've suggested a replay between tied leaders at 4pm. Give each player a ticket number with their first name, and keep a paper list of scores as a backup.

## Build plan

1. **Game:** genre runner, laptop keyboard, one player at a time, 60 s limit, 36 ordered checkpoints, 18 traps, one goal portal.
2. **Pitch:** top-down, 100 x 64 units, x from 0 (left) to 100 (right), y from 0 (bottom) to 64 (top). The whole pitch stays on screen. Bright green stripes, thick white lines, halfway line at x=50, centre circle radius 9 at (50,32), boxes at x 0 to 16 and 84 to 100, y 12 to 52.
3. **Player:** radius 1, speed 9.5 units/s, arrow keys, 8 directions, instant start and stop, cannot leave the pitch. Start at (2,2).
4. **Checkpoints:** numbered footballs, touch radius 2. Only the next one counts. It is drawn larger and flashing.
5. **Checkpoints 1 to 8 (no traps):** 1 (18,2), 2 (34,2), 3 (50,2), 4 (66,2), 5 (82,2), 6 (98,2), 7 (98,32), 8 (98,55).
6. **Checkpoints 9 to 18:** 9 (74,55), 10 (50,55), 11 (50,41), 12 (59,32), 13 (50,23), 14 (41,32), 15 (50,41), 16 (50,32), 17 (50,10), 18 (32,12).
7. **Checkpoints 19 to 28:** 19 (16,12), 20 (16,32), 21 (16,52), 22 (2,52), 23 (2,42), 24 (6,42), 25 (11,32), 26 (6,22), 27 (2,22), 28 (2,12).
8. **Checkpoints 29 to 36 and portal:** 29 (30,28), 30 (60,28), 31 (84,12), 32 (84,52), 33 (98,52), 34 (92,40), 35 (89,32), 36 (84,22). Goal-shaped portal with glowing net at (99,32), radius 3, active only after 36.
9. **Trap pairs:** each pair straddles the straight line to a checkpoint. Running through the gap is the short cut; going round the outside is the safe line.
10. **Middle pairs (radius 3, gap 5):** to 9: (86,49.5) and (86,60.5). To 10: (62,49.5) and (62,60.5). To 11: (44.5,48) and (55.5,48).
11. **First box pairs (radius 2.5, gap 4):** to 19: (24,7.5) and (24,16.5). To 20: (11.5,22) and (20.5,22). To 21: (11.5,42) and (20.5,42). The trap at (20.5,22) also sits on the run to 29, on purpose.
12. **Final pairs (radius 3, gap 3):** to 30: (45,23.5) and (45,32.5). To 31: (74.5,23.7) and (69.5,16.3). To 32: (79.5,44) and (88.5,44).
13. **Trap look and hit:** red fill with a thick white and black edge. Traps do not move. A hit happens when the player circle overlaps the trap circle.
14. **On a hit:** after 0.5 s, return to the last checkpoint reached (or the start). The clock keeps running and the score does not drop. Held keys move the player again only after being released and pressed.
15. **Entry screen:** first name and ticket number, shown as "Sam 14". Reject a ticket number already used, so no entry overwrites another.
16. **Rules screen:** "Arrow keys to run. Hit the footballs in number order. Touch a red circle and you go back to your last football. Short cuts are faster but riskier. You have 60 seconds. Get as far as you can!" Then "Last minute of the cup final. Go!" The clock starts on the first arrow key press.
17. **On screen:** large countdown and checkpoint count ("12 / 36"), readable from the queue.
18. **End:** at 0 s show "Full time!", score and leaderboard position. Entering the portal early ends the go, shows "GOAL!" and scores 36.
19. **Leaderboard:** ranked by checkpoints only. Equal scores share a position. Keep every entry, and keep the board after the game is closed and reopened. Tied leaders at 4pm each get one more go, decided by those tie-break scores, repeated until one is ahead.
20. **Tuning:** the straight-line route is about 640 units, so 36 should be very hard in 60 s (an untested estimate). If an adult reaches the goal after a few practice goes, lower speed to 9. If strong players stall below about 25, raise it to 10. Settle the speed before the first paid go and do not change it during the fete.

Said to the creator: Here is the build plan, with the pitch layout, all 36 checkpoints, 9 pairs of traps and the entry and leaderboard rules. The speed and difficulty are estimates, so before the fete have a young child and a competitive adult try it. Also close and reopen the game on the fete laptop to check the scores are still there, and keep the paper list as a backup.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":36,"hazards":18,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}
