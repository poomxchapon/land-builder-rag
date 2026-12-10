## Options

### 1. Star Gate Dash
- **Genre:** runner
- **Pitch:** Each girl walks a short space route of 4 checkpoints across the garage floor, steering round 5 drifting-meteor hazard circles, to a portal. Her time goes on the leaderboard and the others watch on the laptop.
- **Core loop:** Walk to each checkpoint in order, step round hazards (a touch sends you back), reach the portal as fast as you can. One run is capped at 120 s, then the next girl steps in.
- **Why it fits:** It is the walk-to-a-portal race the creator described. It settles 'compete for the best time' as a stopwatch on a shared leaderboard, and 'outer space' as planets, meteors and a portal. Fits the 6 x 4 m floor and a 2 minute turn.

### 2. Alien Boarding Party
- **Genre:** battle
- **Pitch:** Each girl defends the garage-sized space station with a sword against 3 chapters of alien grunts and shields, ending with one fixed crowned boss. Score and clear time go on the board.
- **Core loop:** Swing the sword to clear each chapter, then face the boss. The clock counts up and the result posts when the game ends.
- **Why it fits:** It settles 'avoid hazards' as 'fight what is coming' and fits 6 x 4 m (a beast fits). It tests the assumption that the game must be a walk. Boss time and chapters make a run longer than 2 minutes likely, so it is not meant to be picked.

### 3. Space Station Chess
- **Genre:** tactics
- **Pitch:** Each girl plays a queen across 3 boards of 6 x 8 squares on the station floor, capturing targets in order while guards move on a 3.5 s beat. Every girl gets the same boards, so the group can compare lines.
- **Core loop:** Pick squares to capture targets in order, dodge guards, finish the boards. Ranked by boards cleared, then time with 5 s per hit.
- **Why it fits:** It settles 'compete' as a thinking contest with a quiet crowd that can call hints, not a walk. It differs on genre, goal and play style. It drops the walking and checkpoints the creator asked for, so it is a test, not the pick.

## Pick

**Star Gate Dash.** Only the runner keeps the creator's main wish: walking through checkpoints, avoiding hazards, reaching a portal, fastest time wins. It fits a 2 minute turn and nine girls rotating before 7pm.

Said to the creator: 1) I picked the walking runner. With 9 girls at about 2 minutes each plus changeovers, plan roughly 30 minutes so it finishes before the 7pm pizza. 2) The leaderboard ranks by fastest time, but the birthday girl and guests all play the same course, so fairness holds if everyone gets the same single attempt (or the same number of tries). Tell me if you want one try each or best of two.

## Prototype decisions

## Star Gate Dash: prototype

1. **Look.** Real garage walls and ceiling stay visible. Only the floor changes, to a dark star field with a soft glow. Checkpoints are small planets standing on the floor (low, under head height). Hazards are drifting meteor discs about 0.9 m across. The portal is a bright ring gate. The laptop shows the same view for the watchers. The rug over the drain is kept out of the route by turning the course around it (check the real position at setup).
2. **Story card (3 sentences).** A star gate has switched on in Priya's garage. Visit four planets in order and dodge the meteors. Step through the gate as fast as you can.
3. **Course (metres from floor centre).** Checkpoints: C1 (-1.8, 0.8) Reach Planet Mars; C2 (-0.4, -0.8) Pass the Ringed Planet; C3 (1.0, 0.8) See the whole galaxy; C4 (2.0, -0.8) Enter the Comet Belt. Portal at (2.2, 1.1). Legs: C1-C2 2.13 m, C2-C3 2.13 m, C3-C4 1.89 m, C4-portal 1.9 m. About 8 m of walking, with a turn at every stop.
4. **Hazards (5, radius 0.45 m, at least 0.4 m from any stop):** H1 (-1.1, 0.3), H2 (0.3, 0.2), H3 (1.3, -0.1), H4 (2.2, 0.2), H5 (-1.9, -0.4). H1 to H3 sit across the zig-zag legs, so she must step round them. H3 and H4 form the tight pair on the last two legs, and H5 guards the start side.
5. **Flow.** 0-10 s: read the card, stand on the start mark. Then an easy walk to C1 past H5. Next the first pair of hazards (H1, H2) on the way to C2 and C3. C3 is the best-view moment, reached before two thirds of the route. Then the tight H3/H4 zig-zag to C4 and the portal. A clean run takes about 15-25 s. A cautious first-timer may take 40-60 s. The run stops at 120 s.
6. **Rules the player reads.** Walk to the planets in order. Touching a meteor sends you back. Step through the gate to finish. At 120 s the run stops and your progress counts.
7. **Scoring.** The engine scores 100 per checkpoint, minus 25 per meteor hit, plus a bonus at the portal. Your finishing time is shown on the laptop leaderboard. Rank by finishing time; anyone who does not finish ranks below all finishers, by checkpoints reached, then by the time at the last checkpoint.
8. **End.** Finishers see their time. If time runs out the last card says kindly: 'Great flying! You reached planet N. The gate is waiting for next time.' A helper walks her off the floor and the next girl steps in.
9. **Fairness.** Everyone gets one practice walk and the same course. Turn order is drawn from a hat, not chosen. Priya goes at a drawn position like everyone else. The best-of-one time counts.
10. **Timing.** Nine turns of at most 2 min plus 1 min swap is about 27 min, so start well before 7pm.
11. **Key art prompt.** Seen through a headset in a real garage, the player's view of a glowing ring gate on the floor ahead, small planets and drifting meteor discs on a star-field floor, real walls and ceiling visible, dim light. No text, logos or interface.
12. **Playtest questions.** Do girls hit H3/H4 too often? Is the course too short to separate times (a tie-break is needed)? Can watchers see the leaderboard from the sofa? Is the rug clear of every circle?

Said to the creator: 1) The engine's score (100 per checkpoint, minus 25 per hit, plus a portal bonus) is not the same as your rule of fastest time. I rank by finishing time on the leaderboard. A girl who does not finish in 120 s ranks below finishers by checkpoints reached. 2) The course is about 8 m, so a clean run takes well under a minute, and a cut-off will be rare. Ties are broken by the time at the last checkpoint. Please confirm the rug over the drain is not on the route.

## Build plan

1. Genre runner, mixed reality on Quest 3, race mode, 1 player at the controls, 9 girls taking turns, the others watching on the laptop.
2. Floor: 6 x 4 m garage. Stop centres stay within x -2.4 to 2.4 and z -1.4 to 1.4. Before play, mark the rug over the drain in the setup and check that no checkpoint, hazard or leg crosses it. If it does, shift that item and re-check the spacing numbers below.
3. Plan: units 4, hazards 5, time_limit_s 120, turn_limit_s null, players_at_once 1.
4. Look: real walls and ceiling visible. The floor is a dark star field with a soft glow. Checkpoints are low planet models under head height. Hazards are drifting meteor discs, radius 0.45 m. The portal is a bright ring gate. The laptop mirrors the player's view.
5. Intro card (3 sentences): A star gate has switched on in Priya's garage. Visit four planets in order and dodge the meteors. Step through the gate as fast as you can.
6. Checkpoints in order (x, z in metres): C1 (-1.8, 0.8) label 'Reach Planet Mars'; C2 (-0.4, -0.8) 'Pass the Ringed Planet'; C3 (1.0, 0.8) 'See the whole galaxy'; C4 (2.0, -0.8) 'Enter the Comet Belt'. Portal (2.2, 1.1).
7. Leg lengths: C1-C2 2.13 m, C2-C3 2.13 m, C3-C4 1.89 m, C4-portal 1.91 m. All are inside the 1.2 to 4 m limit. Route is about 8.1 m with a turn at every stop.
8. Hazards, radius 0.45 m: H1 (-1.1, 0.3), H2 (0.3, 0.2), H3 (1.3, -0.1), H4 (2.2, 0.2), H5 (-1.9, -0.4). Closest centre-to-stop distances are H1-C1 0.86 m, H2-C3 0.92 m, H3-C3 0.95 m, H4-portal 0.90 m, so every hazard edge is at least 0.4 m from every stop (needs 0.85 m centre distance).
9. Flow: 0-10 s read the card and stand on the start mark. Easy walk to C1 past H5, then H1 and H2 on the way to C2 and C3. C3 is the best-view moment, reached before two thirds of the route. Then the tight H3/H4 zig-zag to C4 and the portal. A clean run is about 15-25 s and a cautious first-timer 40-60 s.
10. Time limit 120 s per go. At 120 s play stops and the checkpoints reached count. The last card says: 'Great flying! You reached planet N. The gate is waiting for next time.' A helper walks her off the floor.
11. Rules the player reads: Walk to the planets in order. Touching a meteor sends you back. Step through the gate to finish. At 120 s the run stops and your progress counts.
12. Scoring is the engine's: 100 per checkpoint, minus 25 per meteor hit, plus a portal bonus. Ranking for the party is by finishing time. Anyone who does not finish ranks below all finishers, by checkpoints reached, then by the time at the last checkpoint. The helper keeps a paper list of times as the backup record.
13. Fairness: one practice walk each on the same course. Turn order is drawn from a hat, Priya included. One timed go each, and it counts.
14. Timing: 9 turns of at most 2 min plus about 1 min swap is about 27 min, so start well before 7pm.
15. Key art prompt: Through a headset in a real garage, a glowing ring gate on the floor ahead, small planets and drifting meteor discs on a star-field floor, real walls and ceiling visible, dim light. No text, logos or interface.
16. Playtest: do girls hit H3/H4 too often, do times separate enough or does a tie need a rule (faster practice-free retry only for exact ties), can watchers read the leaderboard from the sofa, is the rug clear of every circle.

Said to the creator: 1. The engine scores points (100 per checkpoint, minus 25 per meteor hit, plus a portal bonus), not time, so I kept your fastest-time rule by ranking on finishing time and having the helper note each time on paper as a backup. 2. Please check where the rug sits at setup; I kept the course clear of it on paper, but the real position decides whether any circle needs a nudge.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":5,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a stopwatch leaderboard and turn-taking for nine players: [th-single-headset-short-race]; Kept three options differing on genre, goal and play style, with one assumption-breaking option: [rv-options-list-more-than-you-keep]; Battle offered because the 6 x 4 m floor exceeds 3 x 3 m: [gn-battle-mr-space-min]; Space theme through meteors and a portal, with no dialogue or voice: [cs-npc-dialogue-wish]; Turn length 120 s, 4 checkpoints in a straight line, 5 hazards within runner limits: none; Tactics boards use 3 boards, 3.5 s guard beat and the 5 s hit penalty: none

**Prototype:** Keep real walls and ceiling, floor-only space look, low planets: pt-ka-mr-no-fake-walls; Story only on the intro card and checkpoint labels, no characters talking: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (reach, pass, see, enter): st-label-safe-verbs; Best view moment at C3 before two thirds of the route, flow order of easy start, hazard pair, view, tight zig-zag, portal: pt-flow-runner-2min; Kind time-out line, progress counts, helper walks her off, unfinished players ranked by checkpoints then last-checkpoint time: rv-race-not-finished; Tie-break named and ranking rule stated; checkpoint count reasoning: rv-furthest-at-cutoff; Key art prompt describes one frame, ends with no text, logos or interface: cs-key-art-ui-text; 4 checkpoints, 5 hazards, 120 s limit, spacing 1.89 to 2.13 m, hazards at least 0.85 m from stops, inside floor ranges: none; Draw order by hat and one practice walk for fairness; 27 minute schedule: none

**Build:** 4 checkpoints on a 6 x 4 m floor with legs of 1.9 to 2.1 m: gn-runner-checkpoints-by-size; Checkpoint count kept small and spacing inside limits: cs-too-many-checkpoints-small; Time limit 120 s equals one turn, not the whole party: cs-time-limit-range; Hazard centres at least 0.85 m from every stop, coordinates inside x/z ranges: engine limit: runner floor; Kind time-out card, progress counts, best moment (C3) before two thirds of route: rv-race-not-finished; Unfinished runs ranked by checkpoints, then time at last checkpoint; clean run left under the turn since winner is by time: rv-furthest-at-cutoff; Story only on intro card and checkpoint labels, no character talk: cs-npc-dialogue-wish; Ranking by finishing time kept by helper because engine scores points: engine limit: runner scoring
