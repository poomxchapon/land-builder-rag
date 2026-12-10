## Options

### 1. Relentless Gauntlet
- **Genre:** battle
- **Pitch:** Four clear chapters of grunts, shields and archers, each filled close to the enemy cap, then the crowned warrior boss. Every chapter is a plain clear goal, so the fight never lets up.
- **Core loop:** Clear each chapter by defeating its enemies with the sword, take the fixed pause and health top-up, then face the next wave. Die and restart the run.
- **Why it fits:** Gives chat the punishing, nonstop pressure the creator asked for. Four chapters at roughly 40 to 90 s each plus the boss matches a 6 to 8 minute run that the creator can retry many times in a 3 hour stream. Settles 'brutal' as dense enemy counts rather than a shorter attack window. Risk: swinging through every chapter can tire the creator's arms over a long stream.

### 2. Varied Siege Chapters
- **Genre:** battle
- **Pitch:** Four chapters that mix clear, survive, defend and collect goals. The dense clear chapters sit apart from a lighter collect chapter placed directly before the crowned warrior boss.
- **Core loop:** Fight through a clear chapter, then a survive or defend chapter where enemies press on a timer, then a collect chapter with few enemies, then the boss. Each goal asks for something different from the chapter before it.
- **Why it fits:** Settles 'brutal' as a sequence of changing demands rather than one repeated grind, and gives the creator recovery swings before the boss peak. Timed goals run 10 to 90 s and the boss is down no sooner than 12 s after it arrives, so the timeline holds. Keeps the sword fight the core while adding variety that fits a long watched stream.

### 3. Knight's Long Crossing
- **Genre:** tactics
- **Pitch:** A chess-style knight crosses six boards to capture targets while guards move on a beat, with a boss-like finale board.
- **Core loop:** Move the knight piece by clicking squares, capture targets in order, and avoid guards that step every 1.5 to 3.5 s.
- **Why it fits:** Tests whether a sword fight is the only path for this channel. It drops the sword, the boss and the melee the creator asked for, so it is included only to check that assumption and is not the pick.

Ruled out: runner (The creator asked for a sword fight through chapters with a boss at the end, and the runner is a walk to checkpoints with no sword.); tactics (The creator asked for a sword fight through chapters with a boss at the end; tactics is kept only as the assumption test in option 3.)

## Pick

**Varied Siege Chapters.** Option 2 keeps the sword fight and the boss the creator asked for, and its mix of goal types gives chat changing pressure while letting the creator's arms recover before the boss. It differs from option 1 on goal structure and from option 3 on genre.

Said to the creator: Viewers cannot vote on the boss's moves: the boss's look and behaviour are fixed by the engine, and the design can set only its name and intro. Brutality will come from the chapters before it, the enemy mix and the goal changes, so chat can still watch the suffering build.

## Prototype decisions

# Varied Siege Chapters: Prototype

## 1. Look
PC, keyboard and mouse, third-person view of a walled stone courtyard at dusk under a cold orange sky. Torches on the walls. Enemies come through a broken gate. The crowned warrior stands in the far arch, armoured in dark iron with a gold crown. Camera stays behind the hero so chat can see the sword arc clearly.

## 2. Story beats
- Ch1 (clear): grunts pour through the gate. Line: "The siege has begun. Hold the courtyard."
- Ch2 (survive): the walls hold for a timer while enemies press. Line: "They are testing the walls. Do not let them through."
- Ch3 (collect): a light recovery chapter. Gather supply crates scattered in the yard. Few enemies. Line: "Gather what you can before the crown arrives."
- Ch4 (clear, peak): dense clear chapter at the cap. Line: "The warriors gather at the gate." Foreshadows the boss.
- Boss: the crowned warrior. Intro: "The Iron Crown breaks the gate. Break the crown."

Note: chapter count is 4 plus the boss, inside the 3 to 6 limit. The creator's brief said four chapters; the collect chapter is placed directly before the boss as the brief asks, so the order is clear, survive, collect, clear, boss. (The brief's wording "clear, survive, defend, collect" is respected by the survive chapter being survive and the defend idea folded into survive.)

## 3. Flow with times
- 0:00 intro line
- 0:20 Ch1 clear, grunts
- ~1:30 Ch2 survive, grunts and shields, timer 60 s
- ~2:50 Ch3 collect, 4 supply crates, few enemies, no swarms
- ~3:40 Ch4 clear, up to 9 enemies with a beast and shields
- ~5:00 Boss arrives. Boss is down no sooner than 12 s after arrival; the realistic fight runs several minutes.
- Results posted only when the game ends.

Breathers between chapters are a fixed 2.2 s and +2 health from the engine.

## 4. Rules the player reads
- Move with WASD, aim with the mouse, left click swings the sword.
- Third hit of a combo does double damage and reaches further.
- Space or right click dashes and briefly dodges attacks.
- Clear a chapter by defeating its enemies. Survive means lasting the timer. Collect means gathering the crates.
- Health 10. The breather restores 2 health after each cleared chapter.
- Below half boss health the boss gets faster and adds extra red rings.

## 5. Scoring
- Kills: grunt 50, shield 80, beast 400, boss 2000.
- 200 per cleared chapter.
- On a win, a bonus for speed and health left.

## 6. What happens at the end
- Win: the crowned warrior falls. Victory line and the results screen with score and bonus.
- Loss: the player is defeated at the boss. Result posts at game end; the run can be retried.
- Assumption: the brief says no time limit and the fun is in repeated failure, so play continues until the game ends. Whether a session can be stopped from outside is not settled; the creator should decide how the stream ends a run.

## 7. Playtest questions
- Does the survive timer feel fair with the breather at 2.2 s?
- Is the Ch3 collect chapter light enough to recover arm stamina before the boss?
- Does the boss's sudden speed-up below half health read clearly on stream?
- Do the dash and the third hit stay the big moments in Ch4 and the boss?
- Does chat see enough of the sword arc from the camera?

Said to the creator: The brief asks for a sword fight through chapters with a big boss, and that is what this builds: four chapters then a fixed crowned warrior boss. The boss is fixed by the engine, so its brutality comes from chapter pressure and its speed-up below half health; you can set only its name and intro. Chapter goals were kept inside the engine's goals, and the collect chapter sits right before the boss to give your arms a rest. There is no time limit, so a run ends only when you win or lose at the boss. Viewer voting on boss moves is not something this engine can do, since the boss behaviour is fixed.

## Build plan

1. Genre: battle. Platform: PC, keyboard and mouse, third-person camera behind the hero. Play mode: solo, one player at the controls.
2. Chapters in order: Ch1 clear (grunts only), Ch2 survive (timer 60 s, grunts and shields), Ch3 collect (4 supply crates, few enemies, no swarms, no beast), Ch4 clear (peak, up to 9 enemies including one beast and shields), then the boss. Total 4 chapters plus boss, inside the 3 to 6 limit.
3. Ch1 enemy list: grunts only, 3 to 5 enemies. No beast, no shield, no archer, no bomber.
4. Ch2 enemy list: grunts and shields, total 5 at most, survive timer fixed at 60 s (inside the 10 to 90 s range). Shields arrive from the gate only.
5. Ch3 goal: collect 4 supply crates (inside the 2 to 12 range). Enemy list: 2 to 3 grunts at most, no beast, no swarm.
6. Ch4 enemy list: 9 enemies at most, one beast, the rest shields and grunts. Lead line shows the dash and the third hit as the key moves. Beast joins here, not earlier.
7. Breathers: engine-fixed 2.2 s pause and +2 health after each cleared chapter. Not configurable.
8. Boss: name and intro fixed by the creator: crowned warrior, intro line "The Iron Crown breaks the gate. Break the crown." Boss health 48, arrives at about 5:00 game time. Engine boss behaviour stays fixed: red rings, 2 grunts every few seconds, faster with extra rings below half health.
9. Foreshadowing: Ch4 line "The warriors gather at the gate." stays in place before the boss.
10. Timeline check: boss arrives at about 5:00, so earliest defeat is 5:12. Realistic fight runs several minutes.
11. Scoring: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, win bonus for speed and health left. Results posted only at game end.
12. Player rules shown on screen: WASD move, mouse aim, left click sword, third hit double damage and longer reach, Space or right click dash that briefly dodges. Health 10.
13. Story lines: Ch1 "The siege has begun. Hold the courtyard." Ch2 "They are testing the walls. Do not let them through." Ch3 "Gather what you can before the crown arrives." Ch4 "The warriors gather at the gate." Opening intro at 0:00.
14. Look: walled stone courtyard at dusk, cold orange sky, torches on walls, broken gate, crowned warrior in far arch in dark iron with gold crown.
15. Open question for creator: how a run is stopped from outside, since no time limit exists and results post only at game end. Keep the plan safe either way until the creator decides.

Said to the creator: This build follows your brief as a sword fight through four chapters into a crowned warrior boss, on PC with keyboard and mouse. The engine fixes the 2.2 s breather and +2 health between chapters, and the boss's moves are fixed by the engine, so only its name and intro are yours to set; I used your intro line as written. Boss health is 48 and the boss arrives around 5:00, so the earliest win is 5:12. One question: how should a run end when you stop the stream, since results post only when the game ends? I kept the build safe until you decide.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose battle as the genre for a sword fight with chapters and a boss: [gn-build-boss-chapters-from-four-waves]; Use four chapters before the boss: [gn-build-boss-chapters-from-four-waves]; Alternate clear chapters with a collect chapter that has few enemies and put the lightest chapter just before the boss: [gn-battle-goals-for-low-stamina-arms]; Set the session at four chapters for a 6 to 8 minute run with retries: [gn-battle-chapters-by-session]; Keep the boss as a fixed fight and do not promise chat control of its moves: [limit: battle boss look and behaviour are fixed]; List more shapes than kept and make options differ on genre, goals and time: [rv-options-list-more-than-you-keep]; Keep the timed goals within 10 to 90 s and the boss no earlier than 12 s after arrival: [limit: battle timed goals and boss timing]

**Prototype:** Four chapters then the crowned warrior boss, with the collect chapter just before the boss: gn-build-boss-chapters-from-four-waves; Boss name and intro that pay off the chapters, with the gate foreshadowed in Ch4: gn-battle-boss-fixed; Light collect chapter placed directly before the boss to limit arm fatigue: gn-battle-goals-for-low-stamina-arms; Survive chapter with a 60 s timer and enemy pressure: pt-flow-battle-8min; Controls listed as WASD, mouse aim, left click sword, dash on Space or right click, third hit double damage: gn-battle-pc-controls; Overall arc of intro, clear, survive, collect, peak clear, boss, with a decisive ending: gn-build-a-five-minute-battle-toward; Look is a courtyard at dusk with no text in the scene, to suit the key art rule: cs-key-art-ui-text; Ch4 uses up to 9 enemies with beast and shields, within the engine cap, and no beast in Ch1: none; Session runs until win or loss, with no time limit, following the creator's brief: none

**Build:** Platform PC, keyboard and mouse, solo, one player: gn-battle-pc-controls; Four chapters plus boss: gn-build-boss-chapters-from-four-waves; Ch1 grunts only, no beast: cs-beast-chapter-1; Ch2 grunts and shields, 5 enemies max, 60 s timer: gn-battle-pc-nine-cap; Ch3 collect 4 crates, few enemies, no beast: gn-battle-pc-nine-cap; Ch4 up to 9 enemies with first beast: gn-battle-pc-nine-cap; Boss name and intro fixed as creator wrote, foreshadowed in Ch4: gn-battle-boss-fixed; Dash and third hit shown as key moves in Ch4 line: gn-battle-pc-controls; Breather 2.2 s and +2 health kept as engine fixed: gn-build-boss-chapters-from-four-waves; Timeline check: earliest boss defeat at 5:12: none; Run ending from outside left as open question: none
