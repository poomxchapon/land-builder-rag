## Options

### 1. Storm the Wedding Castle
- **Genre:** battle
- **Pitch:** A guest-hero fights through five castle chapters to rescue the wedding feast from a pompous knight who objects to the marriage. Enemies are gatecrashers, the tone is slapstick and there is no gore.
- **Core loop:** Each guest starts a fresh run at chapter 1 and has 4 minutes. Chapters go: a few grunts (clear), gather the lost rings (collect), shield guards (clear), hold the cake table (defend), a short and light grab of the bouquet spot (capture), then the boss. Furthest wins.
- **Why it fits:** Settles 'take turns': each turn is the guest's own run, so 'furthest' compares like with like. It keeps the sword, castle, chapters and final boss. A gentle first chapter gives children and grandparents something to do, and later chapters test the confident players.

### 2. The Wedding Party Relay
- **Genre:** battle
- **Pitch:** Bride's side and groom's side each get one shared hero and try to carry that single run all the way to the pompous knight while their table shouts advice.
- **Core loop:** One guest plays a chapter, then hands over the keyboard and mouse when it is cleared. Chapters lean on survive and defend goals with a visible countdown, ending at the boss. If the hero falls, that side starts again. The side that gets further wins.
- **Why it fits:** Settles 'take over from where they died' as passing on a live run, not reviving a fallen hero. It differs from the first option in playing as teams taking turns, with handover by chapter instead of a 4-minute clock, and in its survive and defend focus.

### 3. Dash to the Altar
- **Genre:** runner
- **Pitch:** No swords: the late groom dashes through the castle collecting ring, flowers and vows while dodging flying confetti cannons and weepy relatives.
- **Core loop:** Walk with the keys through 8 checkpoints in order, avoid hazard circles that send you back, and reach the portal. Everyone runs their own copy and the leaderboard compares scores.
- **Why it fits:** Tests the assumption that 'silly game' must mean sword fighting. It is the easiest for ages 6 to 85. A clean run takes well under a minute, so 4 minutes would not decide it; score or a much shorter turn would.

Ruled out: tactics (You asked for a sword game with keyboard controls; tactics is a chess-piece puzzle played by clicking squares.)

## Pick

**Storm the Wedding Castle.** It keeps your main wish, a silly sword game with castle chapters and a final boss, and it makes 'furthest on their own copy' a fair contest.

Said to the creator: Bring a mouse: you move with W A S D, but aim and swing with the mouse. Each guest starts fresh at chapter 1 instead of taking over where the last one died, so that 'furthest' is fair. The sword game has no built-in 4-minute cutoff, and the leaderboard only records a run that ends in a win or a defeat. Have a host run a phone timer and write down the chapter reached when time is up; that list decides the centrepiece. The boss always looks like a large crowned warrior, so he can be your pompous knight, and you can give him a name that teases the best man.

## Prototype decisions

# Storm the Wedding Castle: prototype decisions

## 1. Look
- Storybook castle gate in the PC forest theme: round towers, a gatehouse, banners and a banner hall. The invented crest is a fox holding a ring.
- Warm evening light with cream, rose and gold, so red danger circles stand out on the TV.
- Slapstick tone with no gore. The enemies are called gatecrashers in the chapter lines.
- The boss is the engine's large crowned warrior, named **Sir Objectalot**.
- Key art prompt: "Third-person view from slightly above of a small cheerful sword hero facing a large pompous crowned warrior in a storybook castle hall, a few small enemies nearby, a red warning circle on the floor, banners, warm golden evening light, comic and bloodless, no text, logos or interface."

## 2. Story beats and chapters
| # | Chapter line | Goal | Enemies | Speed |
|---|---|---|---|---|
| 1 | "Gatecrashers at the gate! Swing three times: the third is the big one." | clear | 4 grunts | 0.7 |
| 2 | "Someone dropped the rings. All five, please!" | collect 5 | 3 swarm | 0.8 |
| 3 | "The uninvited have shields. Dash with Space and finish your combo." | clear | 3 shields, 2 grunts | 0.9 |
| 4 | "Not the cake! Anything but the cake!" | defend, 30 s | 3 grunts, 2 swarm, 1 bomber | 1.0 |
| 5 | "Claim the bouquet spot. Sir Objectalot is clearing his throat..." | capture, 15 s | 2 grunts, 1 shield, 1 archer | 1.0 |
| Boss | "I OBJECT! Silence him before the next course!" | defeat the boss | Sir Objectalot, who calls grunts | fixed |

## 3. Flow of one turn (target times, to be playtested)
- 0:00 Helper points out the controls.
- 0:05 Chapter 1: learn the combo.
- 0:25 Chapter 2: move and collect.
- 0:50 Chapter 3: dash and break shields.
- 1:20 Chapter 4: protect the cake.
- 1:55 Chapter 5: short, light grab of the bouquet spot.
- 2:20 Boss.
- By 3:25 A strong player has won.
- 4:00 Helper calls "Time!" if the game is still running.

## 4. Rules the player reads
- Move with W A S D. Aim with the mouse. Left click to swing.
- The third swing of a combo hits twice as hard.
- Space or right click to dash out of trouble.
- Red circle on the floor? Get out before it flashes.
- One run each, starting at chapter 1. If your hero falls, your turn is over.
- You have 4 minutes. Your helper keeps time. Furthest wins the centrepiece.

## 5. Scoring and the winner
- The game scores kills (grunt 50, shield 80, boss 2000) and 200 per cleared chapter, plus a bonus on a win for speed and health left. Its leaderboard receives a result only when a game ends.
- The centrepiece is decided by a card beside the laptop, which covers every guest. The helper writes the name, the furthest chapter or boss reached, and the clock time when it was reached.
- Beating the boss ranks above reaching it. Among winners, the faster finish ranks higher.
- Otherwise the furthest chapter wins. A tie goes to whoever reached it at the earlier clock time.

## 6. What happens at the end
- **Boss beaten:** the result is posted. The room cheers and the helper marks the card "Wedding saved".
- **Hero falls:** the result is posted. The helper fills in the card and starts a fresh run for the next guest.
- **Stopped at 4:00:** the game does not stop by itself. The player sees it still running when the helper calls "Time!". Their progress counts on the card, but nothing is posted to the game's leaderboard.

## 7. Playtest questions
1. Can a 6-year-old and an older guest finish chapter 1 using keyboard and mouse?
2. Does a confident first-time player reach the boss by about 2:20 and finish by 3:25?
3. Are the five rings and the cake to be defended easy to see on the TV from a few metres away?
4. Do players leave the red circles, or do they not notice them?
5. Is chapter 5 quick and different enough from chapter 4?
6. Can the helper note chapter and time without missing any?
7. Do watching guests laugh at the chapter lines, and are they readable from the tables?

Said to the creator: Two things differ from what you described. First, the next guest can't carry on from where the last one fell: as in the option you chose, everyone starts fresh at chapter 1, which also makes "furthest" a fair contest. Second, the game won't stop at 4 minutes, and its leaderboard only records games that end, ranked by score rather than distance. Please have a helper keep time and a paper card of how far each guest got and when; that card decides the centrepiece. Also, have a mouse plugged in, because aiming and swinging need it alongside the keyboard. The boss is our pompous knight, Sir Objectalot, and your best man could shout "I OBJECT!" as he appears.

## Build plan

# Build plan: Storm the Wedding Castle

1. **Setup:** genre battle, PC, keyboard and mouse, laptop on a TV, one player at the controls. Forest theme dressed as a storybook castle (round towers, gatehouse, banners, banner hall, fox-and-ring crest) in warm cream, rose and gold light. Keep red danger circles clearly visible. Slapstick, no gore. No game time limit.

2. **Chapter 1, clear, speed 0.7:** 4 grunts (total 4).
   Line: "Gatecrashers at the gate! Swing three times: the third is the big one."

3. **Chapter 2, collect 5 rings, speed 0.8:** 3 swarm (total 3).
   Line: "Someone dropped the rings. All five, please!"

4. **Chapter 3, clear, speed 0.9:** 3 shield, 2 grunt (total 5).
   Line: "The uninvited have shields. Dash with Space and finish your combo."

5. **Chapter 4, defend 30 s, speed 1.0:** 3 grunt, 2 swarm, 1 bomber (total 6). The thing defended is the cake table.
   Line: "Not the cake! Anything but the cake!"

6. **Chapter 5, capture 15 s, speed 1.0:** 2 grunt, 1 shield, 1 archer (total 4). It is kept light before the boss.
   Line: "Claim the bouquet spot. Sir Objectalot is clearing his throat..."

7. **Boss:** name "Sir Objectalot", intro "I OBJECT! Silence him before the next course!" The look and behaviour are the engine's own: a large crowned warrior with red ring slams who calls grunts and gets faster below half health.

8. **Timing targets (playtest these):** chapter 1 at 0:05, chapter 2 at 0:25, chapter 3 at 0:50, chapter 4 at 1:20, chapter 5 at 1:55, boss at 2:20, boss down by 3:25. That allows 65 s for the boss and leaves 35 s spare before 4:00. If testers reach the boss after 2:20, first cut chapter 4 to 20 s, then remove 1 shield from chapter 3.

9. **Rules screen and helper card text:**
   - Move with W A S D. Aim with the mouse. Left click to swing.
   - The third swing of a combo hits twice as hard.
   - Space or right click to dash out of trouble.
   - Shield in the way? Hit from the side.
   - Red circle on the floor? Get out before it flashes.
   - One run each, starting at chapter 1. If your hero falls, your turn is over.
   - You have 4 minutes. Your helper keeps time. Furthest wins the centrepiece.

10. **Turn handling:** the helper starts a fresh run and a stopwatch for each guest. If the game is still running at 4:00, the helper calls "Time!", writes the card, then restarts. The stopped player sees the game still running; their progress counts on the card but is not posted to the game's leaderboard.

11. **Winner card (beside the laptop):** name, furthest chapter or boss reached, stopwatch time when it was reached, and "Wedding saved" with the finish time for a win. Ranking: boss beaten beats boss reached; faster wins rank higher; otherwise the furthest chapter wins, and a tie goes to the guest who reached it sooner in their turn.

12. **Score shown by the game:** grunt 50, shield 80, boss 2000, 200 per cleared chapter, plus a speed and health bonus on a win. It is for fun and does not decide the centrepiece.

13. **Checks before June:** confirm dash works on Space and right click; the rings, cake table and chapter lines read from a few metres away; a 6-year-old and an older guest can finish chapter 1; the helper can note every chapter change.

Said to the creator: 1. For the centrepiece, use a paper card beside the laptop. The game cannot stop itself at 4 minutes, and its leaderboard only records runs that end in a win or a fall, ranked by score and not by how far someone got. A helper calls time and notes each guest's furthest point. Each guest also starts fresh at chapter 1, as in the option you chose, instead of taking over where the last person died, so everyone is compared fairly.

2. The boss is your pompous knight, Sir Objectalot. He is the game's standard large crowned warrior, so he will not look like the best man.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}

**Options:** Three options differing in genre, way of playing, goals and time, with one that drops the sword: rv-options-list-more-than-you-keep; Alternate clear chapters with collect, defend and a light chapter before the boss: gn-battle-goals-for-low-stamina-arms; Use only goals the battle engine can check: th-formal-players-objectives; Give watching tables a role by cheering and calling advice: th-mda-fellowship; Host-timed 4 minutes, mouse needed, fixed boss look, results posted only at game end: none

**Prototype:** Castle gate look in the forest theme with an invented crest: cu-castles-knights; Boss keeps its fixed look and attacks; only the name and intro are written, foreshadowed in chapter 5: gn-battle-boss-fixed; Five chapters with set goals, enemy counts and speeds, and no beast: battle engine limits; Combo taught in chapter 1 and dash highlighted in chapter 3: gn-battle-pc-controls; Red circle warning written into the player rules: gn-make-battle-defense-readable-on-the; Boss arrives around 2:20 so a strong player finishes by about 3:25: rv-stopped-from-outside; Paper card ranks stopped and fallen players by furthest point, then earliest time: rv-stopped-from-outside; Fresh run from chapter 1 for each guest, as in the chosen option: none; Key art describes one moment of play with no text or interface: cs-key-art-ui-text

**Build:** Plan the boss to be down by 3:25, with a rule and a card entry for players stopped at 4:00: rv-stopped-from-outside; Chapter 1 is grunts only and no beast appears; new threats arrive one step at a time: cs-beast-chapter-1; Chapter totals of 4, 3, 5, 6 and 4, with at most 3 enemy kinds each and well under the cap of 9: gn-battle-pc-nine-cap; Boss has only a custom name and intro, is foreshadowed in chapter 5, and follows a lighter chapter: gn-battle-boss-fixed; Rules tell players to hit shield enemies from the side: cs-beast-chapter-1; Five chapters with different goals, speeds from 0.7 to 1.0, and timed goals of 30 s and 15 s: none; Paper card decides the winner by furthest point reached, and the game score is only for fun: rv-stopped-from-outside
