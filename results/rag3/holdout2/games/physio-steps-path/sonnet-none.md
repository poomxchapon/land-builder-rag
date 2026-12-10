## Options

### 1. Garden Stepping Path
- **Genre:** runner
- **Pitch:** A calm garden path across the treatment room. The patient steps to stones in order, steers around a few flower beds, and finishes at a glowing portal.
- **Core loop:** Find the next stone, plan the step, move there at your own pace, see it light up, then look for the next. Entering a flower bed returns you to an earlier point on the path.
- **Why it fits:** It directly practises stepping to targets in sequence. A short path inside 3 x 4 m with wide gaps and few hazards can feel achievable, and the portal gives a clear finish.

### 2. Three Short Crossings
- **Genre:** runner
- **Pitch:** Three very short paths, each ending at its own portal, ordered from straight and open to gently curved with hazards. You choose which one the patient does.
- **Core loop:** Pick a path to suit the patient today, step through its checkpoints, reach the portal, rest, and decide with the therapist whether to do another.
- **Why it fits:** Frequent finishes help patients feel capable, there are natural rest points within five minutes, and difficulty can match a wide range of ability. Repeating the same path allows like-for-like comparison.

### 3. Lantern Trail
- **Genre:** runner
- **Pitch:** An evening trail where each checkpoint lights a lantern, with large puddles to step around on the way to the portal.
- **Core loop:** Step to the next lantern, watch the trail brighten behind you, avoid the puddles and light the way to the portal.
- **Why it fits:** Visible progress rewards every step, so a session stopped partway can still feel like an achievement.

Ruled out: battle (Sword fighting a boss does not train stepping to targets, and it invites fast swings and lunges that add fall risk.); tactics (It is a board puzzle with guards moving on a beat. It adds time pressure and does not practise stepping across your floor.)

## Pick

**Three Short Crossings.** Stroke patients aged 40 to 85 will vary widely, and a short path means most can reach a portal well within five minutes. A setback costs little, and you can progress difficulty week to week while keeping one path unchanged as your timing benchmark.

Said to the creator: Please check these before using it with patients. (1) I have not confirmed that the tool can force a stop at five minutes. Until you have tested that, run your own timer and end the session yourself. (2) I have also not confirmed that it saves times per patient from week to week. A leaderboard is not a clinical record, so plan to note times yourself, use initials or codes instead of names, and follow your clinic's data rules. (3) Hazards that send the patient back may mean extra walking and turning, which can add fatigue, frustration and fall risk. I suggest few hazards, placed well apart, and a walk-through yourself to see exactly where a patient is sent. (4) Mixed reality keeps the room visible but can narrow or alter vision. Screen for visual field loss, neglect, dizziness, seizure history and balance, keep hands-on spotting, and check the headset maker's health warnings. (5) To keep it unrushed, avoid showing patients a time or ranking if you can. Faster is not always better movement, so also note stumbles, assistance needed and rests. This is a practice game, not a validated assessment or medical device.

## Prototype decisions

# Three Short Crossings: prototype decisions

## 1. Look
- Mixed reality on Quest, with the treatment room kept in clear view.
- Paths fit inside the 3 x 4 m clear floor, with a margin at the edges for the therapist to walk beside the patient.
- Checkpoints are large, flat, high-contrast circles with big numbers. The next one is brightest.
- Hazards are flat circles in a clearly different colour and pattern, so colour is not the only cue. Nothing moves or jumps out.
- Each path ends at a calm, steady portal with no flashing.

## 2. Story beats
1. **First Crossing:** a straight, open path. "You're on your way."
2. **Second Crossing:** a gentle curve with two hazards. "Take the bend at your own pace."
3. **Third Crossing:** a gentle winding path with three hazards. "Choose each step."

Every portal says: "You made it across. Well done."

## 3. Flow and times
The times are estimates to test, not targets for the patient.

| Stage | What happens | Time |
|---|---|---|
| Set-up | Therapist checks the floor and headset fit, picks a path, stands beside the patient | Before the clock |
| Crossing | 4, 5 or 6 checkpoints in order | About 40 to 90 s |
| Rest | Patient rests, seated if needed, and decides with the therapist whether to go again | About 60 s |
| Stop | Play ends at 5:00, even mid-path | 300 s maximum |

The five minutes includes rests. A patient may do one path only, or repeat the same one.

## 4. Rules the player reads
1. Step to the circles in number order.
2. Keep out of the patterned circles. Touching one sends you back.
3. Reach the portal to finish.
4. There is no hurry. Stop whenever you like.

## 5. Scoring
- No points, stars or countdown on the patient's view.
- The time for each completed crossing is recorded for the therapist.
- Compare only the same path with the same patient.
- An unfinished crossing is noted as unfinished, with no time compared.
- Therapist's paper log: patient initials, date, path, time, times sent back, support given. A faster time alone may not mean better stepping.

## 6. What happens at the end
- **At a portal:** a gentle glow and the well done message, then rest.
- **At five minutes:** play stops with "That's enough for today. Good work." The therapist steadies the patient before the headset comes off.

## 7. Playtest questions
Try these yourself, without a patient, before clinical use.
1. Where does a hazard send you, and does getting back there need a tight turn or backward step?
2. Does the five-minute stop cover the whole session, including rests and path changes, or restart with each path?
3. Are saved times kept week to week and separated by patient and path?
4. Can the circles and numbers be read when looking down only slightly?
5. Does looking down in the headset affect balance?
6. Are the circles large and far enough apart for short or uneven steps?
7. Is there room to spot on either side at every point of all three paths?
8. Does any on-screen timer make the player feel rushed?

Said to the creator: I've planned three crossings with 4, 5 and 6 checkpoints (15 in all), and 0, 2 and 3 hazards (5 in all), with a 5 minute stop and no per-step time limit. Please check three things before a patient uses it. First, confirm the stop covers the whole session and doesn't restart with each path; until then, keep your own 5 minute timer. Second, I can't promise that times will be stored per patient week to week, so keep a written log. Third, walk the hazard send-back yourself, because turning or stepping backwards could be a fall risk. If it is, use the First Crossing, which has no hazards.

## Build plan

# Build plan: Three Short Crossings

Items marked **Must** are safety or measurement needs. If the builder cannot do one, say so before any patient use.

1. **Game type:** runner, Quest mixed reality, room visible at all times. One patient plays, with the therapist spotting.
2. **Floor:** 3.0 m wide by 4.0 m long. Positions below are (x, y) in metres: x is distance from the centre line (negative is left), y is distance from the start end. Keep every circle within x = -0.9 to 0.9, leaving at least 0.6 m at each side.
3. **Sizes:** checkpoint radius 0.20 m, hazard radius 0.15 m. All flat on the floor.
4. **First Crossing (4 checkpoints, 0 hazards):**
   - Start (0, 0.4)
   - Checkpoints (0, 1.0), (0, 1.6), (0, 2.2), (0, 2.8)
   - Portal (0, 3.5)
   - Message: "You're on your way."
5. **Second Crossing (5 checkpoints, 2 hazards):**
   - Start (-0.3, 0.4)
   - Checkpoints (-0.3, 0.9), (-0.15, 1.4), (0.05, 1.85), (0.2, 2.35), (0.3, 2.85)
   - Portal (0.3, 3.45)
   - Hazards (0.45, 1.3), (-0.45, 2.35)
   - Message: "Take the bend at your own pace."
6. **Third Crossing (6 checkpoints, 3 hazards):**
   - Start (0, 0.4)
   - Checkpoints (0.25, 0.85), (0.3, 1.35), (0.05, 1.8), (-0.25, 2.2), (-0.25, 2.7), (0, 3.15)
   - Portal (0, 3.65)
   - Hazards (-0.45, 1.2), (0.55, 2.25), (-0.7, 3.2)
   - Message: "Choose each step."
7. **Path choice:** the therapist picks any of the three in any order and can repeat one. Nothing is locked, and no path starts automatically.
8. **Checkpoints:** large numbers, high contrast, taken in order. The next one is brightest. No time limit per step.
9. **Hazards:** a different colour and a striped pattern, never moving. Touching one sends the player back to the last checkpoint reached (to the start if none). No loud sound or flash. **Must:** on a real floor the patient has to walk there, so allow them to take any route at any pace while the therapist guides them. Walking back may need a turn or a backward step.
10. **Portal:** steady gentle glow, no flashing. Message: "You made it across. Well done." Then a rest screen with no countdown (about 60 s suggested).
11. **Session stop (Must):** one 300 s clock starts with the first path. It keeps running through rests, path changes and restarts. At 300 s play stops, even mid-path, with "That's enough for today. Good work." The room stays visible.
12. **Therapist stop (Must):** the therapist or patient can stop at any moment.
13. **Patient view:** no timer, countdown, points, stars or leaderboard.
14. **Records (Must):** for each attempt save patient code or initials, date, path, crossing time in seconds, times sent back, and finished or unfinished. Keep records week to week. Give unfinished attempts no comparison time. Compare only the same patient on the same path. Note support given on paper.
15. **Test without a patient:** walk all three paths, trigger all 5 hazards, let the 300 s stop happen mid-path, and reopen the game to check records remain. Check that you can spot from both sides and read the numbers with only a slight downward look.

Said to the creator: I've written the build plan: three paths with 4, 5 and 6 checkpoints, 0, 2 and 3 hazards, and one five-minute stop that includes rests.

Please check these before using it with patients:
- **Saved times:** I haven't confirmed that the tool can keep records per patient and path from week to week. Keep your paper log until you've seen it work.
- **Five-minute stop:** test that it doesn't restart when you change paths.
- **Being sent back:** on a real floor the patient has to walk back, which may mean turning or stepping backwards. Decide whether that is safe for each person.
- **Distances:** the circle sizes and spacing (about 0.5 to 0.6 m) are my starting estimates, not clinical guidance. Adjust them to your patients' step length.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":15,"hazards":5,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
