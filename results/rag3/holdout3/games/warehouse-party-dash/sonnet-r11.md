## Options

### 1. Peak Season Rush
- **Genre:** runner
- **Pitch:** Each of the two walkers races their own copy of the same warehouse course on a taped 15 x 10 m area. They pass 7 checkpoints in order while forklift-style hazard circles sweep the lanes, and a live board shows both runners side by side. Touching a hazard sends the walker back, which keeps the rush hectic without anyone having to run.
- **Core loop:** Walk to the next checkpoint, read the gap between hazards, step round them, and reach the portal. The stopwatch runs the whole time and the run is capped at 180 s. The finish time goes on the big leaderboard.
- **Why it fits:** It settles 'race' as two people on separate copies at once, which suits a 15 x 10 m area per headset. The fastest time decides the voucher. Hazards are dense, but the pace stays at walking speed, which is fair for ages 18 to 66.

### 2. Shift Handover Trials
- **Genre:** runner
- **Pitch:** A shorter route of 5 checkpoints packed with hazards. Staff take turns on one headset while their shift mates cheer from outside the taped area, and the 180 s cut-off ends any run that stalls in the hazard field. A big screen shows each shift's times.
- **Core loop:** Walk 5 stops through tight hazard lanes, get sent back when you touch one, and reach the portal before the 180 s cutoff ends the run. Finish times go on the board for the shifts to compare.
- **Why it fits:** It settles 'leaderboard' and 'bragging rights' as a crowd event where the shifts watch and cheer. The cutoff keeps the queue moving for about 200 people. It differs from option 1 in that players take turns instead of racing side by side, and a cutoff can end a run instead of a pure stopwatch.

### 3. Depot Dispatch Boards
- **Genre:** tactics
- **Pitch:** This option breaks the assumption that a headset race must be a walk. Players solve 3 chess-piece boards of 6 x 8 squares, moving a piece to capture targets in order while forklift-themed guards move on a 3.5 s beat. Everyone gets the same boards, so shifts can compare their lines.
- **Core loop:** Pick a square, capture the targets in order, dodge the guards, and clear the boards. The clock counts every board, each hit adds 5 s, and the board ranks by boards cleared and then by time.
- **Why it fits:** It settles 'race' as a thinking contest instead of a physical one, which suits staff who dislike walking fast. It is there to test the assumption, not to be picked: it drops the walk through checkpoints that the creator asked for.

## Pick

**Peak Season Rush.** The creator asked for a headset race where staff walk through checkpoints and dodge hazards, and two headsets on separate areas can run it at the same time. It keeps the walk, the hazards and the leaderboard, and a stopwatch with a 180 s cap fits the stated run length.

Said to the creator: 1) Picking option 1: a simultaneous race where each walker plays their own copy on their own taped area, and the two see a live board rather than each other. There are no team scores, no shared-floor avatars and no tasks that need two players. The fastest single time can win the 200 pound voucher, but the game does not total the best 10 times per shift, so someone will need to add those up from the board by hand. 2) With ages up to 66, the hectic feel will come from dense forklift-style hazards and a ticking clock, not from running. The route is walking pace only.

## Prototype decisions

1. Look
- Mixed reality in the real warehouse: the concrete floor stays visible and only the floor is changed. Checkpoints are glowing pallet-yellow rings. Hazard circles are orange forklift-warning discs. The portal is a green loading-bay gate. Each taped area is 15 x 10 m and holds one runner.
- Seen by the crowd: a big screen shows both runners' views side by side, with the live stopwatch and the leaderboard.

2. Story beats (7 checkpoints, 10 hazards, one portal)
- CP1 (-6, -3) Reach Dock 1 (easy straight, one hazard in the lane).
- CP2 (-2, -3.5) Pass the cold store (4.0 m from CP1, first pair of hazards on the next leg).
- CP3 (1, -1.5) Enter Aisle Nine (3.6 m).
- CP4 (-2, 1) Cross the Christmas parcel zone (3.9 m).
- CP5 (2, 3) See the tinsel-covered forklift lane (4.5 m). This is the best moment, at about two thirds of the route, with a tight zig-zag of hazards.
- CP6 (5, 0.5) Visit the returns bay (3.9 m).
- CP7 (6, -3) Reach the dispatch desk (3.6 m).
- Portal (3, -3.8) Gate to the party (3.1 m). Total route about 27 m.
- Hazard spread: 1 on leg 1, 1 on leg 2, 2 on leg 3, 1 on leg 4, 2 on leg 5, 2 on leg 6, 1 on leg 7. Every hazard centre is at least 1.3 m from any stop, and lanes stay 1.2 m wide.

3. Flow with times (per run, cap 180 s)
- 0-15 s: helper fits the headset and the player stands at CP1. Handover time is outside the 180 s.
- Clean walk at 0.5 to 1 m/s: about 27 to 55 s.
- Each hazard hit sends the walker back, so a messy run takes 60 to 120 s.
- 180 s: the run is cut off.

4. Rules the player reads
- Walk, never run. Reach the 7 rings in order, then enter the gate.
- Stay out of the orange discs. A touch sends you back.
- The clock stops at the gate. At 180 s the run ends and the checkpoints you reached count.

5. Scoring
- The engine score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus.
- The creator's winner rule is fastest finish time. The helper writes down the finish time shown on screen; the score is the tie-break (fewer hits wins).
- Day and night shift totals (best 10 times each) are added up by the helper at 11pm. The engine does not do this.

6. End of a run
- Finished: time and score are shown and go on the board.
- Timed out: the last card says kindly how far they got, for example 'You reached checkpoint 5. Well walked!'. Their score counts. A helper walks them out.

7. Playtest questions
- Does a first-timer aged 66 finish in under 120 s without hurrying?
- Do fast walkers still lose time on the zig-zag at CP5, or does everyone tie?
- Can the crowd read the side-by-side screen from where they stand?
- How long is one pair's turn including handover, and does it fit the evening for 200 staff?

Said to the creator: 1) The engine ranks by score (100 per checkpoint, minus 25 per hit, plus a portal bonus), not by finish time, and it does not total shifts. So the helper should take the finish time off the screen for the voucher, use the score as the tie-break, and add up each shift's best 10 times by hand. 2) The course is about 27 m, so most people will finish in 30 to 120 s, well under the 3 minute cap; the cap only catches people who get sent back many times, and they still get their checkpoints counted. About 100 pairs at roughly 3 minutes each with handover is a long evening, so consider letting people queue early.

## Build plan

1. Genre runner, mixed reality, floor only changed. One taped area per headset, 15 x 10 m. Two headsets run the same course at the same time, one player each (plan.players_at_once 1 per copy).
2. Plan: units 7, hazards 10, time_limit_s 180, turn_limit_s null. The 180 s starts when the player stands at CP1. Handover is outside it.
3. Checkpoints in order (x,z in metres): CP1 (-6,-3) Dock 1; CP2 (-2,-3.5) Cold store; CP3 (1,-1.5) Aisle Nine; CP4 (-2,1) Christmas parcel zone; CP5 (2,3) Tinsel forklift lane; CP6 (5,0.5) Returns bay; CP7 (6,-3) Dispatch desk. Portal (3,-3.8) Gate to the party.
4. Leg lengths: 4.0, 3.6, 3.9, 4.5, 3.9, 3.6, then 3.1 to the portal. Route about 27 m. All are inside 1.8 to 6 m and all points are inside x +/-6.9, z +/-4.4.
5. Ten hazard circles, radius 0.6 m, fixed in place, each at least 1.3 m from every stop: leg1 (-4,-2.7); leg2 (-0.5,-2.2); leg3 (0.2,-0.2) and (-1.4,-0.6); leg4 (0,1.4); leg5 (3.2,2.4) and (3.6,0.9); leg6 (4.4,-0.9) and (6.7,-1.5); leg7 (4.5,-2.4). Lanes stay 1.2 m wide. No hazard at the spawn.
6. Touching a hazard sends the walker back. Checkpoints must be reached in order, then the portal ends the run.
7. Score: 100 per checkpoint, minus 25 per hazard hit, plus the portal bonus. Winner rule is fastest finish time, tie-break is fewer hits. Shift totals (best 10 each) are added by the helper at 11pm.
8. CP5 is the best moment (about two thirds of the route) with the tightest hazard pair, so slow walkers still meet it.
9. Time-out card at 180 s: kind line with the checkpoint reached, for example 'You reached checkpoint 5. Well walked!'. Score counts. A helper walks the player out.
10. Rules text the player reads: walk, never run; reach the 7 rings in order, then the gate; stay out of orange discs, a touch sends you back; the clock stops at the gate; at 180 s the run ends and your checkpoints count.

Said to the creator: Two points. 1) The engine shows checkpoints, hits and score, not a shift leaderboard: the helper copies each finish time and adds up the best 10 per shift at 11pm, and fastest time (not the engine score) decides the voucher. 2) Hazards are fixed orange discs, not moving forklifts, so the rush comes from their density and the tight zig-zag at checkpoint 5.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":7,"hazards":10,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner with simultaneous race, each on their own copy, because the floor is 15 x 10 m and the creator chose race: sp-group-race-vs-shared; Option 1 as turn-based runs with a live board and cheering audience, to settle the word 'race': th-single-headset-short-race; Walking pace with hazard density for hectic feel, mixed ages 18 to 66: pu-team-mixed-fitness; Listed more shapes than kept, three options that differ on at least two axes, and one that breaks the walking assumption: rv-options-list-more-than-you-keep; Run cap 180 s and 7 checkpoints inside 4 to 8 stops, 1.8 to 6 m apart on the 13.8 x 8.8 m usable floor: engine limit: runner; Tactics option uses 3 boards, a 3.5 s guard beat, ranking by boards cleared then time: engine limit: tactics; Shift totals of the best 10 times are not computed by the game, so told to the creator: none; Indoor warehouse, no lighting change needed: un-default-lighting

**Prototype:** 7 checkpoints, 10 hazards, legs 3.1 to 4.5 m inside the floor limits: pu-team-mixed-fitness; Route coordinates and hazard clearances worked out from the floor limits: none; Time cap 180 s, with handover outside the cap: none; Time-out keeps the score, kind last card, helper walks them out: rv-race-not-finished; Best moment (tight hazard zig-zag at CP5) placed at about two thirds of the route: rv-race-not-finished; Tie-break by fewer hazard hits, because the engine score drops 25 per hit: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs (reach, pass, enter, cross, see, visit): st-label-safe-verbs; Flow order: easy straight, first hazards, best view, zig-zag, last stop, portal: pt-flow-runner-2min; Mixed reality with a big screen showing both runners for the crowd: cs-ninety-second-booth-with-queue; Walk-only pace for ages 18 to 66, hectic feel from dense hazards and the clock rather than speed: pu-team-mixed-fitness

**Build:** Time limit 180 s, turn limit null: cs-time-limit-range; 7 checkpoints, spacing 3.6 to 4.5 m: gn-runner-checkpoints-by-size; Hazards at least 1.3 m from stops, none at spawn, radius 0.6 m: cs-hazard-on-spawn; Kind time-out card, score counts, best moment at CP5, helper walks out: rv-race-not-finished; Tie-break by fewer hits, fastest time decides; clean run is under cap so no furthest-at-cutoff rule: rv-furthest-at-cutoff; Coordinates, bounds and fixed hazards from engine limits: none
