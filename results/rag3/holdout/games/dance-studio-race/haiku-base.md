## Options

### 1. Stopwatch Route
- **Genre:** runner
- **Pitch:** Six checkpoints zigzag across the 10 x 10 m studio, with hazard circles beside the 1.2 m lane. Each dancer walks alone against the clock from the start to the portal.
- **Core loop:** Walk to the next checkpoint in order, weave around red hazard circles (a hit sends you back a few steps), reach the portal, and post your time to the leaderboard. Turns rotate across the four headsets.
- **Why it fits:** Turn-based timed runs with a fastest-time leaderboard match the creator's rule and the safety limit for one walker at a time on this floor. The clock and hazards supply the pressure.

### 2. Sword Circuit
- **Genre:** battle
- **Pitch:** Three chapters of grunts and shields walk in from the edges of the floor. The right controller is the sword, and a player clears each chapter by fighting through to the boss.
- **Core loop:** Swing to hit, step and turn to dodge red danger rings, clear enemies chapter by chapter, then defeat the fixed crowned boss. Score comes from kills and speed, and no clock runs.
- **Why it fits:** It gives a full-body workout with a different feel from walking. It settles whether the group wants to fight, and it fits the 10 x 10 m floor with one swordsman at a time.

### 3. Hold the Floor
- **Genre:** battle
- **Pitch:** Three survival chapters where enemies keep arriving from the edges for a fixed time, and the player must stay on their feet and keep swinging.
- **Core loop:** Each chapter is a 60 second survive goal with a countdown. Dodge rings, swing at arrivals, and reach the boss at the end. The fastest survivor on the board wins.
- **Why it fits:** It sets a timed goal against the untimed clear-and-score option, so the group can compare how it plays when time is the pressure.

Ruled out: tactics (Tactics is played by clicking squares on a board, so it does not get the dancers moving their feet, and on PC the boards use the mouse rather than the keyboard. The creator's wish is a warm-up with movement, which tactics does not give.)

## Pick

**Stopwatch Route.** The stopwatch runner is the closest fit to the creator's stated rule, fastest time to the portal, and it keeps the walking warm-up they asked for. Turn-based runs are safe on this floor, and four headsets can cycle 24 dancers quickly.

Said to the creator: In this game the player walks. There is no jump, twist, climb or sprint in the runner, so the dance feel comes from weaving between hazard circles while the clock runs. If a walking race is still your game, the Stopwatch Route is the one I picked. The race runs one dancer at a time on the 10 x 10 m floor, not simultaneously, because a shared race at that pace is not safe there. The leaderboard ranks by fastest time to the portal, as you asked. The game plays no music, so the winner's choice of show music happens outside the game.

## Prototype decisions

## 1. Look
- Energetic, flashy music-video palette: hot pink, electric blue and gold light trails on the floor; dark studio walls read as stage dark.
- Player view in mixed reality: the real studio is visible through the headset with only the floor changed. Checkpoints glow as coloured discs on the wooden floor; hazard circles are red.
- No text, logos or interface in any generated art.

## 2. Story beats
- Dancers are rivals running a neon dance-floor course: each checkpoint is a light cue, each hazard a red spotlight pool to step around.
- Checkpoint labels are short story lines (arrival-verb or story style, see decisions) shown for about 2 s on arrival.
- The portal at the end is the finish, lit as the stage exit.

## 3. The flow, with times
- 0:00 Player stands at the start marker inside a 3.9 x 3.9 m cell (four-cell split for four headsets when used).
- 0:00 to about 0:40 Player walks through 6 checkpoints in order, weaving around hazard circles. Each hazard hit sends them back a few steps.
- About 0:40 to 0:50 Final leg to the portal.
- About 0:50 Run ends at the portal; time is posted to the leaderboard.
- Turns rotate across the four headsets; each dancer runs alone against the clock.

## 4. Layout (numbers)
- Route lives inside x -4.4 to 4.4 and z -4.4 to 4.4 metres from centre.
- Six checkpoints zigzag, each 1.8 to 6 m apart in a straight leg; no leg exceeds the 6.22 m cap for three stops in one line.
- Hazards: about 0.6 m radius, placed beside the 1.2 m lane with at least 0.7 m between hazard edge and any stop.
- Stops are kept at least 0.6 m from every floor edge.
- Multi-player: one measured 3.9 x 3.9 m cell per headset, 1 m between cells, 0.6 m clear at the floor edge. Cell borders marked with tape or cones.

## 5. Rules the player reads
- Walk to the checkpoints in order. Each arrival adds 100 points.
- Walk into a red hazard circle: it sends you back a few steps and costs 25 points.
- Reach the portal to finish; your time is posted to the leaderboard.
- You walk; there is no jump, climb or sprint. The hazards and the clock are the pressure.

## 6. Scoring
- 100 per checkpoint reached.
- Minus 25 per hazard hit.
- Bonus at the portal (engine's bonus).
- Leaderboard ranks by fastest time to the portal (creator's rule). The score is shown on arrival but the winner is decided by time.

## 7. What happens at the end
- The run ends at the portal. The time and score are posted.
- The fastest time on the leaderboard wins and picks the music for the end-of-term show.
- Dancers who do not finish: the clock (time_limit_s) is set so a run always has an end; assumed value below.

## 8. Playtest questions
- Do the checkpoint labels read as story, and is the 2 s label long enough to read while moving?
- Is the 0.7 m gap between hazards and stops enough to weave without bumping the next dancer?
- Does a hazard hit feel like a set-back rather than a stop, so the dancers keep moving?
- Do the cell borders hold when four dancers walk at once?
- Is a full run under a minute at a steady walk?

Assumed: a time limit of 90 s so a run always ends; this is our choice, not from the brief.

Said to the creator: The dancers walk, they do not jump: no leaps or climbs. The dancing comes from the weave around the red hazard circles, the turns between checkpoints and the clock. Each run is one dancer walking alone from the start to the portal, with a 90 s limit so every run ends; the winner is the fastest time to the portal, as you asked. Hazard hits cost 25 points and send the dancer back a few steps. Four headsets take turns in their own 3.9 x 3.9 m cells.

## Build plan

1. Genre: runner, PC keyboard or Quest 3 mixed reality, play mode race, one walker at a time.
2. Venue: main studio floor 10 m x 10 m, route inside x -4.4 to 4.4 m and z -4.4 to 4.4 m from centre; keep 0.6 m clear at every edge.
3. Start marker at the centre of a 3.9 x 3.9 m cell (one cell per headset when rotating turns, 1 m between cells, cell borders marked with tape or cones).
4. Checkpoints: 6 stops, zigzag across the whole floor using all four quarters, each straight leg 1.8 to 6 m long; no straight line of three stops longer than 6.22 m.
5. Leg to portal: last checkpoint to portal follows the same 1.8 to 6 m spacing; keep the portal clear of the last stop by at least 0.7 m.
6. Hazards: 4 red circles, radius about 0.6 m, each placed beside the 1.2 m lane between stops, never on the start or within 0.7 m of any stop; first hazard after checkpoint 1 or 2.
7. Walking lane 1.2 m wide; the player walks only (no jump, climb or sprint).
8. Scoring: +100 per checkpoint reached, -25 per hazard hit, hit sends player back a few steps, engine portal bonus on finish.
9. Checkpoint labels: short story lines shown about 2 s on arrival, with a short tone; no music or voice.
10. Visuals: hot pink, electric blue and gold light trails and coloured checkpoint discs on the floor, red hazards, dark walls; no text, logos or UI in generated art.
11. Time limit: 90 s per run (assumed by the plan; see said_to_creator).
12. Leaderboard: rank by fastest time to portal; score shown on arrival; time decides the winner.
13. Run ends at the portal (or at 90 s if not finished); post time and score.
14. Verify every distance from coordinates before finalising; run the layout checker.

Said to the creator: The game is a walking course: the player walks to six checkpoints in order and dodges red hazard circles, with no jumping, climbing, fighting or shooting, as the approved prototype states. Assumed: a 90 s limit so every run ends, which you have not confirmed; if you want no cutoff, say so and the run will end only at the portal. The winner is decided by fastest time to the portal, as you asked; the score is shown on arrival but does not decide the winner.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":6,"hazards":4,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking route with hazards in place of jumps, and the player walks: rv-wish-jump-climb; Turn-based timed runs with a leaderboard, one walker at a time: un-conflict-race-in-small-room; Four headsets rotate the 24 dancers, each run short: th-single-headset-short-race; Race is not simultaneous on a 10 x 10 m floor: cs-race-small-room; Indoor steady studio light, default lighting preset: un-default-lighting; Three shapes kept, each differing on genre, goal and time: rv-options-list-more-than-you-keep; Sword combat is grounded in MR with red rings to dodge: gn-keep-mr-sword-combat-grounded-and; Route spacing, stop limits and hazard clearance for the 10 x 10 m floor: none (engine limits: runner spacing and hazard clearance)

**Prototype:** Walking course in place of jumps: the player walks, hazards and clock stand in for leaps.: rv-wish-jump-climb; Checkpoint labels are arrival-verb or story lines, no hand or speech verbs.: st-label-safe-verbs; Neon music-video palette shown through the headset with no text in generated art.: cs-key-art-ui-text; Route kept to x and z of plus or minus 4.4 m, stops 1.8 to 6 m apart, hazards 0.6 m radius with 0.7 m gap.: none; Four headsets take turns, one dancer at a time, compared by time.: th-single-headset-short-race; Four 3.9 x 3.9 m cells with 1 m between and 0.6 m clear at the edge for multi-player racing.: rv-own-cell-per-racer; Run ends at the portal; 90 s time limit added so unfinished runs end.: none

**Build:** Runner course, one walker at a time, rotating turns: th-single-headset-short-race; Time limit 90 s set as one turn length, within engine range: cs-time-limit-range; Six checkpoints spaced 1.8 to 6 m for a large floor: gn-runner-checkpoints-by-size; Route spread across all four quarters, not bunched: cs-route-crowded-corner; First hazard after checkpoint 1 or 2, none on start, 0.7 m gap to stops: cs-hazard-on-spawn; Four hazards of 0.6 m radius beside the 1.2 m lane: Engine limits; Leg to portal follows spacing and counts as a turn if it changes direction: Engine limits; Labels 2 s, tones only, no music or voice: Engine limits
