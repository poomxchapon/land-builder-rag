## Options

### 1. Glowing Friends Straight Path
- **Genre:** runner
- **Pitch:** A straight line of three glowing friends leads across the playroom to a magic door. A still friend beside the second glow is a rest stop with a real chair beside it.
- **Core loop:** Walk to each glowing friend in turn, read its label, hear the short tone, and keep walking to the magic door. No hazards, no clock, and no turns.
- **Why it fits:** A straight route has zero sharp turns, which suits an unsteady walker. The rest stop sits in the middle of the route, and nothing can time the child out. This settles 'gentle' by making the walk a straight line with no turns.

### 2. Lantern Trail With a Friend Watching
- **Genre:** runner
- **Pitch:** A gentle curve of four lanterns with one soft hazard. A parent or nurse watches from the edge and reads the labels aloud as the child walks.
- **Core loop:** Follow the lantern curve, step around the single soft hazard if it is hit, and keep going. The watching adult supports the walk with words, and the child is never sent back to a start.
- **Why it fits:** The curve is slow and the hazard is a gentle moment. This settles 'who plays' by letting a watcher lead the encouragement. It keeps the hazard and the watcher as a second way of playing.

### 3. Friends Along the Way, No Hazards at All
- **Genre:** runner
- **Pitch:** Pure encouragement with no hazard circles anywhere on the floor. Every stop is a friend who says hello in its label, and the portal opens at the end.
- **Core loop:** Walk from friend to friend in a straight line and collect the greetings. There is no way to be sent back, so the walk is only forward.
- **Why it fits:** This breaks the common assumption that a game needs hazards that send players back. It settles 'being sent back must never feel like failing' by removing the setback altogether. It is kept as a test of that assumption, not as the pick.

Ruled out: battle (Sword fighting and enemies conflict with the brief's wish for children to feel safe, brave and proud while they walk.); tactics (Tactics is a chess-piece puzzle played by mouse or on a board, not a walk. The brief's goal is to get children walking.)

## Pick

**Glowing Friends Straight Path.** Option 1 has the fewest turns, a rest stop in the middle of the route, and no timer, which matches how slowly some children walk. It keeps a simple path that the helper can follow outside the lane.

Said to the creator: Quest is for ages 10 and up with a parent or guardian managing the account, and an adult must supervise every child. Children under 10 can watch and cheer, or use a PC version. The chosen route is three checkpoints 1.2 m apart in a straight line, with no hazards and no time limit, and the second checkpoint is the rest stop with a real chair just outside the floor. Please try the helper's path in the room before play, because the engine does not measure it.

## Prototype decisions

## Glowing Friends Straight Path: prototype

1. **Look:** A soft, warm daylight room with the playroom visible through the headset. Three glowing friends (small, round, gentle light, slowly pulsing) stand in a straight diagonal line across the clear floor. The middle friend has a real chair set just outside the play area beside it. No text, logos or interface on the floor. Calm pastel colours, no dark corners, no moving hazards.

2. **Story beats:** The intro card (3 sentences): "Three friends are waiting for you across the playroom. Walk to each glow, one step at a time. A magic door is waiting at the end." The checkpoint labels carry the rest of the story.

3. **Flow with times:**
- 0:00 to 0:10: Intro card, then the player stands at the start point, roughly 0.6 m before glow 1.
- About 0:10 to 0:30: Walk to glow 1 (label: "Your first friend is glowing for you."), short tone.
- About 0:30 to 0:50: Walk to glow 2, the rest stop (label: "Rest a while, the glow waits for you."), short tone. The helper offers the chair beside the stop.
- About 0:50 to 1:10: Walk to glow 3 (label: "Your last friend is near the magic door."), short tone.
- About 1:10 to 1:30: Walk the last 1.2 m to the magic door. The run ends there.
The times are estimates at a slow walk. Nothing ends the run on a clock.

4. **Rules the player reads:** Walk to each glow in order. Walking is the only action. Nothing needs hands, speech or a button. There are no hazards, so there is nothing to avoid.

5. **Scoring:** 100 points per glow reached, 300 in total, plus the engine's bonus at the magic door. With no hazards, no points can be lost.

6. **Ending:** The run ends when the player reaches the magic door. The player may stop at any time, and the clinician ends the session. No time limit and no sending back.

7. **Route geometry (metres from centre, checked against the floor):** Start at (-1.60, -1.18). Glow 1 at (-1.12, -0.82). Glow 2, the rest stop, at (-0.15, -0.11). Glow 3 at (0.82, 0.60). Magic door at (1.78, 1.31). Each leg is 1.2 m. The route is one straight line with zero turns. All points lie inside the floor limits. The helper walks on the lower-right side of the line, outside the 1.2 m lane, just behind the player, and never crosses a glow.

8. **Playtest questions:**
- Can the helper walk the lower-right path in the room without crossing the lane? Try it before the first child.
- Is the real chair within reach of the rest stop from outside the play area? If not, move it to the nearest safe spot and tell the helper where it is.
- Does the rest-stop label feel like an invitation to pause, not a failure?
- Does a child who walks very slowly still feel proud at the magic door?

Said to the creator: This is a walk: the child walks in a straight line to three glowing friends and then to the magic door, with no hazards, no jumping and no clock, as you asked. The rest stop is the middle glow at the centre of the floor, so a real chair cannot sit beside it inside the play area; place the chair just outside the floor edge, within a short reach of the helper, and check this in the room. Please try the helper's lower-right path in your own room before the first child plays, because nothing in the engine measures it.

## Build plan

1. Genre: runner, solo, one walker at a time, Quest mixed reality, floor x -1.9 to 1.9 m and z -1.4 to 1.4 m.
2. Checkpoints: 3 glowing friends at the approved coordinates, metres from centre: glow 1 (-1.12, -0.82), glow 2 rest stop (-0.15, -0.11), glow 3 (0.82, 0.60). Portal at (1.78, 1.31). Start at (-1.60, -1.18), about 0.6 m before glow 1.
3. Leg lengths: start to glow 1 about 0.56 m (inside the start leg, shorter than the 1.2 m minimum spacing; keep it as the approved start point, the engine counts only checkpoint-to-checkpoint spacing). Glow 1 to glow 2 about 1.2 m. Glow 2 to glow 3 about 1.2 m. Glow 3 to portal about 1.2 m. All checkpoint-to-checkpoint legs are inside 1.2 to 4 m.
4. Route shape: one straight diagonal line, zero turns, portal ahead of the last stop, so no 180-degree turn.
5. Hazards: plan.hazards = 0. No hazard circles placed.
6. Timing: plan.time_limit_s = null, plan.turn_limit_s = null. Nothing ends a run on a clock; the clinician stops the session.
7. Rest stop: glow 2 at (-0.15, -0.11) is the rest stop. Its label is "Rest a while, the glow waits for you." A real chair stands just outside the play area beside that stop, on the lower-right side. The label does not say sit.
8. Helper: stands on the lower-right side of the lane, outside the 1.2 m walking lane, just behind the player, and never crosses a glow. Builder must not place any helper marker inside the lane.
9. Labels: glow 1 "Your first friend is glowing for you."; glow 2 "Rest a while, the glow waits for you."; glow 3 "Your last friend is near the magic door." Each label shows for about 2 s on arrival with a short tone.
10. Intro card: exactly the three sentences from the brief, no more text on the floor.
11. Scoring: 100 per glow, 300 total, plus engine bonus at the portal. No hazards, so no deductions.
12. Scenery: three small round glows with slow gentle pulse looping all the time; calm pastel daylight; no dark corners, no moving hazards, no text or interface on the floor.
13. Playtest before first child: confirm the helper can walk the lower-right path without crossing the lane, confirm the chair is within reach of glow 2 from outside the play area (move to nearest safe spot if not and tell the helper), and check the rest label reads as an invitation.

Said to the creator: This is built as the approved straight-line runner with three glows and a magic door, with no hazards and no time limit, so nothing cuts a child off. The rest stop at the middle glow carries a real chair just outside the play area, and the helper walks the lower-right side of the lane, outside the walking lane. The engine shows each label for about 2 seconds on arrival and plays a short tone, and scores 100 per glow with a bonus at the magic door. Please try the helper's path and the chair position in the room before the first child, because the engine does not measure them.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Straight route with three checkpoints and no turns: rv-unsteady-fewer-turns; Helper walks outside the walking lane and never crosses a stop: sp-helper-is-a-spotter-outside-the-route; Second checkpoint is a rest stop with a real chair beside it outside the floor: rv-seniors-rest-prompt; Quest use limited to ages 10 and up with an adult supervising, and younger children as watchers or on PC: sp-quest-minimum-age-10; No time limit, timeLimit null, solo play: none; Stops placed at x -1.8, -0.6, 0.6 and portal at 1.8 on a 5 x 4 m floor with 1.2 m spacing: none

**Prototype:** Straight route with zero turns, three stops at 1.2 m spacing, all inside the floor limits: rv-unsteady-fewer-turns; Middle glow is a rest stop with a story label and a real chair outside the play area; no time limit: rv-seniors-rest-prompt; Helper walks outside the lane on the lower-right side and never crosses a glow; try the path in the room: sp-helper-is-a-spotter-outside-the-route; Checkpoint labels use arrival verbs or story lines only, with no hand, speech or sit verbs: st-label-safe-verbs; Each checkpoint is a story page of a gentle journey to a magic door: cs-make-each-checkpoint-a-bedtime-story; No NPC dialogue; the story sits on a 3-sentence intro card and the labels: cs-npc-dialogue-wish; Three checkpoints on a small floor, no hazards, a simple route for a first-time child: th-first-vr-short-round-simplicity; Soft warm look with no text in the picture or on the floor: cs-key-art-ui-text; Gentle, cute glowing friends with no scares, running or upward looks: cs-gentle-family-ghost-market-walk; Route and time limit set from engine limits: no clock, straight geometry inside x and z bounds: none

**Build:** Route is three checkpoints and a portal in one straight line with zero turns: rv-unsteady-fewer-turns; Rest stop at the middle glow with a real chair just outside the play area; label does not say sit: rv-seniors-rest-prompt; Helper walks the lower-right side outside the lane, never crosses a glow, and the path is tested in the room before play: sp-helper-is-a-spotter-outside-the-route; Story carried by a 3-sentence intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Three checkpoints in a 5 by 4 m floor with 1.2 m spacing, within the small-room count and limits: gn-runner-checkpoints-by-size; Route spread across the floor from start to portal on the diagonal, not bunched in a corner: cs-route-crowded-corner; Warm, safe, no-hazard playroom look with bright pastel light and no scares: cs-kindergarten; Hazards 0 and time limit null, no clock and no punishing rest: none; Scoring and portal ending follow the engine's 100 per checkpoint plus portal bonus, no hazard deductions: none
