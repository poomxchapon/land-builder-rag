## Options

### 1. Garden Stroll to the Magic Gate
- **Genre:** runner
- **Pitch:** A gentle walk through a sunny garden, stopping at the roses, the pond and the apple tree, with a few muddy patches that just send you back a little. No clock, no danger, and a shimmering magic gate waiting at the end for everyone.
- **Core loop:** Walk along the garden path using the keyboard, admire each checkpoint (roses, pond, apple tree), step around the muddy hazards which gently return you to the last stop, and reach the portal at the end.
- **Why it fits:** The runner genre is built around ordered checkpoints, hazards that send the player back, and a portal finish, which maps directly onto the garden walk described. It runs on a laptop keyboard, and there is no timer, so the youngest child can never be cut off before reaching the gate.

### 2. Garden Battle with a Friendly Guardian
- **Genre:** battle
- **Pitch:** A sword-fighting chapter story set in the garden, where the grandchildren face a single gentle guardian boss who politely gives way.
- **Core loop:** Swing the sword in chapters against one fixed boss, winning each round to advance through the garden.
- **Why it fits:** Battle is built around combat and a boss, which conflicts with the calm, no-contest feeling the grandmother wants, and it would make the fight the centre of the game rather than the walk.

### 3. Garden Puzzle on Stepping Stones
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 x 8 garden board where gentle guards move to a beat while the player moves a piece to the gate.
- **Core loop:** Plan piece moves across the board, timing around guards that step on a rhythm, to reach the gate square.
- **Why it fits:** Tactics suits thinking puzzles, but the little one is 4 and the grandmother wants a stroll, not a planning challenge, and the beat-based guards add pressure that goes against the calm tone.

Ruled out: battle (Centres on fighting a boss and winning, which runs against the grandmother's wish that nobody wins and the game feel calm and sweet.); tactics (Relies on timed beat-based guards and planning under pressure, which is too demanding for a 4-year-old and not the gentle walk requested.)

## Pick

**Garden Stroll to the Magic Gate.** The runner option is the only one that matches the pitch and interview: a walk through the garden with checkpoints and muddy hazards, playable on a laptop keyboard, with no clock and a portal ending that everyone can reach together, suiting a sunny, sweet, no-winner afternoon.

Said to the creator: I've picked the garden walk as a runner game: a calm stroll past the roses, the pond and the apple tree, with muddy patches that send everyone back a little and a magic gate at the end. There's no clock, so nobody can run out of time, and it's played with the keyboard on your laptop, with the grandchildren taking turns while the others watch from the sofa. The game is about everyone reaching the gate together, with no winner.

## Prototype decisions

# Garden Stroll to the Magic Gate: Prototype Decisions

1. **Look**
   - Bright, soft, sunny palette: green lawn, pale path, pink and red roses, blue pond, a leafy apple tree.
   - Gentle sunlight, slow drifting clouds, no harsh shadows or flashing.
   - Muddy patches are brown and clearly visible, but drawn friendly (no skulls or scary shapes).
   - The magic gate is a shimmering arch of soft colours at the end of the path.

2. **Story beats**
   - Beat 1: You step out into the garden on a sunny afternoon.
   - Beat 2: You stop at the roses and smell them (a small happy chime and a short caption).
   - Beat 3: You reach the pond and see the ducks (a gentle splash sound and a caption).
   - Beat 4: You arrive at the apple tree and are invited to rest in its shade (a caption).
   - Beat 5: The magic gate shimmers and everyone is welcomed through.

3. **The flow, with times**
   - No clock. The player walks at their own pace.
   - Path is a single ordered route: Start, Roses, Pond, Apple Tree, Gate.
   - Each checkpoint lingers with a short gentle caption (about 5 seconds) that can be skipped by continuing to walk.
   - Muddy patches sit between checkpoints. Stepping in gently slides you back to the last checkpoint (about 1 second slide, soft squelch sound, no penalty beyond the walk back).
   - Reaching the gate plays a sparkle animation (about 8 seconds) then the game ends calmly.

4. **The rules the player reads**
   - One short opening card: "Walk along the garden path with the arrow keys. Smell the roses, say hello to the ducks, and rest under the apple tree. Mud is squishy, so you'll slide back a little. Reach the magic gate!"
   - Keys: arrow keys to walk. No other controls are needed.
   - Turn taking: the child at the laptop passes the keyboard to the next player when they like. Others watch from the sofa.

5. **Scoring**
   - No score and no winners. Each checkpoint visited is shown as a flower, leaf or lantern on a simple garden trail, so everyone can see progress together.

6. **What happens at the end**
   - The magic gate opens and a short message appears: "Everyone made it to the magic gate!"
   - The screen offers "Walk again" or "Pass the keyboard" with no failure state.

7. **Playtest questions**
   - Do the 4-year-old and 7-year-old understand the arrow keys without help?
   - Are the muddy patches a gentle surprise or do they feel annoying?
   - Does the sun-soaked mood hold for the whole walk, or do captions feel too long?
   - Do the watchers stay engaged when it is not their turn?
   - Does the gate moment feel special enough for the youngest?

## Plan numbers
- Units: 5 (Start, Roses, Pond, Apple Tree, Gate)
- Hazards: 3 muddy patches
- No time limit, no turn limit, 1 player at a time (passing the keyboard).

Said to the creator: I've planned the prototype as a calm runner: five stops from the start to the magic gate, three gentle muddy patches that only slide you back to the last stop, and no clock or turn limit at all. Everyone can take turns at the keyboard while the others watch, and there are no winners, just a shared garden trail that fills in as you go. The playtest questions focus on whether the younger ones can use the arrow keys and whether the mud feels playful rather than annoying.

## Build plan

# Build plan: Garden Stroll to the Magic Gate (genre: runner)

1. **Units:** 5 checkpoints in one ordered route: 1 Start, 2 Roses, 3 Pond, 4 Apple Tree, 5 Gate.
2. **Hazards:** 3 muddy patches, each placed between checkpoints. Stepping in slides the player back to the last checkpoint over about 1 second, with a soft squelch sound and no other penalty.
3. **Time limit:** none (`time_limit_s: null`). Never add a clock or anything that can stop the player.
4. **Turn limit:** none (`turn_limit_s: null`).
5. **Players at once:** 1 (`players_at_once: 1`). Players pass the keyboard between turns.
6. **Controls:** arrow keys only, on PC keyboard. No mouse input required.
7. **Checkpoint captions:** each lingers about 5 seconds and is skipped by continuing to walk. Roses: smell them, with a small happy chime. Pond: see the ducks, with a gentle splash sound. Apple Tree: invited to rest in the shade.
8. **Opening card:** show once at the start: "Walk along the garden path with the arrow keys. Smell the roses, say hello to the ducks, and rest under the apple tree. Mud is squishy, so you'll slide back a little. Reach the magic gate!"
9. **Trail display:** show each visited checkpoint as a flower, leaf or lantern on a simple garden trail. No score, no leaderboard, no winners.
10. **Visuals:** bright, soft sunny palette (green lawn, pale path, pink and red roses, blue pond, leafy apple tree). Gentle sunlight, slow drifting clouds, no harsh shadows, no flashing. Muddy patches are brown and clearly visible but friendly, with no skulls or scary shapes.
11. **Gate ending:** the gate shimmers at the end of the path. On arrival, play an about 8-second sparkle animation, then show "Everyone made it to the magic gate!"
12. **End screen:** offer "Walk again" or "Pass the keyboard." There is no failure state.
13. **Language:** all on-screen text in English.
14. **Playtest hooks:** log whether the 4-year-old and 7-year-old use the arrow keys unaided, how often muddy patches are hit, and whether captions are skipped.

Said to the creator: Your garden walk is ready to build: five stops from the start to the magic gate, three gentle muddy patches that slide you back a little, no clock, and the keyboard arrow keys only. Everyone takes turns on the same laptop, and the gate ends with a sparkle and a welcome for all.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
