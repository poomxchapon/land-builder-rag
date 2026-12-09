## Options

### 1. Sample Floor Dash
- **Genre:** runner
- **Pitch:** A visitor walks a loop of 5 checkpoints across the vinyl sample floor, steps around hazard circles, and ends at a portal. Fastest finish of the day tops the board.
- **Core loop:** Walk to each checkpoint in order, read its label, step around hazards (a touch sends you back), reach the portal, see your time and rank. Checkpoint labels can name floor features such as wear layer, grip and warmth, so the route also sells the product.
- **Why it fits:** It is solo and one at a time, fits the 4 x 4 m floor (usable about 2.8 x 2.8 m, 5 stops, legs of 1.2 to 2 m), and a short run suits a fast booth queue. It settles 'markers' as ordered checkpoints and 'time' as a race against the 90 s cutoff plus a stopwatch for ranking.

### 2. Zigzag Sprint with Aisle Audience
- **Genre:** runner
- **Pitch:** A shorter 3-stop zigzag with tighter hazard gaps, played as a quick stopwatch run while passers-by watch the live board on a screen at the aisle.
- **Core loop:** Walk 3 checkpoints in a zigzag, dodge hazards placed close to the lane, reach the portal. Watchers cheer and call out hints from outside the floor, and the time posts to the daily board.
- **Why it fits:** It differs from option 1 in route shape (fewer, sharper turns), time (pure stopwatch, no cutoff) and audience role (watchers draw a crowd). It settles 'dodge hazards' as precision rather than distance, and suits builders and architects who like a clean, fast test.

### 3. Floorplan Puzzle Board
- **Genre:** tactics
- **Pitch:** Visitors stay at the booth edge and play chess-piece boards on a 6 x 8 grid, capturing targets in order while guards move on a beat. Boards cleared then time ranks the daily board.
- **Core loop:** Plan a path with one piece, capture targets in order, avoid guards and cracked squares, clear 3 boards. Every visitor gets the same boards, so people compare lines.
- **Why it fits:** It tests the assumption that the visitor must walk the floor, and is not meant to be picked. It settles 'markers' as targets to capture. It drops the main wish of walking across the sample floor, and it has no time limit, so the 90 s cap would not apply.

Ruled out: battle (Not ruled out by space, since 4 x 4 m allows it, but it has no time limit, runs well past 90 s, and does not match the walk through markers the creator asked for.)

## Pick

**Sample Floor Dash.** It keeps the creator's main wish: walking the real vinyl through markers, dodging hazards, finishing at a portal, with a daily fastest-time board. It is solo and fits the floor and the queue.

Said to the creator: 1) The game ranks by finish time, so the board can show who finished fastest. I cannot promise the 90 s hard stop, the checkpoint-count screen at time-up, or the instant reset: staff may need to restart each visitor, so please check this on a real headset before the show. 2) For company names, have each visitor enter their company name as their player name, since the board shows whatever name is used. Avoid real names at entry.

## Prototype decisions

1. Look: the Quest shows the real booth with only the 4 x 4 m vinyl floor changed. Checkpoints are glowing rings, hazards are red discs about 0.9 m across, and the portal is a tall arch at the end. Nothing is drawn on the floor outside the 2.8 x 2.8 m play area. The aisle can watch the player's view on a screen.

2. Story beats (intro card, 2 sentences): 'Walk our floor and feel what it is made of. Reach the portal as fast as you can.' Labels name arrival actions or floor facts only: CP1 'Reach the wear layer: tough under heavy feet', CP2 'Cross the grip zone: safe when wet', CP3 'Enter the warm zone: soft and quiet underfoot', CP4 'See the click-lock joints: no gaps', CP5 'Pass the last stop: built for years of traffic'. The best view and the biggest hazard step come at CP3, before two thirds of the route.

3. Flow and plan (centre of stops, metres, x and z). Start beside CP1.
- CP1 (-1.2,-1.2)
- CP2 (0.4,-1.2): 1.60 m
- CP3 (1.2,0.2): 1.61 m
- CP4 (0.0,0.9): 1.39 m
- CP5 (-1.3,0.6): 1.33 m
- Portal (-0.2,0.0): 1.25 m
Hazards: H1 (-0.4,-0.9) between CP1 and CP2, H2 (1.05,-0.65) between CP2 and CP3. Both sit about 0.85 m or more from every stop.
Route length is about 7.2 m. At 0.5 to 1 m/s a clean run takes roughly 8 to 15 s, plus reading labels and stepping around hazards. Expect 25 to 45 s for most visitors. Timeline: 0:00 intro card (5 s), 0:05 go, first stop about 0:10, CP3 about 0:25, portal about 0:40 for a typical run, then the result card. Hard cut-off at 90 s.

4. Rules the player reads: Walk to the rings in order. Step around the red discs; touching one sends you back. Reach the portal. You have 90 seconds.

5. Scoring (engine): 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. A stopwatch time is shown on the result card. Ranking by fastest time is what the creator asked for, but the engine ranks by score. Plan: treat time as the daily winner and use score only as a display, and confirm what the board can show (see the note to the creator).

6. End: at the portal the card shows time, score and rank. At 90 s the card shows 'You reached N of 5 stops. Well walked!' and the game resets at once for the next visitor. A helper stands at the edge, not in a corner, to walk someone out.

7. Playtest questions: How long does a first-timer really take, and does anyone hit 90 s? Do visitors read the 2 s labels while walking? Are the hazard discs readable on real vinyl in booth lighting? Is the 90 s limit ever the deciding factor, or do ties on time need a rule? How fast can the helper hand over the headset between visitors?

Said to the creator: 1. The route is only about 7 m on a 2.8 x 2.8 m usable floor, so most visitors will finish in well under 90 s and the cut-off will rarely matter. The short legs fit only 2 hazards at the engine's spacing. 2. The engine ranks by score (100 per stop, minus 25 per hazard hit, plus a bonus), but you want fastest time to win. I will show the stopwatch time on the result card; please confirm whether the daily board can sort by time and carry a company name, because I cannot assume either.

## Build plan

1. Game: Sample Floor Dash, genre runner, solo, 1 player at a time, Quest mixed reality, real booth visible with only the 4 x 4 m vinyl floor restyled.
2. Play area: x and z from -1.4 to 1.4 (about 2.8 x 2.8 m), 0.6 m clear at every edge. Nothing drawn outside it.
3. Time limit: 90 s per go, set as timeLimit 90 and turn limit 90 (matches the creator's 90 s).
4. Start: player begins beside CP1.
5. Checkpoints in order (x, z in m), leg length from the previous stop:
   - CP1 (-1.2,-1.2) label 'Reach the wear layer: tough under heavy feet'
   - CP2 (0.4,-1.2), 1.60 m, label 'Cross the grip zone: safe when wet'
   - CP3 (1.2,0.2), 1.61 m, label 'Enter the warm zone: soft and quiet underfoot'
   - CP4 (0.0,0.9), 1.39 m, label 'See the click-lock joints: no gaps'
   - CP5 (-1.3,0.6), 1.33 m, label 'Pass the last stop: built for years of traffic'
   - Portal (-0.2,0.0), 1.25 m, a tall arch.
   All legs are inside the 1.2 to 3.96 m spacing limit. Route about 7.2 m. Each label shows about 2 s on arrival with the engine tone.
6. Hazards: 2 red discs, 0.9 m across (radius 0.45 m). H1 (-0.4,-0.9) between CP1 and CP2. H2 (1.05,-0.65) between CP2 and CP3. Each centre is 0.85 m or more from every stop, so the 0.4 m edge gap holds. A touch sends the player back.
7. Look: checkpoints are glowing rings, hazards red discs, portal a tall arch. No scenery that needs animation on arrival.
8. Intro card (2 sentences): 'Walk our floor and feel what it is made of. Reach the portal as fast as you can.' Shown for 5 s.
9. Rules card: Walk to the rings in order. Step around the red discs; touching one sends you back. Reach the portal. You have 90 seconds.
10. Best moment: CP3 (warm zone) with the larger hazard step before it, reached at about 0:25 on a typical run, well before two thirds of the route, so slow walkers still meet it.
11. Scoring (engine): 100 per checkpoint, minus 25 per hazard hit, plus the portal bonus. Stopwatch time is shown on the result card.
12. Finish card at the portal: time, score, rank.
13. Time-out card at 90 s: 'You reached N of 5 stops. Well walked!' then the game resets at once for the next visitor. Checkpoints reached at time-out count and show.
14. Daily winner: fastest finishing time. Because a clean run is about 8 to 15 s and most visitors take 25 to 45 s, the 90 s cut-off is a safety stop, not the decider. Tie on time: the lower number of hazard hits wins, then the earlier entry.
15. Staffing: a helper stands at the edge of the floor, not in a corner, to hand over the headset and walk out anyone who timed out. The aisle screen mirrors the player's view.
16. Playtest checks: real first-timer time, whether anyone hits 90 s, label readability while walking, disc visibility on real vinyl in booth light, headset handover time.

Said to the creator: Two things to know. 1) The engine ranks by score (100 per stop, minus 25 per hazard hit, plus portal bonus), not by time, so a fast player who touched a disc can rank below a slower clean one. I show the stopwatch time on every result card and treat fastest time as the daily winner (ties: fewest hazard hits), but I cannot confirm the built-in board will sort by time, so the staff may need to read the winner from the time on the cards. 2) I cannot confirm the board can show a company name instead of a real name or reset daily, so please check that before the show; if it cannot, the helper could ask visitors to enter only their company name. The 90 s cut-off stays, with the kind 'N of 5 stops' card and instant reset you asked for.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":2,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Three options that differ on at least two of genre, route, time and audience, with one that breaks the walking assumption: rv-options-list-more-than-you-keep; Solo time attack with leaderboard, 5 checkpoints, no race on a 4 x 4 m floor: sp-size-small; Short plays for a fast booth queue, watchers and a screen at the aisle: sp-venue-event-booth; Runner stops, spacing and hazards inside the floor limits: none; Tactics has no time limit and ranks by boards then time, so the 90 s cap cannot apply there: none; Story kept to checkpoint labels, no NPC talk: cs-npc-dialogue-wish; Lighting left to real booth light, not discussed: un-default-lighting

**Prototype:** 5 checkpoints plus portal in a short solo loop on the usable floor: sp-size-small; Stop coordinates and leg lengths kept within 1.2 to 2 m and hazard clearance of 0.4 m: engine limits; Labels use arrival verbs (reach, cross, enter, see, pass) and floor facts, no hand verbs or jumping: st-label-safe-verbs; Story on a 2-sentence intro card and the checkpoint labels, no NPCs: cs-npc-dialogue-wish; Kind time-out card showing stops reached, instant reset, best moment at CP3 before two thirds: rv-race-not-finished; About 90 s per visitor, aisle screen of the player's view, light skill and no scares: cs-ninety-second-booth-with-queue; Flow of intro, easy first stop, first hazard, best view mid-route, portal and score: pt-flow-runner-2min; Told the creator that the winner by fastest time differs from the engine score and that most players will finish before the cut-off: rv-furthest-at-cutoff

**Build:** 5 checkpoints with legs of 1.25 to 1.61 m on the 2.8 m usable floor: gn-runner-checkpoints-by-size; Spacing and 0.85 m hazard clearance checked against engine limits: Engine limits: runner on this floor; Few stops sized to a small floor, replay value from time not more stops: cs-too-many-checkpoints-small; Time limit 90 s in seconds, equal to the session length: cs-time-limit-range; Kind time-out card, count at cut-off shown, helper walks people out, CP3 key moment before two thirds of route: rv-race-not-finished; Named a tie-break and stated that time decides the winner while engine score is display only; did not make the course unfinishable because the creator wants fastest time: rv-furthest-at-cutoff; Story only on intro card and checkpoint labels, no characters or dialogue: cs-npc-dialogue-wish
