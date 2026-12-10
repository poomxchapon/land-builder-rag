## Options

### 1. Heart Gate Dash
- **Genre:** runner
- **Pitch:** Each guest takes a turn alone on the dance floor and walks through 5 glowing gold gates in order along one gentle arc, ending at a portal. 4 heart-shaped hazards sit beside the lane, and touching one sends the guest back. Everything is pink and gold with hearts. Fastest time wins the first slice of cake.
- **Core loop:** Walk to the next gate, steer round a hazard, hear the tone and see the label, repeat to the portal. The stopwatch runs until the portal. Hazards send the guest back, so mistakes cost time. The TV mirrors the wearer's view and shows the live leaderboard. Waiting guests cheer.
- **Why it fits:** It is the race through gates while dodging hazards that the couple described. Only one person walks at a time, the arc has few turns for guests up to 80 after a few drinks, and a gate stop is far enough from each hazard to keep the lane safe. It settles 'race' as timed turns with a leaderboard, not a shared sprint. No time limit means nobody is punished for walking slowly, and one turn stays under 2 minutes.

### 2. Sweetheart Sprint with a Cutoff
- **Genre:** runner
- **Pitch:** A longer figure-eight route of 7 gold gates with 6 hazard hearts. Each turn has a 100 s time limit that ends the run. Guests are ranked by gates reached, then by time.
- **Core loop:** Walk the figure-eight gate by gate, dodge hazards, and either reach the portal or run out the clock. The leaderboard ranks gates first, then time. Guests who finish are ranked on speed.
- **Why it fits:** It settles 'race' as a clock that can end the run. Every turn is capped, which helps the 9pm cutoff. The crossing and turns in the route are harder on unsteady walkers, so it is the riskier runner shape.

### 3. Cupid's Chess Walk
- **Genre:** tactics
- **Pitch:** This breaks the assumption that the game must be a walking race. Guests solve 3 chess boards with a heart-themed piece. Everyone gets the same boards, so the crowd can call out hints from the TV. Ranked by boards cleared, then time, with 5 s added per hit.
- **Core loop:** Pick a square, capture the targets in order, avoid guards that move on a 3.5 s beat, and finish the boards. Waiting guests shout hints at the TV.
- **Why it fits:** It settles 'race' as a puzzle race with a leaderboard rather than a dash, and it needs little balance. It leaves out the gates, hazards and floor walking the bride described, so it is a test of the assumption and not a pick.

Ruled out: battle (Not ruled out by the creator. I left it out because swinging a sword is a poor fit for guests up to age 80 after drinks, and it does not match the gates and hazards in the brief.)

## Pick

**Heart Gate Dash.** It is the only option that keeps everything the couple asked for: a headset race through glowing gates and hazards in pink and gold. It also has the fewest turns and no time limit, which suits guests aged 18 to 80 after a few drinks.

Said to the creator: 1) The game cannot stop itself at 9pm or announce the winner. The TV shows the leaderboard, and the best man reads it out. Plan about 30 turns of up to 2 minutes each plus handovers, so start early enough to finish before the first dance. 2) Only one guest walks at a time, so the race is one turn after another and times are compared on the leaderboard. Put a helper beside each walker and a real chair just outside the play area.

## Prototype decisions

1. Look
- Mixed reality: the real polished floor and hall stay visible. Only the floor is changed, with soft pink glow lines and gold gates. Hazards are pink heart-shaped discs of 0.6 m radius. Heart scenery models sit at the lane edges. Palette: blush pink, warm gold, white.

2. Story card (3 sentences)
Tonight the dance floor is a heart-shaped road. Walk through five gold gates in order and keep clear of the pink hearts. Reach the portal as fast as you can: the fastest walker wins the first slice of cake.

3. Route (metres from floor centre, x then z), 5 gates plus a portal
- Start: (-2.8, -2.9) is the helper's handover spot, 0.4 m before gate 1.
- G1 (-2.8, -2.5) label: Cross the first gold gate
- G2 (-2.8, -0.6) label: Pass under the hearts (1.9 m from G1)
- G3 (-2.0, 1.1) label: Halfway. A chair waits at the west edge if you want a pause (1.88 m). Real chair just outside the floor at this stop, helper beside it.
- G4 (-0.5, 2.3) label: See the whole floor glow ahead (1.92 m). Best view, at 3 of 5 gates.
- G5 (1.4, 2.3) label: Enter the last gold gate (1.9 m)
- Portal (2.85, 1.2) (1.82 m from G5). Whole route about 9.4 m.
- Turns between legs: 25, 25, 40, 35 degrees at most. No sharp turn and no 180 degree return.
- Hazards (4), each at least 1.35 m from every stop, so 0.7 m clear edge to stop: H1 (-1.5, -0.2) on leg G2-G3; H2 (-1.9, 2.5) on leg G3-G4; H3 (0.45, 1.3) on leg G4-G5; H4 (2.7, 2.55) on leg G5-portal. Each sits about 1 m beside the lane centre line, so it clips the 1.2 m lane edge and asks for a small step around. The first leg has no hazard.

4. Flow with times (one go, under 120 s)
- 0 to 15 s: helper fits the headset and the story card shows.
- 15 to 20 s: 3 second countdown, stopwatch starts at gate 1 approach.
- About 20 to 60 s: easy first leg, then one hazard per leg on legs 2 to 5, best view at G4, portal.
- About 60 to 75 s: score card, TV shows the leaderboard, helper walks the guest out.
- Hard cut at 120 s for one go. Clean walk at 0.5 to 1 m/s takes about 10 to 20 s of walking, so most guests finish well inside it.

5. Rules the player reads
- Walk through the gold gates in order, then into the portal.
- Touching a heart sends you back to the last gate you passed.
- Walk at your own pace. Nobody is hurried.
- If the 2 minute mark arrives first, the gates you reached still count.

6. Scoring (the engine's rule)
- 100 points per gate, minus 25 per heart touched, plus a bonus at the portal. The TV also shows each guest's finish time. The best man ranks by time, per the couple's rule; the points are shown beside it.

7. End
- Portal: gold burst of hearts, score and time on the card, leaderboard on the TV.
- Cut-off at 120 s: kind line, You reached gate N, well walked. The score at cut-off counts and appears on the leaderboard. Helper walks the guest out.
- The host stops the queue at 9pm sharp. The game has no wall clock, so the helper owns that.

8. Playtest questions
- Do guests after a few drinks cross the 1.2 m lane without touching hearts by accident?
- Does anyone use the chair at G3, and does the pause feel natural?
- Does a go stay under 75 s including fitting the headset, so 30 guests fit before 9pm?
- Can the TV leaderboard be read from the seats?

Plan numbers: 5 checkpoints, 4 hazards, time limit 120 s, turn limit null, 1 player at once.

Said to the creator: Two things differ from what you typed. First, the engine ranks by points (100 per gate, minus 25 per heart, plus a portal bonus), not by fastest time, so the TV will show both and the best man should rank by time as the couple asked. Second, I set a 120 second cut-off per go to match your under 2 minutes, and the game cannot stop itself at 9pm, so the helper must close the queue; a real chair will be needed at the west edge beside gate 3.

## Build plan

1. Genre runner, mixed reality on Quest, floor 7 x 7 m, one walker at a time. Plan: units 5, hazards 4, time_limit_s 120, turn_limit_s null, players_at_once 1.
2. Look: the real polished floor stays visible. Pink glow lines and gold gates only. Palette blush pink, warm gold, white. Hazards are pink heart discs of 0.6 m radius. Heart scenery models sit at the lane edges, outside the 1.2 m lane. Scenery loops its animation all the time.
3. Intro card (3 sentences): Tonight the dance floor is a heart-shaped road. Walk through five gold gates in order and keep clear of the pink hearts. Reach the portal as fast as you can: the fastest walker wins the first slice of cake.
4. Spawn (-2.8, -2.9), the helper's handover spot, 0.4 m before G1. No hazard near it.
5. Checkpoints in order (x, z), label shown about 2 s with a tone:
   - G1 (-2.8, -2.5) "Cross the first gold gate".
   - G2 (-2.8, -0.6) "Pass under the hearts". 1.90 m from G1.
   - G3 (-2.0, 1.1) "Halfway. A chair waits at the west edge if you want a pause". 1.88 m from G2. A real chair stands just outside the floor beside this stop, with the helper. This is the only label that mentions a seat.
   - G4 (-0.5, 2.3) "See the whole floor glow ahead". 1.92 m from G3. Best view, reached about 63 percent along the route, before the last third.
   - G5 (1.4, 2.3) "Enter the last gold gate". 1.90 m from G4.
   - Portal (2.85, 1.2). 1.82 m from G5. Route length about 9.4 m from G1 to the portal.
6. Turns at stops (computed): about 25, 26, 39 and 37 degrees. No sharp turn, no 180 degree return. Chair stop has a 26 degree turn.
7. Hazards, radius 0.6 m: H1 (-1.5, -0.2) on G2-G3, 1.36 m from G2. H2 (-1.9, 2.5) on G3-G4, 1.40 m from G3. H3 (0.45, 1.3) on G4-G5, 1.38 m from G4 and G5. H4 (2.7, 2.55) on G5-portal, 1.32 m from G5 (edge gap 0.72 m). Every edge gap is at least 0.7 m. Each sits about 1 m off the lane centre line. Leg 1 has no hazard. A hit sends the guest back to the last gate passed.
8. Scoring is the engine's rule: 100 per gate, minus 25 per heart touched, plus a portal bonus. The score card also shows the finish time. Ties on points are broken by faster time.
9. Clock: the run stopwatch starts after the 3 s countdown and stops at the portal. The run is cut at 120 s. The score at cut-off counts and goes on the leaderboard. Cut-off card line: "You reached gate N, well walked."
10. One go: 0 to 15 s headset and intro card, 15 to 20 s countdown, about 20 to 60 s walk, 60 to 75 s score card and leaderboard, helper walks the guest out. Target about 75 s per guest, so 30 guests need about 40 minutes.
11. TV mirrors the wearer's view and shows the leaderboard in large type. Helper stands beside the lane at the handover spot. The host stops the queue at 9pm sharp, since the game has no wall clock.
12. Playtest: lane crossing without accidental hearts after drinks, whether the chair pause feels natural, go length under 75 s, TV leaderboard readable from the seats.

Said to the creator: 1. The engine ranks by points (100 per gate, minus 25 per heart, plus a portal bonus), not by time. The card and TV show each finish time beside the points, so the best man should rank by time as the couple want, and a guest who touches hearts can score lower yet still be fastest.
2. The 120 s cut applies to the walk itself, and the 9pm stop is the helper's job because the game has no clock. Fitting the headset and the results card add about 35 s around the walk, so a go is about 75 s when the walk is clean.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":4,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** One walker at a time with a timed leaderboard instead of a simultaneous race: cs-race-small-room; Turn-based runs with a leaderboard for waiting guests to cheer: th-single-headset-short-race; Three options chosen to differ on genre, route shape and time: rv-options-list-more-than-you-keep; The picked route is a gentle arc with few turns: rv-unsteady-fewer-turns; A helper and a real chair outside the area, no time limit on the picked option: rv-seniors-rest-prompt; Story lives in the labels, with no dialogue: cs-npc-dialogue-wish; Gate counts, spacing, hazard counts and the tactics 3.5 s beat inside engine limits: runner and tactics engine limits; Each turn under 2 minutes, matching the 120 s fact: none

**Prototype:** 5 gates on one gentle arc, largest turn 40 degrees, no 180 degree return: rv-unsteady-fewer-turns; Gate 3 is a rest stop with a real chair outside the floor, not the first stop: rv-seniors-rest-prompt; Labels use arrival verbs (cross, pass, see, enter) and sit is never used: st-label-safe-verbs; Story told by the 3 sentence intro card and the label order, no characters talking: cs-npc-dialogue-wish; Cut-off at 120 s keeps the score reached, with a kind last line, and the best view sits at gate 4 of 5: rv-race-not-finished; Flow: story card, easy first leg, hazards, best view, last gate, portal, score and leaderboard: pt-flow-runner-2min; One walker at a time with a leaderboard on the TV, waiting guests cheer from the edge: pu-single-headset-birthday-race; Coordinates inside plus or minus 2.9 m, stops 1.82 to 1.92 m apart, hazards 0.6 m radius and at least 1.35 m from every stop: none; Time limit 120 s per go, turn limit null, 4 hazards, 5 checkpoints: none; Pink and gold hearts look chosen by the bride, scored by engine points with time shown beside it: none

**Build:** 5 gates with spacing 1.82 to 1.92 m and 4 hazards on a 7 m floor: gn-runner-checkpoints-by-size; Hazard edges at least 0.7 m from every stop, first leg clear, spawn clear: cs-hazard-on-spawn; One gentle arc with turns of 39 degrees or less, no 180 degree return: rv-unsteady-fewer-turns; Chair at G3, mid route, label does not say sit, no timer penalty for resting: rv-seniors-rest-prompt; Story on intro card and gate labels, no character dialogue: cs-npc-dialogue-wish; Time limit 120 s as the length of one turn, in seconds: cs-time-limit-range; Cut-off keeps the score, kind line, best view before the last third: rv-race-not-finished; Ties on points broken by faster time, time shown on the card: rv-furthest-at-cutoff; Coordinates inside the -2.9 to 2.9 range and leg distances at least 1.8 m: none
