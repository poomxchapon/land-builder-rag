## Options

### 1. Hop to the Sparkly Door
- **Genre:** runner
- **Pitch:** A short bright path of 5 checkpoints, each a giant toothbrush, floss ribbon or smiling tooth, leading to a sparkly portal door. Arrow keys or WASD only. No hazards, so nothing ever sends a child back.
- **Core loop:** Walk to the next glowing checkpoint, read its short label (1 to 3 words), repeat until the door. After 30 s with no key press the game returns to the start screen for the next child.
- **Why it fits:** Settles 'hop along a path' as a gentle walk with no failure, a short route (about 25 to 30 m, under a minute of walking) and no scores or timer. Fits ages 4 to 11 and a child leaving mid-game when called.

### 2. Floss Loop Stroll
- **Genre:** runner
- **Pitch:** A longer winding route of 8 checkpoints in a soft morning light that loops back near the start, with 1 or 2 silly 'sugar bug' hazard circles placed far from the line. Checkpoint labels tell tiny tooth-care tips.
- **Core loop:** Follow the loop, dodge the rare bug circle, reach the door. Siblings hand over the keyboard after each finished walk.
- **Why it fits:** Settles 'about 3 minutes' differently: a longer route (about 60 to 70 m, roughly 30 s of clean walking, so the rest comes from reading and wandering) with a touch of light challenge for the 9 to 11 year olds. Differs from option 1 in route shape and hazards.

### 3. Tooth Fairy Puzzle Hop
- **Genre:** tactics
- **Pitch:** 3 small boards where a rook, then a bishop, then a knight collects shiny teeth in order, with no guards. Boards use the mouse, not the keyboard.
- **Core loop:** Click squares to move the piece and capture 2 to 3 targets in order, finish the board, then the next.
- **Why it fits:** Tests the assumption that a walk is the right shape: it gives a thinking game with a clear goal. It breaks the 'simple keyboard' and 'hop along a path' wishes (the engine plays tactics with the mouse and ends with a time and hits tally, and it keeps a leaderboard), so it is here to test the assumption, not to be picked.

Ruled out: battle (A sword fight does not fit a nervous-child waiting room with a no-sharp-things, no-scores wish, and it has no way to be walked away from gently.)

## Pick

**Hop to the Sparkly Door.** It matches the creator's main wishes: a hop along a path to a sparkly door, keyboard only, cheerful, no scores, and fine to abandon. It is the calmest shape and is easy to understand in under 30 seconds.

Said to the creator: 1) The tool's runner has a built-in score (+100 per checkpoint, +300 at the door) and cannot be switched off from the design side, and tactics also keeps a leaderboard. I will keep scores out of the design and labels, and I suggest hiding the results screen if the kiosk allows it; tell me if that is not possible. 2) On a PC the longest possible route takes about 41 s to walk cleanly, so a 3-minute game from start to door is not reachable by one walk. I suggest treating the 3 minutes as the visit length: the child can walk the route again, or take a longer 8-checkpoint route (option 2). Also, the 30-second idle reset back to the start screen is something I cannot confirm the engine does; it needs to be set up on the kiosk side.

## Prototype decisions

## Hop to the Sparkly Door (prototype)

1. **Look.** Bright, candy-colored path floor in mint and sky blue, with a sparkly portal door at the end. Five big checkpoints: a giant toothbrush, a floss ribbon bow, a smiling tooth, a bubbly toothpaste tube, and a tooth with a star. All shapes are round, soft and silly. No drills, needles or scary tools. No hazards at all.
2. **Story beats.** Start: the child stands at the beginning of a short path and sees the glowing first checkpoint. Middle: each stop shows a 1 to 3 word label for about 2 s. Best moment is checkpoint 3, the smiling tooth, with the door sparkling in view ahead, well before the last third. End: the child steps into the door.
3. **Labels (story lines, no actions the child cannot do).** 1 Big Brush, 2 Silly Floss, 3 Happy Tooth, 4 Minty Fresh, 5 Almost There.
4. **Flow with times.** 0:00 start screen and first view. 0:10 checkpoint 1. 0:25 checkpoint 2. 0:40 checkpoint 3, best view. 0:55 checkpoint 4. 1:10 checkpoint 5. 1:20 portal. Route is 6 legs of 5 m, so 30 m, about 13 s of pure walking at 2.4 m/s. Young children will stop to look, so a real go may take 1 to 2 minutes. The plan keeps a 180 s limit for one go.
5. **Rules the child reads.** Walk with the arrow keys or WASD. Walk to the glowing spots in order. Walk into the sparkly door at the end. There is nothing to avoid.
6. **Scoring.** The engine gives 100 per checkpoint and a portal bonus. There are no hazards, so nothing is ever taken away. The creator wants no scores, see the note to the creator.
7. **What happens at the end.** Reaching the door ends the go. If the child walks away, the go is cut off at 180 s at the latest.
8. **Playtest questions.** Do 4 year olds find the next glowing spot without help? Do 11 year olds find it too babyish? Do parents and siblings read the labels aloud? Does a child who walks away leave the screen in a state the next child understands?

Said to the creator: Your 'hop' becomes a gentle walk with the arrow keys or WASD, because this runner has no jumping; there are no hazards, so nobody is ever sent back. Two things differ from what you asked: the engine counts a score (100 per checkpoint plus a portal bonus) and I cannot promise it can be hidden, and I cannot confirm it can return to the start screen after 30 s of no key press. The nearest thing it does is cut a go off at the time limit, which I kept at 180 s. The route takes only about 13 s of pure walking, so the cutoff will rarely matter; a limit of about 40 s or less would reset sooner, but that is your call and it would shorten the whole session too.

## Build plan

1. Genre runner on PC, solo, 1 player at once, arrow keys or WASD only. The child walks; there is no jumping, so 'hop' is a gentle walk.
2. Route: 5 checkpoints, 5 m between every stop, including start to first stop and last stop to the sparkly portal door. That is 6 legs, 30 m, about 12.5 s of pure walking at 2.4 m/s. Young children will stop and look, so a real go is about 1 to 2 minutes.
3. Hazards: 0. Nothing ever sends a child back.
4. Time limit for the go: 180 s, kept from the brief (3 min). It will almost never decide anything, because a clean run is about 13 s.
5. Checkpoints in order, each a big round, soft, silly shape with a 1 to 3 word label shown for about 2 s: 1 Big Brush (giant toothbrush), 2 Silly Floss (floss ribbon bow), 3 Happy Tooth (smiling tooth), 4 Minty Fresh (toothpaste tube), 5 Almost There (tooth with a star).
6. Best moment is checkpoint 3, the smiling tooth, at the middle of the route (well before the last third), with the sparkly door visible ahead.
7. Look: candy mint and sky-blue path floor, bright sparkly portal door at the end. No drills, needles or scary tools anywhere.
8. Rules the child reads, kept true to the engine: Walk with the arrow keys or WASD. Walk to the glowing spots in order. Walk into the sparkly door. There is nothing to avoid. If you walk away, the game stops by itself after a while and a grown-up can start it again.
9. Ending: reaching the door ends the go with a kind, cheerful last card. If the 180 s run out first, the last card says kindly 'Great walking! The door will wait for you.' with no failure wording.
10. Score: the engine adds 100 per checkpoint and a portal bonus. No wording about winning, points, ranking or leaderboard in the story text, labels or rules.
11. Playtest: can 4 year olds find the next glowing spot alone, do 11 year olds find it too babyish, does a walked-away screen make sense to the next child.

Said to the creator: This game has the child walk to the door, not hop, because the runner engine has no jumping. 1) The engine cannot restart after 30 s of no key press: a go ends at the portal or at the time limit, so the plan keeps your 180 s and a staff member restarts the start screen after a child leaves. A clean run is only about 13 s, so 180 s will rarely cut anyone off; I can set a turn of at most about 40 s if you want walked-away screens to clear sooner, but only you change that number. 2) The engine always counts 100 per checkpoint plus a portal bonus and may show it on the final card. I cannot switch scoring off, so I kept all score, winner and ranking wording out of the game text; do you want to check how the final card looks in a test?

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":0,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}

**Options:** Listed more shapes than kept, three options differing on route shape, hazards and genre, one breaking the assumption: rv-options-list-more-than-you-keep; Calm no-timer runner with few or no hazards, soft light, no leaderboard: th-mda-submission; Instant goal, soft failure, no rankings, brief rounds: th-walk-in-casual-play-needs-instant; Short labels of 1 to 3 words and about 4 to 5 checkpoints for young children, no tactics guards: pu-edu-age-bands; Route length and clean-run time limit of about 41 s on PC: runner on PC engine limit; Tactics boards use the mouse and have no guards in option 3: tactics engine limit; Battle ruled out for tone and no-scores wish: none

**Prototype:** 5 checkpoints, 5 m apart, 30 m route, no hazards: none; Labels are short story lines with no hand or speech verbs: st-label-safe-verbs; Best moment at checkpoint 3, before two thirds of the route: rv-race-not-finished; Time limit kept at 180 s and explained that a clean run is far shorter: rv-furthest-at-cutoff; Roughly 15 s between checkpoints, short loop pacing: pt-flow-runner-2min; Walking instead of hopping, 2.4 m/s, no jump: none; Score shown honestly as the engine's rule, with no claim it can be hidden: none; Solo play, one child at the controls: none

**Build:** Route of 5 checkpoints at 5 m spacing, 30 m, about 13 s clean run, 0 hazards: engine limits (runner on PC); Time limit 180 s kept from the brief, with a note that it will rarely decide, and an offer of about 40 s: cs-time-limit-range; Kind time-out line on the last card and best moment at checkpoint 3, before the last third: rv-race-not-finished; Each checkpoint label is a short story stop in fixed order, with no free-order collecting or bag: cs-inventory-wish; Told the creator the engine score cannot be turned off and the 30 s idle reset is not an engine feature: engine limits (runner on PC)
