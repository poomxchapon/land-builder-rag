## Options

### 1. Dribble Dash
- **Genre:** runner
- **Pitch:** A green and gold pitch course: walk the keys through 8 cone checkpoints in order, dodge defender circles that send you back, and hit the goal portal. Fastest finish wins the signed ball.
- **Core loop:** Steer with the keys to each numbered cone in order, swerve round defender hazards, reach the portal, and see your time on the live leaderboard.
- **Why it fits:** Matches 'race through a course' and 'dribbling past defenders'. A clean run is about 30 to 40 s so the queue moves fast. 'Quick' is settled as a short stopwatch run, with the 90 s cutoff kept as a safety net.

### 2. Sprint Slalom
- **Genre:** runner
- **Pitch:** A short, tight course with 5 checkpoints and a few well placed defenders. About 20 s clean, so a go takes under a minute with handover, and the dads fight over tenths of a second.
- **Core loop:** Race a very short route, lose time only by clipping hazards, and replay-bait through the board. Score: checkpoints, hazard penalties, finish bonus.
- **Why it fits:** Settles 'quick' as the fastest possible queue. Small kids can finish, competitive dads can shave time. Fewer checkpoints means less to learn in bright sun.

### 3. Penalty Shootout Puzzle
- **Genre:** tactics
- **Pitch:** Play a chess piece across 3 boards, capturing targets in order past guards on a beat. Ranked by boards cleared, then time.
- **Core loop:** Click squares to capture targets in order, avoid guards, finish all boards, and get a time with 5 s added per hit.
- **Why it fits:** Breaks the assumption that the contest must be a physical dash: it tests whether thinking beats reflexes. It has no time cutoff and needs the mouse and chess knowledge, so it is slow for a fete queue and poor for 6 year olds. It is here to test the assumption, not to be picked.

Ruled out: battle (A sword fight has no football feel, has no time cutoff, and a boss takes at least 12 s of clean hits plus chapters, so it is too long and slow for 150 quick goes.)

## Pick

**Dribble Dash.** A keyboard runner with a stopwatch finish fits the sporty, fast, one-at-a-time fete queue, and fastest time gives a clear winner. It has more room than the 5 checkpoint sprint for skill to separate players, yet still finishes in about 35 s.

Said to the creator: 1) A runner on a laptop cannot take 90 s: the longest possible course takes about 41 s to run cleanly, so nearly everyone will finish before the cutoff and it will not decide anything. I kept your 90 s in the plan. Would you like to shorten each go to about 40 s, or leave 90 s and let the fastest finish decide? 2) Ties go to whoever finished first: the leaderboard ranks by time, so please check how it shows equal times. Also, use big bright shapes rather than glowing effects, since sunshine washes them out.

## Prototype decisions

## Dribble Dash prototype

**1. Look**
A flat pitch in bold green and gold club colours with white line markings. It has to read in bright sunshine, so the hazards are solid dark red defender discs with a thick white rim, not glows or lasers. Checkpoints are tall gold cones. The portal is a big goal mouth. Key art: a low camera behind a young player on the pitch, gold cones ahead, three red defender discs between them, a goal at the far end, bright daylight, no text, logos or interface.

**2. Story beats and flow (clean run about 30 to 40 s, 8 checkpoints, 6 hazards, about 8 m apart)**
- 0:00 Rules card, then the first view of the pitch.
- 0:04 Cone 1, a clear straight. "Reach the kick-off spot".
- 0:09 Cone 2, with one defender off to the side. "Pass the first defender".
- 0:14 Cone 3, with a pair of defenders to weave between. "Cross the centre circle".
- 0:19 Cone 4, a wide gap, a breather. "See the crowd on the touchline".
- 0:24 Cone 5, a zig-zag of three defenders. This is the best moment, before two thirds of the route. "Pass the back line".
- 0:29 Cone 6, a tight gap between two defenders. "Enter the penalty box".
- 0:33 Cone 7, a short dash. "Reach the six-yard line".
- 0:37 Cone 8, a last swerve. "Find the open net".
- 0:40 The portal goal and the finish.
- 1:30 Hard cutoff for anyone still running.

**3. Rules the player reads**
Walk the cones in order with the arrow keys or WASD. Touching a red defender sends you back. Reach the goal as fast as you can. Each go stops at 90 seconds.

**4. Scoring**
The engine gives +100 per cone, -25 per defender hit, and +300 plus a time bonus at the goal. The winner is the fastest finish time. The helper reads the finish time and notes the best one, and ties go to whoever set it first. A hit costs time because you are sent back, so the fastest finisher is almost always the one the engine scores highest.

**5. Ending**
- Finish: a card shows the finish time and the score.
- Cutoff: a kind card says "Great effort! You reached cone N. Have another go!". No time goes on the winners' board, as the creator wants. The helper waves the next player up.

**6. Playtest questions**
- Can a 6-year-old reach cone 5 within 90 s?
- Do the adults finish in 30 to 40 s, and are the times spread enough that ties are rare?
- Are the red discs easy to see on a laptop screen in glare?
- Does the queue keep moving at about 1.5 minutes per player?

Said to the creator: Players walk with the keys, they do not kick a ball: the dribbling feel comes from weaving round the defender circles. 1) The engine can only build a course that takes about 41 s to run cleanly, so your 90 s cutoff will rarely stop a good player. I kept 90 s as a safety net for slow or young players. If you want it to bite, say so and I can shorten each go to about 40 s. 2) The engine's leaderboard works from a score (100 per cone, minus 25 per hit, plus a finish bonus), not a pure stopwatch. So the helper should read the finish time to pick the 4pm winner. Players who do not finish get a kind message and no time on your board, as you asked.

## Build plan

1. Genre runner on PC, keyboard (arrows or WASD), solo, one player at a time.
2. Theme: bright daytime football pitch, green and gold, white line markings. Solid dark red defender discs with thick white rim. Tall gold cones. Goal-mouth portal. No glow or laser looks, so it reads in sunshine.
3. Plan: 8 checkpoints, 6 hazards (about 0.8 m radius), legs of 8 m (9 legs including start to cone 1 and cone 8 to portal, 72 m). Clean run about 72 / 2.4 = 30 s, so a good run is 30 to 40 s with hits.
4. Time limit 90 s, no turn limit, 1 player at once. Play stops at 90 s.
5. Checkpoint labels in order: 1 Reach the kick-off spot; 2 Pass the first defender; 3 Cross the centre circle; 4 See the crowd on the touchline; 5 Pass the back line; 6 Enter the penalty box; 7 Reach the six-yard line; 8 Find the open net. Portal: the goal.
6. Hazard layout (6 total): cone 1 leg clear; cone 2 one defender off to the side; cone 3 two defenders to weave between; cone 4 wide gap, no hazards; cone 5 zig-zag of two defenders (best moment, before two thirds of the route); cone 6 one defender close to the path to make a tight gap; cone 7 short dash, clear; cone 8 last swerve around the same single defender count kept at zero extra, portal leg clear.
7. Difficulty: gentle start, a pair at cone 3, a breather at cone 4, the zig-zag at cone 5, a tight gap at cone 6, then a fast finish.
8. Rules text the player reads: Walk the cones in order with the arrow keys or WASD. Touching a red defender sends you back. Reach the goal as fast as you can. Each go stops at 90 seconds, and the cones you reached still count.
9. Score as the engine does it: +100 per cone, -25 per defender hit, +300 and a time bonus at the goal.
10. Finish card: show finish time and score. Cutoff card: Great effort! You reached cone N. Have another go!
11. Helper notes: write down each finish time on the leaderboard; ties go to whoever set the time first; wave the next player up after each card.

Said to the creator: 1. The engine ranks by score (+100 per cone, -25 per hit, +300 and a time bonus at the goal), not by raw finish time, and a player cut off at 90 s keeps their cone score on the board rather than getting no entry. A hit costs time because you are sent back, so the fastest finisher is usually top, but not always. To keep your rule (fastest finish wins, first to set it wins ties, no time for non-finishers), the helper should read the finish time off the finish card and keep the winners list by hand or on paper. Also note the plan has 6 hazards, so the cone 5 zig-zag is two defenders rather than three.
2. A clean run of this course is about 30 s, so a 90 s cutoff will almost never stop anyone except very young players. I kept 90 s as you set it. If you want the queue to move faster, I can offer a limit of about 40 s, which would cut off slower players sooner, or you can decide the winner by score. Only you can change the number. Which do you prefer?

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":8,"hazards":6,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options differ on at least two of genre, route length and time shape, with one assumption-breaking tactics option: rv-options-list-more-than-you-keep; Runner picked for casual players on PC with a keyboard: gn-cross-pc-genres; Race on a live leaderboard, fastest finish wins: th-mda-fellowship; Short symmetric rounds with the same course for everyone: th-keep-versus-rounds-short-symmetric-and; Tactics option kept as a solo time trial with ranked time: gn-turn-taking-tactics-time-trial; Runner courses of 5 to 8 checkpoints, 90 s cutoff kept but flagged as not binding: Engine limit: runner on PC; Battle ruled out for length and no football feel; no time limit possible: Engine limit: battle; Avoid glow effects in bright daylight: cu-robots

**Prototype:** Keep the 90 s cutoff, flag that a clean run is about 30 to 40 s, and offer a shorter turn of about 40 s: rv-furthest-at-cutoff; 8 cones, 6 hazards, about 8 m legs, so a clean run is about 30 to 40 s: limit: runner on PC (4 to 10 checkpoints, 2.5 to 9 m, 2.4 m/s); Kind cutoff card telling the player how far they got, with the best moment at cone 5 before two thirds of the route: rv-race-not-finished; Checkpoint labels use arrival verbs (reach, pass, cross, enter, see, find) or story lines only: st-label-safe-verbs; Solid dark red defender discs with white rims instead of glows, to stay visible in bright sunshine: cu-robots; Key art describes one moment of play and ends with no text, logos or interface: cs-key-art-ui-text; Cone labels are the collection, with score at +100 per cone and no free-order pickups: cs-inventory-wish; Pacing steps through easy start, weave pair, breather, zig-zag, tight gap, finish dash: pt-flow-runner-2min; Fastest finish time wins, ties to the earliest, read by the helper because the engine ranks by score: none

**Build:** Kept time limit at 90 s and flagged that the cutoff rarely decides, offering about 40 s or score: [cs-time-limit-range]; Route of 8 cones at 8 m, clean run about 30 s, within 4 to 10 cones and 2.5 to 9 m: runner on PC engine limit; Kind cutoff card, cone score counts, best moment at cone 5 before two thirds: [rv-race-not-finished]; Cone labels as the story steps, score as the count of cones: [cs-inventory-wish]; Solid red discs with white rim, no lasers, because of bright sunshine: [cu-robots]; Told creator the engine ranks by score and helper must record finish times for the winner: [rv-furthest-at-cutoff]
