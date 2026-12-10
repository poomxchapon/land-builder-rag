## Options

### 1. The Garden Walk to the Glowing Door
- **Genre:** runner
- **Pitch:** A slow stroll through a sunny garden on the lounge TV. Each stop is a pretty sight to greet, such as the rose arch, the pond and the bird table, and the path ends at a glowing doorway.
- **Core loop:** Walk with the keys to 8 checkpoints in order, each 5 m apart, and read the friendly label at each one. One soft red ring sits on the path. Stepping in just sends the player back a little. Then the walk continues to the portal. Time limit: none. Lighting: morning. Hazards: 1.
- **Why it fits:** It settles 'gentle path' as a plain walk with scenery labels and no clock. It is the one shape where residents press keys themselves and everyone else can watch the screen. Each checkpoint gives a small +100 moment for the carer to cheer, and the portal is the clap moment. Solo play with a carer beside the player, as chosen.

### 2. The Quiet Chess Garden
- **Genre:** tactics
- **Pitch:** Three small garden boards. The player moves one piece to capture 2 or 3 treasures in order. Nothing chases them.
- **Core loop:** Click a square to move the piece and capture each target in order. Each board adds a target or a table that blocks lines. There are 0 guards on every board, so nothing moves while the player thinks.
- **Why it fits:** It settles 'gentle' as a thinking game with no pressure from moving pieces. It suits residents who like puzzles and a carer who talks the moves through. It uses the mouse, not the arrow keys, so it misses the wish to press arrow keys.

### 3. The Butterfly Net Day (assumption test)
- **Genre:** battle
- **Pitch:** Instead of a walk, the player gathers glowing butterflies in a meadow while a few slow grunts wander in. At the end a crowned boss waits.
- **Core loop:** Move with W A S D and aim with the mouse. Collect 6 butterflies in chapter 1 with 2 slow grunts about, then 8 in chapter 2, then face the boss. Enemy speed 0.6. No game time limit.
- **Why it fits:** It tests whether 'gentle' can still include action, and it settles 'happy ending' as a boss victory. A fixed boss, health that can run out and a sword fight risk the distress about losing, and it needs mouse aiming. It is here to test the assumption, not to be picked.

## Pick

**The Garden Walk to the Glowing Door.** It is the only option that matches every part of the brief: keys, a large screen, no timer, very few hazards and a glowing doorway to end on. A calm runner tour is also the gentlest shape, and it gives watchers a clear finish to clap for.

Said to the creator: I picked the garden walk. Two limits to know: hazards are fixed red rings, not slow movers, so I set just 1 and placed it where a step back feels mild. The score shows a small penalty when someone steps into it, and I cannot hide that. Sound is only short built-in tones, with no music.

## Prototype decisions

1. **Look.** Storybook low-poly garden in morning light, with soft pastel colours and gentle painterly gradients. The path is a straight, wide line, so the next stop is always in view and there are no zig-zags. Scenery is sparse and slowly animated where the models allow it (birds, a turning windmill). The portal is a warm, glowing doorway at the far end. Big, high-contrast labels suit a lounge TV.
2. **Story beats.** A slow garden walk. Each of 8 stops greets one pretty sight, and the glowing door waits at the end.
3. **Checkpoint labels (in order, 5 m apart).** 1 Greet the garden gate. 2 See the rose arch. 3 Visit the sweet peas. 4 Pass the sunny bench. 5 See the pond and its lilies. 6 Greet the bird table. 7 Cross the little wooden bridge. 8 Enter the lavender path. Then the glowing doorway. Every label uses a verb that happens just by arriving, so nothing is promised that the player cannot do.
4. **Flow with times.** The route is 9 legs of 5 m, so 45 m. At the fixed walking speed of 2.4 m/s that is about 19 s of pure walking. Each label stays about 2 s, and carer chat and cheering stretch a session to a few minutes. There is no timer, and the game waits for a tea break. The one soft red ring sits on the path between stops 5 and 6, in plain view well ahead.
5. **Rules the player reads.** Use the arrow keys to stroll to each stop in order. Step around the soft red ring if you like. If you step in, you are simply walked back a little and can carry on. Nothing runs out.
6. **Scoring.** +100 at each stop, so the score counts the lovely things seen. A ring step is -25, and the doorway gives +300 plus a small bonus. The carer can simply cheer the stops and ignore the number.
7. **End.** Reaching the glowing doorway ends the walk with the clap moment. Nothing can end a go early, and a ring step never ends it. Friends watch on the TV.
8. **Playtest questions.** Do residents slow down and look at the scenery on the second half? Does a ring step cause any upset or just a smile? Does the carer need to explain the keys more than once? Ask each person for a 1 to 5 calm rating afterwards. Do not judge by speed or score.

Said to the creator: Two things the engine decides. Walking speed is fixed at 2.4 m/s and cannot be slowed, so the 8 stops at 5 m apart are about 19 s of walking, with the 2 s labels and your residents' chat making the real visit longer. Also, a ring step is shown as -25 points and the doorway adds a small bonus even with no clock; I cannot hide the score, so the carer can just ignore it and cheer the stops.

## Build plan

1. Genre: runner on PC, solo, 1 player at once, a carer sits beside the player.
2. plan: units 8, hazards 1, time_limit_s null, turn_limit_s null, players_at_once 1.
3. Route: a straight, wide path with no turns. 9 legs of 5 m (start to stop 1, then stop to stop, then stop 8 to the portal), 45 m in total. Walking speed is fixed at 2.4 m/s, so a clean walk is about 19 s.
4. Checkpoints in order, 5 m apart, +100 each: 1 Greet the garden gate. 2 See the rose arch. 3 Visit the sweet peas. 4 Pass the sunny bench. 5 See the pond and its lilies. 6 Greet the bird table. 7 Cross the little wooden bridge. 8 Enter the lavender path. Every verb happens just by arriving. The label stays about 2 s.
5. Hazard: 1 soft red circle, radius 0.8 m, at 27.5 m (midway between stops 5 and 6), placed slightly to one side of the path centre so it can be stepped around. It is in plain view from stop 5. A step in it sends the player back a little, costs -25, and never ends the walk.
6. Portal: a warm glowing doorway 5 m after stop 8. Reaching it ends the walk with the clap moment. The engine gives +300 plus a time bonus.
7. Time limit: none. Nothing runs out and nothing ends a go early. The game waits for a tea break.
8. Look: storybook low-poly garden, morning lighting, soft pastel colours. Sparse scenery with animated models where available (birds, a turning windmill). No void floor, no dense props, no flashing. Big high-contrast labels for the lounge TV.
9. Rules the player reads (4 lines): Use the keyboard keys to stroll to each stop in order. Each stop you greet gives +100. Step around the soft red ring if you like. If you step in you are walked back a little, and you carry on.
10. Score shown plainly. No stars, coins or combos. The carer can cheer the stops and ignore the number.
11. Playtest: ask for a 1 to 5 calm rating from each person. Watch whether they slow down in the second half and whether the ring step causes a smile or upset. Do not judge by speed or score.

Said to the creator: 1. The engine gives the finish a time bonus, so the doorway will show +300 plus a small bonus for speed. There is still no timer or clock on screen, nothing ends a go, and the carer can ignore that number. 2. On PC the engine walks with the keyboard keys (W A S D by its own rule), so please check that the arrow keys move the player before the session. The on-screen rules just say 'the keyboard keys' so they stay true either way.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":8,"hazards":1,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick a runner with time limit null, morning lighting, and 1 hazard: gn-runner-calm-tour; Easy, low-stakes play with no leaderboard or race: th-mda-submission; Three options that differ on genre, goal structure and kind of play, with a deliberate assumption-breaking battle option: rv-options-list-more-than-you-keep; Tactics option with 0 guards and 2 to 3 targets, using thinking for difficulty: gn-tactics-hard-without-fast-beat; Each checkpoint label is a garden sight, with +100 as the small reward: cs-inventory-wish; 8 checkpoints at 5 m spacing, one hazard, no time limit, solo play: Engine limits: runner, solo, no time limit; PC version suits seated residents, with a carer beside them: sp-seated-alternative; Keep wins and finishes easy to see for watchers on the lounge TV: th-walk-in-casual-play-needs-instant

**Prototype:** No time limit, null clock, game waits for tea break: [gn-runner-calm-tour]; One gentle red ring, one hazard only: [st-feel-submission-words]; Straight wide path with long sightlines instead of a loop for unsteady walkers: [pu-calm-tour-route]; Labels use arrival verbs (greet, see, visit, pass, cross, enter): [st-label-safe-verbs]; Score of +100 per stop serves as the collection count, no bag or HUD rows: [cs-inventory-wish]; Storybook low-poly pastel look with morning lighting: [pt-style-storybook]; Playtest by calm rating and slowing on second half, not speed or score: [pu-measure-calm]; 8 checkpoints at 5 m, 45 m route, about 19 s of walking at 2.4 m/s: Engine limit: runner on PC spacing and speed; Score numbers stated honestly: -25 per ring step, +300 plus bonus at portal: Engine limit: runner score

**Build:** Runner on PC, 8 checkpoints 5 m apart, 1 hazard of 0.8 m radius, 45 m route, 2.4 m/s: engine-limit-runner-pc; One gentle hazard, no time limit, morning light, scenery labels, no void floor: gn-runner-calm-tour; Straight wide path with the next stop always in view, sparse animated scenery: pu-calm-tour-route; Labels use arrival verbs only (greet, see, visit, pass, cross, enter): st-label-safe-verbs; Score +100 per stop, -25 ring step, +300 plus time bonus at the doorway; 4 short rules matching it: gn-runner-scoring; Keyboard walking worded generically, with a note to the creator to check arrow keys: gn-runner-pc; Stops act as the things collected, with the score as the count and no extra HUD: cs-inventory-wish
