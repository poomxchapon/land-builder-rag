## Options

### 1. Three Chapters to the Crowned Guardian
- **Genre:** battle
- **Pitch:** A sword duel in three short chapters against grunts, shields and a swarm, ending with a large crowned warrior boss. The player swings the controller sword in the 3 x 4 m booth, and the boss is the finish.
- **Core loop:** Clear each chapter's enemies with sword strikes and combos, take the chapter bonus, then fight the boss within the two-minute round.
- **Why it fits:** Melee suits the floor and the sword replaces the fireballs. Three chapters of grunts and shields fit a 3 x 4 m floor with no beast, and the goal (clear the enemies, then defeat the boss) is clear to first-timers.

### 2. Red Ring Lantern Walk
- **Genre:** runner
- **Pitch:** A short walk through four lantern checkpoints on the booth carpet. Red hazard rings act as the monster's fire, and the player steps out of their way to reach the portal.
- **Core loop:** Walk to each checkpoint in order, dodge red rings, and reach the portal before the two-minute cutoff.
- **Why it fits:** Walking needs no weapon, so it avoids the shooting wish. The 120 s cutoff settles how long a run lasts, and stops sit within the floor limits (3 stops 1.66 m apart at most, 4 stops 1.11 m at most).

### 3. Lantern Board Trial
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle of three boards where a knight captures lanterns in order while guards move on a beat. Every player gets the same boards, so scores can be compared.
- **Core loop:** Capture the targets in order on each board, avoid the guards and cracked squares, and clear as many boards as possible on the clock.
- **Why it fits:** Tactics is a different genre with no time cutoff: the clock counts all boards and the leaderboard ranks by boards cleared. It fits a 3 x 4 m floor with its 3 x 3 m minimum, but the monster fight is only implied.

## Pick

**Three Chapters to the Crowned Guardian.** The creator's main wish is a sword-free monster fight for two minutes with a score to beat, and battle is the only genre with a fight, a boss and a score. The sword replaces the fireballs, and three chapters with no beast fit the floor and the round.

Said to the creator: The fireballs cannot be built, since no genre shoots, so the player fights with a melee sword and the boss is the climax. The boss is a fixed large crowned warrior: we can set its name and intro, but not a Thai monster look. Quest accounts need players aged 10 and up (Meta's minimum, varying by country) with an adult supervising, so younger children can watch and cheer. The battle has no game clock, so if staff stop play at two minutes before the boss falls, no score is posted.

## Prototype decisions

# Three Chapters to the Crowned Guardian: prototype plan

## 1. Look
- Daytime, bright indoor mall light. No night, no spooky or neon lighting.
- Floor: 3 x 4 m carpet, open on three sides. The crowd stands on the open sides; the fight faces away from them.
- Enemies and the boss spawn on the side with no people. The game shows on a screen facing the crowd.
- Thai folklore setting: invented spirits and grunts in a village-style arena, temples only as distant decor if at all.
- Mascot Prik (red chili) appears as a nonverbal greeter and cheerleader at start and finish, with a live leaderboard on the screen.

## 2. Story beats (labels only)
- Chapter 1 label: "The village spirits wake."
- Chapter 2 label: "Shields rise. Break their guard."
- Chapter 3 label: "The guardian stirs."
- Boss intro: "The Crowned Guardian wakes. Break the crown."

## 3. Flow (two minutes, stopped from outside)
- 0:00-0:15: look around, stand still, nothing threatens. Prik greets.
- 0:15: chapter 1, grunts only (2 to 4). Goal: clear.
- ~0:35: chapter 2, shields and grunts (up to 6 enemies). Goal: clear.
- ~1:00: chapter 3, grunts and a swarm. Goal: collect 6 to 8 items, or clear.
- ~1:20: the Crowned Guardian arrives. Boss has 48 health and needs at least 12 s of clean hits; it is down no earlier than about 1:32.
- Target: the boss is finished by about 1:40, leaving margin before the staff stop at 2:00.
- No beast. The floor is 3 x 4 m, which is too tight for a beast charge.

## 4. Rules the player reads
- "Swing the right controller to strike. Combos hit harder."
- "Step out of red rings." Only the feet step; no running, no dash.
- "Clear each chapter to earn its bonus."
- "Defeat the Crowned Guardian."
- Melee only. The sword replaces the fireballs.

## 5. Scoring
- Kills: grunt 50, shield 80, boss 2000.
- 200 for each cleared chapter.
- On a win: bonus for speed and health left.
- The score is posted only when the game ends.

## 6. What happens at the end
- Win: boss falls, victory, score posted, Prik cheers.
- Lose: player falls, game ends, score posted.
- Stopped by staff at 2:00 before the boss falls: the screen shows the score so far and the chapters cleared. The result is not posted to the daily leaderboard as a finished run. Staff decide whether to show the score to the player.
- Stopped players do not win the daily snack box unless the boss is defeated.

## 7. Playtest questions
- Do first-timers understand swing and step within 15 s?
- Does the boss arrive before the two-minute mark for most players?
- Do bystanders see the screen clearly from the open sides?
- Is the 12 s minimum boss time fair for a fast swinger?
- Do stopped players accept that their score does not win the prize?

Said to the creator: The brief asked for a fireball-and-monster game; this option is a melee sword duel, so the sword replaces the fireballs. The engine has no time limit for battles, so the plan ends the game by about 1:40 and staff must stop it at 2:00. A stopped player's score is shown but is not posted as a finished run, so it does not win the daily snack box unless the boss falls. The 3 x 4 m floor is too tight for a beast, so the plan uses grunts, shields and a swarm only.

## Build plan

1. Game: battle, title "Three Chapters to the Crowned Guardian", solo turns, daily leaderboard, 1 player at the controls.
2. Floor: 3 x 4 m carpet, crowd on the open sides; enemies and boss spawn on the side with no people; screen faces the crowd. Plan a wrist strap for the sword controller.
3. Look: daytime bright indoor light, not night, spooky or neon. Invented Thai folklore village arena; temples only as distant decor.
4. Chapters: 3 total, each at most 6 enemies (MR cap).
   - Chapter 1, label "The village spirits wake.": grunts only, 2 to 4 enemies, goal clear, starts at about 0:15.
   - Chapter 2, label "Shields rise. Break their guard.": shields and grunts, up to 6 enemies, goal clear, starts about 0:35.
   - Chapter 3, label "The guardian stirs.": grunts and swarm, up to 6 enemies, goal clear or collect 6 to 8 items, starts about 0:55. Keep this chapter's total under the cap; the boss adds grunts.
   - No beast anywhere: floor is 3 x 4 m, below the 4 x 4 m beast minimum.
5. Opening: 0:00-0:15 no threat; first checkpoint 2-3 m ahead in plain view; Prik greets. Intro card 2 sentences max.
6. Boss: one fixed crowned warrior, boss.name "The Crowned Guardian", boss.intro "The Crowned Guardian wakes. Break the crown." Boss arrives about 1:15 to 1:20; boss has 48 health and needs at least 12 s of clean hits, so it is down no earlier than about 1:32. Target finish about 1:40.
7. Timing: no game time limit in the engine; clock counts up. Plan all chapters and the boss to end by about 100 s of engine time so staff stop at 120 s does not cut a live fight in the common case. If the boss is still alive at the stop, the run is not finished.
8. Rules shown to player: "Swing the right controller to strike. Combos hit harder." "Step out of red rings." "Clear each chapter to earn its bonus." "Defeat the Crowned Guardian." Melee only; no running, no dash.
9. Scoring: grunt 50, shield 80, boss 2000, 200 per cleared chapter; on a win, speed and health bonus. Score posted only when the game ends.
10. Win: boss falls, victory screen, score posted, Prik cheers.
11. Lose: player falls, game ends, score posted.
12. Stopped by staff before boss falls: screen shows score so far and chapters cleared; result is not posted to the daily leaderboard as a finished run; staff decide whether to show the score to the player. Stopped players do not win the daily snack box unless the boss is defeated.
13. Leaderboard: live on screen facing the crowd; Prik is a nonverbal greeter and cheerleader at start and finish.
14. Playtest checks: first-timers understand swing and step within 15 s; boss arrives before 2:00 for most players; bystanders see the screen from open sides; 12 s minimum boss time fair for fast swingers; stopped players accept no prize.

Said to the creator: The design is a melee sword battle, as approved: three chapters of grunts and shields, then the Crowned Guardian boss, on a 3 x 4 m floor with the crowd on the open sides and enemies spawning on the side with no people. Because the engine has no time limit for battles, the 120 s stop is done by staff, so the chapters and boss are planned to finish by about 100 s; a boss still alive at the stop is not a finished run and does not win the snack box. The engine also cannot place a beast on this floor, so the game uses grunts, shields and a swarm only.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7947ea2; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":3,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle with a sword instead of fireballs: cs-shooting-wish; Three chapters, grunts and shields, no beast on a 3 x 4 m floor: gn-battle-mr-space-min; Age floor of 10 for Quest play, with an adult supervising: sp-quest-minimum-age-10; Calm first minute: first chapter with only grunts, no hazards before the first fight: sp-players-first-time-vr; Solo two-minute round for mall queue turnover: sp-mall-booth-fast-turnover-layout

**Prototype:** Melee sword replaces fireballs, no shooting: creator brief; Three chapters plus fixed boss, boss finishes by about 1:40: rv-stopped-from-outside; pt-flow-battle-2min-mr; gn-battle-boss-fixed; No beast on the 3 x 4 m floor: engine limit: beast needs 4 x 4 m; Enemies and boss spawn on the side without people: rv-battle-crowd-behind-the-player; Swing and step rules, no running or dash: gn-battle-mr-no-running; Head-anchored hero, arena sized to the 3 x 4 m floor: gn-anchor-mr-sword-combat-to-the; Stand still for the first 15 s before any threat: pt-flow-mr-first-time; Mascot Prik as nonverbal greeter and cheerleader, leaderboard visible: cs-short-queue-friendly-mall-battle; Daytime bright mall lighting, not night or neon: creator brief; engine facts; Invented spirits in village setting, no sacred imagery: cs-thai-folklore-adults; Stopped player sees score but does not win the prize: rv-stopped-from-outside; Chapter 2 is shields and grunts, chapter 3 is grunts and swarm with a collect or clear goal: pt-flow-battle-2min-mr; engine limits

**Build:** Battle genre, three chapters, boss fixed as the finish: [gn-battle-boss-fixed]; Stop planned to end before 120 s; stopped players do not win the prize: [rv-stopped-from-outside]; No beast; grunts only in chapter 1, shields in chapter 2: [cs-beast-chapter-1]; Max 6 enemies per chapter, 4 as normal chapter size: [gn-battle-mr-six-cap]; Enemies and boss spawn on side without crowd; screen faces crowd; wrist strap: [rv-battle-crowd-behind-the-player]; First checkpoint in plain view, calm first 15 s, short intro: [sp-players-first-time-vr]; Prik as nonverbal greeter and cheerleader; live leaderboard visible to queue: [cs-short-queue-friendly-mall-battle]; Daytime bright indoor lighting, not neon or night: none; Chapter goals and enemy counts within engine limits: none; Boss timing: arrives about 1:20, down no earlier than 1:32: none
