## Options

### 1. Crown of Dishes
- **Genre:** battle
- **Pitch:** Each flatmate takes the headset for a full run: five escalating chapters, then a huge crowned warrior. Die and your run is over. The lowest score washes up.
- **Core loop:** Swing three-hit combos, step out of warnings, clear each chapter's goal, then face the boss. Chapter 1 is grunts, 2 adds shields, 3 adds archers and a defend goal, 4 adds swarms and a capture goal, 5 mixes in bombers at higher speed.
- **Why it fits:** Settles 'does worst': everyone attempts the same chapter plan and the leaderboard ranks the scores, with points for kills, cleared chapters and, on a win, speed and health left. It keeps swords, chapters, the big boss and the difficulty, while four flatmates watch and trash talk.

### 2. One Life, Five Knights
- **Genre:** battle
- **Pitch:** The whole flat shares one run, one chapter each, then the best fighter takes the boss. Whoever drops it for everyone does the dishes.
- **Core loop:** Fight your chapter's timed goal (survive, defend or capture), then pass the headset on. If you die, the run ends for all.
- **Why it fits:** Settles 'one chapter per person' literally, with timed pressure and shared suspense. The leaderboard cannot rank individuals in a shared run, so you would judge the loser yourselves. The headset swaps between chapters also need a trial, as I cannot promise the game waits for them.

### 3. The Washing-Up Gambit
- **Genre:** tactics
- **Pitch:** No sword: you are a chess piece on the lounge floor, hunting targets in order while guards move on a beat. Fewest boards cleared, then slowest time, loses.
- **Core loop:** Read the board, step along your piece's lines, capture targets in order and dodge guards across six boards that end with the most guards, targets and cracked squares.
- **Why it fits:** Tests whether 'hard' has to mean sword fighting. Everyone gets identical boards, so the comparison is very fair, but it drops your swords and boss.

Ruled out: runner (You asked for a sword game with chapters and a final boss, and the runner has no combat.)

## Pick

**Crown of Dishes.** It is the only option that gives you swords, chapters, a final boss and an individual leaderboard to decide the dishes. Difficulty comes from five chapters of up to 6 enemies, a new demand in each, faster enemies late on and a 48-health boss.

Said to the creator: Two changes to what you described. First, the game cannot text anyone or send a chore rota, so read the loser off the leaderboard. Second, 'one chapter per person' does not give each of you a score to compare, so my pick has each flatmate play a full run on the one headset, in turn, and dying ends that run. The final boss is a large crowned warrior with fixed looks and moves; you can give it its name and intro.

## Prototype decisions

# Crown of Dishes: prototype decisions

## 1. Look
- Mixed reality in the lounge. The real room stays visible, with the arena on the floor under the player and facing their starting view.
- No tall props, so enemies and red rings read clearly against the furniture.
- Mood: a mock-royal grudge match. Deep purple and tarnished gold, with red kept for danger.
- Key art prompt: "View through a mixed reality headset in a student lounge with beanbags pushed to the walls, a hand-held sword mid-swing, shield warriors walking in across an arena on the floor, a red warning ring near the player's feet, warm evening lamp light, real room visible, no text, logos or interface."

## 2. Story beats
The Sink King has claimed the flat. Whoever fights worst serves him for a week.

| Stage | Chapter line | Enemies | Goal | Speed | What is new |
|---|---|---|---|---|---|
| 1 | "His lackeys want your sponge." | 4 grunts | clear | 0.9 | Combos and stepping |
| 2 | "They brought pan lids." | 3 grunts, 2 shields | clear | 1.0 | Tougher targets: finish your combos |
| 3 | "Defend the last clean mug." | 3 grunts, 2 archers | defend, 45 s | 1.05 | Watch a point and your own feet |
| 4 | "Take back the sink. Something crowned is stirring." | 4 swarm, 2 shields | capture, 30 s | 1.15 | Hold ground while crowded |
| 5 | "The King's last guard." | 2 bombers, 2 shields, 1 archer, 1 swarm | clear | 1.3 | Choose what to kill first |
| Boss | **The Sink King**: "The pile has a crown. Cut him down or scrub forever." | fixed boss | defeat him | fixed | Ring slams and called grunts, harder below half health |

There are no beasts.

## 3. Flow and times
These are estimates to test. The game has no time limit and its clock counts up.

| Time in a full run | Event |
|---|---|
| 0:00 | Chapter 1 |
| 0:40 | Chapter 2 |
| 1:35 | Chapter 3 |
| 2:30 | Chapter 4 |
| 3:20 | Chapter 5 |
| 4:30 | Boss arrives |
| 4:42 | Earliest possible boss kill |
| 5:30 to 6:00 | Likely finish for a winning run |

- Five full runs take about 30 minutes at most, plus headset swaps. Deaths shorten it.
- One person plays while four watch from outside the 3.5 x 4 m floor.

## 4. Rules the player reads
1. Swing the right controller to attack. The third hit of a combo hits twice as hard.
2. Step out of red rings. No running.
3. Complete each chapter's goal to move on.
4. You have 10 health. Lose it all and your run is over.
5. Beat the Sink King. Lowest score washes up for a week.

## 5. Scoring
- Points come from kills (grunt 50, shield 80, boss 2000) and 200 for each cleared chapter.
- A win adds a bonus for speed and health left.
- Flat rule: one counted run each, the first one. Agree on any practice swings before anyone starts a scored run.
- If a run is stopped from outside (headset dies, someone walks in, player quits), no result is posted. That player restarts from chapter 1, and the new run counts.
- Flat rule for a tie on lowest score: both split the week.

## 6. What happens at the end
- A run ends on death or when the Sink King falls, and the score is posted.
- Photograph the score before anyone presses the trigger, which restarts.
- After all five runs, the lowest score on the leaderboard does the dishes. Someone writes the rota in the flat chat.

## 7. Playtest questions
1. Is it hard enough? Aim for most first runs reaching chapter 4 or the boss, with no more than one or two wins. If it is too easy, raise speeds in chapters 3 to 5 (maximum 1.4).
2. Can a player farm the boss's called grunts for points? If so, does it beat winning quickly, and does the flat want a rule against it?
3. Do scores spread enough to name one loser?
4. Does chapter 5 feel like a step up without being a wall before the boss?
5. Does anyone drift towards walls or furniture when stepping out of rings?
6. Do the watchers stay interested for a 6 minute run?

Said to the creator: Two changes to flag. The game can't text anyone a chore rota, so the leaderboard names the loser and one of you posts the rota in the flat chat. I also left out the beast enemy because its charge is tight on a 3.5 x 4 m floor; the difficulty comes from shields, archers, swarms, bombers, rising speed and the boss.

## Build plan

1. **Setup:** genre `battle`, Quest mixed reality, solo (1 at the controls, 5 flatmates taking turns). Floor 3.5 x 4 m, cleared, with watchers standing outside it. Title: "Crown of Dishes". No time limit and no turn limit; the clock counts up.
2. **Arena and look:** place the arena on the floor under the player, facing their starting view. Keep the real room visible and use no tall props. Use deep purple and tarnished gold, and keep red for danger.
3. **Controls:** a swing of the right controller attacks, real steps dodge red rings, and the trigger restarts after a run.
4. **Chapter 1:** line "His lackeys want your sponge." 4 grunts. Goal `clear`. Speed 0.9.
5. **Chapter 2:** line "They brought pan lids." 3 grunts, 2 shields (5 enemies). Goal `clear`. Speed 1.0.
6. **Chapter 3:** line "Defend the last clean mug." 3 grunts, 2 archers (5 enemies). Goal `defend`, 45 s. Speed 1.05.
7. **Chapter 4:** line "Take back the sink. Something crowned is stirring." 4 swarm, 2 shields (6 enemies). Goal `capture`, 30 s. Speed 1.15.
8. **Chapter 5:** line "The King's last guard." 2 bombers, 2 shields, 1 archer, 1 swarm (6 enemies). Goal `clear`. Speed 1.3.
9. **Boss:** name "The Sink King". Intro "The pile has a crown. Cut him down or scrub forever." His look and behaviour are the engine's fixed boss: ring slams, called grunts, and faster with extra rings below half health.
10. **No beasts** in any chapter.
11. **Opening story text:** "The Sink King has claimed the flat. Whoever fights worst serves him for a week."
12. **Rules the player reads:**
    - Swing the right controller to attack. The third hit of a combo hits twice as hard.
    - Step out of red rings. Walk, don't run.
    - Complete each chapter's goal to move on.
    - You have 10 health. Lose it all and your run is over.
    - Beat the Sink King. Lowest score washes up for a week.
13. **Scoring (engine's own):** points for kills (grunt 50, shield 80, boss 2000), 200 per cleared chapter, and a speed and health bonus on a win. A result is posted only when the run ends by death or by the boss falling.
14. **Flat rules (agreed by the players, not enforced by the game):**
    - One counted run each, the first one. Agree on practice swings beforehand.
    - A run stopped from outside (flat headset, someone walks in, player quits) posts no result. That player restarts from chapter 1 and the new run counts.
    - A tie for lowest score splits the week.
    - Photograph the score before pressing the trigger.
    - Someone writes the dishes rota in the flat chat.
15. **Pacing targets to test:** boss arrives at about 4:30, earliest possible kill 4:42, likely winning finish 5:30 to 6:00. Five full runs take about 30 minutes plus headset swaps.
16. **Playtest checks:**
    - Most first runs should reach chapter 4 or the boss, with no more than 1 or 2 wins. If too easy, raise speeds in chapters 3 to 5, up to 1.4.
    - See whether farming the boss's called grunts beats winning quickly.
    - Check that scores spread enough to name one loser.
    - Check that chapter 5 is a step up without being a wall.
    - Watch for drifting towards walls or furniture.
    - Check that watchers stay interested for a 6 minute run.

Said to the creator: The build plan is ready: five chapters and then the Sink King, with each of you playing a full run on the one headset.

- The game can't text anyone a chore rota, so one of you posts it in the flat chat after the leaderboard is in.
- A run only posts a score when you die or beat the King. If one gets interrupted, my rule is that the player restarts from chapter 1 and that new run counts.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":26,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle as the lead, with no beast on the 3.5 x 4 m floor: gn-battle-mr-space-min; Five chapters plus the boss, at most 6 enemies each, with the allowed kinds and goals: none; Each chapter asks for something new: cs-fitness-challenge; Three options that differ in goals, way of playing and genre, with one testing the sword assumption: rv-options-list-more-than-you-keep; One player at the controls, five taking turns, ranked individually: none; Runner ruled out: rv-options-list-more-than-you-keep

**Prototype:** Five chapters with at most 6 enemies, speeds from 0.9 to 1.3, no beast: none; Sink King name and intro, foreshadowed in chapter 4, with fixed boss behaviour: gn-battle-boss-fixed; Rules written around swing and step, with no running or dash: gn-battle-mr-no-running; Arena on the real floor, no tall props, watchers outside the play area: gn-keep-mr-sword-combat-grounded-and; Key art shows one moment of real play with no text or interface: cs-key-art-ui-text; Restart rule for a run stopped from outside, and no time limit in the plan: rv-stopped-from-outside; Photograph the score before the trigger restarts the game: gn-keep-mr-sword-combat-grounded-and; One counted run each and split week on a tie: none; Playtest check on farming the boss's called grunts: gn-battle-boss-fixed

**Build:** Five chapters with enemy mixes, goals and speeds taken from the approved prototype, at most 6 enemies each: gn-battle-mr-six-cap; Boss gets only a name and intro, is foreshadowed in chapter 4, and keeps the engine's fixed behaviour: gn-battle-boss-fixed; Right controller as sword, real steps to dodge, trigger to restart, arena under the player, no tall props: gn-keep-mr-sword-combat-grounded-and; No time limit, plus a stated rule for runs stopped from outside: rv-stopped-from-outside; No beasts, because the floor is 3.5 x 4 m: none; Scoring and result posting follow the engine's own rules: none; One counted run, tie split, score photo and manual rota as flat rules: none
