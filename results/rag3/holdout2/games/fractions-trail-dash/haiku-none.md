## Options

### 1. Fraction Trail
- **Genre:** runner
- **Pitch:** A small character walks a treasure trail through ordered stops, each named after a fraction the class has learned (for example 1/2, 3/4, 2/3). Hazard circles send the player back a stop, so they learn to take care. The trail ends at a glowing door.
- **Core loop:** Walk to the next fraction stop using arrow keys, avoid the hazard circles, reach the stop, then continue to the glowing door before the three-minute timer runs out.
- **Why it fits:** It is a walk through ordered checkpoints, which is exactly the treasure-trail shape requested. It runs on the classroom PC with the keyboard, and the fraction stops fit the curriculum. Hazards that send the player back, rather than ending the run, keep it exciting without being harsh. A stop count gives a fair result for children who do not reach the door in time.

### 2. Chapter Sword Duel
- **Genre:** battle
- **Pitch:** Pupils fight a single boss across chapters, answering fraction questions to strike.
- **Core loop:** Swing the sword, dodge, and answer fraction prompts to damage the boss.
- **Why it fits:** It is strong on engagement, but it is built around one fixed boss and combat. That conflicts with the calm, ordered walk and the request to avoid public failure, since a losing fight is more visible and more discouraging.

### 3. Fraction Guard Puzzle
- **Genre:** tactics
- **Pitch:** Move chess-style pieces across a 6 x 8 board while guards step on a beat, using fraction reasoning to plan safe moves.
- **Core loop:** Plan each move around the guards' rhythm and reach the exit square.
- **Why it fits:** It is thoughtful and can teach fractions well, but it depends on planning under a beat, which suits a single expert player more than a keyboard-first group of 9 and 10 year olds with a three-minute limit.

Ruled out: battle (Combat with a fixed boss feels more like failing in public and does not match the calm walking-trail idea.); tactics (The beat-timed guard puzzle is demanding for a keyboard-first class with some pupils new to arrow keys, and it does not give a clear walking trail.)

## Pick

**Fraction Trail.** The runner matches the treasure-trail pitch directly, works with arrow keys on the classroom PC, and fits the three-minute turns. Its hazards reset the player to an earlier stop rather than ending the attempt, which keeps the mood exciting but not scary. A stop count gives every child a fair score when time runs out, and the leaderboard can record only fastest finishes, so no name ever sits at the bottom.

Said to the creator: The runner fits your treasure trail and the classroom PC. Each child gets three minutes; if they do not reach the glowing door, they keep their stop count. The leaderboard will show only the fastest finishes, so no one appears at the bottom. Because some pupils have not used arrow keys, the first stop can be a short practice walk with no hazards.

## Prototype decisions

# Fraction Trail: Prototype Decisions

1. **Look**
   - A single small character, seen from a simple top-down or side-on view on a plain, calm background (soft greens and browns, like a park or a field).
   - Each stop is a small glowing marker labelled with a fraction (for example 1/2, 3/4, 2/3), placed in a clear left-to-right or path order.
   - Hazard circles are soft amber rings, not red or black, so they read as caution rather than threat.
   - The final stop is a glowing door with a gentle pulse.

2. **Story beats**
   - Opening: a short line says the character is on a treasure trail and must visit each fraction stop in order.
   - Middle: each fraction stop, when reached, plays a small chime and shows the fraction with a one-word label such as "Halfway!" for 1/2.
   - Setbacks: touching a hazard circle sends the character back one stop with a gentle wobble and the words "Careful, try again."
   - Ending: reaching the glowing door opens it with a sparkle and a "Trail complete!" message.

3. **The flow, with times**
   - 0:00 to 0:10: title and a one-line instruction, with an arrow-key picture.
   - 0:10 to 3:00: the child walks the trail. The three-minute timer is visible in the corner.
   - At each stop: 1 second chime and label.
   - At 3:00 the run stops. If the door was not reached, the screen shows the stop count only.
   - 3:00 to 3:10: result screen, then reset for the next child.

4. **The rules the player reads**
   - Use the arrow keys to walk.
   - Visit the fraction stops in order.
   - Avoid the amber circles, because touching one sends you back one stop.
   - Reach the glowing door before time runs out.
   - Pupils who have never used arrow keys see a small on-screen key picture at the start.

5. **Scoring**
   - The score is the number of fraction stops reached.
   - Reaching the door gives a "Trail complete" result, with the time taken.
   - No names are shown at the bottom of any list. Only the top finish times are shown, and only if the teacher turns the leaderboard on. It is off by default.

6. **What happens at the end**
   - Finish or time-out, the screen shows the stop count and, if complete, the finish time.
   - The next child can begin after a short reset.

7. **Playtest questions**
   - Can a child who has never used arrow keys start walking within 30 seconds?
   - Do the amber circles feel like a fair warning rather than a scare?
   - Does the stop count feel like a satisfying result for a child who does not reach the door?
   - Do the fraction labels get read and remembered?
   - Does the leaderboard feel motivating or does it cause upset? Test with it off first.

**Plan numbers:** 6 fraction stops (units), 8 hazard circles, a 180-second time limit, no turn limit, one player at a time.

Said to the creator: I've written the prototype decisions for Fraction Trail: six fraction stops, eight amber hazard circles that send the child back one stop, a three-minute limit, and one player at a time on the classroom PC. The leaderboard is off by default, so no names are shown at the bottom, and the result is the stop count if the door is not reached in time. Playtest with a few pupils who have never used arrow keys first to check the key picture is enough.

## Build plan

1. Genre: runner. Platform: PC browser, keyboard arrow keys only. Quest mixed reality is not used for this build.
2. Fraction stops: 6 (units). Labels in order, for example 1/2, 3/4, 2/3, 1/4, 5/6, 3/8. Each stop plays a 1-second chime and shows a one-word label (for example "Halfway!" for 1/2).
3. Hazard circles: 8. Soft amber rings, not red or black. Touching one sends the character back one stop with a gentle wobble and the text "Careful, try again."
4. Ending: one glowing door at the end of the trail, with a gentle pulse. Reaching it plays a sparkle and shows "Trail complete!" with the finish time.
5. Time limit: 180 seconds (3:00), shown as a visible timer in the corner. No turn limit (turn_limit_s = null).
6. Players at once: 1.
7. Opening screen: 10 seconds, with a one-line instruction and a small on-screen arrow-key picture.
8. Time-out: at 180 seconds the run stops. If the door was not reached, show the stop count only.
9. Result screen: 10 seconds (3:00 to 3:10), then reset for the next child.
10. Scoring: score = number of fraction stops reached. Finish time is shown only when the door is reached.
11. Leaderboard: off by default. When the teacher turns it on, show only the top finish times, with no names.
12. Background: plain, calm, soft greens and browns (park or field style). Character: one small figure, top-down or side-on.
13. Accessibility: avoid harsh colours and sudden loud sounds. Keep motion gentle.
14. Build check: a child who has never used arrow keys should be able to start walking within 30 seconds (test with the on-screen key picture).

Said to the creator: The build plan for Fraction Trail is ready. It is a PC keyboard runner with 6 fraction stops, 8 amber hazard circles that send the character back one stop, a glowing door at the end, and a 3-minute timer per child. The leaderboard stays off by default and never shows names.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":8,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}
