## Options

### 1. Last One Standing
- **Genre:** battle
- **Pitch:** A brutal chapter-by-chapter sword gauntlet ending at the huge final boss. Each flatmate gets one life on their own copy, and the lowest on the leaderboard washes up.
- **Core loop:** Read the attack, defend, strike back, clear the chapter, push on until you die, then pass the headset.
- **Why it fits:** It gives you swords, chapters, a final boss and sudden death. Everyone faces the same run, so the ranking is fair and every death gets an audience.

### 2. Boss Relay
- **Genre:** battle
- **Pitch:** The five of you share one campaign, one chapter each, with the last player taking the boss. Dying ends the round.
- **Core loop:** Fight your chapter, survive, hand the headset to the next flatmate.
- **Why it fits:** It matches your one-chapter-per-person turns and builds drama towards the boss. It is weak for picking a loser, because each person faces a different challenge and later players may never get a turn.

### 3. Gauntlet to the Portal
- **Genre:** runner
- **Pitch:** A mixed reality dash across your lounge floor, through ordered checkpoints and hazard circles, to a final portal.
- **Core loop:** Plan a route, walk the checkpoints, dodge hazards, restart from the send-back, race the leaderboard.
- **Why it fits:** It is confirmed to work on a Quest floor and compares players fairly, but it has no sword and no boss.

Ruled out: tactics (A chess-piece puzzle has no sword fighting and little of the sweaty, physical drama you asked for.); custom (The tool only builds the runner, sword battle and tactics games.)

## Pick

**Last One Standing.** It keeps the sword, chapters, boss and one-death rule, and gives all five the same test, so the washing up is decided fairly. It depends on the sword battle running on your Quest, which still needs confirming.

Said to the creator: 1. Quest support: the tool confirms mixed reality floor play for the runner, but not for the sword battle. Please check that before counting on it in the lounge. 2. The game can't text anyone or send a chore rota. Read the loser off the leaderboard and sort the rota in your group chat. 3. The tool has one fixed boss, so don't expect to design your own. 4. One chapter each doesn't give a fair loser, because chapters differ. My pick changes this: each person plays from chapter one on their own copy until they die or beat the boss. If you would rather keep one chapter each, choose Boss Relay. 5. Agree a tie-break for players who die at the same point, such as a rematch. 6. With one headset and swinging arms, keep the other four well outside the play area and clear anything breakable.

## Prototype decisions

# Last One Standing: prototype decisions

## 1. Look
- Your lounge stays visible in mixed reality, with the fight staged in the middle of the cleared 3.5 x 4 m floor.
- Dramatic and readable: each attack has a clear wind-up before it lands.
- The final boss is the tool's one fixed boss, saved for the last chapter so its size comes as a moment.
- Large chapter titles and a clear "YOU ARE OUT" call so the watchers can start the trash talk.

## 2. Story beats
Five chapters, one for each flatmate's worth of nerve.
1. **The Door**: learn to read and block. It still bites.
2. **The Hall**: faster attacks, shorter openings.
3. **The Stairs**: feints that punish early swings.
4. **The Threshold**: long pressure with few chances to strike.
5. **The Last One Standing**: the massive final boss.

## 3. Flow and times
- Before the round: move the beanbags, clear the floor, agree the playing order (1 min).
- Each turn is one chapter, up to 3 min, then pass the headset (about 30 s).
- Each of you plays your own copy, so your next turn picks up at your next chapter.
- Die and your run is over for the round. Run out of the 3 min and it ends too.
- A full run is at most 15 min of fighting. If all five go the distance, that is about 75 min plus swaps. Expect much less on a hard setting.

## 4. Rules the player reads
- One life. No retries.
- Watch the wind-up, defend, then strike.
- Swinging early gets you hit.
- Clear the chapter, then pass the headset.
- Lowest on the leaderboard washes up for a week.
- Players stay inside the clear floor. Watchers stay well outside it, out of sword reach.

## 5. Scoring
- First: chapters cleared.
- Tie: damage dealt in the chapter where you died.
- Still tied: less total fighting time ranks higher.
- If two finish all five chapters, less total time wins.

## 6. What happens at the end
- The leaderboard ranks all five and the bottom name is announced as the week's washer-up.
- The game does not send texts or manage a chore rota. Screenshot or photograph the board and post it in your flat chat.

## 7. Playtest questions
1. Does anyone clear chapter 1 without understanding why they were hit? If so, make wind-ups clearer.
2. Do most good players die around chapters 3 or 4? That is the target.
3. Has anyone beaten the boss on a first run? If so, make it harder.
4. Do the watchers stay interested for a whole 3 min turn?
5. Is 3.5 x 4 m enough for full swings with no near misses with furniture or people?
6. Does the ranking feel fair, or does going first or last help too much after watching others?

Said to the creator: I've planned five one-life chapters, ending on the big boss, with up to 3 minutes per turn. You take turns one chapter at a time, each on your own copy, and a death ends your run. The game can't text anyone or run a chore rota, so photograph the leaderboard and post it in your flat chat. Keep watchers well out of sword reach.

## Build plan

# Build plan: Last One Standing

1. **Genre and platform:** "battle", Quest mixed reality, one player at a time, each flatmate on their own copy. Five copies of the same build with identical settings and no random variation in attack order, so the ranking is fair. All five share one headset, so each copy must keep its own progress between turns.
2. **Play space:** fight staged within a 3.0 x 3.5 m zone centred on the 3.5 x 4 m floor, leaving a 0.25 m margin on every side. Boss and enemies face the player from one fixed direction. No attack should require stepping more than 1 m from the centre. Watchers stand outside the 3.5 x 4 m floor, beyond sword reach.
3. **Units:** 5 chapters, 1 per turn, with a 180 s turn limit and no overall time limit. 0 hazard circles. 1 life per round, no retries or checkpoints. Death or timeout ends that player's run.
4. **Tuning targets** (starting values, adjust in playtest; wind-up is the visible warning before a hit, opening is the window to strike):

| Chapter | Wind-up | Opening | Feints | Hits to kill player | Clean strikes to clear |
|---|---|---|---|---|---|
| 1 The Door | 1.0 s | 1.5 s | 0% | 3 | 8 |
| 2 The Hall | 0.8 s | 1.1 s | 0% | 3 | 10 |
| 3 The Stairs | 0.7 s | 1.0 s | 30% | 3 | 12 |
| 4 The Threshold | 0.65 s | 0.8 s | 30% | 2 | 12 |
| 5 The Last One Standing | 0.7 s | 0.9 s | 25% | 2 | 18 |

5. **Combat rules:** read the wind-up, defend, then strike. Swinging during a feint gets the player hit. "One life" means one health bar per chapter, with the hit counts above; health refills at the start of each chapter.
6. **Boss:** the tool's fixed boss, used only in chapter 5. Show it for 4 s before its first attack, with the turn timer not yet running.
7. **On-screen text:** chapter title for 3 s at the start of each chapter. Rules before the first turn: "One life. No retries." / "Watch the wind-up, defend, then strike." / "Swinging early gets you hit." / "Clear the chapter, then pass the headset." / "Lowest on the leaderboard washes up for a week." On death or timeout, show "YOU ARE OUT" for 4 s. On a clear, show "PASS THE HEADSET".
8. **Leaderboard:** 5 named entries. Rank by (a) chapters cleared, highest first; (b) damage dealt in the chapter where the run ended, highest first; (c) total fighting time, lowest first. Players who clear all 5 rank by lowest total time. Fighting time excludes title cards, the boss reveal and headset swaps.
9. **End of round:** once all 5 runs have ended, show the ranked board and name the bottom player as the week's washer-up. No texts or chore rota; the flat screenshots or photographs the board.
10. **Playtest checks:** players can say why they were hit in chapter 1; most good players fall in chapters 3 or 4; nobody beats the boss first time; watchers stay interested for 3 min; no near misses with furniture or people; playing order does not feel unfair.

Said to the creator: Your build plan is ready: five chapters, one life, 3 minutes a turn, and the big boss saved for last. The wind-up and hit numbers are starting guesses meant to be hard, so do a practice run and tune them before dishes are on the line (ideally with someone who isn't competing). The game won't text anyone, so screenshot the leaderboard for the flat chat. Keep watchers off the cleared floor.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":180,"players_at_once":1}
