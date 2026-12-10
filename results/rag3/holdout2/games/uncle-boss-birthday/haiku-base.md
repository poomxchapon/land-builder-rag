## Options

### 1. Arjun's Quest: Forest Road
- **Genre:** battle
- **Pitch:** A friendly forest-themed sword adventure in 4 short chapters of grunts and shield-bearers, with one beast late and a large crowned warrior as the fixed boss, named by the design (e.g. 'The Crowned Oak King').
- **Core loop:** Chapter by chapter, swing at enemies with left click, mix clear chapters with one collect chapter that has few enemies, then face the boss at the end. Turns are compared on the same enemies and boss.
- **Why it fits:** Settles 'fights his way through' and 'big boss' directly. Chapter ramp and the light chapter before the boss keep arms fresh for a 9-year-old and a crowd of friends taking turns. Nothing bloody, fits the heroic, silly tone.

### 2. Crown Road Runner
- **Genre:** runner
- **Pitch:** A walking forest course of 6 to 8 labelled checkpoints ending at the crowned boss's portal, with hazard circles that send the player back.
- **Core loop:** Walk with W A S D to each checkpoint in order, avoid hazards, reach the portal. Score rewards clean legs and speed.
- **Why it fits:** Settles 'walks through' in a low-effort way, but the boss is only a portal, so it weakens the 'big boss' moment the creator asked for.

### 3. The Crown Board
- **Genre:** tactics
- **Pitch:** A knight crosses 4 chess-style boards in order, capturing targets while guards move on a beat, ending at a crowned-king board.
- **Core loop:** Click squares to plan a route, capture targets in order, avoid guards. Every player sees the same boards and compares lines.
- **Why it fits:** Settles 'sword' poorly because the piece is a knight, not a swordsman. Mouse clicking is slow for a room of kids shouting at the screen.

Ruled out: tactics (The creator's wish is a sword battle; a chess-piece puzzle does not give the sword fight, so it stays out of the main pick.)

## Pick

**Arjun's Quest: Forest Road.** Battle is the only shape where Arjun swings a sword and fights a boss at the end, which is his main wish. Its ramp and a light chapter before the boss let a whole party of kids reach the boss within a 10-minute turn.

Said to the creator: Each turn is capped at 600 s, but a course can only take about 41 s to run, so the cutoff will rarely decide a winner; the battle has no time limit, so turns will end when the boss is beaten or the 10 minutes are up. The boss will be a large crowned warrior with a fixed look; Uncle Ravi's face cannot be placed on it. Players will be playing one at a time, and friends will take turns and compare results on the same enemies and boss; the game cannot offer shared tasks or voice chat between friends. Should I go ahead with the forest battle and name the boss?

## Prototype decisions

# Arjun's Quest: Forest Road (battle prototype)

## 1. Look
- Sunlit forest road, green canopy, soft gold light, mossy stones along the path.
- Hero: a young knight with a plain sword and round wooden shield look.
- Enemies: goblin-like grunts, armoured shield-bearers, one forest beast, all cartoon-friendly with no blood.
- Boss: a large crowned warrior, the Crowned Oak King, wearing a bark-and-gold crown.
- Palette: greens, warm browns, gold accents. Bright and silly, never grim.

## 2. Story beats
- Intro card: the road into the forest is haunted by the Oak King's followers. Arjun must cut through them.
- Ch1: a few grunts line the road. Learn the sword.
- Ch2: shield-bearers block the path. Use the third hit to break through.
- Ch3: a forest beast blocks the road. Use the dash to dodge its red rings.
- Ch4 (collect chapter): gather 4 glowing acorns along the path with few enemies. A breather before the final push.
- Boss line (foreshadowed in Ch3 and Ch4): "The Crowned Oak King wakes. Break the bark crown!"

## 3. Flow with times (target ends by 510 s)
- 0:00 intro card.
- 0:20 Ch1 clear: 3 grunts.
- 1:30 Ch2 clear: 4 enemies, grunts and shields.
- 2:45 Ch3 clear: 1 beast plus 2 grunts.
- 4:00 Ch4 collect acorns: 4 acorns, 2 grunts only.
- 5:00 Boss: Crowned Oak King arrives.
- ~6:00 Boss down (at the earliest T+12 s, in practice several times that).
- 8:30 results shown, well before the 600 s cut-off.

## 4. Rules the player reads
- Move with W A S D, aim with the mouse, left click swings the sword.
- Third hit of a combo does double damage and reaches further.
- Space or right click dashes and briefly dodges attacks.
- Clear each chapter to move on. Collect the acorns in Ch4.
- Defeat the Crowned Oak King to win.

## 5. Scoring
- Kills: grunt 50, shield 80, beast 400, boss 2000.
- 200 per cleared chapter.
- Win bonus for speed and health left.
- The engine's clock counts up; there is no time limit in the engine.

## 6. What happens at the end
- Win: boss falls, results posted, leaderboard updated.
- Lose: player falls, game ends, result posted.
- Stopped by the adult at the party cut-off: the game is still running when stopped. The stopped player sees the "paused" screen with their current score, and their result does not count on the leaderboard unless the game ended on its own.

## 7. Playtest questions
- Is the third hit clearly the big moment for a 9-year-old?
- Does the dash feel easy to find and use in the beast chapter?
- Does the acorn chapter feel like a real break and not a waste of time?
- Does the Oak King arrive in time to finish before the cake?
- Do the friends find the boss fight exciting when they watch?

Said to the creator: This is a battle game, so Arjun fights through chapters with a sword and then faces the Crowned Oak King, a large crowned warrior standing in for Uncle Ravi, since the engine cannot put a real face on the boss. The engine has no time limit for battle games, so the plan ends by about 510 s and the adult must stop play at 600 s; a stopped player's result will not count on the leaderboard.

## Build plan

1. Genre: battle. Platform: PC, keyboard and mouse (W A S D move, mouse aim, left click sword, Space or right click dash). Play mode: race, 1 player at the controls.
2. Title: Arjun's Quest: Forest Road. Theme: sunlit forest road, green canopy, gold light, mossy stones.
3. Intro card (0:00): 'The road into the forest is haunted by the Oak King's followers. Arjun must cut through them.'
4. Chapters: 4 total (within 3 to 6).
5. Chapter 1 (0:20 target): grunts only, 3 enemies. Teaches the sword. No beast.
6. Chapter 2 (1:30 target): 4 enemies, mix of grunts and shields (shield-bearers block the path; the third hit breaks through).
7. Chapter 3 (2:45 target): 1 beast plus 2 grunts, 3 enemies total. Beast introduced here (allowed from chapter 3). Dash dodges the beast's red rings.
8. Chapter 4 (4:00 target): collect chapter. Goal type collect, 4 glowing acorns (within 2 to 12). 2 grunts only, enemy count 2, low pressure.
9. Boss: the Crowned Oak King, one fixed fight, arrives at about 5:00 (300 s). Down no earlier than about 312 s; expected several times that. Engine adds grunts during the fight; the chapter before (Ch4) stays well below the 9-enemy cap.
10. Boss name: Crowned Oak King. Boss intro line (foreshadowed in Ch3 and Ch4): 'The Crowned Oak King wakes. Break the bark crown!'
11. Enemy counts stay under 9 in every chapter; no chapter exceeds 3 foe entries.
12. Rules shown to player: W A S D move; mouse aims; left click swings; third hit of a combo does double damage and reaches further; Space or right click dashes and briefly dodges; clear each chapter to advance; collect the 4 acorns in Ch4; defeat the Crowned Oak King to win.
13. Scoring as engine: kills grunt 50, shield 80, beast 400, boss 2000; 200 per cleared chapter; win bonus for speed and health left. Clock counts up; no engine time limit.
14. Ending: win = boss falls, result posted, leaderboard updated. Lose = player falls, result posted, game ends.
15. Party cut-off at 510 s target: the design ends with the boss reached by about 300 s and expected defeat well before 510 s, leaving time for results (around 8:30 at most).
16. Stopped from outside at the cut-off: the game is still running and the engine does not end it. The stopped player sees the 'paused' screen with current score. Their result does not count on the leaderboard unless the game ended on its own.
17. Spectators: friends watch the screen and the leaderboard; boss fight is the crowd moment.
18. Playtest checks: third-hit moment clarity, dash discoverability in Ch3, acorn chapter pacing, boss timing before cake, spectator excitement.

Said to the creator: This is a sword battle game in 4 chapters ending with the Crowned Oak King, played on the PC with keyboard and mouse. Uncle Ravi's face is not built in: the boss is a large crowned warrior, which the tool allows, so the boss stays the same each time for comparisons. The boss will be finished well before the cake: it arrives about 5 minutes in, and a boss kill takes at least 12 seconds and usually longer. The game has no timer of its own, so someone must stop it at 10 minutes. If the cake is cut while a player is still fighting, that player sees the paused screen with their current score, and their result does not count on the leaderboard unless the game ended on its own.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}

**Options:** Chose battle with forest theme, 4 chapters, one late beast, grunts and shields: gn-battle-kids-ramp; Placed a collect chapter with few enemies before the boss and kept chapter counts low: gn-battle-goals-for-low-stamina-arms; Named turns as take-turns on the same enemies and boss, ruled out shared tasks and voice: rv-wish-play-together; Favoured wonder and heroic story over difficulty for the child audience: th-target-feelings-guide-design-options; Listed three shapes that differ on genre, goal structure and turn-based comparison: rv-options-list-more-than-you-keep; Kept the 600 s turn and explained the 41 s runner limit as a note: none; Boss is a fixed large crowned warrior, cannot use Ravi's face: none; Battle chapter count and enemy totals within engine limits: none

**Prototype:** Battle genre with a fixed boss, named Crowned Oak King, with an intro line: gn-battle-boss-fixed; Foreshadow the boss in Ch3 and Ch4 and write the intro as a call to action: gn-battle-boss-fixed; Ch1 has only grunts, no beast or rain: cs-boss-chapter-1; Shield in Ch2, beast in Ch3, dash mentioned in beast chapter: cs-boss-chapter-1; Ch4 is a collect chapter with few enemies placed just before the boss: gn-battle-goals-for-low-stamina-arms; Third hit as the big moment, dash for beast rings, no new moves: gn-battle-pc-controls; Plan ends by about 510 s, stopped-player rule stated: rv-stopped-from-outside; Flow timeline of 8 minutes shaped to PC with chapter pacing: pt-flow-battle-8min; Theme as forest road and acorns, no magic or new weapons: pt-proto-genre-honesty; Boss is a crowned warrior, not a flying or fire-breathing dragon: gn-battle-boss-fixed; 4 chapters, 3 to 4 enemies each, 1 beast in Ch3 only: none; Scoring follows engine values for kills and chapters: none

**Build:** Game genre battle, PC keyboard and mouse, race mode, one player at controls: none; 4 chapters, within 3 to 6: none; Chapter 1 grunts only, no beast: cs-beast-chapter-1; Chapter 2 mix of grunts and shields, 4 enemies: gn-battle-pc-nine-cap; Chapter 3 beast introduced, 3 enemies total: cs-beast-chapter-1; Chapter 4 collect chapter with 4 acorns and 2 grunts as breather: gn-battle-pc-nine-cap; Boss fixed as Crowned Oak King with foreshadowing intro line: gn-battle-boss-fixed; Boss arrives at about 300 s, ends well before 510 s cut-off: rv-stopped-from-outside; Stopped player sees paused screen and result does not count unless game ended on its own: rv-stopped-from-outside; Boss named not Uncle Ravi; boss is a large crowned warrior: gn-battle-boss-fixed; Timeline checked against minimum boss takedown of 12 s: none; Enemy counts kept under the 9-enemy engine cap per chapter: none
