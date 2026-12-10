## Options

### 1. Glide Route: Studio Crossing
- **Genre:** runner
- **Pitch:** Dancers walk a short ordered route across the 9 by 6 m floor, stopping at labelled checkpoints such as 'Pass left of the pulse' and 'Turn on the diagonal', with hazard circles that send them back a few stops. The portal ends the run.
- **Core loop:** Read the next checkpoint label, plan a clean curved pathway around the hazard circles, walk it at a flowing pace, and reach the portal before the 120 s turn ends.
- **Why it fits:** The brief asks for pathways and spacing across the floor, and a runner's ordered stops with avoidable hazard circles teach exactly that. The 120 s cutoff matches the turn length, and a single walker fits the one-at-a-time turn structure. Settles 'travel between points' by making the route a fixed ordered sequence.

### 2. Weave Sprint: Timed Lines
- **Genre:** tactics
- **Pitch:** Dancers plan lines on 6 by 8 boards, moving a knight, bishop, rook or queen to capture targets in order while guards step on a beat. Every board is the same for every dancer, so their lines can be compared.
- **Core loop:** Study the board, choose a path through the guard gaps, capture the targets, and move on, with each hit adding 5 s to the clock.
- **Why it fits:** It explores spacing and pathways from a different angle, and the shared boards let dancers compare how they threaded the same pattern. Settles 'avoid zones' by turning them into guard movement that has to be read. Requires at least 3 by 3 m of floor. This option breaks the brief's walking assumption: it is played seated at a board in the headset rather than moving across the studio, so it is here to test whether the floor-walking idea is the best fit.

### 3. Dancer Chapter Duel
- **Genre:** battle
- **Pitch:** Dancers move with the sword in short chapters against grunts and archers that approach from the edges, closing with a crowned boss at the end.
- **Core loop:** Move through the floor, time sword hits around the enemies' approach, and clear each chapter before the boss.
- **Why it fits:** It has a strong timed rhythm and a clear goal, but it leans on combat, which is far from the brief's graceful pathway idea. Included to show how the space would be used if the brief were read as a combat game. Settles 'the zones are like dancers' by making them into moving enemies.

Ruled out: battle (Sword combat does not match the flowing, graceful pathway goal; it is kept only as the test option.)

## Pick

**Glide Route: Studio Crossing.** The runner is the only option that keeps the walking, floor-crossing and graceful pathway the teacher described, and it finishes within the 120 s turn. Its ordered checkpoints also make spacing a visible decision.

Said to the creator: The engine gives no winner or ranking by time in a runner, so the game will show each dancer's time at the end, and you can compare them yourself, rather than ranking them automatically. The route is also limited to 3 to 6 checkpoints on this floor, so the paths will be short and simple.

## Prototype decisions

## 1. Look
- Studio floor as the play surface, real mirrors and ceiling stay visible (only the floor changes).
- Soft, calm palette on the floor: pale wood tones with thin coloured route lines, hazard circles drawn as slow-pulsing soft-coloured discs that read as moving dancers.
- No fantasy skybox, no fog. Scenery is limited to a few low floor-standing markers.

## 2. Story beats
- Intro card (2-4 sentences): the studio is alive after hours, dancers trace the paths others have left on the floor, and each pass must be made with care to keep the flow going.
- Checkpoint labels carry the story and the pathway lesson, for example "Pass left of the pulse", "Turn on the diagonal", "Let the circle breathe", "Reach the mirror's edge". Labels are read on arrival only, so they use arrival verbs (reach, pass, cross, visit).

## 3. Flow (120 s turn, 5 checkpoints, route fits the 9 x 6 m floor)
Route stops (metres from centre): start at (-3.0, -1.8) at the mirror-side edge.
- CP1 (-1.5, -1.5), 1.6 m leg, easy straight. Label: "Reach the first mark."
- CP2 (0.0, -0.5), 1.8 m leg, first hazard pair at (-0.7, -1.0) and (0.7, 0.0) with 0.4 m clearance.
- CP3 (1.5, 1.2), 2.0 m leg, best view toward the mirrors. Label: "Turn on the diagonal."
- CP4 (0.0, 1.8), 1.8 m leg, tight zig-zag hazard at (0.8, 1.5).
- CP5 (-2.0, 1.0), 2.2 m leg. Label: "Pass left of the pulse."
- Portal (-3.0, 0.0) to the left wall, 1.2 m leg from CP5 that changes direction, counted as a turn.

Timing, roughly: 0:00 intro card, 0:10 CP1, 0:30 first hazard pair, 0:50 CP3, 1:20 zig-zag, 1:40 CP5, 1:50 portal and score. Each leg is walked at a slow flowing pace, well under a minute of walking in total, so the rest of the turn is spent in the route choice and looking around.

## 4. Rules the player reads
- Walk to the checkpoints in order. Stay out of the dancer circles.
- Touching a circle sends you back two stops.
- The run ends at the portal, or when the 120 s turn ends.

## 5. Scoring
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit.
- Plus a portal bonus when reached.
- Score at time-out counts. The leaderboard shows each dancer's time to compare for fun; there is no winner.

## 6. Ending
- Portal screen shows the score and the time taken.
- Time-out screen: kind words about how far the dancer got, and the helper walks them out. The best moment (CP3 with the diagonal view) is before the last third of the route.

## 7. Playtest questions
- Did dancers choose curved paths or straight ones?
- Did the pulse labels read clearly on arrival?
- Was 120 s enough for a full crossing, or did it feel too short for the music?
- Did the hazard circles feel like dancers to weave around?
- Did dancers keep clear of the mirror wall and of each other?

## Layout check
- Every stop sits inside x -3.9 to 3.9 and z -2.4 to 2.4 with the 0.6 m edge kept clear.
- All legs are 1.2 to 4 m apart; the longest is 2.2 m, so the 1.2 m lane fits.
- Hazards are 0.45 m radius with at least 0.4 m to any stop.

Said to the creator: This is a walking runner, not a dance-jump game: dancers walk between ordered checkpoints and keep out of hazard circles, with no jumping or fighting. The run ends at the portal or at 120 s. The brief asked for no winner and times to compare, so the leaderboard shows each dancer's time and score with no winner; the score at time-out counts. The floor limits fix the route to a fixed set of stops on the 9 x 6 m floor, and the route stays inside the 0.6 m edge.

## Build plan

1. Genre: runner, solo, one walker at a time, PC keyboard or Quest mixed reality on the studio floor.
2. Floor: x -3.9 to 3.9 m, z -2.4 to 2.4 m, 0.6 m edge kept clear. Mirror wall is real and stays visible; only the floor is drawn.
3. Time limit: 120 s per turn (timeLimit 120). Turn ends at 120 s and play stops. Score at time-out counts.
4. Checkpoints (5), in order, all inside the floor limits: start (-3.0, -1.8); CP1 (-1.5, -1.5) leg 1.6 m; CP2 (0.0, -0.5) leg 1.8 m; CP3 (1.5, 1.2) leg 2.0 m; CP4 (0.0, 1.8) leg 1.8 m; CP5 (-2.0, 1.0) leg 2.2 m; portal (-3.0, 0.0) leg 1.2 m with a direction change, counted as a turn. All legs are between 1.2 and 4 m.
5. Checkpoint labels, shown about 2 s on arrival, with the tone: CP1 "Reach the first mark."; CP2 no label needed beyond a neutral pass label such as "Pass the first pair."; CP3 "Turn on the diagonal."; CP4 "Let the circle breathe."; CP5 "Pass left of the pulse."; portal "Reach the mirror's edge." Labels use arrival verbs only.
6. Hazards (3 circles, 0.45 m radius, at least 0.4 m clear of every stop): pair at (-0.7, -1.0) and (0.7, 0.0) between CP1 and CP2 region; tight zig-zag at (0.8, 1.5) near CP4. Each hazard touch sends the walker back two stops and costs 25 points. Hazards are drawn as slow-pulsing soft-coloured discs.
7. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, plus portal bonus on arrival. Leaderboard shows each dancer's time and score for comparison; no winner is declared.
8. Intro card, 2 to 4 sentences: the studio is alive after hours, dancers trace the paths others have left on the floor, and each pass must be made with care to keep the flow going.
9. Ending screens: portal screen shows score and time. Time-out screen gives kind words on how far the dancer got, and the helper walks them out.
10. Visuals: pale wood floor, thin coloured route lines, no skybox, no fog, a few low floor-standing markers only.
11. Audio: built-in short tones only. No music, no voice.
12. No NPC dialogue: the story lives on the intro card and checkpoint labels; any scenery figure is a still model beside a checkpoint.
13. Key moment: the diagonal view at CP3 sits before the last third of the route so slower players still reach it.

Said to the creator: This is a walking course, not a jump, climb or fight game: dancers walk the ordered route and keep out of the circles. The game will show the score and each dancer's time on the leaderboard, with no winner, as you asked. The 120 s turn is the time limit, and a dancer who runs out of time still sees their score and kind words. The engine plays only short tones, so there is no music in the game itself; playing your own music in the room will be needed for the flow you described.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":3,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Runner with ordered checkpoints and hazard circles on the 9 by 6 m floor: [cs-vague-space-game]; Route stops and hazard spacing kept inside the floor's x and z range: engine limit: runner on this floor; 120 s turn with stopwatch-style time shown at the end: brief fact: one attempt lasts 120 s; Checkpoint labels carry the story and instructions, no NPC talk: [cs-npc-dialogue-wish]; Tactics option with shared boards for comparing lines: [th-single-headset-short-race]; Default studio light for a bright studio with steady light: [un-default-lighting]

**Prototype:** Walking runner with ordered checkpoints and hazard circles: none; Real mirrors and ceiling stay visible; floor-only change, no skybox or fog: pt-ka-mr-no-fake-walls; Story on intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs like reach, pass, turn: st-label-safe-verbs; Time-out screen gives kind words, score counts, key moment before last third: rv-race-not-finished; Single walker, one cell on the floor, no shared lanes: rv-own-cell-per-racer; Five stops, about 20 s apart, fits 120 s turn: pt-flow-runner-2min; Stop coordinates and leg spacing kept inside engine floor and spacing limits: none; Score is 100 per checkpoint minus 25 per hazard, time-out counts, no winner: none

**Build:** Runner genre, solo, one walker at a time: none; Time limit set to 120 s as the length of one turn: cs-time-limit-range; Five checkpoints plus portal within the medium-floor count and spacing: gn-runner-checkpoints-by-size; Story carried by intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Time-out ending with score counted, kind words and helper walk-out; key moment placed before last third: rv-race-not-finished; Score at time-out counts; no winner declared, leaderboard shows times: rv-furthest-at-cutoff; Hazard and stop spacing follows the 0.4 m clearance and 0.45 m radius engine limits: none; No audio design beyond built-in tones: none
