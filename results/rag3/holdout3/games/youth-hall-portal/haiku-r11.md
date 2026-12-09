## Options

### 1. Lantern Walk
- **Genre:** runner
- **Pitch:** A solo walk across the hall floor through 6 checkpoints, each marked by a light the player walks toward. Hazard circles are shadow pools that send the player back to the last light. The route ends at a bright doorway portal.
- **Core loop:** Walk toward the next light, step around shadow pools, reach the doorway. Each checkpoint label is a short line of hope, such as 'Follow the warm light'.
- **Why it fits:** A walking course in the 10 x 8 m floor fits the headset journey and the 4-minute solo turn, with no winners and a doorway where everyone who arrives gets applause. The spacing stays within the 1.8 to 6 m rule and the 3-stop or 4-stop limits.

### 2. Dawn Path Time Trial
- **Genre:** runner
- **Pitch:** The same light-and-shadow walk, but with a 240 s course clock that the player can finish or run out of. Times are posted to a leaderboard so the group can compare.
- **Core loop:** Walk the same route, avoid shadows, reach the doorway before the clock runs out.
- **Why it fits:** It gives a clear time cutoff, but it breaks the creator's wish for no winners and adds pressure the brief did not ask for.

### 3. Light Keeper Puzzle
- **Genre:** tactics
- **Pitch:** A chess-piece board where a light-bearing piece must reach targets in order while guards move on a beat. Players clear boards one by one and the clock counts every board.
- **Core loop:** Plan the route of the light piece across the board, capture each target, avoid guards, reach the final square.
- **Why it fits:** It is a different way of playing with others, since a friend can call hints, but it moves away from walking across the hall and makes the session about speed and ranking.

Ruled out: battle (The creator wants a peaceful journey and not a fight, so a sword battle does not match the hopeful, thoughtful feeling asked for.)

## Pick

**Lantern Walk.** Lantern Walk matches the creator's wish for a headset journey across the hall with light, shadow and a bright doorway. It is a solo turn of about 4 minutes with no clock and no ranking, which keeps the no-winners rule and suits a youth group discussion afterwards.

Said to the creator: The engine places the course with no time limit and no ranking, so the game will not decide a winner; everyone who reaches the doorway is celebrated, as you asked. Shadows will send players back to the last light rather than end the run, and the walk is set for the 10 x 8 m floor with a clear 1.2 m lane.

## Prototype decisions

## Lantern Walk: prototype decisions

1. **Look:** A calm, dim hall with soft warm lights as checkpoints and cool blue-grey shadow pools on the floor. Peaceful, not scary. No spooky neon or fright lighting. [cs-haunted-night-teens] (inverted: no scares)
2. **Story beats:** The intro card (2-4 sentences) sets the journey from darkness into light. Each checkpoint label is a short line of hope, arriving in order: 'Follow the warm light', 'Step gently past the shadows', 'Keep walking toward the glow', 'Rest in the quiet light', 'Almost there, keep your eyes forward', 'Enter the bright doorway'. [cs-npc-dialogue-wish] [cs-make-each-checkpoint-a-bedtime-story]
3. **Flow (about 240 s, one solo walk):** intro card -> checkpoint 1 on an open easy path (no hazards nearby) -> checkpoints 2 and 3 with hazard pairs teaching the shadow pools -> a calm stretch with a clear lane, no hazards, before the last part [pt-flow-runner-5min] -> checkpoints 4 to 6 with denser shadow pools -> portal. Each stage asks for a new choice around the pools.
4. **Rules the player reads:** Walk toward each light in order. Stepping into a shadow pool sends you back to the last light. The walk ends at the bright doorway. Nothing else is needed.
5. **Scoring:** 100 per checkpoint, minus 25 per shadow hit, plus a bonus at the portal. The score is shown only to the group, not as a winner.
6. **End:** Everyone who reaches the doorway is applauded. There is no leaderboard and no winner. The group talk follows the session.
7. **Layout:** Route kept within the 10 x 8 m floor (x -4.4 to 4.4, z -3.4 to 3.4), 0.6 m clear at every edge, 1.2 m walking lane, 0.7 m between a hazard edge and any stop. Stop spacing 1.8 to 6 m in a straight line, with six checkpoints plus the portal leg.
8. **Playtest questions:** Is the walk calm enough to feel peaceful? Do the labels land as hope? Is the rest stretch long enough? Can a youth without a helper reach the doorway in about 4 minutes?

Said to the creator: This is a walking course where the player walks between checkpoints in order and keeps out of shadow pools (no jumping, climbing, fighting or shooting). The run ends at the bright doorway. The engine's score is 100 per checkpoint minus 25 per shadow hit plus a bonus at the portal; it shows this score on the screen, but the applause for reaching the doorway stays the only way anyone is recognised. The 4-minute time limit is set as the end of one run, so a player who has not reached the doorway by then is stopped there. The floor limits keep stops at least 0.6 m from every edge, so the route fits the 10 x 8 m hall with stops in a straight line.

## Build plan

1. Genre: runner, solo, one walker at a time, headset mixed reality on Quest, floor x -4.4 to 4.4 m and z -3.4 to 3.4 m.
2. Intro card: 2-4 sentences moving from darkness into light, peaceful tone, no scares [cs-npc-dialogue-wish].
3. Checkpoints: 6 stops, in the order 'Follow the warm light', 'Step gently past the shadows', 'Keep walking toward the glow', 'Rest in the quiet light', 'Almost there, keep your eyes forward', 'Enter the bright doorway' (the last label sits on the portal leg). Each checkpoint is a warm light, no NPC models or dialogue [cs-npc-dialogue-wish].
4. Route: one straight line of stops, each 1.8 to 6 m from the next, kept within the floor and 0.6 m clear of every edge. Portal leg follows the same spacing. Keep the route within the 1.2 m walking lane [gn-runner-checkpoints-by-size].
5. Spawn clear by 1.2 m in a hall; first hazard placed only after checkpoint 2 [cs-hazard-on-spawn].
6. Hazards: 8 shadow pools, circles about 0.6 m radius, placed beside the straight line between stops, with at least 0.7 m between each hazard edge and any stop. Pairs at checkpoints 2 and 3 teach the pools; a clear calm stretch with no hazards sits before checkpoints 4 to 6, which then get denser pools [cs-hazard-on-spawn].
7. Each stage asks for a new choice around the pools; no stage repeats the one before it.
8. Time limit: 240 s, one solo walk. A go is cut off at 240 s; the score counts at cutoff. Plan time_limit_s = 240 and turn_limit_s = null [cs-time-limit-range].
9. Scoring as approved: 100 per checkpoint, minus 25 per shadow hit, plus bonus at portal. Score is shown to the group only. No leaderboard, no winner [rv-race-not-finished].
10. Time-out ending: a player cut off before the doorway gets a kind last card naming how far they got, and the helper walks them out. The key moment (the calm stretch and the doorway) sits by two thirds of the route [rv-race-not-finished].
11. Ending: everyone who reaches the doorway gets applause, with a bright portal and no winner.
12. Plan values: units 6, hazards 8, time_limit_s 240, turn_limit_s null, players_at_once 1.

Said to the creator: This is built as a solo walk toward lights, stepping around shadow pools, ending at a bright doorway, as you asked. The engine's own rule is that a shadow hit sends the walker back to the last light and takes 25 points off, and the score is shown only to the group with no winner. A run is cut off at 240 seconds; anyone not at the doorway by then gets a kind closing line and is walked out.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":8,"time_limit_s":240,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking course with light checkpoints and shadow hazards as the genre: cs-npc-dialogue-wish; Story told through checkpoint labels rather than characters: cs-npc-dialogue-wish; Solo turn with one walking player at a time on the hall floor: cs-race-small-room; Calm lighting preset for a hall with dimmable lights: sp-light-preset-by-venue; No jump scares; shadows return the player gently to the last light: cs-haunted-night-teens; Four-minute course time with no time limit on the walk: none; Route checkpoints kept within the 1.8 to 6 m spacing and stop-count limits of the floor: none

**Prototype:** Peaceful look with soft warm lights and cool shadow pools, no scare lighting: cs-haunted-night-teens; No NPCs; story carried by intro card and checkpoint labels: cs-npc-dialogue-wish; Each checkpoint is a story line in a sequence: cs-make-each-checkpoint-a-bedtime-story; Calm stretch with no hazards before the final section: pt-flow-runner-5min; Checkpoint labels use arrival verbs or story lines the player can perform: st-label-safe-verbs; Route fits the 10 x 8 m floor with 0.6 m edge margin and 1.2 m lane: engine limits; Solo play, one walking at once, applause at the doorway instead of a winner: creator brief; Four-minute clock ends a run: facts of brief

**Build:** Solo walk, one at a time, headset in the hall: none; Intro card with no NPC talk, labels carry the story: cs-npc-dialogue-wish; Route spacing 1.8 to 6 m within the floor and 6 checkpoints: gn-runner-checkpoints-by-size; Spawn kept clear, first hazard after checkpoint 2: cs-hazard-on-spawn; 8 hazard pools beside the line, 0.7 m gap to stops: cs-hazard-on-spawn; Time limit 240 s, turn_limit null: cs-time-limit-range; Score at cutoff counts, kind time-out line, key moment before two thirds: rv-race-not-finished
