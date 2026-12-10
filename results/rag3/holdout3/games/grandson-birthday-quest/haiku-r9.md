## Options

### 1. Sir Alfie Rides Out (Forest Chapters)
- **Genre:** battle
- **Pitch:** Alfie is the last knight of the forest, fighting through three short chapters of grunts and shields, then the grumpy dragon boss. Chapters are named with his name and Biscuit appears in a chapter line.
- **Core loop:** Chapter 1 clear goal with 3 grunts (untimed practice); chapter 2 collect goal with few enemies (rest for arms); chapter 3 clear with grunts and shields, up to 5 per kind; then Face the dragon boss.
- **Why it fits:** Battle matches the role of a knight with a sword and gives the boss fight that Alfie will remember. Forest theme is friendly. Goal variety protects tired arms and the light chapter sits just before the boss.

### 2. Alfie's Quest for the Grumpy Dragon Egg
- **Genre:** runner
- **Pitch:** Alfie walks a forest route of 6 checkpoints as a knight courier, lighting lanterns and collecting the dragon's lost egg, with hazard circles that send him back and a portal to the dragon's cave.
- **Core loop:** Walk to each labelled checkpoint in order ('Light the first lantern', 'Find Biscuit the dog'), avoid hazards, reach the portal.
- **Why it fits:** Keyboard walking suits a 7-year-old. No sword fight, so it settles the unclear word 'beating' by making the dragon a meeting rather than a combat.

### 3. Sir Alfie and the Castle Chess Quest
- **Genre:** tactics
- **Pitch:** Alfie is a knight piece crossing a castle board to free captives, with Biscuit as a rescued companion, across 3 boards.
- **Core loop:** Mouse-click moves of the knight to capture targets in order while guards move on a slow beat.
- **Why it fits:** Puzzle-style play for a child who likes knights. Board 1 has no guards for practice. It breaks the assumption that a dragon must be fought, and is not the pick because the creator's main wish is a sword battle against a dragon.

Ruled out: runner (Kept as a second option, but it does not give the sword and dragon fight the creator asked for.)

## Pick

**Sir Alfie Rides Out (Forest Chapters).** The creator's main wish is a sword knight beating a dragon over chapters, which only battle can build. Battle chapters can be kept short, with a light chapter before the boss and an untimed first chapter, so Alfie can win on his birthday without boredom.

Said to the creator: The main option is a sword battle: three short chapters named after Alfie, a friendly forest, Biscuit in a chapter line, and a grumpy dragon boss at the end. Chapter 1 is a gentle practice, and the chapter before the boss is light so he is not worn out. The dragon will be grumpy rather than frightening. Note that the game has no sound of its own, so there is no voice or music.

## Prototype decisions

# Sir Alfie Rides Out (Forest Chapters)

## Look
- Friendly forest: green and gold light, soft mossy ground, tall trees at the edges, a warm sunny sky.
- Alfie is a small armoured knight with a bright sword and a round shield on his arm. He is seen from behind and above so he is easy to read.
- The dragon boss is a large crowned warrior from the engine, shown with a grumpy look and a red-gold crown. It does not breathe fire or fly.
- Biscuit appears as a small dog at the edge of the chapter 3 scene, near the path.

## Story beats
1. Intro card: "Sir Alfie Rides Out. The last knight of the forest sets out to win back the quiet woods."
2. Chapter 1, "Sir Alfie Rides Out": Three grunts come down the forest path. Line: "Bandits block the forest path. Swing your sword and clear the way, Sir Alfie."
3. Chapter 2, "Biscuit Finds the Trail": Collect goal. Line: "Gather the three golden acorns. Take your time, brave knight, and rest your arms." Few enemies, so the player is not asked for constant swings.
4. Chapter 3, "The Shield Wall": Clear goal with grunts and shields. Line: "Stone guards lock shields at the gate. Hit them from the side. Biscuit is watching you." Shields are at most 5. Dash with Space or right click to leave a red ring.
5. Boss, "Face the Dragon King": Engine-added fight. Intro: "The grumpy dragon king wakes from his nap. Strike with your third hit and show him who guards this forest."

## The flow with times
- 0:00 intro card.
- Chapter 1: clear 3 grunts, untimed. Expected 1 to 2 minutes.
- Chapter 2: collect 3 acorns, few enemies, untimed. Expected 1 to 2 minutes.
- Chapter 3: clear with grunts and up to 5 shields. Expected 2 to 3 minutes.
- Boss arrives after chapter 3. It is down at the earliest 12 s after arrival and in practice takes several minutes. The chapter before the boss is light, so the peak is the boss fight.

## Rules the player reads
- Move with W A S D. Aim with the mouse. Left click swings the sword.
- A three-hit combo: the third hit deals double damage and reaches further.
- Dash with Space or right click to briefly dodge attacks and red rings.
- Hit shields from the side.
- Watch the red ring of the dragon and step out of it.

## Scoring
- Kills: grunt 50, shield 80, boss 2000.
- 200 for each cleared chapter.
- On a win, a bonus for speed and health left.
- A result is posted when the game ends.

## What happens at the end
- If Alfie wins, the dragon king is beaten and the forest is safe. Show the score and a short happy line.
- If Alfie loses, he gets a gentle retry from the start of the chapter with a kind line, not a harsh one.
- No game clock limits the run. The clock counts up.

## Playtest questions
- Can Alfie clear chapter 1 on his own with no help?
- Do his arms stay fresh through the collect chapter?
- Does the shield line make him hit from the side?
- Does he want to try the dragon again after a loss?
- Does Rosa find the boss fun enough to want a turn?

Said to the creator: This is a sword battle game in three forest chapters ending with the grumpy dragon king, as you asked: Alfie is a knight with a sword and Biscuit appears in chapter 3. The engine's boss is a large crowned warrior, so the dragon is shown as a crowned dragon king with no fire or flying. Chapter 2 is a gentle collect goal to rest Alfie's arms before the boss. Please check the chapter names and the lines with Alfie in mind.

## Build plan

1. Genre: battle, PC keyboard (W A S D move, mouse aim, left click sword, Space or right click dash).
2. Title: Sir Alfie Rides Out (Forest Chapters). Intro card: "Sir Alfie Rides Out. The last knight of the forest sets out to win back the quiet woods."
3. Chapter 1, "Sir Alfie Rides Out": goal clear, 3 grunts only, untimed. Line: "Bandits block the forest path. Swing your sword and clear the way, Sir Alfie."
4. Chapter 2, "Biscuit Finds the Trail": goal collect, 3 golden acorns, few enemies (at most 2 grunts), untimed. Line: "Gather the three golden acorns. Take your time, brave knight, and rest your arms."
5. Chapter 3, "The Shield Wall": goal clear, up to 3 grunts and up to 5 shields in total, untimed. Line: "Stone guards lock shields at the gate. Hit them from the side. Biscuit is watching you." Mention the dash (Space or right click) in this line or in the rules card. Biscuit appears as a small dog at the edge of the scene.
6. No beast anywhere; the boss is the only large foe.
7. Boss: name "Face the Dragon King"; intro "The grumpy dragon king wakes from his nap. Strike with your third hit and show him who guards this forest." Boss appearance and behaviour are fixed by the engine (crowned warrior, red rings, calls grunts, faster below half health). Do not describe fire or flight.
8. Enemy counts per chapter stay at or below 5 foes, well under the 9 cap.
9. Player health 10, heal 2 after each chapter (per engine).
10. Scoring: grunt 50, shield 80, boss 2000, 200 per cleared chapter, win bonus for speed and health left. Result is posted only when the game ends.
11. Time limit: none (null). Clock counts up. No turn limit. players_at_once 1.
12. Lose outcome: gentle retry from the start of the chapter with a kind line.
13. Win outcome: show score and a short happy line that the forest is safe.
14. Boss timeline: arrives after chapter 3; down no sooner than 12 s after arrival; expected several minutes in practice.
15. Rules card text: say that the third hit does double damage and reaches further, the dash briefly dodges, shields are hit from the side, and the dragon's red ring must be stepped out of.

Said to the creator: This is a sword battle game for PC: Alfie walks through three short forest chapters, then fights the grumpy Dragon King. The game has no time limit, so the clock simply counts up and nothing ends a run early; a result is posted only when the game ends, and the score comes from enemies beaten and chapters cleared. The dragon cannot breathe fire or fly, since the engine fixes its look and moves. Biscuit appears as a small dog in the third chapter scene.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":0,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options differing in genre, goal structure and way of playing: [rv-options-list-more-than-you-keep]; Settle 'beating' as a sword fight versus a meeting with the dragon in the runner option: [th-ask-for-feelings-as-playable-verbs]; Battle for the brave, heroic knight role with the sword as the real action: [th-mda-fantasy]; Battle chapters: 3-4 chapters, grunts then shields, one beast late, friendly forest theme: [gn-battle-kids-ramp]; Vary goals and keep the chapter before the boss light for tired arms: [gn-battle-goals-for-low-stamina-arms]; Escalate mix of enemies, bounded counts, boss chapter last: [gn-escalate-chapters-before-the-boss]; Chapter 1 as untimed practice with a clear goal and few grunts: [sp-untimed-practice-opening]; Tactics option board 1 with 0 guards for practice: [sp-untimed-practice-opening]; Battle chapter 1 contains no beast: [none]; Battle enemy counts kept at 3 to 5 per kind per chapter, under the cap of 9: none

**Prototype:** Battle sword game in three forest chapters, boss at end, Alfie as the knight: gn-battle-boss-fixed; Boss named and introduced as the dragon king, no fire or flying: gn-battle-boss-fixed; Mouse aim, left click swing, three-hit combo and dash with Space or right click: gn-battle-pc-controls; Shield and dash lines describe only the engine's moves: pt-proto-genre-honesty; Chapter 1 clear with 3 grunts, chapter 2 collect, chapter 3 clear with shields, light chapter before boss: gn-escalate-chapters-before-the-boss; Chapter 2 collect goal with few enemies to rest arms: gn-battle-goals-for-low-stamina-arms; Chapter lines name the new threat and its counter (hit from the side, watch the ring): gn-battle-line-as-hint; Grunts as bandits, shields as stone guards at the gate, boss as the dragon king: st-battle-foe-meaning; Chapter names with Alfie and Biscuit, forest theme, warm friendly look: cs-pc-fantasy-story; Shield count capped at 5 and no beast in chapter 1: none; Gentle retry from chapter start, no game clock limit: none

**Build:** Chapter 1 has grunts only, no beast: cs-beast-chapter-1; Chapter enemy totals kept small (3, 2, up to 8 with shields and grunts, under the 9 cap) and a light chapter before the boss: gn-battle-pc-nine-cap; Boss named and intro written as a call to action that pays off chapters: gn-battle-boss-fixed; Dash and third hit named as the key moves in chapter 3 and the boss: gn-battle-pc-controls; Friendly forest theme, short grunt-heavy ramp, no beast, 3 chapters plus boss, 10 health with 2 heal: gn-battle-kids-ramp; Chapter 2 uses collect goal (3 acorns, within 2 to 12 range): none; Shield and grunt totals within engine caps, boss timing 12 s minimum respected: none; No time limit, clock counts up, result posted at game end: none; Gentle lose-retry and happy win line from the approved prototype: none
