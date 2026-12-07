## Options

### 1. Dig Site Trail
- **Genre:** runner
- **Pitch:** A mixed-reality walk across the 8 x 6 metre room where each child is an archaeologist visiting Roman dig sites in order. Checkpoints are marked as excavation pits, and hazard circles are collapsed trenches that send the player back to the last site with a gentle note. The portal at the end opens onto a Roman gateway.
- **Core loop:** Walk to the next numbered dig site, uncover a short fact card on arrival (e.g. how Roman roads were laid out, what a denarius bought), avoid trench hazards, and reach the gateway before the 3-minute timer ends.
- **Why it fits:** Runner is the only tool genre built for walking a physical room in mixed reality with ordered checkpoints. Facts can be delivered at each site without interrupting movement, and a trench setback reads as a lesson in careful digging rather than failure.

### 2. Forum Relic Hunt
- **Genre:** tactics
- **Pitch:** Children solve chess-piece puzzles on a 6 x 8 board representing a Roman forum, with guards moving on a beat. Each solved puzzle reveals a relic and a fact about the city.
- **Core loop:** Move pieces to collect relics while guards step on a beat; each relic unlocks a fact about Roman life.
- **Why it fits:** Facts fit naturally, but the board is a fixed table-sized surface. The tool is built for a seated, single-screen puzzle, not for walking the room, so it misses the physical discovery the museum wants.

### 3. Legion Gate Duel
- **Genre:** battle
- **Pitch:** A sword battle in chapters against a single fixed Roman boss, with facts shown between chapters.
- **Core loop:** Swing to fight through chapters, learning a fact after each one, until the boss falls and the gate opens.
- **Why it fits:** Battle would be exciting, but it relies on sword combat and a fixed enemy, which clashes with the requirement for nothing frightening and with the younger children's nerves in headsets.

Ruled out: battle (Sword combat and a boss conflict with the request for nothing frightening and with nervous younger children.); tactics (A seated board puzzle does not use the room space or the walking discovery the museum wants.)

## Pick

**Dig Site Trail.** Dig Site Trail is the only option that matches the pitch: real walking across the room, ordered dig sites, avoidable hazards, a gateway ending, and fact cards placed naturally along the route. Its gentle setbacks and absence of combat suit 8 to 14 year olds in headsets.

Said to the creator: Recommended: Dig Site Trail as a runner. Plan the 8 x 6 metre room with the dig sites and trench hazards mapped to a route the children can walk in 3 minutes. Each turn ends with a gentle fade-out and a count of dig sites found. Because teachers may want a class high score, consider showing each child's own sites found rather than a ranking, so nobody feels they lost. Note: the spec says one child wears the headset at a time, so the leaderboard mode should stay off for these sessions.

## Prototype decisions

# Dig Site Trail: Prototype Decisions

1. **Look**
   - Mixed-reality overlay on the 8 m x 6 m carpeted education room, with the room, classmates, and furniture-free floor left visible.
   - Dig sites appear as numbered excavation pits: low, soft-edged earth mounds with brushed-brown rims and a small flag on each.
   - Trench hazards are shallow, rounded dark-earth circles with a faint wooden-plank edge. They read as "careful digging" rather than danger: no red, no flashing, no sharp shapes.
   - The gateway is a warm stone arch with a gentle golden glow, opening into a soft Roman-style landscape.
   - Palette is earthy and calm. Motion is slow and eased.

2. **Story beats**
   - Intro: "You are a junior archaeologist. Your team has found a trail of Roman dig sites. Visit them in order."
   - Each site reveals one short fact card (2 lines, child-readable), such as how Roman roads were laid out in straight lines, or what a denarius could buy.
   - A trench setback carries a gentle note, such as "The soil slipped here. Let's dig more carefully from the last site."
   - Final beat: the gateway opens. "You have reached Roman times."

3. **The flow, with times**
   - 0:00-0:15: Intro card and orientation. Player sees the first dig site.
   - 0:15-2:30: Player walks to sites 1 through N in order. Each arrival shows a fact card for about 8 seconds, without freezing movement. Trench hazards send the player back to the most recent site.
   - 2:30-3:00: Gateway becomes visible and reachable. Timer shows a soft visual cue at 30 seconds remaining.
   - 3:00: Timer ends. Screen fades out gently. Summary shows: "You found X dig sites today."

4. **The rules the player reads**
   - "Walk to the next numbered dig site."
   - "Stay clear of the collapsed trenches."
   - "If you fall in, you return to your last dig site."
   - "Reach the gateway before time runs out."

5. **Scoring**
   - Score is the count of dig sites found, shown individually per child. No leaderboard and no class ranking, so nobody feels they lost.
   - Trench setbacks carry no penalty beyond the return to the last site.

6. **What happens at the end**
   - Fade out after 3 minutes regardless of progress.
   - Summary card lists dig sites found and one fact recap.
   - If the gateway is reached, it opens fully and the summary celebrates arrival.

7. **Playtest questions**
   - Do 8 to 14 year olds read the fact cards without losing track of movement?
   - Is the trench setback perceived as a lesson rather than failure?
   - Does 3 minutes allow enough sites to feel meaningful in an 8 x 6 m room?
   - Are younger children comfortable in the headset with the visual style and motion?
   - Does the classroom screen view remain interesting to watchers?

## Plan numbers
- Units: 6 dig sites (numbered 1 to 6), plus the gateway as the final portal.
- Hazards: 4 collapsed trench circles.
- Time limit: 180 seconds.
- Turn limit: none. Each child gets one 3-minute turn.
- Players at once: 1 (one child in the headset at a time).

Said to the creator: I've drafted the Dig Site Trail prototype as a runner: 6 numbered dig sites ending at a Roman gateway, 4 gentle collapsed-trench hazards that return the child to the last site, and a 3-minute timer that fades out and reports how many sites were found. It's one child in the headset at a time, with no leaderboard, so nobody feels they lost. The full look, story beats, flow, rules, and playtest questions are in the prototype notes.

## Build plan

1. **Genre:** runner (mixed reality, Meta Quest 3, passthrough over an 8 m x 6 m carpeted room).
2. **Units:** 6 dig sites, numbered 1 to 6, rendered as low soft-edged excavation pits with brushed-brown rims and a small flag each. Reached in strict order.
3. **Final portal:** 1 warm stone arch with gentle golden glow, opens onto a soft Roman landscape after site 6.
4. **Hazards:** 4 collapsed trench circles. Shallow, rounded, dark-earth with faint wooden-plank edge. No red, no flashing, no sharp shapes.
5. **Hazard effect:** falling in returns the player to the most recent dig site. No other penalty.
6. **Fact cards:** one per dig site, 2 lines, child-readable, shown about 8 seconds on arrival without freezing movement.
7. **Time limit:** 180 seconds, one turn per child, no turn limit.
8. **Timer cue:** soft visual cue at 30 seconds remaining. Gateway becomes visible and reachable from 150 s onward.
9. **Timeout:** at 180 s, screen fades out gently and shows summary "You found X dig sites today." with one fact recap.
10. **Gateway reached:** arch opens fully and summary celebrates arrival with "You have reached Roman times."
11. **Intro card (0:00-0:15):** "You are a junior archaeologist. Your team has found a trail of Roman dig sites. Visit them in order." Show site 1.
12. **Rules text shown to player:** "Walk to the next numbered dig site." / "Stay clear of the collapsed trenches." / "If you fall in, you return to your last dig site." / "Reach the gateway before time runs out."
13. **Trench setback note:** "The soil slipped here. Let's dig more carefully from the last site."
14. **Players at once:** 1. Single child in headset; classmates watch the headset view on a shared screen.
15. **Scoring:** count of dig sites found, per child. No leaderboard, no class ranking, no lose state.
16. **Visual style:** earthy, calm palette. Slow, eased motion. No frightening elements.
17. **Watcher view:** mirror headset view to large screen; keep UI legible from a distance.
18. **Playtest checks to instrument:** fact card readability vs. movement loss; trench setback perceived as lesson; sites reached in 180 s in 8 x 6 m room; comfort for ages 8 to 10; watcher engagement.

Said to the creator: The build plan is ready: 6 dig sites, 4 trench hazards, a 3-minute single-child turn, and a Roman gateway at the end. Each child's score is just their own count of dig sites, with no class ranking, and falling into a trench only sends them back to the last site.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":4,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}
