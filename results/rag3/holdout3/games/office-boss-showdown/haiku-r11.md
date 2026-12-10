## Options

### 1. Gordon's Gauntlet: Five Stages, One Boss
- **Genre:** battle
- **Pitch:** A short sword battle in five chapters of rising pressure, ending at a large crowned warrior named Gordon, the managing director, who taunts with lines like 'Where are the spreadsheets?'. Chapter 1 is a clear goal with a few grunts, later chapters add shields, swarms and a beast, and the boss arrives as the finale.
- **Core loop:** Clear enemies with W A S D and left-click sword combos, advance chapter by chapter, then defeat the boss. Each turn ends at 240 s or on the boss result, and the most boss damage wins the wine.
- **Why it fits:** Battle gives the clearest triumphant climax people can cheer, and the one-player-at-the-controls format suits a crowd watching the big screen. The chapter arc builds to a boss moment. Chapter 1 teaches the controls without a clock, which suits staff who rarely play. Boss damage is measured directly, so the wine rule matches the scoring.

### 2. Dodge Run to the Portal
- **Genre:** runner
- **Pitch:** A walking course across a corporate office floor plan with 8 labelled checkpoints such as 'Expense Claims' and 'Quarter Close', dodging hazard circles that send the player back to the last checkpoint, ending at a portal. Each turn is a race against the clock with the score posted.
- **Core loop:** Walk with W A S D between checkpoints, avoid the hazard circles, reach the portal. Points come from checkpoints and the finish time bonus.
- **Why it fits:** Runner is easy to pick up and watchers can see the hazards and the finish clearly on a big screen. It settles the 'sword fight' wish poorly, though: it drops the sword fight and the boss, so it does not deliver the main thing the creator asked for.

### 3. Gordon's Chess Escape
- **Genre:** tactics
- **Pitch:** A knight crosses 6 x 8 boards capturing targets in order while guards sweep attacked squares on a beat. Gordon appears as the guard on the final board.
- **Core loop:** Click squares with the mouse to move the knight, capture targets in order, avoid guard sweeps. The clock runs across all boards with 5 s added per hit.
- **Why it fits:** Tactics has a clear per-turn score (boards cleared, then time), but it drops the sword fight the creator asked for and gives no boss damage to count for the wine rule.

Ruled out: tactics (Drops the sword fight and has no boss damage to decide the wine, so it does not match the creator's main wish.)

## Pick

**Gordon's Gauntlet: Five Stages, One Boss.** Battle is the only option that keeps the sword fight and the boss Gordon, the creator's main wishes, and it gives a direct boss damage total for the wine rule. Five chapters with mixed enemies and a clear boss finale fit the arc of a short party session.

Said to the creator: The engine turns are 240 s, but the battle is not likely to need all of it, and the boss takes at least 12 s of clean hits, several times that in practice. Also, the winner is decided by boss damage in a turn as you asked, and a turn ends early if the boss is defeated. A runner course finishes in about 41 s, so the 240 s cutoff will rarely decide a runner turn; if you want faster turns, a battle turn can be shortened by the creator, or the score can decide.

## Prototype decisions

# Gordon's Gauntlet: Prototype

## 1. Look
- Dark stone arena seen from behind the player, lit warm like a party hall stage, with a big clear sword and a simple round shield-free hero.
- Grunts are small grey office-suit figures; shields are tall tan crates held in front; beasts are heavy brown charging shapes.
- Gordon is a large crowned warrior in a navy suit and gold crown, read clearly from across a room.
- No text on the game art beyond what the engine draws itself.

## 2. Story beats
- Intro card: "Gordon's Gauntlet. The managing director has the spreadsheets. Reach him."
- Chapter 1, "The Corridor": clear the grunts, learn the sword combo. Line: "Stragglers from the finance floor. Clear them."
- Chapter 2, "The Shield Line": shields hold the front. Line: "Budget committee. Break their guard."
- Chapter 3, "The Swarm": a mixed crowd of grunts and shields. Line: "Invoices everywhere. Keep moving."
- Chapter 4, "The Beast": a single charging beast arrives. Line: "Dash clear of the charge, then strike." The dash is mentioned here.
- Foreshadow in chapter 3 or 4: "The crown is in the boardroom. Someone is guarding the spreadsheets."
- Boss intro: "Gordon, the managing director, stands on the stairs. Where are the spreadsheets?"

## 3. Flow with times
The engine has no time limit for battle, so the clock counts up. The party stops each go at about 240 s, so the plan ends by about 205 s.
- 0:00 to 0:30: hero intro and controls shown in chapter 1.
- 0:30 to 1:20: chapter 1, clear goal, few grunts, learn the combo.
- 1:20 to 2:10: chapter 2, shields, learn to hold back and strike.
- 2:10 to 2:50: chapter 3, mixed swarm of grunts and shields.
- 2:50 to 3:20: chapter 4, one beast, dash to dodge the charge. This chapter is kept light so the arms can rest before the boss.
- 3:20 to 3:30: Gordon arrives. He is down at the earliest about 12 s later with clean hits, so the boss fight is planned to finish by about 3:50 to 4:00 for a skilled player.
- 4:00 to 4:05: win screen, score and wine result shown.

A stopped player at 240 s sees the current chapter and the damage dealt to Gordon so far. Their result is posted only when the game ends, so a stopped player's result is not counted for the wine unless the boss fell or the player died before the stop. The team agrees this rule.

## 4. Rules the player reads
- W A S D to move, mouse to aim, left click for the three-hit sword combo.
- Space or right click to dash, which briefly dodges attacks.
- Clear each chapter to move on. The last hit of the combo does double damage.
- Defeat Gordon to win. The wine goes to whoever deals the most damage to him in their turn.

## 5. Scoring
- Kills: grunt 50, shield 80, beast 400, Gordon 2000.
- 200 for each cleared chapter.
- On a win, a bonus for speed and health left.
- The wine ranking uses boss damage dealt in the turn, as the party asked.

## 6. What happens at the end
- Gordon falls: big victory fanfare, the boss result is posted, and the next volunteer steps up.
- The player falls: the result is posted and the next volunteer steps up.
- The 240 s stop: the operator ends the turn and the result is recorded as the boss damage dealt so far.

## 7. Playtest questions
- Can a first-time player clear chapter 1 without help?
- Is the dash understood before the beast in chapter 4?
- Does the crowd cheer at the third hit that reaches Gordon?
- Does a full turn of about 4 minutes leave enough time for the boss to be reached?
- Does the wine ranking feel fair to players who got stopped at 240 s?

Said to the creator: This is a sword battle in four chapters ending at Gordon, one player at the controls, with the group taking turns on one screen. Because a battle has no time limit in the engine, the party must stop each turn at about 240 s; the plan ends the chapters and the boss by about 205 s so there is time to finish. A player stopped at 240 s has their boss damage recorded so far, and that result counts for the wine only as the turn's damage total; the engine posts results only when the game ends, so the party should note the stop time. Gordon's name and intro come from the chapter story, and the engine fixes his behaviour.

## Build plan

1. Genre: battle. Play mode: solo, one player at the controls, 30 staff taking turns on one device.
2. Chapters: 4 (plan.units = 4). Battle has no hazards: plan.hazards = 0.
3. plan.time_limit_s = null (battle has no game time limit; the clock counts up).
4. plan.turn_limit_s = 240. The operator ends the go at 240 s from outside the game.
5. plan.players_at_once = 1.
6. Boss: one fixed crowned warrior. Set boss.name = "Gordon", boss.intro = "Gordon, the managing director, stands on the stairs. Where are the spreadsheets?"
7. Chapter 1 "The Corridor": grunts only, enemy count 3. Intro line: "Stragglers from the finance floor. Clear them." Goal: clear. Teaches the W A S D movement and the left-click three-hit combo.
8. Chapter 2 "The Shield Line": shields, enemy count 5. Intro line: "Budget committee. Break their guard." Goal: clear. Teaches striking shields head-on and holding back.
9. Chapter 3 "The Swarm": grunts and shields mixed, enemy count 8 (3 grunts across entries plus shields and grunts, total 8, at most 3 entries). Intro line: "Invoices everywhere. Keep moving." Foreshadow line in this chapter: "The crown is in the boardroom. Someone is guarding the spreadsheets." Goal: clear.
10. Chapter 4 "The Beast": one beast plus 4 grunts, total 5 enemies, at most 3 entries. Intro line: "Dash clear of the charge, then strike." Dash is Space or right click and briefly dodges attacks. Goal: clear.
11. Enemy counts stay at or below 9 per chapter. No beast in chapter 1.
12. Chapter kinds are only grunt, shield, swarm, beast from the enemy list. No archers or bombers.
13. Scoring: grunt 50, shield 80, beast 400, Gordon 2000; 200 per cleared chapter; on a win a speed and health bonus. Score is shown at the win screen.
14. Timeline target: chapter 1 0:30 to 1:20; chapter 2 1:20 to 2:10; chapter 3 2:10 to 2:50; chapter 4 2:50 to 3:20; Gordon arrives at 3:20 and is down at 3:20 + 12 s at the earliest. Planned finish 3:50 to 4:00 for a skilled player. The game must end at or before about 205 s of play, so plan the boss arrival earlier than 3:20 if needed and treat 205 s as the hard target for the win.
15. Stopped-player rule: at 240 s the operator ends the go. The player sees the current chapter and the boss damage dealt so far. The result is posted only when the game ends, so a stopped player's result counts for the wine only if Gordon fell or the player died before the stop. Show this on the result screen.
16. Wine rule as the creator set it: most boss damage in the turn wins. Boss damage is recorded per turn and compared after each turn.
17. Win and loss flow: Gordon falls -> big victory fanfare, boss result posted, next volunteer. Player falls -> result posted, next volunteer. Stop at 240 s -> operator ends turn, boss damage so far recorded.
18. Rules shown to the player: W A S D to move, mouse to aim, left click for the three-hit combo (last hit does double damage), Space or right click to dash and briefly dodge, clear each chapter to advance, defeat Gordon to win, wine goes to most boss damage.
19. Intro card: "Gordon's Gauntlet. The managing director has the spreadsheets. Reach him."
20. No on-screen text on game art beyond what the engine draws.

Said to the creator: The build follows your prototype: four chapters of rising pressure, then Gordon, with the wine going to the most boss damage in each turn. One limit to know: the battle engine has no time limit, so the game will not stop itself at 240 s. The operator must end each turn, and a player stopped at 240 s has their result counted for the wine only if Gordon fell or they died before the stop; the result screen will show this. Chapter 4 is one beast with 4 grunts and chapter 1 has grunts only, as the beast cannot appear in the first chapter.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}

**Options:** Choose battle as the pick for the sword fight and boss wish: rv-options-list-more-than-you-keep; Chapter 1 is a clear goal with few grunts and no clock: sp-untimed-practice-opening; Chapters escalate from grunts to shields, swarm and a beast, then the boss finale: gn-build-a-five-minute-battle-toward; Boss is a slow, readable finale with a clear penalty and reward: th-costly-boss-gamble; Spectators watch the screen and the boss damage total, no shared floor: th-mda-fellowship; Battle chapter count set to five and enemy counts at most 9 per chapter: none; No beast in chapter 1: none; Turn length kept at 240 s and boss must not appear before 12 s of play: none

**Prototype:** Four chapters with the boss last, ending before the stop: rv-stopped-from-outside; Boss is the fixed fight with name and intro only, foreshadowed in chapter 3: gn-battle-boss-fixed; Dash mentioned in beast chapter, third hit as big moment: gn-battle-pc-controls; Chapter 1 is an untimed clear goal with few grunts: sp-untimed-practice-opening; Chapter order escalates from grunts to shields to swarm to beast: gn-escalate-chapters-before-the-boss; Light beast chapter just before the boss for tiring arms: gn-battle-goals-for-low-stamina-arms; Five-minute arc with a decisive finish and clear win screen: gn-build-a-five-minute-battle-toward; One verb per chapter: combo, then shield handling, then dash: pt-flow-battle-3min-pc; Look kept to in-engine figures with no text in art: cs-key-art-ui-text; Narrative in chapter lines and boss intro: cs-pc-fantasy-story

**Build:** Four chapters, plan.units = 4, no hazards, plan.time_limit_s null, plan.turn_limit_s 240: gn-build-a-five-minute-battle-toward; engine limits (battle 3 to 6 chapters); rv-stopped-from-outside; Chapter 1 grunts only, beast introduced in chapter 4: cs-beast-chapter-1; Chapter enemy counts 3, 5, 8, 5 (under the 9 cap, with the beast in a later chapter): gn-battle-pc-nine-cap; Boss name Gordon and intro line pays off the foreshadow in chapter 3: gn-battle-boss-fixed; Stopped player's result counts only if boss fell or player died before stop; shown on result screen: rv-stopped-from-outside; Boss arrival timing checked against the 12 s minimum fall time and the 205 s target: engine limits (boss down at T + 12 s at the earliest); Wine ranked by boss damage per turn, as the creator asked: none; Scoring values as in the prototype: none
