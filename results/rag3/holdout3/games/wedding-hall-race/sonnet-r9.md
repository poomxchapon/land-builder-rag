## Options

### 1. Gates of Hearts
- **Genre:** runner
- **Pitch:** Each guest walks a gentle golden curve through 5 glowing heart gates on the dance floor, steps around rose-pink heart hazards, and ends in a gold wedding-arch portal. Pink and gold, hearts everywhere, with evening lighting indoors so the glow shows.
- **Core loop:** One guest at a time walks the gates in order. A touched heart sends them back to the last gate, which adds time. The TV shows a live leaderboard, the stopwatch ends at the portal, and the best man announces the fastest time. The route is a wide arc with few gentle turns and gates about 2 m apart. It takes well under a minute, so each go fits inside 2 minutes with the headset handover.
- **Why it fits:** It is exactly what the couple described: glowing gates, hazards, a race. It settles the word 'race' as timed turns with a live board, because only one guest can safely walk at once. Short, gentle and with a helper beside the player, it suits ages 18 to 80 after a few drinks.

### 2. Cupid's Last Dance
- **Genre:** battle
- **Pitch:** Guests swing a sword at lovesick grunts and shield-bearers across 3 short chapters, then face the crowned warrior, named the Lord of the Last Dance, in a pink and gold arena that fills the floor.
- **Core loop:** Chapter 1 is clear, chapter 2 is survive, and chapter 3 is clear with shields. Then comes the boss. The score board ranks guests, and the clock counts up. Each chapter has few enemies and a gentle speed.
- **Why it fits:** It settles 'dodging hazards' as fighting and stepping aside rather than walking a route. It is livelier for the audience to watch, and the 7 x 7 m floor has room. The risks are that swinging is tiring, a full run with a boss may pass 2 minutes, and the ranking is by score and speed bonus, not pure fastest time.

### 3. Seating Plan Puzzle
- **Genre:** tactics
- **Pitch:** The wearer stands on a heart-patterned chess board and moves a piece to capture targets in order while guards move on a beat. The table calls out hints and the whole room sees the board on the TV.
- **Core loop:** 3 boards, the same for every guest. Each hit adds 5 s. The leaderboard ranks by boards cleared, then time, so guests can compare lines. Friends at the table advise.
- **Why it fits:** This is the option that breaks the assumption that the game must be a physical dash. It tests whether a thinking game gets the room cheering more, and it is the safest for unsteady guests. It is not meant as the pick, because it drops the glowing gates, the hazards and the racing the bride asked for. Three boards may also pass 2 minutes.

## Pick

**Gates of Hearts.** It keeps the couple's main wishes: glowing gates, hazards, a race, pink and gold hearts. It matches the leaderboard rule of fastest time exactly and keeps each go short and low on turns.

Said to the creator: 1) The game cannot stop itself at 9pm: it has no clock-of-day cutoff, so the host must close the queue (about 30 guests at under 2 minutes each leaves room to stop in time). 2) Polished wood is slippery and guests will have had drinks: have a helper walk beside each player, keep the route a gentle arc, and ask guests to wear grippy shoes or socks with grips.

## Prototype decisions

1. Look
- Mixed reality on a Quest, evening lighting indoors so the glow shows. Real polished floor stays visible; only the floor is changed.
- Palette: rose pink and warm gold. Gates are glowing gold heart arches. Hazards are rose-pink heart discs about 0.6 m in radius. The portal is a gold wedding arch.
- The TV mirrors the wearer's view with the live leaderboard.

2. Story beats (intro card, 2-4 sentences, no talking characters)
- Intro card: "Tonight the dance floor holds a path of hearts. Walk it gate by gate and slip past the pink hearts. The gold arch is the end of the road."
- Gate labels (arrival verbs or story lines only):
  1. "The first heart lights the way"
  2. "Step on, the hall is cheering"
  3. "Rest here if you like, a chair waits at the edge" (best view of the hall; a real chair stands just outside the floor beside this gate)
  4. "Two hearts, one path"
  5. "Cross to the gold arch"
- Time-out card: "Lovely walk! You reached gate N. Your helper will walk you off."

3. Route (metres from floor centre, 7 x 7 m floor, usable -2.9 to 2.9)
- Gate 1 (-2.4,-2.2); gate 2 (-2.0,-0.1); gate 3 (-1.0,1.8); gate 4 (0.9,2.5); gate 5 (2.6,1.5); portal (2.9,-0.4).
- Legs: 2.14, 2.15, 2.02, 1.97, 1.92 m, total about 10.2 m, one wide arc. Turns are about 17, 42, 45, 50 degrees, no sharp turn and no 180.
- Hazards, 4, each at least 1.3 m from every stop: (-1.2,-1.15), (0.2,1.2), (1.3,0.9), (1.7,0.5). Each sits beside the path and asks for a small sidestep, not a dodge.

4. Flow with times (120 s for the whole go)
- 0:00 headset on, helper beside the guest, intro card and 3-2-1 countdown
- 0:15 gate 1, easy and open
- 0:30 first hazard, gate 2
- 0:45 gate 3, best view, optional rest at the chair
- 1:00 hazards at gates 4 and 5
- 1:15 portal and score
- 1:30 leaderboard on the TV, headset handover to the next guest
- Walk time limit 90 s. At about 0.5 to 1 m/s the clean walk takes 10 to 20 s, so most of the time is looking around, resting and handover.

5. Rules the player reads
- Walk to the glowing gates in order. Do not run.
- Pink hearts send you back to the last gate and cost time.
- Reach the gold arch to finish. If 90 s run out, the gates you reached still count.
- Your helper walks beside you the whole time.

6. Scoring
- The engine gives 100 per gate, minus 25 per hazard hit, plus a bonus at the portal. The creator's rule is fastest time. The TV shows the stopwatch beside the score, and the best man decides by time. A hazard hit sends you back, so it adds time on its own. Ties go to the lower number of hazard hits.

7. End of a go
- Finish: portal, time and score on the leaderboard. Time-out: gates reached count, kind line shown, helper walks the guest out.
- The 9pm hard stop is run by the helper or planner: the last guest must start before 8:57pm, and the planner stops the app at 9pm. The engine cannot read the clock.

8. Playtest questions
- Does a guest aged 70+ after a drink feel steady on every turn, and does anyone use the chair?
- Do pink heart hazards read clearly on polished wood in dim light?
- Does handover with the headset fit in the last 30 s?
- Will the best man trust the time on the TV, or is the score confusing?

Said to the creator: The guest walks to gates and keeps out of heart hazards (no running or jumping), so the race is timed turns, one guest at a time. The engine scores points (100 per gate, minus 25 per hit, plus a portal bonus), but your winner rule is fastest time, so the TV shows the stopwatch and the best man should call the winner by time. Also, the app cannot see the clock: someone must stop it at 9pm.

## Build plan

1. Game: Gates of Hearts, genre runner, mixed reality on Quest, play mode race (timed turns, 1 walker at once), TV mirrors the wearer's view with the leaderboard.
2. Floor: 7 x 7 m polished wood, usable x and z from -2.9 to 2.9. Real floor stays visible, evening lighting so the glow shows. Pink and gold hearts as scenery along the edges, outside the lane.
3. Intro card (3 sentences): "Tonight the dance floor holds a path of hearts. Walk it gate by gate and slip past the pink hearts. The gold arch is the end of the road." No talking characters.
4. Checkpoints in order (x,z in m), gold glowing heart arches: G1 (-2.4,-2.2) "The first heart lights the way"; G2 (-2.0,-0.1) "Step on, the hall is cheering"; G3 (-1.0,1.8) "Rest here if you like, a chair waits at the edge"; G4 (0.9,2.5) "Two hearts, one path"; G5 (2.6,1.5) "Cross to the gold arch". Labels show about 2 s with a tone and 100 points.
5. Portal: gold wedding arch at (2.9,-0.4). Leg lengths from the coordinates: 2.14, 2.15, 2.03, 1.97, 1.92 m, total about 10.2 m, all inside the 1.8 to 6 m spacing. Turns about 17, 42, 45, 50 degrees, no sharp turn, no 180.
6. Hazards: 4 rose-pink heart discs, radius 0.6 m, at (-1.2,-1.15), (0.2,1.2), (1.3,0.9), (1.7,0.5). Each centre is at least 1.32 m from every stop, so the edge gap is at least 0.7 m. The first hazard comes after G1. Two hazards sit beside the straight line and ask for a small sidestep; the last two overlap into one wide heart cluster next to the G4 to G5 and G5 to portal legs, and leave the lane open.
7. Rest stop: a real chair stands just outside the floor edge level with G3. Only G3 mentions the chair. The helper offers the rest there and walks the guest back to the gate. G3 is the 3rd of 5 stops, before two thirds of the route, so slow walkers still reach it.
8. Turn limit: 90 s per guest (a turn, not the match). A clean walk is about 10 to 20 s at 0.5 to 1 m/s, so a rest does not cost the turn. The clock for ranking is the stopwatch from first step to the portal.
9. Time-out: gates reached count. Card: "Lovely walk! You reached gate N. Your helper will walk you off."
10. Go timing: about 15 s intro and 3-2-1, walk (typically under 60 s), result card, leaderboard on the TV, headset handover. A full 90 s time-out go runs to about 120 s only with a quick handover.
11. Scoring shown: 100 per gate, minus 25 per hazard hit, plus the portal bonus. The TV shows the stopwatch beside the score. Hazard hit sends the player back to the last gate. Ties go to fewer hazard hits.
12. Rules the player reads: Walk to the glowing gates in order. Do not run. Pink hearts send you back to the last gate and cost time. Reach the gold arch to finish. If 90 s run out, the gates you reached still count. Your helper walks beside you the whole time.
13. Planner notes: last guest starts before 8:57pm and the planner stops the app at 9pm, because the engine cannot read the clock. No audio design beyond the built-in tones.

Said to the creator: 1. The engine ranks by score (100 per gate, minus 25 per hit, plus a portal bonus), while your rule is fastest time. I show the stopwatch beside the score on the TV and the best man decides by time, so a slower clean run can show a higher score than a faster run with a hit. 2. Each walk is capped at 90 s, not 120 s, so the intro, results and handover fit the 2 minutes. A guest who uses the full 90 s needs a very quick handover, and the 9pm stop is done by hand because the app cannot read the clock.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Timed turns one at a time with a TV leaderboard: th-single-headset-short-race; Race means one walking player at a time, leaderboard for the watching guests: un-conflict-race-in-small-room; Gentle arc route with few turns, 5 gates, about 2 m spacing: rv-unsteady-fewer-turns; Three options differ on genre, goal structure and how others take part; tactics is the assumption-breaker: rv-options-list-more-than-you-keep; No rest stop or timer penalty because the route is under a minute; helper beside the player: rv-seniors-rest-prompt; Evening indoor lighting so pink and gold glow shows: cs-dark-theme-daylight; Route spacing, hazard size, 4 to 8 checkpoints and 120 s match limit: none; Battle: 3 chapters, boss named only, a beast fits the 7 x 7 m floor: none; Tactics: 3 boards, hits add 5 s, MR needs 3 x 3 m: none; Story kept to intro card and gate labels, no NPC talk: cs-npc-dialogue-wish

**Prototype:** Gentle arc with 5 gates about 2 m apart, turns under 50 degrees: rv-unsteady-fewer-turns; Route and hazard coordinates inside the floor, spacing and hazard clearance: runner floor limits; Time-out ending with kind line and gates reached counting, best view at gate 3: rv-race-not-finished; Optional rest at gate 3 with a real chair outside the floor, not first stop: rv-seniors-rest-prompt; Labels use story lines and arrival verbs only, no talking characters: st-label-safe-verbs; Story on the intro card with no dialogue: cs-npc-dialogue-wish; Walking pace, few gentle hazards for mixed ages: pu-team-mixed-fitness; One guest at a time, timed turns with a live board: cs-couple-date; Flow beats shaped for a 2 minute go: pt-flow-runner-2min; Fastest time decides the winner, tie-break by hazard hits, score shown beside it: rv-furthest-at-cutoff; Pink and gold hearts look, evening lighting: none

**Build:** 5 gates plus a portal on one wide arc with legs of about 2 m: gn-runner-checkpoints-by-size; Few gentle turns, largest about 50 degrees, no 180: rv-unsteady-fewer-turns; Hazard centres at least 1.3 m from every stop, radius 0.6 m, first hazard after G1: cs-hazard-on-spawn; Hazard and spacing limits checked against the engine: engine limits; Intro card and gate labels carry the story, no dialogue: cs-npc-dialogue-wish; Turn limit 90 s as the length of one turn, not the 120 s match: cs-time-limit-range; Real chair beside G3, label says rest and mentions the chair only there, G3 is not the first stop: rv-seniors-rest-prompt; Time-out card, gates reached count, helper walks guest out, rest stop before two thirds: rv-race-not-finished; Tie-break by fewer hazard hits and stating that time decides while the engine shows score: rv-furthest-at-cutoff
