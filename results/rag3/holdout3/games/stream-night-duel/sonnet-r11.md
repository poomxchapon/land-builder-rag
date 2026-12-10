## Options

### 1. Crown Breaker: Friday Night Gauntlet
- **Genre:** battle
- **Pitch:** Four punishing chapters of mixed enemies lead to the crowned warrior boss. Chapters alternate clear and survive goals, with shields and a beast early enough to bleed health before the boss. Names and intro card are made for the channel, so chat knows the boss by name.
- **Core loop:** Fight a chapter at high enemy speed, spend health, get a 2.2 s pause and 2 health back, then repeat until the boss. Die and start again, learning each chapter and the boss's patterns.
- **Why it fits:** Settles 'brutal' as a steep ramp that ends at the fixed boss (48 health, at least 12 s of clean hits, in practice many times that). No time limit, so failing over and over is the fun, and the clock counting up gives chat a stat to watch.

### 2. Gauntlet Lite: Boss Rush Feel
- **Genre:** battle
- **Pitch:** Three short, dense chapters at the enemy cap with fast enemies and a beast in chapter 2, so the player reaches the boss quickly and retries often. Each retry is a few minutes, giving chat many boss attempts per stream.
- **Core loop:** Clear a chapter with 9 enemies, survive another, then face the boss. Fast resets mean more rage moments per hour.
- **Why it fits:** Settles 'chat can watch me suffer' as many short attempts. It differs from option one in length and goal mix, trading a long build-up for more boss fights.

### 3. Knight's Gambit: Chat Watches the Board
- **Genre:** tactics
- **Pitch:** Six boards of 6 x 8 with guards on a beat, ending on a queen board with 4 guards, 6 targets and cracked squares. It breaks the assumption that the stream needs a sword fight, testing whether slow thinking under pressure is also good viewing.
- **Core loop:** Click squares to capture targets in order while guards move every 1.5 s. Hits add 5 s and 3 hearts limit mistakes. Viewers see the same boards and can call hints out loud.
- **Why it fits:** Settles 'brutal' as pressure on decisions rather than reflexes. It has no boss and no sword, so it drops the creator's main wish. It is here to test the assumption, not to be picked.

## Pick

**Crown Breaker: Friday Night Gauntlet.** It keeps the sword fight, the chapters and the big boss the creator asked for, at the harshest settings the engine allows. No time limit fits the three-hour stream.

Said to the creator: 1) Viewer voting on the boss's moves cannot be built. The boss's look and behaviour are fixed, and viewers can only watch, so the nearest thing is chat calling advice out loud while you fight. 2) Brutal is made with the chapters and the boss's fixed 48 health: I will use fast enemies, shields, a beast after chapter 1, and a 2.2 s pause between chapters that gives +2 health and cannot be removed. I can set only the boss's name and intro, not its moves.

## Prototype decisions

## Crown Breaker: Friday Night Gauntlet (prototype)

1. **Look.** Dark arena with torchlight and a gold-and-crimson palette, so the red boss rings read clearly on the stream capture. Enemies are large and high contrast for 300 viewers. Key art prompt: over-the-shoulder view of a lone swordsman dashing out of a glowing red ring toward a huge crowned warrior in a torch-lit stone arena, grunts closing in, sparks from a sword swing, no text, logos or interface.

2. **Story beats.** Chat meets the boss by name from the intro card. Chapter lines foreshadow him: chapter 3 says 'The Crown Breaker's hound is loose. Dash its charge, then land the third hit.' Boss name: The Crown Breaker. Boss intro: 'Chat has watched you bleed all night. Dash the red rings, land the third hit, break the crown.'

3. **Flow (4 chapters, then the boss, speeds set per chapter).**
   - Ch1, clear: 6 grunts, speed 1.0. Teaches the 3-hit combo and dash.
   - Ch2, survive 30 s: 7 enemies, grunts and shields, speed 1.1. The third hit breaks shields.
   - Ch3, clear: 9 enemies, grunts, shields and 1 beast (14 health), speed 1.2. The densest chapter and the first health drain.
   - Ch4, survive 40 s: 5 enemies, grunts and shields, speed 1.3. The lightest chapter, kept low because the boss adds grunts.
   - Each cleared chapter gives a fixed 2.2 s pause and +2 health (engine rule, cannot be changed).
   - Boss: 48 health. A first-time clear is roughly 8 minutes in. The boss is down 12 s after arrival at the very earliest, in practice many minutes. Below half health he gets faster with extra rings.
   - Dying restarts the run. The clock counts up with no limit, so 3 hours of attempts fit.

4. **Rules the player reads.** WASD to move, mouse to aim, left click for the sword. Every third hit of a combo does double damage and reaches further. Space or right click dashes and briefly dodges attacks, so use it to leave red rings. The boss slams red rings, calls grunts every few seconds, and gets faster below half health. You have 10 health. Clear chapters end when every enemy is down. Survive chapters end when the timer runs out.

5. **Scoring.** Kills: grunt 50, shield 80, beast 400, boss 2000. 200 per cleared chapter. A win adds a bonus for speed and health left. A result is posted only when the game ends.

6. **End.** Beat the boss and the victory screen shows score and clock time. Die and the run ends, then you restart from chapter 1. Assumed: nothing cuts the session from outside, and you stop whenever you choose.

7. **Playtest questions.** Is chapter 3 too punishing before the boss? Does chat read the red rings on the capture? Does the first win take about 20 attempts or about 100? Is chapter 4 a good breather or too dull?

Said to the creator: Two things to know. 1) Viewer voting on the boss's moves cannot be built: the boss is one fixed fight and only his name and intro are yours. Chat can still watch the red rings, the health drain and the count-up clock, and you can run your own chat votes outside the game, for example which chapter line to read. 2) I assumed no one stops the session and the only end is a win or your choice to quit. The 30 s and 40 s timers are chapter goals, not a game time limit. The 2.2 s pause and +2 health between chapters cannot be removed.

## Build plan

1. Genre battle, PC, solo, 1 player at once. plan.units = 4 chapters, then the one fixed boss. plan.hazards = 0. plan.time_limit_s = null. plan.turn_limit_s = null.
2. Title: Crown Breaker: Friday Night Gauntlet. Theme: dark torch-lit stone arena, gold and crimson palette, large high-contrast enemies so red rings read on the stream capture.
3. Chapter 1: goal clear, 6 enemies (grunt 6), speed 1.0. Teaches the 3-hit combo and the dash. No beast.
4. Chapter 2: goal survive, 30 s, 7 enemies (grunt 4, shield 3), speed 1.1. The third hit breaks shields.
5. Chapter 3: goal clear, 9 enemies (grunt 4, shield 4, beast 1), speed 1.2, 3 foe entries. Chapter line: 'The Crown Breaker's hound is loose. Dash its charge, then land the third hit.' First health drain.
6. Chapter 4: goal survive, 40 s, 5 enemies (grunt 3, shield 2), speed 1.3. Kept light because the boss adds grunts.
7. Engine pause after each cleared chapter: 2.2 s and +2 health (fixed, not changeable).
8. Boss: name 'The Crown Breaker'. Intro: 'Chat has watched you bleed all night. Dash the red rings, land the third hit, break the crown.' Boss has 48 health, fixed behaviour: slams red rings, calls grunts every few seconds, faster with extra rings below half health. Earliest down 12 s after arrival, in practice many minutes.
9. Player: 10 health, WASD move, mouse aim, left click sword (3-hit combo, third hit double damage and longer reach), Space or right click dash with brief dodge. Melee only.
10. Score: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, win bonus for speed and health left. Result posted only when the game ends. Death restarts from chapter 1. The clock counts up on screen with no limit and shows on the victory screen.
11. Ending assumption: nothing cuts the session from outside; the creator stops whenever they choose.
12. Playtest: chapter 3 difficulty, red ring readability on capture, attempts to first win, chapter 4 pacing.

Said to the creator: Viewer voting on the boss's moves cannot be built: the boss is one fixed fight and only its name and intro are set. Stand-ins are the named boss and intro card, plus the visible count-up clock and score for chat to follow. I also assumed nothing cuts your session from outside, so you stop whenever you choose; tell me if you want a different ending.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle genre with four chapters then the fixed boss: gn-build-boss-chapters-from-four-waves; Four chapters fit a long stream with retries and no time limit: gn-battle-chapters-by-session; Alternate clear and survive goals, lighter chapter before the boss: gn-battle-goals-for-low-stamina-arms; Three options differ on genre, goal structure and length; one tests the main assumption: rv-options-list-more-than-you-keep; Viewer voting not built; viewers watch only, solo play: rv-wish-play-together; Beast not in chapter 1, enemy speed and counts within caps, boss health 48: Engine limits: battle; Tactics option uses 6 boards, 4 guards, beat 1.5 s and mouse play: Engine limits: tactics; Difficulty ramp for experienced PC players: cs-pc-gamers

**Prototype:** Four chapters then the fixed boss, with a 2.2 s pause between them: gn-build-boss-chapters-from-four-waves; Boss name and intro written as a call to action, foreshadowed in chapter 3: gn-battle-boss-fixed; Dash and third hit taught in chapter lines, no other moves promised: gn-battle-pc-controls; Alternate clear and survive, with a light chapter 4 before the boss: gn-battle-goals-for-low-stamina-arms; Ramp of speed 1.0 to 1.3 and enemy mixes, beast not in chapter 1: pt-flow-battle-8min; Key art prompt describes one frame and ends with no text, logos or interface: cs-key-art-ui-text; No time limit, count-up clock, plan time_limit_s null, assumption stated: none; Viewer voting dropped because the boss is fixed, and the creator is told: gn-battle-boss-fixed

**Build:** Four chapters then the one fixed boss, 2.2 s pause and +2 health between chapters: gn-build-boss-chapters-from-four-waves; Chapter 1 is grunts only, beast first appears in chapter 3: cs-beast-chapter-1; Enemy counts 6, 7, 9, 5 with at most 3 foe entries per chapter, all within the 9 cap, and chapter 4 kept light before the boss: gn-battle-pc-nine-cap; Boss name and intro only, foreshadowed in the chapter 3 line, no invented boss attacks, so no viewer voting: gn-battle-boss-fixed; Rules and chapter lines use only the combo and dash, no other moves: gn-battle-pc-controls; Survive timers 30 s and 40 s, speeds 1.0 to 1.3, no game time limit, hazards 0, time_limit_s null: none; Assumed no outside cutoff of the session and said so to the creator: none
