## Options

### 1. Sir Steady and the Ember Dragon
- **Genre:** battle
- **Pitch:** He is a patient knight crossing a friendly forest in three short chapters, then facing one final foe called the Ember Dragon, who appears as a large crowned warrior.
- **Core loop:** Move with W A S D, aim with the mouse and left click to swing. Chapter 1: meet a few slow grunts. Chapter 2: pick up lost shield gems with very few enemies about. Chapter 3: face a shield-bearer with a grunt or two. Then the final battle.
- **Why it fits:** Settles 'sword adventure' as real sword fighting, kept gentle: the slowest enemy speed, small groups, no archers, bombers or beasts, no timed goals, and a lighter collecting chapter between fights. Played alone while you and his mum cheer, with nothing on a clock to end it.

### 2. The Knight's Quiet Quest
- **Genre:** tactics
- **Pitch:** He is a knight piece recovering the dragon's stolen treasures across three small boards, with you beside him to talk through each move.
- **Core loop:** Look at the board, say the plan aloud, click a square, and take the treasures in order while keeping clear of guards. Board 1 has no guards, board 2 has one slow guard, and board 3 has one guard and more treasures.
- **Why it fits:** Settles 'at his own pace' as thinking before acting, with you calling hints, which may also give natural language practice. It has no sword swinging. Guards still move every 3.5 s while he thinks, it uses the mouse, and a time is shown at the end.

### 3. The Brave Walk to the Dragon's Gate
- **Genre:** runner
- **Pitch:** This tests whether he needs combat to feel like a knight: he walks a quest path, finding his armour piece by piece, to reach the dragon's gate.
- **Core loop:** Walk with the keyboard to six named checkpoints in order, from 'Find your helmet' to 'Raise your sword', stepping around a few still hazard circles, then enter the portal.
- **Why it fits:** Settles 'overwhelming' by removing enemies altogether and using only movement keys. There is no clock cutoff, but there is no fighting and no dragon battle, a hazard sends him back, and a clean walk takes well under five minutes.

## Pick

**Sir Steady and the Ember Dragon.** It is the only option that gives him sword fighting, chapters and a single final showdown, which are the heart of your idea. It can be kept calm through slow, small encounters.

Said to the creator: 1. The final boss cannot look or act like a dragon: it is always a large crowned warrior. I can only name it and write its introduction, so I would call it the Ember Dragon, a knight in a dragon's name. Also, aiming and swinging use the mouse (left click), with W A S D to move, so it is not keyboard only.
2. Nothing on a clock will cut him off, but he can still be defeated if his health runs out, so the fights will be very gentle. I also cannot promise that progress is saved between sessions, so I would plan the whole adventure as one reward of about five minutes, with short chapters, instead of one chapter per session.

## Prototype decisions

# Sir Steady and the Ember Dragon: prototype

## 1. Look
- Forest theme, warm and friendly, in daylight.
- Palette: moss green ground, cream text panels, soft gold for shield gems, ember orange for the final chapter's story. Red is kept for danger rings on the floor.
- Short text cards with one idea per sentence, so you can read them aloud together.
- The final foe is a large crowned warrior called the Ember Dragon. It does not look like a dragon, fly or breathe fire.

## 2. Story beats
| Stage | Title | Line the player reads | Goal text | Contents |
|---|---|---|---|---|
| Chapter 1 | The Forest Gate | "Sir Steady, walk in. Click three times for a strong swing." | "Clear the path." | 3 grunts |
| Chapter 2 | The Lost Gems | "The shield gems fell. Walk to each one. Press Space to dash." | "Find 4 gems." | 4 gems, 2 grunts |
| Chapter 3 | The Ember Guard | "This guard serves the Ember Dragon. Go round and hit its side." | "Clear the bridge." | 1 shield, 2 grunts |
| Final battle | The Ember Dragon | "The Ember Dragon wears a crown. Leave the red rings. Be brave, Sir Steady!" | Defeat the Ember Dragon | Fixed boss, which calls grunts |

Enemy speed is 0.6, the slowest available. Each stage adds one thing: the combo, then gathering and dashing, then going round a shield, then putting them together.

## 3. Flow (a guide only, nothing is timed)
- 0:00 Title card and keys, read together.
- 0:20 Chapter 1.
- 1:15 Chapter 2, the calm one.
- 2:15 Chapter 3.
- 3:15 Final battle.
- About 5:00 End card and cheers.

He may take much longer, and the clock never ends the game.

## 4. Rules the player reads
- **W A S D**: walk.
- **Mouse**: point your sword.
- **Left click**: swing. The third swing in a row is strong.
- **Space** or **right click**: dash away.
- **Red ring**: step out before it flashes.
- You have 10 health. You get 2 back after each chapter.
- If your health runs out, the adventure ends. You can try again.
- Take all the time you need.

## 5. Scoring
The player's cards, goals and story never mention scoring. Progress is told as chapters finished, gems found and the Ember Dragon defeated. The engine still counts silently and posts a result when the game ends. No leaderboard is part of this design.

## 6. What happens at the end
- **Win:** "You did it, Sir Steady. The forest is calm again." You and his mum cheer.
- **Health runs out:** "Brave try, Sir Steady. The forest will wait for you."

## 7. Playtest questions
1. Can he walk and aim at the same time, or does he need a practice moment with you?
2. Does he have time to leave a red ring before it flashes, especially in the final battle?
3. Does the boss with its called grunts, and its faster second half, feel brave or overwhelming?
4. Does he understand "hit its side" at the shield guard?
5. How long does a whole game take him, and are his hands tired by the end?
6. Afterwards, does he sound proud and calm? Which moment does he talk about?

Said to the creator: 1. Your final dragon will be a large crowned warrior named the Ember Dragon, because the boss's look and attacks are fixed. It slams red rings, calls 2 grunts every few seconds and speeds up below half health, so it will be much busier than the chapters. Nothing is timed, but the game does end if his health runs out, so sit with him for the first try.

2. I can't promise saving between sessions, so don't count on one chapter per visit. I have planned the whole adventure as one reward of about five minutes, longer if he likes. The engine also counts points and posts a result at the end, although the story and rules never mention them.

## Build plan

1. **Game setup:** genre battle, PC, keyboard and mouse, solo, 1 player. Forest theme in daylight. Title: "Sir Steady and the Ember Dragon". Time limit null, turn limit null. No leaderboard.
2. **Pace:** enemy speed 0.6 for the whole game. No survive, defend or capture goals, so no stage has a timer.
3. **Look:** moss green ground, cream text panels, soft gold shield gems, ember orange for the final story card. Use red only for danger rings. Use large, clear text, with one idea per sentence.
4. **Title card:** "Sir Steady and the Ember Dragon. Take all the time you need." Show the keys large: W A S D, mouse, left click, Space.
5. **Chapter 1, "The Forest Gate":** goal type clear. Foes: 3 grunts. Line: "Sir Steady, walk in. Click three times for a strong swing." Goal text: "Clear the path."
6. **Chapter 2, "The Lost Gems":** goal type collect, 4 shield gems. Foes: 2 grunts. Line: "The shield gems fell. Walk to each one. Press Space to dash." Goal text: "Find 4 gems."
7. **Chapter 3, "The Ember Guard":** goal type clear. Foes: 1 shield and 2 grunts. Line: "This guard serves the Ember Dragon. Go round and hit its side." Goal text: "Clear the bridge."
8. **Final battle:** boss.name "The Ember Dragon". boss.intro: "The Ember Dragon wears a crown. Leave the red rings. Be brave, Sir Steady!" The fight is the engine's fixed one: a large crowned warrior with 48 health that slams red rings, calls 2 grunts every few seconds, and below half health gets faster with extra rings.
9. **Totals:** 3 chapters, 8 enemies before the boss (3, 2, 3). No swarm, archer, bomber or beast.
10. **Rules the player reads:**
    - W A S D: walk.
    - Mouse: point your sword.
    - Left click: swing. The third swing in a row is strong.
    - Space or right click: dash away.
    - Red ring: step out before it flashes.
    - You have 10 health. You get 2 back after each chapter.
    - If your health runs out, the adventure ends. You can try again from the start.
    - Take all the time you need.
11. **End cards:** Win: "You did it, Sir Steady. The forest is calm again." Loss: "Brave try, Sir Steady. The forest will wait for you."
12. **Wording check:** story, goals, rules and HUD text never mention score, points, bonus, ranking or time. The engine counts silently.
13. **Length:** aim for about 5 minutes for the whole adventure. This is a guide only.
14. **Playtest:**
    - Can he walk and aim together?
    - Can he leave a red ring in time?
    - Do the boss's called grunts and faster second half feel overwhelming?
    - Does he understand "hit its side"?
    - How long does a full game take, and are his hands tired?

Said to the creator: This is a real sword adventure, but the "Ember Dragon" is a large crowned warrior. It does not look like a dragon, fly or breathe fire.

- **One chapter per session:** the plan runs all three chapters and the final battle as one adventure, aimed at about five minutes. It has no saving or chapter picking, so use the whole adventure as the reward after a session. He may take longer than five minutes, and nothing will cut him off.
- **Being slow:** there is no clock limit, but enemy hits still cost health. If it runs out, he starts again from the beginning. The final battle is the hardest part: the boss keeps calling helpers and speeds up halfway, so watch how he copes there. The engine also counts a score silently, with a bonus for speed on a win. The game's text never mentions it, and I suggest you don't either.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":8,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Offer three shapes that differ in genre and goal, with one testing whether combat is needed: rv-options-list-more-than-you-keep; Short, gentle chapter ramp with few enemies: gn-battle-kids-ramp; A light collecting chapter between fights: gn-battle-goals-for-low-stamina-arms; Collecting chapter uses gems picked up in any order: cs-inventory-wish; Give him the role of a patient knight: th-mda-fantasy; No archers, bombers or beasts, and the slowest enemy speed of 0.6: none; Boss keeps its fixed look and only takes a dragon name: battle engine limits; No time limit and no timed goals: none; Tactics guards at the gentlest 3.5 s beat with very few of them: tactics engine limits; Runner option kept to walking, ordered checkpoints and hazards: runner engine limits

**Prototype:** Forest theme, three short chapters with small groups and no beast: gn-battle-kids-ramp; Final foe is a named crowned warrior with no flying or fire: gn-battle-boss-fixed; Boss foreshadowed in chapter 3 and its intro written as a call to action: gn-battle-boss-fixed; Gem collecting chapter with few enemies between the fights: gn-battle-goals-for-low-stamina-arms; Each chapter line carries the hint for what is new: gn-battle-line-as-hint; Controls limited to walk, aim, combo and dash: gn-battle-pc-controls; Red ring rule: leave before it flashes: gn-make-battle-defense-readable-on-the; Enemy speed 0.6, no time limit, health and ending rules as the engine has them: none; No scoring words in anything the player reads: none

**Build:** Three chapters followed by one final boss, with at most 9 enemies in each chapter: Engine limits; Small groups of 3, 2 and 3 enemies in a friendly forest: gn-battle-kids-ramp; Grunts only in chapter 1, then the shield guard in chapter 3: cs-beast-chapter-1; No beast at all, to keep the game calm for his reaction times: none; Enemy speed 0.6 and no timed goals: Engine limits; Boss sets only a name and intro, and is described as a crowned warrior: gn-battle-boss-fixed; Moves limited to walking, aiming, the 3-hit combo and dash: gn-battle-pc-controls; A collect chapter as the calm middle stage: none; No score wording in anything the player reads: none
