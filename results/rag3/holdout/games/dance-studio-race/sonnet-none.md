## Options

### 1. Spotlight Steps
- **Genre:** runner
- **Pitch:** A music video floor routine. Dancers hit glowing marks in order while weaving between neon danger circles, then burst through the portal.
- **Core loop:** Step to the next checkpoint, side step or cross step around the circles, get sent back if you clip one, finish at the portal and post your time.
- **Why it fits:** Checkpoints placed in zigzags with circles between them produce side steps, pivots and quick changes of direction like a warm up. Tight turns reward footwork more than flat-out sprinting.

### 2. Warm Up Ladder
- **Genre:** runner
- **Pitch:** A course in three sections that build like a class: wide easy steps, then quicker side to side weaving, then a tight turning finale before the portal.
- **Core loop:** Clear each section's checkpoints in order, learn where the circles catch you, and shave seconds on the next turn.
- **Why it fits:** It feels like a real warm up and gets harder gradually, which suits a first go in a headset. It is a longer run, so 24 dancers get fewer turns.

### 3. Mirror Match
- **Genre:** runner
- **Pitch:** Two matching courses, left and right images of each other, in two separated lanes so a pair can race side by side.
- **Core loop:** Two dancers start on a call, each runs their own copy, and both times go on the leaderboard.
- **Why it fits:** Head to head racing suits a competitive group. Mirrored layouts need checking for equal difficulty, and a visible rival may tempt dancers to rush or drift.

Ruled out: battle (A sword fight against a boss does not give ordered points, danger zones or a footwork race.); tactics (A chess-piece puzzle on a board is about planning, not moving around the studio.); custom (The runner already covers checkpoints, danger zones and a portal.)

## Pick

**Spotlight Steps.** It is short enough for 24 dancers to have several turns on four headsets, gives one shared course so times compare fairly, and gets feet moving through the layout itself. It can borrow the gentle opening from Warm Up Ladder.

Said to the creator: Before we build: (1) Jumping and twisting can't be required or detected as moves. Danger zones are circles on the floor, and jumping over one may still count as a hit. I will design for side steps, pivots and weaving. Add jumps or twists to your own off-headset warm up. (2) I have not described any music syncing, so plan to play your own track through the studio speakers, loud enough for energy but not so loud that a stop call is missed. (3) For safety, I advise no more than two dancers in headsets on the floor at once, in two lanes about 3 m by 7 m, with a 2 m gap between them and 1 m to the side walls. Use the other two headsets as charged spares. Give each lane an adult or senior spotter with the authority to call stop, and keep everyone else off the lanes. Seeing the room in mixed reality does not guarantee a dancer will notice a wall, mirror or person while racing. (4) Test all headsets beforehand in the actual studio: large mirrors can upset headset tracking, so you may need to curtain them, and check that the course stays put. (5) A fastest-time prize encourages sprinting. Set a rule of dance steps only, no running, diving or leaps, in indoor shoes with good grip. (6) Check Meta's current age and account rules for 12 to 16 year olds, get parental consent, fit and wipe headsets between turns, and stop anyone who feels dizzy or sick.

## Prototype decisions

# Spotlight Steps: prototype decisions

## 1. Look
- Mixed reality: the real studio, mirrors and walls stay visible.
- Music video style: glowing numbered marks, neon pink danger circles, a bright portal. The next mark is the brightest thing on the floor.
- Music comes from the studio speaker. The course does not depend on the beat.

## 2. Story beats
1. **Call time:** "You're on. Hit your marks."
2. **Verse (marks 1 to 3):** wide zigzags that teach the side step.
3. **Chorus (marks 4 to 7):** tighter turns with circles that call for cross steps and pivots.
4. **Finale (marks 8 to 10):** quick changes of direction, then the portal.

## 3. Floor and flow
**Two dancers at once, not four.** Each has a course area 3 m wide and 8 m long, with a 2 m empty strip between the areas and 1 m clear to the walls and mirrors. Tape both areas on the floor. Both use the same layout.

One adult spotter watches each area. The other two headsets are fitted to the next pair, or charged.

| Stage | Time |
|---|---|
| Fit headset, check the course lines up with the tape | 60 s |
| Read the rules, stand on the start | 20 s |
| Run (target) | 45 to 90 s |
| See time, hand over, wipe headset | 30 s |

Allow 3 minutes per pair. One round for 24 dancers is about 36 minutes, and two rounds about 72 minutes.

## 4. Rules the player reads
1. Hit the marks in order, 1 to 10.
2. Touch a pink circle and you go back.
3. Dance steps only: side step, cross step, pivot. No running, jumping or diving.
4. Stay inside your tape. If a spotter calls "Freeze", stop at once.
5. Reach the portal as fast as you can.

Jumps and twists are not scored or required. Circles are avoided by stepping around them.

## 5. Scoring
- Time from start to portal. Fastest wins.
- Going back costs time, with no extra penalty.
- Each dancer's best of two runs counts.
- A spotter voids a run for running, jumping or leaving the area, and the dancer gets no replacement run.
- No time limit. A spotter can end a run that stalls.

## 6. What happens at the end
- The portal bursts with light and the time appears.
- The time goes on the leaderboard. Keep a whiteboard copy as well, covering all headsets.
- The fastest dancer picks the music for the end of term show. For a tie, each tied dancer gets one more run.

## 7. Playtest questions
1. Do the course and tape line up on all four headsets?
2. Are 3 m wide areas roomy enough for the turns, with arms out?
3. Does anyone drift toward the other area or a mirror?
4. Is it a warm up, or do dancers just rush? If they rush, widen the zigzags less and add more side steps.
5. Is a run between 45 and 90 seconds?
6. Are the circles and next mark easy to see without staring at your feet?
7. Do mirrors or the sprung floor upset tracking?

Said to the creator: I've planned 10 marks and 8 danger circles, with two dancers going at once on separate taped areas and a spotter for each. I wouldn't put all four headsets on the floor together: competitive teenagers changing direction need the buffer space. One change from your brief: the circles call for side steps, cross steps and pivots, not jumps, which keeps a race on a 10 m floor safer. Before games day, test all four headsets in the studio, warm the dancers up first, and check Meta's age and parental account rules for your 12 year olds.

## Build plan

1. **Game type:** runner, Quest 3 mixed reality with passthrough on, so mirrors and walls stay visible. One dancer per copy. No time limit, no turn limit, no beat sync. The studio speaker plays the music.
2. **Studio layout (10 m x 10 m):** across the width: 1 m clear, 3 m course A, 2 m empty strip, 3 m course B, 1 m clear. Along the length: 1 m clear, 8 m course, 1 m clear. Both courses face the same way and use the same layout.
3. **Coordinates:** in metres inside one 3 x 8 course. x runs from 0 (left tape) to 3 (right tape). y runs from 0 (start end) to 8 (far end). Line up the start point and forward direction with the tape before every run.
4. **Start:** (1.5, 0.3), facing +y. Text: "You're on. Hit your marks."
5. **Marks (10, radius 0.2 m, taken in order):**
   - Verse: 1 (0.6, 0.8), 2 (2.4, 1.5), 3 (0.6, 2.2)
   - Chorus: 4 (2.2, 2.9), 5 (0.8, 3.6), 6 (2.2, 4.3), 7 (0.8, 5.0)
   - Finale: 8 (2.3, 5.7), 9 (0.7, 6.4), 10 (2.3, 7.1)
6. **Portal:** (1.5, 7.7), radius 0.25 m. It opens only after mark 10.
7. **Danger circles (8, static, radius 0.2 m):**
   - H1 (1.5, 1.15)
   - H2 (1.5, 1.85)
   - H3 (1.4, 2.55)
   - H4 (1.5, 3.25)
   - H5 (1.5, 3.95)
   - H6 (1.5, 4.65)
   - H7 (1.5, 6.05)
   - H8 (1.5, 6.75)
8. **Intended route:** from each mark, side step or cross step across at that mark's depth, passing between circles, then step forward to the next mark. The gap between neighbouring circles is about 0.3 m. Check that this works with the headset's tracked position, and shrink the circles to 0.15 m radius if clean steps still trigger them.
9. **Sent back:** touching a circle returns the dancer to the last mark reached (to the start if none). Nobody is moved virtually: show that mark glowing, and the run resumes when the dancer walks back onto it. The timer keeps running, with no extra penalty. Circles cannot trigger again until the dancer is back on that mark.
10. **Look:** numbered glowing marks, with the next one brightest and pulsing. Neon pink circles, flat on the floor. A bright portal that bursts with light at the finish. No effects that block the view of the room, the other course or the mirrors.
11. **Rules screen (before start):**
    - Hit the marks in order, 1 to 10.
    - Touch a pink circle and you go back.
    - Dance steps only: side step, cross step, pivot. No running, jumping or diving.
    - Stay inside your tape. If a spotter calls "Freeze", stop at once.
    - Reach the portal as fast as you can.
12. **Timer and finish:** the timer starts when the dancer leaves the start and stops on entering the portal. Show the time and post it to the leaderboard.
13. **Scoring run by adults:** best of two runs counts. A spotter voids a run for running, jumping or leaving the area, with no replacement run. A spotter can end a stalled run. Tied dancers each get one more run. Keep one whiteboard leaderboard covering all four headsets.
14. **Session:** two dancers at once, one adult spotter per area, the other two headsets being fitted or charged. About 3 minutes per pair, 36 minutes per round of 24, 72 minutes for two rounds.
15. **Test before games day:** check alignment on all four headsets, tracking near mirrors and on the sprung floor, turning room with arms out, drift toward the other area, and run times against the 45 to 90 second target.

Said to the creator: The build plan is ready: two taped 3 m x 8 m courses, each with 10 marks, 8 pink circles and the portal. I chose that touching a circle sends a dancer back to their last mark, not all the way to the start, so change that if you want it harsher. Two things to test early. First, the gaps between circles are tight (about 0.3 m), so walk the course in a headset and shrink the circles if clean steps set them off. Second, I expect fit teenagers may finish well under the 45 second target, because the course is short. Time a few runs before games day. Spotters still need to enforce the no running and no jumping rule.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":10,"hazards":8,"time_limit_s":null,"turn_limit_s":null,"players_at_once":2}
