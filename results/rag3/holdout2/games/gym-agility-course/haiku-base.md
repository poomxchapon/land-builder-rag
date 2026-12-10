## Options

### 1. Checkpoint Dash
- **Genre:** runner
- **Pitch:** Five checkpoints zig-zag across the 10 by 12 m clear zone, ending at a portal. Each pupil walks the route once, and hazard circles send them back to the last checkpoint.
- **Core loop:** Walk to each checkpoint in order, weave around the hazard circles without touching them, step into the portal, and log the time. Best times go on the class leaderboard.
- **Why it fits:** Settles 'fitness' as a steady walking pace over a measured route. The fixed portal gives a clear finish. Checkpoints 1.8 to 6 m apart and the zig-zag keep every leg inside the 8.8 by 10.8 m usable area with 0.6 m clear at each edge.

### 2. Lantern Lane
- **Genre:** runner
- **Pitch:** Four checkpoints sit in one straight lane, about 4.5 m wide, with hazards on either side. The player walks out and back to the portal, which counts as a full turn.
- **Core loop:** Walk the lane out, turn at the end, and walk back to the portal, collecting checkpoint points on the way. The run ends at the 120 s cutoff or at the portal, whichever comes first.
- **Why it fits:** Settles 'run' by changing the goal to points collected in a fixed time, so pupils with different fitness levels can each finish a useful score. The leaderboard would rank points rather than best time, which differs from the creator's wish.

### 3. Steady Walk
- **Genre:** runner
- **Pitch:** The same zig-zag route as Checkpoint Dash, but the score rewards finishing with no hazard returns. The clock runs for 120 s and pupils are encouraged to keep an even walking pace.
- **Core loop:** Walk the route once with the fewest possible hazard returns, reach the portal inside 120 s, and log the time. Pupils compete on clean runs first and on time second.
- **Why it fits:** Breaks the assumption that a fitness race must be a fast race. It asks pupils to control their pace and attention, which suits mixed fitness levels and the safety aim, though it is less competitive.

Ruled out: battle (Battle is a sword fight with enemies and a boss. It does not fit a walking fitness unit, and swinging a sword in a class hall is not the calm, safe activity the creator asked for.); tactics (Tactics is a chess-piece puzzle played by moving pieces on boards, with no walking. It does not meet the fitness aim of the unit.)

## Pick

**Checkpoint Dash.** Checkpoint Dash keeps the creator's main wish: a timed walking course ending at a portal, with best times on a leaderboard. Its zig-zag route fits the usable floor, and the walk stays safe for mixed fitness levels.

Said to the creator: The pupils walk. There is no jumping, climbing or sprinting, and the course uses hazard circles and a route that turns in place of gaps or leaps. Only one headset is available, so the whole class cannot run at once. Each pupil takes a turn of up to 120 s while the others watch from outside the clear zone. The game stops at 120 s, but it cannot be stopped by a whistle, so the teacher must end a turn early if needed. The leaderboard ranks best times as you asked. The floor is 10 by 12 m, and the usable area is about 8.8 by 10.8 m after the 0.6 m edge margin. The design is for Quest mixed reality.

## Prototype decisions

## 1. Look
- Setting: the school sports hall, marked clear zone of 10 by 12 m, seen through the Quest headset with the real room visible and only the floor changed.
- Five checkpoints shown as simple glowing floor rings, numbered in order. Hazard circles are red floor discs. The portal is a tall standing arch at the end of the route.
- Palette: bright, clean colours (blue rings, red hazards, gold portal) that read clearly against a sports hall floor.
- No text on the floor beyond the checkpoint labels.

## 2. Story beats
- Intro card (3 sentences): "The lanterns of the old track have gone out. Five lights must be found in order." "Weave between the danger rings and do not touch them." "Step through the gold arch to finish."
- Checkpoint labels (arrival verbs only):
  - 1: "Find the first lantern."
  - 2: "Reach the second lantern."
  - 3: "Pass the third lantern."
  - 4: "Visit the fourth lantern."
  - 5: "Reach the last lantern."
- Portal label: "Enter the gold arch."

## 3. Flow (about 2 minutes, one runner at a time)
- 0:00 intro card, player stands at the start.
- 0:10 checkpoint 1, straight walk, easy.
- 0:30 first hazard pair beside the route.
- 0:50 checkpoint 3, central, open view.
- 1:10 tight zig-zag with two hazards.
- 1:30 checkpoint 5, the last one.
- 1:45 leg to portal, last walk.
- 2:00 whistle: play stops. A run reaching the portal ends early with the score shown.

Distances are kept within the floor: stops sit inside x -4.4 to 4.4 and z -5.4 to 5.4, with 0.6 m clear at every edge. Spacing between checkpoints is 1.8 to 6 m. Hazards are about 0.6 m radius with at least 0.7 m between a hazard edge and any stop. The walking lane is 1.2 m wide. Longest route about 30 m, so a clean run takes well under a minute at a walking pace, which keeps the leaderboard fair.

## 4. Rules the player reads
- Walk to each lantern in order.
- Touching a red hazard ring sends you back to the last lantern you reached.
- Step through the gold arch to finish.
- The run stops at 2 minutes. The score at that moment counts.
- Only walking: no jumping, no running.

## 5. Scoring
- 100 points per checkpoint reached.
- minus 25 points per hazard hit.
- Bonus at the portal (fixed amount, shown on the last card).
- Leaderboard: best score first. Tie-break: the lower time at the last checkpoint reached wins.
- Whether the winner is decided by score or by checkpoints reached: by score, kept to throughout.

## 6. What happens at the end
- Finishing at the portal: score and time shown, with a short kind line.
- Time-out at 2 minutes: the score reached counts and goes on the leaderboard. Last card: "Good effort. You reached lantern 3. Try the route again next turn."
- Helper walks the pupil out of the zone.
- Key moment (the central open view at checkpoint 3) sits before two thirds of the route so slow pupils also meet it.

## 7. Playtest questions
- Can a pupil of average fitness finish one clean run inside 2 minutes?
- Do pupils keep 0.6 m from the edges and from each other?
- Does the intro card read clearly in under 15 seconds?
- Do checkpoint labels appear for long enough to read on arrival?
- Is the rotation of about 3 minutes per turn enough for a class of 30 in one fitness unit?
- Do watchers give useful observations (where did a pupil turn back?) on the sheet?

Said to the creator: This is a walking course, not a jumping one: pupils walk between checkpoints in order and keep out of the hazard circles. There is no jump, climb or sprint on the headset. The 2-minute whistle stops the game, and the score reached at that moment is what goes on the leaderboard. Five checkpoints fit the 10 by 12 m zone with 0.6 m clear at each edge. Shall I keep the lantern theme, or would you like a different story?

## Build plan

1. Genre: runner. Walking course on the 10 x 12 m clear zone (x -4.4 to 4.4, z -5.4 to 5.4).
2. Turn length: 120 s. Play stops at 120 s; score at that moment counts and goes on the leaderboard.
3. Checkpoints: 5 numbered glowing blue rings, in order, labelled per section 2 of the brief. Spacing 1.8 to 6 m straight-line legs; keep every stop inside the x/z range and at least 0.6 m from each edge.
4. Portal: tall gold arch at the end of the route, label 'Enter the gold arch.' Last leg from checkpoint 5 to portal follows the same spacing; keep it a straight or gently bent walk with no 180-degree turn back.
5. Hazards: 4 red floor discs, radius about 0.6 m. Place them between stops, beside the straight line, never on the start or on a checkpoint. Keep at least 0.7 m between any hazard edge and any stop. Leave the first hazard after checkpoint 1 (the brief's 0:30 pair sits beside the route after checkpoint 2 leg). Two hazards form the tight zig-zag before checkpoint 5. Walking lane 1.2 m wide, so no hazard blocks the whole lane.
6. Start: keep the spawn clear of hazards by at least 1.2 m (hall size).
7. Key moment: checkpoint 3 placed centrally with an open view, before two thirds of the route so slow runners still meet it.
8. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, fixed portal bonus shown on the final card. Leaderboard ranks by score, highest first. Tie-break: lower time at the last checkpoint reached.
9. Winner decided by score, kept consistent everywhere (leaderboard, end card, rules).
10. Hazard touch: returns the runner to the last checkpoint reached, then play continues.
11. Intro card: the 3 sentences from section 2, shown at the start, readable in under 15 s.
12. Checkpoint labels: show for about 2 s on arrival (engine behaviour); use the arrival verbs as written. Do not rely on any longer display.
13. Time-out end card: 'Good effort. You reached lantern 3. Try the route again next turn.' Use the actual lantern reached when this is filled in.
14. Finish card: score and time, short kind line, bonus shown.
15. Route length check: longest route about 30 m, well under a minute at walking pace, so the 120 s turn is longer than a clean run.
16. Play mode: solo, one runner at the controls, group takes turns (30 pupils, about 3 min per turn including rotation).
17. Audio: short built-in tones only on checkpoint arrival; no music or voice.
18. No NPCs, no dialogue, no branching. Story lives only on the intro card and checkpoint labels.
19. Helper walks the pupil out of the zone at end of turn (operational, not in game).

Said to the creator: This is a walking course with checkpoints, hazard discs and a portal, one runner per turn, as you asked. The engine ends the run at the portal or at 120 seconds; the score at that moment counts on the class leaderboard, ranked by score, with ties broken by the lower time at the last checkpoint reached. The 120-second limit is a full turn, so a clean run finishes well before it. Checkpoint labels appear for about 2 seconds on arrival, which the engine sets, so the labels are short arrival lines as in your brief.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Runner genre chosen for a walking fitness course: [rv-wish-jump-climb]; Single headset played in turns with watchers outside the play area: [cs-four-headset-class-rotation]; Watcher roles kept outside the active floor: [pu-edu-class-rotation]; Route coordinates kept inside the runner floor limits and checkpoint spacing: [runner floor limits]; Walking route with turns at each checkpoint, portal at the end: [runner engine rules]; Indoor steady light uses default lighting: [un-default-lighting]

**Prototype:** Walking course, no jump or sprint; hazards and clock replace jumps: rv-wish-jump-climb; Intro card of 3 sentences carries the story; no NPC dialogue: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (find, reach, pass, visit, enter): st-label-safe-verbs; Score counts at time-out; kind last-card line; key moment before two thirds: rv-race-not-finished; Tie-break by lower time at last checkpoint; score decides the winner: rv-furthest-at-cutoff; Clean run kept well under 2 minutes so the leaderboard is fair: rv-furthest-at-cutoff; Rotation of about 3 minute turns with watchers on observation sheet: pu-edu-class-rotation; Checkpoints spaced 1.8 to 6 m and inside the 8.8 by 10.8 m usable area: none; Flow timed at 20-30 s between checkpoints within 2 minutes: pt-flow-runner-2min; Palette and look described as one MR frame with no text on the floor: cs-key-art-ui-text

**Build:** Turn length 120 s, stopped at the whistle, time limit set to the turn length: [cs-time-limit-range]; Five checkpoints at 1.8 to 6 m spacing in a large (10 m usable) zone: [gn-runner-checkpoints-by-size]; Hazards placed between stops beside the line, first one after checkpoint 1, spawn kept clear by 1.2 m: [cs-hazard-on-spawn]; Time-out end card, score at cutoff counts, key moment at checkpoint 3 before two thirds of the route: [rv-race-not-finished]; Clean run well under 120 s so the cutoff does not decide the winner; tie-break by time at last checkpoint; winner by score: [rv-furthest-at-cutoff]; No NPCs, story carried by intro card and checkpoint labels: [cs-npc-dialogue-wish]; Hazard radius 0.6 m, stop-to-hazard gap 0.7 m, lane 1.2 m, stop bounds x and z from engine limits: Engine limits; Labels shown for about 2 s, tones only, no music or voice: Engine limits
