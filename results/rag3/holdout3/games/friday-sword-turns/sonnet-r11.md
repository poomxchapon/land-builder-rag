## Options

### 1. Hero's Four Chapters
- **Genre:** battle
- **Pitch:** A friendly hero swings a sword through four bright chapters and faces one big crowned warrior at the end. Each child plays one chapter or a few minutes, and the next child carries on.
- **Core loop:** Move with W A S D, aim with the mouse, click to swing. Chapter 1 is clear 3 grunts, chapter 2 collect 4 gems, chapter 3 survive 30 s against grunts and shields, chapter 4 clear 5 enemies with a beast. Then the boss. Enemy speed starts at 0.6 and rises a little each chapter. Handovers happen at chapter ends.
- **Why it fits:** It is exactly the sword hero, a few chapters and one big baddie the teacher asked for. It settles 'fights through a few chapters' as four short chapters with different goals, and 'behave' rewards as a whole-class win. It gives cheering moments at the boss with no gore, since it is melee only.

### 2. Knight's Puzzle Quest
- **Genre:** tactics
- **Pitch:** The class helps one child at a time guide a chess piece across three boards, calling out ideas from their seats. The boss is the last board with the most guards.
- **Core loop:** Click squares to move the piece and capture the targets in order while guards move on a 3.5 s beat. Board 1 has 1 guard and later boards add more. Each child takes a board or part of one, and the class advises. Hits add 5 s but nothing is lost outright.
- **Why it fits:** It settles 'beat the baddie' as solving the last board together and suits shared whiteboard thinking, with turns per board. It drops the sword, so it is the backup if the sword wish cannot be built.

### 3. Portal Walk (assumption test)
- **Genre:** runner
- **Pitch:** No fighting: the hero walks to a glowing portal past 6 checkpoints, and hazard circles only send them back a step. Every child gets a very short turn.
- **Core loop:** Walk with W A S D to each checkpoint in order, avoid hazard circles, reach the portal. A clean run is about 40 s, so a turn of 40 s lets almost every child finish or nearly finish, and the class total decides the win.
- **Why it fits:** It tests the assumption that the game needs combat. It settles 'impossible to lose' most closely, because hazards cost only score and position. But it drops the sword and the big baddie, so it is not the pick.

## Pick

**Hero's Four Chapters.** The creator's main wish is a sword hero and one big baddie across a few chapters. Only the battle option builds that, on a keyboard and mouse, with natural handovers between chapters.

Said to the creator: 1) I cannot promise it is impossible to lose: the hero has 10 health in the engine. I will make losing very unlikely with few enemies per chapter and slow enemies, but it cannot be removed completely. 2) The boss takes at least 12 s of clean hits, and the clock counts up with no time limit, so the bell will not end the game by itself. Handovers work best at chapter ends, and a result is posted only when the game ends. Also, 28 turns of 3 minutes is 84 minutes, so tell me if you expect every child to play in one session.

## Prototype decisions

1. **Look**: A bright, friendly storybook meadow theme with a small hero in a blue cape, big and readable on a whiteboard. Enemies are round, goofy creatures, with no blood and no scary faces. The boss is a large crowned warrior in gold, towering but not frightening.

2. **Story beats**: Ch1 'Wake the Meadow' (clear 3 grunts), Ch2 'The Shield Path' (survive 30 s against grunts and shields), Ch3 'The Big Beast' (clear 5 enemies including one beast), Ch4 'Gem Garden' (collect 4 gems with 2 grunts about), then the boss. A line in chapter 3 hints that the crowned warrior is watching. Boss name: 'King Crumble'. Boss intro: 'King Crumble stomps in. Dash the red rings and win it together!' The big moment is the third hit of the combo finishing the beast.

3. **Flow with times** (one child per go, 180 s cut-off, handover at chapter ends): Go A: controls card, Ch1 about 35 s, Ch2 about 45 s, Ch3 about 60 s. Go B: Ch4 about 35 s, then the boss, which is down at about 100 s to 130 s, ending by 155 s. Enemy speed: 0.6, 0.7, 0.8, 0.8 for the four chapters. Ch1 has no clock so new players learn to move and swing first. Ch2 adds shields, with the dash taught on the card shown there. The lightest chapter (Ch4) sits right before the boss, because the boss calls extra grunts.

4. **Rules the player reads**: Move with W A S D. Aim with the mouse. Click to swing; three swings in a row make a big third hit. Press Space or right click to dash and dodge. Step out of red rings. Beat the chapter goal to move on. If your hero falls, the run ends.

5. **Scoring**: The engine scores kills, 200 per cleared chapter, and a speed and health bonus on a win. The class does not need the score: the class wins together if King Crumble falls before the bell.

6. **What happens at the end**: Boss beaten: whole class wins, cheer. Hero falls: that run ends and the next child restarts. A child stopped at 180 s sees the game simply paused by the teacher; no result is posted for an unfinished run.

7. **Playtest questions**: Can a child who has never played clear Ch1 in under 40 s? Do children find the dash by Ch2? Does the audience stay calm at the boss? Does any child get upset when the hero falls? Does the boss go end before the 155 s mark?

Said to the creator: This matches your sword hero, a few chapters and one big baddie. 1) The engine cannot make losing impossible: the hero has 10 health and a fallen hero ends that run, so I kept enemies few and slow and taught the dash. It also cannot end a go at 180 s or resume where the last child stopped, so you or a helper time each turn and hand over at a chapter end; a run stopped from outside posts no result, so you decide whether the class win still counts. 2) I moved the gem chapter to just before the boss as the easy breather, and put the timed survive chapter second after an untimed first chapter.

## Build plan

1. Genre battle, PC, keyboard and mouse, projected. plan.units 4, hazards 0, time_limit_s null, turn_limit_s 180, one player at a time.
2. Theme: bright storybook meadow. Hero with a blue cape. Round goofy enemies, no blood. Melee only.
3. Chapter 1 'Wake the Meadow': goal clear, 3 grunts, speed 0.6, no clock. Grunts only, no beast.
4. Chapter 2 'The Shield Path': goal survive 30 s, 2 grunts and 2 shields (4 enemies), speed 0.7. Shields appear here for the first time.
5. Chapter 3 'The Big Beast': goal clear, 4 grunts and 1 beast (5 enemies), speed 0.8. Story line hints the crowned warrior is watching. The beast is the first one in the game.
6. Chapter 4 'Gem Garden': goal collect 4 gems, 2 grunts about, speed 0.8. This is the lightest chapter because the boss calls extra grunts.
7. Boss: name 'King Crumble', intro 'King Crumble stomps in. Step out of the red rings and win it together!'. Behaviour is fixed by the engine.
8. Planned handover points: Go A is the controls card, Ch1, Ch2 and Ch3, about 140 s. Go B is Ch4 (about 35 s) then the boss, which should fall by about 130 s and must end by 155 s. The boss cannot fall sooner than 12 s after it arrives.
9. Rules shown to the player: W A S D to move, mouse to aim, click to swing, three swings in a row give a big third hit, step out of the red rings, beat the chapter goal to move on, if the hero falls the run ends.
10. Score: engine kills plus 200 per chapter plus a win bonus. It is not shown as a goal. The class win is the boss falling.
11. Ending: boss down shows the win screen and the whole class cheers. If the hero falls the run ends and the next child restarts from chapter 1. At 180 s the teacher pauses or stops play. Nothing is posted for an unfinished run.

Said to the creator: Two things differ from your wishes. 1) The engine cannot make losing impossible: the hero has 10 health and if it falls the run ends, so I kept that rule in the text and softened the build with grunts only at the start, slow enemies (0.6 to 0.8) and a light chapter before the boss. 2) The engine has no 180 s cut-off or chapter-end handover or saved progress, so you stop the game by hand at 180 s and swap children at chapter ends. A stopped run posts no result, so you judge the class win by seeing the boss fall and the win screen. I also changed the boss intro to say 'Step out of the red rings' because I could not confirm a dash button in the engine. Chapter order follows the approved prototype.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":180,"players_at_once":1}

**Options:** Three options differing on genre, goals and time, one assumption-breaker: rv-options-list-more-than-you-keep; Chose battle with gentle enemy speed and no gore, favouring excitement over difficulty: th-target-feelings-guide-design-options; Honest about one player at the controls and handovers between chapters: th-social-is-a-separate-decision; Tactics option with the class advising on a shared screen: cs-pc-classroom-lab; Mistakes cost little and rounds stay short for mixed-ability children: th-use-a-fail-safe-casual-round; Runner turn of about 40 s from the 41 s clean-run limit: none; Battle limits: 3 to 6 chapters, enemy speed 0.6 to 1.4, no beast in chapter 1, boss at least 12 s, player health 10: none

**Prototype:** Plan the boss go to finish by 155 s, say that stopped runs post no result and the teacher decides the class win: rv-stopped-from-outside; Boss name and intro only, with a hint in Ch3 and a call-to-action intro: gn-battle-boss-fixed; Dash taught at shields and the beast, third hit as the big moment, no other moves promised: gn-battle-pc-controls; Untimed Ch1 before the timed survive chapter: gn-untimed-chapter-before-timed-goal; Collect chapter with few enemies placed directly before the boss: gn-battle-goals-for-low-stamina-arms; One new verb per chapter: combo, then shields with dash, then beast: pt-flow-battle-3min-pc; Melee only, speeds 0.6 to 0.8, 4 chapters, 10 health means losing cannot be fully removed: engine limits; Gentle bright look with no gore, chosen by designer for the children's feelings: none

**Build:** Plan the boss to end by 155 s, say what a stopped child sees, and note that unfinished runs post no result: rv-stopped-from-outside; Grunts only in chapter 1, first beast in chapter 3: cs-beast-chapter-1; Enemy totals 3, 4, 5, 2 stay under the PC cap of 9 with 1 to 3 foe entries each: gn-battle-pc-nine-cap; Boss name and intro only, foreshadowed in chapter 3, lightest chapter before the boss: gn-battle-boss-fixed; plan.units 4, hazards 0, time_limit_s null, turn_limit_s 180, survive goal 30 s, speeds 0.6 to 0.8, gems 4: Engine limits
