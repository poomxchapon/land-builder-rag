## Options

### 1. Sparkle Path Walk
- **Genre:** runner
- **Pitch:** A short, bright hop-and-walk along a glittery tooth-shaped path to a sparkly door, with floss and toothbrush scenery as checkpoints.
- **Core loop:** Walk forward to each checkpoint in order, steer around a few gentle hazard circles that send you back a step, reach the sparkly portal.
- **Why it fits:** Runner on PC with keyboard matches the kiosk; a calm course of 4-5 checkpoints and 0-2 hazards far from the line keeps it low-stakes for ages 4 to 11, and the 180 s turn is a cutoff only in name since a clean run takes about 20-40 s.

### 2. Brush Buddy Tactics Boards
- **Genre:** tactics
- **Pitch:** Three gentle 6 x 8 boards where a toothbrush piece gathers sparkle targets, with a slow guard as the only challenge.
- **Core loop:** Click a square to move the piece, capture the targets in order, avoid the guard that moves on its beat, clear the board.
- **Why it fits:** Tactics is mouse-driven and not a fit for young hands alongside a keyboard kiosk; 0-1 guards with beats at the gentle end of 1.5-3.5 s suits the youngest, and the clock counts every board, so it has no cutoff pressure.

### 3. Dental Quest Battle
- **Genre:** battle
- **Pitch:** A friendly sword quest through a sparkly forest of grunts to a crowned boss.
- **Core loop:** Move with WASD, aim with the mouse, clear grunts chapter by chapter, then face the boss.
- **Why it fits:** Battle with grunts only and no rain would be gentle, but the sword and boss theme sits poorly with a dental waiting room that wants no fighting imagery, and the boss takes at least 12 s of hits, so a battle match runs long and tests the 3 minute wait.

Ruled out: battle (A sword battle with a boss clashes with the calm, no-scary-feeling waiting room brief and runs longer than the creator's 3 minutes.)

## Pick

**Sparkle Path Walk.** Runner is the only shape that gives a short, calm, walk-away game with a clear end at the portal and no fighting theme; it matches the creator's wish for a hop along a path to a sparkly door and a game that can be left at any moment.

Said to the creator: The runner course can finish in about 20 to 40 seconds, so the 180 second turn will usually end with the portal, not the clock; I can shorten the turn to about 40 seconds if you prefer, or keep 180 s. The creator asked that nobody wins or loses by score, and the game gives points for checkpoints and the finish, so I will hide the score from the screen and show only the path and the portal, but the points still exist in the engine and can be reported to you. If nobody presses anything for 30 seconds the game returns to the start screen, as you asked.

## Prototype decisions

# Sparkle Path Walk: prototype

## 1. Look
A bright, pastel dental-clinic world seen from a low walking view. A glittery white path shaped like a tooth runs forward. Toothbrush and floss-ribbon scenery stands along the edges. The sparkly door waits at the far end. Light is warm and even, with no dark corners.

## 2. Story beats
- Start: a friendly line appears on the first view and the path lights up toward the first checkpoint.
- Middle: four to five checkpoints, each shown as a tooth-care item (toothbrush, floss, mint, sparkle). Two gentle hazard circles sit well off the main line so the path stays easy.
- End: the sparkly door opens and a cheerful finish card appears.

## 3. Flow with times (about 3 minutes from start to door)
- 0:00 to 0:10: title card and first view. The path is open and easy.
- 0:10 to 0:50: walk to checkpoint 1 and checkpoint 2 on a straight path.
- 0:50 to 1:20: first hazard pair off the line, then checkpoint 3 with the best view.
- 1:20 to 2:10: calm stretch with no hazards, a rest and a view of the planets-free clinic garden.
- 2:10 to 2:45: checkpoint 4 and one final hazard circle near the line.
- 2:45 to 3:00: sparkly door, portal finish and a cheerful card.
- If no key is pressed for 30 s, the game returns to the start screen.

## 4. Rules the player reads
- Walk to each checkpoint in order with the keys.
- Keep away from the round hazard circles. Touching one sends you back a step.
- Reach the sparkly door to finish.
- There is no time pressure. Finish at your own pace.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 and a time bonus at the door.
- No scores are shown on screen at the end, so siblings are not compared. The score is kept only for the engine.

## 6. What happens at the end
- The player reaches the sparkly door and sees a happy finish card.
- A cutoff at 180 s ends the run with a kind line such as "Your smile is ready for the next visit." The game then returns to the start screen for the next child.
- Parents may watch. Nothing is ranked.

## 7. Checkpoint labels
Use arrival verbs or story lines only, for example: "Reach the first tooth.", "Visit the toothbrush garden.", "Pass the floss bridge.", "Find the sparkle."

## 8. Playtest questions
- Do children under 6 understand the hazard circles without help?
- Is the path clear enough for a first-time child to reach the door in about 3 minutes?
- Does the 30 s idle return feel calm and not abrupt?
- Do parents see the cheerful finish clearly over a shoulder?
- Does the rest stretch at mid-session feel restful?

Said to the creator: This is a walk-and-avoid game, with no jumping, climbing or fighting: players walk to checkpoints in order and keep out of the hazard circles. The engine allows at most 10 checkpoints on a walking course, and a clean run of the longest course takes about 41 s. A 180 s turn is therefore much longer than any run, so the cutoff will not decide anything. I have set the plan to 4 checkpoints and 2 hazards with no run time limit, so the game is calm and easy for little ones. The 180 s is kept for the whole match. If you want the match shorter, a turn of at most about 40 s would work, and only you can make that change. The engine does not show scores on the finish screen, so no sibling is ranked.

## Build plan

1. Genre: runner, PC keyboard, solo, one player at a time.
2. Language: en for all labels; keep it simple, short sentences.
3. Theme: bright pastel dental clinic, glittery white tooth-shaped path, toothbrush and floss-ribbon scenery, warm even lighting with no dark corners.
4. Checkpoints: plan.units = 4. Labels (arrival verbs or story lines): "Reach the first tooth.", "Visit the toothbrush garden.", "Pass the floss bridge.", "Find the sparkle." Space each 2.5 to 9 m apart, first checkpoint and portal also at that spacing.
5. Hazards: plan.hazards = 2 round circles of about 0.8 m radius, placed well off the main line, one pair near the first third, one near the final stretch.
6. Portal: sparkly door at the far end, opens on arrival with a cheerful finish card.
7. Rest stretch: keep the calm middle section free of hazards, with a scenic garden view.
8. Score (engine): +100 per checkpoint, -25 per hazard step, +300 and time bonus at the portal. Keep the score for the engine only; show no scores or rankings on screen at the end.
9. Rules shown to the player (3 to 5 short lines): "Walk to each tooth in order.", "Red circles send you back a step.", "Reach the sparkly door to finish.", "Finish at your own pace."
10. Idle: if no key is pressed for 30 s, return to the start screen gently.
11. Time limit: plan.time_limit_s = null, since this is a kids' relaxed game and no one should be rushed; the 180 s cutoff from the brief is handled as the session cutoff outside the run.
12. Turn limit: plan.turn_limit_s = null (one player at a time, no turn cutoff).
13. Finish card at the time cutoff: kind line such as "Your smile is ready for the next visit." then return to start.
14. Playtest notes: check that under-6s understand hazard circles unaided, and that the finish card reads from a shoulder.

Said to the creator: This is a runner on the PC keyboard, one child at a time, with four checkpoints and two gentle hazard circles off the main line. The route is short enough that a clean run takes well under a minute, so the 180 s session length will not decide anything; the run ends at the sparkly door, and a child who walks away simply leaves it unfinished. Scoring stays hidden from the screen, so siblings are not compared.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose runner as the genre for a short calm walk to a door: th-mda-submission; Keep hazards few and far from the main line, no time limit pressure: th-mda-submission; Keep the kids' route at 4 to 5 checkpoints for ages 4 to 11: pu-edu-age-bands; Keep the runner on PC with keyboard, not MR: pu-edu-age-bands; Tactics option uses 0 to 1 guard with the gentlest beat, as the youngest need: pu-edu-age-bands; Battle option ruled out because its theme clashes with a dental waiting room: none; Runner course length capped by the 99 m longest route and 2.4 m/s speed: none; Score hidden from display to honour no-scores rule: none; Turn length 180 s kept but flagged that clean runs finish in about 40 s: none

**Prototype:** Walk-only course of 4 checkpoints with 2 gentle hazards kept off the route: pu-access-special-education; Checkpoint labels use arrival verbs or story lines only: st-label-safe-verbs; Calm mid-session rest stretch with no hazards: pt-flow-runner-8min; Neon-free, bright clinic look with indoor lighting: cu-space; Cutoff kept at 180 s as the match length, with no run time limit: none; No scores shown on the finish screen, so siblings are not ranked: none; Kind line at the 30 s idle return and time-out: rv-race-not-finished

**Build:** Runner genre on PC keyboard, solo, one player at a time: none; Four checkpoints and two hazards, all placed within the engine spacing and radius limits: none; Time limit set to null for a relaxed kids' game so nobody is rushed: cs-time-limit-range; Turn limit null since one go is the whole play: none; Score kept for the engine only, rules state what the engine really counts: gn-runner-scoring; Space and neon night lighting not used; warm pastel dental theme kept per the creator: cu-space; Checkpoint labels as arrival verbs and story lines, one word per stop not used: pu-edu-english-vocab
