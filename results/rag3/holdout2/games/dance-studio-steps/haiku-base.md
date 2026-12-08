## Options

### 1. Dance Route Race
- **Genre:** runner
- **Pitch:** Students walk a 7-checkpoint route across the floor in order, dodging a few hazard circles that send them back, and finish at a portal near the mirror wall.
- **Core loop:** Walk to each labelled checkpoint in order, avoid hazard circles, reach the portal before the 90 s turn ends.
- **Why it fits:** Matches the creator's pitch of travelling across the floor hitting marks in order; uses the 7 x 9 m floor and the 90 s turn; a best-time board fits the optional leaderboard.

### 2. Stage Lights Tactics
- **Genre:** tactics
- **Pitch:** A knight-piece puzzle on the floor where students step between squares to capture targets in order while guards move on a beat.
- **Core loop:** Plan the route across the 6 x 8 board, capture targets in sequence, avoid guards that move every 3 to 3.5 s.
- **Why it fits:** Teaches spatial planning; fits the 7 x 9 m floor with room for a 3 x 3 m board; but it moves away from walking across the studio.

### 3. Guard Chase Battle
- **Genre:** battle
- **Pitch:** A sword battle against grunts in chapters, ending with the crowned boss, played with a controller.
- **Core loop:** Swing the controller to clear enemies chapter by chapter and defeat the boss.
- **Why it fits:** Fits the floor size and a 90 s turn only loosely; it breaks the walking idea of the pitch and is the assumption-testing option.

## Pick

**Dance Route Race.** The runner is the only option that delivers the creator's main wish: students walking across the floor, hitting marks in order and dodging circles, finishing at a portal. It also matches the age range and the 90 s turn.

Said to the creator: Students aged 9 to 16 cannot use a Quest headset: Meta requires players to be 10 or older, so the 9-year-olds need an adult supervising or the PC version. The optional best-time board ranks by the fastest time to the portal, and a crowd watching through the mirror will see bodies walking, not the virtual route, so the portal will sit near the audience side for cheering.

## Prototype decisions

# Dance Route Race: prototype plan

## 1. Look
- Mixed reality on the Quest. The real studio stays visible; only the floor gets changed.
- Floor: bare, solid-reading strips of light on the sprung floor, not a filled pattern. Leave the 1.2 m walking lane visually empty.
- Checkpoints: 7 flat floor marks in a soft warm colour, each with a small standing pillar of light.
- Hazard circles: 6 flat, glowing ember-coloured rings on solid ground, about 0.6 m radius, with a bare gap of 0.7 m to any stop.
- Portal: a standing arch near the mirror wall, on the audience side.
- Palette: warm gold for marks, coral for hazards, soft white for the portal.
- Key art prompt (for the picture maker, English only): "A young dancer seen through a Quest headset in mixed reality, walking across a sprung studio floor toward a glowing arch beside a long mirror wall; the real room is visible and only the floor has soft gold marks and small coral glowing rings; graceful, playful stage light; one frame of real play; no text, logos or interface."

## 2. Story beats (2-4 intro-card sentences)
"The stage is set and the lights are low. Seven marks glow across the floor, waiting to be found in order. Watch your step: the coral rings will send you back. Reach the arch by the mirror before the music of your turn fades."

Checkpoint labels carry the story and use arrival verbs only:
1. "Reach the first light."
2. "Find the second mark."
3. "Pass the mirror corner."
4. "Visit the spinning star."
5. "Cross the bright centre."
6. "Greet the last glow."
7. "Enter the arch." (the portal is the finish)

## 3. Flow (about 90 s turn)
- 0:00 intro card and first view of the floor.
- 0:10 checkpoint 1, a straight walk.
- 0:25 first hazard pair on the leg to checkpoint 2.
- 0:40 checkpoint 2 and checkpoint 3 along the mirror wall, the best view of the route.
- 1:00 a zig-zag of two hazards between checkpoints 4 and 5.
- 1:15 checkpoints 5 and 6, the key moment, placed by two thirds of the route.
- 1:25 leg to the portal.
- 1:30 time is up: play stops, the student freezes in a pose and steps out.

Route spacing: all stops lie in one straight line where possible, each 1.8 to 6 m apart, keeping every stop within x -2.9 to 2.9 and z -3.9 to 3.9. Longest route is about 30 m, so a clean run takes well under a minute at 0.5 to 1 m/s (assumption, not measured), and the rest of the turn is looking around.

## 4. Rules the player reads
- Walk to the marks in order: 1, 2, 3, 4, 5, 6, 7, then the arch.
- Stay off the coral rings: touching one sends you back to the last mark you reached.
- No jumping, running or climbing. Walk.
- The turn lasts 90 seconds. Your score when time runs out still counts.

## 5. Scoring
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- Bonus at the portal.
- Best-time board: the winner is the one with the highest score; if scores tie, the shorter time to the last checkpoint reached wins.

## 6. The end
- Reaching the portal ends the run early with the bonus.
- At 90 s the run is cut off. The score reached counts and shows on the board.
- Last card, kind words: "Lovely walking. You reached the mark number X. Next time, try the rings first."
- Helper walks slower students out of the route.

## 7. Playtest questions
- Does a student reach checkpoint 5 by 1:15 in a normal run?
- Do first-timers feel the time-out ending is kind rather than sad?
- Is 25 points per hazard hit enough to matter for the best-time board?
- Can two students in the same class tie at the same checkpoint, and does the tie-break feel fair?
- Is the floor still read as solid with the glowing rings?

Said to the creator: This is a walking race, not a jumping or battle game: students walk the 7 marks in order and avoid the coral rings, exactly as you asked. Each turn is 90 seconds; a run is cut off at that point and the score reached counts on the best-time board. The engine's score takes 25 points off for every hazard hit, so a student who got further can score lower than one who went slower but cleaner; the board ranks by score, and the time to the last checkpoint breaks ties.

## Build plan

1. Genre: runner, solo, one walker at a time, Quest mixed reality, floor 7 x 9 m (x -3.5 to 3.5, z -4.5 to 4.5 at the edges; usable x -2.9 to 2.9, z -3.9 to 3.9).
2. Route: 7 checkpoints plus the portal, all stops in one straight line along the mirror wall side where possible. Spacing 1.8 to 6 m per leg. Keep every stop centre within x -2.9 to 2.9 and z -3.9 to 3.9. Do not place any stop in a corner.
3. Checkpoint labels (exact text): 1 "Reach the first light." 2 "Find the second mark." 3 "Pass the mirror corner." 4 "Visit the spinning star." 5 "Cross the bright centre." 6 "Greet the last glow." 7 "Enter the arch." (portal is the finish).
4. Checkpoint visuals: flat warm gold floor marks with a small standing light pillar. Each shows its label for about 2 s on arrival, adds 100 points and plays the built-in tone. No other arrival action.
5. Hazards: exactly 6 coral glowing rings, radius about 0.6 m, each with at least 0.7 m clear between its edge and every stop. Place them between stops beside the straight line, never on the spawn or on checkpoint 1. Place the first pair on the leg to checkpoint 2, a zig-zag pair between checkpoints 4 and 5, and the remaining two on legs that keep the walking lane open. Hazard hit sends the player back to the last checkpoint reached and costs 25 points.
6. Walking lane 1.2 m wide, kept visually empty. Spawn area clear for 1.5 m around the start on the court-sized floor.
7. Portal: standing arch near the mirror wall on the audience side, soft white. Reaching it ends the run early and awards the portal bonus.
8. Intro card: 2 to 4 sentences exactly as in the prototype story beats. No NPC, no dialogue, no choices.
9. Time: game time limit 90 s, which is one turn. At 90 s play stops, the score reached counts and shows on the best-time board, the student freezes and steps out. Battle and tactics timers do not apply.
10. Scoring: 100 per checkpoint, minus 25 per hazard hit, plus portal bonus. Best-time board ranks by highest score; ties broken by shorter time to the last checkpoint reached.
11. Clean-run check: longest route about 30 m at 0.5 to 1 m/s takes under 60 s, which is less than 90 s; keep the route so a clean run is not so fast that every student finishes. Verify each leg distance from coordinates before building.
12. Time-out card: "Lovely walking. You reached the mark number X. Next time, try the rings first." with X the last checkpoint reached.
13. Key moment: checkpoints 5 and 6 placed by two thirds of the route.
14. Audio: built-in tones only; no music or voice is designed.
15. Helper: a slow student is walked out of the route at time-out; no game action is needed for this.

Said to the creator: This is a runner game built as a solo walk across the studio floor, which matches your ask of hitting marks in order, dodging circles that send students back, and finishing at a portal. The 90-second turn is the time limit, and the score reached when time runs out counts on the best-time board. The best-time board ranks by score, with the shorter time to the last checkpoint breaking ties, so students who reach further but hit more rings are not penalised out of the ranking. The engine cannot play music or voice, so the sound is the built-in tones only.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":7,"hazards":6,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Runner chosen as the main genre for walking across the floor: [rv-options-list-more-than-you-keep]; Walking route with checkpoints and hazards on the 7 x 9 m floor: runner on this floor limits; Spectators see bodies, so the portal sits on the audience side: [un-hidden-assumption-spectators-see]; Age floor of 10 for Quest, with supervising adult or PC for younger students: [sp-quest-minimum-age-10]; Checkpoint labels carry the story, no NPC dialogue: [cs-npc-dialogue-wish]; Lighting matched to indoor studio with steady light: [un-default-lighting]

**Prototype:** Walking race across the solid studio floor, with a clear 1.2 m lane and coral rings as the only hazard: sp-floor-art-keeps-feet-visible; Story on the intro card and in checkpoint labels, with no NPCs or dialogue: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (reach, find, pass, visit, cross, greet, enter): st-label-safe-verbs; Key moment placed by two thirds of the route, and a kind time-out line on the last card: rv-race-not-finished; Tie-break by time to last checkpoint, score decides the winner: rv-furthest-at-cutoff; Key art prompt written in English with no text or UI in the frame: cs-key-art-ui-text; Route stops kept within the 7 x 9 m floor limits and spacing limits: none; Single player at a time, 90 s turn, freeze-and-step-out ending: none

**Build:** Runner genre, solo, one walker, MR Quest floor bounds and spacing: gn-runner-checkpoints-by-size; engine limits; Seven checkpoints in a straight line, 1.8 to 6 m apart: gn-runner-checkpoints-by-size; No NPC; story only on intro card and checkpoint labels: cs-npc-dialogue-wish; Hazards kept off spawn and checkpoint 1, with 0.7 m clear gap: cs-hazard-on-spawn; Time limit 90 s equals one turn: cs-time-limit-range; Time-out ending with score counted and kind card: rv-race-not-finished; Key moment at checkpoints 5 and 6 by two thirds of route: rv-race-not-finished; Tie-break by time to last checkpoint; score decides rank: rv-furthest-at-cutoff; Clean run under 90 s so the cutoff is a real limit: rv-furthest-at-cutoff
