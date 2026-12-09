## Options

### 1. Garden Stroll to the Glowing Door
- **Genre:** runner
- **Pitch:** A slow walk through a lantern-lit garden on the lounge TV. Residents press the arrow keys, with a carer beside them, past roses, a fountain and a bench, to a glowing doorway. There is no clock, so a tea break just waits.
- **Core loop:** Walk to each scenery checkpoint in order, read its gentle label, and keep going. One or two slow hazard rings sit well away from the line; stepping in just nudges you back to the last stop. At the portal everyone can clap.
- **Why it fits:** Settles 'gentle path' as a runner with 4 to 5 widely spaced checkpoints, no time limit, soft morning light and almost no hazards. Seated PC play with big keys suits shaky hands, and the carer can call out the next sight.

### 2. Garden Walk with a Cheering Watcher
- **Genre:** runner
- **Pitch:** The same kind of garden route, but shaped as a loop that returns near the start, so the doorway glows right in front of the lounge audience. Players take turns, and watchers call out the next flower to find.
- **Core loop:** One resident walks at a time while the room names the next sight. Zero hazards, so nothing ever sends anyone back. When the portal is reached the room claps, then the next person takes the keys.
- **Why it fits:** Settles 'watching on the big screen' as the main way of playing: turns and a cheering room, with no leaderboard or race. It differs from option 1 by having no hazards at all and a loop route built for the audience.

### 3. Garden Gate Puzzle
- **Genre:** tactics
- **Pitch:** A quiet chess-piece puzzle on a garden board: capture 2 or 3 flowers in order with a gentle piece, no guards, and the last board ends at the garden gate.
- **Core loop:** Click a square to move the piece, take the targets in order, and finish the board. Guards are set to 0, so nothing moves on a beat.
- **Why it fits:** Breaks the assumption that the game must be a walk. It tests whether thinking suits some residents better than steering. It is not the pick: the engine plays boards with the mouse, not the arrow keys, it adds a clock and 5 s hits, and it has 3 hearts, which clash with 'no losing'.

Ruled out: battle (Fighting and a boss feel like losing and conflict, and the creator wants a peaceful garden walk that never distresses residents.)

## Pick

**Garden Stroll to the Glowing Door.** It matches the pitch (arrow keys, a path to a glowing doorway) and the interview (no timer, very few slow hazards, gentle return, a happy ending). Option 2 is a close variant that can be used for turn-taking by simply passing the keyboard.

Said to the creator: Two things to know. First, the engine's hazards always send the player back to the last checkpoint and take 25 points off the score, so being sent back cannot be made fully painless; I will keep hazards to one or two, slow and far from the main line, and leave the score off the screen focus. Second, the game plays solo with no timer, and friends can take turns or watch, which fits the lounge. The only sound is short built-in tones, no music.

## Prototype decisions

# Garden Stroll to the Glowing Door: prototype

## 1. Look
- Storybook low-poly: soft pastel colours, gentle painterly gradients on flat facets, warm morning sun, calm cozy mood.
- Big, clear shapes readable on a lounge TV from across the room. Few props, wide open lawn so the next stop is always in view.
- Slow animated scenery where the models allow it (a turning windmill, a trickling fountain). Floating lanterns and falling petals as calm decoration.
- The portal is a warm glowing doorway in a garden wall.

## 2. Story beats
1. Start: the gate of the garden, morning light.
2. Roses: "The roses are out this morning."
3. Fountain: "Listen to the fountain."
4. Bench: "Rest by the old bench."
5. Lantern tree: "See the lanterns glow."
6. Portal: the glowing doorway. Everyone can clap.

Labels are lines of story or arrival verbs (see, listen is avoided if it implies a task, so keep as a soft invitation), never hand actions.

## 3. Flow with times (no clock)
- 5 checkpoints plus the portal, 3 m apart, so the route is 18 m: about 8 s of pure walking at 2.4 m/s. With pauses to look and chat, expect 3 to 6 minutes. Nothing counts down, so a tea break simply waits.
- Start, walk to the roses (3 m), fountain (3 m), bench (3 m), lanterns (3 m), then portal (3 m).
- Each label shows for about 2 s on arrival with a short tone. The carer can read the next sight aloud.
- One slow hazard: a ring of sleeping frogs near the fountain, about 0.8 m radius, well off the straight line.

## 4. Rules the player reads
- Press the arrow keys to stroll through the garden.
- Visit each glowing stop in order.
- Step around the sleeping frogs. If you wander in, you are gently sent back to the last stop.
- The doorway waits at the end. There is no clock, take all the time you like.

## 5. Scoring
- The engine gives +100 per checkpoint (500), -25 if the frog ring is touched, and +300 plus a time bonus at the portal. The score is not shown as a goal and is never framed as winning or losing. The carer need not mention it.

## 6. End
- The portal glows and ends the run. Carers and friends clap. The run cannot fail; being sent back only returns the walker to the last stop.

## 7. Playtest questions
- Do residents walk slower in the second half than the first, and stop to look around?
- Is the frog ring ever hit, and does the nudge back cause distress or a smile?
- Can the carer and resident read the labels from the TV easily?
- On 1 to 5, how calm do you feel now compared to before?
- Did anyone hurry to the doorway? If so, what pushed them?

Plan: 5 checkpoints, 1 hazard, no time limit, no turn limit, 1 player at once.

Said to the creator: This fits as a runner: walk with the arrow keys through 5 stops to the glowing door, with no timer. Two things to know: the engine always shows a score (100 per stop, plus a portal bonus), so we keep it quiet and not framed as winning; and the one hazard can send a walker back to the last stop, which we make a gentle sleeping-frog ring set well off the path. Do you want that ring kept, or removed so nothing can send anyone back at all?

## Build plan

1. Game: runner on PC, solo, 1 player at once, no time limit (null), no turn limit. Shown on the lounge TV with a carer beside the walker.
2. Route: 5 checkpoints plus the portal, 4 m apart on every leg (start to first, between stops, last to portal). Route length 24 m, about 10 s of pure walking at 2.4 m/s. Expect 3 to 6 minutes with pauses.
3. Checkpoint order and labels (story lines, no actions): 1 Roses: "The roses are out this morning." 2 Fountain: "The fountain is sparkling in the sun." 3 Bench: "The old bench waits in the shade." 4 Lantern tree: "See the lanterns glow." 5 Garden wall arch: "Almost at the doorway." Then the portal: a warm glowing doorway in the garden wall.
4. Hazard: 1 ring of sleeping frogs, radius 0.8 m, placed about 2 m to the side of the straight line near the fountain, so it is only touched if the walker wanders. Touching it sends the walker back to the last stop (engine: -25 per hazard step).
5. Look: storybook low-poly, pastel, warm morning sun, wide open lawn, few big props readable from across the room. Animated scenery (fountain, windmill) loops all the time. Floating lanterns and falling petals as decoration. No void floor, no dark or spooky lighting.
6. Score: engine fixed (+100 per checkpoint, -25 per frog touch, +300 plus time bonus at the portal). Not framed as winning or losing and not described as a goal on screen.
7. Rules shown to the player (4 short lines): Stroll through the garden with the walking keys. Visit each glowing stop in order. Sleeping frogs gently send you back to the last stop. The doorway waits at the end, so take all the time you like.
8. Intro card wording: "Take a slow walk through the lantern garden." Invitation tone, no words like hurry, danger, fail or lose.
9. End: the portal glows and ends the run. Carers and friends clap. The run cannot fail.
10. Playtest: do residents slow down and look around, is the frog ring hit and does the nudge cause a smile or distress, can the labels be read from the TV, did anyone hurry and what pushed them.

Said to the creator: 1. The engine walks with the W, A, S, D keys on PC, so I cannot promise the arrow keys you pictured. Suggest sticking large coloured labels on those four keys, or letting the carer point to them. 2. I changed three things from the prototype: the labels "Listen to the fountain" and "Rest by the old bench" became story lines, because the game cannot play real sound or let the walker sit, and I widened the stops to 4 m apart for a calmer walk. The engine also adds a small speed bonus at the doorway, which cannot be turned off, so the game will not show the score.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":1,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Three shapes differing on genre, hazards, and way of playing; one breaks the walking assumption: rv-options-list-more-than-you-keep; Runner with no time limit, 0 to 2 far hazards, soft light, loop route: th-mda-submission; Labels that point at garden scenery, 0 to 1 hazards, no race: gn-runner-calm-tour; Seated PC play suits residents: sp-seated-alternative; Watchers have a role calling the next sight, no leaderboard: th-mda-fellowship; Tactics option uses 0 guards and 2 to 3 targets, beat kept at 3.5 s if any: gn-tactics-hard-without-fast-beat; Time limit null; solo play; hazard penalty and return behaviour; tactics mouse-only and clock: none; Mistakes cost little, clear goal in 30 seconds: th-walk-in-casual-play-needs-instant

**Prototype:** No time limit, null limits: st-feel-submission-words; 5 checkpoints 3 m apart, open sightlines, straight easy route: pu-calm-tour-route; Only 1 hazard, shown as sleeping frogs: gn-runner-calm-tour; Labels as gentle story lines with no hand verbs: st-label-safe-verbs; Storybook pastel morning look: pt-style-storybook; Playtest asks about slowing down and a 1 to 5 calm rating: pu-measure-calm; Spacing 2.5 to 9 m, 4 to 10 checkpoints, score rules: engine limits

**Build:** No time limit, no turn limit, solo play: [gn-runner-calm-tour]; One hazard only, sleeping frogs placed well off the line, 0.8 m radius: [st-feel-submission-words]; Checkpoints 4 m apart, 5 checkpoints, inside the 2.5 to 9 m and 4 to 10 limits: [gn-runner-calm-tour]; Labels rewritten as story lines that name no action (fountain and bench changed): [st-label-safe-verbs]; Told the creator the engine uses WASD, not arrow keys: [gn-runner-pc]; Rules kept to 4 short lines matching the real score, no invented collectibles or stars: [gn-runner-scoring]; Each checkpoint is scenery, and the engine's +100 per checkpoint is the only count, with no HUD rows: [cs-inventory-wish]; Intro card as an invitation, no clock or alarm words: [st-feel-submission-words]; Animated scenery loops all the time and no audio is designed around, only short tones on arrival: none
