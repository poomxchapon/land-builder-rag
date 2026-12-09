## Options

### 1. Sir Alfie Rides Out
- **Genre:** battle
- **Pitch:** Alfie is a young knight with a sword who fights through four short chapters in a friendly forest, then faces a grumpy dragon boss. Chapters carry his name, like 'Sir Alfie Rides Out' and 'Biscuit Finds the Way'.
- **Core loop:** Move with W A S D, aim with the mouse, swing with left click. Chapter 1 is a clear goal with 2 grunts to practise. Chapter 2 asks him to collect a few things with only 1 or 2 grunts. Chapter 3 is a clear goal with grunts and a shield. Chapter 4 is a light capture chapter just before the dragon. The engine then adds the dragon fight. He heals 2 health after each chapter.
- **Why it fits:** Settles 'a few chapters' as 4 short ones and 'beating a dragon' as the final boss, with a sword that is the real swing of the mouse. Gentle enemy speed and no beast keep it winnable, while the changing goals and the shield stop boredom. Rosa can take a turn at the same keyboard.

### 2. Knight's Quest Across the Castle
- **Genre:** tactics
- **Pitch:** Alfie plays a knight piece crossing castle boards to free the way, with a few slow guards, finishing on a bigger board.
- **Core loop:** Click squares to make L-shaped knight moves, capture targets in order, avoid guards that move on a slow beat. Board 1 has no guards, later boards add 1 or 2.
- **Why it fits:** Settles 'knight' as the chess piece rather than the swordsman. It is calm and shared by turns with Rosa, but it has no sword and no dragon, so it drops his main wish and is the option that tests the assumption, not one to pick.

### 3. Biscuit's Walk to the Dragon's Door
- **Genre:** runner
- **Pitch:** A short keyboard walk through 6 labelled checkpoints such as 'Sir Alfie leaves the gate' and 'Biscuit digs up the key', ending at a portal marked as the dragon's cave.
- **Core loop:** Walk with the keys to each checkpoint in order, step around a few hazard circles that send him back, and reach the portal. A run takes under 30 seconds.
- **Why it fits:** Settles 'simple' as the lightest build and lets Biscuit appear in the labels. It has no sword and no real dragon fight, so the sword and dragon wishes are lost, and a first-time player may find it too short to feel like a birthday win.

## Pick

**Sir Alfie Rides Out.** It is the only option that gives Alfie a sword, chapters with his name and a dragon to beat, and the practice-first, gentle ramp lets him win without it feeling empty.

Said to the creator: I suggest the sword battle with four short chapters and a grumpy dragon at the end. One thing to know: the dragon's look and behaviour are fixed by the tool as a large crowned warrior, so I can only give it a name and a story, and Biscuit can appear in chapter names and story lines but not as a character on screen. It is played on the keyboard and mouse: W A S D to move, mouse to aim, left click to swing.

## Prototype decisions

1. **Look**: A friendly sunny forest theme with soft greens and gold, a small knight, and Biscuit the dog shown in the chapter cards and on the collect items. Nothing dark or scary. The boss is the engine's large crowned warrior, named and introduced as a grumpy dragon, so it will not look like a dragon.
2. **Story beats** (chapter names carry his name):
   - Ch 1 'Sir Alfie Rides Out': clear 2 grunts. Line: "Two sleepy forest guards block the path. Swing with left click, and press Space to dash away from red rings."
   - Ch 2 'Biscuit Finds the Way': collect 4 of Biscuit's lost bones while 2 grunts wander in. Line: "Biscuit buried his bones, so find them all while the guards grumble."
   - Ch 3 'Sir Alfie and the Stone Gate': clear 3 grunts and 1 shield. Line: "A stone guard holds up a shield. Land the big third hit to crack it. Far off, something grumbles." This foreshadows the boss.
   - Ch 4 'Biscuit Guards the Camp': capture, with only 1 grunt. This is the rest chapter before the boss. Line: "Hold the camp circle while one grunt tries to shoo you off."
   - Boss 'Grumbletooth the Grumpy Dragon King'. Intro: "Grumbletooth wakes up cranky! Swing true, Sir Alfie, and show him what a brave knight can do!" The engine adds the fight as 'Face Grumbletooth'.
3. **Flow with times** (estimates, the clock counts up with no limit): Ch 1 about 0:00 to 1:00, Ch 2 about 1:00 to 2:15, Ch 3 about 2:15 to 3:30, Ch 4 about 3:30 to 4:30, boss arrives about 4:30 and is down at 4:42 at the very earliest. Expect 1 to 2 minutes of boss fight for a 7 year old, so a full run of about 6 minutes. Enemy speed is 0.8 throughout. Alfie has 10 health and heals 2 after each chapter. No beast and no rain, so the fight is gentle but changes each chapter: clear, collect, clear with a shield, capture, boss.
4. **Rules the player reads**: W A S D to move. Aim with the mouse. Left click swings the sword, and three swings in a row make a combo whose third hit is the strongest. Space or right click dashes and dodges red rings. Pick up Biscuit's bones in chapter 2. You heal 2 health after each chapter. Reach the end of the boss fight to win. If your health runs out the game ends.
5. **Scoring**: Points for each foe beaten (grunt 50, shield 80, boss 2000), 200 for each cleared chapter, and on a win a bonus for speed and health left. A score is posted only when the game ends. Rosa can take a turn at the same keyboard and they can compare scores.
6. **What happens at the end**: There is no time limit, so nobody is rushed. Assumed: if Alfie's health runs out, the game ends and a new run starts from chapter 1. Because he cries when he loses, Granny can sit beside him for the first run and tell him to dash away from red rings. A win shows the final score.
7. **Playtest questions**: Does Alfie win the boss on his first or second try without help? Does he find the dash on his own, or does he need to be told? Is chapter 2 fun, or does collecting bones feel slow? Is Rosa bored by the pace at 0.8 speed? Does the grumpy boss name make him laugh rather than feel scared?

Plan numbers: 4 chapters plus the engine boss, 0 hazards, no time limit, 1 player at once.

Said to the creator: One change to tell you first: the dragon will not look like a dragon or fly or breathe fire, because the game gives every boss the same look of a large crowned warrior. I can only choose its name and what it says, so he is 'Grumbletooth the Grumpy Dragon King'. Everything else you asked for is in: Alfie's name in the chapters, Biscuit in chapter 2 and 4, and a gentle pace with a rest chapter just before the dragon. Please tell me if he is a confident gamer or has never used W A S D, and I will adjust the first chapter.

## Build plan

1. Genre battle, PC, keyboard and mouse, 1 player at once, no time limit (null), clock counts up. Theme: sunny forest, soft greens and gold. Enemy speed 0.8 in every chapter.
2. Player: Sir Alfie, 10 health, heals 2 after each chapter. Controls shown on the intro card: W A S D move, mouse aims, left click swings (3 swings make a combo, third hit does double damage), Space or right click dashes and dodges attacks.
3. Chapter 1 'Sir Alfie Rides Out': goal clear, 2 grunts, no beast. Line: 'Two sleepy forest guards block the path. Swing with left click, and press Space to dash out of the way.'
4. Chapter 2 'Biscuit Finds the Way': goal collect, 4 of Biscuit's bones, 2 grunts wander in. Line: 'Biscuit buried his bones, so find them all while the guards grumble.' Biscuit art on the bone items.
5. Chapter 3 'Sir Alfie and the Stone Gate': goal clear, 3 grunts plus 1 shield (2 foe entries, 4 enemies). Line: 'A stone guard holds up a shield. Land the big third hit to crack it. Far off, something grumbles.'
6. Chapter 4 'Biscuit Guards the Camp': goal capture, hold the circle for 30 s, 1 grunt only, so the boss's added grunts stay well under the 9 cap. Line: 'Hold the camp circle while one grunt tries to shoo you off.'
7. Enemy totals per chapter: 2, 2, 4, 1. No beast, no rain, no swarm, archer or bomber. 0 hazards.
8. Boss: name 'Grumbletooth the Grumpy Dragon King'. Intro: 'Grumbletooth wakes up cranky! Swing true, Sir Alfie, and show him what a brave knight can do!' Engine fixes the fight (48 health, red rings, calls 2 grunts, faster below half health).
9. Timeline estimate: Ch1 0:00 to 1:00, Ch2 1:00 to 2:15, Ch3 2:15 to 3:30, Ch4 3:30 to 4:30, boss arrives about 4:30, earliest down 4:42, expected 1 to 2 minutes of fight, run about 6 minutes.
10. Score: grunt 50, shield 80, boss 2000, 200 per cleared chapter, plus a speed and health bonus on a win. Result posted only when the game ends. Win shows the final score; if health runs out the game ends and the result is posted. Rosa takes a turn at the same keyboard and they compare scores.

Said to the creator: The boss will be the engine's large crowned warrior, not a drawn dragon, because its look is fixed; the name Grumbletooth the Grumpy Dragon King and his intro carry the dragon story, and no fire or flying is promised. Also, red rings come only from the boss, so chapter 1 now just says to dash out of the way, and when health runs out the game ends and shows the result, so starting again from chapter 1 is a fresh run you press to begin.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose battle with a sword and dragon boss as the pick: [th-mda-fantasy]; Four chapters, grunts first, one shield later, no beast: [gn-battle-kids-ramp]; Chapter 1 is a clear goal with few grunts as practice: [sp-untimed-practice-opening]; Alternate clear and collect or capture goals, with the lightest chapter before the boss: [gn-battle-goals-for-low-stamina-arms]; Changing the enemy mix and giving each chapter a title and story line: [gn-escalate-chapters-before-the-boss]; Listed several shapes and kept three that differ, with one assumption-breaker: [rv-options-list-more-than-you-keep]; Boss look is fixed, only name and intro are set; PC controls W A S D, mouse, click: Engine limits; Runner option kept short, checkpoints within 4 to 10: Engine limits; Tactics option uses mouse clicks, board 1 with no guards: Engine limits

**Prototype:** Four short chapters with changing goals (clear, collect, clear, capture) and a light chapter before the boss: gn-battle-goals-for-low-stamina-arms; Gentle ramp of grunts then a shield, no beast, no rain, totals under 5: gn-battle-kids-ramp; Boss named Grumbletooth with a call-to-action intro, foreshadowed in chapter 3, and chapter 4 kept low because the boss adds grunts: gn-battle-boss-fixed; Honest about the dragon looking like a crowned warrior, with no flying or fire promised: pt-proto-genre-honesty; Rules and chapter 1 line mention the dash and the third hit, with no magic or blocking: gn-battle-pc-controls; Each chapter line names its foe: guards, stone guard with a shield: st-battle-foe-meaning; Chapter count, enemy counts, speed 0.8, 4 to 12 collect items and no time limit inside engine limits; boss timeline checked against 12 s minimum: Engine limits; Chapter names with Alfie and Biscuit, and the ending plan when health runs out: none

**Build:** Chapter 1 has grunts only, no beast anywhere: cs-beast-chapter-1; Enemy totals 2, 2, 4, 1 with at most 2 foe entries, far under the 9 cap: gn-battle-pc-nine-cap; Boss set by name and intro only, foreshadowed in chapter 3, chapter 4 kept to 1 grunt, no fire or flying promised: gn-battle-boss-fixed; Rules and chapter lines mention only the combo, third hit and dash, and the shield line uses the third hit: gn-battle-pc-controls; Four short friendly forest chapters, low totals, grunts then shield, easy final rest chapter, no rain: gn-battle-kids-ramp; Goals varied: clear, collect 4, clear with shield, capture 30 s, within engine ranges; speed 0.8; player 10 health heals 2; boss earliest down 12 s after arrival: engine limits
