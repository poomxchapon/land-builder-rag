## Options

### 1. Brave Brush
- **Genre:** runner
- **Pitch:** A toothbrush hero hops from tooth to tooth in order along one gentle, winding smile and finishes at a sparkling portal. A few slow-to-reach, easy-to-see sugar puddles send the brush back a short way.
- **Core loop:** See the next tooth, steer to it around the puddles, light it up, move on. Touch a puddle, go back to a recent tooth with a kind message, and try again.
- **Why it fits:** It is the game you described, with one clear goal at a time. A 5 year old can follow it with a parent pointing, and a go can be sized to about one minute, leaving room under your two minute limit.

### 2. Two Smiles
- **Genre:** runner
- **Pitch:** The brush cleans the top row of teeth, then the bottom row, then reaches the portal. The top row has no puddles and the bottom row has a few.
- **Core loop:** Learn to steer safely on the top teeth, then use that skill to get around puddles on the bottom teeth.
- **Why it fits:** The safe first half builds confidence before any setback, which supports feeling brave. It runs longer, so the youngest children are more likely to be called in before finishing.

### 3. Pick Your Path
- **Genre:** runner
- **Pitch:** The teeth are in a fixed order, and between them there is a wide, clear way round and a shorter way past sugar puddles.
- **Core loop:** Find the next tooth, choose the easy way or the brave way, and arrive.
- **Why it fits:** One course can suit both a 5 year old and a 12 year old. The choice may need a parent to explain it to younger children.

Ruled out: battle (A sword fight against a boss is built around attack and threat, which works against the calm, reassured feeling you want.); tactics (Guards moving on a beat ask for planning and timing that would be hard for many 5 year olds, and being watched by guards can feel tense.)

## Pick

**Brave Brush.** Brave Brush is the shortest and simplest, which matters most when a child is nervous and may be called in at any moment. Keep the first few teeth free of puddles, make the gaps around later puddles wide, and put the return points close together so a mistake costs only a few seconds.

Said to the creator: Please check these in the build before putting it in the waiting room, as I have not confirmed that the tool supports them: (1) the toothbrush, teeth and sugar puddle artwork; (2) a hard two minute limit; (3) an ending that says well done even if the child has not reached the portal; (4) turning off or replacing every sound, including the one for touching a puddle; (5) hiding scores, timers and the leaderboard; (6) returning to the start screen by itself for the next child. A short course makes it likely that a go ends within two minutes, but it does not guarantee it. If you call a child in mid-game, something like "Well done, brave brusher!" from you or the parent works too. Since children will share the keyboard, choose one that can be wiped down between turns.

## Prototype decisions

# Brave Brush: prototype decisions

## 1. Look
- A bright, friendly mouth seen as one gentle winding smile of big white teeth on soft pink gums.
- The hero is a smiling toothbrush with a cape.
- The next tooth glows and bounces gently. Teeth already visited sparkle.
- Sugar puddles are large, flat, glossy pink-purple circles with a candy wrapper picture. They have no faces, teeth or germs, and they do not move.
- The portal is a soft ring of sparkles at the end of the smile.
- Sound: only soft chimes and a gentle bubble pop. No buzzers, alarms or sudden noises.

## 2. Story beats
1. "Brave Brush is ready. Let's make this smile shine!"
2. Halfway (tooth 4): "You're doing great. Look at those sparkles!"
3. On a puddle: "Oops, sticky! Back you go. You can do it."
4. Last tooth: "The sparkle door is open!"
5. End: "Well done, Brave Brush!"

## 3. Flow and times
| Part | Time |
|---|---|
| Title screen with a picture of the arrow keys, press any arrow to start | about 5 s |
| Teeth 1 to 3, wide path, no puddles near the start | about 15 s |
| Teeth 4 to 6, two puddles beside the path | about 20 s |
| Teeth 7 and 8, two puddles, then the portal | about 20 s |
| Well done screen, then back to the title for the next child | about 8 s |

A typical go is about 1 minute. The hard limit is 110 s of play, so that with the end screen it stays within 2 minutes.

## 4. Rules the player reads
- Use the arrows to move your brush.
- Go to the glowing tooth.
- Go around the sticky sugar.
- Reach the sparkle door!

A puddle sends the brush back only to the last tooth it lit. Lit teeth stay lit. There are no lives and no way to lose.

## 5. Scoring
None. No points, no timer on screen, no leaderboard. Lit teeth are the only sign of progress.

## 6. What happens at the end
Whether the child reaches the portal or the 110 s run out, the same screen appears: "Well done, Brave Brush!" with a sparkling smile and a soft chime. It does not mention time, puddles or unfinished teeth. It returns to the title after about 8 s. If the child is called in early, they can simply walk away.

## 7. Playtest questions
1. Can a 5 year old find the next tooth with at most one hint from a parent?
2. Does any child look upset when a puddle sends them back?
3. Can small hands steer around the puddles on the child-sized keyboard?
4. Do most goes finish in about a minute, including the youngest players?
5. Do 10 to 12 year olds still enjoy one go?
6. Is the sound comfortable in a quiet waiting room?
7. Does the screen reset cleanly for the next child, including after someone walks away mid-game?

Said to the creator: I planned 8 teeth and 4 still sugar puddles, for a go of about a minute. Play stops at 110 seconds, and every ending says well done. A puddle only returns the brush to the last lit tooth, and there are no scores or scary sounds. The times are estimates, so please watch a few children play, especially the youngest.

## Build plan

# Brave Brush: build plan

1. **Game type:** genre "runner", PC keyboard, 1 player at a time. 8 teeth as ordered checkpoints, 4 still sugar puddles as hazards, then 1 portal. Hard limit 110 s of play.
2. **Field:** 24 wide x 12 high, all visible on one screen with a fixed camera. Coordinates are (x, y) from the bottom left, so up arrow increases y.
3. **Brush:** starts at (1.5, 9.5), radius 0.4, speed 1.1 units per second. Arrow keys only, two keys together move diagonally at the same speed. It stops when the keys are released and cannot leave the field.
4. **Teeth (radius 0.8), in order:** T1 (4, 8), T2 (6.5, 6.4), T3 (9, 5.2), T4 (11.5, 4.5), T5 (14, 4.5), T6 (16.5, 5.2), T7 (19, 6.4), T8 (21.5, 8). Only the next tooth can be lit, by touching it. It glows and bounces gently (about 1 bounce per second). Lit teeth sparkle and stay lit.
5. **Sugar puddles (radius 0.8):** P1 (12.75, 6.5), P2 (15.8, 2.9), P3 (16.9, 7.6), P4 (21.3, 5.5). Each sits beside the path, about 2 units from the straight line between two teeth. Flat glossy pink-purple with a candy wrapper picture, no faces, no movement.
6. **Puddle touch:** counts when the brush circle overlaps the puddle circle. Play a soft bubble pop, show "Oops, sticky! Back you go. You can do it." for 2.5 s, and glide the brush over 0.8 s to the last lit tooth. Ignore movement and puddles during the glide. No lives, no penalty.
7. **Portal:** centre (23, 10), radius 0.9, a soft ring of sparkles. It is dim until T8 is lit, then opens. Touching it ends the go.
8. **Title screen:** "Brave Brush is ready. Let's make this smile shine!", a large picture of the arrow keys, and the four rules: "Use the arrows to move your brush." "Go to the glowing tooth." "Go around the sticky sugar." "Reach the sparkle door!" Any arrow key starts. It waits as long as needed.
9. **Messages:** at T4 show "You're doing great. Look at those sparkles!" At T8 show "The sparkle door is open!" Each stays 3 s, in large text at the top, without pausing play.
10. **Timer:** 110 s, hidden, starts on the first arrow press and keeps running during puddle glides. No countdown or warning.
11. **End screen:** the same for reaching the portal and for time running out: "Well done, Brave Brush!", a sparkling smile and a soft chime. Lasts 8 s, ignores all keys, then returns to the title.
12. **Reset:** on return, unlight all teeth, close the portal, put the brush at the start and clear messages. A key still held down must be released and pressed again to start the next go. A child who walks away is covered by the 110 s limit.
13. **Look:** big white teeth on soft pink gums arranged as one gentle winding smile, and a smiling toothbrush hero with a cape.
14. **Sound:** soft chime for each tooth, gentle bubble pop for puddles, soft chime at the portal and end screen. Low volume. No music stings, buzzers, alarms or sudden noises.
15. **Left out on purpose:** points, on-screen timer, leaderboard, game over screen.
16. **Check before use:** time goes with children aged 5 to 6 and 10 to 12, aiming for about 1 minute. If most run long, raise speed from 1.1 to 1.4. Check that the small keyboard handles two arrows at once and that puddles are easy to steer around.

Said to the creator: I've written the build plan for Brave Brush: 8 teeth, 4 still sugar puddles, a sparkle portal, and the same "Well done" ending whether or not a child finishes. Play stops at 110 seconds, and the end screen takes 8 more. If you call a child in early and someone else wants a turn, they may have to wait for that limit to run out. The speed and spacing are my starting estimates, so try a few goes on your waiting room keyboard and check the volume there.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":4,"time_limit_s":110,"turn_limit_s":null,"players_at_once":1}
