## Options

### 1. Word Walk, 6 checkpoints
- **Genre:** runner
- **Pitch:** A walking course of 6 checkpoints ending at a portal. Each checkpoint shows one English word from a single daily-routine theme, such as 'wake up', 'brush teeth', 'eat', 'walk', 'work', 'sleep'. The student walks in order and avoids hazard circles, which send them back a little.
- **Core loop:** Walk to the next checkpoint, read the word aloud to the class, avoid hazards, reach the portal. Score: +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the finish. One attempt, 120 s cutoff.
- **Why it fits:** Settles 'warm-up': one short walk, same route for everyone, with a clear start and end. Hazards cost points, not the whole run, so the feeling stays light. The words are used in order, so they connect.

### 2. Quick Route, 4 checkpoints
- **Genre:** runner
- **Pitch:** A short course of 4 checkpoints, each 2.5 to 4 m apart, then the portal. Each checkpoint shows a single English word. Hazards are placed to be easy to see and easy to pass.
- **Core loop:** Walk the short route, say each word, reach the portal. Score mainly from checkpoints. The run is over in well under a minute, so the turn can end early and the next student starts sooner.
- **Why it fits:** Settles 'each student has 2 minutes': a clean run takes about 15 s, so the 120 s turn will not decide the result. Gives more turns in the 15-minute warm-up. Fits adults who want a very easy start.

### 3. Board Words, tactics warm-up
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on one 6 x 8 board. The student clicks a square to capture targets in order while guards move on a beat. Targets are the warm-up instead of checkpoints.
- **Core loop:** Capture the targets in order, avoid guards, keep hearts. The clock counts every board, and each hit adds 5 s.
- **Why it fits:** Breaks the assumption that the warm-up must be a walk. It is here to test that assumption, not to be picked. It has guards and hearts, so it feels less relaxed than the creator asked for, and it is played with the mouse, not walked.

Ruled out: battle (The brief asks for a light, encouraging feel where nobody is embarrassed in front of the class. A sword fight with a fixed boss is a fight-based game, and a boss needs at least 12 s of clean hits, which does not match a 2-minute warm-up for adults.)

## Pick

**Word Walk, 6 checkpoints.** Option 0 is the only shape that matches the brief: a light walk on the PC keyboard, one student at a time, with an English word at each checkpoint that the class says aloud. Hazards cost points, not the run, so no student is pushed into a fight or a lose-state in front of others. Its 6 checkpoints give a clear arc within the 4 to 10 allowed.

Said to the creator: The game runs on the classroom PC with the keyboard, which is supported. The 2-minute turn will almost always finish: a clean run of the longest course takes about 41 s, and our option takes less. So the cutoff will not decide anything. You can keep 120 s, or choose a turn of about 40 s, or decide the winner by score. Also, the game cannot hear the words: the teacher checks that the class says each word aloud when the label appears, which stays on screen for about 2 s.

## Prototype decisions

# Word Walk, 6 checkpoints: prototype plan

## 1. Look
- Classroom-friendly, bright and warm palette: soft greens, sky blue, sunny yellow. Plain flat shapes, easy to read on a big screen from the back of the room.
- A simple grassy path with six round checkpoint markers in a line, ending at a glowing portal.
- Hazard circles are soft red-orange rings, clearly different from checkpoint markers, not scary.
- Player is a simple friendly figure seen from behind, with the route ahead always visible.
- Scenery: a few trees, a house, a bench, a sun. Only calm scenery, no animation that moves the eye too much.

## 2. Story beats
- Beat 0 (0:00): One short title card: "Your day, one word at a time." Shown for a few seconds, then the walk starts.
- Beats 1 to 6: Each checkpoint shows one daily-routine word in order: 1 Wake up, 2 Brush teeth, 3 Eat, 4 Walk, 5 Work, 6 Sleep.
- The words are used in the same order as a normal day, so they connect.
- Final beat: the portal. A short kind line on the final card.

## 3. Flow with times
- 0:00 Title card, player reads the one-line instruction: "Walk. Say the word. Avoid the red circles."
- 0:10 Checkpoint 1 "Wake up" (straight, easy, no hazards).
- 0:30 First hazard pair near the route between checkpoints 1 and 2.
- 0:50 Checkpoint 2 "Brush teeth".
- 1:10 Checkpoint 3 "Eat", with a hazard pair on the next leg.
- 1:30 Checkpoint 4 "Walk".
- 1:45 Checkpoint 5 "Work", a gentle zig-zag hazard leg.
- 1:55 Checkpoint 6 "Sleep".
- 2:00 Portal reached, or time-out. Score shown.
- Route is 6 checkpoints plus the portal: 7 legs of about 6 m each, so a clean run takes about 17 s, well inside the 120 s turn.
- Key moment (checkpoint 4 to 5 zig-zag) sits at about 60 percent of the route, so slow players still meet it.

## 4. Rules the player reads
- "Walk to the next marker in order."
- "Say the word on the marker out loud."
- "Red circles send you back a little."
- "Reach the portal to finish."
- "Your score counts even if time runs out."
- All instructions in very simple English.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step (engine rule).
- +300 and a time bonus when the portal is reached.
- If the 120 s turn ends first, the score reached so far counts and is shown on the leaderboard.
- Tie-break: the higher checkpoint count wins; if still tied, the player with fewer hazard steps wins.

## 6. What happens at the end
- Portal reached: the finish card shows "Well done. You said six words." with the score and time bonus.
- Time-out: the last card shows "Good walk. You reached checkpoint [n]. Try again next time." The helper walks the student out.
- Then the next student starts.

## 7. Playtest questions (one claim per line, tester agrees or disagrees)
- I knew which marker came next.
- I saw what sent me back.
- I could say each word out loud before I moved on.
- The walk felt short enough for a warm-up.
- I finished the walk without feeling embarrassed.
- I would walk slower on the second half if I had time.
- After the walk, I felt calmer than before (1 to 5).

Note for the teacher: teacher notes stay in Thai. The game labels stay in English only.

Said to the creator: The engine cannot make the walk end at a time limit that matters here: a 6-checkpoint course takes about 17 s clean, so the 120 s turn will almost always finish by the portal and the cutoff will not decide the winner. I kept your 120 s turn as you set it. If you want a shorter turn, a limit of about 40 s is the longest that still makes sense, or the winner can be decided by score. Each checkpoint shows one English word for about 2 seconds, and the student says it aloud; nothing in the game can check the spoken word. Label text stays in very simple English.

## Build plan

1. Genre: runner, PC keyboard, solo, 1 player at a time.
2. Route: 6 checkpoints in order, then a portal. Legs of 6 m each (7 legs, about 42 m), within the 2.5 to 9 m spacing limit.
3. Checkpoint labels in English, one word each, in this order: 1 Wake up, 2 Brush teeth, 3 Eat, 4 Walk, 5 Work, 6 Sleep. Each label stays about 2 s on arrival, with the +100 points and a short tone.
4. Hazard circles: 4 hazards, radius about 0.8 m, soft red-orange rings. Place a pair on the leg between checkpoints 1 and 2, a pair on the leg after checkpoint 3, and a gentle zig-zag on the leg between checkpoints 4 and 5. Hazards send the player back a little and cost -25 each.
5. Key moment (zig-zag leg 4 to 5) sits at about 60 percent of the route, before the last third.
6. Title card at start: 'Your day, one word at a time.' Then the rule lines below. No voice or music; only short built-in tones.
7. Rules shown to the player (3 to 5 short lines, very simple English): 'Walk to the next marker in order.' 'Say the word on the marker out loud.' 'Red circles send you back a little.' 'Reach the portal to finish.' 'Your score counts even if time runs out.'
8. Scoring as engine rules: +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. No stars, coins or combos.
9. Turn cutoff: 120 s per student, as the creator asked. Note: a clean run takes about 17 s, so the cutoff will almost never decide; the score at cutoff still counts and shows on the leaderboard.
10. Tie-break: higher checkpoint count wins; if still tied, fewer hazard hits wins.
11. Finish card (portal reached): 'Well done. You said six words.' with score and time bonus.
12. Time-out card: 'Good walk. You reached checkpoint [n]. Try again next time.' Helper walks the student out, then the next student starts.
13. Scenery: grassy path, six round checkpoint markers in a line, glowing portal at the end, a few trees, a house, a bench, a sun. Calm, no eye-moving animation (scenery animations loop only).
14. Palette: soft greens, sky blue, sunny yellow, flat shapes readable from the back of the room.
15. Teacher notes stay in Thai, outside the game. Game labels in English only.
16. No typed answers, no spelling tests in the game; the teacher asks the class to repeat each word before and after.
17. Do not add falling, climbing, jumping or shooting; the player only walks and avoids circles.

Said to the creator: The game is a walking course on the PC keyboard: the player moves in order through six word checkpoints and avoids red circles, with the portal at the end, as you asked. Because the whole route is short (a clean run takes about 17 s) and a turn is 120 s, almost every student will finish before the cutoff, so the 120 s limit will rarely decide anything; the score at cutoff still counts on the leaderboard. If you want the time to matter, I can set the turn to about 40 s, or keep 120 s and let the score decide. Only you can change that number. Each word shows for about 2 s on arrival, and the game itself has no voice, so the saying of words stays with the teacher and class.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":120,"players_at_once":1}

**Options:** Runner with an English word at each checkpoint, walked in order: pu-edu-english-vocab; Soft failure: hazards reduce score and send the player back, not out of the session: th-walk-in-casual-play-needs-instant; One attempt of 120 s, kept as the creator asked, with the note that it will not decide: none; Checkpoint count of 6 and spacing within 2.5 to 9 m: none; Battle ruled out because it conflicts with a light, non-competitive feel: none; Tactics kept as a non-picked option to test the walking assumption: none

**Prototype:** Warm, flat, bright look readable from the back of the room: cs-key-art-ui-text; Walk is a real walk to checkpoints, themed as a daily routine, not a new mechanic: pt-proto-genre-honesty; Checkpoint labels are single arrival-safe words and say nothing the player must do with hands: st-label-safe-verbs; Six daily-routine words in order so they connect, instructions in simple English: pu-edu-english-vocab; Key moment placed before the last third of the route: rv-race-not-finished; Kind time-out line and score counts at time-out: rv-race-not-finished; Tie-break by checkpoints then hazard steps, decided by checkpoints reached: rv-furthest-at-cutoff; Calm pacing with a rest stretch and one rating question for playtests: pu-measure-calm; Playtest checks written as single claims: pt-single-statement-checks; Short route with about 20 s between checkpoints: pt-flow-runner-2min; Route length 6 checkpoints, 120 s turn kept as creator set: none

**Build:** Runner on PC, six word checkpoints in daily-routine order, solo play: [pu-edu-english-vocab]; Key moment at about 60 percent of the route, before the last third: [rv-race-not-finished]; Time-out still scores and shows on the leaderboard, kind time-out card, helper walks student out: [rv-race-not-finished]; Tie-break by checkpoints reached, then fewer hazard hits: [rv-furthest-at-cutoff]; Keep 120 s turn as the creator asked; note it rarely decides since clean run is about 17 s: [rv-furthest-at-cutoff]; Score is engine rule: +100, -25, +300 and time bonus; no invented collectibles: [gn-runner-scoring]; Route of 6 legs of 6 m, inside the 2.5 to 9 m spacing and 4 to 10 checkpoint limits: engine limit; Hazards radius about 0.8 m, 4 hazards on legs 1-2, 2-3 and the zig-zag 4-5: engine limit; No time limit field set; 120 s is the turn length chosen by the creator: [cs-time-limit-range]; Three to five rule lines in very simple English: [gn-runner-scoring]
