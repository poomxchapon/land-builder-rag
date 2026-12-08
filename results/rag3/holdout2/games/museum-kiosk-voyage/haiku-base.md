## Options

### 1. Harbour Log Runner
- **Genre:** runner
- **Pitch:** A walking route on PC from port to port, each checkpoint a labelled harbour stop from the 1840s voyage, ending at the glowing harbour gate. Storm hazards push the sailor back to the last port.
- **Core loop:** Walk with WASD toward the next labelled port, dodge storm hazard circles, reach the next checkpoint for points, and finish at the gate before the 3-minute play ends.
- **Why it fits:** A kiosk with a keyboard and families with children aged 7 to 14 suits a simple walk. Ordered checkpoints match the voyage order. Labels and a best time of the day fit the watch-over-the-shoulder setting. A runner course is at most about 41 s, so the 180 s play is a set length rather than a cutoff.

### 2. Storm Sail Battle
- **Genre:** battle
- **Pitch:** A sword battle in chapters on a ship-and-harbour theme, with grunt sailors, then shields, ending in one fixed crowned boss at the harbour gate.
- **Core loop:** Clear enemies in each chapter with the sword, moving with WASD and aiming with the mouse, then face the boss at the end.
- **Why it fits:** Battle gives strong action and danger, but it is more intense than the calm historical feel the brief asks for, and the sword combat may suit older players more than the families who will watch.

### 3. Port Map Puzzle
- **Genre:** tactics
- **Pitch:** Chess-piece boards of 6 x 8 squares where a knight captures targets in order while guards move on a beat, each board a port of the voyage.
- **Core loop:** Click squares to plan a path that captures the targets in order while avoiding the guards, moving to the next port board.
- **Why it fits:** Tactics suits the puzzle feel and gives the same boards to every player for comparing times, but clicking squares is slower to follow for a watching family and is less about the sea voyage.

Ruled out: custom (The engine builds only runner, battle and tactics, so a custom game cannot be made.)

## Pick

**Harbour Log Runner.** The creator asked for sailing port to port in voyage order with storms pushing the player back and a glowing harbour gate at the end. Only the runner gives a walked route with ordered checkpoints and hazard circles that match that wish. It also fits a keyboard kiosk, 7 to 14 year olds and a short 3-minute play. The runner's time limit cannot decide the result on PC, so the best time of the day will be the real measure.

Said to the creator: The game is a PC runner, so a full course takes about 41 s at most, and the 180 s play will usually end when the portal is reached, not by the clock. I can offer a turn of at most about 40 s instead, or decide the winner by score. The creator's rule is a best time of the day, and I will keep that as the ranking unless you tell me otherwise. Storm sounds cannot be used, since all sound is short tones and there is no music or voice.

## Prototype decisions

# Harbour Log Runner: prototype plan

## 1. Look
- Walking-height camera on PC, looking along the route toward the glowing harbour gate at the far end, framed by 1840s harbour scenery (wooden quays, masts, lanterns).
- Palette: warm ochre and brass for the quay, deep blue-grey for the sea and storm, a single bright gold glow at the portal.
- One leading path from bottom of screen to the gate. One checkpoint marker close and one red hazard circle visible at a time, no more.
- Noon light at the start, evening light as the route nears the gate.

## 2. Story beats
- Intro card (about 0:00-0:15): "Harbour Log, 1840s. Sail from port to port in the order of the voyage. Storms will push you back to the last harbour."
- Checkpoint labels are short lines of memory or story, shown about 2 s on arrival. They name no action the player must perform, e.g. "The first harbour of the voyage.", "Fresh water taken on at this quay.", "The log was kept by lamplight here."
- Final card at the gate: "The voyage is logged. Welcome home."

## 3. Flow (180 s, one go)
- 0:00-0:15 intro card and first view.
- 0:15-1:00 act 1: checkpoints 1-3, easy straight path, first hazard pair near checkpoint 3.
- 1:00-1:50 act 2: checkpoints 4-6, hazard pairs and one tight zig-zag. A calm stretch with no hazards sits between checkpoints 5 and 6 as a breather.
- 1:50-2:40 act 3: checkpoints 7-8, densest hazards, the key moment (the storm front) placed by two thirds of the route.
- 2:40-3:00 final leg to the portal, then score and best time.
- Route: 9 legs of 8 m each (checkpoints 1-8 plus the portal), about 27 s for a clean run, well inside the 180 s turn.

## 4. Rules the player reads
- "Walk with W A S D toward the next labelled harbour."
- "Reach each harbour in order to score 100 points."
- "Storm circles push you back: each hit costs 25 points."
- "Reach the harbour gate before time runs out. The score you reached counts when time runs out."
- No jump, climb, sprint or choice of routes.

## 5. Scoring
- +100 per checkpoint reached, -25 per hazard step, +300 and a time bonus at the gate.
- Best time of the day is shown on the kiosk board, as the creator asked. Ties on best time are broken by the higher score.

## 6. What happens at the end
- Reaching the gate: gate glow, score, time bonus, best time of the day.
- Time-out: kind line "The voyage is not finished today. Every harbour you reached is logged." then score and the best time of the day.
- A helper walks slow players out of the route when the time-out card shows.

## 7. Playtest questions
- Do children aged 7 to 14 read the labels within the 2 s window?
- Does the storm feel dangerous without frustrating first-timers?
- Does a time-out feel like a fair ending, not a failure?
- Is the key moment seen by slower players before the last third?
- Do families watching over the shoulder understand the score and best time at a glance?

Said to the creator: The brief asks for a sailing voyage with storms, but this option is a walk: the player walks between checkpoints in order and steers around storm circles, with no sailing, jumping or fighting. The 180 s limit is kept as you asked, but a clean run of this route takes about 27 s, so the time limit will rarely decide the result. If you want the cutoff to matter, a turn of about 40 s or a winner decided by score are options; only you can change the number. The engine scores +100 per checkpoint, -25 per hazard step and a bonus at the gate, and the best time of the day shown on the board is decided by the faster time, with the score breaking ties.

## Build plan

1. Genre: runner, PC keyboard (WASD). No real floor, no jump, climb, sprint or route choice.
2. Route: 8 checkpoints plus the portal, 9 legs of 8 m each (within the 2.5 to 9 m engine spacing), total 72 m. Clean run about 30 s at 2.4 m/s.
3. Checkpoint labels: short memory lines from the approved plan, shown about 2 s on arrival, one per checkpoint, in voyage order: harbour 1 to 8, with the gate as the final stop.
4. Hazards: six red storm circles, about 0.8 m radius, placed in pairs: first pair just after checkpoint 3, densest group in act 3 with the key storm front placed by about two thirds of the route (after checkpoint 5, before checkpoint 7). One tight zig-zag in act 2. A hazard-free breather between checkpoints 5 and 6. Only one checkpoint marker and one hazard circle visible at a time.
5. Hazard hit: push the player back to the last reached checkpoint (or start), costs 25 points per hit.
6. Score: +100 per checkpoint reached in order, -25 per hazard hit, +300 and a time bonus at the portal.
7. Time limit: 180 s, the creator's session length, set as game.timeLimit = 180 (within 10% of the brief). Clean run is about 30 s, so the cutoff will usually not decide. Keep it as the creator asked.
8. Time-out ending: show the kind line "The voyage is not finished today. Every harbour you reached is logged." then the score reached (score at time-out counts) and the best time of the day. A helper walks slow players out of the route when this card shows.
9. Best time of the day: kiosk board, ties broken by higher score.
10. Intro card 0:00 to 0:15, then start. Final card at the gate: "The voyage is logged. Welcome home."
11. Lighting: noon at start, evening as the route nears the portal. Palette: ochre and brass quay, blue-grey sea and storm, single gold glow at the portal.
12. Rules shown to the player (3 to 5 short lines): "Walk with W A S D toward the next labelled harbour." "Reach each harbour in order to score 100 points." "Storm circles push you back: each hit costs 25 points." "Reach the harbour gate before time runs out. The score you reached counts when time runs out."
13. Players: 1 at a time, solo mode. No voice, music or player sound: use built-in short tones only.
14. Do not add collectibles, stars, combos or routes.

Said to the creator: The kiosk walk is built as a single 180 s run on PC with WASD, eight labelled harbours and a gate, with six storm circles that push you back and cost 25 points each. Note: the longest course can be walked cleanly in about 41 s, and this route in about 30 s, so the 180 s limit will usually not cut anyone off and the best time of the day is decided by the time to reach the gate. If you would prefer a shorter turn, a limit of at most about 40 s is possible, or the winner can be decided by score instead; only you choose this. The time-out card keeps the kind wording and the score reached counts.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":9,"hazards":6,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}

**Options:** Genre chosen as runner for a keyboard kiosk and family audience: gn-cross-pc-genres; Ordered labelled checkpoints as a story walk with a route theme: cs-pc-fantasy-story; Harbour and voyage theming with labels and tone-based arrival feedback: cu-pirates; Use a best time of the day rather than a difficulty setting, with a fixed authored ramp: th-flow-no-adaptive-difficulty; Three options chosen to differ on genre and time, with the runner picked for the wonder and story feel: rv-options-list-more-than-you-keep; Route length and 2.4 m/s speed set the cutoff at about 41 s, so the 180 s play is kept but will not decide the result: none; Checkpoint count set between 4 and 10 with spacing 2.5 to 9 m: none

**Prototype:** Walking-height camera looking down the route toward the gate, one checkpoint and one hazard in view: pt-ka-runner-camera; Checkpoint labels are lines of memory and story, not instructions: st-label-safe-verbs; Harbour-stop and voyage framing with noon-to-evening lighting: cu-pirates; Key moment placed by two thirds of the route and a kind time-out line with score counting: rv-race-not-finished; Tie-break and score-or-checkpoint rule stated for best time: rv-furthest-at-cutoff; Acts with a breather stretch and a dense final act: pt-flow-runner-8min; Route kept to 9 legs and 2.5 to 9 m spacing, with clean run time shown: none; Solo play, one player at the controls on PC with keyboard: gn-runner-race-vs-together; Turn length kept at 180 s and offered a 40 s alternative to the creator: none

**Build:** Runner genre on PC with keyboard, no jump or route choice, solo mode: none; Route of 8 checkpoints plus portal at 8 m legs, within 2.5 to 9 m spacing: Engine limits: runner on PC; Score: +100 per checkpoint, -25 per hazard hit, +300 and time bonus at the portal; rules kept to 4 lines: [gn-runner-scoring]; Time limit 180 s matching the 3 min session: [cs-time-limit-range]; Cutoff will usually not decide; best time of day decides, and offered a turn of about 40 s or score-based decision: [rv-furthest-at-cutoff]; Key storm front placed before the last third; kind time-out card and score at time-out counts; helper walks slow players out: [rv-race-not-finished]; Pirate-free, harbour-history labels and noon/evening lighting from the approved plan: [cu-pirates]; Solo mode, no race or shared floor since one player at a time: [gn-runner-race-vs-together]; No voice, music or player sound; short built-in tones only: Engine limits: runner
