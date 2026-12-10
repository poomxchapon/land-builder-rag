## Options

### 1. Grandma's Garden Walk
- **Genre:** runner
- **Pitch:** A calm loop through the garden past the roses, the pond and the apple tree, with a few soft muddy patches that send the walker back a short way. The magic gate at the end waits for everyone.
- **Core loop:** Walk from stop to stop (roses, pond, apple tree, and so on). Step around the mud patches, which only nudge you back a little. Reach the magic gate at the end. No clock, so nothing ever stops the walk.
- **Why it fits:** A runner with a route of 5 to 6 checkpoints and no time limit matches the walk the creator described. Hazards stay few and far from the main line, and the labels point at the scenery, so the four-year-old can keep going at her own pace. Each family member can take a turn at the keyboard while the others watch.

### 2. Garden Guardian Battle
- **Genre:** battle
- **Pitch:** Gentle sword chapters in the garden, where small friendly sprites are tidied away one by one until a crowned garden warrior guards the gate.
- **Core loop:** Three short chapters with a few grunts each, using clear and survive goals. Then the crowned warrior appears as the final stage.
- **Why it fits:** It gives a sword fight the creator did not ask for, and a boss fight sits against the calm, sunny mood. A battle also cannot be played with a four-year-old and a senior at the same time without making the mood more tense.

### 3. Garden Path Puzzle
- **Genre:** tactics
- **Pitch:** A knight moves across a chessboard garden, collecting flowers in order while slow guards drift by.
- **Core loop:** Three to four boards of rising difficulty, each with a few targets to collect in order and a guard or two moving slowly on a beat.
- **Why it fits:** Puzzle boards would suit the family sharing one computer, but they use the mouse, which the creator said she finds hard. They also lean toward solving rather than walking, which is not the walk through the garden she described.

Ruled out: battle (Kept only as a comparison option. The creator asked for a calm, sweet afternoon, and a sword fight with a boss does not match that mood.); tactics (Kept only as a comparison option. Its boards are played with the mouse, which the creator said she finds hard.)

## Pick

**Grandma's Garden Walk.** The creator's main wish is a gentle walk through the garden to a magic gate, with no clock and everyone reaching the gate together. The runner fits that directly and runs on the keyboard, which she prefers. The battle and tactics options are offered for comparison only.

Said to the creator: The game will have no clock, so nothing stops anyone before they reach the gate. Everyone can reach the gate together, and nobody is ranked or made to win, because the game is built as a walk with no leaderboard. The game will play in daylight, as a sunny afternoon.

## Prototype decisions

# Grandma's Garden Walk: prototype

## 1. Look
A storybook low-poly garden in soft pastel colours with gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood. Daylight throughout, no night, spooky or neon lighting. The route is a wide loop through lawns, flower beds and a tree-lined path, with open sightlines so the next stop is always visible.

## 2. Story beats (route, in order)
1. Garden gate (start): intro card invites a slow walk through grandmother's garden.
2. Roses bed: label "Find the roses in bloom".
3. Pond: label "Watch the lily pads drift".
4. Apple tree: label "See the apples swaying".
5. Herb corner: label "Smell the mint and thyme" (story line, no action needed).
6. Magic gate (portal): label "The gate glows for everyone".

Muddy patches (hazards) sit beside the main line, never across it. Each one is a soft puddle that nudges the walker a short way back along the path.

## 3. Flow with times
- Route: 5 checkpoints plus the portal, spaced 2.5 to 9 m apart, so the route is about 15 to 45 m long.
- A clean walk at 2.4 m/s takes roughly 6 to 19 s. There is no clock, so a slow walker is never cut off.
- Expected pace: each family member takes a turn at the keyboard while the others watch from the sofa.
- Second half should be no faster than the first.

## 4. Rules the player reads
- Walk with the keys from stop to stop, in order.
- Step around the muddy puddles. Touching one sends you back a little.
- Nothing ends the walk. Reach the magic gate at your own pace.
- No jumping, climbing, fighting or shooting. The garden is for walking and looking.

## 5. Scoring
- +100 per checkpoint, -25 per muddy puddle touched, +300 and a time bonus at the gate.
- Scores are shown for fun only. Nobody wins; the goal is that everyone reaches the gate.
- Play mode is together: one player at the keys, the rest watch.

## 6. End
The portal opens and the magic gate glows. The run ends there for everyone. No winner is named; the end card reads "Everyone reached the gate."

## 7. Playtest questions
- Do players slow down and look around in the second half?
- Ask one question after: on 1 to 5, how calm do you feel now compared to before?
- Does the four-year-old reach the gate without help?
- Do the older players find the walk too easy? If so, add one more stop with a small choice of path, not a faster clock.
- Are the puddles easy to see and step around?

Said to the creator: This is a walk with no jumping, climbing or fighting: the player only walks between stops and steps around the muddy patches, as you asked. There is no clock, so nothing ever stops the walk. Scores are shown but nobody is named a winner, because the game ends for everyone at the gate.

## Build plan

1. Genre: runner, PC keyboard (WASD), single player at the keys, others watch. No real floor.
2. Time limit: none (null). Nothing on a clock ends or cuts off the walk.
3. Route: 5 checkpoints plus the portal (6 stops total), each 2.5 to 9 m apart, so the route is about 15 to 45 m. Engine range allows 4 to 10 checkpoints; 5 is kept to match the brief.
4. Checkpoint order: 1 Roses bed, 2 Pond, 3 Apple tree, 4 Herb corner (story line only), 5 Magic gate portal is the finish. Garden gate is the start point with an intro card, not a scored checkpoint.
5. Checkpoint labels (shown about 2 s on arrival, arrival verbs or story lines only, no hand or speech verbs):
   - Roses bed: "Find the roses in bloom"
   - Pond: "Watch the lily pads drift"
   - Apple tree: "See the apples swaying"
   - Herb corner: "Smell the mint and thyme" (story line, no action)
   - Magic gate: "The gate glows for everyone"
6. Hazards: 3 muddy puddles, each about 0.8 m radius, placed beside the main line, never across it, each clear of checkpoints. Touching one sends the walker back a short way along the path.
7. Scoring (engine rule): +100 per checkpoint, -25 per puddle touched, +300 and a time bonus at the portal. Shown for fun only.
8. Rules shown to the player (3 to 5 short lines, matching the real score):
   - Walk with the keys from stop to stop, in order.
   - Step around the muddy puddles; touching one sends you back a little.
   - Nothing ends the walk. Reach the magic gate at your own pace.
   - No jumping, climbing, fighting or shooting.
9. Ending: portal opens and glows; run ends for everyone; end card reads "Everyone reached the gate." No winner named.
10. Lighting: daylight, soft pastel low-poly garden, warm afternoon sun, open sightlines to the next stop. No night, spooky or neon preset.
11. Scenery: lawns, flower beds, tree-lined path, roses, pond with lily pads, apple tree, herb corner, magic gate. Scenery animations loop continuously, not on arrival.
12. Audio: only built-in short tones on arrival; no music or voice designed in.
13. Pacing: second half no faster than the first; no speed changes.
14. Playtest hooks: note whether players slow and look around in the second half, whether the four-year-old reaches the gate unaided, and whether the puddles are easy to see.

Said to the creator: The walk is built as a single-player keyboard garden stroll with no clock, five stops and a magic gate, as you described. Each family member can take a turn at the keys while the others watch, and nobody is named the winner. The engine still counts points for fun, so the scores will show on screen even though nobody wins. Nothing ends the walk early.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose the runner genre for a gentle garden walk: gn-runner-calm-tour; Keep hazards few, far from the main line, and soft: th-mda-submission; Use a loop-style route that returns near the start: th-mda-submission; Set no time limit so no clock can end the walk: th-mda-submission; Keep animals and garden scenes friendly, with soft hazards: cu-farm; Keep the game for shared family play with no ranking: th-walk-in-casual-play-needs-instant; Time limit is null, no clock: none; Winner rule is nobody wins, everyone reaches the gate; the engine has no ranking for this path: none; Daylight lighting preset, not night or spooky: none; Runner hazards kept to about 0.8 m radius and spacing 2.5 to 9 m within engine limits: none; Play mode is together, as the creator chose: none

**Prototype:** Storybook low-poly soft pastel daylight look: pt-style-storybook; Wide loop route with open sightlines and invitation-style labels: pu-calm-tour-route; Labels point at scenery and use arrival verbs or story lines: st-label-safe-verbs; Invitation wording on the intro card and calm sensory nouns in labels: st-feel-submission-words; No time limit and gentle hazards that only nudge the walker back: gn-runner-calm-tour; Playtest by timing each half and asking a 1 to 5 calm rating: pu-measure-calm; Route of 5 checkpoints plus portal within 2.5 to 9 m spacing: none; Hazards placed beside the route, not across it: none; No time limit, so the time limit is null: none; Winner is not named; the game ends for everyone at the gate: none

**Build:** No time limit, time_limit null, nothing cuts off the walk: [gn-runner-calm-tour]; PC keyboard runner, 5 checkpoints plus portal, no room size questions: [gn-runner-pc]; Checkpoint labels use arrival verbs or story lines, no hand or speech verbs: [st-label-safe-verbs]; Scoring fixed at +100, -25, +300 with time bonus, rules written from it in 4 lines: [gn-runner-scoring]; Runner core loop: walk in order, step around hazards, touch checkpoints, reach portal: [th-core-loop-per-genre]; Calm daylight theme, scenery labels pointing at the garden, 3 soft puddles beside the line: [gn-runner-calm-tour]; Hazard circles about 0.8 m, checkpoints 2.5 to 9 m apart, route within the engine limits: engine limits; Single player at keys, no winner, nobody ends the run early: creator brief; Daylight lighting, not night, spooky or neon: creator brief; Scenery animations loop continuously; audio limited to built-in tones: engine limits; Garden gate kept as start point with intro card, not a scored stop: none
