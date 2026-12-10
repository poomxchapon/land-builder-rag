## Options

### 1. Open House Walk
- **Genre:** runner
- **Pitch:** A short solo walk through the empty flat. Four glowing checkpoints, one per room feature, each labelled with a line the agent would say, and a portal at the end. Gentle hazards labelled 'high energy bills' send the buyer back to the last checkpoint.
- **Core loop:** Walk to the next checkpoint in order, read its label, avoid the hazard circles, reach the portal. Each turn has a 70 s cutoff, so the run ends even if the buyer wanders off course. Couples take turns.
- **Why it fits:** Settles 'walk the empty flat': the floor itself is the route. Turns and the cutoff match the three-minute session and the request that it end on its own. The first checkpoint sits in plain view, so first-time users can check the floor before anything else happens.

### 2. Viewing Race
- **Genre:** runner
- **Pitch:** The same flat and route, but each buyer runs their own copy and the time goes on a leaderboard. Four checkpoints, hazards placed to slow the fastest route, no cutoff.
- **Core loop:** Walk the route as fast as possible with the stopwatch running and no time limit. Hazards add a penalty. Results post to a shared leaderboard at the end of each run.
- **Why it fits:** Settles 'people remember it' by turning the walk into a bragging contest. It differs from the first option in how players share the space and in the clock: a stopwatch with no cutoff, not a turn cutoff. It risks rushing first-time users and making the tour feel like a test.

### 3. Flat Planner
- **Genre:** tactics
- **Pitch:** Three boards, each one a room. A knight must capture targets in order while guards move on a beat. Each board is labelled with a feature of the flat.
- **Core loop:** Capture the targets on each board in order without losing hearts, avoiding the guards that move every 3.5 s. Each hit adds 5 s to the clock, and the leaderboard ranks boards cleared, then time.
- **Why it fits:** Tests the assumption that buyers should walk a route at all. It differs from both runner options on genre, goal structure and time. It drops the main wish that the buyer walks the flat following glowing points, so it is here to test the assumption, not to be picked.

Ruled out: battle (A sword battle with a fixed crowned boss does not fit an estate agent's flat tour, and the brief asks for airy and aspirational feelings, not combat.)

## Pick

**Open House Walk.** Open House Walk keeps the brief's main wish: a walk through the empty flat that ends on its own. It uses the calm first-minute rules for first-time headset users and fits the three-minute session as two short turns.

Said to the creator: This floor is 6 by 5 m, but the engine keeps 0.6 m clear at every edge, so the usable area is about 4.8 by 3.8 m; the route stays inside it. Each buyer gets a 70 s turn, so a couple's match is about three minutes including the countdown and results. Please keep spectators and any furniture outside a 1.2 m walking path along the route.

## Prototype decisions

## Prototype: Open House Walk (runner, solo, MR on Quest)

**Look**
- Real show flat stays visible through the headset; only the floor gets a soft glowing path and small glowing points at each stop.
- Steady indoor light, warm neutral palette (cream, pale oak, soft white glow). Hazard circles are low, muted amber rings, not red or dark.

**Story beats**
- Intro card (2 sentences): "Welcome to your new home. Follow the light and see each room the way it was designed to be lived in."
- Checkpoint labels carry the story. No NPCs, no dialogue.

**Flow (about 3 minutes)**
- 0:00 intro card and 15 s of standing still, looking around. Nothing threatens in this window.
- 0:15 checkpoint 1, a short straight walk, sits in plain view and teaches touching points in order.
- 0:35 first hazard pair appears after checkpoint 2.
- 1:30 checkpoint 3 with the best view of the room.
- 2:10 tight hazard turn, then checkpoint 4.
- 2:40 leg to the portal, straight, no hazards.
- Each turn has a 70 s cutoff; a run ends on its own if the buyer wanders off.

**Layout (plan numbers, all inside the floor)**
- 4 checkpoints in one open route on the 4.8 x 3.8 m floor, spaced about 2 m apart, with a leg to the portal of about 2 m.
- Walking lane 1.2 m wide, 0.6 m edge clearance kept.
- 5 hazard circles, each about 0.45 m radius, with at least 0.4 m clear from every stop.
- Spectators and furniture checked to lie outside the lane before the first run.

**Rules the player reads**
- "Walk to the glowing points in order."
- "Stay off the amber rings."
- A hazard hit sends the buyer back to the last checkpoint, labelled "high energy bills".
- No jump, climb, carry or choice of doors.

**Checkpoint labels (arrival verbs only)**
1. "Reach the living room, where the light comes in from the south."
2. "Cross to the kitchen island."
3. "Enter the bedroom and see the storage wall."
4. "Find the bathroom with underfloor heating."
- Hazard label: "High energy bills", shown on hit.

**Scoring**
- Points on each checkpoint reached, shown as a simple total at the end. No time bonus, no pressure.

**End**
- Portal ends the run; a short tone plays and the total shows. If the cutoff hits first, the run ends the same way with the points so far.

**Playtest questions**
- Does a first-time buyer find the first point without help?
- Do the hazard rings read clearly on the oak floor?
- Is 3 minutes long enough for a couple to take turns without standing around?
- Does the cutoff feel fair when someone pauses to look at a room?

Said to the creator: This runs as a solo walk, one buyer at a time, with couples taking turns. Hazards send the buyer back to the last checkpoint and are labelled 'high energy bills' as you asked. The match will last about 3 minutes in total across turns, and each turn ends after 70 s. The route is four checkpoints with five hazard rings, all inside the 4.8 x 3.8 m floor with 0.6 m clear at each edge. Please confirm the spectators and furniture sit outside the 1.2 m walking lane before the first open day.

## Build plan

1. Genre: runner, solo, one walker at a time, Quest mixed reality, floor x -2.4 to 2.4 m and z -1.9 to 1.9 m (0.6 m edge clearance).
2. Checkpoints: 4, in one straight-line or gently bent route inside the floor, each 1.2 to 2.0 m apart so the four stops fit the 2.04 m straight-line limit for 4 stops; the leg from checkpoint 4 to the portal follows the same spacing.
3. Checkpoint order and labels (arrival text shown about 2 s, plus a tone):
   - CP1: "Reach the living room, where the light comes in from the south." Placed 2 to 3 m ahead of the start, in plain view, no hazard before it.
   - CP2: "Cross to the kitchen island."
   - CP3: "Enter the bedroom and see the storage wall." Placed at the best view of the room.
   - CP4: "Find the bathroom with underfloor heating."
4. Hazards: 5 amber ring hazards, radius about 0.45 m, each at least 0.4 m clear of every checkpoint edge. First hazard pair sits after CP2, not before it. One tight hazard turn sits on the leg between CP3 and CP4. The leg from CP4 to the portal has no hazards and no turn beyond one gentle bend.
5. Hazard hit: send the walker back to the last checkpoint reached, show the label "High energy bills", deduct 25 points.
6. Scoring: 100 per checkpoint reached, minus 25 per hazard hit, plus a portal bonus; the total shows at the end. The score decides any tie, and the score at cutoff counts.
7. Turn limit: 70 s per turn (the engine's runner time limit). The run ends at the portal or at 70 s, whichever comes first, showing the total so far with a kind line such as "You saw most of the flat. Thank you for walking it with us."
8. Intro card: the 2 sentences from the approved prototype, shown for the first 15 s of standing still before CP1 becomes active.
9. Match: about 180 s total across the couple's two turns plus countdown and results; each turn uses the 70 s limit only, not the match length.
10. Key moment (bend and view of the bedroom storage wall) sits at CP3, about 60 percent along the route, so slower walkers still reach it.
11. Setup check before the first run: spectators and furniture must lie outside the 1.2 m walking lane and the 0.6 m edge margin.
12. Sound: built-in short tones only; no music or voice.
13. Scenery: no NPCs; the glowing points and floor path are the only moving or lit elements.

Said to the creator: This build follows your open-house walk as approved: a solo walk through the empty flat, four checkpoints in order, hazard rings labelled 'high energy bills' sending the buyer back, and a portal at the end. Two limits shape it. The engine's runner route fits at most two metres between the four stops in a straight line, so the checkpoints sit closer together than the 2 m spacing in the plan. Each turn is cut off at 70 seconds, not at the whole three-minute session, because the session is shared across two turns. Points are 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal, and the score at cutoff counts.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":5,"time_limit_s":70,"turn_limit_s":70,"players_at_once":1}

**Options:** Genre: runner, because the brief is a walk through the flat that ends at a portal: none; Options: three shapes kept after listing five or six, with the tactics option as the assumption test: rv-options-list-more-than-you-keep; Hazards labelled as high energy bills, with a rule that a hit only sends the buyer back to the last checkpoint: sp-gentle-first-time-public-mr-defaults; First checkpoint 2 to 3 m ahead in plain view, no hazard before checkpoint 2: sp-players-first-time-vr; Checkpoint labels carry the agent's lines instead of dialogue: cs-npc-dialogue-wish; Short session of two turns, about three minutes in total: cs-first-time-vr-expo; Steady indoor light, no spooky or dark lighting: un-default-lighting; Turn cutoff of 70 s per run, so the session ends on its own: none

**Prototype:** Intro card of 2 sentences and checkpoint labels carry the story, no NPCs: cs-npc-dialogue-wish; Checkpoint labels use arrival verbs (reach, cross, enter, find): st-label-safe-verbs; 15 s of stillness at start before first task: pt-flow-mr-first-time; First checkpoint in plain view, no hazards in first 10 s, gentle hazards, steady indoor light, outside spectators checked: sp-gentle-first-time-public-mr-defaults; Hazards labelled as high energy bills, mild rather than scary: sp-create-mr-scares-without-provoking-a; Four checkpoints, about 2 m apart, short route suited to a 3-minute session: pt-flow-runner-2min; Turn cutoff of 70 s and solo play, one walker at a time: none; Walking pace only, no running, gentle first round for mixed ages: pu-team-mixed-fitness; Layout kept inside 4.8 x 3.8 m floor with 1.2 m lane and 0.6 m edge clearance: none

**Build:** Four checkpoints, 1.2 to 2.0 m spacing, fitting the 4-stop straight-line limit: [gn-runner-checkpoints-by-size]; Route kept inside the floor bounds with 0.6 m edge clearance and 1.2 m lane: [sp-players-first-time-vr]; First checkpoint 2 to 3 m ahead in plain view, no hazard before CP2: [sp-players-first-time-vr]; Intro card limited to two sentences, no NPC dialogue, story carried by labels: [cs-npc-dialogue-wish]; Turn limit 70 s per turn; match length is not the time limit: [cs-time-limit-range]; Score at time-out counts and a kind time-out line is shown: [rv-race-not-finished]; Key moment at CP3 about 60 percent along the route: [rv-race-not-finished]; Score decides the winner, with a tie-break rule stated: [rv-furthest-at-cutoff]; Hazard hit sends walker to last checkpoint with 25-point deduction: none; Sound limited to built-in tones; no music or voice: none
