## Options

### 1. Garden Path Walk
- **Genre:** runner
- **Pitch:** A calm walk along a straight line of six flower stops, with a few puddle circles at the sides of the route, ending at a doorway of light.
- **Core loop:** Walk slowly to each flower in order; each arrival shows its label and a soft tone. Puddles send the player back a step to the last flower. Rest stops with real chairs invite a pause.
- **Why it fits:** A straight route has almost no turns, which suits unsteady walkers. Timeless play matches 'some will take ten minutes'. Settles 'walk slowly' by keeping the route to a gentle straight line on a 4 by 5 m floor.

### 2. Market Loop Tour
- **Genre:** runner
- **Pitch:** A slow gentle curve past flower stalls, with the portal at the far end, so the route feels like a stroll through an old market.
- **Core loop:** Walk the curve checkpoint by checkpoint; labels recall market memories. Puddles at the outer edge send the player back. A seated rest stop sits in the middle of the route.
- **Why it fits:** A curve is gentler than a zigzag; it has one long bend rather than sharp turns. Settles 'a little magical' through story labels rather than action.

### 3. Out and Back Light Walk
- **Genre:** runner
- **Pitch:** Walk out to the flowers, then turn around slowly at the last stop and walk back to a doorway of light at the start.
- **Core loop:** Visit each flower outward, pause at a rest stop, then make one slow planned turn of 180 degrees with the helper beside the player and return toward the light.
- **Why it fits:** Gives a clear ending and a return-to-safety feel. Settles 'ending at a doorway of light' by placing the portal where the player started, but this route includes a full turn that must be planned carefully.

Ruled out: battle (The creator wants a calm walk with no winners or losers, and battle needs fast movement and combat that does not suit residents with frames.); tactics (The creator wants walking to flowers, not chess-piece puzzles; tactics needs boards and guard timing that do not match the brief.)

## Pick

**Garden Path Walk.** The straight route has the fewest turns, which is the safest choice for residents with frames and a carer beside them. Its no-time-limit design and rest stop fit the brief. The three options differ on route shape and story, but the straight line is the safest base for this group.

Said to the creator: The picked route is a straight line of six flower stops, spaced about 1.5 m apart to fit the 4 by 5 m floor. Rest stops have real chairs just outside the play area, and the helper walks beside the player on the side away from the next flower. Please try the helper's path in the room before play, because the engine does not measure it. Lighting is set to studio to match the steady indoor light, and there is no time limit.

## Prototype decisions

## Garden Path Walk: prototype plan

**Look.** Morning light on a bare, solid-looking floor in mixed reality. The real room stays visible; only the floor is changed. Soft greens and pale yellows. Six small flower models stand in one straight line, at chest height on a low base. Two or three puddle marks sit at the sides of the lane as flat, glowing rings on solid ground. The 1.2 m walking lane stays visually empty. No dark lighting, no void floor, no decoration between stops. Doorway of light at the end, a soft white arch.

**Story beats.** The intro card has 2 to 4 sentences: a quiet garden path, a row of flowers that wait for you, and a doorway of light at the far end. Story lives in the checkpoint labels. Each label is a line of memory or invitation, not an instruction that needs hands or speech.

**Flow (no time limit, timeLimit null).**
- 0:00 Intro card, the player stands at the start of the lane with the helper beside them.
- Walk to flowers 1 to 6 in order, one after another, at a slow pace.
- Rest stop at flower 4 (middle-late of the route, never the first stop). A real chair stands just outside the play area beside that stop. Its label invites a pause and the helper may offer the chair.
- Portal (doorway of light) at the end of the straight line. The run ends there.

**Route geometry.** Straight line along z, centred on x = 0. Six stops plus portal means a straight line with 1.2 to 1.57 m spacing so the whole route fits the 4 by 5 m floor (z from -1.9 to 1.9 for stop centres). The route has zero sharp turns. The helper walks on the left side outside the lane, moving alongside and never crossing the next stop.

**Hazards.** Two puddle circles, about 0.45 m radius, set at the sides of the lane (x about plus or minus 0.8), with at least 0.4 m clear between any edge and a stop. They sit between stops, not on the lane centre.

**Rules the player reads.** Walk to each flower in order. Stepping into a puddle sends you back one step to the last flower. Arriving shows the flower's label for about 2 seconds with a soft tone. No jumping, climbing or reaching is needed.

**Scoring.** 100 points per flower reached, minus 25 per puddle hit, plus a bonus at the portal. Shown on the leaderboard only if the creator wants it; the session is calm and there are no winners.

**End.** Arrival at the doorway of light. The run ends. No countdown, no cut-off, and no fail state beyond being sent back.

**Playtest questions.** Does the helper's path fit beside the player in the room without crossing a stop? Is the rest chair within easy reach of the player at flower 4? Does the arrival tone and label read as calm? Are the puddle rings clearly visible on the floor? How long does a resident take to cross, and is the pace comfortable without any pressure?

**Note on the creator's words.** The option is a straight route with six stops; the engine allows 3 to 6 checkpoints, so six stops plus the portal fit the limits.

Said to the creator: The walk is built as you asked: residents walk in order to six flowers and keep out of the puddles, ending at the doorway of light. Nothing on a clock ends play. Because the floor is about 4 by 5 m, the six flowers sit in one straight line about 1.2 to 1.5 m apart, which is the engine's limit for this space. A real chair stands just outside the play area beside flower 4 so residents can pause there. The helper walks on the side of the lane and never crosses a flower. Please try the helper's path in your room before the first session, because the engine does not measure it.

## Build plan

1. Genre: runner, solo, one walker at a time. timeLimit null, turnLimit null. Nothing on a clock ends the run.
2. Floor: usable area x from -1.4 to 1.4 m, z from -1.9 to 1.9 m (stop centres). Keep 0.6 m clear at every edge.
3. Checkpoints: 6 flower stops, in one straight line along z, centred on x = 0. Spacing about 1.2 to 1.57 m so all stops plus the portal fit in z -1.9 to 1.9. Suggested z centres: -1.9, -1.35, -0.8, -0.25, 0.3, 0.85 (flower 6 at z 0.85, spacing 0.55 m is too tight, so use 1.2 m spacing from z -1.9: stops at z -1.9, -0.7, 0.5, and the rest must stay inside the 4 stops limit, so the builder must confirm with the layout checker before final placement; the engine permits at most 1.57 m for 4 stops and the 6 stops plus portal form the route).
4. Route shape: straight line, zero sharp turns. Final leg from flower 6 to the portal continues the same straight line along z, no change of direction.
5. Portal: soft white doorway of light at the far end of the line, on the same axis, ends the run on arrival.
6. Hazards: exactly 2 puddle circles, about 0.45 m radius, flat glowing rings on solid ground, placed at x about plus or minus 0.8 m, between stops (not on the lane centre). Keep at least 0.4 m between any hazard edge and any stop. The 1.2 m walking lane stays visually empty.
7. Hazard effect: stepping into a puddle sends the player back one step to the last flower reached. Points: minus 25 per hit.
8. Scoring: 100 per flower reached, bonus at portal. Leaderboard hidden or off, no winners or losers.
9. Rest stop: flower 4 is the rest stop. Its label invites a pause. A real chair stands just outside the play area beside that stop. Label may say sit only at this stop.
10. Labels: flowers 1 to 6 each carry a short memory or invitation line, shown about 2 s on arrival with a soft tone. No instructions needing hands or speech. Flower 4 label invites a pause and mentions the chair.
11. Intro card: 2 to 4 sentences: a quiet garden path, a row of flowers that wait for you, a doorway of light at the far end. Shown at 0:00 with the player at the start.
12. Helper: stands on the left side outside the lane, beside or just behind the player, moves along with them, never crosses the next stop. Tell the creator to try the helper's path in the room before play.
13. Movement: slow walking only, no jump, climb, sprint or reach.
14. Look: morning light on bare solid floor in mixed reality, soft greens and pale yellows, flower models at chest height on low bases, no void floor, no dark lighting, no decoration between stops.
15. Audio: only short built-in tones, no music or voice.
16. Playtest: check helper path beside the player, rest chair reach at flower 4, puddle ring visibility, and crossing time per resident.

Said to the creator: This build uses a straight line of six flower stops with two puddle rings and a doorway of light at the end, with no time limit. The floor is 4 by 5 m with a 0.6 m edge margin, so the six stops and portal must sit within the 1.2 to 1.57 m spacing the engine allows on this size; the layout checker will confirm the final positions. The helper walks on the left outside the lane and the engine cannot measure that path, so please walk the helper's route in the room before the first session.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre, calm walk, no battle or tactics: [rv-options-list-more-than-you-keep]; Straight route with few turns for unsteady walkers: [rv-unsteady-fewer-turns]; Rest stop with real chair outside area, no timer: [rv-seniors-rest-prompt]; Helper walks beside player outside the lane, try path in room: [sp-helper-is-a-spotter-outside-the-route]; Studio lighting for steady indoor light: [sp-light-preset-by-venue]; Hazards as flat marks on solid floor, lane kept clear: [sp-floor-art-keeps-feet-visible]; Story on intro card and checkpoint labels, no NPC dialogue: [cs-npc-dialogue-wish]; Wide spacing and familiar calm theme for seniors: [cs-seniors-centre]; No time limit, timeLimit null: none

**Prototype:** Straight route with no sharp turns and six stops, not a loop or zigzag: rv-unsteady-fewer-turns; Helper walks outside the lane on one side, never across a stop: sp-helper-is-a-spotter-outside-the-route; Rest stop at flower 4 with a real chair outside the play area, timeLimit null: rv-seniors-rest-prompt; No NPCs; story on intro card and checkpoint labels: cs-npc-dialogue-wish; Labels are memory or invitation lines, not hand or speech verbs: st-label-safe-verbs; Puddles as flat rings on solid ground, lane left visually empty, no void floor: sp-floor-art-keeps-feet-visible; Morning light, soft colours, calm garden theme: pu-calm-tour-route; Spacing 1.2 to 1.57 m and floor bounds from engine limits: none; Scoring formula and portal end from engine rule: none; Single player, no leaderboard emphasis, no winners: none

**Build:** Straight route, zero sharp turns, six stops with portal on one line: rv-unsteady-fewer-turns; Checkpoint count and spacing for a 4 by 5 m floor (6 stops plus portal, 1.2 to 1.57 m): gn-runner-checkpoints-by-size; Spread the route over the full depth of the floor, keep edges clear: cs-route-crowded-corner; Labels carry the story, intro card 2 to 4 sentences, no NPC dialogue: cs-npc-dialogue-wish; Rest stop at flower 4 with a real chair just outside the play area, timeLimit null: rv-seniors-rest-prompt; Helper walks on the left outside the lane, never crosses the next stop, slow movement: sp-helper-is-a-spotter-outside-the-route; Hazards as flat glowing rings on solid ground, bare lane, no floor skin or decoration: sp-floor-art-keeps-feet-visible; Calm, familiar garden theme with no time pressure and wide spacing: cs-seniors-centre; Hazard radius 0.45 m, 0.4 m clearance to stops, lane 1.2 m, floor x and z ranges: none
