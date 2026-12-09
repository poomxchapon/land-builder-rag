## Options

### 1. Word Walk
- **Genre:** runner
- **Pitch:** A short PC walk with WASD through 6 to 8 checkpoints. Each checkpoint shows one English word in a daily-life order (for example a morning routine). The student says the word aloud, then walks on. A few soft hazard circles only send the student back a little. The portal ends the turn.
- **Core loop:** Walk to the next checkpoint, read the word on screen, say it aloud, avoid the circles, reach the portal. Turns of 2 minutes, one student at a time, class watches the big screen and helps with the words.
- **Why it fits:** It matches the pitch exactly: checkpoints in order, dodging obstacles, a warm-up. Hazards only send you back, so mistakes are soft. The word label shows for about 2 s, so the teacher or class can lead the saying aloud. It settles 'obstacles' as gentle circles, not enemies.

### 2. Word Walk Score Chase
- **Genre:** runner
- **Pitch:** Same walk, but the longest route (10 checkpoints, 9 m apart, about 41 s clean) with more words. Each student runs it again and again inside the 2 minutes and tries to beat their own best score. Class cheers, no ranking is required.
- **Core loop:** Run the course, say each word, finish at the portal, restart and improve the score. Points: checkpoints, fewer hazard steps, time bonus.
- **Why it fits:** It fills the full 2 minutes with a real goal, which settles 'a turn of 2 minutes' as repeated short runs instead of one run that ends early. A personal best keeps it light, not a contest between countries or levels.

### 3. Word Moves (chess puzzle)
- **Genre:** tactics
- **Pitch:** A calm 6 x 8 chess-piece puzzle in 3 boards. The student clicks squares to capture targets in order, with one slow guard. Each target is a picture with an English word to say aloud.
- **Core loop:** Click to move the piece, capture the targets in order, say each word, watch the slow guard. Same boards for everyone, so students can compare.
- **Why it fits:** It breaks the assumption that the game must be a walk. It is quieter and thinking-based, but it needs mouse skill and chess knowledge, has no time limit so 2 minutes is not guaranteed, and does not match 'run through checkpoints'. It is a test, not the pick.

Ruled out: battle (Sword fighting and a boss do not fit a relaxing warm-up where nobody should feel embarrassed, and the creator asked to run through checkpoints.)

## Pick

**Word Walk.** It is the closest to what the creator asked for: run through checkpoints in order, dodge obstacles, and say a word at each one. It is easy to understand in 30 seconds, mistakes cost little, and it feels light for adults of low to middle English level.

Said to the creator: 1) The game cannot hear or check speech, and players cannot type. Saying the word aloud is a classroom habit: the word shows for about 2 s at each checkpoint, and you or the class lead the saying. 2) On PC the longest course takes only about 41 s to run cleanly, so a 120 s turn will usually be finished and the time will not decide anything. I kept your 2 minutes in the plan. You could shorten a turn to about 40 s, or let the score decide who is best. You choose the number.

## Prototype decisions

## Word Walk: prototype

### 1. Look
A bright, calm morning-home path in soft colors (warm yellow, sky blue, white). Simple scenery models beside each stop show the word, for example a bed, a toothbrush, a coffee cup. Hazards are soft, round, pale-pink circles, 0.8 m in radius, easy to see on the big screen. Big, clear text.

### 2. Story beats (a morning routine, 8 checkpoints, 9 legs of 8 m, 72 m route)
1. Bed
2. Shower
3. Toothbrush
4. Shirt
5. Breakfast (the best moment: a warm sunny view, placed by two thirds of the route)
6. Coffee
7. Bag
8. Bus
Then the portal. The labels are single nouns, so they never name an action the player cannot do.

### 3. Flow with times (one student, 120 s turn)
- 0:00 Start card with very simple words: 'Walk. Say the word. Go to the next one.'
- 0:10 Legs 1-2 (Bed, Shower): no hazards, easy walk.
- 0:35 Legs 3-4 (Toothbrush, Shirt): 1 hazard each.
- 1:00 Leg 5 (Breakfast): 1 hazard. Best view of the course.
- 1:20 Legs 6-8 (Coffee, Bag, Bus): 2 hazards in total, then a calm stretch.
- 1:45 Portal. End card.
- 2:00 Time-out if not finished.
A clean walk takes about 30 s. The rest of the time is for the class to say each word aloud, so most students will finish.

### 4. Rules the player reads (very simple English)
- Use W A S D to walk.
- Go to the checkpoints in order.
- You see a word. Say it out loud.
- Pink circles send you back. It is OK.
- Reach the portal. You are done.
- Time is 2 minutes. If time ends, your checkpoints still count.

### 5. Scoring
100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the portal. Winning is not the point. The teacher may write each score on the board if wanted.

### 6. Ending
Portal: a happy card, 'Well done!'. Time-out: a kind card, 'Nice walk! You reached checkpoint N. Great words!' The teacher then calls the next student.

### 7. Plan numbers
8 checkpoints, 5 hazards, time limit 120 s, 1 player at once.

### 8. Playtest questions
- Is 2 s on screen enough for the class to say the word together?
- Do slower students feel relaxed, or rushed by the 2-minute turn?
- Do the pink circles feel gentle or annoying?
- Are all 8 words clear from the scenery models alone?
- Can the 15-minute warm-up fit every student?

Said to the creator: 1) The game cannot stop the student until the word is said, and it cannot hear speech. Each word shows for about 2 s as the student arrives, so you or the class lead the saying aloud, and the student can wait before walking on. 2) A clean walk of this course takes about 30 s (8 checkpoints, 8 m apart), so almost everyone will finish inside your 120 s. I kept 120 s because the class needs time to say the words. If you want a turn to end sooner, a turn of about 40 s is possible, or you can decide by score. Only you can change the number. Hazards send the student back to the last checkpoint, and each hit takes 25 points.

## Build plan

1. Genre: runner, PC, keyboard WASD, solo, 1 player at once. Title: Word Walk.
2. Route: 8 checkpoints in order, 9 legs of 8 m each (start to Bed, 7 legs between checkpoints, Bus to portal), 72 m total. Clean run about 30 s at 2.4 m/s.
3. Checkpoint labels, in order: Bed, Shower, Toothbrush, Shirt, Breakfast, Coffee, Bag, Bus. Each label is one English word (lang en) with a clear scenery model beside the stop (bed, shower, toothbrush, shirt, breakfast plate, coffee cup, bag, bus). The engine shows each label for about 2 s.
4. Best moment: Breakfast is checkpoint 5, at 40 m of 72 m (55%), before two thirds (48 m). Give it the warm sunny view and the clearest scenery.
5. Hazards: 5 pale-pink circles, radius 0.8 m. Legs 1-2: none. Legs 3-4: 1 each. Leg 5: 1. Legs 6-8: 2 in total, then a calm stretch to the portal. Keep each circle off the straight line enough to be easy to walk around on the big screen.
6. Time limit: 120 s (one student's turn). If time ends, the points already earned count.
7. Score (engine, fixed): +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the portal. No stars or extras.
8. Look: warm yellow, sky blue and white, calm morning-home path, big clear text for a classroom screen.
9. Rules shown to the player (5 short lines): Use W A S D to walk. Go to the checkpoints in order. You see a word. Say it out loud. Pink circles send you back. It is OK. Reach the portal. Time is 2 minutes. Your checkpoints still count.
10. Start card: 'Walk. Say the word. Go to the next one.'
11. End cards: portal gives 'Well done!'. Time-out gives 'Nice walk! You reached checkpoint N. Great words!' Teacher then calls the next student.
12. Plan numbers: units 8, hazards 5, time_limit_s 120, turn_limit_s 120, players_at_once 1.
13. Teacher notes: the game does not listen or wait for speech. The class and teacher lead saying each word while the label shows and as the student walks. Scores on the board are optional.
14. Playtest: is 2 s enough to say the word, do slow students feel rushed, are the circles gentle, are all 8 models clear, do 15 minutes fit every student (about 7 turns of 2 min, fewer if cards and changeovers take time).

Said to the creator: This builds what you asked for: a walk through checkpoints in order, each showing an English word, with soft pink circles to avoid. Two points. 1) A clean walk of this 72 m route takes only about 30 s, so a 120 s turn will almost always be finished and the time cutoff will not decide anything. I kept your 120 s because the class needs time to say each word; if you want a tighter turn, about 40 s or less would work, or you can rank students by score instead. 2) The game cannot hear voices or wait for speech: each word shows for about 2 s, then the student can walk on, so you and the class lead the saying aloud. I also cut the player rules to 5 short lines to match what the game really does.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":8,"hazards":5,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** PC keyboard runner, no room size or Quest fields: rv-platform-not-a-target; Three options differing in genre, goal structure and time, one that breaks the assumption: rv-options-list-more-than-you-keep; One word per checkpoint in a story order, say aloud led by the teacher, labels in simple English: pu-edu-english-vocab; Soft failure, optional ranking, quick-to-understand goal: th-walk-in-casual-play-needs-instant; Turn length 120 s kept, clean run about 41 s, longest route 10 checkpoints at 9 m: runner on PC limit; Tactics option uses 3 boards, 1 slow guard, mouse clicks, no time limit: tactics limit; Tactics shown as a quiet alternative with the same boards for all: gn-turn-taking-tactics-time-trial; Battle ruled out for mood: none

**Prototype:** Kept the turn at 120 s and told the creator the course takes about 30 s clean: rv-furthest-at-cutoff; 8 checkpoints with morning routine words, one word each, picture-clear models: pu-edu-english-vocab; Labels are single nouns, no verbs the player cannot do: st-label-safe-verbs; Best moment at Breakfast by two thirds of the route, kind time-out card, checkpoints at time-out count: rv-race-not-finished; Hazards ramp: none at first, few later, calm stretch at the end: pt-flow-runner-5min; Spacing 8 m, 8 checkpoints, 0.8 m hazards, WASD walk, score formula, label shown about 2 s, no speech check: engine limits; Chose the 8 words, the soft look and the 5 hazards myself: none

**Build:** Time limit 120 s kept as one student's turn, with honest note that clean run is about 30 s: [cs-time-limit-range]; Explained that the cutoff will not decide and offered a turn of at most about 40 s or score ranking: [rv-furthest-at-cutoff]; Breakfast best moment at checkpoint 5 (55% of route), time-out card is kind and checkpoints count: [rv-race-not-finished]; 5 short rules and score matching the engine, no invented extras: [gn-runner-scoring]; One noun per checkpoint in daily-routine order, 8 words with picture models, teacher leads speaking: [pu-edu-english-vocab]; 8 checkpoints, 8 m legs, 72 m route, 5 hazards of 0.8 m radius, label shown about 2 s, no voice or audio features: [Engine limits: runner on PC]; Did not copy the gamer speedrun example or its tight limits: none
