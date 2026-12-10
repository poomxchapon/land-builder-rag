## Options

### 1. Heart of the Hollow Wood
- **Genre:** battle
- **Pitch:** A sword hero crosses a spooky forest in 4 chapters: grunts first, then shield-bearers, then one beast with a few grunts, then a mixed pack, and finally a named crowned boss. Each patrol takes a turn at the keys on the projector and the patrol shouts advice. Chapters mix goals such as clear, collect lanterns and survive, and no beast appears in chapter 1.
- **Core loop:** Move with W A S D, aim with the mouse, swing with left click, finish each chapter's goal, heal a little between chapters, then face the boss. Score comes from kills, 200 per cleared chapter and a bonus for speed and health left.
- **Why it fits:** It is the sword-and-big-enemy adventure the leader asked for, with a forest and slightly spooky mood. It settles 'each patrol plays a chapter' by giving every patrol the same full ramp, so the later chapters being harder cannot unfairly hurt one patrol. Ranking is by final score.

### 2. Night Watch Clearing
- **Genre:** tactics
- **Pitch:** 4 boards of 6 x 8 squares themed as a forest camp at night. The piece grows from a rook to a knight and then a bishop, capturing lanterns in order past the moving night watch. Every patrol gets the identical boards, so they can compare their lines afterwards.
- **Core loop:** The patrol talks through a plan, the Scout clicks squares to capture targets in order and dodges guards that move on a beat. Each hit adds 5 s. Ranking is by boards cleared and then by time.
- **Why it fits:** It is the fairest to rank, because everyone plays the same boards and the patrol is rewarded for shouting advice. It settles 'who does best' as fewest hits and fastest time. It drops the sword hero and the big enemy, so it only fits if those are negotiable.

### 3. Spooky Trail Relay
- **Genre:** runner
- **Pitch:** A walk along a forest trail through 8 labelled checkpoints such as 'Cross the old bridge' to a portal, with a few hazard circles that send the Scout back. Each patrol sends a Scout in turn and the whole patrol cheers or calls the way.
- **Core loop:** Walk with the keys to each checkpoint in order, avoid the hazard circles, reach the portal, and pass the keyboard. Score is +100 per checkpoint, -25 per hazard step and +300 with a time bonus at the finish.
- **Why it fits:** This option breaks the assumption that the game needs a sword fight. It settles 'chapter' as one short trail leg. A run takes under a minute, so many Scouts get a turn. It is a test of the brief and not meant to be picked.

## Pick

**Heart of the Hollow Wood.** Only battle gives a sword hero, chapters and one big boss, which is the creator's main wish, and a spooky forest suits it.

Said to the creator: 1) The game cannot hand one chapter to each patrol: a play runs all chapters and then the boss in order, and a result is posted only at the end. So I made each patrol play the same full forest adventure in turn, which keeps it fair, and the highest final score wins first pick of breakfast. 2) Battle has no time limit, so lights out is not enforced by the game. I will keep it to 4 short chapters so a run fits about 10 minutes, and the boss needs at least 12 s of hits, so allow time for it.

## Prototype decisions

## Prototype: Heart of the Hollow Wood

**1. Look**
- Heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood. Dark pine forest, lantern glow, light mist, a little spooky and never gory. It reads well on a projector.
- Key art idea: a low three-quarter view of a hero with a sword in a moonlit clearing, lanterns glowing between pines, a huge crowned warrior three times the hero's height at the edge of the trees, no text, logos or interface.

**2. Story beats and chapters (4 chapters, then the fixed boss)**
1. Whispering Path: clear 4 grunts, speed 0.8, no clock. Line: "Swing with left click. Three hits in a row make the last one hit hard." This is the practice chapter.
2. Lantern Glade: collect 4 lanterns, with 2 shields and 2 grunts, speed 0.9. Line: "Shields guard their front. Hit them from the side."
3. Beast Hollow: survive 45 s against 1 beast and 2 grunts, speed 1.0. Line: "Watch the red ring, dash out with Space, strike its back. Something bigger waits ahead." The chapter stays small because the boss adds grunts.
4. The Crowned Path: clear 3 grunts, 2 shields and 1 archer, speed 1.0. Line: "The pack hunts together. Keep moving and pick your targets."
- Boss: name "The Hollow King". Intro: "The Hollow King wakes beneath the old oak. Break his crown!" The engine fixes the boss's behaviour.
- Big moment in the storyboard: the third hit of a combo breaking a shield, and the dash out of a red ring.

**3. Flow with times (one patrol, about 9 minutes)**
Intro card 0:00 to 0:20, chapter 1 to about 1:50, short heal, chapter 2 to about 3:40, chapter 3 to about 5:30, chapter 4 to about 7:00, boss arrives about 7:00 and is down at 7:12 at the very earliest, realistically by about 9:00, results. The clock counts up and never stops the game.

**4. Rules the player reads**
- W A S D to move, mouse to aim, left click to swing, Space or right click to dash.
- You have 10 health and heal 2 after each chapter.
- Finish each chapter's goal to move on. Clear the boss to win.
- The game has no time limit, so it ends only when the boss falls or you do.

**5. Scoring**
- Grunt 50, shield 80, beast 400, boss 2000, plus 200 per cleared chapter. A win adds a bonus for speed and health left.
- Every patrol plays the same four chapters and boss, so harder later chapters cannot hurt one patrol more than another. Rank by final score.

**6. What happens at the end**
- The engine posts a result only when the game ends, and it cannot stop itself at 10 minutes. The leader acts as the clock. If a patrol is cut off, the leader notes the chapter reached and the score on paper. Rank finished runs by score, then unfinished runs by chapters cleared.

**7. Playtest questions**
- Does a 10-14 year old reach the boss in about 9 minutes with the patrol shouting advice?
- Do players notice the dash in the beast chapter?
- Is the archer in chapter 4 too much after the beast?
- Is the boss reached by most patrols before the 10-minute stop?

**Plan numbers:** 4 chapters, 0 hazards, no game time limit, 600 s per-patrol cut-off, 18 playing at once.

Said to the creator: 1) This is a sword battle: one hero swings at enemies chapter by chapter up to one fixed boss. Your wish that each patrol plays a chapter is replaced by every patrol playing the same full four chapters plus the boss, ranked by final score, so the harder later chapters are fair to all. 2) The engine has no time limit and posts a result only when a game ends, so you must stop a patrol at 10 minutes yourself and note its chapter and score by hand. I aimed the run at about 9 minutes. Also, race mode needs each player on their own copy, while your plan is one laptop passed around, so please say which you will use.

## Build plan

1. Genre battle, title Heart of the Hollow Wood, PC with keyboard and mouse on a projector. plan.units 4, hazards 0, time_limit_s null, turn_limit_s 600, play mode race.
2. Chapter 1 Whispering Path: clear, 4 grunts, speed 0.8. Line: Swing with left click. Three hits in a row make the last one hit hard. No beast.
3. Chapter 2 Lantern Glade: collect 4 lanterns, 2 shields and 2 grunts (4 enemies), speed 0.9. Line: Shields guard their front. Hit them from the side.
4. Chapter 3 Beast Hollow: survive 45 s, 1 beast and 2 grunts (3 enemies), speed 1.0. Line: Watch the red ring, step out with Space, strike its back. Something bigger waits ahead.
5. Chapter 4 The Crowned Path: clear, 3 grunts, 2 shields and 1 archer (6 enemies, under the cap of 9 because the boss adds grunts), speed 1.0. Line: The pack hunts together. Keep moving and pick your targets.
6. Boss name The Hollow King. Intro: The Hollow King wakes beneath the old oak. Break his crown! Behaviour is fixed by the engine.
7. Timing target for one patrol: intro 0:10, chapter 1 done by 1:10, chapter 2 by 2:20, chapter 3 by 3:30, chapter 4 by 4:40 (280 s). Boss arrives about 280 s, earliest down at 292 s, realistic down by about 450 s, hard goal under 510 s. Leader stops the go at 600 s.
8. Rules shown to the player: W A S D move, mouse aims, left click swings, Space or right click dashes. 10 health, heal 2 after each chapter. Finish each goal to move on, clear the boss to win. The clock counts up and never ends the game.
9. Score: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, win bonus for speed and health left. Every patrol plays the same ramp, so ranking by final score is fair.
10. Stopped go: the game shows nothing special and posts no result. The leader writes down the chapter reached and the score. Ranking: finished runs by score first, then stopped runs by chapters cleared, then kills.

Said to the creator: This is not exactly 'each patrol plays one chapter': the engine runs one hero through all 4 chapters and the boss, so each patrol plays the whole short ramp, which keeps the harder later chapters fair. Also, the engine cannot stop itself at 10 minutes, so I shortened the chapters so the boss arrives at about 4:40 and is realistically down by about 7:30; a patrol you stop at 10:00 posts no result, so you note the chapter and score on paper and rank finished runs by score, then stopped runs by chapters cleared.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":600,"players_at_once":18}

**Options:** Battle as the main pick with 4 chapters, one beast late, rain at most once, totals kept small: gn-battle-kids-ramp; Three options chosen from more shapes, with the runner as the assumption-breaking option: rv-options-list-more-than-you-keep; Ramp the difficulty up across chapters and boards, and show a leaderboard for the patrols: cs-pc-gamers; Chapters mix goal types including collect lanterns, with 2 to 12 things to collect: cs-inventory-wish; Tactics option with 4 boards, same boards for all, 5 s per hit, mouse play, and rook to knight to bishop: cs-pc-classroom-lab; Runner option with checkpoint labels as the story and 8 checkpoints: cs-pc-fantasy-story; Forest and spooky feelings carried into the theme and labels: th-ask-for-feelings-as-playable-verbs; No game time limit, one result posted at the end, and a boss that needs at least 12 s: none

**Prototype:** 4 chapters with a grunt-only first chapter and no beast before chapter 3: gn-battle-kids-ramp; Chapter 1 is an untimed clear with few grunts as practice: sp-untimed-practice-opening; Chapter lines carry the hint for shields and the beast: gn-battle-line-as-hint; Boss named The Hollow King, foreshadowed in chapter 3, with only name and intro set: gn-battle-boss-fixed; Controls and dash mentioned in the beast line, third hit as the big moment: gn-battle-pc-controls; Heroic fantasy low-poly style and key art with no text or UI: pt-style-heroic-fantasy; Key art prompt describes one moment of real play and ends with no text, logos or interface: cs-key-art-ui-text; Flow order intro, grunts, shields, beast, mix, boss, results: pt-flow-battle-8min; Boss timing checked against the 12 s minimum, clock counts up, leader stops the run at 600 s, plan numbers inside limits: none; Chapter sizes of 4 to 6 enemies, survive goal of 45 s and collect goal of 4 inside the engine limits: none

**Build:** Shortened chapter timings so the boss arrives about 280 s and ends well before the 600 s stop: rv-stopped-from-outside; Stopped patrols post no result, leader records them, ranking rule stated in plain words: rv-stopped-from-outside; Grunts only in chapter 1, beast first appears in chapter 3: cs-beast-chapter-1; Chapter totals 4, 4, 3, 6, all under the PC cap of 9, with chapter 4 kept low before the boss: gn-battle-pc-nine-cap; Boss only has a name and intro that pay off the chapter 3 line about something bigger: gn-battle-boss-fixed; Four chapters with one beast late and a friendly forest theme: gn-battle-kids-ramp; Chapter lines carry the hint for each new enemy (side hits, red ring): gn-battle-line-as-hint; plan fields: 4 units, 0 hazards, null time limit, 600 s turn limit; survive goal 45 s within 10 to 90 s; speeds 0.8 to 1.0: none
