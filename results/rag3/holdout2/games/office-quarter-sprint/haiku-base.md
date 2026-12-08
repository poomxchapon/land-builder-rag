## Options

### 1. Department Dash: Solo Time Trial
- **Genre:** runner
- **Pitch:** Each department sends one person at a time through a walking course of 6 checkpoints named after the company's depots, dodging hazard circles that send them back, to a finish portal. Everyone runs their own copy of the same course, and the fastest time per person goes on the leaderboard.
- **Core loop:** Walk to the next depot checkpoint, read the route, step around hazard circles that send you back, reach the portal. Times are logged and departments are averaged.
- **Why it fits:** A runner on PC with keyboard matches the canteen screen and the 90 s turn. The course is short enough that a clean run finishes well inside the turn, so the leaderboard ranks times rather than cutoffs. Settles 'competitive' as a timed run and the department average as a leaderboard result.

### 2. Depot Boss Rush: Sword Chapters
- **Genre:** battle
- **Pitch:** Departments send a player through three short chapters of grunts and shields, then a crowned boss who crashes into the finish. Kills and speed score the run.
- **Core loop:** Fight through enemies with W A S D and sword combos, clear the chapter goal, then face the boss.
- **Why it fits:** Gives the loud, laughable boss moment the creator wants. However, the boss needs at least 12 s of clean hits, a 90 s turn is tight for a full run, and turns rely on one player at the controls, so most of the party only watches. Settles 'fun' as spectacle rather than fastest time.

### 3. Tactics Board Relay
- **Genre:** tactics
- **Pitch:** Players clear the same 3 to 4 chess-piece boards in order, avoiding guards that move on a beat, with a clock that adds 5 s per hit. The leaderboard ranks boards cleared, then time.
- **Core loop:** Click squares with the mouse to capture targets in order, avoid guard sweeps, clear the board, move to the next.
- **Why it fits:** Everyone gets identical boards, so results compare fairly, but mouse play and chess-style thinking suit fewer of the non-gamers in a canteen crowd. Settles 'competitive' as boards cleared rather than time alone; it shows a different way of ranking from the runner.

Ruled out: none (No genre is ruled out by the brief; the online race and shared floor are not available because play is one device in turns, and that is stated below.)

## Pick

**Department Dash: Solo Time Trial.** The runner is the creator's own pitch, fits the keyboard PC and the 90 s turn, and gives a clean timed leaderboard that departments can average. It keeps the main wish (checkpoints named after depots, hazards that knock you back, finish portal) intact.

Said to the creator: Each player's turn is 90 s as you asked, but a runner course takes about 41 s at most to finish cleanly, so the time limit will rarely decide and the winner will be decided by finish time. If you want the clock to matter, a turn of about 40 s would do it; this is your choice. Ranking uses fastest times per person averaged per department, as you asked. Players take turns on one device, so the four-racers-on-screen idea is not available: results are compared after each turn. Watchers can cheer and see the leaderboard on the big screen.

## Prototype decisions

# Department Dash: Solo Time Trial - Prototype

## 1. Look
- Setting: a clean indoor course on the canteen screen, bright daylight palette with one colour per depot zone so walkers can read the route at a glance.
- Player: one simple avatar seen from behind and slightly above, easy to tell apart from the others on screen.
- Hazards: flat coloured circles on the floor, clearly different from the path.
- HUD: timer and live score above the playfield, control hints below it.
- Key art prompt (for marketing only, no in-game text): one frame of real play, a single player walking a bright course toward a glowing portal, a visible hazard circle ahead, no text, logos or interface.

## 2. Story beats
- 0:00 Title card: short line about the depot network and the race to the portal.
- Checkpoint labels are depot names with an arrival verb, e.g. "Reach the North Depot", "Enter the Harbour Depot", "Cross the Central Depot".
- Around checkpoint 4 (two-thirds of the route) a light, friendly line about the depots' rivalry, so slow players still meet the best moment.
- Last card at the portal: a score summary and a kind line if the run was cut off.

## 3. Flow with times (one 90 s attempt)
- 0:00 Start card: rules and controls shown, one large start action.
- 0:05 Checkpoint 1, open straight.
- 0:20 Checkpoint 2 with the first hazard pair.
- 0:40 Checkpoint 3.
- 0:55 Checkpoint 4, the best view, with the story line.
- 1:10 Checkpoint 5, tight hazard zig-zag.
- 1:25 Checkpoint 6, last checkpoint.
- Portal reached, or time-out at 1:30 s.
- 1:30 Result screen: time or checkpoints reached, score, leaderboard entry, then restart as the main action.

Course: 6 checkpoints, spaced 6 to 8 m apart, a clean run takes about 20 to 25 s, well inside the 90 s turn.

## 4. Rules the player reads
- Walk to each depot checkpoint in order, keep out of the hazard circles.
- Each hazard hit sends you back and costs points.
- Reach the portal to finish.
- The 90 s limit is a hard stop: when it hits zero, your run ends and the next person steps up.
- If you time out, your score at that moment counts and shows on the leaderboard.
- Controls: keyboard only.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 at the finish, plus a time bonus for a fast finish.
- Department average is computed from each person's best run.
- Tie-break: the faster time to the last checkpoint reached wins; if still tied, the fewer hazard steps wins.
- The winner of a cut-off run is decided by the score, not by checkpoints reached alone, so the rule is one thing only.

## 6. What happens at the end
- Finished runs: score and time shown, portal fanfare tone.
- Cut-off runs: score at time-out shown with a kind line such as "You got further than most of the depots today. Next time, the portal is closer."
- The helper walks the next person up.

## 7. Playtest questions
- Does a first-timer reach checkpoint 4 within 70 s?
- Do hazard circles feel fair from walking speed on the canteen screen?
- Is the time bonus noticed and does it change behaviour?
- Do departments compete visibly, and does the average feel fair to smaller teams?
- Does the restart action get pressed straight away?

## Plan numbers
- Units: 6 checkpoints (plus the portal).
- Hazards: 6 circles.
- Time limit: 90 s.
- Turn limit: 90 s.
- Players at once: 1.

Said to the creator: This is a walking course where the player moves between ordered depot checkpoints and keeps out of hazard circles, with no jumping, climbing, fighting or shooting. The 90 s turn will almost always be finished, because a clean run of this course takes about 20 to 25 s, so the cutoff will rarely decide the winner; a turn of about 40 s, or deciding by score, would keep the cutoff meaningful, but the 90 s stays in the plan unless you change it. The engine scores +100 per checkpoint, -25 per hazard step and +300 plus a time bonus at the finish; a cut-off run is ranked by that score, which may differ from the checkpoints reached. Play is one player at a time on one device, with results compared after each turn.

## Build plan

1. Genre: runner, PC keyboard, one player at the controls, players take turns (race mode, results compared after each turn).
2. Route: 6 depot checkpoints in order plus the finish portal, so units = 6 checkpoints, spaced 6 to 8 m apart (within the 2.5 to 9 m engine range), with the same spacing from start to first checkpoint and from last checkpoint to portal.
3. Hazards: 6 flat coloured circles on the floor, radius about 0.8 m, placed as a pair near checkpoint 2, a tight zig-zag between checkpoints 4 and 5, and single circles elsewhere. Use one hazard slalom on the longest leg only, with 2 or 3 alternating circles offset left and right of the straight line, never on the leg just before the portal.
4. Player controls: walk only (no jump, climb, sprint), keyboard, speed 2.4 m/s. Hazard hit sends the player back to the last checkpoint reached.
5. Time limit: 90 s per turn (timeLimit 90, set as the turn length). Walking course, so a time limit is allowed. Expect a clean run of about 20 to 25 s for this route, so a 90 s cutoff will rarely decide the winner; keep the creator's 90 s.
6. Scoring exactly as engine: +100 per checkpoint reached, -25 per hazard hit, +300 at the portal plus a time bonus for a fast finish.
7. Winner rule: fastest finished time per person goes on the leaderboard; department average uses each person's best run. Tie-break: faster time to last checkpoint reached, then fewer hazard steps.
8. Cut-off rule: when the 90 s turn ends, the score at that moment counts and shows on the leaderboard. Winner of a cut-off run is decided by score, not checkpoints reached alone.
9. Story beats: title card on depot network and portal race; checkpoint labels 'Reach the North Depot', 'Enter the Harbour Depot', 'Cross the Central Depot' and similar with arrival verbs; rivalry line at checkpoint 4 (about two-thirds of route, before last third); final card shows score and time, or on time-out a kind line such as 'You got further than most of the depots today. Next time, the portal is closer.'
10. Start card: rules and controls, one large start action. Result card: time or checkpoints reached, score, leaderboard entry, restart as main action.
11. Visual: bright daylight indoor course, one colour per depot zone, one simple avatar seen from behind and slightly above, hazard circles clearly different from the path, HUD with timer and score above playfield and control hints below.
12. Audio: only short built-in tones (checkpoint tone, portal fanfare tone); no music or voice.
13. Rules card for player (3 to 5 short lines): walk to depots in order; red circles send you back and cost 25 points; reach the portal to finish; 90 s is a hard stop and your score at that moment counts.
14. Leaderboard: per person best run, department average, live leaderboard not shared across devices.
15. Playtest checks to build in: checkpoint 4 reached within 70 s by a first-timer, hazard fairness at walking speed, whether time bonus changes behaviour, whether restart is pressed immediately.

Said to the creator: Built as a PC keyboard runner with 6 depot checkpoints and 6 hazard circles, one player at a time on the shared screen. A clean run of this route takes about 20 to 25 s, so the 90 s turn will rarely cut anyone off; I kept your 90 s, and the cut-off line still shows for slow players. If you want the turn to decide more often, a turn of about 40 s is the most the longest route allows, or the score can decide the winner. Scoring and the department average follow your brief as written.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":6,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Runner genre with keyboard on PC for the canteen screen: [cs-pc-gamers]; Timed run and leaderboard for competition: [un-word-competitive]; Turns on one device, no simultaneous racing: [rv-wish-play-together]; Spectators cheer and see the finish and board: [th-mda-fellowship]; Short fair race rounds with same course for everyone: [th-keep-versus-rounds-short-symmetric-and]; Three options chosen from more than three shapes, differing on genre and time: [rv-options-list-more-than-you-keep]; Runner course length and 90 s turn check against the engine limit: limit: runner on PC; No fitness tracking in the HUD: [pu-fit-tracking-wish]; Battle boss timing noted as at least 12 s of clean hits: limit: battle

**Prototype:** Walking course of 6 checkpoints with hazard circles, portal finish, 90 s turn: gn-redirect-territory-shooter-wishes; Kind time-out line, score at cutoff counts, best moment placed at checkpoint 4 (about two-thirds): rv-race-not-finished; Score decides a cut-off run, tie-break named: rv-furthest-at-cutoff; Key art prompt is one frame, English, ends with no text, logos or UI: cs-key-art-ui-text; Checkpoint labels use arrival verbs (reach, enter, cross): st-label-safe-verbs; Single player at a time, one device, results compared after turns: pt-fast-competitive-hud-and-retry-loop; Timer and score above playfield, controls below, restart as main action: pt-fast-competitive-hud-and-retry-loop; Short course of 6 checkpoints and about 20 s between checkpoints: pt-flow-runner-2min; Keyboard-only controls and walking speed limits (2.4 m/s), 90 s turn kept but noted as usually finished: none

**Build:** Keep 90 s turn with walking course, time limit set to the turn length: cs-time-limit-range; Cut-off run counts its score at time-out, kind line on last card, rivalry line before last third of route: rv-race-not-finished; Explain that 90 s cutoff rarely decides and offer a shorter turn or score decides: rv-furthest-at-cutoff; Scoring fixed at +100, -25, +300 with time bonus; rules card limited to 4 short lines: gn-runner-scoring; One hazard slalom on the longest leg, not before the portal: gn-runner-hazard-slalom; Route spacing 6 to 8 m, 6 checkpoints, 6 hazards, walk only, 2.4 m/s, no audio beyond tones: none
