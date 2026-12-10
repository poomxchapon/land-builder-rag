## Options

### 1. Chapter Gauntlet
- **Genre:** battle
- **Pitch:** Four sword chapters of rising pressure, then the crowned warrior boss. Chapter 1 has grunts only, chapter 2 adds shields, chapter 3 adds a swarm mix, chapter 4 is a lighter collect-style chapter, and the boss comes last.
- **Core loop:** Clear or collect in each chapter, take the 2.2 s pause and +2 health, then face the next wave, ending on the boss fight.
- **Why it fits:** Gives the streamer a dramatic chapter structure with a big boss finale. Settles 'brutal' as dense enemy waves with a clear peak at the boss, and settles 'a few hours' as a fixed event length rather than an endless run.

### 2. Boss Ladder Tactics
- **Genre:** tactics
- **Pitch:** Five chess boards of rising difficulty where each board is a trial before the final boss-like guard swarm on board 5.
- **Core loop:** Capture targets in order while guards move on a beat, with hits adding 5 s to the clock.
- **Why it fits:** Tests the assumption that the fight must be swordplay. Settles 'brutal' as puzzle difficulty, but drops the sword fight the streamer asked for.

### 3. Trial Route Runner
- **Genre:** runner
- **Pitch:** A WASD walk through 10 checkpoints with hazard circles that send the player back, ending at a portal.
- **Core loop:** Walk the route, dodge hazards, and reach the portal before the endless clock ends the run.
- **Why it fits:** Settles 'brutal' as repeated resets, but drops the sword and the boss entirely.

Ruled out: runner (The brief asks for a sword fight with a boss, which the runner does not offer. Its course has no combat.)

## Pick

**Chapter Gauntlet.** Battle is the only genre that delivers the sword fight, chapters and a fixed boss the streamer asked for. Four chapters fit a roughly 6 to 8 minute event with the boss, and a lighter chapter before the boss keeps arms fresh for the final fight.

Said to the creator: Chapter 1 has no beasts, as the engine requires, so the opening is grunts only. The boss has fixed looks and behaviour; I can set only its name and intro. There is no way to let viewers vote on boss moves in the engine, so chat cannot control the fight.

## Prototype decisions

## Chapter Gauntlet: prototype

**Look**
- PC, keyboard and mouse, third-person view of a sword warrior on a stone causeway under a dusk sky, one clear light source from ahead. Enemies are readable silhouettes: grunts in dull armour, shields with a bright front plate, beasts large and dark.
- Palette: stone grey and ember orange for the arena, a cold blue for the boss crown so it stands out.
- No text, HUD labels only where the engine provides them.

**Story beats (the chapters tell the boss's story)**
- Chapter 1, the Causeway: grunts only. Line: "The Crowned Warrior has taken the road. Hold it."
- Chapter 2, the Bastion: grunts plus shields. Line: "Their shields turn the front. Step to the side and strike."
- Chapter 3, the Beast Gate: grunts, shields and one beast. Line: "A beast guards the gate. Dash through its reach and finish with the third hit."
- Chapter 4, the Crown Road: collect-style, few enemies, a lighter breath before the boss. Line: "Gather the rune shards. The crown is near."
- Boss, the Crowned Warrior: name and intro set by the designer, for example "The Crowned Warrior rises. Break the iron crown."

**Flow (order of events, one run)**
1. Title and opening line.
2. Chapter 1, clear: grunts only.
3. Pause 2.2 s, +2 health.
4. Chapter 2, clear: grunts and shields.
5. Pause 2.2 s, +2 health.
6. Chapter 3, clear: grunts, shields and one beast, the most pressure before the boss.
7. Pause 2.2 s, +2 health.
8. Chapter 4, collect 6 rune shards with few enemies, the lightest chapter, placed directly before the boss.
9. Pause 2.2 s, +2 health.
10. The boss, about 12 s at the earliest to down, realistically several minutes of trading hits.
11. Victory or defeat, then results.

**Rules the player reads**
- W A S D to move, mouse to aim, left click for the 3-hit sword combo (the third hit does double damage and reaches further).
- Space or right click to dash; the dash briefly dodges attacks.
- Shields block hits from the front, so the player flanks or repositions.
- After each cleared chapter: 2.2 s pause and +2 health.
- The clock counts up. There is no time limit.
- The boss is a large crowned warrior that slams red rings and calls 2 grunts every few seconds, and gets faster with extra rings once below half health.

**Scoring**
- Kills: grunt 50, shield 80, beast 400, boss 2000.
- 200 per cleared chapter.
- On a win: bonus for speed and health left.
- The result is posted only when the game ends.

**What happens at the end**
- Win: the boss falls, the victory line plays, the score and bonus are posted.
- Loss: the run ends, the score so far is posted, the streamer can restart the chapters.

**Assumption on play ending**
- The brief says both "no time limit" and "I do not want a time limit", which match, so the run is not stopped from outside. The clock only counts up.

**Playtest questions**
1. Does chapter 3 feel like the peak before the boss, with the dash and third hit both needed?
2. Is the collect chapter a real breath, or does it still ask for too many swings?
3. Does the boss intro read as a call to action after chapter 4?
4. Is the 2.2 s pause long enough to read the new chapter's line?
5. Does the streamer's chat get a clear rage moment when the rings start?

Said to the creator: The game is built as a sword fight through four chapters and then the crowned warrior boss, one player at the controls. Chapter 4 is a lighter collect chapter placed right before the boss, so the arms get a rest. The run has no time limit, so the clock only counts up and the fight is decided by you failing and trying again. Viewer voting on the boss's moves is not in this tool, so the boss's behaviour stays fixed.

## Build plan

1. Genre: battle. Platform: PC, keyboard and mouse, captured for the stream. Play mode: solo, 1 player at the controls, viewers watch only.
2. Chapters: 4 sword chapters, then the fixed boss. Plan units = 4. Hazards = 0. time_limit_s = null (the clock counts up, nothing ends a run from outside). turn_limit_s = null. players_at_once = 1.
3. Chapter 1, Causeway: grunts only, 3 enemies. Line: "The Crowned Warrior has taken the road. Hold it." Goal: clear.
4. Pause 2.2 s, +2 health.
5. Chapter 2, Bastion: 3 grunts and 2 shields, 5 enemies total. Line: "Their shields turn the front. Step to the side and strike." Goal: clear.
6. Pause 2.2 s, +2 health.
7. Chapter 3, Beast Gate: 2 grunts, 2 shields and 1 beast, 5 enemies total as one beast entry plus shields and grunts (foe entries: grunt, shield, beast, 3 entries). Line: "A beast guards the gate. Dash through its reach and finish with the third hit." Goal: clear. The dash and third hit are the peak before the boss.
8. Pause 2.2 s, +2 health.
9. Chapter 4, Crown Road: collect goal of 6 rune shards, with 3 grunts only as the light breath. Line: "Gather the rune shards. The crown is near." Goal: collect 6.
10. Pause 2.2 s, +2 health.
11. Boss: name "The Crowned Warrior", intro "The Crowned Warrior rises. Break the iron crown." Fixed behaviour: slams red rings, calls 2 grunts every few seconds, faster with extra rings below half health. Boss health 48, about 12 s at the earliest to down.
12. Win: victory line, score (kills, 200 per cleared chapter, speed and health bonus) posted. Loss: run ends, score so far posted, streamer can restart chapters.
13. Rules shown to player: W A S D move, mouse aim, left click 3-hit combo (third hit double damage and reaches further), Space or right click dash that briefly dodges attacks. Shields block hits from the front, so flank. Clock counts up, no time limit.
14. Scoring as the engine has it: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, win bonus, posted only at game end.
15. Health: player 10, grunt 3, shield 5, beast 14, boss 48. Sword hit 1, third hit 2.

Said to the creator: The build follows your Chapter Gauntlet prototype: four sword chapters with a rising ramp, then the Crowned Warrior. Chapter 3 introduces the beast, which the engine does not allow in chapter 1, so it waits until the third chapter as planned. Because the engine gives no time limit, the run only ends on a win or a loss; if you want play to stop from outside, tell me and I will plan that ending.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle genre chosen for sword fight with chapters and boss: gn-build-boss-chapters-from-four-waves; Four chapters before the boss: gn-build-boss-chapters-from-four-waves; Chapter 4 is a lighter collect-style chapter placed before the boss: gn-battle-goals-for-low-stamina-arms; Session length of about 6 to 8 minutes with 4 chapters: gn-battle-chapters-by-session; Chapter 1 has grunts only, no beast: none; Boss timing and fixed look: none; Tactics option uses 5 boards, within the 3 to 6 limit: none; Runner option uses 10 checkpoints, within the 4 to 10 limit: none; Solo play, no shared-play options offered: rv-wish-play-together

**Prototype:** Battle is a sword fight through chapters up to one fixed boss, no shooting or puzzles: gn-battle-boss-fixed; Boss name and intro pay off the chapters, boss behaviour is fixed: gn-battle-boss-fixed; Four chapters before the boss, pause of 2.2 s and +2 health between them: gn-build-boss-chapters-from-four-waves; Chapter 4 is a collect chapter with few enemies placed before the boss: gn-battle-goals-for-low-stamina-arms; Controls are WASD, mouse aim, 3-hit combo and dash, with the dash and third hit as the key moves: gn-battle-pc-controls; Shields block from the front, forcing flank or reposition: gn-frontal-sword-combat; Flow order: intro, grunts, shields, beast, collect, boss, results: pt-flow-battle-8min; Beast chapter asks for the dash and third hit, shown as the big moment: gn-battle-pc-controls; No time limit, clock counts up, run ends only on win or loss: none; Play mode is solo, one player at the controls: none

**Build:** Four chapters then the fixed boss, plan units 4: [gn-build-boss-chapters-from-four-waves]; Grunts only in chapter 1, beast first appears in chapter 3: [cs-beast-chapter-1]; PC chapter ramp 3, 5, 5, collect chapter with few enemies: [gn-battle-pc-nine-cap]; Boss name and intro as call to action, foreshadowed by chapter lines: [gn-battle-boss-fixed]; Dash and third hit as the controls shown in the beast chapter line: [gn-battle-pc-controls]; Clock counts up, time_limit and turn_limit null, no outside stop: none; Health and pause values taken from the engine fixed 2.2 s and +2 health: [gn-build-boss-chapters-from-four-waves]
