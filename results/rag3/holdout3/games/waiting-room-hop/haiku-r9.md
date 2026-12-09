## Options

### 1. Hop Path to the Sparkly Door
- **Genre:** runner
- **Pitch:** A bright, cheerful walk along a 6 to 8 checkpoint path of toothbrushes and floss to a sparkly portal door, played solo with the keyboard.
- **Core loop:** Walk to each checkpoint in order, dodge a few hazard circles placed away from the main line, collect the cheerful label and tone on each arrival, reach the portal. No time limit; the 30 s idle reset returns to the start screen.
- **Why it fits:** Matches the short, solo, walk-away-friendly brief. The keyboard suits a kiosk. Keeps hazards few and far from the line so no child is scared or stuck. Fits ages 4 to 11 with short labels and no clock pressure.

### 2. Brush-Up Tactics Boards
- **Genre:** tactics
- **Pitch:** Three gentle 6 x 8 puzzle boards where a friendly knight collects tooth-themed targets in order while slow guards step on a beat.
- **Core loop:** On each board, click a square to move the piece and capture the targets in order, avoiding the guards and tables. Each board rises slightly in difficulty and the final board adds the most targets.
- **Why it fits:** Gives a calm, thinking-based activity with no drills or needles. Mouse play suits the kiosk. Boards are the same for every child, so siblings can compare lines without arguing about scores.

### 3. Gentle Forest Sword Adventure
- **Genre:** battle
- **Pitch:** A soft-themed sword adventure through three chapters of small grunt groups ending at a friendly crowned warrior boss.
- **Core loop:** Move with W A S D, aim with the mouse, left click to swing. Clear each chapter's small grunt group, then face the boss, which is the moment a child remembers afterwards.
- **Why it fits:** A different kind of play that still feels bright. Melee with few grunts and no beasts keeps it gentle. Shows the same ramp as the other shapes, so the main decision (when to swing) stays varied.

Ruled out: battle (Not ruled out; kept as an alternative. Sword fights are less close to the brief's hop-along, toothbrush, no-violence feel.)

## Pick

**Hop Path to the Sparkly Door.** The creator asked for a short, cheerful, hop-along path to a sparkly door that can be left at any moment. The runner fits that most directly and is the only shape where a child can walk away mid-game without losing anything important. The tactics and battle options are kept as alternatives for the kiosk.

Said to the creator: The engine's longest runner course takes about 41 s to run cleanly, so a 3 minute run will almost always finish and the time cutoff will not decide anything. Your 180 s is kept for the whole match. Since the game has no scores, the winner is not decided by points; a turn ends at the portal or when the idle 30 s reset fires. Labels show for about 2 s on arrival and there is no music or voice, only short tones.

## Prototype decisions

# Hop Path to the Sparkly Door: prototype plan

## 1. Look
- Bright, friendly dental-waiting-room palette: mint, white, sky blue, sunny yellow accents. Soft, rounded shapes.
- Path drawn as a winding floor of big toothbrushes and strands of floss laid end to end, lit as a bright daytime setting.
- Checkpoints are glowing sparkly tooth-shaped markers. The portal is a large sparkly door at the far end.
- Hazard circles are soft, round, non-scary blobs (for example, sticky bubbles of toothpaste) placed off the main line, never on it.
- No drills, needles or medical tools anywhere in the scene.
- Scenery models with looping animations (sparkles, bobbing toothbrushes) run continuously, not on arrival.

## 2. Story beats
- 0:00 Start card: a single cheerful line, shown at the start only, that sets the scene (for example, "Hop along the path to the sparkly door!").
- Checkpoint labels are short and use arrival verbs only, such as "Reach the mint tooth", "Visit the floss bridge", "Pass the bubble gate", "Find the sparkle". No hand, speech or body verbs.
- Checkpoint labels appear for about 2 seconds on arrival, with the tone and points.
- The portal is the final beat: a sparkly-door arrival line such as "Enter the sparkly door!"

## 3. Flow with times (one solo run, no time limit)
- 0:00 Start card and first view of the path.
- 0:10 Checkpoint 1, an easy straight.
- Checkpoints 2 to 7: each leg about 2.5 to 9 m, roughly 20 s between checkpoints. Hazard circles sit to the side of the line, a few of them, with a gap wide enough to step around.
- Around the middle of the route, one calm stretch with no hazards, where the view opens up.
- Last checkpoint, then the portal.
- Overall run is roughly 2.5 to 3 minutes for a clean walk. Using the layout below, the course is 7 checkpoints.
- The portal ends the run and plays the finish tone.

## 4. Rules the player reads
- Walk to each checkpoint in order with the keyboard.
- Stay out of the round blobs: touching one sends you back a step.
- Each checkpoint gives a cheerful label and a tone.
- Reach the sparkly door to finish.
- No jumping, no running, no fighting. Walking only.
- If nothing is pressed for 30 seconds, the game returns to the start screen for the next child.

## 5. Scoring
- The engine scores +100 per checkpoint, -25 per hazard step, plus a bonus at the portal.
- Scores are not shown to players and are not compared between siblings. The game does not display a leaderboard or a winner.
- Parents watching see only the finish card (a cheerful message, no numbers emphasised).

## 6. What happens at the end
- Reaching the portal: finish tone, celebratory finish card with a friendly line, then return to the start screen after a short pause.
- Idle for 30 s at any point: return to the start screen.
- No time-out failure state; a child who walks away simply leaves the run to idle-reset.

## 7. Playtest questions
- Did every child who wanted to play reach the sparkly door at least once?
- Did the youngest (age 4) and oldest (age 11) both smile at a checkpoint label?
- Did a parent or helper need to step in? Where on the route?
- Did any child get stuck in a hazard or lose track of the path? Mark that spot on the sketch for a wider path or a removed hazard.
- Did a child walk away mid-run, and did the 30 s idle reset bring the screen back cleanly?
- Do the labels read clearly at a glance from a few feet away?

## Plan numbers
- Checkpoints: 7 (within the 4 to 10 engine range).
- Hazards: 6 round blobs, all off the main line.
- Spacing: 2.5 to 9 m between checkpoints, and from start to first checkpoint and last checkpoint to portal.
- Clean walk of this course is well under 180 s, so the match length of about 180 s is kept as the creator's wish, and the turn is one solo run with the 30 s idle reset.


Said to the creator: This is a solo walk along a path, with no time limit on the run: children can walk away at any point and the 30 second idle reset brings the start screen back for the next child. The creator's 'about 3 minutes' is kept as the match length. Because the longest course on PC takes about 41 s to run cleanly, a cutoff of 180 s will usually not decide anything, so I did not add a time limit; if you want a shorter turn, a limit of about 40 s is possible, and only you can change that number. The game shows no scores or winner, as you asked, so the engine's points are hidden from children and siblings; the finish card is the only thing parents see. The layout is 7 checkpoints with 6 hazard circles kept off the main line, and every label uses an arrival verb such as reach, visit, pass or find.

## Build plan

1. Genre: runner, PC keyboard, solo, 1 player at once.
2. Route: 7 checkpoints, 6 round toothpaste-bubble hazards (radius about 0.8 m), all placed to the side of the main line with a gap wide enough to step around. Spacing 2.5 to 9 m between each checkpoint, start to first checkpoint, and last checkpoint to portal. Longest route is 8 legs, well inside the 99 m engine cap.
3. Calm stretch: no hazards around the middle of the route, with an open view.
4. Checkpoint labels (short arrival verbs only, shown about 2 s): 'Reach the mint tooth', 'Visit the floss bridge', 'Pass the bubble gate', 'Find the sparkle', and three more in the same style. No hand, speech or body verbs. Each arrival plays a short tone and adds +100.
5. Start card: one cheerful line shown once, e.g. 'Hop along the path to the sparkly door!'.
6. Portal: final arrival line 'Enter the sparkly door!', finish tone, friendly finish card, then return to start screen after a short pause. Finish adds +300 plus a time bonus.
7. Hazard touch: -25 and send the player back one step.
8. Turn/time limit: null for the engine's clock. Idle reset: 30 s with no key press returns to the start screen at any point.
9. Scoring is internal only: not shown to players, not compared between siblings, no leaderboard, no winner. Parents see only the finish card with no numbers emphasised.
10. Lighting: bright daytime preset, mint, white, sky blue and sunny yellow accents. Soft rounded shapes. No drills, needles or medical tools.
11. Scenery animations (sparkles, bobbing toothbrushes) loop continuously.
12. Audio: built-in short tones only; no music or voice is designed in.
13. Game rules shown to the player (3 to 5 short lines): 'Walk to each sparkle in order.', 'Red circles send you back.' is replaced by 'Round bubbles send you back a step.', 'Each stop gives a cheer and a tone.', 'Reach the sparkly door to finish.', 'Walking only. No jumping or running.'
14. Match length: the creator's about 180 s is kept as the plan total for the session; one solo run is not cut off by a time limit.

Said to the creator: This is built as a solo walk with no time limit on the run, because a clean 7-checkpoint course takes about 20 to 25 seconds of walking, far below the 180 s you gave, so a cutoff would never decide anything. The 180 s stays as the overall session length in the plan. If you would rather the turn itself be capped, a limit of about 40 s is the most that would matter, and the choice is yours. Scores are kept internally for the engine's record but are never shown, and there is no winner or leaderboard, which matches your no-arguments rule. Hazards are six soft bubbles placed away from the main path, and the child is only sent back a step if they touch one.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":7,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick the runner as the main shape for a short, walk-away-friendly path: th-walk-in-casual-play-needs-instant; Keep hazards few and far from the main line, no time limit: th-mda-submission; Short labels and no clock pressure for ages 4 to 11: pu-edu-age-bands; Three gentle tactics boards with slow guard beats and a rising final board: gn-battle-kids-ramp; Keep the board-by-board ramp so each stage asks something new: none; Runner checkpoint count of 6 to 8 within the 4 to 10 engine limit: none; Tactics boards use 1 to 2 guards and beats between 1.5 and 3.5 s, within engine limits: none; Battle chapters 3, with grunts, shield, and one late boss, no beast in chapter 1: none; Keep a solo one-at-a-time play mode per the creator's choice and no leaderboard: none

**Prototype:** Labels use arrival verbs only (reach, visit, pass, find), no hand, speech or body verbs: st-label-safe-verbs; Checkpoint count 7 within the 4 to 10 range, spacing 2.5 to 9 m: [engine limit: runner on PC]; Hazards kept off the main line with a gap to step around, a few only: [engine limit: hazards about 0.8 m radius] and [pt-sb-together-mode not used]; Calm stretch in the middle with no hazards, for a relaxed view: pt-flow-runner-8min; No time limit on the run; idle reset at 30 s returns to the start screen: [creator brief: 30 s idle reset]; Engine score shown to nobody, no leaderboard, no winner: [creator brief: no scores]; Playtest by inclusion: finish rate by age, helper help marked on the sketch: pu-measure-family-access; Space-free, dental palette with no drills or needles; cheerful bright look: none; Turn kept at about 180 s as the match length; no cutoff applied because a clean run is about 41 s: [engine limit: clean run time of longest course]

**Build:** Solo runner, PC keyboard, 1 player at once: none; 7 checkpoints, 2.5 to 9 m spacing, longest route under 99 m: Engine limits: runner on PC; Hazards about 0.8 m radius, off the main line with gaps to step around: [th-mda-submission]; Gentle labels and warm bright lighting preset: [th-mda-submission]; timeLimit null for the run, 30 s idle reset kept: [cs-time-limit-range]; Session length kept at about 180 s, not used as run limit; turn cap offered as about 40 s at most: Facts of this brief: 180 s match and PC course length; Score not shown, no leaderboard or winner, scores internal: Facts of this brief: creator's no-scores rule; Rules: 3 to 5 short lines matching real score (+100, -25, +300): [gn-runner-scoring]; Labels use arrival verbs only, no hand or body verbs: none; Audio limited to short built-in tones, no voice or music: Engine limits: runner
