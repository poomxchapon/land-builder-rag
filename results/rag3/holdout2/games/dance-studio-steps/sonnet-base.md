## Options

### 1. Spotlight Crossing
- **Genre:** runner
- **Pitch:** A graceful stage crossing: the dancer travels through seven marks in sweeping curves, slips past spotlight-trap circles and finishes at a curtain-call portal. A 90 second limit and an optional best-time board.
- **Core loop:** Read the next mark, plan a curved path around the circles, glide to it, and reach the portal before 90 seconds. Touching a circle sends you back. Early legs are open, middle legs bend around one circle, and the last legs change direction between two.
- **Why it fits:** This is your pitch as described: marks in order, circles that reset, a portal finish. It settles "travel" as one flowing route across the 7 by 9 m floor. Students take turns, and the optional board gives advanced dancers something to chase.

### 2. Rehearsal Story
- **Genre:** runner
- **Pitch:** A dance told in marks, such as Wings, Curtsey and Final Bow. There is no game time limit or best-time chasing. The class watches the dancer and calls out encouragement, and you call the freeze at about 90 seconds.
- **Core loop:** Walk to each named mark in the style its label suggests, steer around the circles, finish at the portal, then hold a pose and step out.
- **Why it fits:** It settles "graceful" as quality of movement over speed, which suits beginners. The labels are prompts only: the game cannot tell how a student moves or poses.

### 3. Chess Ballet
- **Genre:** tactics
- **Pitch:** The floor becomes a stage of 6 by 8 squares. The dancer is a chess piece capturing targets in order while guards move on a beat, and classmates call hints.
- **Core loop:** Look at the board, choose a legal move for your piece, step there between guard moves and take the next target. Later boards add guards, cracked squares and harder pieces.
- **Why it fits:** It tests the assumption that spatial awareness means travelling a free path. Here it means reading lines and timing. It has no time limit, so you would have to stop each turn yourself, and it feels less like a dance.

Ruled out: battle (You asked for a graceful, playful dance across the floor with marks and a portal. Sword fighting does none of that.)

## Pick

**Spotlight Crossing.** It keeps everything you asked for: ordered marks, reset circles, a portal, a 90 second turn and an optional best-time board. Curved legs give the graceful feel, and the circles give the playful challenge.

Said to the creator: 1. Age: Meta sets a minimum age of 10 for Quest (it can differ by country), so your 9-year-olds should not wear the headset. They can watch and clap, or play a keyboard version on a PC. Students aged 10 to 12 need a parent-managed account, and an adult should supervise every child who plays.
2. Watching: the mirrors show only the dancer moving, not the marks, circles or portal. For the class to see those, you would need to cast the headset view to a screen and check that it works in your studio. The game has no music and cannot detect a freeze pose, so that part is your studio rule.

## Prototype decisions

# Spotlight Crossing: prototype

## 1. Look
- The real studio stays visible through the headset. Only flat marks are added to the sprung floor.
- **Marks:** seven soft gold stars. **Traps:** four flat rose-red spotlight pools with a clear rim, drawn as light on a solid floor. **Finish:** a curtain-call portal.
- Warm stage light, with bare floor between marks so feet stay visible.
- Key art prompt: "View through a mixed reality headset in a real dance studio with a wooden sprung floor and a mirror wall, flat gold star marks and flat rose spotlight circles on the floor, a glowing curtain-framed portal ahead, warm soft light, no text, logos or interface."

## 2. Layout
Positions are (x, z) in metres from the floor centre. Positive z is the portal end.

| Stop | Position | From previous |
|---|---|---|
| Mark 1 | (-2.0, 3.0) | start here |
| Mark 2 | (0.5, 2.4) | 2.57 m |
| Mark 3 | (2.3, 0.8) | 2.41 m |
| Mark 4 | (0.0, -0.4) | 2.59 m |
| Mark 5 | (-2.4, -1.4) | 2.60 m |
| Mark 6 | (-1.0, -3.3) | 2.36 m |
| Mark 7 | (1.8, -2.7) | 2.86 m |
| Portal | (1.5, 3.2) | 5.91 m |

Spotlight traps, each 0.6 m in radius:
- **A** (1.2, 0.1): between marks 3 and 4.
- **B** (-1.2, -0.9): between marks 4 and 5.
- **C** (0.4, -2.8): between marks 6 and 7.
- **D** (2.4, -1.4): on the way home, paired with A.

## 3. Story beats (mark labels)
Intro card: "Opening night. The stage is dark except for the spotlight traps. Cross it mark by mark and arrive for your curtain call."

1. "The house lights fade."
2. "Your first sweep across the stage."
3. "A spotlight wakes. Curve around it."
4. "Centre stage. Stand tall."
5. "This is your solo. The room is yours."
6. "Upstage, where the shadows are soft."
7. "The grand finale is ahead."

## 4. Flow (a guide for an unhurried dancer)
| Time | What happens | New demand |
|---|---|---|
| 0:00 | Intro card, find mark 1 | Look around |
| 0:05 to 0:20 | Marks 1 to 3, open floor | Sweeping curves |
| 0:20 to 0:35 | Marks 4 and 5, traps A and B | Bend around one circle |
| 0:35 to 0:50 | Marks 6 and 7, trap C | Pick a side near the end of the floor |
| 0:50 to 1:10 | Long crossing to the portal, traps D and A | Choose: a wide sweep left of both, or a slim S-shaped slip through the 0.7 m gap between them |
| up to 1:30 | Spare time for slower dancers and retries | |

The route is about 21 m. The solo moment at mark 5 comes before two thirds of the route, so slower dancers still reach it.

## 5. Rules the player reads
- Walk to the marks in order.
- Step into a spotlight circle and you are sent back. You lose 25 points.
- Reach the portal within 90 seconds.
- Glide, don't run.
- When time is up, freeze in a pose. Your helper will walk you out.

## 6. Scoring
- 100 points per mark, minus 25 per trap hit, plus a bonus at the portal.
- The score at time-out counts.
- Optional best-time board: portal finishers only, with times noted by the teacher or a student timekeeper. Ties go to the dancer with fewer trap hits.

## 7. The end
- **Portal:** curtain call. The dancer bows and the class claps.
- **Time-out:** "Beautiful dancing. You reached this far, now hold your pose." The class claps the pose, and the helper takes the headset and walks the dancer out.
- The class watches from one side, off the play floor, on a screen showing the headset view.

## 8. Playtest questions
1. Can a 9-year-old beginner reach mark 5 within 90 seconds?
2. Do advanced dancers try the slim slip, and is it fair at ages 9 to 16 body sizes?
3. Do dancers move in curves, or just walk and stare at the floor?
4. Does the mirror wall disturb headset tracking or confuse dancers? Try it with curtains open and closed.
5. Is there comfortable room at mark 6 and trap C near the end of the floor?
6. Can the watching class follow which mark is next?

Said to the creator: Two things differ from a pure best-time dance game. The game scores marks reached, trap hits and a portal bonus rather than ranking by time, so for a best-time board have someone note the finishers' times. It also only plays short tones, so play your own studio music if you want the crossing to feel like a dance.

## Build plan

# Spotlight Crossing: build plan

1. **Game settings:** genre runner, Quest mixed reality, play mode solo, 1 walking at once, `timeLimit` 90 (seconds, one turn). 7 checkpoints, 4 hazards, 1 portal.
2. **Floor:** 7 m (x) by 9 m (z), origin at the floor centre, positive z toward the portal end. Stops stay within x -2.9 to 2.9 and z -3.9 to 3.9.
3. **Start and checkpoints** (x, z in metres, in this order; the dancer starts at mark 1):
   1. (-2.0, 3.0)
   2. (0.5, 2.4), 2.57 m from the previous mark
   3. (2.3, 0.8), 2.41 m
   4. (0.0, -0.4), 2.59 m
   5. (-2.4, -1.4), 2.60 m
   6. (-1.0, -3.3), 2.36 m
   7. (1.8, -2.7), 2.86 m
4. **Portal:** (1.5, 3.2), 5.91 m from mark 7. The straight-line route totals about 21.3 m.
5. **Hazards**, each radius 0.6 m:
   1. A (1.2, 0.1): blocks the straight line from mark 3 to mark 4.
   2. B (-1.2, -0.9): blocks the straight line from mark 4 to mark 5.
   3. C (0.4, -2.8): blocks the straight line from mark 6 to mark 7.
   4. D (2.4, -1.4): beside the way home. The straight line from mark 7 to the portal clips A and passes just outside D.
6. **Clearances:** every hazard edge is at least 0.7 m from every stop. The gap between the edges of A and D is about 0.72 m. It is an optional slip, and the wide way left of both stays open. Do not move or enlarge A or D without rechecking both.
7. **Look:** passthrough studio stays visible. Where the builder allows, use flat gold stars for marks, flat rose-red pools with a clear rim for hazards and a curtain-framed portal. Add nothing tall on the floor, and keep the floor between marks bare. Warm, soft colours.
8. **Intro card:** "Opening night. The stage is dark except for the spotlight traps. Cross it mark by mark and arrive for your curtain call."
9. **Checkpoint labels** (shown about 2 s on arrival):
   1. "The house lights fade."
   2. "Your first sweep across the stage."
   3. "A spotlight wakes. Curve around it."
   4. "Centre stage. Stand tall."
   5. "This is your solo. The room is yours."
   6. "Upstage, where the shadows are soft."
   7. "The grand finale is ahead."
10. **Rules text:**
    - "Walk to the marks in order."
    - "Step into a spotlight circle and you are sent back. You lose 25 points."
    - "Reach the portal within 90 seconds."
    - "Glide, don't run."
    - "When time is up, your score counts. Freeze in a pose and your helper will walk you out."
11. **Scoring:** 100 per mark, minus 25 per hazard hit, plus the engine's portal bonus. The score at time-out counts.
12. **End text:** at the portal, "Curtain call! Take your bow." At time-out, "Beautiful dancing. See how far you travelled, now hold your pose."
13. **Best-time board (optional, run by hand):** a teacher or student timekeeper notes times for portal finishers only. Ties go to the fewer trap hits.
14. **Studio setup:** one helper per turn. The class watches the headset view on a screen from off the play floor.
15. **Playtest before class:**
    - Can a 9-year-old beginner reach mark 5 in 90 s?
    - Is the A to D slip fair across body sizes?
    - Is there comfortable room around C and mark 6 near the end of the floor?
    - Does tracking hold with the mirror curtains open and closed?
    - Do dancers move in curves or stare at their feet?
    - Can the class follow which mark is next?

Said to the creator: 1. The game shows a score (100 per mark, minus 25 per trap hit, plus a portal bonus), so keep your optional best-time board by hand: a timekeeper notes the times of dancers who reach the portal, and ties go to fewer trap hits.
2. The shortcut between the last two spotlights is only about 0.7 m wide, tighter than the usual 1.2 m walking lane. I kept it as an optional challenge because there is a wider way round, but try it with your youngest and tallest students first.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":7,"hazards":4,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Runner as the picked genre with ordered marks, reset circles and a portal: none; Three options differing in genre, time and way of playing with others, with one testing the main assumption: rv-options-list-more-than-you-keep; 90 second limit on the picked option, solo turns: none; Seven marks, within the 4 to 8 limit on this floor: none; Age warning and adult supervision: sp-quest-minimum-age-10; Telling the creator that mirror watchers see only the dancer: un-hidden-assumption-spectators-see; Story carried by mark labels, with no characters talking: cs-npc-dialogue-wish

**Prototype:** Flat spotlight pools on a solid floor with bare lanes between: sp-floor-art-keeps-feet-visible; Seven marks, stop spacing and trap clearances inside the floor limits: runner on this floor; Story told through the intro card and short arrival lines, with no impossible actions: st-label-safe-verbs; Solo moment at mark 5, score kept at time-out, kind time-out line: rv-race-not-finished; Tie-break by fewer trap hits on the best-time board: none; Each stage adds a demand, ending in a choice between a wide sweep and a slim slip: none; Flow timed for a 90 second turn: runner on this floor; Key art shows the real studio in mixed reality with no text or interface: cs-key-art-ui-text; Class watches from one side, off the play floor: cs-school-hall-8x8

**Build:** 90 second time limit as the length of one turn: cs-time-limit-range; 7 checkpoints spaced 2.36 to 5.91 m on a 5.8 by 7.8 m usable floor: gn-runner-checkpoints-by-size; Hazards kept at least 0.7 m from every stop and away from the start: cs-hazard-on-spawn; Story carried by the intro card and checkpoint labels: cs-npc-dialogue-wish; Score counts at time-out, kind time-out line, solo moment at mark 5: rv-race-not-finished; Tie-break named for the best-time board: rv-furthest-at-cutoff; Positions, 0.6 m hazard radius and scoring within what the engine can build: none
