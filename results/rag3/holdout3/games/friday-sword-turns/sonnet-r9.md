## Options

### 1. Hero's Chapters, Big Crown Boss
- **Genre:** battle
- **Pitch:** A friendly hero swings a sword through 4 short chapters of slow, easy enemies (grunts, then a few shields) and meets the large crowned boss at the end. Each child takes one stretch, and the class cheers every kill and every cleared chapter.
- **Core loop:** Move with W A S D, aim with the mouse, click to swing. Clear each chapter's few enemies, then face the boss. Chapters are short so a child's 3-minute turn ends near a chapter break and the next child takes over.
- **Why it fits:** It is the sword hero, chapters and one big baddie the teacher asked for. 'A few chapters' becomes 4, and 'beat the baddie together' becomes one shared goal. Enemy speed is low and enemy counts are small to keep it gentle and cartoonish, not gory.

### 2. Rescue and Hold the Line
- **Genre:** battle
- **Pitch:** A sword hero works through 3 chapters with timed goals: collect glowing stars, survive a short wave, defend a gate. Then the crowned boss appears. Each child plays one timed goal, so every turn has a clear job.
- **Core loop:** Each chapter gives a 10 to 90 s goal (collect, survive, defend) with few slow enemies. A finished goal hands the controls to the next child, until the boss chapter.
- **Why it fits:** It settles 'fights through' as varied small missions rather than only clearing enemies. Short timed goals suit non-gamers and give a natural handover point every minute or so.

### 3. Class Brain Quest (tests the sword assumption)
- **Genre:** tactics
- **Pitch:** No sword. Four 6 x 8 boards where a knight captures targets while a few guards move on a slow beat. The class calls out hints and one child clicks the squares.
- **Core loop:** The driver clicks squares with the mouse. The class discusses each move. Captures are made in order while guards step every 3.5 s. Hits add 5 s to the clock.
- **Why it fits:** It tests whether the fighting is essential or whether the shared cheering is the real aim. It drops the sword and the boss, so it is not the one to pick unless the sword cannot be built.

## Pick

**Hero's Chapters, Big Crown Boss.** It is the only option that keeps both of the teacher's main wishes, a sword hero in chapters and one big baddie. It also suits the whole-class, take-turns setup on one projected PC.

Said to the creator: 1) I cannot make it truly impossible to lose: the hero has 10 health and the engine cannot turn that off. I will make it very hard to lose with few, slow enemies (speed near 0.6) and small groups, and the boss is fixed and cannot be softened. 2) The game has no time limit and posts a result only when it ends, so it cannot carry a half-finished run across children by itself or ring a bell at 3:15. Plan on the 3-minute turns and the 3:15 stop being yours to run, with chapters short enough that each child finishes about one. Also, the boss takes at least 12 s of clean hits, and in practice much longer.

## Prototype decisions

1. Look
- Bright, sunny, cartoon storybook land, readable from the back of a classroom on a whiteboard. Friendly hero with a sword. Enemies are described as 'bonked', never hurt or killed. Nothing gory or scary.
- The boss is the engine's large crowned warrior, named King Crumble, a grumpy cookie king. Its red rings and its 2 helper grunts are the engine's fixed behaviour, and the text promises nothing more.

2. Story beats (4 chapters, then the boss)
- Ch1 'Wake Up Woods': 3 grunts, speed 0.6. Line: 'Crumbs are on the march. Swing to bonk them!'
- Ch2 'Shield Hill': 2 shields and 1 grunt, speed 0.6. Line: 'Shields block the front. Dash round the side, then land the big third swing.'
- Ch3 'Crumb Bridge': 3 grunts and 1 shield, speed 0.7. Line: 'The Crumb King is close. Hear his crown jingle?' This foreshadows the boss.
- Ch4 'Golden Crumbs' (collect goal, the light chapter before the boss): collect 3 golden crumbs, with only 2 slow grunts about. Line: 'Gather the crumbs to open the castle gate.'
- Boss: name 'King Crumble'. Intro: 'Who dares bonk my crumbs? Dodge the red rings, then break my crown, team!'

3. Flow with times (a quick, confident run)
- 0:00 hero shown, controls on screen: W A S D move, mouse aims, left click swings.
- 0:08 Ch1, learn the 3-hit combo.
- 0:30 Ch2, learn the dash (Space or right click) and the big third hit.
- 0:58 Ch3, mixed enemies.
- 1:25 Ch4, a calm collect chapter that lets arms rest.
- 1:45 boss arrives. The boss takes at least 12 s of clean hits, so about 2:00 is the earliest finish and about 2:35 is a realistic one.
- By about 2:35 (155 s) the boss should be down, leaving a buffer before the 180 s turn limit.
- A slower run simply spans more turns, because the next child carries on from the same moment.

4. Rules the player reads
- Move with W A S D. Aim with the mouse. Left click to swing. Three swings in a row make a big third hit.
- Space or right click dashes and dodges attacks. Dash out of red rings.
- Shields block the front, so go round the side or finish with the big third hit.
- Clear each chapter to move on. Collect the golden crumbs in chapter 4. Beat King Crumble to win.
- If the hero's health runs out, the run ends and the game starts again.

5. Scoring
- Engine score: grunt 50, shield 80, boss 2000, plus 200 for each cleared chapter, and on a win a bonus for speed and health left.
- No child is ranked. The class goal is only 'King Crumble is beaten before the bell'. The score is a class total, shown for cheering.

6. What happens at the end
- Win: the boss falls, the score and time show, and the whole class cheers. The result posts only when the game ends.
- Hero falls: the run ends and the result is posted. The teacher restarts, and the next child starts a fresh run.
- A child's 3 minutes run out mid-run: the teacher (not the game) swaps the keyboard and the next child carries on. The game does not end or post a result. If the bell rings first, the screen simply stays frozen mid-play and no result is posted, so that unfinished run does not count.
- Tip for the teacher: ending a child's turn right after a chapter clear gives the next child a fresh start.

7. Playtest questions
- Can a child who has never played reach chapter 2 without help from a friend?
- Do children find the dash by chapter 2, or does the teacher need to point it out?
- How often does the hero fall in chapters 1 to 3 with 28 different children?
- Does the boss take too long once the helper grunts arrive, given about 50 s is the target?
- Does the class cheer at chapter clears and does anyone get upset at the red rings?

Plan numbers: 12 enemies across 4 chapters plus the boss, no placed hazards, no engine time limit, a 180 s turn limit kept by the teacher, 1 player at the controls.

Said to the creator: 1) The game cannot be made impossible to lose: the hero has 10 health and the run ends if it runs out. I kept enemies few and slow (speed 0.6 to 0.7), put a calm collect chapter just before the boss, and the dash dodges attacks, so losing should be rare. A fall only restarts the run. 2) The engine has no 3 minute limit, so you (the teacher) end each turn and swap children. Nothing ends the game at the bell. If the bell rings mid-run, the screen stays frozen and no result is posted. The plan reaches the boss by about 1:45 and aims to beat it by about 2:35, so one confident child could finish alone. Slower children share the run across turns. The engine's score and time are only shown for the class to cheer at and are not used to rank children.

## Build plan

1. Genre battle, PC, one player at the controls, play mode together (28 children take turns on one classroom PC on the whiteboard). Engine clock counts up; no engine time limit (time_limit_s null). The 180 s turn is kept by the teacher.
2. Controls shown on screen: W A S D move, mouse aims, left click swings. Three swings in a row give a big third hit (2 damage). No dash is promised, because the engine lists no dash.
3. Hero health 10 (engine fixed). Enemy speeds stay low: 0.6 in chapters 1 and 2, 0.7 in chapter 3, 0.6 in chapter 4.
4. Ch1 'Wake Up Woods': goal clear, 3 grunts, speed 0.6. Line: 'Crumbs are on the march. Swing to bonk them!'
5. Ch2 'Shield Hill': goal clear, 2 shields and 1 grunt, speed 0.6. Line: 'Shields block the front. Walk round the side, then land the big third swing.'
6. Ch3 'Crumb Bridge': goal clear, 3 grunts and 1 shield, speed 0.7. Line: 'The Crumb King is close. Hear his crown jingle?' (foreshadows the boss).
7. Ch4 'Golden Crumbs': goal collect, 3 golden crumbs, 2 grunts at speed 0.6. Line: 'Gather the crumbs to open the castle gate.' Only 2 enemies, so the boss's helper grunts stay well under the cap.
8. Totals: 12 enemies across 4 chapters (3, 3, 4, 2), no beast, no placed hazards, no more than 2 foe kinds per chapter.
9. Boss: name 'King Crumble'. Intro: 'Who dares bonk my crumbs? Walk out of the red rings, then break my crown, team!' Boss behaviour is the engine's fixed one (red rings, helper grunts every few seconds, faster below half health). Nothing else is promised.
10. Timeline: Ch1 at 0:08, Ch2 at 0:30, Ch3 at 0:58, Ch4 at 1:25, boss at about 1:45. Boss is down at 1:57 at the very earliest, about 2:35 realistic for a confident run. Target boss down by 155 s. Slower runs span several turns.
11. Wording: enemies are 'bonked', never hurt or killed. Bright cartoon storybook look, big readable text for the back of the room.
12. Score: grunt 50, shield 80, boss 2000, 200 per cleared chapter, plus the engine win bonus for speed and health left. Shown as a class total for cheering, with no child ranked.
13. Rules the player reads: move, aim, swing, big third hit; shields block the front so go round the side or finish with the big third hit; clear each chapter; collect the crumbs in chapter 4; beat King Crumble to win; if health runs out the run ends and a new run starts.
14. Ending: win shows score and time and posts the result. Hero falls: run ends, result posts, the teacher restarts at chapter 1. A turn cut off by the teacher at 180 s: nothing posts, the next child carries on. If the bell rings first, the screen stays frozen mid-play and that unfinished run does not count. Teacher tip: swap keyboards right after a chapter clear.

Said to the creator: This is the sword hero, a few chapters and one big baddie that you asked for. 1) The engine cannot make it impossible to lose: the hero has 10 health and the run ends if it runs out, then restarts from chapter 1. I kept enemies slow and few to make falling rare, and a turn cut off by you or the bell never counts as a loss or posts a result. 2) I removed the dash and dodge from the rules and the chapter 2 line, because the engine only offers W A S D, mouse aim and left click. Children now walk round shields and step out of the red rings. Novices may need more than one turn to beat King Crumble, so the class win before the bell is likely but not guaranteed.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":12,"hazards":0,"time_limit_s":null,"turn_limit_s":180,"players_at_once":1}

**Options:** Listed five shapes (battle clear, battle collect/survive/defend, tactics, runner, tactics with hints), kept the three that differ most, one breaking the sword assumption: rv-options-list-more-than-you-keep; Chose a battle with short chapters and planned handovers between children, honest that only one plays at a time: th-social-is-a-separate-decision; Gentle, mistake-tolerant feel for mixed-ability children, with slow enemies and few of them: th-use-a-fail-safe-casual-round; Excitement and cheering over difficulty as the core feeling, no gore: th-target-feelings-guide-design-options; 4 chapters, at most 9 enemies each, speed 0.6 to 1.4, timed goals 10 to 90 s, no beast in chapter 1, boss fixed with at least 12 s to defeat: none; Tactics option uses the 3.5 s beat and few guards, mouse play on PC: none

**Prototype:** Plan the boss to be down by about 155 s and explain what a stopped child sees and that no result posts: rv-stopped-from-outside; Boss named King Crumble with an intro as a call to action, foreshadowed in chapter 3, with no extra boss attacks promised: gn-battle-boss-fixed; Teach the combo in chapter 1 and the dash and third hit in chapter 2, and promise no other moves: gn-battle-pc-controls; Collect chapter 4 with few enemies placed directly before the boss: gn-battle-goals-for-low-stamina-arms; One new verb per chapter, no shields and extra pressure in the same chapter: pt-flow-battle-3min-pc; Enemy counts of 3, 3, 4 and 2, speeds 0.6 to 0.7, 4 chapters, collect of 3 items: none; Say plainly that losing cannot be removed, and that scores are a class total with no ranking: none; Bright cartoon look, with enemies bonked rather than killed: none

**Build:** Plan the boss to be down by about 155 s with a buffer before the teacher's 180 s turn: rv-stopped-from-outside; Say what a stopped player sees and that an unfinished run does not post or count: rv-stopped-from-outside; Grunts only in chapter 1, no beast anywhere: cs-beast-chapter-1; Chapter counts 3, 3, 4, 2 stay far under the 9 PC cap: gn-battle-pc-nine-cap; Chapter 4 kept light (2 enemies) because the boss adds grunts: gn-battle-boss-fixed; Boss only has name and intro set; chapter 3 line foreshadows it; no extra boss attacks promised: gn-battle-boss-fixed; Dash removed from rules because the engine lists only W A S D, mouse and left click: none; Cannot make losing impossible: player health 10 and run ends on fall: none; Enemy speeds 0.6 to 0.7 within 0.6 to 1.4 limit: none
