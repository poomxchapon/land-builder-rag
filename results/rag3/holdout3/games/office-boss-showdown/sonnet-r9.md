## Options

### 1. Gordon's Audit: Three Stages and the Boss
- **Genre:** battle
- **Pitch:** A silly sword fight through three short chapters of office-themed grunts, then shields, then a mix, ending with a fight against the boss named Gordon the Managing Director, who shouts 'Where are the spreadsheets?' in his intro. Each person gets a turn at the big TV with W A S D and the mouse.
- **Core loop:** Move with W A S D, aim with the mouse, click to slash. Clear chapter 1 (clear goal, few grunts, relaxed), then chapter 2 (collect goal with shields), then chapter 3 (survive goal, mixed pressure), then face Gordon. Damage dealt to the boss in the turn decides the wine; the room cheers the last hits.
- **Why it fits:** Matches the pitch exactly: sword fight, a few stages, final boss named Gordon. Settles 'a few stages' as 3 chapters plus the boss, and 'turn' as one run of about 4 minutes. Rising pressure gives a triumphant finish for watchers.

### 2. Spreadsheet Siege: Hold the Ledger
- **Genre:** battle
- **Pitch:** A shorter, more frantic battle of 4 chapters with different goals each time: collect 6 lost receipts, defend the filing cabinet, survive a timed rush, then capture a zone before Gordon arrives. Archers and bombers add chaos for the crowd to shout about.
- **Core loop:** Each chapter asks for something new: pick up items, protect a point, outlast a timer, take a spot. The boss then appears as the finale and every hit counts toward the wine.
- **Why it fits:** Settles 'a few stages' as 4 varied goal types, so heckling spectators see different tasks. Differs from option 1 in goal structure and pacing, and the clock counts up so the 4 minute turn can be cut at the speeches without breaking the build.

### 3. Gordon's Board Meeting (tests the sword assumption)
- **Genre:** tactics
- **Pitch:** Instead of swinging a sword, each volunteer plays a chess piece across 4 boards where guards named after office pests sweep squares on a beat, and the last board ends on Gordon's desk. Everyone gets the same boards so the room can argue about the best line.
- **Core loop:** Click squares with the mouse to capture targets in order while dodging guards. The clock counts boards and each hit adds 5 s; the leaderboard ranks by boards cleared then time.
- **Why it fits:** Settles what 'fight' means: a puzzle duel instead of action, easier for non-gamers aged up to 63 and great for spectators calling hints. It cannot do damage to a boss or a sword, so it drops the creator's main wish and is a test, not the pick.

Ruled out: runner (The creator wants a sword fight with a boss. A PC runner has no combat and its longest course takes only about 41 s, so it cannot fill a 4 minute turn.)

## Pick

**Gordon's Audit: Three Stages and the Boss.** It is the only option that delivers all of the creator's wishes: a sword fight, a few stages, a final boss named Gordon, a big triumphant victory moment, and damage to the boss as the wine score. A gentle first chapter suits staff who never play games.

Said to the creator: 1) The engine fixes the boss: a large crowned warrior with fixed behaviour. We can set only its name (Gordon) and intro text. We cannot use Gordon's voice or custom sound, since all sound is short built-in tones, so lines like 'Where are the spreadsheets?' can appear only as written text in the boss intro and chapter labels. 2) The engine does not record damage to the boss alone. The battle posts a score (kills, cleared chapters, a win bonus for speed and health left), and only when the game ends. Also the game has no time limit, so a turn does not stop itself at 4 minutes: someone must call time, and an unfinished run posts no result. Question: would you accept scoring by the game's final score, or by who beats Gordon fastest, instead of raw boss damage? Fastest win or highest score could be compared by hand after each turn.

## Prototype decisions

1. Look: a cartoon office floor with desks, filing cabinets and paper stacks as the arena. Grunts are small clerks, shields carry big folders, the boss is a large crowned warrior named Gordon the Managing Director. The hero is a sword fighter seen from behind. Big, readable shapes for a TV across the room.
2. Story beats: Ch1 'Filing Frenzy' (the clerks attack). Ch2 'Folder Wall' (collect stamps while shield clerks block). Ch3 'Month End Rush' (mixed pressure, a hint that the boss is coming). Boss: Gordon, intro line 'Where are the spreadsheets? Break his crown and get them back!'
3. Flow with times (plan): 0:00 to 0:10 controls card (WASD move, mouse aim, click slash, Space or right click dash). 0:10 Ch1 clear goal, 4 grunts, learn the 3-hit combo, about 35 s. 0:45 Ch2 collect goal, 4 stamps, 2 shields plus 2 grunts, use the dash to get behind shields, about 35 s. 1:20 Ch3 survive goal 30 s, 3 grunts, 2 shields, 2 archers, no rain, below the cap because the boss adds grunts. About 1:55 Gordon arrives. The earliest he can fall is 2:07. Most players need 60 to 85 s, so most turns end near 3:20 (200 s), before the 205 s target. The host stops anyone still fighting at 4:00.
4. Rules the player reads: Move with W A S D, aim with the mouse, click to slash. Three hits in a row make a big third hit. Space or right click dashes and dodges red rings. Clear each chapter to reach Gordon. Gordon calls helpers and gets faster at half health. Hit him as much as you can.
5. Scoring: the engine scores kills (grunt 50, shield 80, boss 2000), 200 per cleared chapter, and a speed and health bonus on a win. The wine rule is different: most damage to Gordon. The engine does not post that number, so the host reads Gordon's health bar at the end of each turn and writes it down. A player who reaches Gordon first and hits him hardest wins the wine.
6. End of a turn: winning ends the game with a result posted and a big victory moment, ideal for cheering. If the player falls, the game ends and the result posts. If the host stops a player at 4:00, no result is posted. The screen shows the fight as it was, and the host still records Gordon's remaining health so that turn can count for wine.
7. Playtest questions: Do non-gamers clear all three chapters in under 110 s? Does the first-time player find the dash? How long does Gordon take to fall for a casual player (target under 90 s)? Can the room read the boss health bar from the back? Is the wine tie rule clear?

Said to the creator: Two things differ from your wishes. First, the engine only lets us set Gordon's name and one intro line, so 'Where are the spreadsheets?' is said once at his entrance, not as repeating catchphrases. Second, the engine has no time limit and does not record damage to the boss, only kills and cleared chapters. So the host should stop each turn at 4 minutes, read Gordon's health bar and note it down for the wine. A player stopped by the host gets no posted result, but their boss damage can still count. I kept chapters short so Gordon appears at about 1:55 and most turns finish by about 3:20.

## Build plan

1. Genre battle, PC, solo, 1 player at the controls (W A S D move, mouse aim, left click slash, Space or right click dash). Title: Gordon's Audit. Theme: cartoon office floor, closest available PC theme, big readable shapes for a TV.
2. Controls card for the first 10 s: WASD move, mouse aim, click slash, Space or right click dash. Rules text says only what the engine does: three hits in a row make a big third hit; Gordon calls helpers and gets faster at half health.
3. Chapter 1 'Filing Frenzy': goal clear, 4 grunts only, speed 0.8, no beast, no rain. Teaches the 3-hit combo. Target about 35 s, 0:10 to 0:45.
4. Chapter 2 'Folder Wall': goal collect 4 stamps, 2 shields plus 2 grunts (4 enemies), speed 0.9, no rain. Teaches the dash to get behind shields. About 35 s, 0:45 to 1:20.
5. Chapter 3 'Month End Rush': goal survive 30 s, 3 grunts, 2 shields, 2 archers (7 enemies, under the cap of 9 because the boss adds grunts), speed 1.0, no rain, no beast. Chapter text hints that the boss is coming and wants his spreadsheets.
6. Boss: name 'Gordon the Managing Director', intro 'Where are the spreadsheets? Break his crown and get them back!'. Boss behaviour is fixed by the engine (48 health, red rings, calls 2 grunts, faster below half health).
7. Timeline: Gordon arrives about 1:55 (115 s); earliest he can fall is 127 s; most players finish near 175 to 200 s, under the 205 s target. No time limit is written into the plan (turn_limit_s 240 is a host rule only).
8. Stop rule: host stops anyone still fighting at 240 s. Engine posts no result for a stopped player, the screen stays as it was, and the host reads Gordon's health bar and writes it down. That turn still counts for wine.
9. Wine rule: damage to Gordon = 48 minus the health left on his bar, read by the host at the end of every turn (win, fall or stop). Highest damage wins the bottle. Tie goes to the player who reached Gordon at the lower clock time. A player who never reaches Gordon has 0 damage.
10. Engine scoring kept as is: grunt 50, shield 80, boss 2000, 200 per chapter, win bonus. It is for the leaderboard and cheering, not for wine.
11. Host cards: no new turn after 7:55pm so the last turn ends before the 8pm speeches. Big victory screen on a win is the cheering moment.
12. Plan fields: units 4, hazards 0, time_limit_s null, turn_limit_s 240, players_at_once 1.
13. Playtest: non-gamers clear all 3 chapters in under 110 s; first-time player finds the dash; Gordon falls in under 90 s for a casual player; boss health bar readable from the back of the room; tie rule understood.

Said to the creator: 1. The engine cannot give the wine score or stop a turn at 4 minutes: the host reads Gordon's health bar at the end of each turn (damage = 48 minus health left) and stops anyone still fighting at 240 s. A stopped player posts no result, but the host's reading still counts for wine. The plan ends the boss by about 200 s, and no new turn should start after 7:55pm. 2. The boss has only one line you can set, its intro, so Gordon can say 'Where are the spreadsheets?' but not other sayings of his.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}

**Options:** Three options listed after considering several shapes, two battles that differ in goal structure and pacing, one tactics option as the assumption-breaker: rv-options-list-more-than-you-keep; Chapter 1 as a relaxed clear goal with few grunts for non-gamers: sp-untimed-practice-opening; Three-part arc with boss placed after learning phase and a decisive finish: gn-build-a-five-minute-battle-toward; Boss as the slow, readable high-stakes finale: th-costly-boss-gamble; Turns on one screen with spectators cheering and results compared after each turn, no race mode or shared floor: th-mda-fellowship; Tactics option uses mouse clicks, same boards for all, 3 to 6 boards: gn-turn-taking-tactics-time-trial; Runner ruled out: no combat and about 41 s maximum course: none; Boss only has name and intro editable, no clock in battle, score posted only at end: none

**Prototype:** Three short chapters with Gordon arriving about 1:55 so turns end before the 205 s target: rv-stopped-from-outside; Stopped players get no posted result, but the host records boss health for wine: rv-stopped-from-outside; Boss only has a name and intro line, with the spreadsheet quote as the intro: gn-battle-boss-fixed; Chapter 3 kept below the enemy cap because the boss adds grunts: gn-battle-boss-fixed; Controls card and a dash in chapter 2, with no extra moves promised: gn-battle-pc-controls; Chapters teach combo, then dash with shields, then a mix, with no rain: pt-flow-battle-3min-pc; Arc of simple fight, rising pressure, then decisive boss: gn-build-a-five-minute-battle-toward; Chapter mixes of grunts, shields and archers with at most 9 enemies and no beast in chapter 1: gn-escalate-chapters-before-the-boss; Office theme dresses real mechanics only, with no new abilities promised: pt-proto-genre-honesty; Score from engine kills and chapters, with wine decided by the host from boss health: none; Engine limits on chapters, enemy counts, health and boss timing: none

**Build:** Ended chapters and boss early (Gordon at about 115 s, most turns end near 200 s) and no time limit in the plan: rv-stopped-from-outside; Said what a stopped player sees and that the host's reading counts for wine: rv-stopped-from-outside; Grunts only in chapter 1, no beast anywhere: cs-beast-chapter-1; Chapter totals 4, 4, 7, under the 9 PC cap, chapter 3 kept below cap for boss helpers: gn-battle-pc-nine-cap; Boss only has name and intro, intro foreshadowed in chapter 3 and written as a call to action: gn-battle-boss-fixed; Told creator only one Gordon line is possible: gn-battle-boss-fixed; Three-part arc: simple enemies, mixed pressure, then boss: gn-build-a-five-minute-battle-toward; Survive goal 30 s within the 10 to 90 s range, collect 4 within 2 to 12, speeds within 0.6 to 1.4: none; Wine tie rule and 7:55pm last-turn rule written by me: none
