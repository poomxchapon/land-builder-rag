## Options

### 1. Scout Quest: Forest Guardian (battle, clear and collect)
- **Genre:** battle
- **Pitch:** A forest-themed sword hero clears four chapters of grunts and shields, collecting glowing acorns along the way, then faces the crowned forest warden as the boss.
- **Core loop:** Each patrol plays one chapter: move with W A S D, aim with the mouse, click to swing, clear enemies or collect acorns before the chapter ends, then score points for kills, cleared chapters and a speed and health bonus.
- **Why it fits:** Battle fits a projector and a shouting patrol, since the whole room can watch one hero fight. Four chapters of 3 to 5 enemies with one shield chapter ramp gently toward the boss, and the scoring rewards clean, fast play so each patrol has a reason to compete. Sword and forest theme match the outdoorsy, slightly spooky feeling asked for.

### 2. Forest Trail Walk (runner, timed route)
- **Genre:** runner
- **Pitch:** The hero walks a labelled forest trail of checkpoints, dodging hazard circles, toward a portal, with each patrol racing the 10 minute slot.
- **Core loop:** The Scout walks with the keys through ordered checkpoints, each with a story label, and hazard circles send the hero back, then the portal ends the run and the score decides.
- **Why it fits:** A runner is quick to hand over, but the brief asks for a sword battle with one boss, so this option drops the sword and boss the creator asked for; it is kept only to contrast with the battle option.

### 3. Chess Forest Knight (tactics, ordered captures)
- **Genre:** tactics
- **Pitch:** A knight crosses forest-themed boards, capturing targets in order past guards that move on a beat, with boards rising in difficulty.
- **Core loop:** The Scout clicks squares to move the player piece, capturing targets in order while avoiding guards; hits add time and the leaderboard ranks boards cleared, then time.
- **Why it fits:** Tactics gives a clear, fair ranking by boards cleared, but it has no sword and no single boss, so it departs from the brief's wish for a battle.

### 4. Forest Guardian Battle with Acorn Collect
- **Genre:** battle
- **Pitch:** Same forest hero and boss as the battle option, but chapters 2 to 4 use different goals (clear, collect, survive) so each patrol faces a varied chapter.
- **Core loop:** Each patrol plays one chapter, switching between clear, collect and survive goals, then the final chapter ends at the boss.
- **Why it fits:** This keeps the battle the creator asked for, and varied goals make the chapters differ, which helps fairness across patrols.

Ruled out: runner (The brief asks for a sword battle with one boss, and a runner has no sword or boss, so it is kept only as a contrast option.); tactics (Tactics has no sword and no single boss, so it does not match the brief.)

## Pick

**Forest Guardian Battle with Acorn Collect.** Option 4 keeps the sword battle and single boss the creator asked for, and varied goals make each chapter different while the score stays fair across patrols; the runner and tactics options drop the sword and boss.

Said to the creator: The winner is decided by the score, which is kills, cleared chapters and a speed and health bonus, so the patrol that does best in its chapter gets first pick of breakfast; later chapters are harder, so each chapter's score is adjusted by its difficulty to keep it fair. Each chapter is limited to about 10 minutes and the battle clock counts up with no time limit, so patrols must finish within the slot by the team's own timing.

## Prototype decisions

# Forest Guardian Battle with Acorn Collect

## 1. Look
- Friendly forest with a slightly spooky edge: tall pines, mist between trunks, moss-covered stones, lanterns at dusk.
- Palette: deep greens, amber lantern light, grey mist. Red rings only for the beast and boss threats.
- Hero: a sword-carrying forest guardian in green cloak. Grunts are hooded forest raiders; shields are armoured raiders with round wooden shields; the beast is a large shadow wolf with glowing eyes.

## 2. Story beats (one line each, shown as chapter title plus line)
- Chapter 1, "The Edge of the Pines": "Raiders have crossed the old boundary stones. Clear the path."
- Chapter 2, "Acorn Trail": "The old oaks have dropped their seeds. Gather the acorns before the raiders scatter them."
- Chapter 3, "The Shield Line": "Their shields block the way. Hit them from the side."
- Chapter 4, "The Wolf in the Mist": "Something huge is stirring. Watch its red ring, step out, strike its back."
- Chapter 5, "The Quiet Clearing": "The raiders are thinning. Gather the last acorns and steady your breath."
- Chapter 6, "The Warden's Hall": "The Crowned Warden of the Forest waits. Break its crown."
- Foreshadowing: chapter 3 line and chapter 4 beast mention the crowned shadow.

## 3. Flow with times (battle, no game clock limit)
- Intro card, then chapter 1 (clear, grunts only, 4 enemies).
- Chapter 2 (collect, 4 acorns, 3 grunts guarding the trail, timed goal 60 s).
- Chapter 3 (clear, 2 shields and 2 grunts).
- Chapter 4 (clear, 1 beast and 2 grunts; the beast is the first beast, hint in the line).
- Chapter 5 (collect, 6 acorns, 2 grunts, lightest chapter before the boss).
- Boss arrives after chapter 5; boss intro card, then the boss fight. The boss cannot be down before T + 12 s.
- Results screen after the boss falls or the player does.

The player has 10 health and heals 2 after each chapter.

Note: the engine has 6 chapters total including the boss stage, so the five chapters above plus the boss is the full run.

## 4. Rules the player reads
- Move with W A S D, aim with the mouse, swing the sword with left click.
- Three-hit combo: the third hit deals double damage and reaches further.
- Dash with Space or right click; the dash briefly dodges attacks. Use it to leave a red ring.
- Collect goal: gather the acorns on the ground by walking over them.
- Clear goal: defeat every enemy in the chapter.
- Shields take hits from the side; the front is blocked.
- The beast charges after its red ring flashes; step out and strike its back.

## 5. Scoring
- Grunt 50, shield 80, beast 400, boss 2000.
- 200 for each cleared chapter.
- On a win, a bonus for speed and health left.
- Score is shown on the leaderboard for the race; each patrol's run is compared on the board.

## 6. What happens at the end
- The game ends when the boss falls or the player does. A result is posted only at that moment.
- The patrol with the highest score in its chapter run is the winner for breakfast. Because the engine has no time limit, the run ends at a result, and the patrol's chapter result is the score shown when the game ends.
- Chapter-by-chapter fairness: later chapters are harder, so the score compares each patrol on the same chapter sequence.

## 7. Playtest questions
- Does the chapter 2 acorn goal feel like a fair change of pace?
- Do the younger Scouts understand the dash before chapter 4?
- Is the boss fight reachable within about 10 minutes for a patrol?
- Does the beast hint in the chapter 4 line read clearly from the projector?
- Is the race leaderboard easy to read from the back of the hall?

## Numbers
- Chapters: 6 (5 plus the boss stage, counted as the final chapter).
- Enemies per chapter: 4, 3, 4, 3, 2 with the boss.
- Hazard circles: 0 (battle has none).
- Time limit: none in the engine; the clock counts up.
- Players at once: 1 at the controls, with the patrol shouting advice.


Said to the creator: This is a battle game: one hero with a sword, through chapters, ending at one fixed boss, shown on the projector with the keyboard passed around. The engine has no time limit, so the clock counts up and a result is posted only when the boss falls or the player does; this means a patrol's score is decided at that point, not at 10 minutes. Chapters use clear and collect goals so tiring arms are not asked for constant swings, and the chapter before the boss is the lightest. The engine caps each chapter at 9 enemies, and the boss is one fixed fight, so its name and intro are the only parts you choose.

## Build plan

1. Genre: battle. Six chapters total: five chapters plus the boss stage as the final chapter (plan.units = 6).
2. Chapter 1, "The Edge of the Pines", goal clear: 4 grunts only. No beast, no shields.
3. Chapter 2, "Acorn Trail", goal collect: 4 acorns to gather, 3 grunts guarding, timed goal 60 s.
4. Chapter 3, "The Shield Line", goal clear: 2 shields and 2 grunts (4 enemies). Shields block from the front; a side hit deals damage.
5. Chapter 4, "The Wolf in the Mist", goal clear: 1 beast and 2 grunts (3 enemies). This is the first beast, introduced after chapter 3. The beast charges after its red ring flashes. Dash with Space or right click to leave the ring, then strike its back. Line must mention the dash and the red ring.
6. Chapter 5, "The Quiet Clearing", goal collect: 6 acorns, 2 grunts (2 enemies). Lightest chapter before the boss.
7. Boss stage, "The Warden's Hall", fixed boss: a large crowned warrior. Boss intro card before the fight. Boss cannot fall before T + 12 s. Boss adds 2 grunts every few seconds and slams red rings; faster with extra rings below half health.
8. Boss name and intro: name the Crowned Warden of the Forest; intro line "The Crowned Warden of the Forest waits. Break its crown." (call to action, pays off chapter 3 and 4 shadow foreshadowing).
9. Enemy counts per chapter: 4, 3, 4, 3, 2, then boss. Every chapter is at most 9 enemies and at most 3 foe entries.
10. Player: 10 health, heals 2 after each chapter. Sword: 3-hit combo, third hit double damage and longer reach. Dash with Space or right click briefly dodges attacks. WASD moves, mouse aims, left click swings.
11. Scoring: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, win bonus for speed and health left. A result is posted only when the boss falls or the player does.
12. No time limit: time_limit_s = null, turn_limit_s = null, hazards = 0, players_at_once = 1.
13. Play mode race: 18 Scouts on their own copy with leaderboard; each patrol's chapter score is compared. Winner for breakfast is highest chapter-run score.
14. Rules text the player reads states the engine rule, including that the run ends only at boss fall or player death.
15. Mist, lanterns and pine palette; red rings only for beast and boss threats.

Said to the creator: This is a battle game as asked: a sword-carrying forest guardian goes through chapters and faces one boss, with one player at the keys and the patrol advising. The game has no clock limit, so a run ends only when the boss falls or the player does; the result is posted at that moment, and the chapter score is what the leaderboard compares. Chapter 1 has grunts only, with the first beast in chapter 4. Please note that the game will not stop by itself at 10 minutes, so a patrol that struggles can run longer than the chapter slot.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick the battle genre with a sword and one boss: cs-pc-fantasy-story; Forest theme with 4 chapters ramping from grunts to shields to a mix: gn-battle-kids-ramp; Varied goals (clear, collect, survive) to make chapters differ: cs-inventory-wish; Keep three options that differ on genre, goal and time: rv-options-list-more-than-you-keep; Keep the boss to one fixed warrior with no beast before late chapters: gn-battle-kids-ramp; Use the 10 minute slot as the time frame: none; Score bonus for speed and health explained to players: gn-battle-gamers-ramp; Acorn collect goal with 2 to 12 items: cs-inventory-wish

**Prototype:** Battle game with one hero, sword, chapters and one fixed boss: gn-battle-boss-fixed; Boss name Crowned Warden and intro line tied to the chapter story: gn-battle-boss-fixed; PC controls: WASD, mouse aim, left click sword, dash with Space: gn-battle-pc-controls; Third-hit and dash described as the main moves in the beast chapter: gn-battle-pc-controls; Chapter 1 is a clear goal with few grunts as a practice stage: sp-untimed-practice-opening; Chapter lines carry hints for shield (side) and beast (watch ring, strike back): gn-battle-line-as-hint; Alternating clear and collect goals with the lightest chapter before the boss: gn-battle-goals-for-low-stamina-arms; Friendly forest theme with mild spooky mist for older Scouts: gn-battle-kids-ramp; One beast only, in chapter 4, with 1 beast and 2 grunts: gn-battle-kids-ramp; Ordered flow: intro, grunts, shields, beast, mix, boss, results: pt-flow-battle-8min; Collect goal with 4 and 6 acorns, timed at 60 s: gn-battle-goals-for-low-stamina-arms; Results stated as posted only when the game ends, since the engine has no time limit: none; Key art not produced in this step: cs-key-art-ui-text

**Build:** Chapter 1 grunts only, beast from chapter 3 or later: cs-beast-chapter-1; Foe entries kept to 3 or fewer per chapter, totals 4, 3, 4, 3, 2 below the cap of 9: gn-battle-pc-nine-cap; Boss fixed: name and intro only, call to action, foreshadowed in chapter 3 and 4 lines: gn-battle-boss-fixed; Controls limited to WASD, mouse aim, left click sword, 3-hit combo, dash; dash mentioned in beast chapter line: gn-battle-pc-controls; Kids ramp: 5 chapters with boss, grunt-heavy start, one beast late, friendly forest theme, totals 2 to 4 per chapter: gn-battle-kids-ramp; Score and speed/health bonus stated in rules so the scoring is not hidden: gn-battle-gamers-ramp; Six chapters, enemy counts, timed collect goal 60 s and 2 to 12 acorns, time_limit_s null, hazards 0, units 6: none; Boss cannot fall before T + 12 s, and rules reflect that the run ends only at boss fall or player death: none
