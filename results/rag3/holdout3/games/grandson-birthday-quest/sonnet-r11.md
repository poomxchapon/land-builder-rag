## Options

### 1. Sir Alfie and the Grumpy Dragon
- **Genre:** battle
- **Pitch:** Alfie is a knight with a sword. He goes through four short chapters, each with his name in the title: 'Sir Alfie Rides Out', 'Biscuit's Lost Bones', 'The Shield Wall', 'Guard Biscuit'. Then he faces the grumpy dragon, which the engine adds as the last stage. Rosa can take a turn after him.
- **Core loop:** Move with W A S D, aim with the mouse and swing with left click. Win each chapter, heal 2 health, then move on. Chapter 1 is a clear goal with 3 slow grunts and no timer, so he can practise. Chapter 2 is collecting 4 of Biscuit's bones among 2 grunts. Chapter 3 is clearing 2 shields and 2 grunts. Chapter 4 is a light defend-Biscuit chapter for 20 s with 2 grunts, just before the boss. There are no beasts and no rain, and enemy speed is slow.
- **Why it fits:** This settles 'beating a dragon' as a sword fight against a named boss, which is what he asked for. It settles 'simple' as a 4-chapter path with no choices. The chapters change goal, and the lightest one sits before the boss, so it is not boring and not exhausting. Biscuit appears in the chapter lines and goals. Alfie and Rosa play by taking turns on the same PC.

### 2. Sir Alfie's Knight Puzzle
- **Genre:** tactics
- **Pitch:** Alfie is a knight piece crossing 3 castle boards to reach the dragon's treasure. Board 1 has 0 guards. The later boards have 1 guard each, with a 3.5 s beat.
- **Core loop:** Click squares with the mouse to make L-shaped knight moves. Capture the targets in order and avoid the guards. Hits add 5 s and he has 3 hearts. The boards are the same for everyone, so Rosa can try the same lines and compare.
- **Why it fits:** This settles 'simple' as slow thinking with no fast swinging, and 'brave' as a clever knight. It has no sword fight and no dragon fight, which drops the main wish. A 7-year-old may find it slower and harder to read than a sword.

### 3. Sir Alfie Rides to the Dragon's Cave
- **Genre:** runner
- **Pitch:** A story walk where Alfie rides out past 6 labelled checkpoints such as 'Biscuit's Gate' and 'The Sleepy Bridge'. A few hazard circles send him back, and the portal is the grumpy dragon's cave door. This option tests the assumption that the dragon must be fought.
- **Core loop:** Walk with the keys from checkpoint to checkpoint in order, step around the hazards, and step into the portal. The route is short, about 25 m, and takes under a minute.
- **Why it fits:** This settles 'going through chapters' as a walk, not a fight. It is the easiest way to be sure he wins. It has no sword and no dragon battle, and it is too short to feel like a birthday game, so it is a test and not a pick.

## Pick

**Sir Alfie and the Grumpy Dragon.** Only the battle option gives Alfie a sword and a dragon fight, which was the main wish. It is also the best fit for a 7-year-old who needs to win but not be bored: a gentle ramp, a practice first chapter, and a light chapter before the boss.

Said to the creator: The dragon at the end will fight like the engine's fixed boss, a large crowned warrior, and it will not look like a dragon. We can still name it 'the Grumpy Dragon' and write its story that way, with a grumpy, not scary, introduction. The boss takes a while to beat, so Alfie may need a few swings, but he heals a little after each chapter and the early chapters are gentle. Biscuit is in the chapter lines and goals, but he will not appear on screen as a dog.

## Prototype decisions

1. **Look.** A sunny meadow outside a friendly stone castle, with bright colours and round, cartoon shapes. The guards are clumsy foot soldiers. Biscuit is a small brown dog who appears in the chapter lines and goals. Nothing is dark or scary.

2. **Story beats (four chapters, then the boss).**
   - Chapter 1, 'Sir Alfie Rides Out': Clear 3 slow grunts, no timer. Line: 'Three sleepy castle guards block the road. Try a dash with Space to slip past them.'
   - Chapter 2, 'Biscuit's Lost Bones': Collect 4 bones while 2 grunts wander about. Line: 'Biscuit buried his bones and the guards are in the way. Find all 4.'
   - Chapter 3, 'The Shield Wall': Clear 2 shield guards and 2 grunts. Line: 'Shield guards lock together at the gate. Land the big third hit to break them.'
   - Chapter 4, 'Guard Biscuit': Defend Biscuit for 20 s against 2 grunts. This is the lightest chapter. Line: 'Biscuit is hiding behind you. Keep the guards away. Something big and grumpy is stomping closer.'
   - Boss (added by the engine as the last stage): name 'Grumbletail, the Dragon Knight'. Intro: 'Grumbletail stomps in, cross about his lost nap. Show him your sword, Sir Alfie!'
   - Big moment: the third hit of the combo, which does double damage, finishes a shield and later the boss.

3. **Flow with times (about 5 to 7 minutes).** Chapter 1 takes about 1 min. Chapter 2 takes about 1.5 min. Chapter 3 takes about 1 min. Chapter 4 takes about 30 s. The boss takes at least 12 s of clean hits, and in practice 1 to 2 min for a 7 year old. After each chapter the knight heals 2 health, up to the 10 maximum. Enemy speed is slow at 0.7 in every chapter. There are no beasts and no rain. The chapters change goal each time (clear, collect, clear, defend), and the lightest one sits right before the boss.

4. **Rules the player reads.** W A S D to move. Aim with the mouse. Left click swings the sword, and three swings in a row make a combo whose third hit hits harder and reaches further. Space or right click dashes and briefly dodges attacks. Win each chapter to heal 2 health. Avoid the red rings. The boss slams red rings, calls 2 grunts, and gets faster once below half health.

5. **Scoring.** Points for each kill (grunt 50, shield 80, boss 2000), 200 for each cleared chapter, and on a win a bonus for speed and health left. The result is posted only when the game ends.

6. **What happens at the end.** Nothing from outside stops a run, and the clock only counts up. If Alfie beats Grumbletail, the win screen shows his score. This is assumed to be safe either way: if he falls, Granny can simply start again with him, so the first go is not the only go. Rosa then takes her own turn on the same PC, with no turn timer.

7. **Playtest questions.** Does Alfie reach the boss without tears on his first go? Does he find the dash and the third hit by himself? Is chapter 2 too slow or too busy with the bones? Does Rosa find it too easy, and should she try faster enemies later?

Said to the creator: The dragon is the one change: the game's boss is always a large crowned warrior who slams red rings and calls helpers, so it cannot fly or breathe fire. I have named him 'Grumbletail, the Dragon Knight' and made his intro cross and grumpy, so the story still works. Everything else is as you asked: four chapters with Alfie's name, Biscuit in the lines and goals, and slow enemies. Do you want Rosa's turn on the same game, or would a harder version be better for her?

## Build plan

1. Title: Sir Alfie and the Grumpy Dragon. Genre battle, platform PC, keyboard and mouse, one player at the controls, Alfie and Rosa take turns on the same PC. plan.units 4, hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.
2. Theme: sunny meadow outside a friendly stone castle, bright round cartoon look, no rain, no beasts, nothing dark. Enemy speed 0.7 in every chapter.
3. Player: 10 health, heals 2 after each cleared chapter, capped at 10. Controls shown on screen: W A S D move, mouse aims, left click swings, three swings in a row make a combo whose third hit does double damage and reaches further, Space or right click dashes and briefly dodges attacks.
4. Chapter 1, 'Sir Alfie Rides Out': goal clear, 3 grunts, no timer. Line: 'Three sleepy castle guards block the road. Try a dash with Space to dodge their swings.' Total 3.
5. Chapter 2, 'Biscuit's Lost Bones': goal collect, 4 bones, 2 grunts wandering. Line: 'Biscuit buried his bones and the guards are in the way. Find all 4.' Total 2 enemies.
6. Chapter 3, 'The Shield Wall': goal clear, 2 shields and 2 grunts (2 foe entries). Line: 'Shield guards lock together at the gate. Land the big third hit to break them.' Total 4.
7. Chapter 4, 'Guard Biscuit': goal defend Biscuit for 20 s, 2 grunts. Lightest chapter, kept low because the boss adds its own grunts. Line: 'Biscuit is hiding behind you. Keep the guards away. Something big and grumpy is stomping closer.' Total 2.
8. Boss added by the engine after chapter 4: name 'Grumbletail, the Dragon Knight'. Intro: 'Grumbletail stomps in, cross about his lost nap. Show him your sword, Sir Alfie!' Look and behaviour are fixed: a large crowned warrior who slams red rings, calls 2 grunts, and speeds up with extra rings below half health. Only name and intro are set. Boss takes at least 12 s of clean hits.
9. Rules text for the player: avoid the red rings; win each chapter to heal 2 health; the boss slams red rings, calls 2 grunts, and gets faster below half health. No flying or fire is promised.
10. Score: grunt 50, shield 80, boss 2000, 200 per cleared chapter, plus a speed and health bonus on a win. The clock only counts up and nothing ends a go early. The result is posted only when the game ends. A fall means starting again; Rosa then takes her own turn with no turn timer.
11. Expected length about 5 to 7 minutes: chapter 1 about 1 min, chapter 2 about 1.5 min, chapter 3 about 1 min, chapter 4 about 30 s, boss about 1 to 2 min.

Said to the creator: 1. The boss is a big crowned warrior called Grumbletail, the Dragon Knight, not a drawn dragon, because the game's boss look is fixed. It will not fly or breathe fire. 2. The dash in chapter 1 dodges attacks rather than slipping past guards, so I reworded that line to say what the game really does. Everything else is as you approved: four chapters with Alfie's name, Biscuit in the goals, no timer, and easy slow guards.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Picked battle with a sword and a named boss, since the boss look is fixed: th-mda-fantasy; 4 chapters, small enemy counts, no beast, no rain, slow enemies, heal 2 after each chapter: gn-battle-kids-ramp; Chapter 1 is a clear goal with 3 grunts and no timer: sp-untimed-practice-opening; Chapter 2 collects bones and chapter 4 is a light defend chapter just before the boss: gn-battle-goals-for-low-stamina-arms; Chapters differ in goal and enemy mix, with a title and a story line each: gn-escalate-chapters-before-the-boss; Listed more shapes and kept three that differ, with the runner as the assumption test: rv-options-list-more-than-you-keep; Told the creator about the boss look in the first lines: rv-options-list-more-than-you-keep; Chose the feelings brave and heroic as the story role and labels: th-ask-for-feelings-as-playable-verbs; Tactics beat 3.5 s, 0 guards on board 1, 3 boards, mouse play: none; Runner route about 25 m with 6 checkpoints: none

**Prototype:** Four chapters then the engine boss, so units is 4: gn-escalate-chapters-before-the-boss; Boss named Grumbletail with a grumpy call-to-action intro, no flying or fire promised, and foreshadowed in chapter 4: gn-battle-boss-fixed; Dragon becomes a crowned warrior boss, and the creator is told in the first line: pt-proto-genre-honesty; Chapter lines mention the dash and the third hit, and the rules list only real PC moves: gn-battle-pc-controls; Goals alternate clear, collect, clear, defend, with the lightest chapter just before the boss: gn-battle-goals-for-low-stamina-arms; Chapter lines name grunts as sleepy guards and shields as shield guards, with no beast and no rain: st-battle-foe-meaning; Short, grunt-heavy, friendly ramp with totals of 3 to 4 per chapter and heal 2 each chapter: gn-battle-kids-ramp; Plan numbers: 4 chapters, no hazards, no time limit or turn limit, one player at a time; enemy speed 0.7 and defend 20 s are within limits: none; Ending planned without an outside clock, and a retry assumed: none

**Build:** Chapter 1 has grunts only and no beast: cs-beast-chapter-1; Chapter totals 3, 2, 4, 2 are well under the PC cap of 9: gn-battle-pc-nine-cap; Boss only has name and intro set, foreshadowed in chapter 4 line, no flying or fire promised: gn-battle-boss-fixed; Chapter before boss kept light at 2 grunts because boss adds grunts: gn-battle-boss-fixed; Controls limited to WASD, mouse, 3-hit combo and dash; dash described as dodging; third hit as big moment: gn-battle-pc-controls; Four chapters, low totals, no beast, no rain, friendly theme for a 7 year old: gn-battle-kids-ramp; Goals vary clear, collect, clear, defend, with 4 bones and 20 s inside limits; speed 0.7; units 4; hazards 0; time limit null: engine limits
