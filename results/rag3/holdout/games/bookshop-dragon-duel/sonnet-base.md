## Options

### 1. The Wyrm of Holloway Hill
- **Genre:** battle
- **Pitch:** A fireside legend with a sword, in a dark theme. Three short chapters climb the hill through the hatchling's hollow, the mate's den and the summit, then comes the final fight with the Wyrm. The dragon family lives in the chapter titles and story lines. The enemies are the engine's own, and the Wyrm appears as a large crowned warrior.
- **Core loop:** Move with W A S D, aim with the mouse and left click to strike. Chapter 1, the hatchling's hollow: clear a few slow grunts and learn the three-hit combo. Chapter 2, the mate's den: collect a few lost pages while shield bearers block the front. Chapter 3, the summit: survive a short timed stand with grunts and one charging beast. Then face the Wyrm. Customers take turns, and the score goes on the leaderboard when the game ends.
- **Why it fits:** Settles 'fight their way to the wyrm' as real sword combat building to one big ending. Goal structure is clear, collect, survive, then boss. Players take turns, and there is no cutoff because the clock counts up. Small, slow waves suit first-timers, and each chapter asks for something new.

### 2. The Lantern Path
- **Genre:** runner
- **Pitch:** A spooky walk up Holloway Hill told one checkpoint at a time, passing the hatchling's shells and the mate's claw marks to a portal into the Wyrm's lair. There is no sword and no fight.
- **Core loop:** Walk with the keys through the checkpoints in order, read each line of the legend and steer round the hazard circles. Customers take turns to set the best score and time.
- **Why it fits:** Settles 'a story read by the fire' by putting the story ahead of combat. It tests the assumption that the game needs a sword. It is very easy to pick up and a clean run takes under a minute, but it drops your main wish to fight.

### 3. The Knight and the Hoard
- **Genre:** tactics
- **Pitch:** A knight crosses boards on the way up the hill, taking the wyrm family's treasures in order while guards sweep the squares on a slow beat.
- **Core loop:** Click a square to move the knight, capture the marked targets in order and avoid the guarded squares. A waiting friend can watch and call hints. Boards cleared, then time, set the rank.
- **Why it fits:** Settles 'heroic' as clever courage instead of quick reflexes. It has ordered captures, a stopwatch and a friend calling hints. It suits a bookshop mood, but chess moves may puzzle some first-timers and there is no sword fight.

## Pick

**The Wyrm of Holloway Hill.** It is the only option with the sword fight you asked for, and it has a clear big ending. Three short chapters with gentle waves should keep a first go within ten minutes for people who have never played this kind of game.

Said to the creator: 1. The game cannot show three dragons. It has one final boss, which always looks and behaves like a large crowned warrior. You can name it the Wyrm of Holloway Hill, while its mate and baby appear in the chapter titles and story, not as dragons you fight. 2. A score reaches the leaderboard only when a game ends, so someone who walks away after one chapter will not be listed.

## Prototype decisions

# The Wyrm of Holloway Hill: prototype

## 1. Look
- Dark theme, like a story read by the fire: a night hillside, deep shadow and warm ember light.
- Art style: "heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood".
- Key art prompt: "View from slightly above and behind a lone low-poly swordsman on a dark hilltop at night, mid-swing, facing a huge crowned warrior two to three times his height, a red warning ring glowing on the ground, two small enemy fighters closing in, warm ember rim light, spooky and heroic, no text, logos or interface."

## 2. Story beats
1. **The Hatchling's Hollow.** "They say the youngest of the Wyrm's brood sleeps here. Its servants do not."
2. **The Mate's Den.** "Gather the four lost pages of the legend. Shields guard the front, so dash round them."
3. **The Summit.** "Hold your ground. When the beast charges, dash aside. Above you, something crowned is waking."
4. **Boss: The Wyrm of Holloway Hill.** Intro: "The Wyrm rises in a crown of old iron. Finish the tale!"

## 3. Flow (a guess for a first-timer, to be timed in the shop)
| Time | What happens | Enemies | New thing asked |
|---|---|---|---|
| 0:00 | Opening card with controls | none | Read the keys |
| 0:20 | Chapter 1, goal: clear | 4 grunts, speed 0.7 | Three-hit combo |
| 1:20 | Chapter 2, goal: collect 4 pages | 2 shields, 2 grunts, speed 0.8 | Dash round a shield while gathering |
| 2:40 | Chapter 3, goal: survive 45 s | 4 grunts, 1 beast, speed 0.9 | Dodge a charge and stay alive |
| 3:30 | The Wyrm | the boss and the grunts it calls | Leave the red rings, strike between slams |
| about 5:00 | Score and leaderboard | none | Enter initials |

A slower player should still fit within 10 minutes. The game does not cut anyone off.

## 4. Rules the player reads
- **W A S D** to move. **Mouse** to aim.
- **Left click** to swing. The third swing in a combo hits twice as hard and reaches further.
- **Space** or **right click** to dash out of danger.
- Red rings mean move.
- Climb through three chapters, then face the Wyrm.
- The clock counts up. A quicker win with more health left scores more.
- Your score goes on the board only when the game ends, so a game left halfway is not recorded.

## 5. Scoring
- Grunt 50, shield 80, beast 400, the Wyrm 2000.
- 200 for each chapter cleared.
- On a win, a bonus for speed and health left.
- Leaderboard by initials. The top score at the end of each month wins a bookmark.

## 6. The ending
- **Win:** the Wyrm falls, then the score, time and leaderboard. Card by the till: "The tale is yours. Top of the board this month wins a bookmark."
- **Loss:** assumed to be when health runs out, ending the game and posting the score without the win bonus.
- **Walk away:** nothing is posted. The next customer starts a fresh game.

## 7. Playtest questions
1. Can a 12-year-old and a dad who never play games swing and dash within the first chapter?
2. How long does a whole go take, and where do people give up?
3. Does the beast in chapter 3 feel tense or unfair?
4. Can first-timers beat the Wyrm often enough to want another try?
5. Do players understand that the crowned warrior is the Wyrm?
6. Can the screen be read, dark theme and all, in the shop's daylight?
7. Can players farm the grunts the Wyrm calls to raise their score, at the cost of the speed bonus?

Said to the creator: There will be no dragons on screen: the Wyrm appears as a large crowned warrior and is the only boss, so its baby and mate live on in the titles and story lines of the hollow and the den, with ordinary enemies to fight there.

Customers can walk away after any chapter, but a score reaches the leaderboard only when the game ends, so an abandoned go will not count towards the bookmark.

## Build plan

1. **Game setup:** genre battle, PC keyboard and mouse, solo (customers take turns), dark theme. Title: "The Wyrm of Holloway Hill". Time limit null, turn limit null, hazards 0. 3 chapters, then the fixed boss.
2. **Art style:** "heroic fantasy low-poly, sharp angular facets, strong warm rim light, dramatic scale, epic adventure mood". Night hillside, deep shadow, warm ember light. Keep text and enemies bright enough to read in shop daylight.
3. **Opening card:** "Climb through three chapters, then face the Wyrm." Controls: "W A S D to move. Mouse to aim. Left click to swing; the third swing hits twice as hard and reaches further. Space or right click to dash. Red rings mean move." Scoring: "The clock counts up. Defeat enemies and clear chapters to score. Win quickly with health to spare for a bonus. Your score is posted only when the game ends."
4. **Chapter 1, "The Hatchling's Hollow":** goal clear. Foes: grunt x4 (total 4). Enemy speed 0.7. Line: "They say the youngest of the Wyrm's brood sleeps here. Its servants do not."
5. **Chapter 2, "The Mate's Den":** goal collect 4 (lost pages). Foes: shield x2, grunt x2 (total 4). Enemy speed 0.8. Line: "Gather the four lost pages of the legend. Shields guard the front, so dash round them."
6. **Chapter 3, "The Summit":** goal survive 45 s. Foes: grunt x4, beast x1 (total 5). Enemy speed 0.9. Line: "Hold your ground. When the beast charges, dash aside. Above you, something crowned is waking."
7. **Boss:** name "The Wyrm of Holloway Hill". Intro: "The Wyrm rises in a crown of old iron. Finish the tale!" Look and behaviour are the engine's: a large crowned warrior that slams red rings, calls grunts, and gets faster with extra rings below half health. Health 48.
8. **Health and damage (engine values):** player 10, grunt 3, shield 5, beast 14. A sword hit does 1, the third hit 2.
9. **Score (engine values):** grunt 50, shield 80, beast 400, Wyrm 2000, 200 per cleared chapter, plus the win bonus for speed and health left. Leaderboard by initials.
10. **Endings:** a win or a fall ends the game and posts the score; only a win gets the bonus. A game left halfway posts nothing, so the next customer needs to start a fresh one.
11. **Win card:** "The tale is yours. Top of the board this month wins a bookmark."
12. **Pacing target (a guess):** chapter 1 at 0:20, chapter 2 at 1:20, chapter 3 at 2:40, boss at 3:30, finish about 5:00. The boss cannot fall before 3:42 on this timeline. A slower player should still finish within 10 minutes.
13. **Shop test:** check that first-timers can swing and dash in chapter 1, that the beast feels fair, that the Wyrm is beatable and recognised, and that the screen reads in daylight. Watch for players farming the Wyrm's grunts for points.

Said to the creator: 1. You won't see three dragons: the game has no dragon enemies. The hatchling and the mate live in the chapter names and story lines, you fight the game's own foes there, and the Wyrm appears as a large crowned warrior.
2. For your bookmark: a score reaches the board only when a game ends in a win or a fall, so someone who walks away halfway isn't recorded. Points come from enemies defeated and chapters cleared, plus a speed and health bonus for winning. Note the top initials at the end of each month.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle as the picked genre, with three chapters and then one named boss: gn-escalate-chapters-before-the-boss; One boss with a fixed warrior look, so the mate and baby are carried by story: none; One new demand per chapter, starting with the combo: pt-flow-battle-3min-pc; Chapter goals of clear, collect and survive: th-formal-players-objectives; No beast in chapter 1 and gentle early waves for first-time players: cs-pc-fantasy-story; Three options that differ in genre, goal and time, with one that drops the sword: rv-options-list-more-than-you-keep; Customers take turns on one PC and compare results: rv-wish-play-together

**Prototype:** Dark, sharp low-poly look with warm rim light and a boss towering over the hero in the key art: pt-style-heroic-fantasy; Key art shows one moment of real play with no text or interface: cs-key-art-ui-text; No dragons shown or promised; the family is carried by titles and story lines: pt-proto-genre-honesty; One boss, with only its name and intro written, foreshadowed in chapter 3: gn-battle-boss-fixed; Controls limited to movement, aim, three-hit combo and dash, with the dash taught in chapter lines: gn-battle-pc-controls; Three chapters with clear, collect and survive goals, small waves and no beast in chapter 1: battle engine limits; Gentle ramp: grunts first, then shields, then one beast: cs-pc-fantasy-story; One new skill asked for in each stage, with times set for a short visit: pt-flow-battle-3min-pc; Clock counts up, scores post only when the game ends, and the scoring values: battle engine limits; Loss and walk-away endings, with the loss behaviour marked as assumed: none; Playtest questions for first-time players and the shop setting: none

**Build:** Three chapters followed by one fixed boss, with the dragon family told through titles and lines: gn-battle-boss-fixed; Grunts only in chapter 1, beast held back to chapter 3: cs-beast-chapter-1; Chapter totals of 4, 4 and 5, well under the cap, since the boss adds grunts: gn-battle-pc-nine-cap; Goals of clear, collect 4 and survive 45 s so each chapter asks something new: cs-pc-fantasy-story; Controls and chapter lines limited to the combo and dash: gn-battle-pc-controls; Boss name and call-to-action intro, foreshadowed in chapter 3: gn-battle-boss-fixed; Enemy speeds 0.7, 0.8 and 0.9, no time limit, engine health and score values: none; Score posted only when the game ends, nothing recorded for a walk-away: none
