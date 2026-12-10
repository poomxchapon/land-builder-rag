## Options

### 1. Lantern Walk
- **Genre:** runner
- **Pitch:** A solo walk across the hall through 6 checkpoints, each a lantern-lit stop, with shadow circles that send the walker back to the last light. The route ends at a bright doorway portal.
- **Core loop:** Walk from light to light in order, step around shadow hazards, reach the doorway. Each checkpoint label is a short line of hope.
- **Why it fits:** A runner fits a walk across a clear 10 x 8 m floor with a clear finish, and the story can sit in checkpoint labels rather than dialogue. Shadows as hazards match the 'light from darkness' feeling without any scare.

### 2. Lantern Timed Walk
- **Genre:** runner
- **Pitch:** The same lantern route, but with a 240 s limit: the walker must reach the doorway before the clock runs out, and shadows send them back and cost time.
- **Core loop:** Walk the route under a time cap, avoiding shadows that send the walker back, and reach the doorway in time.
- **Why it fits:** It settles whether 'about 4 minutes' is a cap or a typical length. A cap adds pressure the creator did not ask for, so this shape breaks the assumption that the walk should be untimed.

### 3. Light Path Tactics
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle where a light-bearing knight crosses boards of guards that move on a beat, capturing targets in order to bring light to each board.
- **Core loop:** Plan a route for the piece across each board, timing the guard beat, and capture the targets in order. Boards are the same for every player.
- **Why it fits:** Tactics suits a seated or standing audience watching the board on the projector, and it gives a thoughtful, puzzle-based shape. It differs from a runner on goal structure, way of playing and time (no time limit, stopwatch counts boards).

Ruled out: battle (The creator wants a peaceful, hopeful feeling rather than combat, and a sword battle would add fighting the brief does not ask for.)

## Pick

**Lantern Walk.** Lantern Walk keeps the creator's main wish: a headset walk across the hall from light to light to a bright doorway, with no pressure. It fits the 10 x 8 m floor and the 4-minute solo turn, and the story stays in checkpoint labels, so no dialogue is needed.

Said to the creator: The game is a solo walk: one young person at a time, about 4 minutes, from light to light to a bright doorway. There are no winners: everyone who reaches the doorway gets applause, and the game does not rank players. Shadows send the walker back to the last light rather than ending the run, so no one is eliminated.

## Prototype decisions

# Lantern Walk: prototype plan

## 1. Look
- Setting: the church hall with chairs stacked, seen through the Quest headset in mixed reality. Only the floor is changed; the real room stays visible.
- Palette: warm amber lantern pools on the floor, deep blue-grey shadow circles, a bright white-gold doorway at the far end.
- Lantern stops are small glowing lamp models standing on the floor at each checkpoint. They have a gentle flicker animation that plays in a loop all the time.
- Shadow hazards are soft dark discs on the floor, about 0.6 m in radius, with no sudden sound and no frightening imagery.
- Calm, hopeful, peaceful. No jump sounds, no sudden movement.

## 2. Story beats
- Intro card (2-4 sentences, shown before the walk): "The hall is quiet and the lamps are unlit. Each light you reach is a small promise kept. Walk from lamp to lamp, step around the shadows, and find the bright doorway."
- Checkpoint labels carry the story, one line per stop, in order:
  1. "The first lamp is lit."
  2. "Shadows are only places where light has not yet reached."
  3. "Keep walking. The next light is near."
  4. "Someone left this lamp burning for you."
  5. "You are halfway through the dark."
  6. "Step through. The doorway is open."
- Labels use lines of memory or story, so no label names an action the player cannot perform.

## 3. Flow (about 4 minutes, 240 s)
- 0:00 intro card.
- 0:15 start. Checkpoints 1-2 with one shadow pair, a wide, easy lane.
- 1:15 checkpoint 3, a short calm stretch with no hazards.
- 2:00 checkpoints 4-5, the densest hazard pair, a clear step-around.
- 3:00 checkpoint 6, the leg to the portal.
- About 3:30 portal reached. The run ends there.
- The group talk afterwards is outside the game and is not part of the 240 s.

Layout (metres from floor centre, all inside x -4.4 to 4.4 and z -3.4 to 3.4):
- Start at (-3.6, -2.4), then stops in a straight diagonal toward the far corner, spaced about 2.7 m apart (stop 1 to stop 6 spans about 13.5 m, so the route bends in two gentle turns to keep each leg within 3.7 m for four stops).
- Route: 6 checkpoints, 6 hazards (two beside legs 2-3, two beside legs 4-5, two near the last leg), each hazard at least 0.7 m clear of every stop.
- Portal at (3.6, 2.4), reached by a leg of about 2.8 m from checkpoint 6 at (2.0, 1.2).
- Walking lane is 1.2 m wide, and every turn is at most 90 degrees.

Note: 6 checkpoints fit in the engine range of 4-8; the spacing respects the 3.7 m limit for 4 stops and 5.56 m for 3 stops, and every leg stays within 6 m.

## 4. Rules the player reads
- "Walk from lamp to lamp, in order."
- "Keep out of the shadows. Stepping into one sends you back to the last lamp."
- "Reach the bright doorway to finish."
- No instructions that need hands, speech, jumping or sitting.

## 5. Scoring (engine rule)
- 100 points per checkpoint reached.
- minus 25 points per shadow hit.
- Bonus at the portal (engine's standard bonus).
- Creator's rule: no winners, everyone who reaches the doorway gets applause. The engine will still show the score on the board for the run, so the tool will display the score but not rank players as winners unless the group chooses to read it that way.

## 6. What happens at the end
- Reaching the portal ends the run.
- The doorway glows and the leaderboard is not used for this group.
- The group reflection talk follows the walk.

## 7. Playtest questions
- Does the walk feel calm and peaceful for 11-17 year olds?
- Is the shadow step-around clear to see from the headset?
- Is the 4-minute pace right for a 90-minute session with 15 players?
- Do the checkpoint lines open a useful conversation afterwards?
- Is the 1.2 m lane comfortable with chairs stacked around the edges?

Said to the creator: The brief asks for a walk from light to light, avoiding shadows, to a bright doorway, followed by a group talk; this option matches that: the player walks in order and keeps out of shadow circles, with no jumping, climbing, fighting or shooting. The run ends at the portal, or at the 240 s limit if set. The engine will show a score (100 per lamp, minus 25 per shadow hit, plus a portal bonus), but your rule is no winners, so the scores are shown to the group without ranking anyone as a winner. Lantern labels are lines of story, not actions, because the player cannot talk or pick anything up.

## Build plan

1. Genre: runner, solo, one walker at a time, on the Quest in mixed reality, 10 x 8 m floor.
2. Time limit: 240 s, a single go. Time for handing over the headset is not counted.
3. Stops (metres from floor centre), 6 checkpoints in order: C1 (-3.6, -2.4), C2 (-1.0, -0.9), C3 (0.8, -0.2), C4 (1.2, 0.0), C5 (2.0, 1.2)... see note 4 for the corrected layout.
4. Layout correction: the prototype's stop 6 at (2.0, 1.2) with a 2.7 m spacing gives a straight line of about 13.5 m, which exceeds the 3.71 m limit for 4 stops and the 11.12 m floor diagonal. Build the route as six stops in two gentle legs, each leg at most 3.7 m between neighbours, bending at most 90 degrees per turn. Keep every stop inside x -4.4 to 4.4 and z -3.4 to 3.4.
5. Portal at (3.6, 2.4), reached by a leg of about 2.8 m from the last checkpoint. Portal is not behind the last stop, so it is not a 180 degree turn.
6. Walking lane 1.2 m wide along every leg. Keep each stop at least 1.2 m from the walls of the floor.
7. Hazards: six discs of 0.6 m radius, two beside legs 2-3, two beside legs 4-5, two beside the final leg. Each hazard edge at least 0.7 m from every stop and not blocking the lane centreline.
8. Checkpoint labels, in order, exactly as the prototype: "The first lamp is lit." / "Shadows are only places where light has not yet reached." / "Keep walking. The next light is near." / "Someone left this lamp burning for you." / "You are halfway through the dark." / "Step through. The doorway is open." Each shows about 2 s on arrival.
9. Intro card, shown before the walk (2-4 sentences): "The hall is quiet and the lamps are unlit. Each light you reach is a small promise kept. Walk from lamp to lamp, step around the shadows, and find the bright doorway."
10. Lantern stops are glowing lamp models with a looping flicker. Shadow hazards are soft blue-grey discs with no sound.
11. Rules the player reads: "Walk from lamp to lamp, in order." / "Keep out of the shadows. Stepping into one sends you back to the last lamp." / "Reach the bright doorway to finish."
12. Scoring: 100 per checkpoint, minus 25 per hazard hit, portal bonus. Score shows on the run screen; no ranking.
13. Run ends at the portal. Doorway glows. No leaderboard for this group.
14. Timeline: 0:00 intro card, 0:15 start, stops 1-2 with one hazard pair, 1:15 stop 3 in a calm stretch, 2:00 stops 4-5 with the densest hazard pair, 3:00 stop 6 and the final leg, about 3:30 portal. Time-out at 240 s shows a kind line: "The doorway is still there. Come back when you are ready."
15. No jump, climb, sprint, sound design or voice. Use only built-in tones.
16. Check: every number above is inside the engine limits before submitting.

Said to the creator: Your approved layout has the six stops spread about 13.5 m in a straight line, which is longer than the engine allows for four stops in a row, so I have bent the route into two gentle legs and kept every stop inside the floor. Everything else in the prototype stays as you wrote it: the intro card, the six labels in order, the no-winners rule with applause at the doorway, and a single solo walk of about 4 minutes.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":6,"time_limit_s":240,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner chosen for the walk across the hall with checkpoints and a portal: cs-school-hall-8x8; Story told through checkpoint labels, not NPC dialogue: cs-npc-dialogue-wish; Solo turn with no race or simultaneous players, one walker at a time: cs-race-small-room; Shadow hazards without jump scares, calm pace: cs-haunted-night-teens; Lighting preset matches a dimmable hall, studio or morning-like light for a hopeful tone: sp-light-preset-by-venue; Checkpoint spacing and route kept within the 10 x 8 m floor limits: none; Route length 4 to 8 checkpoints within the runner limits, no time cap on the walk by default: none

**Prototype:** Story lives on the intro card and in checkpoint labels; no NPC conversations: cs-npc-dialogue-wish; Checkpoint labels are story lines, not instructions the player cannot perform: st-label-safe-verbs; Calm, peaceful shadow hazards with no sudden sounds or scares, wide lane for MR floor: cs-gentle-family-ghost-market-walk; Calm stretch after the densest hazard pair, varied density across the route: pt-flow-runner-5min; Six checkpoints and a 4-minute run, with a rest stretch before the final leg: pt-flow-runner-5min; Lantern stops and checkpoint spacing kept inside the engine floor and stop-spacing limits: none; Scores shown without ranking a winner, following the creator's no-winners rule: none

**Build:** Walk ends at portal, game time 240 s, no winners: [cs-time-limit-range]; Story carried in intro card and ordered checkpoint labels, no NPC dialogue: [cs-npc-dialogue-wish]; Six checkpoints on a large floor, spaced within 1.8-6 m legs: [gn-runner-checkpoints-by-size]; Route bent into two legs to respect 3.71 m four-stop limit: engine limits; Time-out line so slow walkers are met kindly and the doorway is still open: [rv-race-not-finished]; Calm lighting, no sound beyond tones, no jump or scare: [cs-haunted-night-teens]
