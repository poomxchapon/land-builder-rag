## Options

### 1. Cup Final Lap
- **Genre:** runner
- **Pitch:** A 60-second dash round a route laid out like a football pitch, past corner flags, halfway line and penalty spots, with tackle circles in the way and the goal as the final portal.
- **Core loop:** Take your turn, run 10 checkpoints in order with the keyboard, slip past tackles that send you back, reach the goal and post your score for the next challenger to beat.
- **Why it fits:** Settles 'shaped like the pitch' as a long lap of the markings. Turns are quick, the crowd can follow the route, and tighter tackle gaps late on give a last-minute cup final scramble.

### 2. Touchline Gaffer
- **Genre:** runner
- **Pitch:** A zigzag attack from your own box to the far goal through staggered lines of defenders, while a teammate or parent watches and shouts which way to go. The limit stays at 60 seconds.
- **Core loop:** One person runs, one calls the gaps. Weave through each defensive line, reach the checkpoint behind it, then face a tighter line.
- **Why it fits:** Settles 'chaotic' as noise around the laptop: kids can run while dads yell. Only the runner gets the score entry. It changes the route and brings in a helper.

### 3. Golden Boot Sprint
- **Genre:** runner
- **Pitch:** A short counter-attack with no cutoff: a few checkpoints, a straight break for goal, and the quickest, cleanest finish tops the board.
- **Core loop:** Sprint, dodge, score, see your time bonus, pay another pound to shave off seconds.
- **Why it fits:** Settles 'record' as speed. It tests the assumption that a 60-second limit is needed, and gives faster queues, but it drops your timed turn.

Ruled out: battle (You want a quick checkpoint dash with 60-second turns. Battle is a sword fight with no time limit.); tactics (You want it fast and chaotic on the keyboard, with 60-second turns. Tactics is a mouse-played board puzzle with no time limit.)

## Pick

**Cup Final Lap.** It keeps everything you asked for: a pitch-shaped checkpoint dash, traps, a goal finish, 60-second turns and a leaderboard. It is also simple enough for a six-year-old to start, while a clean fast run gives competitive dads something to chase.

Said to the creator: 1. The score is points, not a checkpoint count: +100 per checkpoint, -25 per hazard step, and +300 plus a time bonus for finishing. The highest score at 4pm can still win the signed ball. 2. Even the longest course takes only about 41 seconds to run cleanly, so many players will finish before the 60-second cutoff. I have kept 60 seconds; if you want the clock to bite harder, you could choose about 40. For separate entries, have each player use a different name, such as first name plus ticket number, and try two same-surname entries on the laptop before the fete.

## Prototype decisions

# Cup Final Lap: prototype decisions

## 1. Look
- Bright afternoon match: striped green grass, white lines marking the route like a pitch, corner flags and club-colour bunting where the models allow.
- Tackle circles in hot red or orange, so a 6-year-old can tell them from the white lines at a glance.
- The finish portal is framed with goalposts as scenery.

## 2. Story beats
Last minute of the cup final: one lap of the pitch, then put yourself in the net. Checkpoint labels, in order:
1. "Kick-off! The crowd is on its feet."
2. "Corner flag. Keep going!"
3. "Past our own goal. All clear."
4. "Second corner. The dads are watching."
5. "Halfway line. Push forward!"
6. "Corner won!"
7. "The penalty spot. Hold your nerve!" (key moment)
8. "Last corner flag."
9. "Edge of the box. Tackles flying!"
10. "Centre spot. The goal is in sight!"

## 3. Course and flow
**Route:** a pitch about 16 m x 18 m. Start on the centre spot, go out to the left touchline, round the corners, in to the far penalty spot, out to the last corner, back through the centre and into the goal. It has 10 checkpoints, legs of about 4 to 9 m, and is about 90 m long. A clean run takes about 37 s.

**Tackles (15 circles), by leg (leg 11 runs to the goal):**
- Leg 1: none, so everyone scores.
- Legs 2 to 5: one each, learning to steer round.
- Legs 6 and 7: two each, weaving into the penalty spot.
- Leg 8: one, a breather.
- Leg 9: two with a tighter gap.
- Leg 10: one on a short leg.
- Leg 11: three, a zig-zag in front of goal.

Every gap stays wide enough to pass.

**One go (times are estimates for a steady player):**
- Before the clock: type your entry name and read the rules.
- 0 to 12 s: checkpoints 1 to 3.
- 12 to 28 s: checkpoints 4 to 7.
- 28 to 37 s or later: checkpoints 8 to 10 and the goal.
- 60 s: any run still going stops.
- After: score, leaderboard, next challenger.

## 4. Rules the player reads
- Move with the keyboard. Reach the checkpoints in order.
- Red tackle circles send you back and cost 25 points.
- Each checkpoint is worth 100 points.
- Score in the goal for 300 more, plus a time bonus.
- You have 60 seconds. If time runs out, your score still counts.
- Enter your first name and ticket number, for example "Sam 14".

## 5. Scoring and the winner
- The leaderboard score decides: 100 per checkpoint, minus 25 per tackle, plus 300 and a time bonus at the goal.
- Each player has their own ticket number, so shared surnames and first names stay separate.
- Highest score at 4pm wins the signed ball. If the top score is tied, the tied players have one more go each.

## 6. End of a go
- Goal: "GOAL! What a finish!" with the score and leaderboard.
- Time-up: "Full time! Great run, your score is on the board." The checkpoints reached show how far they got.
- The helper then starts the next player.

## 7. Playtest questions
1. Can a 6-year-old reach checkpoint 3 without help?
2. How fast is a competitive adult's best run, and do top scores bunch together?
3. Do players know which checkpoint is next?
4. Does the final zig-zag feel frantic but fair?
5. Can the crowd follow the pitch shape on the laptop screen?
6. How long does a go take including name entry, and how many goes fit before 4pm?

Said to the creator: Your dash has no sprint or jump: players move at one steady speed with the keys, and the rush comes from the clock and tighter tackles near the end. The goal is the finish portal with goalposts planned around it as scenery.

1. I kept your 60 seconds, but a clean run takes about 37, so many players will finish before time is up. The winner is therefore decided by the leaderboard score (100 per checkpoint, minus 25 per tackle, plus 300 and a time bonus for finishing), not by checkpoint count alone.
2. If you would rather have the clock cut players off, you could choose a go of about 35 seconds. Otherwise nothing needs changing.

## Build plan

# Cup Final Lap: build plan

1. **Game settings:** genre runner, PC keyboard, solo, one player at a time. `game.timeLimit` = 60 (seconds). 10 checkpoints, 15 hazards of about 0.8 m radius, 1 portal.

2. **Layout (x, z in metres; start is the centre spot at 0, 0; own goal end is negative z):**

| Point | Position | Leg length | Label |
|---|---|---|---|
| CP1 | -7, 0 | 7.0 | Kick-off! The crowd is on its feet. |
| CP2 | -8, -8 | 8.1 | Corner flag. Keep going! |
| CP3 | 0, -8 | 8.0 | Past our own goal. All clear. |
| CP4 | 8, -8 | 8.0 | Second corner. The dads are watching. |
| CP5 | 8, 0 | 8.0 | Halfway line. Push forward! |
| CP6 | 8, 8 | 8.0 | Corner won! |
| CP7 | 0, 6 | 8.2 | The penalty spot. Hold your nerve! |
| CP8 | -8, 8 | 8.2 | Last corner flag. |
| CP9 | -3, 3 | 7.1 | Edge of the box. Tackles flying! |
| CP10 | 0, 0 | 4.2 | Centre spot. The goal is in sight! |
| Portal | 0, 8.8 | 8.8 | Goal |

The route is about 84 m, and a clean run takes about 35 s.

3. **Tackle circles (x, z):**
   1. Leg 1: none.
   2. Leg 2: (-7.2, -4).
   3. Leg 3: (-4, -7.7).
   4. Leg 4: (4, -8.3).
   5. Leg 5: (7.7, -4).
   6. Leg 6: (7.6, 2.7) and (8.4, 5.3).
   7. Leg 7: (5.1, 7.7) and (2.8, 6.3).
   8. Leg 8: (-4, 7.3).
   9. Leg 9, the tighter weave: (-5.8, 6.65) and (-5.2, 4.35).
   10. Leg 10: (-1.2, 1.8).
   11. Leg 11, the zig-zag at goal: (0.5, 2.2), (-0.5, 4.2) and (0.5, 6.9).

4. **Look:** bright afternoon, striped green grass, and white pitch lines where the models allow. Tackle circles are hot red. Add corner flags at the four corners, club-colour bunting outside the route, and goalposts framing the portal. Keep scenery off the legs, and keep tall items low or outside the pitch so the crowd can see the route.

5. **Rules card:**
   1. Use the keys to reach the checkpoints in order: +100 each.
   2. Red tackle circles send you back: -25 each.
   3. Score in the goal: +300 and a time bonus.
   4. 60 seconds. If time runs out, your score still counts.
   5. Enter first name and ticket number, like "Sam 14".

6. **End cards:**
   - Goal: "GOAL! What a finish!" with score and leaderboard.
   - Time-up: "Full time! Great run, your score is on the board." Show the checkpoints reached.

7. **Fete running (helper's note):**
   - Each go gets its own leaderboard entry, using name and ticket number.
   - At 4pm the highest score wins the signed ball.
   - Players tied on the top score have one more go each.
   - The helper collects the pound and starts the next player.

8. **Test before the fete:**
   - A 6-year-old reaches CP3 without help.
   - Every tackle can be passed, especially on legs 9 and 11.
   - The next checkpoint is obvious where the route crosses the middle.
   - Two entries with the same first name or surname stay separate.
   - Time one full turn, including name entry.

Said to the creator: Your dash is built as a race against the clock at one steady speed: there is no sprint button, so players gain time by taking tight lines and dodging tackles.

1. **Score and time:** the leaderboard shows points, not just a checkpoint count (100 per checkpoint, -25 per tackle, +300 and a time bonus for a goal). I have it deciding the winner by that score, as in the approved prototype.
2. **60 seconds:** a clean lap is about 35 seconds (the route came out at about 84 m), so many players will finish before full time. I've kept your 60 seconds, which gives young children more room. Deciding by score works with it. If you want the clock to cut more runs short, you could choose a turn of about 40 seconds instead.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":10,"hazards":15,"time_limit_s":60,"turn_limit_s":60,"players_at_once":1}

**Options:** Three runner shapes, differing in route, helper and time, with one testing the 60-second assumption: rv-options-list-more-than-you-keep; Battle and tactics ruled out because neither can have a time limit: none; Hard stop at 60 seconds with a visible countdown: th-sixty-second-party-round; Everyone takes turns on the same course on one laptop with a local leaderboard: th-keep-versus-rounds-short-symmetric-and; 10 checkpoints for the pitch lap, within the 4 to 10 limit and 99 m longest route: none; Runner chosen as accessible for mixed-age casual players on PC: gn-cross-pc-genres

**Prototype:** Pitch-shaped route with 10 checkpoints, legs within 9 m, about 90 m and 37 s clean: Engine limits: runner on PC; Tackles build up leg by leg, with one breather and a final zig-zag: none; Key moment at the penalty spot, checkpoint 7: rv-race-not-finished; Score at time-out counts, with a kind full-time line: rv-race-not-finished; Checkpoint labels are story lines that ask for no action the player cannot do: st-label-safe-verbs; Leaderboard score decides, with a replay for a tied top score: rv-furthest-at-cutoff; Rules shown before play, then score and next go: pt-fast-competitive-hud-and-retry-loop; First name plus ticket number for each entry: none; Keep the 60 s limit and tell the creator it will often not cut players off: Engine limits: runner on PC; Matchday look with high-contrast tackle circles and goalposts as scenery: none

**Build:** 60 s time limit, written in seconds and equal to one turn: cs-time-limit-range; Score at time-out counts, with a kind full-time card showing checkpoints reached: rv-race-not-finished; Key moment at the penalty spot, checkpoint 7 of 10: rv-race-not-finished; Winner decided by score rather than checkpoints reached, with a replay for ties: rv-furthest-at-cutoff; Five short rules matching the engine's scoring: gn-runner-scoring; 10 checkpoints, legs of 4.2 to 8.8 m, 0.8 m hazards, about 35 s clean run: engine limits; Pitch-shaped coordinates and tackle positions: none; Pitch look, bunting and goalposts as scenery: none
