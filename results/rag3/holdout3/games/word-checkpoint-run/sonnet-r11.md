## Options

### 1. Morning Words Walk
- **Genre:** runner
- **Pitch:** A PC walk through 8 checkpoints in a daily-routine story (wake up, wash, eat, go to work). Each checkpoint shows one English word with a clear picture model. 5 soft hazard circles send the student back a little. The portal ends the walk.
- **Core loop:** Walk with the keys to the next checkpoint, read the word and say it aloud, avoid the circles, reach the portal. The score decides the turn, not the clock. The run is about 30 s, so a student can walk it 2 or 3 times in the 2 minute turn.
- **Why it fits:** This is the warm-up the creator described. The story order helps low-level learners connect the words. Hazards only send the student back, so nobody fails in front of the class. It settles 'relax' as calm and low-pressure, with no clock to beat. Turns are one student at a time on the big screen.

### 2. Class Chorus Walk
- **Genre:** runner
- **Pitch:** A shorter PC walk with 5 checkpoints, a topic set such as food, and 3 hazards. The student walks while the class watches the big screen and says each word together when it appears.
- **Core loop:** The student walks to each checkpoint. The label shows for about 2 s and the whole class says the word aloud. The finish time is posted on a friendly class board. The turn is about 40 s.
- **Why it fits:** This settles 'say aloud' as a group act. The watching class shares the speaking, so one shy student is not alone. A short turn matches the real length of a clean run. The board is optional, so it stays light.

### 3. Word Board Puzzle
- **Genre:** tactics
- **Pitch:** 3 chess-piece boards on 6 x 8 squares. The student captures targets in order, and the teacher links each target to a word on paper. Only board 1 has 1 guard, with a 3.5 s beat.
- **Core loop:** Click a square with the mouse to move the piece, capture the targets in order, and avoid the guard's squares. The clock counts up and the boards are the same for everyone.
- **Why it fits:** This breaks the assumption that the warm-up must be a walk. It tests whether a thinking game relaxes students better. It cannot show a word at each target, so it drops the creator's main wish. It is not the pick.

Ruled out: battle (Sword fights and a boss do not fit a calm warm-up that must not embarrass anyone, and there are no checkpoints to show words.)

## Pick

**Morning Words Walk.** It keeps everything the creator asked for: ordered checkpoints, dodging, one word per checkpoint, and a gentle turn on a PC with a keyboard.

Said to the creator: 1) A clean run of the longest PC course takes only about 41 s, so a 120 s turn will usually be finished and the time will not decide anything. I kept your 120 s. You could shorten the turn to about 40 s, or let the score decide the turn. Only you can change the number. A shorter turn also makes the whole warm-up shorter. 2) The game shows each word for about 2 s and cannot wait for the student to speak, listen or use voice. Saying the word aloud is up to the student and the class, and your help in the room.

## Prototype decisions

## Morning Words Walk: prototype decisions

1. **Look.** A bright, calm morning home-to-street path on the big classroom screen, in soft warm light. Each checkpoint has one big, clear model beside it: bed, soap, toothbrush, breakfast, coat, door, bus, desk. Hazards are 5 soft circles, about 0.8 m in radius, in a pale colour. The portal is a gentle glowing arch.

2. **Story beats.** The story is one morning, in order. The words are Bed, Soap, Toothbrush, Breakfast, Coat, Door, Bus, Desk. Each label is only the noun, so it names no action the player cannot do. The portal means 'class starts'.

3. **Flow with times.** Intro card in very simple English, then an open easy path to Bed and Soap with no hazards. A first pair of circles comes before Toothbrush. Circles are spread out through the middle. Breakfast and Coat have a calm stretch with a view and no circles. The last circles sit between Door and Bus, and Desk is the last checkpoint before the portal. The spacing is 5 m, so the route is 45 m. A clean walk takes about 19 s, and about 30 s with time to say each word. The 120 s turn lets a student walk 3 or 4 times.

4. **Rules the player reads (simple English).**
 - Walk with the arrow keys or WASD.
 - Go to each word in order.
 - Say the word out loud.
 - Stay out of the circles. A circle sends you back.
 - Walk into the portal at the end.
 - Your turn is 2 minutes. Your best score counts.

5. **Scoring.** The engine gives 100 points per checkpoint, minus 25 per circle hit, plus 300 and a time bonus at the portal. The student's best walk in the turn is the score. There is no clock to beat during a walk.

6. **End.** The portal screen shows the score. If the 2 minutes end first, the last screen says kindly how far they got, and the score reached still counts. The teacher says 'Thank you!' and calls the next student. Saying the words aloud is done by the student and the teacher. The game does not hear it.

7. **Playtest questions.**
 - Do students at low level understand the rules card?
 - Do they say each word before walking on?
 - Is 5 m spacing and 5 circles easy enough for the first walk?
 - Do 2 or 3 walks fit in one turn?
 - Does anyone feel embarrassed when a circle sends them back?

**Plan numbers:** 8 checkpoints, 5 hazards, no time limit on a walk, turn limit 120 s, 1 player at once.

Said to the creator: The game cannot hear the student. The teacher and the class listen when each word is said aloud, and the game just shows the word for about 2 seconds at each stop. Also, a clean walk takes only about 19 s, so a 120 s turn is not a real cutoff, because students will finish the walk several times. I kept your 120 s turn: the best score in the turn counts, and the engine takes 25 points off per circle hit. If you want the cutoff to matter, you could make the turn about 40 s, or just decide by best score. Which do you prefer?

## Build plan

1. **Game:** Morning Words Walk, genre runner, PC with keyboard, solo, 1 player at once, on the big classroom screen.
2. **Plan numbers:** units 8, hazards 5, time_limit_s null, turn_limit_s 120, players_at_once 1.
3. **Route:** 9 legs of 5 m each (start to Bed, between the checkpoints, Desk to portal), so 45 m. A clean walk takes about 19 s at 2.4 m/s.
4. **Checkpoints in order, with labels (noun only, en):** 1 Bed, 2 Soap, 3 Toothbrush, 4 Breakfast, 5 Coat, 6 Door, 7 Bus, 8 Desk. Each has one big scenery model beside it (bed, soap, toothbrush, breakfast, coat, door, bus, desk). The portal is a gentle glowing arch and means 'class starts'.
5. **Hazards:** 5 pale circles, radius 0.8 m. 0 on the legs start to Bed and Bed to Soap. 2 on the leg Soap to Toothbrush. 1 on the leg Toothbrush to Breakfast. 0 on Breakfast to Coat (calm stretch with a view). 0 on Coat to Door. 2 on the leg Door to Bus, spread so there is a clear gap to walk through. 0 on Bus to Desk and Desk to portal. Circles are never on the checkpoint spots.
6. **Look:** bright, calm morning path from home to street in soft warm light.
7. **Rules card (5 short lines, very simple English):** Walk with the arrow keys or WASD. Go to each word in order. Say the word out loud. A circle sends you back and takes 25 points. Walk into the portal at the end.
8. **Intro card:** the 5 rules above, plus one line: 'Your turn is 2 minutes. Your best score counts.'
9. **Score (engine):** +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. No clock to beat on a walk, no extra stars or coins.
10. **Turn:** 120 s per student, set as turn_limit_s. The best walk in the turn counts, about 3 to 4 walks. The teacher restarts the walk after the portal.
11. **Ending:** the portal screen shows the score. If the 2 minutes end first, the last card says kindly how far they got (for example 'Good work! You reached Coat.') and the score reached counts. The teacher says 'Thank you!' and calls the next student.
12. **Saying words:** the game cannot hear or force it. The label shows for about 2 s, so the teacher asks the class to say each word with the student.
13. **Playtest questions:** do low-level students understand the rules card, do they say each word, is 5 circles easy on the first walk, do 3 walks fit a turn, does anyone feel embarrassed after a circle.

Said to the creator: This is the warm-up you described: walk through 8 checkpoints in order, avoid circles, say each English word aloud. Two things to know. 1) A clean walk takes only about 19 s, so the 120 s turn will not cut anyone off mid-walk; it fits 3 or 4 walks, and the best score decides, not who gets furthest. If you want the cutoff to matter, a turn of at most about 40 s would, but I kept your 2 minutes. 2) The game cannot hear speech and each word shows only for about 2 s, so you or the class must ask students to say each word.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":8,"hazards":5,"time_limit_s":null,"turn_limit_s":120,"players_at_once":1}

**Options:** PC keyboard runner with 8 checkpoints and 5 hazards: runner on PC limits; One word per checkpoint in a story order with picture models: pu-edu-english-vocab; Soft failure and no forced ranking: th-walk-in-casual-play-needs-instant; Keep 120 s turn but warn it will be finished: One attempt lasts 120 s fact and PC runner limit; Short 40 s turn for the class chorus option: th-short-rounds-with-breathers; Three options differing on genre, time and way of playing; one breaks the assumption: rv-options-list-more-than-you-keep; Tactics option with 3 boards, 1 guard on board 1, 3.5 s beat, mouse play: gn-turn-taking-tactics-time-trial; Battle ruled out as not relaxing: none

**Prototype:** One English noun per checkpoint in a daily-routine order, 8 words with picture models: pu-edu-english-vocab; Labels are nouns only, so no action is named that the player cannot do: st-label-safe-verbs; Calm stretch with no circles in the middle, easy start, last circles before the portal: pt-flow-runner-8min; The score at time-out counts, and the last screen says kindly how far they got: rv-race-not-finished; Told the creator that a clean walk is about 19 s, so 120 s will not cut off; offered about 40 s or deciding by score: rv-furthest-at-cutoff; Spacing 5 m, 8 checkpoints, 5 hazards, turn limit 120 s, no walk time limit: none

**Build:** turn_limit_s 120 and time_limit_s null so no walk is rushed: cs-time-limit-range; Explain that clean walk (about 19 s) is shorter than the turn, best score decides: rv-furthest-at-cutoff; Kind time-out line and score at time-out counts: rv-race-not-finished; Five short rules matching the real score, no invented items: gn-runner-scoring; Eight story-order words with picture models, noun labels in en: pu-edu-english-vocab; 8 checkpoints, 5 m spacing, 0.8 m circles, 45 m route: none; Label shows about 2 s, no voice, teacher handles saying aloud: none
