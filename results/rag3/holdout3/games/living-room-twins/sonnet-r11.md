## Options

### 1. Star Path to the Magic Door
- **Genre:** runner
- **Pitch:** Ava and Leo each walk the same little loop of 4 glowing stars across the living room, step around 2 lava puddles, and reach the magic door, which faces the sofa where the grown-ups watch.
- **Core loop:** Walk to star 1, 2, 3 and 4 in order, steer around the lava puddles (touching one sends you back to the last star), then step through the door. Each child gets a 180 s turn on the identical course. Reaching the door is the whole goal, so nobody wins or loses.
- **Why it fits:** It is the walk from star to star and the magic door the pitch asks for. The course is the same for both twins, so it is fair. It settles 'fair' as identical course, equal turns and no winner. With 4 stars the legs are at most 0.97 m, which is a gentle pace for 6-year-olds and fits the 3.5 x 3 m floor.

### 2. Three Big Stars with a Helper
- **Genre:** runner
- **Pitch:** A shorter route of 3 stars with longer steps, 3 lava puddles and the door at the end. The twin who is not walking sits on the sofa and calls out where the lava is, so the waiting turn is a job and not a fight.
- **Core loop:** The walker goes star to star to the door while the sibling and a parent guide from the sofa. They swap after the door or at 180 s, and then the other twin walks the same course.
- **Why it fits:** It settles 'fair' as a shared job. The waiting child is never just waiting, which cuts the fighting about whose turn it is. It differs from option 1 in route shape (3 stops, wider legs, more puddles) and in how they play together (a watcher who helps). It still fits the 3.5 x 3 m floor and the 6-year-olds.

### 3. Knight on the Floor Board
- **Genre:** tactics
- **Pitch:** A chess-style puzzle on a 6 x 8 floor grid. The child steps from square to square like a knight, collects the stars in order and dodges slow guards. Every player gets exactly the same boards.
- **Core loop:** On each board, capture the stars in order while the guards move every 3.5 s. Hits add time and the boards are the same for everyone. The twins take turns and compare their lines.
- **Why it fits:** This option breaks the assumption that the game must be a simple walk. Identical boards make it fair, but the squares would be only about 0.4 m wide on this floor. Chess moves are also hard for 6-year-olds, and lava and the magic door are lost. It is here to test the assumption, not to be picked.

Ruled out: battle (The creator wants walking and avoiding lava, not fighting. On a 3.5 x 3 m floor battle would also be cramped, with no beast allowed, and a boss fight is a poor fit for two 6-year-olds who already argue.)

## Pick

**Star Path to the Magic Door.** It matches the creator's own picture: stars, lava puddles, a magic door. It is the gentlest for 6-year-olds on a 3.5 x 3 m floor, and an identical course for both twins is the fairest.

Said to the creator: 1) Each turn is stopped by the game at 180 s, but the swap sound will only be one of the engine's short built-in tones, not a special voice or music. 2) There is no winner in the plan: both twins walk the same course and the goal is the door. The game still counts points and time for each turn, so I will not design anything that shows or compares them to the kids, but please check what the end screen shows before they play.

## Prototype decisions

## Star Path to the Magic Door (prototype)

**Plan numbers:** 4 checkpoints, 2 hazards, time limit 180 s, 1 player at once, no turn limit (the game itself stops the go at 180 s).

### 1. Look
- Quest 3 mixed reality: the real living room stays visible and only the floor changes. Bright, friendly, no scary elements.
- 4 big glowing stars (gold, warm white) on the floor.
- 2 lava puddles drawn as flat, glowing orange ember marks on solid ground, about 0.35 m radius, never a hole or a pit, so feet stay visible and nothing feels like falling.
- A magic door made of soft purple light at the far end, turned to face the sofa.
- The 1.2 m lane between stars stays bare. The sofa is outside the course and is listed as an obstacle.

### 2. Course (metres from the room centre; x -1.15 to 1.15, z -0.9 to 0.9; sofa beyond z +0.9)
- Star 1 (-0.9, -0.6)
- Star 2 (0.9, -0.6), 1.8 m from star 1
- Star 3 (0.9, 0.3), 0.9 m from star 2
- Star 4 (-0.9, 0.3), 1.8 m from star 3
- Magic door (0, 0.8), 1.03 m from star 4, facing the sofa
- Lava puddle A (0, -0.6): 0.9 m from stars 1 and 2, sits on the walk between them.
- Lava puddle B (0, 0.0): 0.95 m from star 3, 0.9 m from star 4, 0.8 m from the door. It sits across the walk from star 3 to star 4, so the child steps around it toward the sofa side.
- Course length about 5.5 m plus small detours. The same course is used for both twins.

### 3. Story beats (intro card, 3 sentences, and labels)
Intro card: "The magic door has lost its sparkle. Visit the four stars in order to wake it. Step around the warm lava puddles and walk through the door."
- Star 1 label: "The first star is awake"
- Star 2 label: "Star two shines for you"
- Star 3 label: "Halfway to the magic door"
- Star 4 label: "The last star lights the door"
- Door: the portal ends the go. Final card: "The door is open. Well done!"
All labels name nothing the child cannot do. No talking characters.

### 4. Flow with times (one go, one child)
1. 0 to 10 s: helper checks the lane, child stands at star 1 and reads the intro card.
2. About 10 to 25 s: star 1 to star 2, an easy straight walk with puddle A to step around.
3. About 25 to 40 s: star 3, the best view of the room and the door (reached before the last third of the route).
4. About 40 to 60 s: puddle B on the way to star 4, then the door facing the sofa where the grown-ups watch.
5. A looking-around child may take 1 to 2 minutes. At 180 s a short tone stops the go.

### 5. Rules the player reads
- Walk to the stars in order: 1, 2, 3, 4.
- Step around the lava puddles. If you touch one, you go back to the last star you reached.
- When all four stars are lit, walk through the magic door.
- Each child gets 3 minutes. When the tone sounds, swap.

### 6. Scoring and ending
- The engine scores 100 per star, minus 25 per puddle touch, plus a bonus at the door. This is not shown as a contest: there is no winner, no leaderboard and no race.
- Both twins use the same course, and the aim is for each to reach the door.
- If the 180 s tone sounds first, the card says "Great walking! The door will wait for your next turn." and the helper walks the child out. The stars reached count.

### 7. Playtest questions
- Do both twins reach the door in under 3 minutes, and does the sofa edge feel safe?
- Do puddles A and B read as flat marks on solid floor, and do the children step around them rather than over them?
- Does anyone mind the swap tone, or ask who won?
- Is the 0.9 m to 1.8 m spacing a comfortable pace for 6-year-olds?

Said to the creator: 1) The engine ends a go at the door or at 180 s, whichever comes first, so a child who walks straight to the door finishes before 3 minutes (the route is only about 6 m) and the swap happens then; the 180 s tone is the safety stop you asked for. 2) The engine always calculates a score (100 per star, minus 25 per puddle touch, plus a door bonus), and I cannot promise it is hidden from the kids: I left the leaderboard and races out and wrote the rules and end cards with no winner, so keep the TV on the watching view and not on any score screen.

## Build plan

1. Genre: runner, Quest 3 mixed reality, real living room visible. One child plays at a time; Ava and Leo take turns on the identical course.
2. Plan numbers: units 4, hazards 2, time_limit_s 180, turn_limit_s null, players_at_once 1. No race, no leaderboard.
3. Floor: x -1.15 to 1.15, z -0.9 to 0.9 (3.5 x 3 m clear, 0.6 m edge margin). Sofa is beyond z +0.9, listed as an obstacle.
4. Checkpoints in order (centre coordinates in metres): Star 1 (-0.9, -0.6); Star 2 (0.9, -0.6); Star 3 (0.9, 0.3); Star 4 (-0.9, 0.3). Legs: 1.8 m, 0.9 m, 1.8 m, all inside the 0.81 to 2.92 m limit. The stars form a loop, not a straight line, so the 0.97 m straight-line cap does not apply.
5. Portal (magic door of soft purple light) at (0, 0.8), 1.03 m from Star 4, turned to face the sofa. The final leg turns once, which is allowed.
6. Hazards (flat glowing orange ember marks, radius 0.35 m, never a hole): Puddle A at (0.2, -0.6), 0.7 m from Star 2 and 1.1 m from Star 1. Puddle B at (-0.25, 0.15), 0.67 m from Star 4, 0.70 m from the door, 1.15 m from Star 3. Every hazard edge is at least 0.3 m from every stop. A and B are 0.875 m apart, so a gap of about 0.17 m stays between their edges; the way from Star 1 to Star 2 passes A on its sofa side, and the layout checker must confirm this lane.
7. Route length about 5.5 m plus small detours, which is under 15 m. A clean walk takes under a minute; the rest of the 180 s is looking around.
8. Intro card (3 sentences): "The magic door has lost its sparkle. Visit the four stars in order to wake it. Step around the warm lava puddles and walk through the door."
9. Checkpoint labels: Star 1 "The first star is awake"; Star 2 "Star two shines for you"; Star 3 "Halfway to the magic door"; Star 4 "The last star lights the door". The engine shows each for about 2 s with a short tone. No talking characters.
10. Best moment is Star 3 with the view of the room and door, reached before the last third of the route.
11. Hazard rule: touching a puddle sends the child back to the last star reached and takes 25 points off. Scoring is 100 per star plus a door bonus.
12. End of go: the portal ends it with the card "The door is open. Well done!". At 180 s a short tone stops the go and the card says "Great walking! The door will wait for your next turn." The stars reached count, and the helper walks the child out and swaps.
13. Rules text for players: walk to stars 1, 2, 3, 4 in order; step around the lava puddles, and if you touch one you go back to the last star; when all four stars are lit, walk through the door; each child gets 3 minutes, and when the tone sounds, swap.
14. Playtest: both twins reach the door under 180 s; the sofa edge feels safe; puddles read as flat marks; the gap between the puddles is easy to step through; nobody asks who won.

Said to the creator: 1. I moved the puddles slightly: the first plan's two puddles touched at the middle of the room and would have blocked the walk from star 1 to star 2. Puddle A is now at (0.2, -0.6) and puddle B at (-0.25, 0.15), and every puddle keeps the required 0.3 m clear of each star and the door. The stars, door, 180 s turns and same course for both twins are unchanged.
2. The engine always scores 100 per star, minus 25 per puddle touch, plus a door bonus. I set no winner, no leaderboard and no race, but I cannot promise the score is hidden from the kids, so please check what the end card shows during the first playtest.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":2,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner leads, 4 stars on a small loop, 2 lava puddles, door facing the sofa: cs-living-room-family; Stops at most 0.97 m apart for 4 stars, 3 stops up to 1.46 m for option 2, all inside the 3.5 x 3 m floor: runner on this floor limit; Battle not picked and no beast: floor is 3.5 x 3 m and the creator wants walking: gn-battle-mr-space-min; Gentle, cosy, no scares for 6-year-olds, parents alongside: sp-gentle-first-mr-for-young-child; Five or six shapes considered, three kept that differ on route shape, way of playing and genre; option 3 breaks the walking assumption: rv-options-list-more-than-you-keep; Sofa side is the audience side, small loop, short turns: sp-venue-living-room; Indoor living room with steady light: default lighting, no conflict with a toy-like theme: un-default-lighting; Turn length 180 s and no winner stated to the creator: none

**Prototype:** Runner genre, 4 stars, 2 puddles, 1 player at once, Quest mixed reality: cs-living-room-family; Course coordinates inside the floor ranges, hazard centres at least 0.65 m from stops, spacing from 0.9 to 1.8 m in a loop: engine limits; Puddles drawn as flat glowing ember marks on solid floor with a bare lane: sp-floor-art-keeps-feet-visible; Labels are story lines that name no action the child cannot do: st-label-safe-verbs; Story kept to an intro card and labels, with no talking characters: cs-npc-dialogue-wish; Kind time-out line, stars reached still count, best view at star 3 before the last third: rv-race-not-finished; Door faces the sofa so the grown-ups see the finish: cs-living-room-family; Flow order: easy first leg, first puddle, best view, second puddle, door: pt-flow-runner-2min; 180 s limit and no winner, with the engine score explained honestly to the creator: none

**Build:** 4 stars in a loop, legs 0.9 to 1.8 m, one turn at the last leg to the door: gn-runner-checkpoints-by-size; Move puddles to keep 0.3 m clearance from every stop and keep a walkable gap between them: Engine limits: hazards about 0.35 m radius with 0.3 m between edge and any stop; lane 1.2 m; time_limit_s 180 for one child's turn, turn_limit_s null: cs-time-limit-range; Story only on intro card and labels, no talking characters: cs-npc-dialogue-wish; Kind time-out card, stars reached count, helper walks child out, best moment at Star 3 before the last third: rv-race-not-finished; No winner, no leaderboard; tell creator the engine still computes a score: Facts: engine score 100 per checkpoint minus 25 per hazard hit plus portal bonus; 4 checkpoints for a 3.5 x 3 m room: cs-too-many-checkpoints-small
