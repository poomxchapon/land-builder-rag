## Options

### 1. Hop-Hunt Route
- **Genre:** runner
- **Pitch:** Children walk a short ordered route across the ballroom floor, touching labelled checkpoints such as 'Find the brass clue' and 'Open the velvet curtain', ending at a secret door portal. Hazard circles on the floor send them back to the last checkpoint.
- **Core loop:** Read the next label, walk to the checkpoint while steering around hazard circles, earn points, repeat until the secret door.
- **Why it fits:** A runner needs only walking, which suits 5 to 10 children on a 10 by 7 m floor. Four minutes is enough for a 4 to 8 checkpoint route, and the score and stopwatch show a best time for the weekly leaderboard. Checkpoint labels carry the clues, so no dialogue is needed.

### 2. Lantern Relay Chase
- **Genre:** runner
- **Pitch:** A longer relay-style route where the child carries the story through checkpoint labels in a fixed order, with one hidden turn near the end that doubles back toward the portal. Staff can watch the route from the edge.
- **Core loop:** Follow the clue order through the route, dodge the hazard circles, and reach the portal before the four-minute turn ends.
- **Why it fits:** It tests the same time and route limits as option one but uses a turn-back leg to change the walking pattern, so players must track direction rather than just follow a straight line. A four-minute cutoff keeps the turns fast for a club rotation.

### 3. Treasure Capture Board
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 by 8 board where the child's piece captures treasure targets in order while guards move on a beat. Each board is shared, so children can compare their boards cleared and times.
- **Core loop:** Plan a safe capture path for the piece, avoiding guards that step every 3 to 3.5 seconds, then move to the next board.
- **Why it fits:** It offers a different way of playing, with no walking and a stopwatch-free board count, which gives a second kind of challenge. It needs at least 3 by 3 m of floor, which the ballroom has, but it is less physically active for a club of young children.

Ruled out: battle (The creator wants walking clues and traps on a floor, and a battle has a sword controller with one fixed boss, which does not match a clue hunt for young children.)

## Pick

**Hop-Hunt Route.** The runner suits a kids' club on a walking floor. It uses the four-minute turn, a short ordered route and hazard circles that are easy to explain, and it gives a clear leaderboard time. Option two shares the same genre, so it was not a distinct choice, and tactics would not suit young walkers as well.

Said to the creator: The leaderboard will rank by fastest completion time, since the runner has a stopwatch and a checkpoint score but no separate winner rule. Quest mixed reality requires users to be aged 10 or over with an adult supervising, so children under 10 need a PC version or to watch and cheer. Each turn is 240 seconds and play stops at that point, so staff can end a turn mid-route when parents collect.

## Prototype decisions

# Hop-Hunt Route: prototype

## Look
- Ballroom parquet is the floor. Each checkpoint is a brass-coloured scenery model (a clue marker) on a low plinth, with a soft ring of light on the floor.
- Hazard circles are flat, dim red rings on the parquet, about 0.6 m radius, clearly separate from the clue markers.
- Palette: warm brass, cream, deep red for hazards. Bright, friendly light; no dark rooms, no scares.
- Theme: a friendly treasure hunt through a hotel. The secret door is a velvet-curtain portal at the end.

## Story beats (intro card, 2-4 sentences)
"The hotel's secret door has been hidden since the ballroom was built. Follow the clues in order and avoid the red rings, which will send you back. Reach the velvet curtain and the door will open."

Checkpoint labels carry the story in order, for example:
1. Find the brass clue (opening, teaches walking to a label)
2. Reach the silver candlestick
3. Pass the striped rug
4. Visit the old piano (story turn: a line of memory about the hotel)
5. Cross the mirror lane
6. Find the jade key
7. Open the velvet curtain (label names an arrival, the player walks to it; see wording rule below)

Label wording uses arrival verbs only (find, reach, pass, visit, cross). No pick up, open-with-key or talk verbs. The final label reads "Reach the velvet curtain" so it stays true on arrival.

## Flow with times (240 s cap)
- 0:00 to 0:20: intro card, players step onto the floor.
- 0:20 to 1:10: checkpoints 1 to 2 with no hazards, teaching the walk and the tone.
- 1:10 to 2:00: checkpoints 3 to 4, first hazard circles appear near the route, one per leg at most.
- 2:00 to 3:00: checkpoints 5 to 6, denser hazards, the hardest stretch. The key moment (the mirror lane story beat) falls before the final third.
- 3:00 to 3:40: checkpoint 7 and the portal.
- 3:40 to 4:00: portal score, time bonus, leaderboard card.

Route: 7 checkpoints, 1.8 to 6 m apart in a straight line, all kept inside x -4.4 to 4.4 and z -2.9 to 2.9, with 0.6 m clear at each edge. The leg to the portal follows the same spacing. Each leg is kept to the 3.51 m or 5.27 m limits for 4 or 3 stops in a line, so the route uses bends only where the floor allows.

Total route length is about 30 m, so a clean run takes well under one minute at a slow walk. This is short, so the clean-run time does not exceed one turn. Players are expected to take several retries within 240 s.

## Rules the player reads
- Walk to each checkpoint in the order shown. Only the next label counts.
- Stay out of the red rings. Touching one sends you back to the last checkpoint you reached.
- Each checkpoint gives points and a short tone.
- Your turn lasts 4 minutes. When the time is up, the run ends where you are.
- Only walking is needed. No jumping, climbing or running.

## Scoring
- +100 per checkpoint reached.
- -25 per hazard hit.
- Portal bonus added at the end (the engine's standard bonus).
- The leaderboard shows the engine score and the time taken.

## What happens at the end
- Reaching the portal: the velvet curtain opens, the score and time show, the card is added to the weekly leaderboard by first name and room number.
- Time runs out before the portal: the score reached counts and shows on the leaderboard. The last card says, kindly, how far the player got, for example "You found 5 clues. The secret door is waiting for your next visit!" Staff walk the player out.
- Best time among completed runs wins the weekly free ice cream sundae. Among runs that did not finish, the highest score decides.

## Playtest questions
1. Can a 6-year-old reach checkpoint 4 within the first two minutes on average?
2. Is the hazard density in checkpoints 5 and 6 hard but not frustrating?
3. Do children understand that the red rings send them back, without help?
4. Does the time-out card feel kind when a child is still mid-route?
5. Can staff stop a turn mid-run quickly at 8:30 pm?
6. Does the leaderboard tie-break (completed time first, then score) feel fair to parents?

Said to the creator: The design is a walking runner, as you asked: children follow ordered clue labels across the ballroom and avoid red hazard rings, with a secret-door portal at the end. The run ends after 4 minutes; a run that is still going at that point counts the score reached and is shown on the leaderboard. Best time among finished runs wins the sundae. Since a run can be cut off, I decided the tie-break: among finished runs, the faster time wins; among unfinished runs, the higher score wins. The floor limits the route to about 30 m, so the best player can finish well within one turn, which is fine for a walk-only game.

## Build plan

1. Genre: runner, walking only, solo, one walker at a time, PC keyboard or Quest mixed reality on the ballroom floor.
2. Floor: x -4.4 to 4.4, z -2.9 to 2.9 (metres from centre), 0.6 m kept clear at each edge.
3. Checkpoints: 7 clue markers (plan.units = 7), labelled in story order: 1 'Find the brass clue', 2 'Reach the silver candlestick', 3 'Pass the striped rug', 4 'Visit the old piano', 5 'Cross the mirror lane', 6 'Find the jade key', 7 'Open the velvet curtain' (label text kept to arrival verbs; final label reads 'Reach the velvet curtain' on screen, per prototype).
4. Spacing: each leg 1.8 to 6 m straight line; 3-stop straight runs at most 5.27 m apart, 4-stop runs at most 3.51 m. Place stops so the whole route and the leg to the portal stay inside the floor box with 0.6 m edge clearance, and use bends only where the floor allows. Verify each distance from coordinates before writing.
5. Portal: velvet-curtain portal placed after checkpoint 7 on the same spacing rule; it ends the run.
6. Hazards: plan.hazards = 6 red circles, radius about 0.6 m, with at least 0.7 m between any hazard edge and any stop. No hazard on the first two legs. One per leg at most on legs 3 to 4 (about 1:10 to 2:00). Denser on legs 5 and 6 (about 2:00 to 3:00), the hardest stretch, still leaving a walkable lane of 1.2 m.
7. Hazard effect: touching a ring sends the player back to the last checkpoint reached; -25 score per hit.
8. Scoring: +100 per checkpoint reached, -25 per hazard hit, engine portal bonus added at the portal.
9. Time limit: plan.time_limit_s = 240, one clock per run, cut off at 240 s. plan.turn_limit_s = null (one go is the whole play, cut off by the clock). Staff can stop the run at any moment.
10. Ending at portal: velvet curtain opens, score and time shown, card added to the weekly leaderboard by first name and room number.
11. Ending at time-out: run ends where the player is; score reached counts and shows on the leaderboard; final card reads kindly, e.g. 'You found 5 clues. The secret door is waiting for your next visit!' (count = checkpoints reached). Staff walk the player out.
12. Leaderboard ranking: completed runs ranked by best time first, then score as tie-break; among runs that did not finish, highest score decides.
13. Intro card: 2 to 4 sentences from the approved prototype, shown for the first 20 s.
14. Key moment (mirror lane, checkpoint 5) falls before the final third of the route, roughly 2:00 to 3:00, so slower players still meet it.
15. Look: parquet floor, brass clue-marker models on low plinths with soft light rings, dim red hazard rings, cream and warm brass palette, bright friendly light, no scares. Scenery models have no looping animations that matter to play.
16. No NPCs, no dialogue, no choices, no branching, no jumping, climbing or running. All sound is the built-in short tone on checkpoint arrival.
17. Playtest checks to build in: time to checkpoint 4 for a 6-year-old, hazard difficulty in legs 5 and 6, clarity of the red-ring rule, kindness of the time-out card, ease of mid-turn stop at 8:30 pm, fairness of the leaderboard tie-break.

Said to the creator: This is a walking course, so the floor is the game. The clock is 4 minutes per child and the run is cut off at 240 seconds, with a kind time-out card and the score counting for the leaderboard. The clean run is well under a minute, so most children will use the time on retries, and the best time among completed runs wins the sundae. Staff can stop a run at any moment.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":7,"hazards":6,"time_limit_s":240,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose runner genre for walking clue route on ballroom floor: cs-inventory-wish; Used checkpoint labels to carry clues and story, no NPC dialogue: cs-npc-dialogue-wish; Route stays inside 10 by 7 m floor with 4 to 8 checkpoints and hazards under 12: none; Four-minute solo turns with a stop option for 8:30pm pickup: sp-make-one-headset-party-queues-part; Quest minimum age of 10 raised and PC or watcher role offered: sp-quest-minimum-age-10; Spectators plan: leaderboard and finish portal placed on audience side: un-impossible-inventory-crafting

**Prototype:** Checkpoint labels use arrival verbs (find, reach, pass, visit, cross) so nothing asks for a hand action.: st-label-safe-verbs; Clues and story are carried by labels in story order; no NPC dialogue.: cs-npc-dialogue-wish; Key moment placed before the last third of the route so slow players meet it.: rv-race-not-finished; Kind time-out card and score-at-time-out counts on the leaderboard.: rv-race-not-finished; Checkpoints form the collection in fixed story order with points per checkpoint.: cs-inventory-wish; Gentle pacing: no hazards at the start, denser hazards later, calm stretch before the portal.: pt-flow-runner-5min; Tie-break and winner rule stated: time for finished runs, score for unfinished runs.: rv-furthest-at-cutoff; Floor-fitted route with 7 checkpoints and 6 hazards within the spacing and edge limits.: none; Single player at the controls, one run per turn, solo mode.: none

**Build:** Checkpoint count 7 on a 10 by 7 m floor, spacing within 1.8 to 6 m and the 3- and 4-stop straight-line limits: gn-runner-checkpoints-by-size; engine limits; Time limit 240 s, one run per turn, turn_limit_s null: cs-time-limit-range; Checkpoint labels carry the story and clues, intro card as the only story text, no NPCs: cs-npc-dialogue-wish; Checkpoint labels as the ordered collection (clues), +100 per checkpoint as the count: cs-inventory-wish; Time-out card, score counts on leaderboard, staff walk child out, key moment before the last third: rv-race-not-finished; Clean run well under the 240 s turn so a run can be cut off; ties broken by time then score, and the score decides among unfinished runs: rv-furthest-at-cutoff
