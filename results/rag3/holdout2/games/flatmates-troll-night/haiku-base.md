## Options

### 1. Five Chapters, Five Blades
- **Genre:** battle
- **Pitch:** One shared run in the lounge. Five chapters, one per flatmate in turn, ending at the crowned warrior boss. Grunts, shields, swarms, archers and bombers, with no beast because the floor is 3.5 x 4 m. The player who dies ends their round, and the next flatmate takes the next chapter.
- **Core loop:** Each chapter: clear the enemies (goal clear) or hold out until time runs out (goal survive), then pass the headset on. Chapter 5 ends at the boss. The round's score decides the order.
- **Why it fits:** Matches the brief's turn order and 'one chapter per person' rule. Settles 'a turn' by making a turn one chapter. The 3.5 x 4 m floor fits grunts and shields without a beast.

### 2. Own Copy, Full Gauntlet
- **Genre:** battle
- **Pitch:** Each flatmate plays all five chapters on their own copy, one after another, with a live leaderboard by score and then by time. The boss ends every run. The lowest finisher does the washing up.
- **Core loop:** Clear all five chapters and the boss, or fall and rank by where you stopped. Each run posts a result when it ends. Chapters escalate from grunts to shields to swarms to bombers, with enemies at speed up to 1.4.
- **Why it fits:** Settles 'worst' with a clear ranking. Matches the brief's own-copy and leaderboard wish. Drops the turn-taking rule, which is the main thing given up here.

### 3. Three-Chapter Survival Gauntlet
- **Genre:** battle
- **Pitch:** A short run of three chapters with timed survive goals of 30 to 60 seconds, then the boss. The clock counts up, so speed and health left decide the result. Each flatmate runs their own copy.
- **Core loop:** Survive each timed chapter while bombers and archers press in. Reach the boss at the end, and bring the run down before the score is posted.
- **Why it fits:** Tests the brief's word 'hard' by putting pressure on time instead of kills. It breaks the assumption that the fight must be five long chapters, but it is not the recommended pick.

Ruled out: runner (The brief asks for a sword game with chapters and a boss. A checkpoint walk with a portal has no sword and no boss.); tactics (The brief asks for a sword game with chapters and a boss. Tactics is a chess-piece puzzle with guards and no sword.)

## Pick

**Own Copy, Full Gauntlet.** Own copies with a leaderboard match the dishes rule and give a clear loser. Five chapters with the boss last fill the brief's chapter structure. The 3.5 x 4 m floor rules out beasts, so the mix stays at grunts, shields, swarms, archers and bombers, with at most 6 enemies per chapter.

Said to the creator: Option 2 drops the 'one chapter per person' turn rule you asked for, because each flatmate plays a full run on their own copy. If you want turns, option 1 keeps them. The boss's look and behaviour are fixed by the engine (a large crowned warrior), so I can only set its name and intro. The game cannot send texts, so the result appears on the leaderboard.

## Prototype decisions

# Prototype: Own Copy, Full Gauntlet (battle, mixed reality, Quest)

## 1. Look
- Quest 3 mixed reality. The real lounge stays visible through passthrough; only a 3 x 3.5 m play area on the floor is marked, with enemies walking in from the edges.
- Player is the hero at head height. The right controller is the sword, shown as a plain blade.
- Enemies are simple shapes: grunts (small, plain), shields (taller, with a visible shield plate), swarms (many small fast units), bombers (round, with a red ring that marks their blast).
- Boss: a large crowned warrior, fixed look and behaviour. No tall decorative props in the play area; the floor and enemies must read clearly against the room.

## 2. Story beats (one line per chapter)
- Ch1 Ember Road: "Grunts test your footwork. Keep your feet moving."
- Ch2 Iron Gate: "Shields guard the way. Swing past the plates."
- Ch3 Hive Yard: "The swarm comes in waves. Hold your ground."
- Ch4 Powder Court: "Bombers are coming. Step out of the red rings before they burst." Foreshadow: "Something huge sleeps under the crown."
- Ch5 Crown Steps: "The Ash Warden wakes. Break the crown."
- Boss intro (call to action): "The Ash Warden wakes. Break the crown before the rings close."

## 3. Flow with times (per run, no game time limit, clock counts up)
- 0:00 Start. Ch1 begins after a 3 s countdown.
- Ch1 about 0:20 to 1:00: 4 grunts.
- Fixed 2.2 s pause, +2 health.
- Ch2 about 1:05 to 1:50: 2 shields, 3 grunts.
- Fixed 2.2 s pause, +2 health.
- Ch3 about 1:55 to 2:45: 6 enemies in waves (swarm kind), speed up to 1.2.
- Fixed 2.2 s pause, +2 health.
- Ch4 about 2:50 to 3:40: 3 bombers, 2 grunts, speed up to 1.4.
- Fixed 2.2 s pause, +2 health.
- Ch5 about 3:45 to 4:15: 2 shields, 2 grunts. Keeps below the cap, since the boss adds grunts.
- Boss arrives about 4:20. It cannot be down before 12 s of clean hits, so the earliest end is about 4:32 plus misses.
- Result posts when the game ends (win or fall).

## 4. Rules the player reads
- "Swing the right controller to attack. A fast swing hits."
- "Step out of red rings. Your feet only step; do not run."
- "Clear chapters for +2 health and a short rest."
- "Fall and your run ends at the chapter you reached."
- No dashes, no shield blocks, no two-handed moves.

## 5. Scoring
- Kills: grunt 50, shield 80, swarm unit as its kind, bomber as its kind, boss 2000.
- 200 for each cleared chapter.
- Win bonus for speed and health left.
- Leaderboard: score first, then time (the count-up clock). The lowest finisher does the washing up.

## 6. What happens at the end
- Win: boss down, win bonus added, result posted with score and time.
- Fall: run ends at the chapter reached, result posted with that chapter and score.
- Stopped mid-run: the engine posts nothing until the game ends. The group ranks an unfinished run below every finished run, by the chapter reached, and records it by hand.

## 7. Playtest questions
- Does a 3 x 3.5 m area feel crowded with 6 swarm units and 3 bombers?
- Do the 2.2 s pauses give each chapter a clear end, or do they feel like dead air?
- Does the boss, with 48 health, take more than 12 s of clean hits from a flatmate who is tired by ch5?
- Do bomber rings read clearly against passthrough in a lit room?
- Is the leaderboard tie-break by time fair when one player is stopped partway?

Said to the creator: Your option runs as battle with five chapters and one fixed boss, each flatmate playing their own copy in mixed reality on the Quest, with no turn-taking inside a run; the headset passes round between runs. The floor is 3.5 x 4 m, so the arena is 3 x 3.5 m and I planned no beasts, since their charge needs more room. The game has no time limit, so a run only ends by winning or falling; if someone stops early, the engine posts no result, so the group must rank that run by hand. The game cannot text the chore rota; the leaderboard shows the lowest finisher.

## Build plan

1. Genre: battle. Play mode: solo, one player at the controls, each flatmate runs their own copy. Device: Quest 3 in mixed reality, right controller as the sword (plain blade).
2. Play area: mark 3 x 3.5 m on the floor. Keep the area empty of tall props. Enemies enter from the edges. No beast enemies (floor is 3.5 x 4 m, beast warning ring about 2.8 m).
3. Chapters: 5 in order, goal clear for each. Enemy speed in each chapter is capped by the engine range 0.6 to 1.4.
   - Ch1 Ember Road: 4 grunts, speed 0.8. Line: "Grunts test your footwork. Keep your feet moving."
   - Ch2 Iron Gate: 2 shields, 3 grunts, speed 0.9. Line: "Shields guard the way. Swing past the plates."
   - Ch3 Hive Yard: 6 swarm units in waves, speed 1.2. Line: "The swarm comes in waves. Hold your ground."
   - Ch4 Powder Court: 3 bombers, 2 grunts, speed 1.4. Line: "Bombers are coming. Step out of the red rings before they burst." Add foreshadow: "Something huge sleeps under the crown."
   - Ch5 Crown Steps: 2 shields, 2 grunts, speed 1.0. Line: "The Ash Warden wakes. Break the crown."
4. Between chapters: fixed 2.2 s pause and +2 health after each cleared chapter (4 pauses in total). Do not try to remove this pause. Player health max 10.
5. Countdown: 3 s before Ch1. Clock counts up from 0:00. No game time limit.
6. Boss: name "Ash Warden". Intro: "The Ash Warden wakes. Break the crown before the rings close." Behaviour is the engine's fixed boss (red rings, grunt calls, faster below half health). Boss health 48.
7. Timeline check: Ch1 about 0:20 to 1:00, pause, Ch2 about 1:05 to 1:50, pause, Ch3 about 1:55 to 2:45, pause, Ch4 about 2:50 to 3:40, pause, Ch5 about 3:45 to 4:15, boss arrives about 4:20. Boss cannot be down before 12 s of clean hits (earliest about 4:32). Treat that as a floor; expect the real fight to take several times 12 s, so the expected end is well after 4:32.
8. Scoring: grunt 50, shield 80, boss 2000, 200 per cleared chapter, win bonus for speed and health left (engine). Swarm unit scored as grunt (50). Bomber scored as shield (80). These two kinds have no engine score, so these values are a build decision.
9. Result posting: post when the game ends. Win: boss down, win bonus added, post score and time. Fall: post chapter reached and score. Stopped mid-run: engine posts nothing; group ranks the unfinished run below every finished run, ordered by chapter reached, and records it by hand.
10. Leaderboard: sort by score first, then by time (count-up clock). Lowest finisher does the washing up.
11. Rules shown to the player (engine truth): "Swing the right controller to attack. A fast swing hits." "Step out of red rings. Your feet only step; do not run." "Clear chapters for +2 health and a short rest." "Fall and your run ends at the chapter you reached." No dashes, no shield blocks, no two-handed moves.
12. Enemy count: all chapters at or below 6. Ch3 is at the cap of 6, as approved; Ch5 stays at 4 because the boss adds grunts.
13. Playtest flags to log: crowding with 6 swarm units and 3 bombers in 3 x 3.5 m; whether 2.2 s pauses feel like dead air; boss clean-hit time for a tired player in Ch5; ring contrast in a lit room; stopped-run tie-break fairness.

Said to the creator: This build follows the approved prototype as a solo run through five chapters and the Ash Warden, on Quest mixed reality, with the lowest finisher on washing up. Two points: first, the earliest possible boss end is about 4:32, but the engine needs several times 12 s of clean hits in practice, so expect the real finish to land well after that and the leaderboard times to spread out accordingly. Second, the engine gives no score for swarm units or bombers, so I scored swarm units as grunts (50) and bombers as shields (80); tell me if you want different values.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":24,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle as the genre for a sword game with chapters and a boss: rv-options-list-more-than-you-keep; No beast on the 3.5 x 4 m floor; grunts, shields, swarms, archers and bombers only: gn-battle-mr-space-min; Boss intro and story on the intro card, not in dialogue: cs-npc-dialogue-wish; Indoor default lighting for the lounge: un-default-lighting; Own-copy full run ranked by leaderboard for the dishes rule: none; Five chapters with the boss in the last chapter: none

**Prototype:** Mixed reality, swing and step only, no running or dashing: gn-battle-mr-no-running; Arena sized to the real floor, head as hero, sword on right controller: gn-anchor-mr-sword-combat-to-the; Stopped runs post no result; ranked by hand: rv-stopped-from-outside; Boss name and intro foreshadowed by chapter lines: gn-battle-boss-fixed; Five chapters with fixed 2.2 s pauses between them, chapter before boss kept under cap: gn-build-boss-chapters-from-four-waves; Red rings as the only threat, grounded visuals, no tall props: gn-keep-mr-sword-combat-grounded-and; No beast on a 3.5 x 4 m floor; enemy counts capped at 6 per chapter: engine limits: beast and 6-enemy cap; No time limit; leaderboard counts up time: engine limits: battle has no time limit

**Build:** Battle genre, MR on Quest, solo, sword only, no beast, 3 x 3.5 m area: none; Five chapters before a single boss, with a fixed 2.2 s pause and +2 health after each: [gn-build-boss-chapters-from-four-waves]; No beast enemy anywhere because the floor is 3.5 x 4 m: [cs-beast-chapter-1]; Every chapter at 6 enemies or fewer, Ch3 at the cap of 6, Ch5 kept at 4 for the boss: [gn-battle-mr-six-cap]; Boss named Ash Warden with a call-to-action intro, foreshadowed in Ch4: [gn-battle-boss-fixed]; Stopped-run ranking rule and posting only at game end; no time limit set on the battle: [rv-stopped-from-outside]; Swarm scored as grunt and bomber scored as shield because the engine lists no score for them: none; Engine limits on chapter count, enemy speed range, and boss health 48 and 12 s minimum: none
