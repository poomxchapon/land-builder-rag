## Options

### 1. Defender Gauntlet
- **Genre:** runner
- **Pitch:** Walk 7 markers in order across the function room, swerving around 10 hazard circles that act as defenders. Touch a zone and you go back to the previous marker. Finish at the portal inside 60 s or it is a fail. Players take turns and the fastest clean time tops the leaderboard.
- **Core loop:** Walk to the next marker, read the zones, swerve and change direction, repeat, reach the portal against a 60 s cutoff.
- **Why it fits:** It is the pitch exactly: ordered markers, zones to avoid, a portal finish, and times to rank. Tight zigzag legs and close hazards push quick feet and sharp turns, not sprinting, on a hard floor. It settles 'sharpest' as fastest time with no touches, and 'together' as turns with the team watching the TV.

### 2. Short Sharp Sprint Relay
- **Genre:** runner
- **Pitch:** A compact 4 marker course with 6 hazards and a tight 60 s cap, run in many quick reps. Everyone gets repeat goes and the board keeps each player's best time.
- **Core loop:** Short zigzag with 4 markers, portal, quick reset, run again to beat your best, with the team cheering.
- **Why it fits:** It settles 'sharpest' as best of many reps rather than one go, so 25 players rotate fast with little waiting. Differs from option 1 in route length and how time is used (many short reps against one longer go).

### 3. Footwork Fight Rounds
- **Genre:** battle
- **Pitch:** Five sword chapters where players sidestep beast charge rings and enemy swings in a 12 x 8 m room, ending at the fixed boss. Rank by finishing score and clock.
- **Core loop:** Step out of warning rings, swing at grunts and shields, clear the chapter, face the boss.
- **Why it fits:** It tests the assumption that the drill must be a route: it gives real evasion in tight space, but it is a sword fight with no markers, no portal and no 60 s cap, so it drops the coach's main wish. Not meant to be picked.

Ruled out: tactics (A chess-piece puzzle on 6 x 8 boards has no body movement, so it cannot train footwork.)

## Pick

**Defender Gauntlet.** It keeps everything the coach asked for: ordered markers, zones to swerve, a portal, a 60 s fail cap and a fastest-time board, with direction changes that demand footwork.

Said to the creator: 1) The player walks: there is no sprint or jump, so pace comes from tight turns and close zones, which suits the hard floor. 2) Ranking is by fastest time, and a run not finished in 60 s counts as a fail. A zone touch sends the player back to the previous marker rather than ending the run, so it costs time. 3) Playing together means turns on one headset with teammates watching on the bar TV. Racing on separate copies with a live board also exists. Which do you want? Tasks needing two players at once cannot be built. The weekly slowest-three rule is yours to run outside the game.

## Prototype decisions

## Defender Gauntlet: prototype

**1. Look.** Mixed reality in the function room: only the floor changes, and the real walls, ceiling and bar stay visible. Markers are glowing rugby-ball discs on the laminate. The 10 hazard circles are red-and-white defender pads, 0.6 m radius, low to the floor. The portal is a try-line gate. Nothing fills the walls or sky.

**2. Story card (3 sentences).** The defence is lined up and the gap is tiny. Hit every marker in order and keep your feet out of the red. Reach the try line inside 60 seconds.

**3. Course (metres from the room centre, x then z, 7 markers, 10 hazards).**
- M1 (-4.8, -2.6) 'Reach the kick-off spot'
- M2 (-2.0, 2.4) 'Pass the wide channel' (5.7 m from M1)
- M3 (0.4, -2.2) 'Cross midfield' (5.2 m)
- M4 (2.2, 2.4) 'Reach the far post' (4.9 m)
- M5 (4.8, -1.8) 'Pass the last winger' (4.9 m)
- M6 (1.2, 0.6) 'Cross the 22' (4.3 m)
- M7 (-1.4, 0.4) 'Reach the try zone' (2.6 m)
- Portal (-4.4, -0.8) (3.2 m)
- Route is about 30 m with a sharp turn at nearly every stop.
- Hazards: (-3.2, 0.4), (-2.6, -1.4), (-3.4, 2.2), (-0.9, -1.2), (-0.6, 1.6), (1.5, -0.9), (2.9, 1.2), (4.0, -0.4), (3.4, -2.6), (3.9, 2.6).
- Each hazard sits 1.3 m or more from every stop centre. The builder should re-check the 0.7 m edge gap and the 1.2 m lane.

**4. Flow with times.** Story card (5 s). Leg 1 to M2: two defenders on the line, learn to read them (about 0-8 s). Legs M2 to M3: a staggered pair, hard cut back (about 8-14 s). M4 to M6, at about two thirds of the route: the densest cluster, four pads in a tight band, which is the key moment and is reached before a slow player runs out of time (about 16-24 s). M7 and portal: a short, open final cut (about 24-30 s). At a brisk walk a clean run takes about 25-35 s. The 60 s cap leaves room for a few sent-backs, but not for a messy run.

**5. Rules the player reads.** Walk through the markers in order. Touching a red pad sends you back to the previous marker and costs 25 points. Reach the portal within 60 s or the rep is a fail. Walk, do not run: the floor is hard. A helper stands outside the play area.

**6. Scoring.** The engine scores 100 per marker, minus 25 per hazard hit, plus a portal bonus. The coach's ranking is fastest clean time, with the clock on the bar TV.

**7. End of a go.** Finish: shows the score and time. Time-out at 60 s: play stops, the markers reached still count, and the card says 'Good effort, you got to marker N. Walk off carefully.' The helper guides the player out. Players take turns, one at a time.

**8. Playtest questions.**
- Is a clean run really 25-35 s for these players?
- Does the M4 to M6 cluster cause hits without feeling unfair?
- Do players still walk, or do they run on the laminate?
- Is the 0.4 to 1.2 m gap between pads readable in the headset?
- Is 60 s too long or too short for a fail?

**Plan numbers:** 7 checkpoints, 10 hazards, time limit 60 s, no turn limit, 1 player at once.

Said to the creator: The player walks between markers and swerves around pads: there is no jumping, sprinting or tackling, which suits the hard floor. The engine's score is 100 per marker minus 25 per hazard hit plus a portal bonus, and time is not part of it. Your rule is fastest clean time, so please time each rep with the TV clock or a stopwatch, and I cannot promise the leaderboard sorts by time. Also, a touch sends the player back one marker, so a messy run can hit the 60 s cap and count as a fail. Please check the hazard positions in the builder, since I placed them by hand.

## Build plan

1. Genre: runner, mixed reality on Quest, solo (1 player at once), players take turns. Room 12 x 8 m, only the floor is changed and the real walls stay visible.
2. Plan: 7 checkpoints, 10 hazards, time limit 60 s, no turn limit, 1 player at once.
3. Intro card (3 sentences): 'The defence is lined up and the gap is tiny. Hit every marker in order and keep your feet out of the red. Reach the try line inside 60 seconds.'
4. Checkpoints in order (x, z in metres from the room centre), with the label shown for about 2 s on arrival: M1 (-4.8, -2.6) 'Reach the kick-off spot'; M2 (-2.0, 2.4) 'Pass the wide channel'; M3 (0.4, -2.2) 'Cross midfield'; M4 (2.2, 2.4) 'Reach the far post'; M5 (4.8, -1.8) 'Pass the last winger'; M6 (1.2, 0.6) 'Cross the 22'; M7 (-1.4, 0.4) 'Reach the try zone'.
5. Portal at (-4.4, -0.8), styled as a try-line gate.
6. Leg lengths, from coordinates: M1-M2 5.73 m, M2-M3 5.19 m, M3-M4 4.94 m, M4-M5 4.94 m, M5-M6 4.33 m, M6-M7 2.61 m, M7-portal 3.23 m. Total about 31 m. All legs are inside the 2.5 to 9 m spacing for a large room, and all points are inside x +/-5.4 and z +/-3.4. Sharp turn at nearly every stop, the portal leg is a real change of direction, not an out-and-back.
7. Hazards, 10 circles of 0.6 m radius: (-3.2, 0.4), (-2.6, -1.4), (-3.4, 2.2), (-0.9, -1.2), (-0.6, 1.6), (1.5, -0.9), (2.9, 1.2), (4.0, -0.4), (3.4, -2.6), (3.9, 2.6). Checked: every hazard centre is at least 1.39 m from every stop centre, so the edge gap is at least 0.79 m (limit 0.7 m). Tightest: (-3.4, 2.2) to M2 1.41 m, (2.9, 1.2) to M4 1.39 m, (-0.6, 1.6) to M7 1.44 m. Builder must still confirm the 1.2 m walking lane on each leg and nudge a pad by 0.1 m away from the stop if any check fails.
8. Look: red-and-white defender pads, low to the floor. Markers are glowing rugby-ball discs. No wall or sky fill.
9. Pacing: M1 to M3 reads two defenders then a staggered pair. The densest cluster is on M4 to M6, at about two thirds of the route, so slow players still meet it before 60 s. Last cut M7 to portal is short and open. A brisk walk of about 1.0 to 1.2 m/s makes a clean run about 26 to 31 s.
10. Rules on screen: Walk through the markers in order. Touching a red pad sends you back to the previous marker and costs 25 points. Reach the portal within 60 s or the rep is a fail. Walk, do not run, the floor is hard. A helper stands outside the play area.
11. Scoring: engine score is 100 per marker, minus 25 per hazard hit, plus the portal bonus. Ranking is fastest clean time, read from the clock on the bar TV and written on the coach's weekly sheet.
12. End of a go: at the portal, the card shows score and time. At 60 s, play stops, markers reached still count, last card says 'Good effort, you got to marker N. Walk off carefully.' The helper walks the player out. Then the next player starts.
13. Spectators watch on the bar TV. No dialogue, no audio design beyond the built-in tones.

Said to the creator: 1. The engine scores by points (100 per marker, minus 25 per hit, plus a portal bonus), not by time, so the leaderboard of fastest times is not kept by the game: read the time from the clock on the bar TV and record it yourself, with a clean run (no hits) as the one to rank. 2. The game cannot detect running on the hard floor, so 'walk, do not run' is a rule on the card and for your helper to enforce; the tight zigzag legs are what keep feet quick.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":7,"hazards":10,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner as the pick, 60 s cap, fastest-time ranking, solo turns: [th-single-headset-short-race]; Walking only, pace pushed by hazards and turns: [rv-wish-jump-climb]; Three options differing on genre, route length and time use, one assumption-breaker: [rv-options-list-more-than-you-keep]; Tactics ruled out, battle kept as assumption-breaker: [cs-fitness-challenge]; Lighting left at default indoor steady light, no conflict with the theme: [un-default-lighting]; Hazard count 10 within the 12 limit, 7 markers within 4 to 8: none; Ask which kind of playing together is meant: none

**Prototype:** 7 markers, 10 hazards, spacing 1.8 to 6 m inside the floor limits, portal leg counted: engine limits; Walk only, no jumping or sprinting, said up front: rv-wish-jump-climb; 60 s cap as a fail, markers reached still count, kind time-out line: rv-race-not-finished; Densest hazard cluster at about two thirds of the route: rv-race-not-finished; Labels use arrival verbs or story lines (reach, pass, cross): st-label-safe-verbs; Real walls and sky stay visible, props low on the floor: pt-ka-mr-no-fake-walls; Flow: easy first leg, then pairs, then dense cluster, then open finish, kept hard for fit players: pt-flow-runner-2min; Story on the intro card and labels, no character dialogue: cs-npc-dialogue-wish; Quick feet from tight zigzags, not running: cs-fitness-challenge; Told the creator that the engine score ignores time while the creator ranks by fastest time: facts of the brief

**Build:** Time limit 60 s per rep, converted from the creator's cap and used as one turn: cs-time-limit-range; 7 checkpoints spaced 2.6 to 5.7 m for a large room: gn-runner-checkpoints-by-size; Kind time-out line, markers reached still count, helper walks player out, densest cluster at two thirds of the route: rv-race-not-finished; Story kept to a 3-sentence intro card and checkpoint labels, no NPC talk: cs-npc-dialogue-wish; Coordinates, hazard gaps and bounds checked against floor limits: engine limits; Ranking by fastest time, kept outside the engine score: none
