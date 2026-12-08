## Options

### 1. Pitch Dash: 60-second checkpoint sprint
- **Genre:** runner
- **Pitch:** A keyboard-walked course shaped like the pitch, with checkpoints in order, hazard circles that send you back, and a goal-shaped portal. One go, 60 seconds, checkpoint count is the score.
- **Core loop:** Walk the route with WASD, dodge hazard circles, reach each checkpoint in order, race to the portal before the clock stops.
- **Why it fits:** Matches the creator's pitch directly and suits a fete crowd who want a quick go. The 60 s turn and checkpoint score settle how a winner is read.

### 2. Full-Time Tactics: pitch-board puzzle race
- **Genre:** tactics
- **Pitch:** A knight crosses 6 x 8 boards, capturing targets in order while guards sweep attacked squares on a beat. Each hit adds 5 s; fastest clean clear ranks highest.
- **Core loop:** Click to move, plan lines around guards and tables, clear every board as fast as possible.
- **Why it fits:** Gives a clear time-attack score for a shared leaderboard. It does not use the 60 s turn, so it departs from the brief's round length.

### 3. Cup Final Gauntlet: three-chapter battle
- **Genre:** battle
- **Pitch:** A short sword battle in chapters against grunts and shields, ending with a fixed crowned boss. Score comes from kills, chapters and a speed bonus.
- **Core loop:** Move, aim and strike enemies in fast chapters, build combos, then face the boss.
- **Why it fits:** Delivers the chaotic cup-final feel, but a boss fight cannot be finished in the 60 s turn, so it breaks the creator's round length and the cutoff rule.

## Pick

**Pitch Dash: 60-second checkpoint sprint.** The runner is the only shape that fits the pitch, the 60 s go, and the checkpoint-count score. It keeps the chaotic, fast feel with hazards that send players back.

Said to the creator: The longest runner course takes about 41 s to run cleanly on PC, so a 60 s turn will usually be finished and the cutoff will rarely decide the winner. I suggest either a turn of about 40 s or deciding ties by score; you choose. Ranking will be by checkpoint count at the end of the turn, with the leaderboard at 4pm deciding the signed ball, and every player gets their own entry.

## Prototype decisions

# Pitch Dash: prototype plan

## 1. Look
- Setting: a painted football pitch seen from a player's view at a low angle, with the centre circle, penalty boxes and white lines forming the route. Grass in two greens, lines in white.
- Checkpoints are coloured pennant flags along the touchlines, numbered in order.
- Hazard circles are red-and-black rings on the grass, like sprinkler or divot marks.
- The portal is a large goal frame with a net that ripples when reached.
- Palette: green, white, red, black. Bright daylight suits a fete table.
- No text or UI in any art; the HUD (timer, score, leaderboard) sits outside the playfield.

## 2. Story beats (short, one card)
- 0:00 start card: "Kick-off. Reach every flag, dodge the rings, find the goal."
- Checkpoint labels use arrival verbs only: "Reach flag 2", "Cross the halfway line", "Visit the centre circle", "Find the penalty spot".
- Key moment: the centre circle checkpoint, placed by two thirds of the route, so slow players still meet it.
- Time-out card: "Time's up. You reached checkpoint N. Great effort, have another go."

## 3. Flow (60 s turn, 1 player at once)
- 0:00 start card and first view.
- 0:00-0:08 checkpoint 1 on an easy straight.
- 0:08-0:30 checkpoints 2-4 with the first hazard pairs.
- 0:30-0:40 centre circle checkpoint (key moment).
- 0:40-0:55 checkpoints 6-8 with tighter hazard zig-zags.
- 0:55-1:00 last push; time-out ends the run at 60 s.
- Route: 8 checkpoints plus the portal, spaced 6 m apart, 9 legs total, 54 m route. A clean run takes about 22 s, so a clean run finishes well inside the turn.

## 4. Rules the player reads
- Walk the route with W A S D.
- Reach each flag in order. Stepping in a red ring sends you back to the last flag.
- Finish at the goal portal before the clock stops.
- When time is up, your checkpoint count is your score.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 and a time bonus at the portal.
- Leaderboard decision: the run score decides the winner, as the creator asked.
- Tie-break: if two players share a score, the one who reached the last checkpoint sooner wins.

## 6. What happens at the end
- Portal reached: score, time bonus and leaderboard entry shown.
- Time-out: score shown with the checkpoint count and the kind time-out card.
- Every player gets their own leaderboard entry, even with a shared surname.
- The game-over screen makes restart the main action.

## 7. Playtest questions
- Does a 60 s turn feel fast enough for a fete crowd of 6-year-olds and competitive dads?
- Do hazard rings read clearly on a laptop screen in a bright tent?
- Does the centre circle moment get reached by most players before time-out?
- Is the tie-break clear enough to explain in one sentence at the table?
- Do players restart straight away after a loss?

Said to the creator: This is a runner for PC with the keyboard, walked between checkpoints in order while keeping out of hazard circles; there is no jumping, climbing, fighting or shooting. Your 60 s turn is kept, but a clean run of this course takes about 22 s, so most runs will finish and the cutoff will rarely decide the winner; the score will decide it, as you asked. The engine's score takes 25 points off for every hazard step, so a player who reached further can score lower than one who went slowly; the leaderboard shows this score and I have kept it as the decider. If you would prefer the winner to be the furthest checkpoint, tell me and I will change the tie-break. The course has 8 checkpoints and the portal, within the engine limit of 10.

## Build plan

1. Genre: runner, solo, one player at the keyboard (WASD), PC only. No real floor, no Quest.
2. Route: 8 checkpoints plus the goal portal, 9 legs, each leg 6 m apart, total 54 m. Checkpoints numbered 1 to 8 in order, drawn as coloured pennant flags on the touchlines.
3. Route shape: start at the kick-off, pass the halfway line, put the centre circle checkpoint on leg 5 (about 24 m in, roughly two thirds of the way to the portal's first half; keep it before the last third of the route), then finish at the goal portal.
4. Time: one turn of 60 s, timeLimit 60 s. Keep the creator's 60 s. A clean run is about 22 s, so a clean run finishes; the cutoff governs slow runs only.
5. Hazards: 6 red-and-black rings, radius about 0.8 m. Legs 2 to 4 carry one ring each (easy pairs). Legs 6 to 8 carry tighter zig-zag pairs. No ring on leg 9 (the approach to the portal) so no player is sent back at the finish.
6. Scoring exactly as the engine: +100 per checkpoint, -25 per hazard step, +300 and time bonus at the portal.
7. Ending: portal reached shows score, time bonus and leaderboard entry. Time-out shows score, checkpoint count N and the card 'Time's up. You reached checkpoint N. Great effort, have another go.' Score at time-out counts on the leaderboard.
8. Winner: highest score at 4pm. Tie-break: whoever reached the last checkpoint sooner wins. Every player gets their own entry.
9. Start card: 'Kick-off. Reach every flag, dodge the rings, find the goal.' Checkpoint labels use arrival verbs only (Reach flag 2, Cross the halfway line, Visit the centre circle, Find the penalty spot). Labels show about 2 s.
10. Rules shown to the player (3 to 5 lines): Walk the route with W A S D. Reach each flag in order. Red rings send you back to the last flag. Finish at the goal before the clock stops. When time is up, your checkpoint count is your score.
11. Art: painted pitch from low player view, green and white, red-black rings, goal frame with a rippling net at the portal. No text in art; HUD (timer, score, leaderboard) outside the playfield.
12. No music, voice or player sound; only short built-in tones on checkpoint arrival and finish.
13. Play mode: solo, one player at a time, restart is the main action on the game-over screen.
14. Playtest notes to log: 60 s pace for 6-year-olds and dads, ring readability in a bright tent, centre circle reached before time-out, tie-break explainable in one sentence, restart rate after loss.

Said to the creator: This runs as a PC game with keyboard controls, so the fete laptop works, but it cannot use a real floor. The 60 s turn is kept as you set it. A clean run takes about 22 s, so the time limit will rarely decide a go; the score will mostly come from checkpoints and hazard steps. If you want the cutoff to matter more, a turn of about 40 s or a score-only decision are both possible, but that is your call. The winner is the highest score at 4pm, with a tie-break on who reached the last checkpoint sooner.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":8,"hazards":6,"time_limit_s":60,"turn_limit_s":60,"players_at_once":1}

**Options:** Runner chosen as the pitch-shaped checkpoint dash with hazards and portal: [cs-pc-gamers]; Consider tactics as a time-attack alternative with shared leaderboard: [gn-turn-taking-tactics-time-trial]; Battle option kept as a breaking-assumption alternative, not picked: [th-reuse-one-core-challenge-across-three]; Hard-stop one-minute round with visible timer and published scoring rule: [th-sixty-second-party-round]; Tactics time attack framed as beat your best, no global leaderboard promise: [gn-tactics-solo-time-attack]; Runner course length and turn length set from the 41 s clean-run limit: runner on PC: no real floor limit; Boss fight kept out of the 60 s round because it cannot finish in time: battle: no game time limit; boss at least 12 s of clean hits; Tactics beat and guard counts kept within engine ranges: tactics engine limits

**Prototype:** Keep the 60 s turn and checkpoint-based time-out ending with a kind time-out card: rv-race-not-finished; Place the key centre circle moment by two thirds of the route: rv-race-not-finished; Score decides the winner with a named tie-break, and the 60 s turn kept because a clean run finishes inside it: rv-furthest-at-cutoff; Checkpoint labels use arrival verbs only (reach, cross, visit, find): st-label-safe-verbs; Key art described as one frame with no text, logos or UI: cs-key-art-ui-text; HUD timer, score and leaderboard placed outside the playfield; restart as the primary game-over action: pt-fast-competitive-hud-and-retry-loop; Route of 8 checkpoints within the 4 to 10 engine limit, hazards 0.8 m radius, 2.5 to 9 m spacing: Engine limits: runner on PC; Walk-only controls with no jump, climb or branching; no music or voice relied on: Engine limits: runner; Solo play, one player at once, as the creator chose: none; Pitch-themed look with painted lines and goal portal: none

**Build:** Time limit 60 s, timeLimit kept at the creator's turn length: cs-time-limit-range; Score at time-out counts; centre circle on leg 5, before the last third; kind time-out card: rv-race-not-finished; Tie-break by time at last checkpoint; cutoff does not decide the winner for a clean run: rv-furthest-at-cutoff; Scoring fixed at +100, -25, +300 and time bonus; 3 to 5 rules: gn-runner-scoring; Six hazards for 8 checkpoints, easy pairs early, tighter zig-zags later, none on the final approach to the portal: gn-runner-hazard-count; Route of 8 checkpoints, 6 m spacing, 54 m route inside the 2.5 to 9 m and 4 to 10 checkpoint limits: none; Walk-only movement, arrival labels for about 2 s, no sound beyond tones: none
