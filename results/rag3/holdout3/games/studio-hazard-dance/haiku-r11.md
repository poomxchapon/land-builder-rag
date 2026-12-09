## Options

### 1. Mirror Pathways: Walk the Studio Route
- **Genre:** runner
- **Pitch:** A walking course of 5 checkpoints across the 9 x 6 m floor, spaced so the dancer weaves between hazard circles that act as moving-style obstacles, ending at a portal set toward the mirror wall. The checkpoint labels are short movement cues that tell the dancer where to go next.
- **Core loop:** Walk to each checkpoint in order, route around hazard circles without touching them, reach the portal, and see the turn time on the scoreboard.
- **Why it fits:** Settles 'travel across the studio floor between points while avoiding zones' by making the route itself the lesson in pathways and spacing. A runner with a 120 s cutoff matches the two-minute turn and the request for a timed record for each dancer without a winner.

### 2. Floor Pattern Tactics
- **Genre:** tactics
- **Pitch:** Chess-piece boards on the 6 x 8 grid where the dancer's piece travels between targets while guard pieces step on a beat, teaching spacing by choosing a line that avoids the guards.
- **Core loop:** Plan a path through the targets on each board, avoid guard moves, and clear as many boards as possible.
- **Why it fits:** Settles 'pathways and spacing' as a planning puzzle rather than a physical one. Players compare boards cleared and time, but the mouse-based play on PC does not match the brief's floor-based motion, and the teacher asked for movement.

### 3. Dance Floor Sweep Battle
- **Genre:** battle
- **Pitch:** A melee battle where the dancer moves across the floor to clear chapters of enemies that enter from the edges, testing how far and how fast they can travel while staying in open space.
- **Core loop:** Move to enemies and clear them with sword strikes across chapters, then face the boss.
- **Why it fits:** Breaks the obvious assumption that the game must avoid contact. It tests whether the teacher would accept combat in a class about graceful pathways, and it needs a fixed boss the brief did not ask for.

Ruled out: battle (The brief asks for graceful weaving around zones, not fighting, and the fixed boss would add a combat goal the teacher did not request.)

## Pick

**Mirror Pathways: Walk the Studio Route.** The runner is the only genre that makes travel between points and avoiding zones the main act, and its single route with a 120 s cutoff fits the turn length and time comparison the teacher asked for. The 5 checkpoints on this floor stay within the 3.05 m spacing for 4 stops.

Said to the creator: The brief asks for a winner-free comparison of times, so the runner will show each dancer's turn time on the leaderboard with no ranking as a winner. The route must stay within the 9 x 6 m floor's safe area, so the hazard zones will be placed to leave a 1.2 m walking lane.

## Prototype decisions

## Mirror Pathways: Walk the Studio Route (runner, solo, 120 s)

**1. Look**
- Real studio stays visible: sprung floor, mirror wall, real ceiling. Only the floor changes in MR.
- Hazard circles are low, soft-coloured rings on the floor, roughly 0.45 m in radius. Checkpoints are flat markers with their label shown on arrival.
- Palette: warm studio white for the route lane, muted coral for hazards, pale gold for checkpoints and the portal.
- Portal stands on the floor toward the mirror wall, low enough that the mirrors reflect it.

**2. Story beats**
- Intro card (2-4 sentences): "The studio floor is a map. Each mark is a place you must reach, and the rings are the other dancers' paths. Move through them without touching a ring, and find the portal before the music ends."
- Checkpoint labels, in order (arrival verbs only):
  - CP1: "Reach the first mark, then open your line."
  - CP2: "Pass the ring at your left."
  - CP3: "Enter the centre, where the lines cross."
  - CP4: "Visit the far corner of the route."
  - CP5: "Find the portal by the mirrors."

**3. Flow with times (120 s cap)**
- 0-5 s: intro card, player at the start.
- 5-20 s: straight, open walk to CP1 (no rings).
- 20-40 s: first pair of rings, a gentle weave toward CP2.
- 40-60 s: CP2 and CP3 with a tighter crossing near the centre.
- 60-90 s: zig-zag of rings between CP4 and the far corner.
- 90-110 s: last leg to the portal, which changes direction once.
- 110-120 s: portal and score, or time-out.
- The key moment (crossing the centre at CP3) is placed before the last third, so slower dancers meet it.

**4. Rules the player reads**
- Walk to each checkpoint in order. Do not touch a hazard ring.
- A ring sends you back to the last checkpoint reached. Walking only: no jumping, climbing or sprinting.
- A run ends at the portal, or at 120 s.

**5. Scoring (engine rule)**
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit.
- Bonus at the portal.
- Turn time is shown on the scoreboard so dancers can compare. There is no winner.
- Tie-break for displayed comparison: the shorter turn time ranks higher.

**6. End of run**
- Portal reached: time and score shown.
- Time-out at 120 s: the score reached counts and shows on the leaderboard. The last card reads, "Good movement. You reached checkpoint N. Walk on with the group." A helper walks the dancer out.

**7. Spacing check (from coordinates)**
- Route kept inside x -3.9 to 3.9 and z -2.4 to 2.4, with stops 1.2 to 4 m apart.
- 5 checkpoints plus portal: each leg is 1.2 to 3 m, so the route is well under 20 m.
- Walking at 0.5-1 m/s, the route takes under a minute. The rest of the 120 s turn is the dancer's own pause to look around.

**8. Playtest questions**
- Do dancers keep spacing between rings without being told?
- Does the centre crossing at CP3 read as a pathway decision?
- Do slower dancers still meet the key moment before time-out?
- Does the time-out card feel kind rather than like a failure?

Said to the creator: This is a walking course: dancers walk between checkpoints and keep out of hazard rings, with no jumping or sprinting. Each turn is cut off at 120 s. The engine scores 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, and shows each turn time on the scoreboard. Because the engine ranks by score, a dancer who reaches further can still score lower after hits, so the scoreboard shows turn time for comparison, as you asked, rather than a ranking. Time-out keeps the score reached. Hazard rings act as the moving-style obstacles you described: they are fixed circles, not moving, because the engine has no moving hazards on this course.

## Build plan

1. Genre: runner, solo, one walker at a time, on the 9 x 6 m studio floor (x -3.9 to 3.9, z -2.4 to 2.4).
2. Checkpoints: 5 (plan.units = 5), labelled CP1 to CP5 in the approved order, plus the portal toward the mirror wall.
3. Hazard circles: 6 (plan.hazards = 6), about 0.45 m radius, each at least 0.4 m clear of every stop and of the portal.
4. Stop spacing: each leg 1.2 to 3 m in a straight line, so every checkpoint and the portal stay within 1.2 to 4 m of the previous stop. Keep every stop away from the x and z edges so a helper can stand beside it.
5. Route shape: open walk start to CP1 (no rings), a weave of two rings between CP1 and CP2, CP2 and CP3 with a tighter crossing near the centre, a zig-zag of rings between CP4 and the far corner, then a last leg to the portal that changes direction once.
6. Key moment: the centre crossing at CP3 sits between 40 s and 60 s of the clean timeline, before the last third of the 120 s turn.
7. Clean-run time: route under 20 m at 0.5 to 1 m/s is under a minute. The 120 s cutoff is therefore longer than a clean run, so a fast dancer can finish before cutoff; the cutoff only ends slow runs.
8. Time limit: plan.time_limit_s = 120, one turn. No turn_limit (null), since each dancer takes one go.
9. Intro card: the approved 2 to 4 sentences, shown 0 to 5 s.
10. Checkpoint labels: the five approved arrival lines, each shown about 2 s on arrival with the points tone. No dialogue, no choices, no NPCs. Labels carry all story text.
11. Rules card: walk to each checkpoint in order; touching a ring sends the walker back to the last checkpoint reached; walking only, no jump, climb or sprint.
12. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, bonus at the portal. Turn time shown on the scoreboard. No winner. Tie-break for display: shorter turn time ranks higher.
13. Ending: portal reached shows time and score. Time-out at 120 s counts the score reached and posts it to the leaderboard. Last card: "Good movement. You reached checkpoint N. Walk on with the group." A helper walks the dancer out.
14. Palette: warm studio white route lane (1.2 m wide), muted coral hazards, pale gold checkpoints and portal. Portal on the floor toward the mirror wall, low enough to reflect.
15. Visual: real studio stays visible; only the floor changes. Scenery models carry no arrival animation; any animation loops continuously.
16. Audio: built-in short tones only. Do not design around music or voice.
17. Playtest notes to record: spacing between rings without prompting, whether CP3 reads as a pathway decision, whether slow dancers reach CP3 before time-out, whether the time-out card feels kind.

Said to the creator: This is a walking course for one dancer at a time: five checkpoints, six hazard rings, and a portal toward the mirrors. Each turn is 120 seconds. A dancer who finishes earlier stops at the portal with their time shown; a dancer still walking at 120 seconds is cut off, keeps the score they reached, and sees the kind closing card. The scoreboard shows each dancer's turn time for comparison, with no winner. The clean route takes under a minute, so the cutoff only affects slower walkers, and the centre crossing at CP3 falls before the last third so they still meet it.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":6,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with a route of checkpoints and hazard circles ending at a portal, timed to the 120 s turn: [th-single-headset-short-race]; Checkpoint labels carry the movement cues instead of any character dialogue: [cs-npc-dialogue-wish]; Walking course with clear lanes and calm pace, no sprint or chase: [sp-create-mr-scares-without-provoking-a]; Hazard count kept under 12 and checkpoints spaced within the 4-stop limit of 3.05 m: limit; Studio light preset chosen for an indoor room with steady light: [un-default-lighting]

**Prototype:** Walk-only route with hazard rings, no jumping or sprinting: [st-label-safe-verbs]; Checkpoint labels use arrival verbs (reach, pass, enter, visit, find): [st-label-safe-verbs]; Intro card gives the story in 2-4 sentences, no NPCs: [cs-npc-dialogue-wish]; Real studio and mirrors stay visible; only the floor changes: [pt-ka-mr-no-fake-walls]; Key moment (centre crossing) placed before the last third; time-out keeps score: [rv-race-not-finished]; Route pacing: easy start, weave, tight zig-zag, last leg: [pt-flow-runner-2min]; 120 s cap; route far shorter than a turn, so the rest is looking around: Engine limit: runner on this floor; Turn time shown for comparison; no winner; score counts at time-out: Creator brief; Hazards are fixed rings, not moving, because the engine lacks moving hazards: Engine limit: runner

**Build:** Genre runner, solo, one walker, 5 checkpoints, 6 hazards on the 9 x 6 m floor: gn-runner-checkpoints-by-size; Checkpoint spacing 1.2 to 3 m per leg, stops kept off the edges: gn-runner-checkpoints-by-size; Time limit 120 s for one turn, turn_limit null: cs-time-limit-range; Key moment at CP3 between 40 and 60 s, before the last third: rv-race-not-finished; Score at time-out counts and shows on leaderboard; kind closing card and helper walks dancer out: rv-race-not-finished; Clean run under a minute, so the 120 s cutoff is longer than a clean run and fast dancers can finish: rv-furthest-at-cutoff; Winner not decided by furthest; turn time shown, shorter ranks higher for display only: rv-furthest-at-cutoff; Story on intro card and checkpoint labels, no NPCs or dialogue: cs-npc-dialogue-wish; Scenery and portal have no arrival animation; animations loop: none; Audio limited to built-in tones: none
