## Options

### 1. Quest of the Last Knight
- **Genre:** runner
- **Pitch:** A calm walk on PC with the keys: you are a young knight-courier carrying a banner through the forest to the dragon's gate. Each checkpoint is a waypoint in the courier's story, labelled in the knight's voice (for example 'Light the first watch fire').
- **Core loop:** Walk to each checkpoint in order, avoid the slow hazard circles, and reach the portal at the end of the route, which ends the chapter. No clock can end the run.
- **Why it fits:** Walking is the gentlest movement the engine offers, and the route is fixed, so the boy can settle into it. Settles 'sword battle' is not required here; it settles 'play at his own pace' by making the pace the player's alone. Fits the role-based fantasy of being a traveller.

### 2. Chapters of the Knight
- **Genre:** battle
- **Pitch:** Short sword chapters in a friendly forest, alternating clear chapters with a collect chapter of few enemies, ending in one final dragon-like warrior boss with a fixed look.
- **Core loop:** Swing the sword at a few grunts and shields per chapter, collect items in the recovery chapter, then face the boss in the final chapter after a lighter chapter.
- **Why it fits:** Settles 'sword battle' directly, and the swing count stays low for tired arms. Its weakness is that the boss is a crowned warrior rather than a dragon, and each chapter includes swings that may tire him.

### 3. The Knight's Crossing
- **Genre:** tactics
- **Pitch:** A knight moves across 6 x 8 boards, taking targets in order past slow guards, with the final board as the dragon's castle.
- **Core loop:** Click squares to move the knight, capture targets in order, and avoid guards that move on slow beats of 3.5 s.
- **Why it fits:** Settles 'chess-piece puzzle' as a quiet thinking game. It breaks the assumption that the boy wants action at all, but it is not picked because mouse-clicking is not the keyboard the clinic has.

Ruled out: battle (Not ruled out; kept as option two.); tactics (Not ruled out; kept as option three. The creator's keyboard-with-big-keys setup suggests the runner.)

## Pick

**Quest of the Last Knight.** The runner keeps the calm pace the creator asked for, has no clock that can cut him off, and gives a walking knight-courier role that matches his love of knights without fast reactions. The creator's sword-battle wish is not kept in this pick.

Said to the creator: The runner pick drops the sword fighting you asked for: the boy walks a knight-courier route instead of swinging a sword. If you want the sword and the final dragon, option two is the alternative. Nothing in this game will end play on a timer, and nothing the boy sees will show points.

## Prototype decisions

# Quest of the Last Knight: prototype (runner, PC keyboard)

## 1. Look
- Storybook low-poly, soft pastel colours and gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood.
- A forest path of soft green and honey tones, a banner-carrying knight seen from behind, the dragon's gate far ahead in pale gold.
- Big, clear checkpoint markers (a small warm lantern-post shape) so the next stop is always easy to spot.
- Hazard circles are soft rose-red rings on the path, never harsh or flashing.
- Scenery animations, if any, loop gently and do not react to the player.

## 2. Story beats
The player is a young knight-courier carrying a banner to the dragon's gate. Each checkpoint is a waypoint in the courier's journey, labelled with a short verb-first line in the knight's voice:
1. Light the first watch fire
2. Greet the old oak
3. Cross the stone bridge
4. Wake the sleeping sentry
5. Ring the forest bell
6. Visit the river shrine
7. Pass the mossy gate
8. Find the dragon's road
The portal at the end is the dragon's gate. Reaching it ends the chapter with a short closing line on screen.

## 3. Flow (about 5 minutes, no clock)
- 0:00 Intro card: "A banner to carry. A gate to reach. Walk at your own pace."
- 0:15 Checkpoints 1-2, few hazards, teaching how rings send you back.
- 1:30 Checkpoint 3, a calm story turn at the bridge.
- 2:30 Checkpoints 4-5, slightly denser hazards.
- 3:30 A quiet clearing with no hazards: a breath before the end.
- 4:20 Checkpoint 7 with a few hazards.
- 4:40 Checkpoint 8, then the portal.
- 4:50 Closing card. No leaderboard shown.

The route uses 8 checkpoints, spaced 2.5 to 9 m apart, with 6 hazard circles of about 0.8 m radius. Walking pace is 2.4 m/s, so a clean run is about 40 s of walking; the 5-minute length comes from the player's own pace and the reading of labels, not from any timer.

## 4. Rules the player reads
- Walk with the keys to each glowing checkpoint, in order.
- Keep out of the rose-red rings. If you step in one, you are sent back to the last checkpoint you reached.
- Take your time. Nothing ends the walk except reaching the dragon's gate.

## 5. Scoring (silent)
The engine counts points in the background (+100 per checkpoint, -25 per hazard step, bonus at the portal). Nothing the player reads mentions points, score, bonus, ranking or a leaderboard.

## 6. End
Reaching the portal plays the closing card: "The banner is delivered. The dragon waits behind the gate." The chapter ends and the player may start the next chapter whenever they like.

## 7. Playtest questions
- Did the boy understand the rings and walk around them without rushing?
- Did the labels read clearly in the two seconds they show?
- Was the calm stretch at 3:30 a welcome rest?
- Did he feel brave and proud at the gate, not panicked?
- Did he want the next chapter as a reward after the session?

## Note on the dragon
The single final dragon is the gate at the end of this runner. A runner cannot show a fight with it; the dragon is felt through the story and the gate, not battled here.

Said to the creator: This option is a calm walk, not a sword fight: you walk to checkpoints in order and avoid rings, with no jumping, climbing, fighting or shooting. The sword and the dragon appear in the story and at the gate, because a runner cannot hold a battle. Nothing cuts him off and no clock runs; the chapter ends only at the dragon's gate, and the points are counted silently, never shown to him. The route is 8 story checkpoints with 6 soft hazard rings, about 5 minutes at his own pace.

## Build plan

1. Genre: runner, PC, keyboard. Walk with WASD (no jump, climb, fight or shoot).
2. Players: 1, solo. No clock: time_limit_s is null, turn_limit_s is null. Nothing ever cuts the walk off.
3. Route: 8 checkpoints in story order, spaced 2.5 to 9 m apart, first and last spacing included, route about 60 to 80 m so a clean walk is about 30 to 35 s.
4. Checkpoint labels, in order, verb-first and arrival-safe: 1 'Light the first watch fire', 2 'Greet the old oak', 3 'Cross the stone bridge', 4 'Wake the sleeping sentry', 5 'Ring the forest bell', 6 'Visit the river shrine', 7 'Pass the mossy gate', 8 'Find the dragon's road'. Each label shows about 2 s on arrival with a short tone.
5. Hazards: 6 soft rose-red ring circles, about 0.8 m radius, placed on the path as flagged in the flow: 2 in checkpoints 1-2 (gentle, teaching), 1 near checkpoint 3 (story turn), 2 between checkpoints 4 and 5 (slightly denser), 1 between checkpoints 7 and 8. Clearing with no hazards between about 3:30 mark, meaning a stretch of route with none before checkpoint 7.
6. Hazard effect: stepping in a ring sends the player back to the last checkpoint reached. Each hit costs points silently.
7. Rules shown to player (3 lines): 'Walk to each glowing checkpoint in order.' 'Keep out of the rose-red rings. Step in one and you go back to your last checkpoint.' 'Take your time. Only the dragon's gate ends the walk.'
8. Intro card: 'A banner to carry. A gate to reach. Walk at your own pace.'
9. Portal: the dragon's gate at the end, pale gold. Reaching it ends the chapter.
10. Closing card: 'The banner is delivered. The dragon waits behind the gate.' No leaderboard, no score, no points, no bonus, no ranking shown anywhere.
11. Scoring: engine counts silently (+100 per checkpoint, -25 per hazard step, +300 and time bonus at the portal). Nothing the player reads mentions it.
12. Look: storybook low-poly, pastel, warm afternoon sun, soft green and honey forest path, knight with banner seen from behind, big warm lantern-post checkpoint markers, scenery loops gently and does not react to the player.
13. No music, voice or player sound designed; use only short built-in tones.
14. Dragon: not battled. It is felt through the story and the gate only.
15. Playtest checks: rings understood and walked around without rushing; labels readable in 2 s; calm stretch at 3:30 welcome; feeling brave and proud at the gate, not panicked; wanting the next chapter as a reward.

Said to the creator: This is a walking adventure, not a fight: the boy walks the route with the keys and avoids the rose-red rings, so the dragon appears only at the gate and in the story. Nothing on a clock ends the chapter; only reaching the dragon's gate does. Scoring runs silently in the background and is never shown to him.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":8,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking route with no clock that can end the run, for a calm pace: [cs-inventory-wish]; Role of the knight-courier, with labels in the knight's voice: [th-mda-fantasy]; Runner with a fixed route and no clock that can end the run: none; Calm game: no score, points or ranking shown to the player: none; Battle option uses alternating clear and collect chapters with a light chapter before the boss: [gn-battle-goals-for-low-stamina-arms]; Battle option uses a friendly forest theme with 3 to 4 chapters: [gn-battle-kids-ramp]; Tactics option uses guard beats of 3.5 s, the gentlest range: none; Three options differ on genre, goal structure and time: [rv-options-list-more-than-you-keep]

**Prototype:** Storybook low-poly look with soft pastel colours and warm sun: pt-style-storybook; Checkpoint labels are short verb-first story beats (Light, Greet, Cross, Wake, Ring, Visit, Pass, Find): gn-runner-checkpoint-labels; Every label uses an arrival verb the player can perform by walking in: st-label-safe-verbs; Calm stretch at 3:30 after the denser middle hazards: pt-flow-runner-5min; Hazards are rose-red rings, the chapter ends at the portal, the dragon is shown only as the gate: pt-proto-genre-honesty; No score, points or leaderboard in anything the player reads; scoring kept silent: none; No clock; time_limit_s null, chapter ends only at the portal: none; Checkpoints are the collection, touched in fixed story order: cs-inventory-wish; 8 checkpoints and 6 hazards inside the runner limits (4-10 checkpoints, 2.5-9 m spacing): none

**Build:** Runner genre on PC with WASD-style keyboard walking, no room limits, up to 10 checkpoints: gn-runner-pc; Three-line rules naming story items, no score or bonus shown, silent scoring: gn-runner-scoring; Checkpoint labels use arrival verbs (light, greet, cross, wake, ring, visit, pass, find): st-label-safe-verbs; Ordered story checkpoints with labels as the collection, counted by the +100 score: cs-inventory-wish; Gentle ramp of hazards across the route with a calm clearing; no beast or fight: cs-pc-fantasy-story; Time limit null, no cutoff, route length within 2.5 to 9 m spacing and 8 checkpoints: Engine limits: runner on PC, no time limit (creator's words); Solo play, one player at once, no spectator or leaderboard features: Facts of this brief: play mode solo; Hazard circles about 0.8 m radius, sending player back to last checkpoint: Engine limits: runner hazards about 0.8 m; No music or voice; only short built-in tones: Engine limits: runner audio; Dragon not battled, felt through story and gate only: Engine limits: runner cannot show a fight; approved prototype
