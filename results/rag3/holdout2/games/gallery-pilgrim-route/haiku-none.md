## Options

### 1. Shrine Walk
- **Genre:** runner
- **Pitch:** Visitors walk an ordered pilgrimage route across the 6 by 8 metre floor, stopping at shrines in sequence. Wandering spirits drift through the path; touching one sends the player back to the last shrine. The route ends at a glowing gate that opens the portal.
- **Core loop:** Walk to the next shrine, pause to light it, dodge drifting spirit hazards, reach the gate.
- **Why it fits:** Runner is built around ordered checkpoints, hazard circles that reset to the last checkpoint, and a portal finish, which maps directly onto the pitch. Quest mixed reality with real-floor walking matches the gallery setting, and the about four minute length suits the visit.

### 2. Lantern Vigil
- **Genre:** custom
- **Pitch:** A quiet procession where the player carries a lantern between shrines. Spirits are only pushed away while the lantern is lit, so the player must time movement around them. The mood is reverent and eerie.
- **Core loop:** Carry the lantern to a shrine, light it, cross the dark gap to the next shrine before the lantern gutters.
- **Why it fits:** Adds a distinct mechanic and mood, but the tool does not build custom games, so it cannot be delivered as specified and would need to be rebuilt as a runner anyway.

### 3. Chess Gate Procession
- **Genre:** tactics
- **Pitch:** Shrines sit on a 6 by 8 board and the player moves a piece through them while guards advance on a beat. The walk is replaced by a grid puzzle.
- **Core loop:** Move the piece onto each shrine while avoiding guards that step on the beat, then reach the gate.
- **Why it fits:** Uses the 6 by 8 board size, but the pitch is about walking a route on the real floor and watching the path, so a board puzzle drops the physical pilgrimage and the spirit-hazard feel.

Ruled out: battle (A sword battle with one fixed boss does not match a walk through shrines or the reverent, eerie tone; the pitch has no combat or single boss.); tactics (A chess-piece puzzle on a 6 by 8 board replaces the physical walk with a grid puzzle and loses the pilgrimage on the real floor.); custom (The tool builds only runner, battle, and tactics games, so a custom genre cannot be delivered here.)

## Pick

**Shrine Walk.** Shrine Walk is the only option the tool can build that keeps the core of the pitch: an ordered route on the real floor, spirits that send visitors back to the last shrine, and a glowing gate at the end. Its runner checkpoints and Quest mixed reality setup match the gallery, the boards and pillars, and the four minute session.

Said to the creator: I picked the runner genre (Shrine Walk) because it is the only option the tool supports that fits the pilgrimage. The spirits will send visitors back to the last shrine, and the route ends at the gate. Two things to confirm: the design will be built for Quest mixed reality on the 6 by 8 metre gallery floor, and the tool has no custom genre, so the lantern mechanic from the Lantern Vigil idea is not included. Also note that the tool does not show the player's view on the screen by the door, so you may need to arrange that separately.

## Prototype decisions

# Shrine Walk: Prototype Decisions

1. **Look**
   - Genre: runner, played in Quest mixed reality on the real 6 x 8 m gallery floor.
   - Bare wooden boards seen as a dim, reverent space. The two pillars are used as landmarks along the route.
   - Shrines are small glowing stone plinths with a soft candle-flame light. Unlit shrines are dark; lit ones glow warm amber.
   - Wandering spirits are pale, translucent forms drifting low, with a faint cold blue haze and quiet whispering.
   - The gate is a tall arch at the far end of the route, which brightens into a glow as the player approaches.
   - Fog and muted, desaturated colour keep the mood reverent and quietly eerie.

2. **Story beats**
   - Beat 1 (entry): The visitor is invited to walk a pilgrimage in silence. A soft voice explains the route.
   - Beat 2 (first shrine): The first shrine lights as the visitor reaches it, and the path ahead becomes visible.
   - Beat 3 (middle): Spirits gather more densely. Whispers hint at the ones who walked this path before.
   - Beat 4 (last shrine): The final shrine lights, and the gate begins to open.
   - Beat 5 (gate): The gate fully glows. The visitor passes through and the portal opens.

3. **The flow, with times**
   - 0:00 to 0:20: Intro, orientation, and first walk toward shrine 1.
   - 0:20 to 1:00: Light shrine 1, then walk toward shrine 2 while dodging the first spirits.
   - 1:00 to 2:00: Light shrine 2, then cross the middle section with denser spirits.
   - 2:00 to 3:00: Light shrine 3, then the final approach.
   - 3:00 to 3:40: Pass through the gate.
   - 3:40 to 4:00: Portal fade-out. A guide takes the headset back.

4. **Rules the player reads**
   - Walk the route in order. Shrines must be reached and lit one at a time.
   - Pause at a shrine for a few seconds to light it.
   - Touching a wandering spirit sends you back to the last lit shrine.
   - Reach the glowing gate after the last shrine to finish.
   - Stay calm and walk slowly. The route is meant to be reverent.

5. **Scoring**
   - No competitive score in the museum setting. Progress is shown as shrines lit (0 to 3) and whether the gate was reached.
   - Optional: a quiet count of resets is shown to the guide, not to the visitor.

6. **What happens at the end**
   - The gate opens into the portal and the visitor sees a closing image.
   - After about four minutes the scene fades out.
   - A guide removes the headset and resets the gallery for the next visitor.

7. **Playtest questions**
   - Is the route clear to a first-time adult visitor and to a teenager on a school trip?
   - Are spirit hazards dodgeable in a 6 x 8 m space without feeling cramped?
   - Does reaching a shrine feel meaningful enough to pause and light it?
   - Does the run fit about four minutes at a calm walking pace?
   - Does the mood read as reverent and quietly eerie rather than frightening?
   - Does the screen by the door show a clear view to people waiting in line?

**Plan numbers:** 3 shrines (units), 4 hazard spirits, no time limit, no turn limit, 1 player at once.

Said to the creator: I've written the Shrine Walk prototype as a runner in Quest mixed reality: three shrines in order, four wandering spirits that send you back to the last lit shrine, and a glowing gate at the end. It is planned for one player at a time and runs about four minutes, with no time or turn limit, so the guide can end it when the fade-out begins. The playtest questions focus on whether the route is clear, whether the spirits are dodgeable in 6 x 8 metres, and whether the mood stays reverent.

## Build plan

1. **Genre and device:** Build a runner in Quest mixed reality on the real 6 x 8 m gallery floor. Use the two pillars as landmarks.
2. **Session length:** Target about 4:00 total. Intro 0:00 to 0:20, shrine 1 by 1:00, shrine 2 by 2:00, shrine 3 by 3:00, gate by 3:40, fade-out 3:40 to 4:00.
3. **Shrines (units):** 3 shrines placed in order along the route. Each is a stone plinth that starts dark and turns warm amber when lit.
4. **Lighting rule:** The player must reach a shrine and pause for a few seconds to light it. Shrines must be lit one at a time, in sequence.
5. **Hazards:** 4 wandering spirits, pale translucent forms drifting low with a faint cold blue haze. Touching one resets the player to the last lit shrine. Place 1 spirit in the first section, and spread the remaining 3 across the middle section where density increases.
6. **Gate:** A tall arch at the far end of the route. It brightens as the player approaches and opens only after shrine 3 is lit.
7. **Finish:** Passing through the gate opens the portal and shows a closing image, then the scene fades out.
8. **Story beats:** (1) Silent invitation and route explanation with a soft voice. (2) Shrine 1 lights and the path ahead becomes visible. (3) Spirits thicken, whispers hint at earlier pilgrims. (4) Shrine 3 lights and the gate begins to open. (5) Gate fully glows, visitor passes through, portal opens.
9. **Look:** Dim, reverent space with fog and muted, desaturated colour. Keep the mood quietly eerie, not frightening.
10. **Limits:** No time limit, no turn limit, 1 player at a time.
11. **Scoring:** No competitive score shown to the visitor. Show progress as shrines lit (0 to 3) and whether the gate was reached.
12. **Guide display:** Track a quiet count of resets and show it only to the guide, not the visitor.
13. **Spectator screen:** Mirror the player's view to a screen by the door so people in line can see clearly.
14. **Playtest checks:** Confirm the route is clear to first-time adults and teenagers, spirits are dodgeable in 6 x 8 m without feeling cramped, lighting a shrine feels meaningful, the run fits about 4 minutes, the mood reads reverent rather than frightening, and the spectator view is clear.

Said to the creator: The Shrine Walk build plan is ready. It sets up 3 shrines, 4 wandering spirits, and an arch gate on your 6 by 8 metre floor, with the run timed to about four minutes. Reaching a spirit sends the visitor back to the last lit shrine, and the gate opens after the final shrine. A quiet reset count is shown only to the guide, and a screen by the door mirrors the view for people waiting in line.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
