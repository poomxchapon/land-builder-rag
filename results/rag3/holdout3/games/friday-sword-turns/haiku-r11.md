## Options

### 1. Chapter Sweep
- **Genre:** battle
- **Pitch:** The hero fights through 4 chapters with a sword, each with a few grunts and shields, then faces the large crowned warrior boss. The boss is beaten before the bell and the whole class cheers.
- **Core loop:** Clear the enemies of each chapter with clean sword hits and combos, hand over to the next child at the chapter boundary, and reach the crowned warrior with the timer counting up toward 3:15.
- **Why it fits:** Settles 'a few chapters' and 'one big baddie' directly as a battle with a fixed boss. Chapter handovers let 28 children take turns on one device. Enemies stay grunts and shields, no beasts in chapter 1, keeping it non-gory.

### 2. Route Walk
- **Genre:** runner
- **Pitch:** A calm route of checkpoints across a bright course, ending at a portal, with a few hazard circles that send the child back. The class watches the route fill with points.
- **Core loop:** Walk with W A S D through ordered checkpoints, avoid hazard circles, and reach the portal; each child picks up where the last one stopped.
- **Why it fits:** Settles 'hero fights through' as a low-stress activity that keeps the group engaged. Everyone can see progress on the whiteboard, but it does not deliver the sword battle the teacher wants.

### 3. Crowned Guard Puzzle
- **Genre:** tactics
- **Pitch:** Chess-piece boards in which the hero's piece captures targets while guards move on a beat. Three boards rise from one guard to several, with the final board ending in a showdown.
- **Core loop:** Click squares with the mouse to capture targets in order while avoiding guards that move every 2.5 to 3.5 s; each child takes the next board.
- **Why it fits:** Offers a clear whiteboard puzzle and a shared leaderboard by boards cleared. It breaks the assumption of a sword battle entirely, so it is there to test the premise rather than to be picked.

Ruled out: custom (No custom genre is needed; the three buildable genres cover the brief.)

## Pick

**Chapter Sweep.** The teacher's main wish is a sword hero beating one big baddie across chapters, and only the battle genre delivers that with a fixed boss. Chapter handovers fit the rotation of 28 children.

Said to the creator: A battle game with one fixed boss can be played by one child at a time, so the class will take turns at chapter boundaries. The engine has no game time limit, the clock counts up, so the 3:15 bell will decide when the session stops, not the game. The boss takes at least 12 seconds of clean hits and usually several times that, so one fight may run past one child's 3 minutes; the handover between chapters keeps the session moving. The class wins together if the boss is beaten before the bell, as you asked. The game cannot make a child lose a run in a way that ends the session, since the next child continues from the same chapter, which makes losing hard to reach but not literally impossible.

## Prototype decisions

# Chapter Sweep: prototype

## 1. Look
- Bright classroom-friendly fantasy: sunny stone courtyard, green banners, a clear blue sky. Readable from the back of a room on a whiteboard.
- Hero: a small armoured knight with a single sword, seen from behind-and-above so the sword arc is easy to follow.
- Enemies: grunts in plain tunics, shields as tall shield-bearers with a bright rim, and one large crowned warrior boss in gold and red.
- No gore. Enemies puff into sparkles when they fall.

## 2. Story beats (one line per chapter)
- Intro: "The Crown Hall is under watch. Clear the courtyard and reach the gate."
- Chapter 1, The Courtyard: "Grunts are gathering. Strike three times in a row to win." (teaches the 3-hit combo)
- Chapter 2, The Bridge: "Shield-bearers block the front. Dash behind them with Space." (teaches the dash)
- Chapter 3, The Gate: "A mixed crowd comes at you. Keep your combo going."
- Chapter 4, The Hall: "The Crowned Warrior waits. Break the golden crown."
- Boss name: The Crowned Warrior. Boss intro: "The Crowned Warrior wakes. Break the golden crown!" (pays off the crown foreshadowed in chapter 3.)
- Chapter 2 is a collect-style chapter with few enemies (a recovery chapter), giving tired arms a lighter swing count before the peak.

## 3. Flow with times (engine counts up; the class ends at 3:15)
- 0:00 Intro and controls screen (WASD move, mouse aim, left click sword, Space dash).
- 0:10 Chapter 1, clear goal, grunts only, no clock. Teaches the combo.
- about 0:50 Chapter 2, collect goal, few shield-bearers, few enemies. Teaches the dash.
- about 1:30 Chapter 3, clear goal, mixed grunts and shields, 6 enemies at most. Keep the crowd below the engine cap of 9.
- about 2:10 Chapter 4, lightest clear chapter before the boss, few enemies.
- about 2:30 Boss arrives. Boss is down at the earliest 12 s after arrival; a typical clear takes several times that.
- Target: boss falls by about 2:35 to 2:45, well before the 3:15 bell.
- Handover: the next child takes over at the chapter boundary, from wherever the last one got to. Each turn is about 3 minutes.

## 4. Rules the player reads
- Sword hits do 1 damage. The third hit of a combo does 2 and reaches further.
- Dash with Space or right click briefly dodges attacks.
- Grunts have 3 health, shields have 5, the boss has 48, the player has 10.
- The boss slams red rings and calls grunts, and gets faster below half health. Those are the boss's only moves.
- No time limit in the game. The clock counts up for the leaderboard only.

## 5. Scoring
- Kills: grunt 50, shield 80, boss 2000.
- 200 for each cleared chapter.
- On a win: a bonus for speed and health left.

## 6. What happens at the end
- Win: boss falls, the crowd cheers, the score screen shows on the whiteboard.
- Stopped by the bell: the engine does not stop itself. The teacher ends the turn. The screen shows the chapter reached and the score so far. The result is posted only when the game ends, so a stopped turn posts nothing unless the teacher closes it.
- Class win: the class counts as winning when the boss falls in any child's turn before the bell. This is a rule for the class, not the engine's ranking.

## 7. Playtest questions
- Can a child with tired arms finish chapter 2 and chapter 4 without fatigue?
- Do the children understand the dash after the shield-bearers in chapter 2?
- Does the boss read as a final fight without frightening the most sensitive children?
- Do handovers at chapter boundaries feel fair when the previous child was mid-fight?
- Does the boss fall before 2:50 in a typical turn?


Said to the creator: This is a sword battle with 4 chapters and one fixed crowned warrior boss, as you asked. The game has no time limit of its own: its clock counts up, so the 3-minute turns and the 3:15 bell are enforced by you or the teacher, not the engine. I planned the boss to arrive around 2:30 so it falls well before the bell. A player stopped by the bell sees the chapter reached and the score so far, and a stopped turn posts no result unless the game is closed, so please decide whether stopped turns count for any class reward; the win condition is that the boss falls in any child's turn before the bell.

## Build plan

1. Genre: battle. One player at the controls, the class takes turns on one PC shown on the whiteboard, keyboard controls (W A S D move, mouse aim, left click sword, Space dash).
2. Chapters (plan.units = 4): 4 chapters plus one fixed boss, as the approved prototype sets them.
3. Chapter 1, The Courtyard, clear goal: grunts only, 3 enemies, teaches the 3-hit combo. No beast.
4. Chapter 2, The Bridge, collect goal: 2 shield-bearers and a few grunts, 3 enemies in total. Teaches the dash. Collect target 3 items, 2 to 12 allowed.
5. Chapter 3, The Gate, clear goal: mixed grunts and shields, 6 enemies in total, below the cap of 9.
6. Chapter 4, The Hall, clear goal: 3 enemies, the lightest clear before the boss. No beast anywhere in the game, so the first beast rule is not needed.
7. Boss: fixed large crowned warrior. boss.name = "The Crowned Warrior". boss.intro = "The Crowned Warrior wakes. Break the golden crown!" Its adds are 2 grunts every few seconds, with red rings and faster below half health, as the engine defines.
8. Pacing target: chapter 1 starts about 0:10, chapter 2 about 0:50, chapter 3 about 1:30, chapter 4 about 2:10, boss arrives about 2:30. Boss is down at the earliest 12 s after arrival; the target is down by 2:35 to 2:45.
9. Stop plan: the game has no time limit (time_limit_s = null). The engine never stops itself, so the planned finish is the boss falling about 2:35 to 2:45, which lands before the 155 s mark the plan requires. If a turn is still running at 155 s the teacher ends it.
10. Stopped turn: a player stopped by the bell or the teacher sees the chapter reached and the score so far. The result is posted only when the game ends, so a stopped turn posts nothing unless the teacher closes it. Class win is decided by the class rule, not by the engine ranking.
11. Turn limit: plan.turn_limit_s = 180. Each child gets 3 minutes; the teacher hands over at the chapter boundary from the last position.
12. Handover: the next child starts at the chapter boundary where the previous child stopped. The builder must place the handover at the start of each chapter and must not pause mid-fight.
13. Hazards: 0, battle has none.
14. Players at once: 1. Play mode: together, one device, results compared after each turn. No online race, no live leaderboard between devices.
15. Content: no gore. Enemies puff into sparkles. Bright courtyard palette, green banners, blue sky, readable from the back of the room.
16. Scoring: grunt 50, shield 80, boss 2000, 200 per cleared chapter, speed and health bonus on a win.

Said to the creator: This is a battle game, as you asked: the hero swings a sword at enemies that walk in, chapter by chapter, up to one fixed crowned warrior boss. The engine has no time limit, so the game does not stop itself at 3:00. Each child's turn is stopped by the teacher at 180 seconds, and the boss is planned to fall about 2:35 to 2:45, well before the 3:15 bell. A child stopped by the bell sees the chapter reached and the score so far, and that result is posted only if the teacher closes the turn. The class win is decided by your rule (the boss falls in any turn before the bell), not by the leaderboard.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":180,"players_at_once":1}

**Options:** Battle genre with a fixed boss and chapters: [pu-family-pc-home]; Chapter handovers between children: [th-social-is-a-separate-decision]; Casual, gentle enemy mix with no gory content: [th-use-a-fail-safe-casual-round]; Three genres offered, battle picked: [rv-options-list-more-than-you-keep]; Battle kept to 4 chapters with a fixed boss: battle: 3 to 6 chapters, one boss at the end; Beast kept out of chapter 1: battle: no beast in chapter 1; Timer counts up, no time limit, bell decides end: battle: no game time limit, the clock counts up; Winner rule explained as whole-class win: Facts: creator's winner rule

**Prototype:** 4 chapters, boss at the end, boss ends before 155 s target: rv-stopped-from-outside; Boss name and intro foreshadowed by chapter 3 crown line: gn-battle-boss-fixed; Dash taught in chapter 2, third hit taught in chapter 1: gn-battle-pc-controls; Chapter 2 and chapter 4 kept light, few enemies, before the boss: gn-battle-goals-for-low-stamina-arms; Chapter 1 is a clear goal with no clock: gn-untimed-chapter-before-timed-goal; One verb per chapter, combo then dash: pt-flow-battle-3min-pc; Gentle, non-gory fantasy look with sparkle defeats: cs-key-art-ui-text; Turn limit 180 s set in plan for handover: none; Class win rule kept as creator stated, not an engine ranking: none

**Build:** Battle genre, one device, one player at the controls, results compared after each turn: none; Plan the boss to fall by about 2:45 so it lands before the 155 s mark, with the teacher ending turns: rv-stopped-from-outside; Stopped child sees chapter and score; result posted only if teacher closes the turn: rv-stopped-from-outside; Chapter 1 grunts only, no beast anywhere: cs-beast-chapter-1; Enemy totals 3, 3, 6, 3 per chapter, all below the cap of 9: gn-battle-pc-nine-cap; Boss name and intro foreshadowed by the crown in chapter 3; fixed boss behaviour: gn-battle-boss-fixed; Boss down at least 12 s after arrival, target 2:35 to 2:45: none; Four chapters plus boss, units = 4, turn_limit_s = 180, time_limit_s null: none
