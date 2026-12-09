## Options

### 1. Star Hop to the Magic Door
- **Genre:** runner
- **Pitch:** Ava and Leo each take a 3-minute turn walking a small loop of 4 glowing stars in the living room, stepping around two tiny lava puddles, to reach a magic door that faces the sofa where the family watches.
- **Core loop:** Walk to star 1, 2, 3, 4 in order, steer around lava puddles (step back to the last star if touched), then walk through the door. Both twins play the same course, so it is identical for each. After the door the turn ends with the swap sound at 180 s at the latest. Scores are not shown to the kids.
- **Why it fits:** Settles 'fair' as the same fixed route for both children, with no winner and no visible score. Settles 'walk from star to star' as 3 to 4 checkpoints on a 3.5 x 3 m floor with the sofa side kept clear. Turns with a 180 s cutoff stop the game running forever.

### 2. Lava Garden Take-Turns Trail
- **Genre:** runner
- **Pitch:** A gentler turn-taking walk with 3 stars and one lava puddle, where a parent stands by as a spotter on the sofa side and calls out hints, and the door opens at the end for both twins together to celebrate.
- **Core loop:** One twin walks 3 stars and one lava puddle to the door while the other and a parent watch and call hints. They swap when the tone sounds. With no clock pressure other than the 180 s cutoff, the walk is short and relaxed, and a parent can see the TV view.
- **Why it fits:** Settles 'avoid lava' as a single small hazard for a first MR session at age 6 and puts the watching sibling in a helper role instead of a rival. It differs from option 1 in route shape (3 stops, 1 hazard) and in how others take part (a friend who watches and calls hints).

### 3. Knight Puzzle on the Floor
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle played on a 6 x 8 floor board, where the twins take turns moving a knight to capture stars while guards move on a beat.
- **Core loop:** Move the piece to capture targets in order while guards step every 3.5 s. The same boards for both children, with hits adding time and the clock counting up.
- **Why it fits:** This tests the assumption that the game must be about walking around a room. It settles 'fair' as identical boards for both children. Squares would be only about 0.3 to 0.4 m, there is no time limit to end a turn, and it asks for planning that 6-year-olds may find hard, so it is here to test the idea and not to be picked.

Ruled out: battle (The creator did not want fighting, and the pitch is about walking and avoiding lava. A sword battle would also be cramped on 3.5 x 3 m and the kids already fight about everything.)

## Pick

**Star Hop to the Magic Door.** Option 1 builds exactly what the twins' parent described: star to star, lava puddles, a magic door. It fits the 3.5 x 3 m floor, gives both children the same course, and ends each turn at 180 s. Option 2 is gentler but has less to do for a 6-year-old who wants to avoid lava.

Said to the creator: Two points. First, the game cannot decide a winner as such: the engine posts a leaderboard time, so I will keep the result off the kids' screens and have both children simply reach the door; you can check the scores yourself on the TV. Second, the game stops at 180 s with a short tone, as you asked, but it cannot play a voice or music, so the swap signal is a built-in tone.

## Prototype decisions

## Prototype: Star Hop to the Magic Door

**Plan numbers:** 4 stars, 2 lava puddles, 1 player at once, 180 s cutoff per turn. Floor centre coordinates in metres (x, z). The sofa edge is at the +z side, and the 0.6 m edge margin stays clear.

### 1. Look
- Friendly toy-room mood in warm default light, nothing spooky. The real living room stays visible.
- Stars are soft gold glowing discs on the floor.
- Lava is two small flat orange-red glowing marks on solid ground, radius about 0.35 m. There is no pit or floor skin, so feet stay visible. The lane between them stays bare.
- The magic door is a bright, simple arch with a pale blue glow. It stands at the sofa side so the family on the sofa sees the children arrive.
- Key art: seen through a headset, a child walking a living room floor with four glowing gold stars and two flat orange lava marks, the real sofa in the background, and a glowing arched door. Only the floor is changed. No text, logos or interface.

### 2. Story beats (intro card, 3 sentences)
The stars lost their way home. Hop from star to star and keep your toes out of the warm lava. The magic door will open for you.

Labels are lines of story or arrival verbs only:
1. Star 1 (-1.0, -0.8): "The first star is awake."
2. Star 2 (1.0, -0.8): "Well done, the lava is behind you."
3. Star 3 (1.0, 0.05): "Reach for the next star, it is nearly bedtime."
4. Star 4 (-1.0, 0.05): "The door is glowing. Go and see."
5. Door (-1.0, 0.9): the finish.

### 3. Route and distances (from the coordinates)
- Star 1 to Star 2: 2.00 m, heading along the back.
- Star 2 to Star 3: 0.85 m, a turn of 90 degrees.
- Star 3 to Star 4: 2.00 m, a turn of 90 degrees.
- Star 4 to Door: 0.85 m, a turn of 90 degrees. The door is at the sofa side.
- Straight-line total is 5.7 m, plus small detours.
- Lava A at (0.0, -0.8) sits on the first leg. Walk round it through the gap to its north.
- Lava B at (0.0, 0.05) sits on the third leg. Walk round it on the sofa side.
- Each puddle is 1.0 m from the nearest star, so there are at least 0.3 m of bare floor between a puddle edge and any star.
- Both children walk exactly the same course.

### 4. Flow with times (a slow, careful 6-year-old)
- 0:00 Intro card and first look at the room.
- 0:15 Star 1.
- 0:35 Lava A passed, Star 2.
- 0:50 Star 3, the best view of the room.
- 1:10 Lava B passed, Star 4.
- 1:25 Door and finish.
- The route is short, so most of a turn is looking around and trying again after a lava touch.
- 3:00 is the latest the turn can end. The swap tone sounds then.

### 5. Rules the player reads
- Walk to the stars in order, 1 then 2 then 3 then 4.
- Do not step in the lava. If you do, you go back to the last star you reached.
- After star 4, walk into the door.
- Each turn is 3 minutes at most. When you hear the sound, it is time to swap.

### 6. Scoring
- The engine gives 100 per star, minus 25 per lava touch, plus a door bonus. It is only for the grown-ups' eyes.
- There is no winner and no leaderboard use. Both children play the same course.

### 7. What happens at the end
- If a child reaches the door, the last card says "You made it to the magic door!"
- If time runs out, the card says "Great walking, the stars will wait for your next go." The stars reached still count, and the parent helps them swap.

### 8. Playtest questions
- Do both twins find the door in well under 3 minutes? Is a turn too short or too long for what they enjoy?
- Does the gap beside Lava A feel wide enough, or do they step in by accident?
- Does anyone notice the end-card points, and does it start an argument?
- Is the coffee-table-free floor really clear and the sofa side safe at the door?
- Do the labels read well for a 6-year-old, or should a parent read them aloud?

Said to the creator: This is a walking course in your living room: 4 stars, 2 flat lava marks and a magic door by the sofa, the same for Ava and Leo, so it is fair. Two honest points: the route is only about 6 m, so a child will likely reach the door in 1 to 2 minutes, and the 180 s limit is just a safety stop with the swap sound. The engine also works out a score (100 per star, minus 25 per lava touch, plus a door bonus) and I cannot promise to hide it, so the end card is worded kindly, with no winner named.

## Build plan

1. Genre runner, one player at a time, Quest 3 mixed reality, real room visible. Floor 3.5 x 3 m. Stop centres stay inside x -1.15 to 1.15 and z -0.9 to 0.9. The 0.6 m edge margin stays clear, and the sofa is on the +z side.
2. Time limit 180 s per turn (3 min, the creator's number). Play stops at 180 s. The score reached counts, and the end card is the kind time-out line.
3. Checkpoints in order, centre (x, z) in metres:
   - Star 1 (-1.0, -0.8)
   - Star 2 (1.0, -0.8)
   - Star 3 (1.0, 0.05)
   - Star 4 (-1.0, 0.05)
   - Portal, the magic door (-1.0, 0.9), arch with pale blue glow, facing the sofa.
4. Leg lengths: 2.00 m, 0.85 m, 2.00 m, 0.85 m, total 5.7 m before detours. Each leg is between 0.81 and 2.92 m. Turns are 90 degrees at Star 2, Star 3 and Star 4. No leg goes back on itself.
5. Hazards: two flat orange-red lava circles, radius 0.35 m, on bare floor with no pit and no floor skin.
   - Lava A (0.0, -0.8) on leg 1. It is 1.0 m from Star 1 and from Star 2, so 0.65 m of bare floor to each star (at least 0.3 m is required).
   - Lava B (0.0, 0.5), moved from the prototype's (0.0, 0.05). It is about 1.10 m from Star 3, 1.12 m from Star 4 and 1.08 m from the door, so at least 0.7 m of bare floor to each.
   - Bare gap between the two puddles at x = 0 is z -0.45 to 0.15, which is 0.6 m wide. Leg 1 and leg 3 both pass through it. The sofa-side strip south of Lava B stays bare too.
   - A lava touch sends the player back to the last star reached (Star 1 at the start).
6. Intro card (3 sentences): The stars lost their way home. Hop from star to star and keep your toes out of the warm lava. The magic door will open for you.
7. Labels (story lines only, shown about 2 s):
   - Star 1: The first star is awake.
   - Star 2: Well done, the lava is behind you.
   - Star 3: Reach for the next star, it is nearly bedtime.
   - Star 4: The door is glowing. Go and see.
   A grown-up reads the labels aloud, because 6-year-olds may not read them in 2 s. There are no characters who talk.
8. Look: warm toy-room mood. Stars are soft gold discs. The door is a simple glowing arch. Key art shows only the floor changed, with no text, logos or interface.
9. Rules the player reads: walk to the stars in order 1, 2, 3, 4. Do not step in the lava, or you go back to the last star. After star 4, walk into the door. A turn is 3 minutes at most, and when it stops it is time to swap.
10. Ends: at the door the card says 'You made it to the magic door!' At 180 s the card says 'Great walking, the stars will wait for your next go.' Stars reached still count, and a grown-up helps the swap.
11. Fairness: both twins play the identical course with no random changes and no winner. The leaderboard is not used. Grown-up tip: toss a coin for who starts and let the other start next time, because the second child has watched the first.
12. Scoring is the engine's: 100 per star, minus 25 per lava touch, plus a door bonus. It is for the grown-ups only.
13. Pace: walking 5.7 m at 0.5 to 1 m/s takes well under 30 s, so the rest of the turn is looking around and retrying after a lava touch. The timeline is not stretched to fill 180 s.
14. Playtest: is the 0.6 m gap between puddles wide enough? Does anyone notice the score? Is the sofa side safe at the door? Is 3 minutes too long or too short?

Said to the creator: 1. I moved Lava B from (0, 0.05) to (0, 0.5). In the approved layout the two puddles left only a 0.15 m gap, and the wall margin is kept clear, so a 6-year-old had no real way past Lava A without touching lava. Now there is a 0.6 m bare gap between them, and the sofa side stays bare.
2. The engine scores every go (100 per star, minus 25 per lava touch, plus a door bonus) and I cannot promise the end card hides it from the kids. No winner is declared and the leaderboard is not used. The swap cue is also only a short built-in tone plus the end card, so a grown-up should watch the 3 minutes and help them swap.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":2,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}

**Options:** Runner as the lead genre, loop route with 3 to 4 stars and 1 to 2 tiny hazards: cs-living-room-family; Battle not offered, runner only on this floor, no beast: gn-battle-mr-space-min; Three options chosen to differ by genre, route shape and way of playing with others, with one option breaking the walking assumption: rv-options-list-more-than-you-keep; Gentle, shared first MR session with the sofa kept outside the route and as the audience side: sp-gentle-first-mr-for-young-child; Sofa side is the audience side and the portal faces it: sp-venue-living-room; Default lighting for a lit living room, no theme conflict: un-default-lighting; Story only on intro card and checkpoint labels, no talking characters: cs-npc-dialogue-wish; Turn is 180 s and the game stops then: none; Floor 3.5 x 3 m, checkpoints within x -1.15 to 1.15 and z -0.9 to 0.9: none

**Prototype:** Runner genre, 4 stars and 2 hazards on a loop route, door at the sofa side: cs-living-room-family; Coordinates, leg lengths 0.85 to 2.0 m, hazard clearance of 0.3 m and 0.35 m radius, all inside the x and z ranges: runner on this floor limit; Lava drawn as flat glowing marks on solid floor with a bare lane: sp-floor-art-keeps-feet-visible; Labels use story lines and arrival verbs only: st-label-safe-verbs; Story told in a 3-sentence intro card and five short labels, no talking characters: cs-npc-dialogue-wish; Kind time-out line, stars reached still count, the parent helps them swap: rv-race-not-finished; Key art prompt describes one real-play frame ending with no text, logos or interface: cs-key-art-ui-text; 180 s cutoff per turn, no winner, same course for both children: none

**Build:** 4 stars and a portal, with legs of 0.85 to 2.00 m and 90 degree turns: gn-runner-checkpoints-by-size; Keep to 3 to 4 checkpoints and no extra stops in a small room: cs-too-many-checkpoints-small; Time limit 180 s equals one turn of 3 minutes: cs-time-limit-range; Kind time-out card, and stars reached still count: rv-race-not-finished; Story only on intro card and labels, no talking characters: cs-npc-dialogue-wish; Moved Lava B to (0, 0.5) so the gap is 0.6 m and every puddle is at least 0.3 m from any stop: Engine limits; Positions kept inside x -1.15 to 1.15 and z -0.9 to 0.9, with the 0.6 m margin clear: Engine limits; Told the creator the engine score cannot be promised hidden, and the swap cue is a short tone: Engine limits
