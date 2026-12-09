## Options

### 1. Gordon's Audit
- **Genre:** battle
- **Pitch:** A three-chapter sword fight through the office, ending with a duel against Gordon, the crowned boss. Each volunteer plays one turn on the big TV while the room heckles.
- **Core loop:** Chapter 1: clear 3 grunts at speed 0.6, which works as untimed practice. Chapter 2: collect 4 items while 4 grunts and 1 shield chase you, at speed 0.8. Chapter 3: clear 6 enemies, a mix of grunts and shields, at speed 0.9. Then the boss named Gordon arrives, with an intro card carrying his catchphrase 'Where are the spreadsheets?'. The player moves with W A S D, aims with the mouse and swings with left click. The host stops a turn at 4 minutes. The crowd cheers each chapter and the final blow.
- **Why it fits:** It settles 'a few stages' as 3 chapters plus the boss, so a first-time player can reach Gordon in about 2 minutes and still have time to fight him. It gives the silly, triumphant victory moment the creator wants. Turns are one at a time on one PC, with the stopwatch counting up and a host cutoff.

### 2. Defend the Ledgers
- **Genre:** battle
- **Pitch:** A battle with changing goals, where staff protect the firm's books from a rowdy crowd before Gordon storms in. Spectators take on a role as callers who shout where the next threat is.
- **Core loop:** Chapter 1: clear 3 grunts, which works as practice. Chapter 2: defend for 30 s against 5 grunts. Chapter 3: survive 40 s against a mix of 3 grunts and 3 shields, with one of the two goals ending the chapter early if all enemies fall. Then Gordon appears as the boss. Spectators act as callers and shout warnings. The turn is still stopped by the host at 4 minutes.
- **Why it fits:** It settles 'stages' as goals that change from stage to stage (clear, defend, survive), which keeps each chapter different. It gives the audience a job, so watching is part of the fun. It keeps a stopwatch rather than a clock that ends the run.

### 3. The Walk to Gordon's Office
- **Genre:** runner
- **Pitch:** Instead of a sword fight, each volunteer walks a short course of checkpoints through the office with hazard circles to avoid, ending at a portal labelled as Gordon's door. It tests whether a sword fight is really needed for the party.
- **Core loop:** The player walks with the keys to 8 ordered checkpoints, each with a joke label. Hazard circles send them back. The portal ends the run. Turns are about 40 s each, so many more people can play, and results are compared by score and time.
- **Why it fits:** It settles 'game' as a quick shared walk where many people can have a turn, but it drops the sword fight and the boss fight against Gordon that the creator asked for. It is here to test the assumption, not to be picked.

## Pick

**Gordon's Audit.** It keeps the creator's main wish: a sword fight in a few stages with Gordon as the final boss. It also gives a short ramp, so people who never play games can reach him within a turn.

Said to the creator: 1) The engine does not record damage done to the boss. A result is posted only when a game ends, and the score is made of kills, 200 per cleared chapter, and a win bonus for speed and health left. So the wine rule cannot be measured as written. Easy options: the host watches the boss health bar and calls who did the most damage, or you decide by the posted score and time. Please tell me which you prefer. 2) The boss looks and behaves in a fixed way (a large crowned warrior). Only his name and intro text can be set, so Gordon's phrases such as 'Where are the spreadsheets?' can appear only in the intro card, not as spoken lines. The battle has no time limit, so the 240 s turn is kept as a host cutoff, and a turn stopped at 4 minutes posts no result.

## Prototype decisions

1. Look: a dark office-after-hours theme. Desks, filing cabinets and paper stacks on the floor, a warm lamp glow. Grunts look like office pests, the boss is the fixed large crowned warrior named Gordon. The big TV shows the hero from behind, low third person, and the room can read red warning rings from across the room.
2. Story beats: Chapter 1 'Morning Rush' (the hero wakes the office). Chapter 2 'Lost Receipts' (collect 4 items while chased). Chapter 3 'Audit Day' (a mixed crowd). Boss: Gordon, intro 'Where are the spreadsheets?'. Chapter 3's line foreshadows him, for example 'A crown is shining at the end of the hall.'
3. Flow with times (a first-time player): 0:00 to 0:15 hero intro and controls card. Chapter 1, clear 3 grunts at speed 0.6, about 0:15 to 0:55, learn the 3-hit combo. Chapter 2, collect 4 items with 4 grunts and 1 shield chasing, speed 0.8, about 0:55 to 1:40, learn to dash away and finish the shield. Chapter 3, clear 6 enemies (4 grunts, 2 shields), speed 0.9, about 1:40 to 2:20. Gordon arrives by about 2:20 (140 s). He is down at 152 s at the very earliest, and a novice needs several times that, so the fight fits before about 205 s. The host stops the turn at 240 s.
4. Rules the player reads: Move with W A S D. Aim with the mouse. Left click swings the sword, and the third hit in a row hits harder. Space or right click dashes and dodges attacks. Step out of red rings. Clear each chapter to move on. Gordon calls helpers and speeds up when hurt.
5. Scoring: the engine scores kills (grunt 50, shield 80, boss 2000), 200 per cleared chapter, and a bonus for speed and health left on a win. The wine prize is a different measure: most damage to the boss in a turn. The engine does not record boss damage, so the host reads Gordon's health bar when the turn ends and notes how much it dropped. Ask a helper to write it on a sheet.
6. End of a turn: the turn ends when Gordon falls (cheers, victory screen, score posted), when the player falls (score posted), or when the host stops it at 240 s. A stopped player sees the game simply cut off by the host, and no result is posted. Their boss damage still counts for the wine, by the host's note.
7. Playtest questions: Can a 63-year-old who never plays reach Gordon by 140 s? Do people understand the dash without being told? Is the boss health bar readable from the back of the room? Does the last turn start before 7:50 pm so it ends before the 8pm speeches?

Said to the creator: 1. Gordon can only be the boss's name and one intro line ('Where are the spreadsheets?'). The boss's attacks and other speech are fixed, so other Gordon sayings can go only into the chapter lines. 2. The engine scores kills and chapters, not boss damage, and posts nothing if a turn is stopped at 240 s. So the wine winner must be judged by a host who notes how much of Gordon's health bar each player took off. Stopped players still count that way. Slow players reach Gordon later and have less boss time, so consider that when judging, and start the last turn by 7:50 pm.

## Build plan

1. Game: genre battle, title Gordon's Audit, PC with keyboard and mouse on the big TV, one player at a time. Plan: units 3, hazards 0, time_limit_s null, turn_limit_s 240, players_at_once 1.
2. Chapter 1 'Morning Rush': goal clear, 3 grunts, speed 0.6, no timer (untimed practice). No shields or beast. Teaches the 3-hit combo. Target about 0:15 to 0:55.
3. Chapter 2 'Lost Receipts': goal collect, 4 items, with 4 grunts and 1 shield chasing, speed 0.8. Teaches dashing away and finishing the shield. Target about 0:55 to 1:40.
4. Chapter 3 'Audit Day': goal clear, 6 enemies (4 grunts, 2 shields), speed 0.9, under the 9 cap because the boss adds grunts. Chapter line: 'A crown is shining at the end of the hall.' Target about 1:40 to 2:20.
5. Boss: name Gordon, intro 'Where are the spreadsheets?'. Boss look and behaviour are the engine's fixed ones (large crowned warrior, red rings, calls 2 grunts, faster and more rings below half health). Gordon arrives by about 140 s and is down at 152 s at the very earliest. A novice should finish before about 205 s.
6. Controls card at the start (0:00 to 0:15): W A S D move, mouse aims, left click swings, third hit in a row hits harder, Space or right click dashes, step out of red rings, clear each chapter to move on.
7. Look: dark office after hours, desks, filing cabinets, paper stacks, warm lamp glow, grunts as office pests, hero seen from behind in low third person, red rings readable from across the room. Large boss health bar readable from the back of the room.
8. Score: engine scoring only (grunt 50, shield 80, boss 2000, 200 per chapter, win bonus). Clock counts up. No game time limit is written into the game.
9. Turn end: Gordon falls (cheers, victory screen, score posted), player falls (score posted), or host stops at 240 s (game cut off, no result posted). Wine prize is decided by the host's note of how far Gordon's health bar dropped, written on a sheet by a helper.
10. Playtest: can a 63-year-old novice reach Gordon by 140 s; is the dash understood; is the health bar readable at the back; last turn must start before 7:50 pm.

Said to the creator: 1. The engine scores kills and chapters, not damage to Gordon, and it posts a result only when a turn ends by a win or a fall. So the wine winner (most damage to Gordon) is decided by hand: a helper reads Gordon's health bar at the end of each turn and writes down how much it dropped. A player stopped at 240 s sees the game simply cut off and gets no posted score, but their boss damage still counts for the wine by that note.
2. The game cannot end itself at 4 minutes, so the host stops each turn. I planned 3 chapters so a first-time player reaches Gordon by about 2:20, with the fight fitting before about 3:25. Start the last turn before 7:50 pm so it ends before the 8pm speeches.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}

**Options:** Listed more shapes than kept and made the options differ in goal structure and way of playing: rv-options-list-more-than-you-keep; Three chapters then the boss, with a gentle first chapter of 3 grunts: sp-untimed-practice-opening; Arc from simple enemies to mixed pressure to the boss: gn-build-a-five-minute-battle-toward; Boss as a slow, readable finale with an intro card: th-costly-boss-gamble; Spectators get a caller role in option 2: th-mda-fellowship; Turn length 240 s kept as a host cutoff, boss needs at least 12 s: none; Chapter enemy counts under 9, no beast in chapter 1, speeds in 0.6 to 1.4: none; Runner option kept to 8 checkpoints and a 40 s turn: none

**Prototype:** 3 chapters plus fixed boss, escalating mix of grunts, then shields: gn-escalate-chapters-before-the-boss; Boss only sets name Gordon and intro line: gn-battle-boss-fixed; Boss arrives by 140 s, turn cut at 240 s, host-note rule for stopped players: rv-stopped-from-outside; Dash and third hit taught in chapter 2 and rules text: gn-battle-pc-controls; One verb per chapter, no rain, no beast in chapter 1: pt-flow-battle-3min-pc; Practice opening then boss climax arc: gn-build-a-five-minute-battle-toward; Chapter counts and speeds within limits, turn_limit_s 240: none

**Build:** 3 chapters then boss, arc builds toward Gordon: gn-build-a-five-minute-battle-toward; Boss ends well before 240 s, stopped player rule stated, no time limit in plan, turn_limit_s 240: rv-stopped-from-outside; Chapter 1 grunts only, no beast: cs-beast-chapter-1; Chapter 3 at 6 enemies, under the 9 PC cap: gn-battle-pc-nine-cap; Only boss name and intro set, chapter 3 foreshadows the crown: gn-battle-boss-fixed; Enemy speeds 0.6 to 0.9, collect 4, boss timing check, plan numbers: none
