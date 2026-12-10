## Options

### 1. The Forest Trail
- **Genre:** runner
- **Pitch:** A walking story course through a forest theme. The hero walks 6 checkpoints in order, each labelled as a step of a forest quest (for example 'Find the owl's feather', 'Cross the spider's bridge'), and dodges hazard circles that send the patrol's Scout back to the last checkpoint. It ends at a portal, and the patrol's chapter is the time and route it takes.
- **Core loop:** Walk to each labelled checkpoint in order, avoid hazards, reach the portal. Score rises with +100 per checkpoint and falls with -25 per hazard step.
- **Why it fits:** Settles 'sword battle' by offering a non-combat route that still feels adventurous. Uses the 600 s cutoff, which a walking course of this length will rarely hit, so the cutoff itself does little. The score gives a clear winner per patrol.

### 2. Guardian of the Greenwood
- **Genre:** battle
- **Pitch:** A sword hero moves through 4 forest chapters of grunts, then shields with grunts, then one beast with 1 to 2 grunts, then an easy final mix. The chapters are collect or clear goals, and the fixed crowned boss closes the run. Patrols play one chapter each and compare scores.
- **Core loop:** Fight enemies with the sword, clear each chapter, collect items where a collect goal is set, and reach the boss. Chapter score gives the patrol's result.
- **Why it fits:** Settles 'big enemy' and 'sword hero' directly. The ramp keeps chapter 4 different from chapter 2. The boss is the moment the Scouts will talk about afterwards. Chapter 1 uses no beast, as the engine requires. Time is a count-up clock with no cutoff, so the 10 minute window is a Scout rule, not a game rule.

### 3. Lanterns of the Forest Tactics
- **Genre:** tactics
- **Pitch:** A knight crosses 4 boards of 6 x 8 squares, a rook first and then rising pieces, capturing candles in order past forest guards. Every patrol gets the same boards, so lines can be compared on the leaderboard.
- **Core loop:** Click a square to move the piece, capture targets in order, avoid guards that move on a beat of 1.5 to 3.5 s. Boards cleared and time decide the leaderboard.
- **Why it fits:** Offers a puzzle form that is quieter and suits a patrol shouting advice. It breaks the assumption that the adventure must be a fight: it is a sword-free logic quest. The clock counts every board, so the 10 minute window is still enforced by the Scouts.

Ruled out: none (All three genres fit the brief; none was excluded.)

## Pick

**Guardian of the Greenwood.** The battle option is the closest to the creator's main wish: a sword-carrying hero, chapters, and one big enemy at the end. It gives each patrol a clear chapter to play and a score that can decide breakfast. The ramp follows the kids' guidance and gives most patrols a chance to reach the boss.

Said to the creator: The engine has no game time limit for battle, so the clock counts up and the 10 minute chapter window is kept by the Scouts, not the game. A result is posted only when a chapter ends, so a patrol that runs out of time mid-chapter posts nothing. The winner rule is decided by the score, which adds 200 per cleared chapter, kills, and a bonus for speed and health left on a win. Chapters with the boss are scored differently from earlier ones, so the 'fair even though later chapters are harder' rule depends on the score totals, not on the chapter number alone.

## Prototype decisions

## Guardian of the Greenwood: prototype plan

1. **Look.** A friendly forest: green canopy, dappled light, mossy stones, a clear path through the trees. Hero is a sword-carrying scout-like figure in a green cloak. Projected on a hall wall, so bold silhouettes and bright greens read well from the back. The spookiness comes from the mist and the dark tree roots in the late chapters, not from gore.

2. **Story beats.** Each chapter has a title and one short line. The line also teaches the new threat.
   - Chapter 1, "The Edge of the Greenwood": "Grunts stir in the ferns. Swing your sword and clear the path." Four to five grunts.
   - Chapter 2, "The Shield Wood": "Shields guard the trail. Hit them from the side." Grunts with shields.
   - Chapter 3, "The Beast's Hollow": "The beast wakes. Watch its red ring, step out, then strike its back. Dash helps." One beast with one or two grunts. Collect goal: gather three glowing acorns.
   - Chapter 4, "The Crown Path": an easy mix that ends the run and points toward the boss.
   - Boss: the crowned warden. Intro line: "The Greenwood Warden wakes. Break the thorn crown."

3. **Flow with times.** Each patrol plays one chapter, about 10 minutes of Scout time. The game itself has no time cutoff; the clock counts up.
   - 0:00 Hero intro and controls (WASD to move, mouse to aim, left click to swing, Space or right click to dash).
   - Chapter flow for one patrol: title and line, then fight, then the chapter clears and the result is posted.
   - Only the boss fight is the final moment. Patrols playing early chapters will not reach it unless they are fast.

4. **Rules the player reads.** Left click swings the 3-hit combo; the third hit does double damage and reaches further. Space or right click dashes and briefly dodges attacks. Enemies die at their health; the boss has a fixed behaviour (red rings, grunt calls, faster after half health).

5. **Scoring.** Kills: grunt 50, shield 80, beast 400, boss 2000. Each cleared chapter adds 200. A win adds a bonus for speed and health left. The score is posted only when the run ends.

6. **What happens at the end.** A chapter ends when its goal is met or the player falls. The patrol's chapter score is the result. A boss fight ends with a win or a loss; both post a score. Because the game does not stop itself, the Scouts' 10 minute window is enforced by the leader, not by the game.

7. **Playtest questions.**
   - Can a Scout with no gaming experience clear chapter 1 within two minutes?
   - Does the dash feel like the right answer to the beast's red ring?
   - Is the shield line clear enough that Scouts hit from the side without being told?
   - Does the boss feel like a payoff for patrols who reach it, and is the gap between chapter scores fair?
   - Do patrols that cannot reach the boss still have a satisfying chapter?

Said to the creator: This is a battle game: the hero swings a sword at enemies that walk in, chapter by chapter, up to one fixed boss. Each chapter is one patrol's turn. The game has no time cutoff; it counts up. Your 10 minute window and lights-out at 10pm must be kept by the leader, since the game itself will not stop. The winner rule is kept as you asked, but the engine posts a score only when a run ends, so a patrol that is still fighting when time runs out will have no posted result unless the leader ends the run. The chapter ramp is grunts, then shields, then one beast late, then an easy mix, with the boss as the finale.

## Build plan

1. Genre: battle. Players: 1 at the controls, race mode, 18 players (patrols of 4-5 take turns, each patrol on its own chapter).
2. Chapters: 4 chapters, then one fixed boss. Engine allows 3 to 6 chapters; 4 fits the ramp.
3. Chapter 1 'The Edge of the Greenwood': line 'Grunts stir in the ferns. Swing your sword and clear the path.' Grunts only, 3 to 5 total (use 4). Goal: clear. No beast.
4. Chapter 2 'The Shield Wood': line 'Shields guard the trail. Hit them from the side.' 1 grunt entry with 2 to 3, 1 shield entry with 2 to 3. Total 5. Goal: clear.
5. Chapter 3 'The Beast's Hollow': line 'The beast wakes. Watch its red ring, step out, then strike its back. Dash helps.' One beast entry (1), one grunt entry (2). Total 3. Goal: collect, 3 glowing acorns (within engine 2 to 12 range).
6. Chapter 4 'The Crown Path': easy mix, 1 grunt entry (2), 1 shield entry (1), 1 grunt entry (1) as needed; total 4 or 5 with no beast. Goal: clear. Keep at 5 or fewer so the chapter before the boss stays below the cap, since the boss adds grunts.
7. Boss: name 'Greenwood Warden'; intro line 'The Greenwood Warden wakes. Break the thorn crown.' Fixed behaviour from engine: red rings, grunt calls every few seconds, faster with extra rings below half health. Boss health 48; expect several minutes of play for a win.
8. Controls shown on the 0:00 intro card: WASD to move, mouse to aim, left click to swing (3-hit combo, third hit double damage and longer reach), Space or right click to dash (brief dodge).
9. Player health 10, heal 2 after each chapter. Enemy health: grunt 3, shield 5, beast 14.
10. Scoring: grunt 50, shield 80, beast 400, boss 2000; 200 per cleared chapter; win bonus for speed and health left. Score posted only when the run ends.
11. No game time limit: the clock counts up, no cutoff. Lights-out at 10 pm and the 10 minute window are enforced by the leader.
12. Chapter result is the patrol's chapter score; patrols compare scores on the leaderboard.
13. Visual: friendly green forest, dappled light, mossy stones, clear path. Hero in green cloak with sword. Bold silhouettes for projector. Spookiness via mist and dark roots in chapters 3 and later.
14. Check timeline: a boss arriving at time T is down no earlier than T + 12 s.
15. Playtest checks: chapter 1 clearable within 2 minutes by a novice; dash answers red ring; shield line teaches side hits; boss reached by enough patrols to be the talking point.

Said to the creator: This is an adventure where a sword-carrying hero goes through forest chapters and faces one big boss, played on the PC and shown on the projector, with each patrol playing one chapter; that is what this build does. The game itself does not stop at 10 minutes and does not cut off a go; only the leader's clock ends each patrol's turn. The winner is decided by each patrol's chapter score, which the game posts only when the run ends, so a patrol that stops early at lights-out will have its chapter score posted only if the run is ended by the leader. The boss is the same fixed crowned warrior for everyone; only its name and intro line are set, and the boss can be reached only by patrols that move fast through the early chapters.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Battle ramp: grunts, then shields with grunts, then one beast late, easy final mix, 4 chapters: [gn-battle-kids-ramp]; Friendly forest theme and a named boss: [gn-cross-example-one-world]; No beast in chapter 1: [cs-pc-fantasy-story]; Time window is a Scout rule, count-up clock with no cutoff: battle: no game time limit (engine limit); Score bonus for speed and health is stated in the rules: [gn-battle-gamers-ramp]; Patrol winner decided by chapter score, fair across harder chapters: [rv-options-list-more-than-you-keep]; Three options differ on genre, goal structure and time: [rv-options-list-more-than-you-keep]; Runner option uses 6 labelled checkpoints in story order: [cs-inventory-wish]; Tactics option keeps targets in order past guards: [cs-inventory-wish]

**Prototype:** Battle game with sword hero, four chapters, fixed crowned boss: gn-battle-boss-fixed; Boss named and intro line tied to the forest story: gn-battle-boss-fixed; Forest theme and four-chapter ramp for ages 10 to 14: gn-battle-kids-ramp; Chapter 1 has no beast; beast appears in chapter 3: none; Chapter lines double as hints (shield from the side, watch the red ring): gn-battle-line-as-hint; Dash and third-hit combo taught as the only moves: gn-battle-pc-controls; Teach one verb per chapter, no shields and rain together: pt-flow-battle-3min-pc; Collect goal of acorns in chapter 3: none; Score and time stated as engine rules, with the 10 minute window kept by the leader: none; Playtest questions on dash, shield line, and boss payoff: none

**Build:** Battle genre with 4 chapters then one fixed boss: gn-battle-kids-ramp; Chapter 1 grunts only, no beast: cs-beast-chapter-1; Shield chapter 2 with grunts, total 5: gn-battle-pc-nine-cap; Beast late in chapter 3 with 1 beast and 2 grunts, total 3: gn-battle-kids-ramp; Chapter before boss kept at 5 enemies: gn-battle-boss-fixed; Boss name and intro paying off the story, foreshadowed by chapter 3 line: gn-battle-boss-fixed; Dash named in beast chapter line; third hit as big moment: gn-battle-pc-controls; Chapter 3 collect goal of 3 acorns within engine range: none; No game time limit; 10 minute window enforced by leader: none; Health 10 with heal 2 per chapter: gn-battle-kids-ramp; Race mode, 18 players, leaderboard: cs-pc-gamers
