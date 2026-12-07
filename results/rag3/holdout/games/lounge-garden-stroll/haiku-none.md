## Options

### 1. Spring Garden Stroll
- **Genre:** runner
- **Pitch:** A calm, mixed-reality walk through a pastel spring garden. Soft floating markers lead the resident from checkpoint to checkpoint along a gentle path, past blossoming trees and birdsong. Puddles are drawn as softly glowing ripples; stepping in one gives a gentle, friendly nudge back to the last marker with a soft chime and no penalty feeling. The walk ends at a pretty flower-covered archway that opens with petals drifting down.
- **Core loop:** Follow the next marker at the resident's own pace, step around the puddle ripples, reach a checkpoint, pause as long as wanted, and continue until the archway blooms.
- **Why it fits:** The runner genre is built around an ordered walk through checkpoints, which matches the 'follow little markers' request. Its hazard circles can become gentle puddles that nudge rather than fail, and its portal can become the archway. Mixed reality on Quest suits a lounge floor and keeps the real chair visible.

### 2. Garden Chess Walk
- **Genre:** tactics
- **Pitch:** A calm chess-style garden board where the resident moves a flower piece across a 6 x 8 grid of lawn squares, with soft guards that drift on a slow beat.
- **Core loop:** Move a piece to a glowing square while slow guards sway past, then rest until ready for the next move.
- **Why it fits:** Tactics offers a puzzle format with a board, but its guards move on a beat that would create rhythmic pressure, and the genre is oriented toward solving rather than walking. It fits the gentle theme less naturally than a walk and asks for more planning than the pitch describes.

### 3. Sword Garden Quest
- **Genre:** battle
- **Pitch:** A chaptered sword duel in a garden against one fixed boss, with a gentle fairy-tale tone.
- **Core loop:** Swing a sword at a slow garden guardian, dodge its moves, and advance through chapters.
- **Why it fits:** Battle is the only genre with an intended fixed opponent and combat. It is a poor match for a calm walk, requires swinging and dodging that can strain residents with walking frames, and implies a victory state that conflicts with the no-winner request.

Ruled out: battle (Combat, swinging and dodging conflict with a calm walk for residents aged 72 to 94 who use frames and sticks, and a boss fight implies winning and losing.); tactics (Its beat-driven guards add time pressure that conflicts with no clocks or countdowns, and its puzzle-solving focus does not match the walking request.)

## Pick

**Spring Garden Stroll.** Spring Garden Stroll uses the runner genre's ordered checkpoints, puddle hazards that gently return the player, and a portal ending, which map directly onto the request. It can run in mixed reality on Quest in the 4 m by 4 m lounge without hurrying the player, and it can be made free of scores, timers and winners.

Said to the creator: Recommended: runner genre, Spring Garden Stroll. Please confirm that the runner build will have no timers, scores, leaderboard or winner screen, and that stepping in a puddle only returns the player to the last marker with a gentle sound and no failure message. Also confirm the lounge floor is clear and the handrail side is set as the safe boundary. Carers should stay beside the resident throughout.

## Prototype decisions

# Spring Garden Stroll: Prototype Decisions

1. **Look**
   - A pastel spring garden rendered as a soft, low-contrast mixed-reality overlay on the real lounge floor.
   - Markers are gentle floating petal-shaped lights, pale gold, bobbing slowly.
   - Puddles are soft glowing ripples in pale blue, drawn flat on the floor so they read clearly from a seated or standing view.
   - Blossoming trees and pale green grass frame the path. Nothing flashes or moves quickly.
   - The end archway is pale stone covered in pink and white flowers.
   - The real chair, handrail and walls stay visible at all times. Passthrough is kept on, and the overlay never covers the floor edges.

2. **Story beats**
   - Beat 1: A soft birdsong begins and the first marker appears just ahead.
   - Beat 2: The path winds past blossoming trees, with a small pause point at each checkpoint.
   - Beat 3: Puddle ripples appear along the route. Stepping in one brings a gentle nudge back to the last marker with a soft chime.
   - Beat 4: The final marker leads to the flower archway, which opens with petals drifting down.
   - Beat 5: The garden stays calm and open. No closing message is required beyond a quiet fade.

3. **The flow, with times**
   - No clocks, timers or countdowns are shown or used anywhere.
   - Each checkpoint: the marker shines for as long as needed. The resident may stand still indefinitely.
   - Walking between markers: the resident moves at their own pace. The system waits, with no time pressure.
   - Puddle nudge: a chime plays, then the resident is gently guided back to the last marker over a short, soft transition. Nothing counts against them.
   - Ending: the archway blooms and petals drift for a calm, unhurried period. The experience then rests on the final view until the carer ends it.
   - Session length is set by the resident and carer, not by the game.

4. **The rules the player reads**
   - "Follow the little lights to walk through the garden."
   - "Take your time. Stop and rest whenever you like."
   - "If you step in a puddle, the garden will gently bring you back. There is no wrong way."
   - Text is large, short and read aloud by the carer if needed.

5. **Scoring**
   - None. No points, no scores, no ranking, no winner, no leaderboard.
   - Checkpoints are tracked only to know where to return after a nudge. They are never displayed as progress or compared.

6. **What happens at the end**
   - The archway opens with drifting petals and a soft chime.
   - No results screen. The view settles and the resident can simply stop.
   - Watching residents on the lounge TV see the same calm garden view, with no score overlay.

7. **Playtest questions**
   - Does the resident feel comfortable standing and walking on the lounge floor with the overlay?
   - Are the markers easy to see and follow from a seated or standing position?
   - Do puddle nudges feel gentle and non-punishing to the resident?
   - Does the resident want to pause and rest, and is that respected without prompting?
   - Does the walking frame or stick stay easy to use alongside the path?
   - Do watching residents enjoy the view without feeling any comparison?
   - Does the resident want to repeat the walk?

**Plan numbers:** 1 walkable unit (the garden route), 4 puddle hazards, no time limit, no turn limit, 1 player at a time.

Said to the creator: I've prototyped the Spring Garden Stroll as a calm mixed-reality walk with one garden route, four gently glowing puddles that nudge the resident back to the last marker, and no timers, scores or winner. The room stays visible throughout and the resident can pause for as long as they like. Please check the playtest questions with a carer before the first session.

## Build plan

# Build plan: Spring Garden Stroll (genre: runner)

1. Genre: runner, mixed reality on Quest, PC keyboard fallback not required for this session.
2. Walkable units: 1 (the garden route).
3. Puddle hazards: 4, drawn as soft glowing pale blue ripples flat on the floor.
4. Hazard effect: chime, then a short soft guided transition back to the last marker. No penalty state, no fail screen.
5. Checkpoints: ordered markers, tracked only to know the return point after a nudge. Never displayed as progress.
6. Markers: pale gold, petal-shaped, bobbing slowly. Visible from seated and standing eye height.
7. Time limit: none (null). No clocks, timers or countdowns anywhere.
8. Turn limit: none (null).
9. Players at once: 1.
10. Pausing: resident may stand still at any checkpoint indefinitely; the system waits with no prompt.
11. Passthrough: always on. Overlay never covers floor edges, handrail, walls or the real chair.
12. Motion: slow only. Nothing flashes or moves quickly.
13. Ending: flower-covered pale stone archway; petals drift down with a soft chime, then a quiet fade and the view rests until the carer ends the session.
14. Scoring: none. No points, scores, ranking, winner or leaderboard.
15. Spectator view: lounge TV mirrors the same garden view with no score overlay.
16. Text: large, short, readable aloud by carer. Rules: "Follow the little lights to walk through the garden." / "Take your time. Stop and rest whenever you like." / "If you step in a puddle, the garden will gently bring you back. There is no wrong way."
17. Floor assumption: cleared space about 4 m x 4 m, hard floor, handrail along one wall. Overlay sized to fit this area.
18. Session length: set by resident and carer, not by the game.
19. Audio: birdsong loop at start; soft chime on puddle nudge and on archway bloom.
20. Playtest checks to log: standing comfort on floor, marker visibility, nudge gentleness, pause respected, walking frame or stick clearance along path, spectator comfort, desire to repeat.

Said to the creator: Your Spring Garden Stroll build plan is ready. It is a calm, untimed mixed-reality walk for one resident at a time, with four gentle puddle nudges, no scores or winners, and a flower archway at the end. The build follows the approved prototype, including the no-clock rule and the spectator view on the lounge TV.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":1,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
