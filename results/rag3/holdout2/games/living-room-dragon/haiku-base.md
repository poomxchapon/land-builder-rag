## Options

### 1. Dragon's Gate Walk
- **Genre:** runner
- **Pitch:** Maya and Leo take turns walking a short loop of 3 to 4 storybook checkpoints in the living room, each label a 2 to 4 word dragon clue, ending at a friendly dragon-egg portal that faces the sofa.
- **Core loop:** Walk to checkpoint 1, read its label, reach the next stop in order; avoid one or two small hazard circles that send you back; reach the portal. Compare times on the leaderboard.
- **Why it fits:** Fits the 3 x 3 m floor safely with no beast or tight battle space, suits ages 6 and 8 with bright friendly theme, and gives a fair turn structure with a clear finish.

### 2. Dragon Egg Battle Trial
- **Genre:** battle
- **Pitch:** Leo and Maya sword-fight a few grunts and shields across one chapter, then a single crowned boss arrives as the finale.
- **Core loop:** Clear grunts and shields with sword combos, survive to the boss, and land enough clean hits to bring it down.
- **Why it fits:** Matches the dragon-fight pitch directly, but the floor is only about 2 m of fighting area and the boss is fixed, so the dragon fight cannot be the central mechanic for a 6-year-old.

### 3. Dragon Puzzle Boards
- **Genre:** tactics
- **Pitch:** Three to four boards where the knight captures targets in order while slow guards move on a beat, with at most one guard on the early boards.
- **Core loop:** Plan a route for the player piece to capture each target, avoid guards and tables, then move on to the next board.
- **Why it fits:** Gives Maya and Leo a turn-based puzzle that compares fairly, but the 3.5 s guard beat and small squares on this floor make it a seated-friendly option rather than the dragon fight they asked for.

Ruled out: battle (Beasts are not allowed on this floor and the fighting area is about 2 m across; the creator's main wish for sword fights and a big dragon at the end cannot be built well here.)

## Pick

**Dragon's Gate Walk.** Runner is the only genre that fits this 3 x 3.5 m floor safely at the 6-year-old's level, and its short timed turns and leaderboard match the fairness and sibling rivalry the family needs. The dragon fight the creator asked for cannot be built at this size with a boss fight that is fun for both children.

Said to the creator: The floor is about 3 x 3.5 m, which is too small for a real sword-fight dragon battle, so I chose a walking dragon-egg trail with a friendly portal instead, which keeps the turns fair and the scares low. The chapter fights and big dragon from your pitch are not in this option.

## Prototype decisions

# Dragon's Gate Walk: prototype (runner, solo turns)

## Look
1. Seen through the Quest headset in the real living room, with the sofa at the back and the room lights left warm. Only the floor changes: a soft storybook path with three glowing stepping stones, a round friendly dragon egg with a gold glow as the gate, and small orange ember circles that are warm, not scary.
2. Palette: warm gold, mint green and soft blue on a cream floor. No dark corners, no roar, no shadows that loom.
3. The dragon egg faces the sofa, so the parent watching on the TV and the child walking can both see the gate.

## Story beats (labels shown for about 2 s on arrival)
1. Start on the mat at the back left of the route. No intro card: the first thing the player sees is the first stone.
2. Stone 1, label 'Find the warm stone': the egg is warm and something is waiting.
3. Stone 2, label 'Reach the dragon's nest': the story turns here, two thirds of the way along the route.
4. Stone 3, label 'Cross the ember bridge': the last hazard before the gate.
5. Portal, the dragon egg: the run ends and the egg glows.

## Floor layout (metres from centre, inside x -0.9 to 0.9 and z -1.15 to 1.15)
- Start: (-0.7, -0.4), not a stop.
- Stone 1: (-0.7, -0.9). Leg 0.5 m from start.
- Stone 2: (0.7, -0.9). Leg 1.4 m from stone 1.
- Stone 3: (0.7, 0.4). Leg 1.3 m from stone 2.
- Gate (portal): (-0.5, 0.4). Leg 1.2 m from stone 3.
- Turns: three 90-degree turns (at stone 1, stone 2, stone 3), all inside the 1.2 m lane.
- Hazard A: ember circle at (0.0, -0.9), on the stone 1 to stone 2 leg. Gap to each stone edge 0.35 m.
- Hazard B: ember circle at (0.7, -0.25), on the stone 2 to stone 3 leg. Gap to each stone edge 0.30 m.
- Three stones, not four: the usable floor is about 1.8 by 2.3 m, and four stones cannot keep the hazards 0.3 m clear.

## Flow with times (0.5 m/s walk, the slow end of the assumed range)
- 0:00 turn starts, player on the mat.
- 0:01 stone 1 reached, label shows to 0:03.
- 0:03 to 0:06 walk 1.4 m to stone 2; passes hazard A on the way.
- 0:06 stone 2 reached, label to 0:08.
- 0:08 to 0:11 walk 1.3 m to stone 3; passes hazard B on the way.
- 0:11 stone 3 reached, label to 0:13.
- 0:13 to 0:15 walk 1.2 m to the gate.
- 0:15 gate reached, run ends, score and bonus shown.
- Clean run is about 15 s, far under the 300 s turn. Slow players still see every stone and the gate.

## Rules the player reads
1. Walk to the stones in order: stone 1, stone 2, stone 3, then the gate.
2. Each stone you reach gives 100 points.
3. Touching an ember circle sends you back to the last stone you reached and takes 25 points.
4. Reach the dragon egg to finish. You have 5 minutes. If time runs out first, your score at that moment counts.
5. Take turns: the other player watches, then goes next.

## Scoring
- 100 per stone, 3 stones, so 300 for the route. Minus 25 per hazard hit. Plus the bonus the engine adds at the gate.
- Leaderboard winner: the highest score. The score decides, not the number of stones reached.
- Tie: the shorter time to the gate wins. If still tied, the earlier run stays first.
- Who goes first alternates each game.

## What happens at the end
- Reaching the gate: the egg glows and the score is shown, then the headset passes over.
- Time runs out before the gate: the score reached counts and shows on the leaderboard. Last screen: 'Brave walk! The egg is waiting for next time.' The helper walks the player out to the sofa.

## Playtest questions
1. Do the ember circles feel warm or scary to Maya at 6?
2. Is a 2 s label long enough to read the clue?
3. Does a 15 s walk feel like a real adventure, or too short for a turn?
4. Do they stay inside the 1.2 m lane without the sofa or the coffee table being hit?
5. Does the tie-break by time feel fair to both children?
6. Does the gate facing the sofa make the parent want to watch?

Said to the creator: This is a walk through a dragon's gate, not the sword battle with chapters and a big dragon you asked for: there are no swords, no chapters and no dragon fight, and the dragon is a friendly egg at the end. On this floor the walk takes about 15 seconds, so each run ends at the egg and the 300 second limit is only a cutoff for a slow player, which means the headset passes after the walk rather than at five minutes. The usable floor is about 1.8 by 2.3 m, so I used 3 stones instead of 4 to keep the ember circles clear of the stones.

## Build plan

1. Genre: runner, solo, one player at the controls, turns alternate between Maya and Leo with the watcher on the TV. Mixed reality on Quest, living room floor, sofa at back kept outside the route.
2. Floor: usable x -0.9 to 0.9, z -1.15 to 1.15 metres from centre. Lane 1.2 m wide.
3. Start mat at (-0.7, -0.4). Not a scoring stop.
4. Stone 1 at (-0.7, -0.9), label 'Find the warm stone', shown about 2 s on arrival. Leg 0.5 m from start.
5. Stone 2 at (0.7, -0.9), label 'Reach the dragon's nest'. Leg 1.4 m from stone 1. Turn 90 degrees at stone 1.
6. Stone 3 at (0.7, 0.4), label 'Cross the ember bridge'. Leg 1.3 m from stone 2. Turn 90 degrees at stone 2.
7. Gate (portal) at (-0.5, 0.4), dragon egg with gold glow, facing the sofa. Leg 1.2 m from stone 3. Turn 90 degrees at stone 3.
8. Hazard A: ember circle at (0.0, -0.9) on the stone 1 to stone 2 leg, radius about 0.35 m. Gap to each stone edge 0.35 m, above the 0.3 m minimum.
9. Hazard B: ember circle at (0.7, -0.25) on the stone 2 to stone 3 leg, radius about 0.35 m. Gap to each stone edge 0.30 m, at the minimum.
10. Stop spacing: stone 1 to stone 2 is 1.4 m, stone 2 to stone 3 is 1.3 m, stone 3 to gate is 1.2 m. All within the 0.81 to 2.92 m range. Stops are not in a single straight line, so the 3-stop straight-line cap does not apply.
11. Checkpoint count: 3 stones plus the portal, within the 3 to 4 range for under 2.5 m usable. Usable floor about 1.8 by 2.3 m.
12. Clean run about 15 s at 0.5 m/s (route about 4.7 m plus turns). Clean-run time is well under the 300 s turn, so time-out is a fallback only.
13. Time limit: timeLimit 300 seconds, the length of one turn. Not 5, not the match length.
14. Scoring: 100 per stone, 3 stones, minus 25 per hazard hit, plus portal bonus. Reaching a hazard sends the player back to the last stone reached.
15. Ranking: highest score wins. Tie: shorter time to the gate wins. Still tied: earlier run stays first.
16. Time-out: score reached counts and shows on the leaderboard. Last card: 'Brave walk! The egg is waiting for next time.' Helper walks player out to the sofa.
17. Key moment: stone 2 'Reach the dragon's nest' at two thirds of the route, so slow players still meet the story turn.
18. Labels, tones and glow are the only feedback. No music, voice or own sound. Ember circles are warm orange, not scary, no roar or looming shadows.
19. Stop in a corner check: no stop sits in a corner, so a helper has room beside each one.
20. Leaderboard: separate runs for each turn, alternating first player each game.

Said to the creator: The brief asked for chapters with sword fights and one big dragon at the end. This runner stands in for it: the children walk a short storybook route, avoid ember circles, and reach a friendly dragon egg. There is no sword fight or dragon battle in this option. The score decides the winner, not the stones reached. Time-out keeps the score reached so slow players are not left with nothing.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":2,"time_limit_s":300,"turn_limit_s":300,"players_at_once":1}

**Options:** Runner genre for a 3 x 3.5 m floor: [gn-battle-mr-space-min]; Three options with differing goal structures and time kinds: [rv-options-list-more-than-you-keep]; Bright friendly theme with default lighting in living room: [sp-light-preset-by-venue]; Checkpoint labels as short story pages: [cs-make-each-checkpoint-a-bedtime-story]; Portal faces the sofa audience side: [sp-venue-living-room]; 2 to 4 word labels, few hazards, friendly themes for ages 6 to 9: [sp-players-kids-6-9]; Route of 3 to 4 stops with 1.2 m lane and 0.6 m edge margin inside the floor: [cs-living-room-family]; Battle sized out because no beast is allowed on this floor: none

**Prototype:** Dragon theme as a walk to a friendly egg; no swords, chapters or boss, because the runner engine walks checkpoints and avoids circles only: pt-proto-genre-honesty; 3 stones, not 4, and the route layout within the floor limits: engine limit: runner floor spacing and stop limits; 2 ember circles placed on the legs with 0.3 m clear of each stone edge: engine limit: hazard spacing; Stone labels as story lines or arrival verbs ('Find', 'Reach', 'Cross'): st-label-safe-verbs; Each stone as a page of the dragon story, with the story turn at stone 2: cs-make-each-checkpoint-a-bedtime-story; Time-out rule: the score reached counts, with a kind last line and a helper who walks the player out: rv-race-not-finished; Tie-break by time to the gate; the score decides the winner: rv-furthest-at-cutoff; Gate faces the sofa, with the turn order alternating, for a fair turn and parent view: cs-living-room-family; Solo play with one player at the controls and turns alternating: none

**Build:** Genre runner, solo, 1 player at a time: none; 3 checkpoints plus portal on under 2.5 m usable floor: gn-runner-checkpoints-by-size; Too many checkpoints avoided, small room spacing kept: cs-too-many-checkpoints-small; timeLimit 300 seconds as one turn, not match length: cs-time-limit-range; Score at time-out counts and shows; kind last card; helper walks out: rv-race-not-finished; Key story stop at two thirds of route: rv-race-not-finished; Clean run about 15 s, under turn length, score and tie-break named: rv-furthest-at-cutoff; Stop spacing 1.2 to 1.4 m and hazard gaps 0.30 to 0.35 m inside engine limits: none; Stops not in a straight line, so 3-stop cap not applied: none; Warm ember circles, no music or voice, labels and tones only: none; Leg from stone 3 to portal counted as a turn, within spacing limits: none; Route kept inside x and z ranges with 0.6 m edge margin: none
