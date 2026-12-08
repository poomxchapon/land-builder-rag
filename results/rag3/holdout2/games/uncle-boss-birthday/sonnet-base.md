## Options

### 1. The Crown of King Ravi
- **Genre:** battle
- **Pitch:** A heroic, silly sword quest through a friendly forest. Four short chapters lead to a big crowned man called King Uncle Ravi, who is the same for every child. Children take turns and compare scores.
- **Core loop:** Chapter 1: clear 3 grunts. Chapter 2: clear shield-bearers with grunts, 4 enemies. Chapter 3: beat one beast and 1 grunt. Chapter 4: a lighter breather, collecting 4 things past 2 grunts. Then the boss. Enemies are slowed a little.
- **Why it fits:** It gives Arjun swords, chapters and a big final boss. It settles "a few" as four chapters plus the boss, with a gentle start and a new challenge each time.

### 2. Hold the Cake Castle
- **Genre:** battle
- **Pitch:** The hero guards the party against King Uncle Ravi's silly army. The crowd shouts where trouble is coming from while the player fights.
- **Core loop:** Chapter 1: survive for 30 s. Chapter 2: capture a spot held by a few grunts and a shield-bearer. Chapter 3: defend for 45 s against grunts and a small swarm. Then the boss.
- **Why it fits:** It settles "fights his way through" as holding and taking ground, not only defeating everyone. The watching children get a job as lookouts.

### 3. Quest for the Lost Sword
- **Genre:** runner
- **Pitch:** A keyboard-only dash through a castle to reach a portal, dodging hazard circles. There is no sword fighting and no boss fight.
- **Core loop:** Walk with the keys to 8 checkpoints in order, each labelled with a step of the sword legend. Hazard circles send you back. The fastest clean run does best.
- **Why it fits:** It tests whether "obsessed with swords" needs actual fighting. It needs no mouse and gives very quick turns, but it drops the boss you asked for.

Ruled out: tactics (It is a chess-piece puzzle played by clicking squares, with no sword fighting or boss.)

## Pick

**The Crown of King Ravi.** It is the only shape that delivers swords, a few chapters and the same big boss in a straightforward ramp that suits nine-year-olds. The boss gives every child the same final test, and the short chapters give the watching crowd plenty to shout about.

Said to the creator: Do you have a mouse or touchpad? The sword game moves with W A S D, but aims with the mouse and swings with a left click, so it cannot be played on the keyboard alone. Ravi's face can't go on the boss, so he will be the big crowned man, named King Uncle Ravi.

The sword game cannot stop itself at 10 minutes, so use a kitchen timer. A score is posted only when a game ends, so for a child stopped at cake time, write down the chapter they reached. I have planned for children taking turns on your one computer, as you described, not racing on separate copies. Nine full turns could take up to 90 minutes before cake.

## Prototype decisions

# The Crown of King Ravi: prototype

**Plan numbers:** PC battle, 4 chapters plus the boss, 11 chapter enemies (3, 4, 2, 2), enemy speed 0.8, 4 things to collect in chapter 4, 1 player at the controls, race mode with a leaderboard. No game time limit. A grown-up times each turn at 600 s.

## 1. Look
- A bright, friendly forest, heroic and a bit silly. No blood or gore in any of the words.
- The boss is the engine's large crowned warrior, named **King Uncle Ravi**.
- Key art prompt: "Third-person view from low behind a small hero swinging a sword in a sunny cartoon forest clearing, a big man-shaped warrior wearing a golden crown charging from the far side, a red warning ring on the grass between them, two small enemies in the distance, warm cheerful light, no blood, no text, logos or interface."

## 2. Story beats
1. **The Giggling Path** (clear, 3 grunts): "King Uncle Ravi has declared himself ruler of the cake! Swing your sword, brave knight."
2. **The Shield Wall** (clear, 2 shields and 2 grunts): "His guards hide behind shields. Land all three hits of your combo!"
3. **The Grumpy Beast** (clear, 1 beast and 1 grunt): "The royal pet is very cross. Dash out of the way, then strike back."
4. **The Crown Jewels** (collect 4, with 2 grunts): "Grab 4 royal treasures. The King is just ahead..."
5. **Boss, King Uncle Ravi:** "WHO TOUCHED MY CAKE? Dodge the red rings and take that crown!"

## 3. Flow (estimates, to be checked in playtest)
| Time | What happens |
|---|---|
| 0:00 | Opening line |
| 0:20 | Chapter 1 |
| 1:10 | Chapter 2 |
| 2:20 | Chapter 3 |
| 3:40 | Chapter 4, the breather |
| 4:30 | Boss |
| about 6:30 | Typical finish |
| 8:30 | Latest target for the boss to be down |
| 10:00 | Grown-up calls time |

## 4. Rules the player reads
- Move with W A S D. Aim with the mouse.
- Left click to swing. The third hit of a combo is the strongest.
- Press Space or right click to dash away from danger.
- Get out of the red rings.
- Beat all four chapters, then King Uncle Ravi. If your health runs out, your quest ends.
- You have 10 minutes. When the grown-up calls "Time!", your turn is over.

## 5. Scoring
- Grunt 50, shield 80, beast 400, King Uncle Ravi 2000.
- 200 for each cleared chapter.
- Winning adds a bonus for speed and health left.

## 6. What happens at the end
- **Win:** victory and score, posted to the leaderboard.
- **Health runs out:** the game ends and the score is posted.
- **Stopped at 10 minutes:** the game does not know, so the screen simply carries on until the grown-up ends the turn. No score is posted. The grown-up writes down the chapter reached on a paper "Brave Knights" list. Stopped players are not ranked on the leaderboard; the paper list honours how far they got.

## 7. Playtest questions
1. Can a child of about 9 finish in under 8 minutes 30 seconds on the first try?
2. Is the beast in chapter 3 too hard? If so, slow enemies to 0.7.
3. Do children find dash without being told twice?
4. Does anyone linger in the boss fight to collect points from the grunts he calls?
5. Do the defeats on screen look mild enough for the stricter parents?
6. Do the watching children know what to shout ("Dash!", "Red ring!")?

## Decisions and who made them
- Swords, chapters, a final boss, the same boss for everyone: creator.
- Keyboard computer (with mouse for aiming), turns, 10 minute cap, nothing bloody: creator (mouse use comes from the engine).
- Four chapters, enemy mix, speed, story lines, stopped-player rule: designer.
- Boss look and attacks, scoring: engine.

Said to the creator: The boss can't have Uncle Ravi's face, so he is a big crowned warrior named King Uncle Ravi, the same for every child. You will need a mouse as well as the keyboard, for aiming and swinging.

The game can't stop itself at 10 minutes, so please have a grown-up run a timer. A child who is stopped gets no leaderboard score; my suggestion is to write their chapter on a "Brave Knights" list. With nine children, turns could add up to 90 minutes, so plan the cake around that.

## Build plan

# Build plan: The Crown of King Ravi

1. **Setup:** genre battle, PC, forest theme, 1 player at the controls, race mode with a leaderboard, enemy speed 0.8, no game time limit, no rain.
2. **Chapter 1, The Giggling Path:** goal clear. Foes: 3 grunts. Line: "King Uncle Ravi has declared himself ruler of the cake! Swing your sword, brave knight."
3. **Chapter 2, The Shield Wall:** goal clear. Foes: 2 shields, 2 grunts. Line: "His guards hide behind shields. Land all three hits of your combo!"
4. **Chapter 3, The Grumpy Beast:** goal clear. Foes: 1 beast, 1 grunt. Line: "The royal pet is very cross. Dash out of the way, then strike back."
5. **Chapter 4, The Crown Jewels:** goal collect 4. Foes: 2 grunts. Line: "Grab 4 royal treasures. The King is just ahead..."
6. **Boss:** name "King Uncle Ravi". Intro: "WHO TOUCHED MY CAKE? Dodge the red rings and take that crown!" Look and attacks are the engine's: a large crowned warrior who slams red rings, calls 2 grunts every few seconds, and gets faster with extra rings below half health.
7. **Rules the player reads:**
   - Move with W A S D. Aim with the mouse.
   - Left click to swing. The third hit of a combo is the strongest.
   - Press Space or right click to dash away from danger.
   - Get out of the red rings.
   - Beat all four chapters, then King Uncle Ravi. If your health runs out, your quest ends.
   - The game has no timer that stops you. When the grown-up calls "Time!" at 10 minutes, your turn is over, and an unfinished game gets no leaderboard score.
8. **Engine values (no changes):** player health 10, healing 2 after each chapter. Grunt 3 health, shield 5, beast 14, boss 48. Score: grunt 50, shield 80, beast 400, boss 2000, 200 per cleared chapter, plus a speed and health bonus on a win.
9. **Words and tone:** heroic and silly, with no blood or gore in any text.
10. **Pacing targets (estimates):** chapter 1 at 0:20, chapter 2 at 1:10, chapter 3 at 2:20, chapter 4 at 3:40, boss at 4:30, typical finish about 6:30, boss down by 8:30 (510 s).
11. **Party running (outside the game):** a grown-up times 600 s per child. A win or a loss posts a score. If a child is stopped, write their name and chapter reached (or "reached the King") on a paper "Brave Knights" list, then end that game before the next child starts.
12. **Playtest before the party:**
    - Can a child of about 9 finish within 510 s? If the beast or the pace is too hard, set enemy speed to 0.7.
    - Do children find the dash?
    - Does anyone stay in the boss fight to farm points from the called grunts?
    - Are the defeats mild enough for strict parents?
    - Is the family computer's mouse or trackpad comfortable to use with W A S D?

Said to the creator: 1. You said keyboard only, but this sword game needs a mouse too: W A S D moves, the mouse aims and left click swings. Please have a mouse (or a working trackpad) ready, and let Arjun try it before the party.
2. The game cannot stop itself at 10 minutes, so a grown-up needs to time each turn. A win or a loss goes on the leaderboard, but a child stopped for time gets no score there, so keep a paper "Brave Knights" list of how far they got.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":11,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}

**Options:** Battle with a fixed crowned boss that only takes a custom name: Engine limits: battle; Four chapters with 3 to 4 enemies early, one late beast and a friendly forest: gn-battle-kids-ramp; A lighter collect chapter just before the boss: gn-battle-goals-for-low-stamina-arms; Children take turns, following the creator's words over the "race" fact: rv-wish-play-together; Manual timer for the 10 minute limit and noting the chapter reached: Engine limits: battle; Three options with two battle shapes and one that breaks the fighting assumption: rv-options-list-more-than-you-keep; Warning that a mouse is needed: Engine limits: battle; Tactics ruled out: Engine limits: tactics

**Prototype:** Four chapters plus the fixed boss, with the boss only named and given an intro line: gn-battle-boss-fixed; Collect chapter with only 2 grunts just before the boss: gn-battle-goals-for-low-stamina-arms; Controls limited to move, aim, 3-hit combo and dash, with dash taught in the beast chapter: gn-battle-pc-controls; No beast in chapter 1, and a new challenge in each chapter: pt-flow-battle-3min; Boss reached around 4:30, well before the 10 minute stop, with a rule for stopped players: rv-stopped-from-outside; Key art from behind the hero with one big enemy and a red ring: pt-ka-pc-battle-camera; Key art prompt in English with no text or interface: cs-key-art-ui-text; Scoring and the end of the game follow the engine's rules: none; Enemy speed 0.8 and the silly cake story: none

**Build:** Four chapters with grunts first, then shields, one late beast and a light final chapter; forest theme and no rain: [gn-battle-kids-ramp]; No beast in chapter 1; it arrives in chapter 3: [cs-beast-chapter-1]; Chapter totals of 3, 4, 2 and 2, kept from the approved prototype and well under the cap of 9: [gn-battle-pc-nine-cap]; Only the boss name and intro are set, foreshadowed in chapters 1 and 4: [gn-battle-boss-fixed]; Boss targeted to be down by 510 s, with a paper list and no leaderboard score for stopped players: [rv-stopped-from-outside]; Mouse aiming and clicking, health, scoring and no game time limit: engine limits; Enemy speed 0.8, with 0.7 as the playtest fallback: none; Heroic, silly story lines with nothing bloody: none
