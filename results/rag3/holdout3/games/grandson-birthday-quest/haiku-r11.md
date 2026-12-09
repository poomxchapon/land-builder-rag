## Options

### 1. Sir Alfie Rides Out
- **Genre:** battle
- **Pitch:** Alfie is a brave knight with a sword who fights through four chapters, with Biscuit the dog in the story lines, then faces a grumpy crowned king at the end.
- **Core loop:** Chapter 1 clear goal with 3 grunts. Chapter 2 clear goal with 3 shields and 2 grunts. Chapter 3 clear goal with 1 beast and 2 grunts. Chapter 4 collect 2 items with 1 grunt, then the boss.
- **Why it fits:** Settles 'hard enough to win but not boring' by ramping enemy mix, with a light collect chapter just before the boss. Sword and chapters match the brief directly.

### 2. Biscuit's Castle Walk
- **Genre:** runner
- **Pitch:** Alfie walks with Biscuit through a castle route of 6 labelled checkpoints, such as 'Light the first torch for Sir Alfie', then reaches the portal.
- **Core loop:** Walk the route in order, avoid 4 hazard circles that send him back, and reach the portal at the end.
- **Why it fits:** Settles 'simple to use' with keyboard walking only. It has no sword, so it drops the battle the brief asked for.

### 3. Sir Alfie's Chess Quest
- **Genre:** tactics
- **Pitch:** Alfie's knight piece crosses 3 chess boards to capture targets in order, with Biscuit named on the final board.
- **Core loop:** Click a square to move, capture 3 targets per board, and avoid guards that move every 3.5 seconds.
- **Why it fits:** Settles 'what does Alfie do' as a puzzle rather than a fight. It is slower and uses a mouse, which is less exciting for a 7-year-old who wants swords.

## Pick

**Sir Alfie Rides Out.** Battle keeps the sword, the knights and the chapter story the brief asks for, and it can be paced gently for a 7-year-old with no beast early on.

Said to the creator: The dragon cannot be built: the final enemy is always a large crowned warrior, so the grumpy king takes the dragon's place, and Alfie's name and Biscuit can appear in the chapter titles and lines. The game is played with the keyboard (W A S D to move, the mouse to aim, left click to swing the sword), and Alfie can't win by button-mashing, so the chapters alternate fighting and a gentler coin-collecting chapter.

## Prototype decisions

## Sir Alfie Rides Out: prototype (battle)

1. **Look:** A bright, storybook castle hill under a blue sky. Alfie is a small knight in silver armour with a red plume. The sword swings in a clear arc. Warm, friendly colours, no dark or scary tones.

2. **Story beats:**
   - **Title card:** "Sir Alfie Rides Out". Biscuit the dog barks at the castle gate.
   - **Chapter 1, "The Road Gate":** "Sir Alfie and Biscuit meet three bandits on the road." Foes: 3 grunts.
   - **Chapter 2, "The Stone Wall":** "Stone guards lock shields at the gate. Biscuit keeps watch." Foes: 3 shields, 2 grunts.
   - **Chapter 3, "The Forest Boar":** "A forest boar charges. Use the dash to dodge, then strike with the third hit." Foes: 1 beast, 2 grunts.
   - **Chapter 4, "The Golden Keys":** "Collect two golden keys to open the dragon's hall. Biscuit fetches one." Goal: collect 2 items, with 1 grunt guarding them.
   - **Boss intro:** "The Grumpy Dragon King wakes. Sir Alfie, show him who is brave!" The boss is a large crowned warrior with the fixed behaviour of the engine.

3. **Flow with times:** Each chapter is short, with a clear start and a short cheer on completion (about 1 to 2 minutes each). The lighter collect chapter gives Alfie a breather just before the boss. The boss fight is the final peak.

4. **Rules the player reads:**
   - WASD to move, mouse to aim, left click to swing the sword.
   - Three quick clicks make a combo. The third hit is the big one.
   - Space or right click to dash and dodge.
   - Clear each chapter to move on. Collect the keys in chapter 4.

5. **Scoring:** Points for each defeated foe, 200 for each cleared chapter, and a bonus for speed and health left when Alfie wins.

6. **Ending:** Defeating the boss ends the game with a cheer and a results screen. If Alfie loses, he can try the chapter again with his health restored.

7. **Playtest questions:**
   - Can Alfie win the first two chapters on his own with little help?
   - Does the dash feel easy to find and use?
   - Does the dragon feel grumpy rather than frightening?
   - Does Biscuit appear clearly enough in the story?

Design note: the boss is a fixed crowned warrior. The dragon is presented as the Grumpy Dragon King through the name and intro only.

Said to the creator: The dragon is shown as a grumpy crowned king, because the battle game uses one fixed boss that is a large crowned warrior; only its name and intro are set by the design. Chapters are short and named after Alfie, with Biscuit in the story lines and a dash to help Alfie dodge.

## Build plan

1. Genre: battle. Title: Sir Alfie Rides Out. Target: PC with keyboard, one player at the controls.
2. Plan: units 4 (chapters), hazards 0, time_limit_s null, turn_limit_s null, players_at_once 1.
3. Theme: bright storybook castle hill, blue sky, warm friendly colours, no dark tones. Alfie is a small knight in silver armour with a red plume.
4. Chapter 1 "The Road Gate": card text "Sir Alfie and Biscuit meet three bandits on the road." Enemies: 3 grunts only. Goal: clear. Mention Biscuit barking at the gate on the title card.
5. Chapter 2 "The Stone Wall": card text "Stone guards lock shields at the gate. Biscuit keeps watch." Enemies: 3 shields and 2 grunts (5 total). Goal: clear. Teach hitting from the side.
6. Chapter 3 "The Forest Boar": card text "A forest boar charges. Use the dash to dodge, then strike with the third hit." Enemies: 1 beast and 2 grunts (3 total). Goal: clear. Show the dash and third hit as the big moment.
7. Chapter 4 "The Golden Keys": card text "Collect two golden keys to open the dragon's hall. Biscuit fetches one." Enemies: 1 grunt guarding the keys. Goal: collect 2 items. Light breather before the boss. Keep the total under the cap since the boss adds grunts.
8. Boss: fixed large crowned warrior, shown as the Grumpy Dragon King. boss.name: "Grumpy Dragon King". boss.intro: "The Grumpy Dragon King wakes. Sir Alfie, show him who is brave!"
9. Controls shown to player: WASD to move, mouse to aim, left click to swing. Three quick clicks make a combo; third hit is the big one (double damage). Space or right click to dash and dodge.
10. Scoring: grunt 50, shield 80, beast 400, boss 2000 per kill; 200 per cleared chapter; speed and health bonus on a win. Result is posted only when the game ends.
11. Difficulty: the player has 10 health; grunts 3 hits, shields 5, beast 14. Keep enemy speed around 0.8 for chapters 1 and 2, rising to 1.0 for chapters 3 and 4 and the boss fight.
12. No time limit: the clock counts up and nothing cuts a go off. Boss arrives after chapter 4 and cannot fall before 12 s.
13. Ending: boss defeated shows a cheer and results screen. If Alfie loses, retry the current chapter with health restored.
14. Dragon is grumpy, not frightening: no fire, no flying in the intro or attacks, only the engine's crowned warrior behaviour.
15. Biscuit appears in the title card, chapter 1 and 2 lines, and chapter 4 line.

Said to the creator: This is a sword battle game, as you asked: Alfie swings his sword at enemies that walk in, chapter by chapter, ending in one boss fight. The dragon is shown through its name and intro, while the fight itself is the engine's fixed crowned warrior. Nothing ends the game on a clock, so Alfie can take as long as he needs; the game only stops when the dragon falls or Alfie does, and the score is shown then.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle genre with a sword and chapters, with the dragon replaced by the fixed boss: th-mda-fantasy; 4 chapters with grunts first, one beast late, and totals kept small for a 7-year-old: gn-battle-kids-ramp; Chapter 1 is a clear goal with a few grunts as untimed practice: sp-untimed-practice-opening; Collect chapter placed before the boss to ease tired arms: gn-battle-goals-for-low-stamina-arms; Escalation by changing enemy mix rather than adding bodies, boss last: gn-escalate-chapters-before-the-boss; No rain, no beast in chapter 1, boss is a fixed crowned warrior: none

**Prototype:** Four chapters, escalating from 3 grunts to shields and a beast, with a collect chapter before the boss: gn-escalate-chapters-before-the-boss; Chapter 4 is a light collect chapter with 1 grunt just before the boss: gn-battle-goals-for-low-stamina-arms; Boss named and introduced as a grumpy crowned king, foreshadowed in chapter lines: gn-battle-boss-fixed; Controls described as WASD, mouse, 3-hit combo and dash only: gn-battle-pc-controls; Each enemy named by story meaning (bandits, stone guards, forest boar): st-battle-foe-meaning; Dragon presented as a king with no flying or fire, to match the fixed boss: gn-battle-boss-fixed; Theme dresses the sword battle only, no riding or flying: pt-proto-genre-honesty; No game time limit, so time_limit_s is null: none

**Build:** Battle genre, four chapters with one fixed boss: gn-battle-boss-fixed; Chapter 1 uses grunts only, no beast: cs-beast-chapter-1; Beast introduced in chapter 3 after grunts and shields: cs-beast-chapter-1; Enemy counts per chapter (3, 5, 3, 1 grunt guard) kept low and ramped: gn-battle-pc-nine-cap; Chapter before the boss kept light, a collect goal with 1 grunt: gn-battle-boss-fixed; Controls limited to WASD, mouse, 3-hit combo and dash: gn-battle-pc-controls; Boss name and intro foreshadowed by story lines: gn-battle-boss-fixed; Story lines in chapter cards, gentle ramp for a 7-year-old: cs-pc-fantasy-story; Time limit null and no turn cutoff: none; Enemy health, player health, and scoring from engine values: none
