## Options

### 1. Star Run: Planet Hop Time Trial
- **Genre:** runner
- **Pitch:** Each girl walks a zigzag route across the garage through 5 planet checkpoints, dodging drifting meteor hazards, to a glowing portal. The stopwatch runs, the 120 s cutoff ends a turn, and the fastest time on the leaderboard wins.
- **Core loop:** Walk to the next planet, step around meteor circles (a touch sends you back to the last checkpoint), reach the portal, post a time, hand over the headset. The other eight watch on the laptop and cheer.
- **Why it fits:** This is the walk-to-checkpoints, avoid-hazards, portal, best-time game the brief describes. It settles 'compete for the best time' as a stopwatch on one identical course for everyone, which is fair to all nine girls. It is the only shape here that can enforce the 120 s limit.

### 2. Alien Boarding Party
- **Genre:** battle
- **Pitch:** Priya's friends take turns defending a space station with a glowing energy sword (right controller). They fight through 3 chapters of alien grunts and shields, then face the fixed crowned boss.
- **Core loop:** Swing at the aliens as they walk in, clear each chapter, face the boss, post a score. Turns pass the headset along while the rest watch.
- **Why it fits:** The 6 x 4 m floor is enough for grunts, shields and one beast. It settles 'best' as score rather than speed, which is a different way to compete, and teens enjoy sword fights. Turn length can't be capped at 2 min, and it drops the avoid-hazards wish.

### 3. Space Station Chess Puzzle
- **Genre:** tactics
- **Pitch:** The player is a chess piece crossing 3 space-station boards with moving guards, capturing targets in order. Every girl gets the same boards, so watchers can call out hints from the laptop.
- **Core loop:** Plan a move, capture the targets in order, dodge guards on the beat, finish the boards. Leaderboard ranks by boards cleared, then time, with 5 s added per hit.
- **Why it fits:** It breaks the assumption that the game must be about walking and speed: 'best time' becomes clever thinking, with the audience helping. It is a test option, not the recommended pick, because it drops the walking and hazard wish and has no 2 min cutoff.

## Pick

**Star Run: Planet Hop Time Trial.** Only the runner keeps everything Priya's mum asked for: walking checkpoints, hazards, a portal, a stopwatch leaderboard and a hard 120 s cap so nine turns fit before pizza at 7pm. Identical course and rules for every girl also keep it fair for the birthday girl.

Said to the creator: 1) I picked the walking runner because only it can stop a turn at 2 minutes; battle and tactics have no time limit, so nine turns could overrun the pizza deadline. Plan roughly 3 minutes per girl including headset handover, so about 30 minutes for all nine, and start well before 7pm. 2) A space theme wants darkness, but the garage light is steady and the headset needs enough light to track the floor, so I will choose lighting to match the real garage light and carry the space look in the models. Dimming the lights a little is fine if the passthrough still looks clear.

## Prototype decisions

# Star Run: Planet Hop Time Trial (prototype)

## 1. Look
- Mixed reality in the garage: the real walls, ceiling and the car-free space stay visible. Only the concrete floor changes, into a dark starfield with soft glowing planets standing on it, all lower than the room. No space skybox (the real room stays).
- Palette: deep navy floor, violet and teal glow on checkpoints, warm orange meteors, a bright white-gold portal.
- Checkpoints are 5 small planets. Hazards are 4 meteor circles. The portal is a swirling gate.

## 2. Story (intro card, 3 sentences)
The stars are going out one by one. Hop across five planets before the signal fades. Slip through the portal to light the sky again.

## 3. Course (metres from the floor centre, all inside the engine limits)
- Start and Checkpoint 1: (-2.2, -1.0), label "Reach the Moon"
- Checkpoint 2: (-1.0, 1.0), 2.33 m from 1, label "Cross to Mars"
- Checkpoint 3: (0.2, -1.0), 2.33 m, label "Pass the Ringed Planet"
- Checkpoint 4: (1.0, 1.0), 2.15 m, label "Greet the Ice Moon" (best view, at two thirds of the route)
- Checkpoint 5: (2.2, -1.0), 2.33 m, label "Find the Last Star"
- Portal: (2.2, 1.1), 2.1 m from 5
- Meteors (0.45 m radius, fixed): (-1.6, 0.0), (-0.4, -0.1), (0.9, -0.2), (1.9, 0.3). Each is at least 0.85 m from every stop.
- Route length about 11.2 m, a zigzag across the long side.

## 4. Flow with times (one go)
- 0:00 Helper puts the headset on the player, intro card.
- 0:10 Walk to Checkpoint 1 and start.
- 0:20 First meteor on the way to Mars.
- 0:40 Checkpoint 3, meteors close together on the next leg.
- 1:00 Checkpoint 4, the best view.
- 1:15 Checkpoint 5, then the last meteor on the way to the portal.
- 1:25 Portal, score card, headset handed on.
- 2:00 Hard cutoff for anyone still walking.

## 5. Rules the player reads
1. Walk to the glowing planets in order.
2. Stay out of the meteor circles. A touch sends you back to the last planet you reached.
3. Reach the portal as fast as you can. Everyone walks the same course.
4. You have 2 minutes. Play stops then.

## 6. Scoring and winner
- The leaderboard ranks by finish time, the fastest wins. Meteor hits cost time because you walk back.
- The engine score (100 per planet, minus 25 per meteor hit, plus a portal bonus) is also shown. It does not decide the winner.
- Anyone who does not finish is ranked after all finishers, by planets reached, then by the time at the last planet.
- Ties at the same time: both share the place.

## 7. End
- Portal reached: a bright flash and the final score card.
- Time out: a kind last card, "You got to planet N. The stars are brighter for you!" The helper walks them out.

## 8. Fairness
- One identical course, a drawn turn order, and the same short walk-through for each girl. The laptop screen is not shown to the player beforehand beyond the intro card, so nobody gets extra practice.

## 9. Playtest questions
- Does a clean run take under 40 s, so the whole party fits before 7pm (9 turns plus handovers)?
- Do times spread enough to separate nine players, or do many tie?
- Is the rug over the drain on the route or near a stop? Does anyone trip?
- Can the helper stand safely beside the course and still see the laptop?

Said to the creator: 1. The 120 s cutoff will rarely matter: this floor allows a route of about 11 m, so most girls will finish in well under a minute and the fastest time decides. I kept the cutoff plus a kind time-out card for anyone who stalls. I also made the meteors fixed circles, because the engine cannot make hazards drift.
2. The leaderboard ranks by time (your rule). The engine's own score also shows hits, but it is not used to pick the winner. Please check where the rug over the drain sits, and I will keep stops and meteors clear of it.

## Build plan

1. Genre runner, play mode race, 1 player at the controls, 9 in the group taking turns, Quest 3 mixed reality in the garage (clear floor 6 x 4 m, usable centre range x -2.4 to 2.4, z -1.4 to 1.4).
2. Plan: 5 checkpoints, 4 hazards, time_limit_s 120, turn_limit_s 120, players_at_once 1. The 120 s is one turn, not the whole party.
3. Look: the real walls, ceiling and room stay visible. Only the floor is repainted as a deep navy starfield. Planets are low, soft glowing models standing on the floor, lower than eye height. No space skybox.
4. Palette: navy floor, violet and teal glow on checkpoints, warm orange meteors, white-gold swirling portal.
5. Intro card (3 sentences): The stars are going out one by one. Hop across five planets before the signal fades. Slip through the portal to light the sky again.
6. Checkpoints in order, in metres from the floor centre, with labels shown about 2 s on arrival: CP1 (-2.2, -1.0) 'Reach the Moon'; CP2 (-1.0, 1.0) 'Cross to Mars'; CP3 (0.2, -1.0) 'Pass the Ringed Planet'; CP4 (1.0, 1.0) 'Greet the Ice Moon'; CP5 (2.2, -1.0) 'Find the Last Star'. The player starts at CP1.
7. Leg lengths: CP1 to CP2 2.33 m, CP2 to CP3 2.33 m, CP3 to CP4 2.15 m, CP4 to CP5 2.33 m, CP5 to portal 2.1 m. All are inside the 1.2 to 4 m spacing. Route about 11.2 m, a zigzag across the long side with a turn at every stop.
8. Portal at (2.2, 1.1), white-gold swirling gate, bright flash on arrival then the score card.
9. Hazards: 4 fixed meteor circles, radius 0.45 m, at (-1.6, 0.0), (-0.4, -0.1), (0.9, -0.2), (1.9, 0.3). Each centre is at least 0.85 m from every stop (closest is M4 to the portal, 0.85 m), so the 0.4 m edge gap holds. M1 and M2 sit on the straight line of their legs, so the player must step around them. A touch sends the player back to the last checkpoint reached.
10. Pace: at 0.5 to 1 m/s a clean run is about 15 to 30 s, so most players finish well inside 120 s. The 120 s is a hard cutoff for anyone lost or stuck, and play stops then.
11. Time per turn for the party: about 30 to 60 s of play plus about 1 minute to hand over the headset and walk the helper through. Nine turns fit in roughly 20 minutes, well before 7pm.
12. Winner: fastest finish time on the race leaderboard. Same time shares the place. The engine score (100 per checkpoint, minus 25 per hit, plus a portal bonus) is shown on the card but does not decide the winner.
13. Players who do not finish rank after all finishers: more checkpoints reached first, then the earlier time at the last checkpoint reached. Their checkpoints and time at time-out still appear on the leaderboard.
14. Time-out card: 'You got to planet N. The stars are brighter for you!' The helper walks them out of the course.
15. Rules the player reads: 1. Walk to the glowing planets in order. 2. Stay out of the meteor circles. A touch sends you back to the last planet you reached. 3. Reach the portal as fast as you can. Everyone walks the same course. 4. You have 2 minutes. Play stops then.
16. Best moment: CP4 'Greet the Ice Moon' is about 61 percent along the route, before the last third, so slow players still reach it.
17. Fairness: one identical course, a drawn turn order, the same short walk-through for each girl, and the intro card is the only preview. No audio design beyond the engine's short tones.
18. Party setup: place the rug over the drain outside the walking lanes (1.2 m wide) and tape its edges, or move it to the edge margin. The helper stands in the 0.6 m margin beside the course with a view of the laptop.
19. Playtest checks: clean-run time, spread of times across nine players, rug and trip risk, helper position.

Said to the creator: 1. The meteors are fixed circles, not drifting ones: the engine only builds fixed hazards, so the 4 meteors stay in the same places for every girl, which also keeps the race fair.
2. A clean walk is only about 15 to 30 seconds, not the 85 seconds in the earlier timeline, so the 2 minute limit is just a cutoff for anyone who gets lost and nine turns fit easily before pizza. The winner is the fastest time; the engine's points score is shown but does not decide it, so Priya has no special advantage.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Three options differing on genre, goal and time, with one that breaks the walking assumption: rv-options-list-more-than-you-keep; Single headset, nine girls taking turns on one course and comparing times: th-single-headset-short-race; Battle offered because 6 x 4 m is above the 3 x 3 m minimum and a beast fits: gn-battle-mr-space-min; Sword instead of guns for the space battle option: cs-vague-space-game; Lighting follows the real garage light, flagged against the space theme: un-default-lighting; Runner cutoff of 120 s, 5 checkpoints within route limits, tactics boards and guard rules: none

**Prototype:** Intro card in 3 sentences and story carried by checkpoint labels, no NPC talk: cs-npc-dialogue-wish; Only the floor changes, planets stand on the floor, real walls and ceiling stay visible: pt-ka-mr-no-fake-walls; Time-out ending counts planets reached, kind last card, helper walks player out, best view at checkpoint 4 (two thirds): rv-race-not-finished; Winner by fastest time, with named order for non-finishers and ties: rv-furthest-at-cutoff; Labels use arrival verbs: reach, cross, pass, greet, find: st-label-safe-verbs; 5 checkpoints, 4 fixed hazards, coordinates and spacing inside the floor limits, 0.85 m from stops to hazard centres: runner on this floor limit; Flow runs about 85 s with a short 5-stop zigzag, 120 s cutoff: pt-flow-runner-2min; Neon-dark space look on the floor, space theme from the idea of planets and meteors: cs-vague-space-game; Hazards fixed rather than drifting, no music or sound design beyond tones: runner engine limit

**Build:** 5 checkpoints spaced 2.1 to 2.33 m on a 2.8 m usable short side: gn-runner-checkpoints-by-size; Hazard distance, lane width, coordinates inside x +/-2.4 and z +/-1.4: Engine limits; Time limit 120 s as a single turn, not the whole party: cs-time-limit-range; Story only on intro card and checkpoint labels, no dialogue: cs-npc-dialogue-wish; Kind time-out card and non-finisher ranking kept on leaderboard: rv-race-not-finished; Best view at CP4 before two thirds of the route: rv-race-not-finished; Tie rules and winner by time, not by engine score: rv-furthest-at-cutoff; Realistic clean-run time of 15 to 30 s instead of stretched timeline: Engine limits
