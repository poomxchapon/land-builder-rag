## Options

### 1. Glow Friends Straight Walk
- **Genre:** runner
- **Pitch:** A straight row of three glowing friends leads the child across the playroom to a magic door. Each friend is a still scenery model with a short label such as 'Come and say hi', and one label invites a rest at a stop beside a real chair.
- **Core loop:** Walk to each glowing friend in order. A hazard circle, if any, sends the child back a step with a gentle label, never a failure sound. Reaching the portal ends the walk.
- **Why it fits:** The walk is one straight line with no zigzag, which suits an unsteady walker. The time limit is null, so the child can stop and rest. The settles the unclear word 'walk': it means gentle steps along one line, not a race.

### 2. Out and Back Garden Path
- **Genre:** runner
- **Pitch:** The portal sits behind the last friend, so the child walks out to a garden, turns around and walks back to the magic door.
- **Core loop:** Walk out past two friends, turn at the far stop, and walk back to the portal. A rest stop sits in the middle of the walk.
- **Why it fits:** It gives a satisfying loop, but the turn is a full 180 degrees and the whole walk back is a second pass. It settles the unclear word 'route' by making the way home part of the play, but it has a sharp turn that an unsteady child must plan around with the helper beside them.

### 3. Friendly Grumble Battle
- **Genre:** battle
- **Pitch:** A calm sword battle against slow grunt scenery models in a single chapter, ending with a clear goal of clearing the room.
- **Core loop:** Swing the sword at slow enemies until the goal is met. The child stays mostly in place and swings.
- **Why it fits:** It settles the unclear word 'brave' by making bravery a fight, which breaks the assumption that the game must be walking. It is not picked because swinging a sword with a drip on a wheeled stand is risky and the brief asks for walking.

Ruled out: tactics (The brief asks for walking to a magic door. Tactics is a seated board puzzle with moving guards, so it would not get the children walking.)

## Pick

**Glow Friends Straight Walk.** Option 1 keeps the walk straight and short, has no clock, and lets a helper walk beside the child outside the lane. Option 2 adds a full turn that is risky for an unsteady walker. Option 3 is a fight, which the brief does not ask for and which is unsafe with drips.

Said to the creator: Children under 10 cannot use a Quest headset under Meta's minimum age, so please check the ages before the sessions. For those under 10, a PC version with an adult beside them or a watching role for them would be safer. The game has no time limit, and a real chair will be placed beside the rest stop outside the play area. Please try the helper's path in the room before any child plays, because nothing in the engine measures it.

## Prototype decisions

## Prototype: Glow Friends Straight Walk

1. **Look**: A bright, calm playroom seen through the headset with the real room visible and only the floor changed. Three soft glowing friend figures stand in one straight line on the vinyl floor, with a magic door at the far end. Warm daylight, pastel colours, no sharp shadows. Scenery models are still; only gentle glow pulses. Real chair placed just outside the play area beside the second friend.

2. **Story beats**: The intro card (2-4 sentences) says the friends are waiting across the playroom and the magic door opens when everyone has said hello. Checkpoint labels carry the story: 'Come and say hi' (friend 1), 'Rest here a while, the chair is yours' (friend 2, rest stop, middle of route), 'Nearly there, the door is glowing' (friend 3). Final: the portal opens.

3. **Flow with times**: Start (0:00) intro card, about 10 s. Walk to friend 1 (about 0:15). Walk to friend 2 (about 0:35), rest stop beside the real chair, unlimited time. Walk to friend 3 (about 0:55). Walk to the portal (about 1:10). Walk pace 0.5 to 1 m/s is assumed, not measured. Total play is unlimited; the session ends when the play specialist stops it.

4. **Rules the player reads**: Walk to each glowing friend in order. Stay out of the hazard circles if any appear. A stop means you have arrived; no action is needed. Nothing ends the walk on a clock.

5. **Scoring**: 100 points per checkpoint reached, minus 25 per hazard hit, plus a bonus at the portal. The engine shows these points, but no fail state exists. No hazards are placed, so score is only checkpoint points and the portal bonus.

6. **What happens at the end**: Reaching the portal ends the walk with a short tone and a warm closing label. No failure sound is played anywhere. The play specialist stops the session when the child is tired.

7. **Playtest questions**: Can the child reach friend 1 without a helper's guidance? Does the rest stop feel like a welcome pause, not a failure? Is the helper's path beside the child clear of the walking lane? Do the labels appear long enough for a slow reader? Try the helper's path in the room before play, because the engine does not measure it.

**Floor and geometry**: Three stops in a straight line along x = -1.2, 0, 1.2 at z = 0 (2.4 m total spacing, within the 2.36 m per-gap limit for 3 stops, so spacing is 1.2 m each). Portal at x = 1.9, z = 0 (0.7 m beyond the last stop, within limits). No hazards. Helper walks on the z = 1.0 side, outside the walking lane, never crossing the route.

Said to the creator: The walk is a straight line with no turns, which suits an unsteady walker. Time limit is null, so nothing ends the walk on a clock. The engine scores 100 per checkpoint and a portal bonus, with no failure state; there are no hazards in this plan because a hazard would send the child back and you asked that being sent back never feel like failing. Place a real chair just outside the play area beside friend 2, and have the helper walk on the side of the route, not across it. Please try the helper's path in the room before the first child.

## Build plan

1. Genre: runner, solo, one walker at a time, on the 5 x 4 m ward playroom floor (usable x -1.9 to 1.9, z -1.4 to 1.4).
2. Time limit: null. Nothing on a clock ends or cuts off the walk; the session ends when the play specialist stops it.
3. Checkpoints: 3 glowing friend scenery models in one straight line on z = 0 at x = -1.2, 0 and 1.2 (1.2 m spacing, within the 1.2 to 2.36 m limit for 3 stops in a line).
4. Labels: friend 1 'Come and say hi'; friend 2 'Rest here a while, the chair is yours' (rest stop); friend 3 'Nearly there, the door is glowing'. Each label stays on screen about 2 s as the engine allows, so keep each label short.
5. Rest stop: friend 2 only. Place a real chair just outside the play area beside that stop, on the z = 1.0 side. No other stop may invite sitting.
6. Portal: magic door at x = 1.9, z = 0, 0.7 m beyond friend 3, inside the 1.9 m limit and the 1.2 to 4 m gap rule for the final leg. The final leg is straight, so it is not a turn.
7. Hazards: none. Hazard count is 0; the score is only checkpoint points plus the portal bonus.
8. Route shape: one straight line, zero sharp turns. Walk pace is slow, 0.5 to 1 m/s, and nothing in the build asks for running, jumping or looking up while walking.
9. Helper: walks on the z = 1.0 side, outside the 1.2 m walking lane (z -0.6 to 0.6), beside or just behind the player, never crossing the route. Keep 30 to 60 cm of clear space beyond the boundary.
10. Intro card: 2 to 4 sentences saying the friends wait across the playroom and the magic door opens when everyone has said hello. No dialogue or choices; the story lives on the intro card and the label order.
11. Ending: on reaching the portal, play a short tone and show a warm closing label. No failure sound anywhere. Being sent back is not used because there are no hazards.
12. Scoring display: 100 per checkpoint, portal bonus at the end. No fail state.
13. Sound: short built-in tones only; no voice or music is designed in.
14. Playtest before first use: walk the helper's path in the real room, check the labels can be read by a slow reader, and check the rest stop feels like a welcome pause.

Said to the creator: The build follows your approved prototype: three glowing friends in one straight line with a magic door at the end, no time limit, and no hazards, so nothing can send a child back. The only open point was the final leg, which is straight, so it adds no turn. Please walk the helper's path beside the player in your playroom before the first session, because the engine does not measure it.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a straight line, no zigzag, for an unsteady walker: rv-unsteady-fewer-turns; Helper walks beside the child outside the walking lane and never crosses a stop: sp-helper-is-a-spotter-outside-the-route; Rest stop in the middle of the route with a real chair beside it: rv-seniors-rest-prompt; Time limit null so nothing cuts the child off: none; Quest age floor of 10 with adult supervision or PC for younger children: sp-quest-minimum-age-10; Story on the intro card and checkpoint labels, no dialogue: cs-npc-dialogue-wish; Friendly bright theme with no jump scares, and indoor default lighting: un-default-lighting; Three options that differ in route shape and goal, with one breaking the walking assumption: rv-options-list-more-than-you-keep; Stops spaced within the 3 stop limit of 2.36 m and the 1.2 m lane on a 3.8 m wide floor: none

**Prototype:** Straight three-stop line with no turns: rv-unsteady-fewer-turns; Rest stop as a story checkpoint with a real chair beside it, placed in the middle of the route: rv-seniors-rest-prompt; timeLimit null, no clock ending the walk: rv-seniors-rest-prompt; Helper walks outside the walking lane, never crossing the route: sp-helper-is-a-spotter-outside-the-route; Labels use arrival verbs ('say hi', 'rest here') or story lines, no hand or speech verbs: st-label-safe-verbs; No NPC dialogue, story carried by intro card and labels: cs-npc-dialogue-wish; No hazards, gentle first round: th-first-vr-short-round-simplicity; Stops spaced 1.2 m apart within the 3-stop engine limit: none; Portal placed 0.7 m beyond the last stop, inside the floor limit: none

**Build:** No NPC dialogue; story on the intro card and labels: cs-npc-dialogue-wish; 3 checkpoints at 1.2 m spacing on a small floor: gn-runner-checkpoints-by-size; Single straight line, no zigzag, rest stop in the middle: cs-route-crowded-corner; Straight route with zero sharp turns for an unsteady walker: rv-unsteady-fewer-turns; Helper on z = 1.0 side outside the lane, never crossing the route: sp-helper-is-a-spotter-outside-the-route; Rest stop at friend 2 with a real chair beside it; no sit label elsewhere; time limit null: rv-seniors-rest-prompt; Friendly glowing scenery, bright soft light, no frightening imagery, slow pace: cs-gentle-family-ghost-market-walk; Bright, friendly theme with no battle or chase: cs-kindergarten; Stop spacing 1.2 m and portal at x 1.9 within the engine limits: none
