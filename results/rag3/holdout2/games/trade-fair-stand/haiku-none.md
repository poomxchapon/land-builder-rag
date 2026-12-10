## Options

### 1. Sprint Checkpoints
- **Genre:** runner
- **Pitch:** Visitors wear a Quest headset and sprint between ordered checkpoints on the 3x3 m carpeted sample floor, dodging hazard circles that send them back, finishing at a portal bearing the company logo. Sixty seconds per go.
- **Core loop:** Start, sprint to next checkpoint, dodge hazard circle (sent back on hit), reach portal before timer ends, then enter name for leaderboard.
- **Why it fits:** Runner matches real-floor mixed reality movement natively, fits a 3x3 m space, and the 60-second timed run gives the fast thrill and leaderboard hook the stand needs.

### 2. Chapter Sword Duel
- **Genre:** battle
- **Pitch:** Visitors fight one fixed boss across chapters with a sword in mixed reality.
- **Core loop:** Swing, block, dodge boss attacks, progress chapters.
- **Why it fits:** Requires room for sword swings and a longer session, which conflicts with a 60-second limit and a small crowded stand.

### 3. Beat Guard Puzzle
- **Genre:** tactics
- **Pitch:** Visitors solve a chess-piece puzzle on a 6x8 board while guards move on a beat.
- **Core loop:** Plan moves, watch guard beats, reach goal.
- **Why it fits:** Board puzzles rely on thinking time and a seated or static play style, which does not give the quick physical thrill sought at a trade fair.

### 4. 
- **Genre:** 
- **Pitch:** 
- **Core loop:** 
- **Why it fits:** 

Ruled out: battle (Sword swings need more space and the fixed chapter structure does not fit a 60-second visitor go.); tactics (Puzzle-style play is slow and cerebral, missing the quick thrill and crowd appeal.)

## Pick

**Sprint Checkpoints.** Runner is the only option that uses real walking on the 3x3 m floor, suits a 60-second strict limit, produces a clear fastest-time leaderboard for the drone prize, and delivers a memorable logo moment at the portal.

Said to the creator: Collecting visitors' emails in the game may require explicit consent and compliance with data protection rules (such as GDPR if applicable). Add an opt-in checkbox and a privacy notice before asking for names or emails. Also check that a 3x3 m floor leaves safe clearance for players to move, and that hazard circles are placed so no one must run into walls or other stand fixtures.

## Prototype decisions

# Sprint Checkpoints: Prototype Decisions

1. **Look**: A 3x3 m carpeted sample floor, rendered in mixed reality. Checkpoints are glowing floor discs in the brand's accent colour. Hazard circles are dark red rings that pulse slowly. The finish portal is a standing arch bearing the company logo, placed at the far edge of the floor.

2. **Story beats**: None beyond the premise. A short voiced line on start ("Sixty seconds. Go.") and a logo flourish on the portal when reached. No narrative text during the run.

3. **The flow, with times**:
   - 0.0 s: Countdown of 3 seconds, then the timer starts at 60 s.
   - 3 s to about 55 s: Player sprints through checkpoints in fixed order (CP1 to CP4), then to the portal.
   - Any hazard hit: player is sent back to the last checkpoint reached, with a 1 s stumble freeze and a 2 s visual reset. Timer keeps running.
   - At the portal: run ends, time recorded.
   - At 60 s: if the portal is not reached, run ends as a miss.
   - After run: name entry screen (about 20 s), then leaderboard display (about 10 s), then the next visitor.

4. **Rules the player reads**: Three short lines on the start card: "Hit the glowing discs in order." "Red rings send you back." "Reach the logo arch before time runs out." Nothing else is required.

5. **Scoring**: Score is the finish time in seconds, to two decimals. Lower is better. Missed runs are not ranked. Ties are broken by earlier finish timestamp.

6. **What happens at the end**: On finish, show the time and rank. Ask for name, and ask for email only as an optional, separately consented field with a clear statement of use. Do not require email to play or appear on the leaderboard. Daily top time is announced for the drone prize.

7. **Playtest questions**:
   - Can an adult in a suit complete a run without tripping on the carpet edge?
   - Is the hazard spacing fair at 3x3 m, with about 6 hazards?
   - Do three checkpoints plus a portal take 20 to 40 s for a first-time player?
   - Do players understand the send-back rule from the start card alone?
   - Does the leaderboard prompt return visitors for a second go?
   - Is email consent clear and optional enough to meet local data rules?

**Plan numbers**: 4 checkpoints (including the portal as final stage), 6 hazards, a 60 s time limit, no turn limit, one player at a time.

Said to the creator: Prototype plan is set for a 60-second runner on the 3x3 m floor: 4 ordered stages ending at the logo portal, 6 hazard circles that send the player back to the last checkpoint, one player at a time. Email collection is kept optional and separately consented, so the game doesn't depend on it. Please check the consent wording against the data rules that apply at your trade fair before go-live.

## Build plan

1. Genre: runner. Platform: Quest mixed reality, PC keyboard fallback.
2. Play area: 3 m x 3 m carpeted floor, rendered in mixed reality.
3. Units: 4 (CP1, CP2, CP3, portal as final stage).
4. Hazards: 6 dark red pulsing rings, spaced fairly across the 3 m x 3 m area.
5. Checkpoints: glowing floor discs in the brand accent colour, hit in fixed order CP1 to CP4.
6. Portal: standing arch at the far edge, bearing the company logo; logo flourish on reach.
7. Time limit: 60 s per run, no turn limit.
8. Players at once: 1.
9. Start sequence: 3 s countdown, then timer starts at 60 s; voiced line "Sixty seconds. Go."
10. Start card text (exactly three lines): "Hit the glowing discs in order." / "Red rings send you back." / "Reach the logo arch before time runs out."
11. Hazard hit: 1 s stumble freeze, 2 s visual reset, return to last checkpoint reached. Timer keeps running.
12. Portal reached: run ends, time recorded to two decimals.
13. Timeout at 60 s without portal: run ends as a miss, not ranked.
14. Scoring: finish time in seconds, lower is better. Ties broken by earlier finish timestamp.
15. Post-run: show time and rank (about 5 s), name entry (about 20 s), leaderboard display (about 10 s), then next visitor.
16. Email: optional separate field on the name screen with clear statement of use; never required to play or to appear on leaderboard.
17. Daily top time announced for drone prize.
18. No narrative text during the run.
19. Playtest checks: carpet-edge trip safety for adults in suits; hazard fairness at 3 m x 3 m; first-run duration 20 to 40 s; send-back rule understood from start card; leaderboard drives return visits; email consent clear and optional.

Said to the creator: The build plan is ready: 4 units, 6 hazards, a 60-second limit, one player at a time, with the start card, scoring, and post-run flow set as approved. Email is an optional, separately consented field that never blocks play or the leaderboard. Please confirm the local data rules for collecting emails at the trade fair before launch.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":6,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}
