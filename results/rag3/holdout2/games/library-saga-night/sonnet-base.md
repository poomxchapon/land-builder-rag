## Options

### 1. The Last Warden of the Ruins
- **Genre:** battle
- **Pitch:** A sword saga in six chapters. The hero descends through a fallen city to wake and face its crowned guardian. Each chapter is one teen's turn, and the room votes on who takes the next.
- **Core loop:** Read the chapter's story line, move and strike through its goal, then hand over at the chapter break. Goals shift from clearing foes to collecting rune shards, defending, surviving and capturing, while new enemy kinds join in. The guardian is the final stage.
- **Why it fits:** Settles 'story' as one continuous legend told by chapter titles and lines, with a different demand in every chapter. It is played in turns with no time limit, and the sword, ruins and final guardian are all central.

### 2. The Oracle and the Blade
- **Genre:** battle
- **Pitch:** A shorter three-chapter legend, played start to finish by one hero while a voted 'oracle' calls out warnings from the audience. Different pairs replay it and compare final scores.
- **Core loop:** The hero fights wave after wave to clear each chapter while the oracle watches the wall and calls out charging beasts, archers and falling red rings. A new pair then tries to beat the score on the same saga, ending at the guardian.
- **Why it fits:** Settles 'who plays' as a voted pair, not one voted player per chapter. It differs from the first option in goal structure (clearing fights throughout) and in how others join (a hint caller and score chasing across replays).

### 3. The Seals Beneath the Ruins
- **Genre:** tactics
- **Pitch:** No sword swinging: the hero is a chess knight, later joined in the story by other piece forms, breaking seals in order while stone sentries sweep the halls. This tests whether the evening needs real-time combat.
- **Core loop:** Click squares to capture targets in order while avoiding guards that move on a beat. One teen takes each board as the room suggests routes. Hits add time, and clear times can be compared.
- **Why it fits:** Settles 'fights' as outwitting guardians instead of striking them. It differs in genre, goal and time (a stopwatch that ranks runs but never ends them). It drops the sword and the single boss fight, so it is here only as a contrast.

Ruled out: runner (You asked for a hero who fights with a sword and meets a final guardian. The runner is a walk past hazards with no combat.)

## Pick

**The Last Warden of the Ruins.** It keeps everything you asked for: story chapters, sword fighting, ruins, one final guardian and swaps at chapter breaks. Changing goals and enemy mixes give each new player something different to do and the audience something new to watch.

Said to the creator: Have a mouse ready as well as the keyboard: W A S D moves, the mouse aims and left click swings the sword. The game has at most six chapters plus the guardian, so one playthrough gives up to seven turns. Plan on repeat runs if all 15 to 20 teens want to play. Voting happens in the room, not in the game, and nothing on a clock will cut a player off.

## Prototype decisions

# The Last Warden of the Ruins: prototype decisions

## 1. Look
- Heroic fantasy low-poly ruins: broken arches, tall pillars, fallen statues, cold blue dusk with warm gold rim light and glowing runes.
- art.prompt_style: "heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood"
- Palette: slate blue, moss grey, warm gold, rune teal. Red is kept for danger rings so the room can read them on the wall.
- Key art prompt: "High three-quarter view of one moment of play: a small low-poly sword hero in a ruined city courtyard dashes out of a red warning ring, facing a crowned warrior guardian nearly three times the hero's height, broken pillars and arches around, cold blue dusk, warm gold rim light, large clear shapes. No text, logos or interface."

## 2. Story beats
Opening: "The city fell long ago, but its Warden only sleeps. Carry the last blade down through the ruins and face it."

| Ch | Title | Story line | Goal | Foes | Speed |
|---|---|---|---|---|---|
| 1 | The Broken Gate | "Scavengers hold the gate. Beyond it, something crowned is sleeping." | Clear | 4 grunts | 0.8 |
| 2 | The Rune Market | "Gather 5 rune shards while sprites swarm the old stalls." | Collect 5 | 3 grunts, 4 swarm | 0.9 |
| 3 | The Falling Sky | "The Warden's curse rains down and archers watch from afar. Stay alive." | Survive 40 s, rain | 2 archers, 5 swarm | 0.9 |
| 4 | The Last Lantern | "Guard the lantern ground from raiders and their living firebombs." | Defend 45 s | 4 grunts, 3 bombers | 1.0 |
| 5 | The Oath Hall | "Take the seal from the shield guard. Strike past their front." | Capture 30 s | 3 shields, 2 archers, 2 grunts | 1.0 |
| 6 | The Warden's Hound | "The crown's hound charges. Dash aside, then land your third strike." | Clear | 1 beast, 2 shields, 3 grunts | 1.1 |
| Final | Face The Last Warden | "The Last Warden wakes. Take up the blade and break its crown." | Defeat the boss | Fixed boss, which calls grunts | Fixed |

## 3. Flow with times
These are estimates of play time, not limits. Handovers and votes are extra.
- 0:00 Opening story, host shows the controls.
- 0:20 Chapter 1: learn movement and the 3-hit combo.
- 1:00 Chapter 2: pick up shards while fighting.
- 2:00 Chapter 3: keep moving under the rain.
- 2:50 Chapter 4: hold ground, deal with bombers first.
- 3:50 Chapter 5: get around shields.
- 4:40 Chapter 6: dash from the beast.
- 5:40 Guardian arrives. Earliest possible fall is 5:52; expect about 6:40 to 7:30.
- End: result screen.

With votes, allow about 10 to 12 minutes for a full run. A full run has 7 turns (6 chapters and the guardian), so three full runs give 21 turns.

**Room routine (run by the host, not by the game):** at each chapter break, the player lets go, the room votes by show of hands, and the new player takes the keyboard and mouse. People who have not played yet get priority.

## 4. Rules the player reads
- Move with W A S D. Aim with the mouse. Left click swings the sword.
- The third hit of a combo is stronger and reaches further.
- Space or right click dashes and briefly dodges attacks.
- Leave red rings before they hit.
- Each chapter has its own goal. Read it before you fight.
- If the hero falls, the game ends.
- There is no time limit on the game. Some chapter goals count a set number of seconds.

## 5. Scoring
- Points for each enemy defeated (for example grunt 50, shield 80, beast 400, guardian 2000).
- 200 for each cleared chapter.
- On a win, a bonus for speed and health left.
- One score per run, posted when the game ends. With turns passed around, it belongs to the whole group.

## 6. What happens at the end
- **Win:** the Warden falls and the score is posted. Host reads: "The city can rest. You were its last blades."
- **Fall:** the game ends and the score is posted. Host reads: "The Warden sleeps on, for now." The room can start a new run with new players.

## 7. Playtest questions
1. Is there enough of a break between chapters to vote and swap safely, or does the next fight start too soon?
2. Can the back of the room see the red rings and tell shields from grunts on the projector?
3. Can a first-time player finish their chapter without ending the whole run?
4. Does chapter 5 or 6 end too many runs before the guardian?
5. How long does a full run take with real votes?
6. Do watchers follow the story, or should someone read each chapter line aloud?

Said to the creator: Your sword story is set: six chapters through the ruins, then the guardian, with no time limit on the game. If the hero falls, the run ends, even partway through a chapter, and the game posts one score per run, not one per teen. Voting happens in the room, so test one chapter break beforehand to check there is time to swap, and have a mouse plugged in along with the keyboard.

## Build plan

1. **Setup:** genre "battle", PC with keyboard and mouse, projected on the wall. Play mode "solo", 1 at the controls. Time limit null, turn limit null. 6 chapters plus the fixed boss. 38 chapter enemies in total, not counting the boss or the grunts it calls. 1 hazard (rain, chapter 3).
2. **Look:** heroic fantasy low-poly ruins with broken arches, tall pillars and fallen statues, cold blue dusk, warm gold rim light. Palette: slate blue, moss grey, warm gold, rune teal. Red is only for danger rings. art.prompt_style: "heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood".
3. **Key art prompt:** "High three-quarter view of one moment of play: a small low-poly sword hero in a ruined city courtyard dashes out of a red warning ring, facing a crowned warrior guardian nearly three times the hero's height, broken pillars and arches around, cold blue dusk, warm gold rim light, large clear shapes. No text, logos or interface."
4. **Opening:** "The city fell long ago, but its Warden only sleeps. Carry the last blade down through the ruins and face it."
5. **Chapter 1, The Broken Gate:** goal clear. 4 grunts (4 total). Speed 0.8. Line: "Scavengers hold the gate. Beyond it, something crowned is sleeping."
6. **Chapter 2, The Rune Market:** goal collect 5. 3 grunts, 4 swarm (7 total). Speed 0.9. Line: "Gather 5 rune shards while sprites swarm the old stalls."
7. **Chapter 3, The Falling Sky:** goal survive 40 s, rain on. 2 archers, 5 swarm (7 total). Speed 0.9. Line: "The Warden's curse rains down and archers watch from afar. Stay alive."
8. **Chapter 4, The Last Lantern:** goal defend 45 s. 4 grunts, 3 bombers (7 total). Speed 1.0. Line: "Guard the lantern ground from raiders and their living firebombs."
9. **Chapter 5, The Oath Hall:** goal capture 30 s. 3 shields, 2 archers, 2 grunts (7 total). Speed 1.0. Line: "Take the seal from the shield guard. Strike past their front."
10. **Chapter 6, The Warden's Hound:** goal clear. 1 beast, 2 shields, 3 grunts (6 total). Speed 1.1. Line: "The crown's hound charges. Dash aside, then land your third strike."
11. **Final boss:** boss.name "The Last Warden". boss.intro "The Last Warden wakes. Take up the blade and break its crown." Look and behaviour are the engine's fixed ones.
12. **Rules the player reads:**
    - Move with W A S D. Aim with the mouse. Left click swings the sword.
    - The third hit of a combo is stronger and reaches further.
    - Space or right click dashes and briefly dodges attacks.
    - Leave red rings before they hit.
    - Each chapter has its own goal. Read it before you fight.
    - If the hero falls, the game ends.
    - There is no time limit on the game. Some chapter goals count a set number of seconds.
13. **Score:** the engine's own. Points for each enemy defeated (grunt 50, shield 80, beast 400, boss 2000), 200 for each cleared chapter, and on a win a bonus for speed and health left. One result per run, posted when the game ends. It belongs to everyone who took a turn.
14. **Host script (outside the game):** show the controls before the first run. At each chapter break the player lets go, the room votes by show of hands, and the new player takes the keyboard and mouse. People who have not played go first. On a win read: "The city can rest. You were its last blades." On a fall read: "The Warden sleeps on, for now."
15. **Timing (estimates):** the guardian arrives at about 5:40 of play and falls at about 6:40 to 7:30. With votes, allow 10 to 12 minutes for a full run. A full run has 7 turns, so three full runs give 21 turns.
16. **Test before the evening:**
    - Is there time at each chapter break to vote and swap before the next fight starts?
    - Does time spent swapping count against the speed bonus?
    - Can the back of the room see the red rings and tell shields from grunts?
    - Can a first-time player get through a chapter?
    - Do chapters 5 and 6 end too many runs before the guardian?
    - How long does a full run take with real votes?

Said to the creator: The plan is ready: six chapters through the ruins, then The Last Warden, with no time limit.

- **A fall can end a turn mid-chapter.** No clock cuts anyone off, but if the hero falls, the whole run ends and its score is posted. The room can then start a new run.
- **Plug in a mouse.** The keyboard moves and dashes, but aiming and swinging the sword use the mouse.

The voting is run by your host, not the game. Before the evening, try a few chapter breaks to check there is enough time to vote and swap before the next fight starts.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":38,"hazards":1,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options, two battle shapes and one that tests the sword assumption: rv-options-list-more-than-you-keep; Chapter titles and story lines, changing enemy mix, guardian as the automatic final stage: gn-escalate-chapters-before-the-boss; Different chapter goals: clear, collect, defend, survive, capture: th-formal-players-objectives; The player has a named role as the hero with a sword: th-mda-fantasy; Six chapters at most, one fixed boss, mouse and keyboard controls, no beast in chapter 1: none; Tactics contrast option with ordered targets and a readable board for spectators: gn-turn-taking-tactics-time-trial; No time limit and one player at the controls: none

**Prototype:** Heroic low-poly ruins look with a large guardian: pt-style-heroic-fantasy; Key art shows one moment of play with no text or interface: cs-key-art-ui-text; Six chapters plus the automatic boss stage, at most 9 enemies each, no beast in chapter 1: gn-escalate-chapters-before-the-boss; A different goal across chapters: clear, collect, survive, defend, capture: none; Each chapter line matches its foes and rain: st-battle-foe-meaning; Guardian foreshadowed early, intro written as a call to action, chapter 6 kept below the enemy cap: gn-battle-boss-fixed; Controls limited to move, aim, 3-hit combo and dash; dash named in the beast chapter: gn-battle-pc-controls; Flow times allow at least 12 s for the guardian and set no game time limit: none; Handover and voting run by the host at chapter breaks: none; One shared score per run, posted at game end: none

**Build:** Six chapters using all five goal types, speeds from 0.8 to 1.1, then one boss: none; Enemy totals of 4, 7, 7, 7, 7 and 6, at most 3 foe entries per chapter, all under the cap of 9: gn-battle-pc-nine-cap; Grunts only in chapter 1 and the beast held back to chapter 6: cs-beast-chapter-1; Shields combined with the beast in the last chapter: gn-battle-gamers-ramp; Boss set only by name and intro, foreshadowed in earlier chapter lines: gn-battle-boss-fixed; Rules limited to movement, aim, 3-hit combo and dash, with the dash named in the beast chapter: gn-battle-pc-controls; No time limit, one player at a time, and a fall ends the run: none; Score explained, including the speed and health bonus on a win: gn-battle-gamers-ramp
