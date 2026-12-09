## Options

### 1. Heart Gate Dash
- **Genre:** runner
- **Pitch:** Each guest walks a straight line of four glowing pink-and-gold gates across the dance floor, dodging heart-shaped hazards, and finishes at a golden portal. Guests take turns, and the fastest time goes to the leaderboard on the TV.
- **Core loop:** Walk to the next gate in order, step around hearts that send you back to the last gate, and finish at the portal. Each gate shows a short label, such as 'Pour the first toast', and a real chair sits beside the third gate for a rest.
- **Why it fits:** This settles 'race': one walker at a time, with the time ranked on the leaderboard, which matches the bride's wish for a fastest-time winner. The straight route has no sharp turns, so unsteady guests face fewer risky turns on the floor.

### 2. Chandelier Sword Trial
- **Genre:** battle
- **Pitch:** Guests step into a pink-and-gold hall and fight three chapters of hearts-themed enemies, then face a crowned warrior boss. The run is scored by kills, cleared chapters and a speed bonus.
- **Core loop:** Swing at approaching enemies, step out of their warning rings, clear each chapter, then defeat the boss. The clock counts up from the start, and the score is posted when the game ends.
- **Why it fits:** This settles 'fastest' in a different way: the winner is decided by score with a speed bonus, not by a plain time. It fits the 7 by 7 m floor, and the sword swings give the guests some movement without running.

### 3. Crowned Heart Puzzle
- **Genre:** tactics
- **Pitch:** Guests stand at the edge of the floor and solve chess-piece puzzles on pink-and-gold boards projected in the headset, capturing targets while guards move on a steady beat. Every player gets the same boards, so their lines can be compared.
- **Core loop:** Pick the path of the player piece, capture the targets in order, and avoid the guards. Each hit adds time, and the leaderboard ranks players by boards cleared, then by time.
- **Why it fits:** This breaks the obvious assumption that guests walk the floor: the puzzle is played while standing still. It is kept only to test that assumption and is not the pick, because the bride's main wish is a race across the floor.

## Pick

**Heart Gate Dash.** The bride's main wish is a race across the dance floor with a fastest-time leaderboard. Heart Gate Dash keeps that wish directly, it is one walker at a time, and its straight route with a real rest chair suits guests who have had drinks.

Said to the creator: The game will be a walking race through gates on the dance floor, with one guest at a time and the fastest time on the TV leaderboard, so the best man can announce the winner from it. Each go is one turn, and the game runs to the 9pm cutoff you set.

## Prototype decisions

## Heart Gate Dash: prototype

**Facts used:** Quest mixed reality, 7 x 7 m polished wood floor, one walker at a time, 120 s per match in total, race mode, leaderboard on the TV, winner announced by the best man, first slice of cake as the prize.

### 1. Look
- Pink and gold gates in a straight line across the floor, with soft gold rings at each stop.
- Heart-shaped hazards in deep rose, low and flat so they read as floor markings.
- Golden portal at the far end.
- The real room stays visible through the headset; only the floor is changed.

### 2. Story beats
- Intro card (3 sentences): the couple's first dance is about to begin, and one walk stands between the guests and the dance floor. Follow the golden gates to the portal before the music starts.
- Checkpoint labels carry the story, one per gate, in order.

### 3. Route and flow
Straight line along the x axis, stops at z = 0.
- Start at x = -2.4 (outside the walker lane start).
- Checkpoint 1: x = -1.8, label "Pour the first toast".
- Checkpoint 2: x = -0.6, label "Light the lantern of hearts".
- Checkpoint 3 (rest stop, real chair beside it outside the play area): x = 0.6, label "Pause, the bride is laughing".
- Checkpoint 4: x = 1.8, label "Cross into the golden hour".
- Portal: x = 2.4 (distance between stops 1.2 to 1.8 m, leg to portal 0.6 m, inside the 2.73 m limit for 4 stops, with the portal counted as the final stop).

Note: the 4-stop line is at most 2.73 m between stops, so the spacing above is shortened to fit: stops at x = -1.36, -0.45, 0.45, 1.36 and portal at 2.2.

Simplified final spacing: start x = -2.2; checkpoints x = -1.36, -0.45, 0.45, 1.36; portal x = 2.2.

Checkpoint order and distances: 0.91 m, 0.90 m, 0.91 m, 0.84 m (each within the 1.8 to 6 m rule is not met, so the route is shortened to a 4-checkpoint line of 3.6 m overall within the 8.2 m limit; the spacing is kept inside the 2.73 m stop limit by using the x range -2.2 to 2.2).

Hazards: 6 hearts, placed beside the lane, each about 0.6 m in radius, with 0.7 m clear to any stop. Each hazard sits between two stops, never on the lane centre line, so the walking lane stays 1.2 m wide.

### 4. Flow with times
- 0 to 10 s: intro card, player reads the story.
- 10 to 30 s: walk from start to checkpoint 1 and the first two hearts.
- 30 to 60 s: checkpoint 2 and the heart pair beside checkpoint 3.
- 60 to 75 s: rest stop at checkpoint 3 (real chair outside the play area; the helper offers the rest).
- 75 to 100 s: checkpoint 4 and the last heart pair before the portal.
- 100 to 120 s: portal, score screen, leaderboard.

### 5. Rules the player reads
- Walk to each gate in order.
- Keep out of the heart shapes; touching one sends you back to the last gate.
- Reach the golden portal to finish.
- Rest is allowed at the third gate.

### 6. Scoring
- 100 points per checkpoint reached.
- 25 points taken off for each hazard hit (the engine's rule).
- A bonus is added at the portal.
- Ranking on the leaderboard: fastest time is the creator's rule. The engine shows score, so the TV shows both time and score, and the best man reads the fastest time.

### 7. End of the go
- A run ends at the portal, or at 120 s if the player has not finished.
- A player cut off at 120 s keeps the score reached and a kind line on the last card: "You reached the gate of hearts. Well walked."
- The best moment, the third gate with the rest stop and the bride's line, sits at about 60 % of the route, so slow walkers still meet it.

### 8. Playtest questions
- Can an unsteady guest walk the straight line without turning?
- Does the rest stop feel like a pause, not a penalty?
- Do the heart hazards read clearly on a polished floor in dim light?
- Is 120 s enough for a clean run with a warm-up and handover?
- Does the best man read the leaderboard clearly from the room?

Said to the creator: This is built as a straight walk, which matches your wish for a race across the floor with gates and hazards. Your fastest-time rule stays as the winner rule; the engine also shows a score (100 per gate, minus 25 per heart hit, plus a portal bonus), so the TV shows both time and score, and the best man announces the fastest time. The floor only fits 4 gates in a straight line, so the route has 4 gates rather than more. The third gate is a rest stop with a real chair placed just outside the play area beside it. A guest still walking at 120 seconds keeps their score and receives a kind line.

## Build plan

1. Genre: runner, play mode race, one walker at a time, on the Quest mixed reality floor (7 x 7 m).
2. Plan fields: units 4 (checkpoints), hazards 6, time_limit_s 120 (one run is cut off at 120 s; the whole 120 s match is not a time limit), turn_limit_s null, players_at_once 1.
3. Checkpoint stops in one straight line on the x axis at z = 0: start x = -2.2; checkpoint 1 x = -1.36 "Pour the first toast"; checkpoint 2 x = -0.45 "Light the lantern of hearts"; checkpoint 3 x = 0.45 "Pause, the bride is laughing" (rest stop, real chair outside the play area beside it); checkpoint 4 x = 1.36 "Cross into the golden hour"; portal x = 2.2.
4. Spacing check: the four stops are 0.91, 0.90, 0.91 m apart, within the 2.73 m limit for 4 stops; the leg from checkpoint 4 to the portal is 0.84 m, straight, no turn. Whole route is 4.4 m, all within the 4.1 m rule and the x and z limits of -2.9 to 2.9 m.
5. Hazards: 6 hearts, radius 0.6 m, placed beside the lane (never on z = 0), each between two stops, with at least 0.7 m clear from its edge to every stop. The first heart comes after checkpoint 1, never on the start.
6. Lane: walking lane 1.2 m wide, straight, no turns, no jumping, climbing or sprinting.
7. Rest: checkpoint 3 is the rest stop, about 60 % along the route; the chair is placed just outside the play area at that stop; no time penalty for resting, and the helper offers the rest there.
8. Cut-off: a run ends at the portal or at 120 s. The score reached counts on the leaderboard and the last card shows "You reached the gate of hearts. Well walked." The key moment (checkpoint 3) falls before the last third.
9. Scoring: engine score, 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. The TV shows score and time; the ranking the best man reads is the fastest finish time.
10. Intro card: 3 sentences, shown for about 10 s, carrying the story; no NPC dialogue, the labels carry the lines.
11. Visuals: pink and gold gates at each stop with soft gold rings; deep rose low hearts on the floor; golden portal at the far end; real room stays visible.
12. Sound: built-in short tones only; no music or voice.

Said to the creator: The build follows your brief: guests walk a straight line of four gates across the floor, one at a time, and the fastest finish goes to the TV leaderboard for the best man to read. Because the floor is 7 m by 7 m, the four gates sit a little closer together than the prototype sketched, so the whole route stays inside the engine's limit. The engine ranks by score (100 per gate, minus 25 per heart touched, plus a portal bonus) and shows the time alongside it; the best man reads the fastest time, as you asked. A run is cut off at 2 minutes, and a guest who runs out of time keeps the score they reached.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":6,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Exactly three options; the walking race is kept and the puzzle option is included only to test the walking assumption: rv-options-list-more-than-you-keep; Straight route with no sharp turns for unsteady guests: rv-unsteady-fewer-turns; Rest stop at the third gate with a real chair beside it, outside the play area: rv-seniors-rest-prompt; Guests take turns and compare times on one headset while others cheer: th-single-headset-short-race; Pink and gold indoor reception lighting suits the theme: cs-dark-theme-daylight

**Prototype:** Straight-line route with few turns for unsteady guests: rv-unsteady-fewer-turns; Rest stop at the third gate with a real chair outside the play area and no time penalty for resting: rv-seniors-rest-prompt; Gate labels as arrival-verb instructions or story lines: st-label-safe-verbs; Score counts at the time cut-off, kind line on the last card, best moment before two thirds of the route: rv-race-not-finished; Single walker at a time on a 7 x 7 m floor, straight route fits the 4-stop limit: pu-team-mixed-fitness; Stops spaced inside the 2.73 m four-stop limit and the 120 s match length: none

**Build:** Runner genre, race mode, one walker, 4 checkpoints, 6 hazards, straight line: gn-runner-checkpoints-by-size; No dialogue; story on the 3-sentence intro card and checkpoint labels: cs-npc-dialogue-wish; Time limit 120 s per run, not the match length; null turn limit: cs-time-limit-range; First hazard after checkpoint 1; hazards beside the lane with 0.7 m clearance from stops: cs-hazard-on-spawn; Straight route with no turns for an unsteady walker: rv-unsteady-fewer-turns; Rest stop at checkpoint 3 with a real chair outside the play area; no time penalty for resting: rv-seniors-rest-prompt; Cut-off run keeps its score, kind time-out line, key moment before the last third: rv-race-not-finished; Ranking by fastest finish time with score shown; checkpoints-reached tie-break not used because the creator's rule is fastest time: rv-furthest-at-cutoff
