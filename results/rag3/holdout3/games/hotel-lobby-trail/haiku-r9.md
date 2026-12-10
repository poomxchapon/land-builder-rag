## Options

### 1. Hotel Secret Door Runner
- **Genre:** runner
- **Pitch:** Children walk a short ordered route across the 10 by 7 m ballroom floor, touching labelled clue checkpoints in story order while hazard circles send them back, ending at a portal that is the secret door.
- **Core loop:** Walk to the next clue checkpoint, read its label, dodge hazard circles, reach the portal before the 240 s stop.
- **Why it fits:** A runner suits a walking floor game with a clear finish and an easy stop mid-turn. Checkpoint labels carry the clues, so no dialogue is needed. Ordered checkpoints match the 'follow clues from point to point' wish.

### 2. Clue Trail Timed Course
- **Genre:** runner
- **Pitch:** The same route, but the portal is placed at the far end so the full 240 s cap is the only clock, and the leaderboard ranks by first finish time. A second route variant uses a longer leg with a single turn.
- **Core loop:** Walk the route, follow labels, avoid hazards, and aim for the fastest time to the secret door.
- **Why it fits:** It settles the unclear word 'winner' by time alone, matching the weekly leaderboard by best time. It differs from option one in how the route is shaped and in the time pressure.

### 3. Treasure Capture Tactics Trail
- **Genre:** tactics
- **Pitch:** Children solve a chess-piece puzzle on 6 by 8 boards to capture targets in order, with guards moving on a beat. Played on the floor in mixed reality with a 3 by 3 m minimum.
- **Core loop:** Move the player piece to capture each target in order while avoiding guards on a 3 to 3.5 s beat.
- **Why it fits:** It tests a non-walking shape. It is ruled partly out by the floor's age and movement needs, so it stays here only as the breaking assumption.

Ruled out: battle (A sword battle with one fixed boss and melee combat does not match a clue-following walk to a secret door, and the creator's brief describes walking, not swinging.)

## Pick

**Hotel Secret Door Runner.** The runner fits a walking floor game that children can stop mid-turn at 8:30pm, and checkpoint labels deliver the clue story. The route can be built within the floor limits and the 240 s attempt cap, and it fits the ages 6 to 12 the creator described.

Said to the creator: The headset is a Quest, and Meta sets a minimum account age of 10 (it can differ by country), with an adult supervising. Your players are 6 to 12, so children under 10 need either a supervising adult on the headset account or a PC version played with the keyboard. Please confirm which you want. The winner will be ranked by best time on the leaderboard, as you asked, and the 240 second attempt cap ends play at each turn.

## Prototype decisions

## 1. Look
- Setting: the 10 by 7 m hotel ballroom parquet, seen through a Quest headset in mixed reality with the real room visible; only the floor is changed.
- Palette: warm, friendly tones (soft gold, cream, teal). Bright, even light, as in the daytime room.
- Scenery: a few friendly, still models beside the route (a lantern, a bookshelf, a painted door). No scares, no void floor.
- Hazard circles: flat, soft-coloured rings on the floor (about 0.6 m radius), clearly spaced from the walking lane.
- The secret door at the portal is a warm, inviting archway.

## 2. Story beats (the order of checkpoint labels carries the story)
Intro card (2 to 4 sentences): "The hotel has a secret door nobody has opened in years. Follow the clues across the ballroom to find it. Watch out for the sleepy traps on the way."

Checkpoint labels, in order (each is a line of story or an arrival verb, never a hand action):
1. "Find the first clue beside the lantern."
2. "Reach the painted bookshelf."
3. "Cross the old rug to see the dusty map." (key moment, placed before the last third so slow players meet it)
4. "Visit the window where the moon shines in."
5. "Pass the candle that was never lit."
6. "Enter the corridor of portraits."

Portal: the secret door opens. Final card: a short, kind line about the secret door.

## 3. Flow with times
- 0:00 intro card (about 10 s).
- 0:10 checkpoints 1 to 2: teach that hazard circles send the player back.
- 1:00 checkpoint 3: the story turn and the key moment (the dusty map).
- 2:00 checkpoints 4 to 5: denser hazards, then a calm stretch.
- 3:00 checkpoint 6 and the walk to the portal.
- 3:30 portal: secret door opens, score and time bonus.
- 3:45 leaderboard.
- 4:00 stop (240 s), regardless of progress.

## 4. Rules the player reads
- Walk to each checkpoint in the order shown. Touch a checkpoint to read its clue.
- Keep out of the hazard circles: touching one sends you back.
- Reach the secret door before time runs out.
- Time is 4 minutes. If time runs out, your score counts.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard hit.
- Time bonus at the portal.
- Leaderboard ranks by best time for a finished run (the creator's rule: first name and room number, best time wins). Runs cut off at 240 s rank by checkpoints reached, then by score; ties break on the time at the last checkpoint reached.

## 6. What happens at the end
- Finishing: the secret door opens, the score and time show, the child joins the leaderboard.
- Time-out: the last card says how far they got in kind words ("You found four clues, the secret door is close!"). The helper walks them out.
- Parents collect at 8:30pm; a stop mid-turn is always possible.

## 7. Playtest questions
- Can a 6-year-old read the labels in about 2 seconds?
- Is the clean-run time longer than one 4-minute turn? (Check against the route length.)
- Do the hazard circles feel fair from the child's walking view?
- Does the key moment land before the last third?
- Is the time-out card kind and clear?
- Does a helper know how to walk a child out mid-turn?

## Route check
Stops are placed inside the walking area (x -4.4 to 4.4 m, z -2.9 to 2.9 m) with 0.6 m clear at each edge. Spacing between stops is 1.8 to 6 m, and the route fits the 10.54 m diagonal limit. Hazard circles keep 0.7 m clear from every stop.

Said to the creator: This is a walking course, so the child walks between checkpoints and keeps out of hazard circles; no jumping, climbing or fighting. The game takes 6 clue checkpoints and 4 hazard circles in a 240 s turn. A finished run ends at the secret door; a turn cut off at 240 s still counts its score and checkpoints reached, so the leaderboard works for children who do not finish. The engine scores +100 per checkpoint and -25 per hazard hit, so a child who reaches more checkpoints can still score lower after many hits; the leaderboard ranks by best time for finished runs and by checkpoints reached, then score, for cut-off runs. The engine has no sound beyond short tones, so the story is carried by the labels and the intro card.

## Build plan

1. Genre: runner, solo, one walking player at a time, on the 10 x 7 m ballroom floor in Quest mixed reality.
2. Time limit: 240 s, set as the turn limit; play stops at 240 s regardless of progress. A runner with a turn limit is allowed; no match-length limit is used.
3. Checkpoints: 6 ordered checkpoints (plan units = 6), in the storyboard order: (1) lantern clue, (2) painted bookshelf, (3) old rug and dusty map (key moment), (4) window with moon, (5) unlit candle, (6) corridor of portraits. Each label is shown on arrival for about 2 s, with +100 and a short tone.
4. Placement: all 6 stops inside x -4.4 to 4.4 m, z -2.9 to 2.9 m, with 0.6 m clear at each edge; no stop in a corner. Consecutive spacing between 1.8 and 6 m in straight-line distance, and the full route fits within the 10.54 m diagonal. Coordinates to be fixed by the builder and checked against these bounds.
5. Portal: placed after checkpoint 6, its leg counted as part of the route and keeping the 1.8 to 6 m spacing; if the leg turns, it counts as a turn in the timing. Portal is a warm archway (visual only).
6. Hazards: 4 flat soft-coloured rings, about 0.6 m radius, each keeping at least 0.7 m between its edge and any stop and clear of the 1.2 m walking lane. Hazard hit: -25 points and the player returns to the last checkpoint reached.
7. Scenery: lantern, bookshelf, painted door, window, candle, portrait models as still, non-interactive props beside the route; animations, if any, loop continuously.
8. Intro card (2 to 4 sentences, about 10 s) and final card (short kind line about the secret door) as specified in the approved prototype.
9. Time-out card: kind line stating the checkpoints reached, e.g. "You found four clues, the secret door is close!"; helper walks the child out.
10. Scoring: +100 per checkpoint, -25 per hazard hit, time bonus at portal. Leaderboard ranks finished runs by best time; runs cut off at 240 s rank by checkpoints reached, then by score, then by time at the last checkpoint reached.
11. Flow timing: intro 0:00; checkpoints 1 to 2 by 0:10; checkpoint 3 near 1:00 (before the last third); checkpoints 4 to 5 near 2:00; checkpoint 6 and portal by 3:30; leaderboard 3:45; stop at 4:00.
12. Playtest checks: label legibility at about 2 s, clean-run time versus one 240 s turn, hazard fairness from walking view, key moment before the last third, time-out card wording, helper walk-out procedure.
13. Audio: none designed; only the built-in short tones are used.

Said to the creator: The game is built as a runner with 6 ordered clue checkpoints, 4 hazard rings and a portal secret door, all within the ballroom floor limits. Each turn is 4 minutes and play stops at 4:00, so a parent collection at 8:30pm can always be handled mid-turn. Runs cut off at the time limit are ranked by checkpoints reached, then score, then time at the last checkpoint; the weekly leaderboard for finished runs still ranks by best time as you asked. The labels are story lines shown on arrival, and there are no voices or music, only short built-in tones.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":240,"turn_limit_s":240,"players_at_once":1}

**Options:** Chose a runner with ordered checkpoints as the clue trail.: cs-inventory-wish; Used checkpoint labels to carry the clue text instead of NPC conversations.: cs-npc-dialogue-wish; Kept the route inside the 10 by 7 m floor limits and the 240 s attempt cap.: none; Flagged the Quest minimum age of 10 for players under 10.: sp-quest-minimum-age-10; Chose the leaderboard by best time for the winner rule.: none; Used short solo turns for a kids' club with rotating players.: sp-make-one-headset-party-queues-part

**Prototype:** Walking course, runner genre, no jumps or fighting: none; Time-out rule: score and checkpoints reached count, kind last card, helper walks child out: rv-race-not-finished; Key moment (dusty map) placed at checkpoint 3, before the last third of the route: rv-race-not-finished; Checkpoint labels use arrival verbs (find, reach, cross, visit, pass, enter) and story lines: st-label-safe-verbs; Story told on intro card and in the order of checkpoint labels; no NPC dialogue: cs-npc-dialogue-wish; Tie-break by time at last checkpoint; cut-off ranking by checkpoints reached then score: rv-furthest-at-cutoff; Calm stretch after the denser hazards before the portal: pt-flow-runner-5min; Gentle, no-scare look with a friendly, still scenery and a warm palette for children aged 6 to 12: cs-make-each-checkpoint-a-bedtime-story; Single player, one walking at once, friends wait outside the floor: pu-single-headset-birthday-race; Runner limits: 6 checkpoints inside the floor bounds, 1.8 to 6 m spacing, hazards 0.6 m radius with 0.7 m clear, 240 s stop: none

**Build:** Runner genre, solo, one walking player, 240 s turn limit: [cs-time-limit-range]; Story told through an intro card and ordered checkpoint labels, no NPC dialogue: [cs-npc-dialogue-wish]; Six ordered checkpoints as the collection, scored +100 each: [cs-inventory-wish]; Six checkpoints placed for a 10 x 7 m floor, spaced 1.8 to 6 m: [gn-runner-checkpoints-by-size]; Key moment (dusty map) placed at checkpoint 3, before the last third; kind time-out card; score at cut-off counts: [rv-race-not-finished]; Route kept short enough for a clean run to be longer than one turn; tie-break by time at last checkpoint; ranking by checkpoints then score is stated: [rv-furthest-at-cutoff]; Stops within the walking area with 0.6 m edge margin; hazards 0.7 m from stops, 0.6 m radius; 1.2 m lane; portal leg counted as route: engine limits; Scenery loops only; no audio design beyond built-in tones: engine limits
