## Options

### 1. Frozen Valley Walk
- **Genre:** runner
- **Pitch:** Visitors walk the gallery from glowing ice marker to ice marker in time order, stepping around cracking-ice hazard circles that send them back a stop, ending at a warm portal at the far wall. Four checkpoints in a gentle S-curve across the 6.8 x 4.8 m walkable area.
- **Core loop:** Walk to the next checkpoint, read its label, avoid cracking ice zones, reach the portal. Solo, 300 s cutoff that ends gently with a thank-you.
- **Why it fits:** Matches the wonder-plus-danger feeling of crossing a frozen valley, uses the full 8 x 6 m floor, and needs no scores. Checkpoint labels carry the Ice Age story with no dialogue.

### 2. Mammoth Trail Tactics
- **Genre:** tactics
- **Pitch:** Visitors play chess-piece puzzles on a 6 x 8 board where the piece crosses a frozen tundra, capturing targets in order while guards move on a beat.
- **Core loop:** Plan a route for one piece, avoid guards that move every 3.5 s, capture targets in sequence. Boards are computed from their number, so every visitor gets the same puzzles.
- **Why it fits:** Offers a thinking challenge rather than a walk, but the 300 s cutoff and puzzle pace fit poorly with a five-minute queue and a family audience aged 7 to 12, and it needs a seated or standing table rather than walking through the gallery.

### 3. Ice Age Chapter Run
- **Genre:** battle
- **Pitch:** A sword battle against one large crowned warrior in three chapters of grunts and shields, set on the gallery floor.
- **Core loop:** Clear enemies, then defeat the boss. Combat is melee only.
- **Why it fits:** Tests the assumption that the experience must be walking; it breaks the brief's calm, non-combat tone and conflicts with a gentle, scare-free family experience, so it is included only to test the assumption.

Ruled out: battle (The brief asks for wonder and gentle danger, and a sword battle conflicts with a calm family experience with first-time headset use.)

## Pick

**Frozen Valley Walk.** The runner is the only shape that gives a walk through the real room, a gentle five-minute end, no scores, and a clear crowd view of the finish portal. Its route and checkpoint labels carry the story without dialogue, and the hazards supply the controlled danger the creator asked for.

Said to the creator: Scores are not shown, as you asked, but the game still tracks checkpoints reached for the engine. The five-minute limit will end the walk gently with a thank-you message, not a game over screen. Spectators will see people walking and reacting, not the virtual ice, so the queue screen should show the route and the portal.

## Prototype decisions

# Frozen Valley Walk: prototype

## 1. Look
- Indoor default lighting, so the real gallery stays visible through the Quest. Only the floor changes.
- Floor reads as a pale blue-white ice sheet over the carpet. Each marker is a low glowing blue disc.
- Hazards are flat, dark grey cracked-ice patches about 0.9 m across. They do not move and do not lunge.
- The portal is a warm amber ring at the far wall, the warmest colour in the room.
- Nothing scary: no jump effects, no sudden sounds, no frightening shapes.

## 2. Layout (metres from the centre of the floor)
- Start: x -1.2, z -2.2, by the entrance, where the intro card is shown.
- Checkpoint 1: (-2.8, -1.6). Checkpoint 2: (-1.2, 0.0). Checkpoint 3: (0.4, -1.4). Checkpoint 4: (1.8, 0.2).
- Portal: (3.2, -1.2), at the far wall.
- The route zigzags in a gentle S-curve. Each leg is 1.98 to 2.26 m, inside the 1.2 to 4 m spacing.
- Hazards (0.45 m radius): H1 (-2.0, -0.8) on leg 1, H2 (-0.4, -0.7) on leg 2, H3 (1.1, -0.6) on leg 3, H4 (2.4, -0.6) on leg 4. Each hazard edge is at least 0.4 m from every stop. Shift each hazard 0.3 m to alternate sides of its leg so at least 0.6 m of the 1.2 m lane stays clear.
- All points keep 0.6 m clear of every edge.
- Route from checkpoint 1 to the portal is about 8.5 m. A clean run is under 30 s at 0.5 to 1 m/s (our assumption).

## 3. Flow (solo, 300 s cap)
- 0:00 Intro card, 2 to 4 sentences, shown at the start point.
- 0:10 Walk to checkpoint 1. Label: 'Reach the first marker. The valley is still and white.'
- 0:25 Leg 1 with H1. Checkpoint 2 label: 'Cross the crack line. Mammoths crossed here long ago.'
- 0:45 Leg 2 with H2. Checkpoint 3 label: 'Find the warm hollow. The ice is singing.' This is the key moment, at about half the route, so slow players still meet it.
- 1:05 Leg 3 with H3. Checkpoint 4 label: 'Find the last stone. The ice is thinning.'
- 1:25 Leg 4 with H4. Reaching the portal ends the run.
- 1:30 Thank-you card: 'You crossed the frozen valley. Thank you for walking with us.'
- Time-out at 300 s: play stops gently with a kind card, 'Thank you for walking the valley today. The warm portal waits for your next visit.' No game-over screen. The steward walks the visitor out.

Times assume about 1 m/s plus a short pause at each hazard. A run that is cut off still ends with the time-out card.

## 4. Rules the player reads
- 'Walk the blue ice from marker to marker, in order.'
- 'Stay off the cracked grey ice. Touching it sends you back one marker.'
- 'Reach the warm portal at the far wall to finish.'
- The rules do not mention score.

## 5. Scoring (engine)
- Engine score: 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal.
- Solo, so there is no winner or leaderboard. The score is not part of the story and is not explained on the intro card.

## 6. Ending
- Portal: warm light, thank-you card, steward walks the visitor out.
- Time-out at 300 s: gentle card, steward walks the visitor out.

## 7. Playtest questions
1. Can a 7-year-old find the next marker without reading the label twice?
2. Does a 2-second label read comfortably at a walking pace?
3. Do the cracked patches feel like a little danger without fear?
4. Does the intro card fit in about 15 s?
5. Does a 1.2 m lane feel wide enough for a child and a parent?
6. Does stepping back one marker feel fair?
7. Do the parents in the queue see the route clearly on the screen?

Said to the creator: Your brief asks visitors to walk from glowing ice marker to marker and avoid danger, ending at a warm portal. This prototype does that: four ordered markers in a zigzag S-curve, four cracked-ice hazards, and a portal at the far wall. Two points to know: (1) The route is short, about 8.5 m, so a clean run takes under 30 s and ends at the portal. The 300 s limit is only a ceiling, so a visitor will usually finish well before five minutes. The floor could take a longer route of up to about 20 m if you want one. (2) The engine keeps a score for each run (100 per marker, minus 25 per cracked-ice hit, plus a portal bonus). The rules the player reads do not mention score, but the portal screen may show a number. Tell me if it must be hidden.

## Build plan

1. Genre: runner, solo, one walker at a time. Floor is 6.8 x 4.8 m (x -3.4 to 3.4, z -2.4 to 2.4). Usable shortest side is 4.8 - 1.2 = 3.6 m, which is the small band, so use 4 checkpoints (3-6 allowed) [gn-runner-checkpoints-by-size; engine limit: runner on this floor].
2. Time limit: timeLimit 300 s, not null. A run is cut off at 300 s and ends with the gentle time-out card, with no game-over screen [cs-time-limit-range].
3. Route, in order, with start at (-1.2, -2.2) (intro point, not a checkpoint): CP1 (-2.8, -1.6), CP2 (-1.2, 0.0), CP3 (0.4, -1.4), CP4 (1.8, 0.2), portal (3.2, -1.2) at the far wall. Leg lengths: CP1 to CP2 2.26 m, CP2 to CP3 2.13 m, CP3 to CP4 2.13 m, CP4 to portal 1.98 m, all inside 1.2-4 m. Straight line CP1 to portal is 6.01 m, under the 8.32 m floor limit. The route is an S-curve, so no leg is a straight line of 3 or 4 stops [engine limit: runner on this floor].
4. Hazards: static flat grey circles, radius 0.45 m: H1 (-2.0, -0.8), H2 (-0.4, -0.7), H3 (1.1, -0.6), H4 (2.4, -0.6). Smallest gap from a hazard edge to any stop is 0.55 m (H4), so the 0.4 m rule holds. Each hazard sits on its leg with its 0.3 m side offset, keeping 0.6 m of the 1.2 m lane clear [engine limit: runner on this floor].
5. Hazard hit: player goes back one marker (to the previous checkpoint, or to the start before CP1). No jump, climb, sprint or fight.
6. Arrival labels (engine shows each for about 2 s, with a short tone; nothing else happens there): CP1 'Reach the first marker. The valley is still and white.' CP2 'Cross the crack line. Mammoths crossed here long ago.' CP3 'Find the warm hollow. The ice is singing.' CP4 'Find the last stone. The ice is thinning.'
7. Key moment is CP3, about 52% along the route (4.39 m of 8.5 m from CP1), before the last third so slow players still reach it [rv-race-not-finished].
8. Intro card, shown at the start (3 sentences): 'You are walking a frozen valley in the Ice Age. Follow the blue markers in order and step around the cracked grey ice. The warm portal at the far wall is where the walk ends.' Rules card: 'Walk the blue ice from marker to marker, in order. Stay off the cracked grey ice. Touching it sends you back one marker. Reach the warm portal at the far wall to finish.' The rules do not mention score [cs-npc-dialogue-wish].
9. Ending: reaching the portal ends the run with warm amber light and the thank-you card 'You crossed the frozen valley. Thank you for walking with us.' At 300 s the time-out card reads 'Thank you for walking the valley today. The warm portal waits for your next visit.' The steward walks the visitor out (outside the game) [rv-race-not-finished].
10. Score: the engine computes 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. It is kept off the screen, not explained and not ranked (solo, no leaderboard), as the creator asked.
11. Timings in the prototype flow (0:10, 0:25, 0:45, 0:65, 1:25) are pacing targets for the steward. The engine does not hold the player, and a clean run is under 30 s.
12. Look: floor is pale blue-white over the carpet, default indoor lighting so the real room stays visible, markers are low glowing blue discs, portal is a warm amber ring, no scary effects.
13. Sound: only short built-in tones. No music, no voice. 'The ice is singing' is carried by the label alone.
14. No NPCs. Story lives in the intro card and the checkpoint labels only [cs-npc-dialogue-wish].

Said to the creator: The build matches your brief: visitors walk the blue markers in order, step around the grey cracked ice, and finish at the warm portal. The engine always keeps a score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), so I have kept it off the screen and out of the rules, as you asked. The engine shows only checkpoint labels, for about 2 seconds each; the intro, thank-you and time-out lines need a card screen, and if the tool has none the steward will read them aloud. The longer labels may be cut before they are read, which playtest question 2 will check.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":4,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking route with checkpoints and hazards over a runner shape: rv-options-list-more-than-you-keep; Frozen valley theme with lit cool colours, indoor default lighting: un-default-lighting; Story told only by intro card and checkpoint labels, no dialogue: cs-npc-dialogue-wish; Spectators see bodies, so the queue screen shows the route and the portal: un-hidden-assumption-spectators-see; Calm pace, no scares, solo five-minute turns for families: un-audience-feelings-set-family-pace; Four stops in a straight line within the 2.77 m spacing limit for four stops: none

**Prototype:** Four ordered checkpoints in a zigzag route ending at a portal, with hazards placed on each leg: pt-flow-runner-5min; Story told only through checkpoint labels and the intro card, with no characters to talk to: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (reach, cross, find) and story lines: st-label-safe-verbs; Key moment placed at checkpoint 3, before the last third; kind time-out card and steward walk-out: rv-race-not-finished; Each checkpoint is a story page in the Ice Age valley: cs-make-each-checkpoint-a-bedtime-story; Cute, slow, hand-holdable route with a 1.2 m lane and gentle colours for a family audience: cs-gentle-family-ghost-market-walk; Medium suspense from cracked-ice hazards and indoor lighting, with no jump scares: sp-create-mr-scares-without-provoking-a; Route coordinates, hazard spacing and 0.6 m edge margin kept inside the runner floor limits: none (engine limit: runner floor); 300 s is a cap; a clean run ends at the portal in under 30 s: none (engine limit: runner time); Rules shown to the player do not mention score, which the engine still computes: none

**Build:** Four checkpoints in the small room band (usable side 3.6 m), spaced 1.98 to 2.26 m apart: gn-runner-checkpoints-by-size; timeLimit 300 s, cut off with a gentle time-out card, no game-over: cs-time-limit-range; Key moment at CP3, about 52% along the route, with a kind time-out line for slow players: rv-race-not-finished; Story carried by the intro card and checkpoint labels only, no NPC conversation: cs-npc-dialogue-wish; Route coordinates, leg lengths, hazard radius, 0.4 m edge gap and 1.2 m lane kept inside the floor limits: engine limit: runner on this floor; Score kept hidden, no leaderboard, no tie-break (solo): none
