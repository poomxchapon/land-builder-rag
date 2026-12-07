## Options

### 1. Garden Path
- **Genre:** runner
- **Pitch:** A calm garden walk along the length of the room. Stepping-stone checkpoints light up one at a time, a few soft puddles mark places to steer around, and a garden doorway waits at the end.
- **Core loop:** See the next glowing stone, walk to it, steer around any puddle, watch a flower open, and carry on to the doorway. Go again if there is time.
- **Why it fits:** Widely spaced stones in a gentle zigzag invite longer strides and turns, with the route kept beside the parallel bars. Each flower gives visible progress, and a puddle reads as a small try again.

### 2. Lantern Evening
- **Genre:** runner
- **Pitch:** Light a row of lanterns in order across a quiet courtyard, ending at a warm doorway.
- **Core loop:** Walk to the next unlit lantern, light it, turn toward the following one, and finish at the door.
- **Why it fits:** Lanterns placed on alternating sides ask for repeated turns, and the lit trail shows how far the patient has come. A dim scene may be harder to read for some older patients.

### 3. Post Round
- **Genre:** runner
- **Pitch:** Deliver letters to a short series of front gates in order, avoiding wet paint, and finish at the post office door.
- **Core loop:** Find the next gate, walk there, turn to the next address, and finish the round.
- **Why it fits:** A familiar everyday errand with clear turns and a sense of purpose. The story adds more to take in, which may tire some stroke patients.

Ruled out: battle (Sword fighting a boss does not train walking, and swinging near parallel bars and a therapist is unsafe.); tactics (A board puzzle with timed guards does not call for longer steps, and beat pressure works against a calm session.); custom (The tool builds only the three listed kinds, and the walk already matches your idea.)

## Pick

**Garden Path.** Garden Path is the simplest to read and the calmest. Its targets can be spaced to encourage longer strides and wide turns, with few hazards so being sent back stays rare.

Said to the creator: Please check these before we build. (1) Expect the headset to follow the head and body, not the feet. The game cannot be relied on to measure step length or foot placement, or to know whether a foot touched a hazard. Wide spacing encourages longer steps, but you will need to judge them yourself. (2) The kinds of game I can build do not list a 10 minute pause with a well done message, so do not count on it. Use your own timer unless we confirm it can be done. (3) Please do not enter patient names in the game or its leaderboard. Names with walking times are health information. Keep them in your clinic records, following your clinic's privacy rules. Times are only comparable if the layout stays the same, and a faster time does not necessarily mean safer or better walking. (4) This is a game, not a tested medical device. You decide who is suited to wear the headset, especially with neglect, visual field loss, dizziness or poor balance. Stay within reach, and walk each layout yourself first. (5) Being sent back can add turning and fatigue near the bars, so we should keep hazards few and well away from them. (6) The 3 by 5 metre floor limits stride practice to short stretches between turns. How much of that width do the bars take up, and do any patients use a frame or stick?

## Prototype decisions

# Garden Path: prototype decisions

## 1. Look
- Mixed reality on Quest 3. The real room, parallel bars and physiotherapist stay visible, with no walls, sky or large scenery drawn over them.
- **Stones:** 6 flat, wide stepping stones. The next one glows warm yellow and has a thin ring, so it does not rely on colour alone. The one after shows faintly.
- **Puddles:** 2 soft blue circles with a clear rippled edge, flat on the floor.
- **Progress:** a small flower opens beside each reached stone and stays open for that walk.
- **Doorway:** a low-detail garden arch at the far end. It is a picture only, with nothing to duck under or step over.
- **Sound:** a gentle chime for a stone and a quiet drip for a puddle. No buzzers.

## 2. Story beats
1. The garden is quiet and the first stone glows.
2. Flowers open along the path as you go.
3. The doorway brightens after the sixth stone.
4. "Well done. You walked the garden path."

## 3. Layout and flow
**Layout (starting values, to be walked by you first)**
- The path runs along the 5 m length, beside the bars.
- Stones zigzag between about 0.4 m and 1.0 m out from the bars, leaving you room on the open side.
- Stones are about 0.8 to 0.9 m apart. This is a target distance, not a single step.
- Start is about 0.4 m from one end and the doorway about 0.4 m from the other.
- Puddles sit just outside two of the turns, off the direct line.

**Flow**
| Time | What happens |
|---|---|
| Before the clock | You fit the headset, check the path lines up with the bars, and the patient stands at the start. |
| 0:00 | First stone glows. |
| About 30 to 90 s per walk (a guess to test) | 6 stones in order, then the doorway. |
| After each walk | Well done screen. The patient turns slowly or rests, then goes again when you both are ready. |
| 10:00 | The game pauses and says well done. |

The 10 minutes is session time. Whether the clock can stop during rests needs checking in the build.

## 4. Rules the patient reads
- Walk to the glowing stone.
- Go around the puddles.
- Reach the garden doorway.
- Take your time. Rest whenever you like.
- Touched a puddle? Let's try again from your last stone.

**For you:** after a puddle, the patient should turn and walk back with your support, never step backwards. The headset follows head position, not feet. It cannot measure step length or tell where a foot lands, and leaning over a puddle may count as touching it.

## 5. Scoring
- No points, stars, ranking or leaderboard.
- The patient sees flowers opened and walks completed, if the build can count walks.
- The time for each walk is for your notes. It is not shown counting down or up while they walk, to avoid rushing.
- **Names:** do not enter patient names in the game. Write the time in your clinical record, which already identifies the patient. Alongside it, note walking aid, level of help, puddle touches and rests, so that weeks can be compared fairly. A faster time alone does not show better walking.

## 6. What happens at the end
- **Reaching the doorway:** all flowers stay open, a calm "Well done" appears with the walk time, and there is a "Walk again" choice.
- **Time up:** the game pauses with "Well done. Time to rest." An unfinished walk is not called a failure.
- **Stopping early:** you can stop at any point and nothing is lost from your written notes.

## 7. Playtest questions
Try it yourself first, then with staff, before any patient.
1. Do the stones and puddles stay in place relative to the bars for a full 10 minutes?
2. Can the patient reach the bars from every point of the path, with room for you beside them?
3. Does looking down at the floor targets affect posture or balance?
4. Can the next stone be found without large head turns, including by someone with reduced vision or attention on one side?
5. Does the spacing lead to longer steps, or only to more small ones?
6. Are the turns manageable on an easier week and a harder week?
7. Does being sent back feel gentle, and is the walk back safe?
8. Any dizziness, discomfort or distraction from the headset?

Said to the creator: I've planned Garden Path with 6 stones, 2 puddles, a doorway and a 10 minute session. Three things to know. First, please keep patient names out of the game and write times in your clinical records. Second, the headset tracks the head, not the feet, so it can encourage longer steps through target spacing but cannot measure them. Third, walk the route yourself before any patient does, checking alignment with the bars and how safe the walk back after a puddle feels. The spacing is a starting guess for your clinical judgement.

## Build plan

# Garden Path: build plan

1. **Setup.** Genre: runner, Quest 3 mixed reality (passthrough). One player. 6 checkpoints, 2 hazards, 600 s session. No walls, sky or large scenery. No leaderboard, points, stars or name entry.

2. **Coordinates.** Play area 3.0 m wide (x) by 5.0 m long (y). x is distance out from the patient side of the parallel bars, y is distance from the start end. Before each session the physiotherapist lines the path up with the bars and confirms it. The clock does not run during setup.

3. **Positions (x, y in metres).**
   - Start: (1.0, 0.4)
   - Stone 1: (0.4, 1.0)
   - Stone 2: (1.0, 1.6)
   - Stone 3: (0.4, 2.2)
   - Stone 4: (1.0, 2.8)
   - Stone 5: (0.4, 3.4)
   - Stone 6: (1.0, 4.0)
   - Doorway: (0.4, 4.6)
   - Every leg is about 0.85 m, about 5.9 m in total.

4. **Hazards.** Puddle A at (1.55, 1.6) and puddle B at (1.55, 2.8), each 0.20 m in radius. Both sit on the open side, outside a turn and off the direct line.

5. **Triggers (head position projected to the floor).** Stone drawn at 0.25 m radius, reached within 0.30 m. Doorway reached within 0.35 m, only after stone 6. Puddle touched within 0.20 m. Stones count only in order. These are starting values to tune by walking. Keep positions and radii easy to edit.

6. **Stone display.** Next stone: warm yellow glow with a thin ring. The one after: faint. Reached: glow off and a small flower opens beside it, on the bar side or flat enough that it does not look like an obstacle. Flowers stay open until the next walk starts.

7. **Puddle display and reset.** Soft blue, flat, clear rippled edge. On touch: one quiet drip and the text "Let's try again from your last stone." The last stone (or start) glows. Progress resumes when the head returns within 0.30 m of it. Puddles cannot trigger again until then. No teleport, fade, screen flash or lost flowers. The patient turns and walks back with support, never backwards.

8. **Doorway and sound.** Low-detail flat or open garden arch with nothing to duck under or step over. It brightens after stone 6. Gentle chime for each stone, quiet drip for a puddle, no buzzers.

9. **Text.** Large, high contrast, at about standing eye height, never covering the floor path, the bars or the physiotherapist.
   - Opening rules: "Walk to the glowing stone. Go around the puddles. Reach the garden doorway. Take your time. Rest whenever you like."
   - End of walk: "Well done. You walked the garden path." with the walk time and "Walk again".
   - Time up: "Well done. Time to rest."

10. **Timing.** Session clock: 600 s, starting when the first stone lights. Walk time: from first leaving the start to reaching the doorway. Neither is shown during a walk. At 600 s, pause the game and do not label an unfinished walk as failed. If the builder supports a pause for rests, it stops both clocks. If not, say so, and rests count towards both.

11. **Walk again.** After "Walk again", the patient turns and walks back to the start with support. Stones and puddles stay inactive until the head is within 0.30 m of the start. Then flowers close and stone 1 glows. The session clock keeps running during the walk back. Show completed walks if the builder can count them.

12. **Test before any patient (you, then staff).**
    - Path stays aligned with the bars for 10 minutes.
    - Bars are within reach from every point, especially at x = 1.0 m.
    - There is room for the physiotherapist beside the patient.
    - Next stone is easy to find, including with reduced vision or attention on one side.
    - Looking down does not upset posture or balance.
    - Leaning does not set off puddles by mistake.
    - Spacing gives longer steps, not just more small ones.
    - Turns and the walk back are safe.
    - No dizziness or discomfort.

Said to the creator: I've written the build plan, with 6 stones about 0.85 m apart and 2 puddles on the open side. Please check one thing early: stones 2, 4 and 6 are 1.0 m out from the bars, which may be too far for a patient to grab them. If so, move those stones closer, although that shortens the distance between targets. The headset tracks the head, not the feet, so judge step length yourself. Leave names out of the game and keep walk times in your clinical record. Walk it yourself, then with staff, before any patient does.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":2,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
