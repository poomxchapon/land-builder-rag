## Options

### 1. Holloway Hill Trail
- **Genre:** runner
- **Pitch:** A walk up the old drove road to Holloway Hill, through eight labelled checkpoints of mist, bones and old wards, ending at the wyrm's portal. Hazard circles send you back to the last checkpoint.
- **Core loop:** Walk the route with W A S D, dodge the red hazard circles, reach each checkpoint in order and finish at the portal before the 600 s match clock runs out.
- **Why it fits:** Runner is the one genre that is easy to pick up in a minute, suits a shop counter, and gives a clear route for a short story walk. Solo play on a single keyboard matches one player at the controls.

### 2. The Wyrm's Three Chapters
- **Genre:** battle
- **Pitch:** A sword fight up Holloway Hill in short chapters: grunts, then shields, then a mix with a beast, ending in a fight with the crowned wyrm.
- **Core loop:** Move with W A S D, aim with the mouse, left click to strike a three-hit combo, and clear each chapter's wave before the final boss.
- **Why it fits:** Battle gives the heroic feel the owner asked for and a clear boss finale. The boss is one fixed fight, so the wyrm reads as the big ending the creator wants.

### 3. The Knight's Lair Boards
- **Genre:** tactics
- **Pitch:** A knight crosses castle boards to capture the wyrm's keepers in order while guards sweep the squares on a beat.
- **Core loop:** Click squares with the mouse to capture each target in order, avoiding guard lines on a 6 x 8 board, through several boards of rising difficulty.
- **Why it fits:** Tactics makes a fair leaderboard because every player gets the same boards and is ranked by boards cleared, then time. It is a different kind of challenge from the other two.

Ruled out: custom (Only the three game kinds in this tool can be built, so a custom game cannot be offered.)

## Pick

**The Wyrm's Three Chapters.** The creator's main wish is a sword fight with three dragons ending in the wyrm, and battle is the only genre that builds that directly. Battle chapters can use escalating mixes of enemies so the finale feels big, and the leaderboard can rank by score.

Said to the creator: The brief asks for three dragons, but the battle engine has one fixed boss, so the wyrm will be the single boss at the end and its mate and baby will be shown in the chapter story lines rather than as separate fights. The sword fight is kept, with a leaderboard of initials ranked by score.

## Prototype decisions

# The Wyrm's Three Chapters: prototype decisions

1. **Look**: heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood. The hill road is grey stone and dusk green; the wyrm is a crowned, large warrior-style boss, 2 to 3 times player height. No gore, no gritty realism. (Source: pt-style-heroic-fantasy.)

2. **Story beats**: a short bookshop-legend intro card names the Wyrm of Holloway Hill. Chapter lines foreshadow the crowned wyrm, one line per chapter, read like a story by the fire.

3. **Flow with times (about 6 to 7 minutes, under the 10 minute cap)**:
   - 0:00 intro card and controls (WASD, mouse aim, left-click three-hit combo, Space or right-click dash).
   - 0:20 Chapter 1, Grunts: 4 grunts. Teaches the three-hit combo. No beast.
   - 1:30 Chapter 2, Shields: 4 shields that block from the front. Teaches the dash behind them.
   - 2:45 Chapter 3, Mixed: grunts, shields and a first beast, up to 9 enemies, one kind at most 6. Dash leaves a red ring behind. Third hit finishes a beast.
   - 4:00 Chapter 4, Rain: falling red warning rings over a mixed wave of up to 9 enemies. Rain is the pressure layer, not a new kind.
   - 5:15 boss chapter, "Face The Wyrm of Holloway Hill", added by the engine. The boss adds 2 grunts every few seconds and slams red rings; it turns faster below half health.
   - Ending: the boss goes down after at least 12 s of clean hits, realistically several times that.
   - 6:30 results screen.

   Chapter count is 4 plus the boss, inside the 3 to 6 limit. Each chapter has at most 9 enemies. The boss arrives at 5:15 and is down no earlier than 5:27, well inside the flow.

4. **Rules the player reads**: WASD moves, mouse aims, left click swings a three-hit sword combo (third hit deals double damage and reaches further), Space or right click dashes and briefly dodges attacks. Clear each chapter's wave to advance. The hero has 10 health. The game has no time limit; a clock counts up for the leaderboard. Melee only.

5. **Scoring**: grunt 50, shield 80, beast 400, boss 2000 per kill. 200 for each cleared chapter. On a win, a bonus for speed and health left. A result is posted to the leaderboard of initials only when the game ends.

6. **Ending**: the Wyrm falls to the sword and the chapter ends on a big win screen with the leaderboard. A loss returns the player to the start of the current chapter with the score kept for the attempt.

7. **Playtest questions**:
   - Do first-time players find the three-hit combo in chapter 1 without help?
   - Does the dash get used behind shields in chapter 2, or do players just stand and swing?
   - Is chapter 4 rain too much for a 12-year-old, and does the boss feel big enough at 5:15?
   - Do regulars chase the leaderboard, and how many attempts do they make in a session?
   - Does the story intro card make the wyrm feel like the local legend?

Said to the creator: The engine is a melee sword battle with one fixed boss at the end, so the wyrm is the crowned warrior boss with the name and intro you set, not a flying dragon that breathes fire. The three dragons become one chapter-based story with the wyrm as the finale; its mate and baby are foreshadowed in the chapter lines rather than fought as separate bosses. The game has no time limit and the clock only counts up for the leaderboard, so a run ends only on win or loss. Each chapter is short, so a customer can stop after one.

## Build plan

1. Genre: battle, PC, solo, one player at the controls, keyboard and mouse (W A S D move, mouse aim, left click sword combo, Space or right click dash).
2. Chapters: 4 chapters plus the engine-added boss chapter, inside the 3 to 6 limit.
3. Chapter 1 'Grunts': 4 grunts only, goal clear. Teaches the three-hit combo. No beast. Chapter line hints at the wyrm.
4. Chapter 2 'Shields': 4 shields, goal clear. Shields block from the front; teach the dash behind them. Chapter line foreshadows the crowned wyrm.
5. Chapter 3 'Mixed': 3 grunts, 3 shields, 3 beast entries total 9 enemies, at most 6 of one kind (grunt 3, shield 3, beast 1 is 7 total; keep the beast count at 1). Lower total to 7 so the first beast is not overcrowded. Dash leaves a red ring. Third hit finishes the beast. Chapter line names the dash and the beast.
6. Chapter 4 'Rain': mixed wave of 5 enemies (grunts and shields) with falling red warning rings; rain is a pressure layer, not a new kind. Goal clear. Chapter line sets up the boss.
7. Boss chapter 'Face The Wyrm of Holloway Hill', engine-added at about 5:15. Boss name: 'The Wyrm of Holloway Hill'. Intro: 'The crowned wyrm wakes. Break its crown with three strikes.' Boss adds 2 grunts every few seconds, slams red rings, faster below half health.
8. Boss timing: arrives about 5:15 and is down no earlier than 5:27 (12 s of clean hits minimum; realistically several times that).
9. Player health 10. Grunt 3 hp, shield 5 hp, beast 14 hp, boss 48 hp. Sword hit does 1, third hit does 2.
10. Scoring: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, plus speed and health bonus on a win. Show the bonus rule in the rules screen.
11. Rules screen: say the game has no time limit and a clock counts up; a loss returns to the start of the current chapter with the score kept for that attempt.
12. Win screen: big victory with the wyrm falling, then leaderboard of initials. Result is posted to the leaderboard only when the game ends.
13. Intro card: short bookshop-legend text naming the Wyrm of Holloway Hill, then controls.
14. Look: heroic low-poly, grey stone hill road, dusk green, warm rim light, wyrm 2 to 3 times player height, crowned. No gore.
15. Moves: no magic, bows, blocking or jumping. Melee only.
16. Do not add new weapons between chapters.
17. Playtest the three-hit combo in chapter 1 and the dash behind shields in chapter 2.

Said to the creator: This is built as the sword battle you asked for: customers fight up Holloway Hill with a sword toward the Wyrm of Holloway Hill, in four chapters and then the wyrm itself. The engine allows only one fixed boss, so the wyrm is the single final fight; its mate and baby are not separate bosses in this build. The game has no time limit, so a clock counts up for the leaderboard instead of cutting play off. The score and the leaderboard post only when the game ends, and a loss returns the player to the start of the current chapter.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":4,"hazards":1,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Offer three genres and pick battle for the sword fight and boss finale: rv-options-list-more-than-you-keep; Battle chapters with escalating enemy mixes and a boss finale: gn-escalate-chapters-before-the-boss; Solo play, one player at the controls: th-formal-players-objectives; Three to five battle chapters so the match stays within 10 minutes: limit: battle 3 to 6 chapters, match 600 s; Boss only one fixed fight, so mate and baby appear as story lines, not separate fights: limit: battle one boss at the end whose look and behaviour are fixed; Leaderboard ranks by score with speed and health bonus: gn-battle-gamers-ramp; Teach one verb per chapter, combo first then shields: pt-flow-battle-3min-pc

**Prototype:** Battle genre, PC keyboard and mouse, one player at a time: none; Look: heroic fantasy low-poly palette and boss scale: pt-style-heroic-fantasy; Boss is the fixed crowned warrior, named and introduced by the design, no flying or fire: gn-battle-boss-fixed; Four chapters then the engine boss, with foreshadowing in chapter lines: gn-escalate-chapters-before-the-boss; Chapter mix: grunts, then shields, then mixed with a beast, then rain, each one new: gn-escalate-chapters-before-the-boss; Teach the combo in chapter 1 and the dash in chapter 2, and the dash for the beast in chapter 3: pt-flow-battle-3min-pc; Controls: WASD, mouse aim, three-hit combo, dash on Space or right click: gn-battle-pc-controls; Flow timing for a 6 to 7 minute session: pt-flow-battle-8min; Only the battle moves are promised; no magic, bows, blocking or jumping: gn-battle-pc-controls; No dragon or gore imagery; wyrm shown as a boss warrior: pt-proto-genre-honesty; No time limit; the clock counts up for the leaderboard: none; Scoring per kill, per cleared chapter and a speed and health bonus on win: none; Mate and baby are not separate bosses; they appear only in chapter lines: none; Chapter 1 has no beast and at most 9 enemies per chapter: none; Boss arrives at 5:15 and is down no earlier than 5:27, inside the flow: none

**Build:** Battle genre, PC, solo, WASD and mouse controls: gn-battle-pc-controls; Chapter 1 grunts only, no beast: cs-beast-chapter-1; Beast introduced in chapter 3 with dash ring and third-hit finish: cs-beast-chapter-1; Chapter 3 total kept under nine with at most six of one kind: gn-battle-pc-nine-cap; Chapter 4 rain layer over a mixed wave: gn-battle-gamers-ramp; Fixed boss named and introduced as the wyrm, foreshadowed in chapter lines: gn-battle-boss-fixed; Narrative intro card and chapter lines: cs-pc-fantasy-story; Speed and health bonus shown in rules: gn-battle-gamers-ramp; Chapter count 4 plus boss within 3 to 6: none; Boss down no earlier than 12 s after arrival: none; No time limit, clock counts up: none; Health and damage values per engine: none
