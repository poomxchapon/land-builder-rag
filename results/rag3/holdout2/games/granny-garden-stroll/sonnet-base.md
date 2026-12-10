## Options

### 1. Sunny Garden Stroll
- **Genre:** runner
- **Pitch:** A winding walk from the back step to the roses, the pond, the apple tree and a flower bench, then through a magic gate. Each child takes a turn while the others watch from the sofa.
- **Core loop:** Walk with the keyboard to the next stop, see its name, and steer around a few muddy patches. The first stretch is clear, later patches sit a little nearer the path, and the gate ends the turn.
- **Why it fits:** It is your walk as you described it: your three garden stops, mud that sends you back, a magic gate, no clock, and turns. It settles "gentle" as no clock and only two or three patches, all leaving a wide, easy way past.

### 2. Round the Garden and Home Again
- **Genre:** runner
- **Pitch:** A circle walk of six stops that starts by the house and curves round to a magic gate close to where you began. One child steers while the others call out which way to go round the mud.
- **Core loop:** Follow the loop stop by stop, listen to the helpers on the sofa, steer past the mud and arrive back near home through the gate.
- **Why it fits:** It settles "take turns and the others watch" by giving the watchers a friendly job as path helpers. The older children can guide the 4-year-old, and the loop makes the walk feel like an afternoon outing.

### 3. Little Explorer's Dry Day
- **Genre:** runner
- **Pitch:** A short, nearly straight walk with four stops and no mud at all, for the youngest to do with you sitting beside her at the laptop.
- **Core loop:** Press the keys to walk to each stop, read its name together and go through the gate. Nothing ever sends her back.
- **Why it fits:** It tests whether the muddy patches are really wanted for a 4-year-old. It settles "nothing should ever stop the little one" in the fullest way, but it drops your mud, so it is not my pick.

Ruled out: battle (You asked for a calm, sweet garden walk, and the sword battle also needs a mouse to aim, while you want to use the keyboard.); tactics (On a laptop it is played by clicking with the mouse, and you want to use the keyboard.)

## Pick

**Sunny Garden Stroll.** It keeps everything you asked for and is easy to follow for all ages. Mud kept to the side of the path gives the 7 and 11 year olds something to steer around without making it hard for the 4 year old.

Said to the creator: 1. You would rather nobody wins, but the game still counts points: they go up at each stop, down a little for mud, and include a bonus for speed at the end. No clock ever ends a turn, and I suggest simply not comparing scores. 2. The walk needs at least four stops, so I added a flower bench to your roses, pond and apple tree.

## Prototype decisions

# Sunny Garden Stroll: prototype decisions

## 1. Look
- Storybook low-poly garden with soft pastel colours and a warm, sunny sky. Lighting preset: morning (soft daylight).
- Palette: leaf green, rose pink, pond blue, apple red, butter yellow, and a warm brown for the mud so it stands out from the path.
- A pale stone path winds from the back step to the gate. Each stop has a big, clear landmark: rose bushes, a pond, an apple tree, a bench among flowers. The magic gate is the portal.
- Scenery stays off the path, so the next stop is easy to see.
- `art.prompt_style`: "storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood"
- Key art prompt: "A small child walking along a winding stone path in a sunny cottage garden, seen from behind and a little above, rose bushes close by, a round brown mud patch beside the path, a pond and an apple tree further on, a softly glowing garden gate in the distance, storybook low-poly, soft pastel colours, warm afternoon sun, no text, logos or interface"

## 2. Story beats
**Intro card:** "Come for a stroll in Grandma's garden. There's a magic gate waiting at the end."

| Beat | Label on arrival | What the walk there asks |
|---|---|---|
| Start: the back step | (none) | |
| 1. Roses | "The roses are out today." | Learn the keys. No mud. |
| 2. Pond | "The pond is very still." | Notice one patch, well off to one side. |
| 3. Apple tree | "Apples, high up in the leaves." | Follow a bend with a patch nearer the path, on the other side. |
| 4. Flower bench | "Grandma's bench, warm in the sun." | Steer gently around a patch at the edge of the straight line, with a wide way past. |
| End: magic gate | (the portal) | A clear last stretch, straight to the gate. |

## 3. Flow and times
1. The child whose turn it is sits at the laptop, and the others watch from the sofa. Someone reads the card aloud (about 15 s).
2. Walk the five stretches, 8 m each, 40 m in all. A clean walk takes about 17 s. A first go with stops and mud may take a minute or so (an estimate to check).
3. Each label shows for about 2 s.
4. Walk through the gate, then pass the laptop on.

Four turns, including Grandma's, should take roughly 5 minutes. There is no time limit and no turn limit.

## 4. Rules the player reads
- Use the keys to walk.
- Visit the roses, the pond, the apple tree and the bench, in that order.
- Muddy patches send you back. Walk around them.
- Take as long as you like.
- Go through the magic gate to finish.
- Take turns.

## 5. Scoring
This is the engine's scoring: +100 for each stop, -25 for each step into mud, and +300 plus a time bonus at the gate. The design names no winner and asks nobody to compare scores.

## 6. What happens at the end
The turn ends when the player reaches the gate, and the score appears with its bonus. Suggested family habit: everyone on the sofa cheers, whatever the number, and the next child has a go.

## 7. Playtest questions
1. Can the 4-year-old reach the gate using the keys, perhaps with a finger pointing the way?
2. Does being sent back by mud make her giggle or upset her? If it upsets her, try two patches, or move them further from the path.
3. Is there still a little to steer around for the 11-year-old?
4. Do the watchers stay interested for each turn?
5. Do the children start comparing scores?
6. Is one walk long enough, or do they want more stops?

## Plan numbers
4 stops, 3 muddy patches (about 0.8 m radius), 8 m between points, 40 m route, no time limit, no turn limit, 1 player at a time, play mode "together".

Said to the creator: 1. You'd rather nobody wins, but the game will still show a score: points for each stop, a little off for each muddy step, and a bonus at the gate that includes time. There is no clock to stop anyone, and you needn't mention the numbers.
2. The walk is short, about 17 seconds without mistakes and probably longer for your youngest, so each child's turn comes round quickly. Mud sends the player back but never ends the turn.

## Build plan

# Sunny Garden Stroll: build plan

1. **Setup:** genre runner, PC keyboard (WASD), play mode "together", 1 player at a time. `time_limit_s`: null. `turn_limit_s`: null.
2. **Look:** lighting preset morning. `art.prompt_style`: "storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood". Palette: leaf green, rose pink, pond blue, apple red, butter yellow, and warm brown for mud.
3. **Route (x = right, z = forward, in metres):** 5 stretches of about 8 m, 40 m in all. A clean walk takes about 17 s.
   1. Start, back step: (0, 0)
   2. Checkpoint 1, roses: (0, 8)
   3. Checkpoint 2, pond: (4, 14.9)
   4. Checkpoint 3, apple tree: (1.3, 22.4)
   5. Checkpoint 4, flower bench: (1.3, 30.4)
   6. Portal, magic gate: (1.3, 38.4)
4. **Muddy patches (3 hazards, radius 0.8 m):**
   1. Roses to pond: centre (0.1, 12.6), left side, about 2.2 m off the straight line. Easy to notice and well out of the way.
   2. Pond to apple tree: centre (4.1, 19.2), right side, about 1.5 m off the line.
   3. Apple tree to bench: centre (0.6, 26.4), left side, 0.7 m off the line, so it just overlaps the straight line. A small step to the right clears it. Keep the whole right side open.
   4. No mud on the first stretch (start to roses) or the last (bench to gate).
5. **Path and scenery:** a pale stone path follows the route and curves gently to the right of patch 3. Place each landmark beside its checkpoint, about 2 to 3 m off the path: rose bushes, pond, apple tree, bench among flowers. Keep other scenery off the path and the ways around the mud, with the next stop in clear view.
6. **Intro card:** "Come for a stroll in Grandma's garden. There's a magic gate waiting at the end."
7. **Goal:** "Visit four garden spots, then walk through the magic gate."
8. **Checkpoint labels:**
   1. "The roses are out today."
   2. "The pond is very still."
   3. "Apples, high up in the leaves."
   4. "Grandma's bench, warm in the sun."
9. **Rules shown to the player (`game.rules`):**
   1. "Walk with the W, A, S and D keys."
   2. "Visit the roses, pond, apple tree and bench in order."
   3. "Mud sends you back and costs 25 points. Walk around it."
   4. "Take as long as you like. There is no time limit."
   5. "The magic gate ends your turn, with 300 points and a time bonus."
10. **Scoring (engine, fixed):** +100 per checkpoint, -25 per mud step, +300 plus a time bonus at the gate.
11. **Turns:** one child plays while the others watch, then passes the laptop on.
12. **Playtest:** check that the 4-year-old can reach the gate and is not upset by the mud. If she is, move patch 3 further from the path. Also watch whether the 11-year-old still has enough to steer around and whether the children compare scores.

Said to the creator: Your garden walk is planned with no time limit: roses, pond, apple tree, a flower bench, three muddy patches and the magic gate. You walk with the W, A, S and D keys, so you may like to show the little one those first.

You'd rather nobody wins, but the game will still show a score at the end, with points off for mud and a bonus for time. It names no winner in this plan, so you might simply cheer everyone through the gate.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Offer three runner shapes that differ in route, mud and how others join in, and name the unclear wish each settles: rv-options-list-more-than-you-keep; No time limit, few hazards kept off the main line, soft daytime lighting: th-mda-submission; Stop names point at garden scenery, with no race: gn-runner-calm-tour; Family members take turns on one computer while the others help: pu-family-pc-home; A loop route for the second option: th-mda-submission; At least four stops, so a flower bench is added: none; Rule out battle and tactics because they need a mouse on PC: none

**Prototype:** Storybook pastel look with morning daylight: pt-style-storybook; Key art shows one moment of play with no text or interface: cs-key-art-ui-text; Arrival labels are short lines about the garden, with no actions the player cannot do: st-label-safe-verbs; Calm intro card with no threats or countdown: st-feel-submission-words; Wide spacing and the next stop always in sight: pu-calm-tour-route; Three muddy patches, first stretch clear, each later one asking a little more, following the chosen option: none; Four stops, 8 m apart, giving a 40 m route: runner on PC limits; No time limit or turn limit: none; Engine scoring stated as it is, with no winner named: runner on PC limits; Turns with one player at a time while others watch: none; Playtest questions centred on the youngest player and on keeping interest for the oldest: none

**Build:** Four checkpoints, about 8 m apart, 40 m route, three patches of 0.8 m radius: runner on PC; Walking with WASD and no room-size limits: gn-runner-pc; No time or turn limit: none; Five short rules that match the real score, including the time bonus: gn-runner-scoring; Story-line labels that name no action the player cannot do: st-label-safe-verbs; Loop of spotting the next stop, steering around mud and arriving: th-core-loop-per-genre; Morning lighting and gentle mud hazards: cu-farm; Patch positions that get gradually closer to the path, with a wide way past: none
