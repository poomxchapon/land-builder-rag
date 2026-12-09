## Options

### 1. Booth Dash
- **Genre:** runner
- **Pitch:** A visitor walks a loop of 5 labelled markers across the sample floor, steps around 6 hazard circles, and finishes at a portal. The stopwatch runs, and the fastest finisher of the day tops the board.
- **Core loop:** Walk to the next marker, read its label, curve around a hazard, repeat, then enter the portal. A hazard sends the player back, which costs time. A turn is cut off at 70 s so the countdown, turn and results fit in 90 s. If the cutoff hits, the result card shows how many markers were reached and the booth resets.
- **Why it fits:** It is exactly the walk across your floor through markers, dodging hazards, ending at a portal. It is solo with a stopwatch and a daily board. 5 stops fit the 4 x 4 m floor, and the short turn keeps the queue moving. It settles 'fastest time' as the stopwatch to the portal.

### 2. Board Walk Puzzle
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on 3 boards of 6 x 8 squares, played one visitor at a time. Every visitor gets the same boards, so builders and architects can compare their lines.
- **Core loop:** Pick a square, capture the targets in order, avoid guards that move every 3.5 s, and clear the board. Hits add 5 s, the clock counts every board, and the board ranks by boards cleared and then time.
- **Why it fits:** It is a quick, calm brain-teaser for a professional crowd and needs no walking. It settles 'dodge hazards' as dodging guards. It does not show off the floor, so it is a weaker fit.

### 3. Floor Guardian
- **Genre:** battle
- **Pitch:** A sword fight in 3 chapters with grunts and one beast, ending with the fixed boss. The 4 x 4 m floor is the arena.
- **Core loop:** Clear each chapter, then face the boss, scoring kills and a speed bonus. The clock counts up and there is no game time limit, so the 90 s cap would have to be a booth rule.
- **Why it fits:** It tests the assumption that visitors must walk to markers. It is energetic from the aisle, but it drops the markers, hazards and portal, and a clean boss kill takes at least 12 s plus the chapters. It is not meant to be picked.

## Pick

**Booth Dash.** It keeps everything you asked for: walking the sample floor through markers, dodging hazards, finishing at a portal, with a daily fastest-time board. It also fits a 4 x 4 m floor and a fast queue.

Said to the creator: 1) The 90 s is the whole match, so the walking turn itself is set to 70 s to leave room for countdown and results. If time runs out the card shows the marker count and the booth resets, but the board ranks finishers by time, so a timed-out run will not win. 2) I cannot confirm the board has a company-name field. Staff should set the company name as the player name before each go, so no real names show. Please check this on your headset.

## Prototype decisions

1. Look
The visitor sees their real booth through the headset, with only the vinyl floor restyled. Each of the 5 markers is a glowing disc in a different sample finish. Hazards are 6 red pulsing circles, and the portal is a tall bright ring at the end. The scene is bright and family-safe, with no void and no sudden scares. A TV shows the player's view so the queue can watch and cheer.

2. Story beats
There is no talking and no characters. The intro card says: "Walk our floor, marker by marker. Step around the red circles. Reach the portal as fast as you can." The 5 labels are plain floor names with arrival verbs only (placeholders, swap in your real range names): 1 "Reach the oak finish", 2 "Cross the slate look", 3 "See the herringbone", 4 "Pass the stone look", 5 "Enter the quiet grey".

3. Layout and flow (metres from the floor centre, x then z)
Markers: 1 (-1.2,-1.1), 2 (0.2,-1.2), 3 (1.2,-0.2), 4 (1.1,1.1), 5 (-0.3,1.0), portal (-1.2,0.0).
Legs: 1.40, 1.41, 1.30, 1.40, 1.35 m, so about 6.9 m in all. Every leg is inside 1.2 to 3.96 m.
Hazards (radius 0.45, each at least 0.85 from every stop): (-0.6,-0.5), (0.3,-0.3), (0.4,0.5), (-0.3,0.1), (-1.2,0.9), (1.15,-1.1). The first hazards sit beside the early legs, and the tight cluster comes in the middle of the course.
Order of events: a wide easy start to marker 1, then marker 2 past the first hazard, then marker 3 (the best view and the key moment, at 60% of the route), then a tight squeeze through the hazard cluster to marker 4, then marker 5, then the portal.
Match clock of 90 s: 5 s countdown, up to 70 s walk, 15 s results card and reset.
A clean walk takes about 15 s. Hazard hits and slow reading are what use up the 70 s.

4. Rules the player reads
- Walk to the markers in order.
- Stay out of red circles. A hit sends you back and costs time.
- Enter the portal to finish.
- At 70 s the run stops and your markers reached count.

5. Scoring
The engine gives 100 per marker, minus 25 per hazard hit, plus a portal bonus. The daily board should rank by finish time. Runs that time out show their marker count and do not rank for the sample pack.

6. End of a go
Finish: the card shows the time, the score and a rank. Time-out: a kind line such as "You reached 3 of 5 markers. Thanks for walking our floor!", then the booth resets. A helper walks the player out and the next visitor steps in.

7. Playtest questions
- Can a first-timer aged 60 or more finish in under 70 s without help?
- Does the middle hazard cluster feel fair and fun, or does it push people back too often?
- Do the queue and the TV viewers understand the goal in 5 s?
- Is the 15 s results card enough for a helper to note the company name?

Plan numbers: 5 checkpoints, 6 hazards, run time limit 70 s, no turn limit, 1 player at once.

Said to the creator: 1) You asked for a hard limit of 90 s per person. The whole visit is 90 s (5 s countdown, 70 s walk, 15 s results and reset), so the walk itself is cut off at 70 s. A clean run on this 4 x 4 m floor is only about 15 s, so the cutoff is just a safety net. 2) The engine scores 100 per marker minus 25 per hazard hit, but you want the fastest time to win. I set the board to rank by finish time and the engine still shows its score. I am not sure the engine can take a company name instead of a real name, so a helper may have to type it in at the booth. Can your staff do that?

## Build plan

1. Genre runner, solo, 1 player at once, Quest mixed reality, 4 x 4 m vinyl floor. Title: Booth Dash.
2. Plan numbers: 5 checkpoints, 6 hazards, time_limit_s 70, turn_limit_s null, players_at_once 1.
3. Checkpoints in order (x,z metres from centre): 1 (-1.2,-1.1), 2 (0.2,-1.2), 3 (1.2,-0.2), 4 (1.1,1.1), 5 (-0.3,1.0). Portal (-1.2,0.0).
4. Legs: 1.40, 1.41, 1.30, 1.40, 1.35 m (5 to portal), about 6.86 m. All inside 1.2 to 3.96 m. Every point is inside the -1.4 to 1.4 range.
5. Hazards, radius 0.45, each at least 0.85 m from every stop and the portal: (-0.5,-0.6), (0.3,-0.3), (0.4,0.5), (-0.3,0.1), (-1.2,0.9), (1.15,-1.1). Hazard 1 moved from (-0.6,-0.5) because that sat 0.78 m from the portal and 0.848 m from marker 1, under the 0.4 m edge gap.
6. Labels, shown about 2 s on arrival: 1 Reach the oak finish, 2 Cross the slate look, 3 See the herringbone, 4 Pass the stone look, 5 Enter the quiet grey. Swap in real range names later.
7. Intro card: Walk our floor, marker by marker. Step around the red circles. Reach the portal as fast as you can. No characters or dialogue.
8. Key moment: marker 3, at about 60% of the route, before the last third so slow walkers still reach it.
9. Match of 90 s: 5 s countdown, run capped at 70 s, 15 s results card then reset. A clean walk takes about 15 s at a slow walk, so the 70 s is spent on hazard hits and reading.
10. Rules shown: walk to the markers in order; stay out of red circles, a hit sends you back; enter the portal to finish; at 70 s the run stops and markers reached count.
11. Score: 100 per marker, minus 25 per hazard hit, plus portal bonus. Finish card shows time, score and rank.
12. Time-out card: You reached N of 5 markers. Thanks for walking our floor! Then the booth resets and a helper walks the player out. A timed-out run shows its marker count and is not entered for the sample pack.
13. Look: real booth visible, only the vinyl floor restyled, 5 glowing discs in different finishes, 6 red pulsing circles, tall bright ring portal. Bright, no void, no scares. TV mirrors the player view.
14. Only built-in short tones for sound.

Said to the creator: Two things differ from your wishes. 1) The engine ranks by score (100 per marker, minus 25 per hit, plus portal bonus), not by finish time, and it cannot take a typed company name, so the helper should note the fastest finisher's time and company name during the 15 s results card; please confirm that is acceptable. 2) I moved one hazard to (-0.5,-0.6) because the first one sat too close to the portal for the engine's 0.4 m clearance.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":6,"time_limit_s":70,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose runner with a solo stopwatch and 5 markers on the 4 x 4 m floor: sp-size-small; Solo time attack with a daily board instead of a race: sp-size-small; Short turn of about 70 s so the whole match fits 90 s; quick booth plays: sp-venue-event-booth; Three options that differ on genre, goal and time, with battle as the assumption-breaker: rv-options-list-more-than-you-keep; Battle kept to 3 chapters with one beast, which fits 4 x 4 m: gn-battle-mr-space-min; Tactics option uses 3 boards and a 3.5 s guard beat: tactics engine limits; Indoor steady show light, so default lighting with no theme conflict: un-default-lighting; Story kept to the intro card and marker labels, with no dialogue: cs-npc-dialogue-wish; Expression comes from the leaderboard and company name, not building: un-impossible-player-builds

**Prototype:** 5 markers, 6 hazards, and a route of about 6.9 m on the 2.8 m wide usable floor: sp-size-small; Marker spacing of 1.2 to 3.96 m and hazards at least 0.85 m from every stop, from the coordinates: none; Solo time attack with a leaderboard, no race: sp-size-small; 70 s cutoff, 5 s countdown and 15 s results to fit the 90 s match: cs-ninety-second-booth-with-queue; Kind time-out card showing markers reached, and the helper walks the player out: rv-race-not-finished; Best view at marker 3, which is 60% of the route and so before two thirds: rv-race-not-finished; Say plainly that a clean run (about 15 s) is shorter than the cutoff, so rank by finish time and not by furthest marker: rv-furthest-at-cutoff; Labels use arrival verbs (reach, cross, see, pass, enter) and no hand or body actions: st-label-safe-verbs; No character dialogue, only a short intro card and floor-name labels: cs-npc-dialogue-wish; Flow order of easy start, first hazards, best view, tight cluster, last marker, portal: pt-flow-runner-2min; TV shows the player's view, family-safe look, and only one person on the floor: cs-ninety-second-booth-with-queue; Score formula and the gap between a time ranking and the engine score: none

**Build:** 5 checkpoints with legs 1.30 to 1.41 m on the 4 x 4 m floor: gn-runner-checkpoints-by-size; Hazard 1 moved to meet 0.85 m centre clearance, all points inside +/-1.4 m: none; Run limit 70 s as one turn, separate from the 90 s match, turn_limit_s null: cs-time-limit-range; Kind time-out card showing markers reached, not ranked for the prize, helper walks player out: rv-race-not-finished; Key moment at marker 3, about 60% of the route: rv-race-not-finished; Story only on intro card and labels, no dialogue: cs-npc-dialogue-wish; Engine ranks by score; company name noted by helper; said to creator: none
