## Options

### 1. Walk-and-Say Course
- **Genre:** runner
- **Pitch:** A PC walking course of 6 checkpoints; each checkpoint shows one English everyday word (for example, 'Wake up', 'Brush teeth') and the teacher has the student say it aloud before the next leg.
- **Core loop:** Use WASD to walk to each checkpoint in order, avoid hazard circles that send the player back, read the checkpoint word, say it aloud, continue to the portal.
- **Why it fits:** Matches the creator's pitch of ordered checkpoints and dodging obstacles on a classroom PC with keyboard. Walking course about 41 s or less, so a 120 s attempt is a comfortable, low-pressure warm-up. Settles the unclear word 'course' by making it a runner with a single route and no choices.

### 2. Sword Chapter Warm-Up
- **Genre:** battle
- **Pitch:** Three short chapters of sword fighting against grunts with one crowned boss at the end, where the student speaks a word between chapters.
- **Core loop:** Move with WASD, aim with the mouse, clear enemies with left-click sword strikes, then read and say a word at each chapter break.
- **Why it fits:** Fits the PC keyboard setup, but the boss needs at least 12 s of clean hits and the clock counts up with no limit, so it does not fit a 120 s turn well. Breaks the assumption that a warm-up must be a walking game.

### 3. Logic Board Words
- **Genre:** tactics
- **Pitch:** Three to four chess-piece boards where each captured target shows an English word the student must say before the next board.
- **Core loop:** Click squares to move the piece, capture targets in order while guards move on a beat, then say the word shown at each capture.
- **Why it fits:** Plays on PC with the mouse and can be read on the shared screen. But it is a puzzle with a clock and hearts, which adds stress the creator wants to avoid, so it fits less than the runner.

## Pick

**Walk-and-Say Course.** The runner is the only option that matches the creator's pitch, keyboard play and light, relaxed feeling. Its checkpoints can carry the English words directly, and a 120 s turn is well within a course that takes about 41 s at most.

Said to the creator: A 120 s turn will usually be finished on a runner, so the time limit will not decide the winner. You can keep 120 s, or set a turn of about 40 s, or decide by score. Only you can choose this. Also, the engine only shows each checkpoint label for about 2 s and plays a short tone, so the students must say the word within that time or after the tone. The tool cannot check spoken words; the teacher does that. This design is for PC with keyboard only, not for phones, tablets, or touch screens.

## Prototype decisions

## Walk-and-Say Course: prototype

1. **Look**: A calm classroom-friendly park path seen from the player's eye view on the big screen. Soft daylight, green grass, a simple wooden fence on one side, a clear path with six pale stone markers. Bright, friendly colours; no harsh contrast or dark corners.

2. **Story beats**: A short card at the start reads a daily routine in very simple English (for example: "Start your morning. Walk and say the words."). The six checkpoints follow one routine in order: Wake up, Brush teeth, Eat breakfast, Walk to school, Say hello, Sit at desk. Each label is a story line, not a command, so no player action is promised.

3. **Flow with times**: Story card (about 5 s) -> open easy straight to checkpoint 1 with no hazards -> first pair of hazards -> checkpoint 2 with the best view of the park -> a short calm stretch -> zig-zag hazards before checkpoint 4 -> checkpoint 5 -> last hazards -> checkpoint 6 -> portal -> score screen. The route is about 40 s of clean walking, with the hazard steps adding time. The densest hazards sit in the last third of the route, but the best view (checkpoint 2) comes before the two-thirds mark.

4. **Rules the player reads** (in very simple English): "Walk with W, A, S, D. Go to the stones in order. Stay away from the red circles. At each stone, read the word and say it aloud. Then go on to the next stone." The engine does not check speech, so the teacher listens.

5. **Scoring**: +100 per checkpoint reached, -25 per hazard hit, +300 at the portal, plus the time bonus at the finish. The score is shown on the leaderboard.

6. **What happens at the end**: Reaching the portal ends the run and shows the score and a kind line. If the 120 s attempt ends first, the run stops, the score reached counts, and the last card says how far the student got in kind words, for example: "Good walking. You reached stone 4. Well done." The teacher walks the student back to the seat if needed.

7. **Playtest questions**: Do players slow down and look at the scenery in the second half? Do they hurry to the portal? After the run, ask one question on a 1-5 scale: how calm do you feel now compared to before? Time each half of the route and note whether students hurry.

Plan numbers: 6 checkpoints, 6 hazard circles, one attempt of 120 s, 1 player at a time.

Said to the creator: This is a walking course where students walk to each checkpoint in order and avoid hazard circles, as you asked. Each stone shows one English everyday word, and the teacher asks the student to say it aloud before moving on. Instructions are in very simple English. Note: the longest possible course takes about 41 s to walk cleanly, so the 120 s attempt will usually finish and the time limit will rarely decide the winner; I kept your 120 s and did not add a time limit, and you can choose a shorter turn of about 40 s if you prefer. Each student's score is shown on the leaderboard.

## Build plan

1. Genre: runner, PC keyboard (WASD), solo, one player at a time.
2. Units (checkpoints): 6, placed in the order Wake up, Brush teeth, Eat breakfast, Walk to school, Say hello, Sit at desk; each label is a story line, not a command.
3. Spacing: 2.5 to 9 m between each checkpoint, start to first checkpoint, and last checkpoint to portal; keep the route under 99 m total, roughly 40 s of clean walking at 2.4 m/s.
4. Hazards: 6 hazard circles, radius about 0.8 m, placed as: first pair after checkpoint 1, zig-zag before checkpoint 4, last hazards before checkpoint 6; checkpoint 2 has the best park view and comes before the two-thirds mark of the route.
5. Scenery: daylight park path, green grass, wooden fence on one side, six pale stone markers, bright friendly colours, no dark corners. Scenery models with animation loop continuously.
6. Story card at start (about 5 s): "Start your morning. Walk and say the words."
7. On arrival at each checkpoint the engine shows its label for about 2 s, adds points and plays a tone; do not add any other arrival behaviour.
8. Scoring as engine: +100 per checkpoint, -25 per hazard hit, +300 and time bonus at the portal.
9. Time limit: plan.time_limit_s = 120 (the creator's attempt length). Turn limit null. At 120 s the run stops and the score reached counts.
10. Time-out handling: rules state that the score at time-out counts; the last card shows the stone reached in kind words, e.g. "Good walking. You reached stone 4. Well done."; the teacher walks the student back to the seat if needed.
11. Rules card (3 to 5 short lines, very simple English): "Walk with W, A, S, D." / "Go to the stones in order." / "Stay away from the red circles." / "At each stone, read the word and say it aloud." / "Then go on to the next stone." The engine does not check speech.
12. Leaderboard shows the score; no stars, coins or combos.
13. Ending: reaching the portal shows score and a kind line; the run stops at 120 s if the portal is not reached.
14. Playtest hooks: log time for each half of the route and whether students hurry; ask one 1-5 calm-feeling question after the run.
15. Plan numbers: units 6, hazards 6, time_limit_s 120, turn_limit_s null, players_at_once 1.

Said to the creator: The course is built as a PC walking runner with 6 checkpoints and 6 hazard circles, one student at a time. Your 2-minute attempt is kept as the time limit. A clean run of this route takes about 40 seconds, so most students will reach the portal before the 2 minutes end; the time-out line is there for slower students. If you want each turn to match the route more closely, a turn of about 40 seconds is possible, but only you can decide that. Instructions are in very simple English, and the engine does not check speech, so the teacher listens.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Genre is runner on PC with keyboard, not mixed reality or other devices: rv-platform-not-a-target; Three options chosen to differ in genre, goal, and way of playing, with one option testing the assumption that a warm-up must be a walk: rv-options-list-more-than-you-keep; Each checkpoint carries one English word from a daily-routine order so the words connect in context: pu-edu-english-vocab; Runner gives 6 checkpoints and a 120 s turn that is well above the 41 s clean run: none; Soft failure: hazards send the player back with a score penalty, not an end to the session: th-walk-in-casual-play-needs-instant; Turn length limited to the 120 s attempt the creator asked for, with the 41 s finding stated: none

**Prototype:** Look: calm park path, soft daylight, bright friendly colours: cs-key-art-ui-text; Story order: daily routine (Wake up to Sit at desk) so words connect: pu-edu-english-vocab; Checkpoint labels are story lines, not commands: st-label-safe-verbs; Flow: open easy start, hazard pairs, a calm view stretch, dense hazards in the last third: pt-flow-runner-8min; Best view at checkpoint 2, before the two-thirds mark, so slow players still meet it: rv-race-not-finished; Time-out ending: score reached counts and a kind line shows on the last card: rv-race-not-finished; Playtest: time each half, 1-5 calm rating, watch for hurrying: pu-measure-calm; Keep 120 s attempt, no time limit; explain the cutoff will rarely decide: none; Six checkpoints and six hazard circles: none

**Build:** Runner genre on PC with WASD, 6 checkpoints, 6 hazards, solo: [pu-edu-english-vocab]; Time limit set to 120 s as the creator's attempt length, turn limit null: [cs-time-limit-range]; Time-out score counts, kind last card, key moment (checkpoint 2 view) before two-thirds mark: [rv-race-not-finished]; Checkpoint word labels shown on arrival, scoring as engine (+100, -25, +300 with time bonus): [gn-runner-scoring]; Route length and spacing kept within 2.5 to 9 m per leg and about 41 s clean-run maximum: none; Rules card limited to 5 short lines in very simple English: [gn-runner-scoring]
