## Options

### 1. The Fraction Trail
- **Genre:** runner
- **Pitch:** A little explorer follows a treasure trail through stops named with fractions, in order from smallest to largest, steering around soft glowing puddles to reach a shining door.
- **Core loop:** Read the next fraction stop, walk to it with the arrow keys, steer around danger circles, return if caught and try again, then head for the door.
- **Why it fits:** It is the trail you described. A wide, safe first stretch lets new keyboard users practise before any danger appears, and the stop count gives every child a result. Ordering the fractions by size gives the class something to predict while watching.

### 2. Equal Friends Trail
- **Genre:** runner
- **Pitch:** The trail visits fractions in matching pairs, such as 1/2 then 2/4, then 1/3 then 2/6, with a glowing door after the last pair.
- **Core loop:** Reach a fraction, work out which equivalent fraction comes next on the fixed route, walk there while avoiding danger circles, and carry on.
- **Why it fits:** It practises equivalent fractions and gets the watching class thinking ahead. It asks more of a child who is also learning the arrow keys, and the stops still unlock in a set order, so it is not a marked quiz.

### 3. Three Islands to the Door
- **Genre:** runner
- **Pitch:** A short trail in three themed stretches (halves, quarters, then eighths), each a little trickier than the last, ending at the glowing door.
- **Core loop:** Clear a stretch stop by stop, dodge its danger circles, move on to the next fraction family and reach the door.
- **Why it fits:** The first stretch can be almost impossible to fail, so nervous children make visible progress early, while confident ones have a challenge near the end.

Ruled out: battle (A sword fight against a boss is not a treasure trail, and losing a fight in front of the class could upset some pupils.); tactics (A chess-piece puzzle with moving guards adds rules to learn and does not give the walking trail you asked for.)

## Pick

**The Fraction Trail.** It is the simplest to understand for a child who has never used arrow keys, fits a three minute turn if the trail is kept short, and stays closest to your idea. Danger spots should be few, well spaced and away from the start, with a cheerful look and no failure message, so being sent back feels like a small hiccup.

Said to the creator: Please check these before relying on them. (1) Timing: 28 turns of three minutes is 84 minutes before changeovers, so you may want to spread it over several sessions or shorten turns. (2) I have not confirmed that the tool can stop a turn at three minutes, show the stop count, or label stops with fractions. If it cannot, you could use a kitchen timer and count the stops yourself. (3) Leaderboard: the tool offers one for friends racing on their own copy, and I do not know that it works for turns on one shared PC. I also do not know that it can hide lower places. To keep any name from appearing at the bottom, I suggest leaving the in-game leaderboard off the whiteboard and writing up only the top three finishes, or one class best time with no names. (4) The stops are reached in a fixed order, so the game shows fractions but does not test whether a child understands them. Asking the class "which comes next, and why?" would add that.

## Prototype decisions

# The Fraction Trail: prototype decisions

## 1. Look
- A bright treasure island seen on the classroom PC and whiteboard, with a small explorer.
- Six large stops, each with a big, clear fraction label. The next stop is not highlighted, so pupils have to work it out.
- Danger spots are soft purple glowing puddles with clear edges. No monsters, flashing or harsh sounds.
- The end is a tall glowing golden door.

## 2. Story beats
1. "The treasure door is asleep. Wake the trail stones from smallest to largest."
2. Practice meadow: a wide, safe walk to the first stones.
3. Puddle path: puddles appear, with plenty of room to pass.
4. Last stretch: slightly narrower gaps, then the door lights up.
5. "You opened the door!"

## 3. Flow with times
Times are targets to check in playtesting.

| Time | What happens |
|---|---|
| Before the clock | A picture of the arrow keys and the rules. The teacher or pupil starts when ready. |
| 0:00 to 0:30 | Walk to 1/10, then 1/4. No puddles. |
| 0:30 to 1:30 | Walk to 2/5 and 1/2, passing 2 puddles. |
| 1:30 to 2:30 | Walk to 7/10 and 3/4, passing 3 puddles, then reach the door. |
| 3:00 | The go stops and the next child sits down. |

A confident player will probably finish much sooner.

## 4. Rules the player reads
- Use the arrow keys to walk.
- Visit the fractions from smallest to largest.
- Go round the puddles. If you touch one, you hop back to your last stop.
- You have 3 minutes. Every stop counts.

Order: 1/10, 1/4, 2/5, 1/2, 7/10, 3/4. A stop visited out of order does not light up or count, and carries no penalty. Stops already reached stay counted.

## 5. Scoring
- Main result: stops reached, out of 6.
- Finishers also get a time from start to door.
- The leaderboard is for the fastest finishes only. The intention is to show the top 3, with no full class list and no last place. Children who do not finish are not listed.

## 6. What happens at the end
- Reaching the door: it opens with a gentle sparkle, showing "6 of 6 stops" and the time.
- Time up: "Great exploring! You woke 4 stones" (using the child's own count). No "fail" or "game over".
- The screen then resets for the next child.

## 7. Playtest questions
- Can a child who has never used arrow keys reach the second stop within 30 seconds?
- Do pupils understand the order without extra help?
- Are the puddle gaps wide enough for beginners?
- Does being sent back feel exciting or upsetting?
- Do later players just copy the route they watched? If so, is that acceptable, or should the practice be about something other than remembering positions?
- Can the leaderboard show only the top 3? If not, should it be switched off?

Said to the creator: I've planned 6 fraction stops (1/10, 1/4, 2/5, 1/2, 7/10, 3/4), 5 puddles and a 3 minute go for each child, with no puddles until after the second stop. Please swap in any fractions your class knows better. Twenty-eight full goes could take up to 84 minutes plus changeovers, so you may want to spread them over a few sessions. Children watching may learn the route, so later players could have an advantage on the leaderboard. I'd like it to show only the top 3 finishers so nobody appears at the bottom. I haven't confirmed the tool can do that, and if it can't, I suggest leaving the leaderboard off.

## Build plan

# Build plan: The Fraction Trail

All sizes and positions below are starting values to tune in playtesting. Units are metres on a flat map, x from 0 (left) to 24 (right), y from 0 (bottom) to 14 (top).

1. **Genre and setup:** runner, PC, arrow keys only. One player at a time. The whole map fits on one screen with a fixed top-down camera, so the class can follow on the whiteboard.
2. **Look:** bright treasure island, small explorer, soft purple puddles with clear edges and a steady glow, tall golden door. No monsters, flashing or harsh sounds.
3. **Player:** walk speed 3 m/s, body radius 0.3 m. Releasing the keys stops the explorer at once. Start at (2, 2).
4. **Stops (6, in this order):** radius 0.9 m, large labels, no next-stop highlight.
   1. 1/10 at (6, 2)
   2. 1/4 at (9, 5)
   3. 2/5 at (14, 3)
   4. 1/2 at (19, 6)
   5. 7/10 at (14, 11)
   6. 3/4 at (8, 10)
5. **Stop rules:** only the next stop in order lights up and counts. An out-of-order visit does nothing and has no penalty. Reached stops stay counted.
6. **Puddles (5, still, radius 0.8 m):**
   1. P1 at (11.5, 5.6)
   2. P2 at (16.5, 3)
   3. P3 at (18, 9.5)
   4. P4 at (15.5, 8.5)
   5. P5 at (11, 9.2)

   Keep at least 2 m of clear walking width past P1 and P2, and at least 1.5 m past P3 to P5. No puddle within 1.5 m of a stop's edge, or anywhere on the route from the start through 1/10 to 1/4.
7. **Touching a puddle:** a soft sound, then the explorer hops back to the last reached stop (or the start). Control returns within 1 second. The clock keeps running. No lives and no fail message.
8. **Door:** at (3, 11). It stays dim and does nothing until all 6 stops are reached, then glows. Walking into it finishes the go.
9. **Before the clock:** show the story line "The treasure door is asleep. Wake the trail stones from smallest to largest.", a picture of the arrow keys and these rules:
   - Use the arrow keys to walk.
   - Visit the fractions from smallest to largest.
   - Go round the puddles. If you touch one, you hop back to your last stop.
   - You have 3 minutes. Every stop counts.

   The clock starts only when someone presses the start control.
10. **Time limit:** 180 s for each turn. Show the time and "stops: n of 6" on screen.
11. **Finish:** the door opens with a gentle sparkle and shows "You opened the door!", "6 of 6 stops" and the time from start to door.
12. **Time up:** show "Great exploring! You woke N stones" with the child's own count (use "1 stone" for one). Never show "fail" or "game over".
13. **Next child:** after either end screen, return to the rules screen with stops, position and clock cleared. Wait there for the next start.
14. **Leaderboard:** finishers only, fastest first, top 3 only. No full list, last place or non-finishers. If the tool cannot limit it to 3, switch the leaderboard off.
15. **Playtest checks:**
    - A new keyboard user reaches 1/4 within 30 s.
    - Pupils understand the order without help.
    - Beginners can get through the puddle gaps.
    - Being sent back feels exciting, not upsetting.
    - Note whether later players simply copy the route they watched.

Said to the creator: I've written the build plan: six fraction stops from 1/10 to 3/4, five still puddles, a golden door and a three-minute turn for each child. The map positions and sizes are my starting values, so try it yourself before the class does.

Two things to watch. The stops stay in the same places, so children watching may learn the route instead of comparing the fractions. Also, a top 3 leaderboard still names only some children. I've planned for it to be switched off if it can't be limited to three, and you may prefer it off anyway.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":5,"time_limit_s":180,"turn_limit_s":180,"players_at_once":1}
