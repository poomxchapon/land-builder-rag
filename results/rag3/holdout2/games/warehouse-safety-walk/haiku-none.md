## Options

### 1. Route Walk: Forklift Lanes
- **Genre:** runner
- **Pitch:** A trainee walks an ordered route of numbered checkpoints across a 10 by 15 metre bay in Quest mixed reality. Painted hazard zones such as forklift lanes and pedestrian crossings are shown as virtual circles; stepping into one sends the trainee back to the last checkpoint and logs a reset. The run ends at a portal within a six-minute limit.
- **Core loop:** Read the route, scan for hazards, walk to the next checkpoint, avoid hazard circles, reach the portal. Each reset is counted and written to the run log.
- **Why it fits:** The runner genre already requires ordered checkpoints, hazard circles that reset progress, and a portal finish, which maps directly onto the safety route. Fewest resets gives the pass/fail metric the lead needs. Walking the real floor makes the awareness physical, and the jolt of a reset supplies the alert, serious feeling.

### 2. Hazard Spotter Battle
- **Genre:** battle
- **Pitch:** Trainees fight a single fixed boss in chapters, where each attack is a warehouse hazard that must be dodged or parried.
- **Core loop:** Watch the boss telegraph an attack, identify the hazard, respond correctly, deal damage.
- **Why it fits:** Combat gives energy, but the genre is built around one fixed boss and sword combat, not ordered movement through a space. It does not map to walking a route, and it would make a serious induction feel like a game about winning fights.

### 3. Safe Route Puzzle
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 by 8 board where trainee pieces must cross the floor while guards patrol on a beat.
- **Core loop:** Plan moves, time them against the guard beat, reach the goal square.
- **Why it fits:** Tactics teaches planning and timing, but the board is abstract and grid-based, so it does not train physical spatial awareness on the real floor, and it is not a Quest mixed reality experience.

Ruled out: battle (Combat with a fixed boss does not teach walking awareness or route discipline, and the fighting framing works against a serious safety message.); tactics (An abstract 6 by 8 grid does not train real spatial awareness on a 10 by 15 metre floor, and the genre does not run in Quest mixed reality.)

## Pick

**Route Walk: Forklift Lanes.** The runner genre matches the pitch closely: ordered checkpoints, hazard zones that send the player back, a portal finish, and Quest mixed reality walking on a real floor. Its reset count can be logged directly as the formal pass or fail metric, which the lead requires.

Said to the creator: I picked the runner option. It will use Quest mixed reality on your cordoned 10 by 15 metre bay, with ordered checkpoints, forklift-lane hazard circles that send trainees back to the last checkpoint, and a portal finish within six minutes. Each run will log its reset count for the pass or fail certificate. Timeouts will be flagged for repeat with the supervisor. Before building, please confirm the pass threshold for resets and the exact hazard layout you want to use.

## Prototype decisions

# Route Walk: Forklift Lanes, Prototype Decisions

1. **Look**
   - A 10 by 15 metre concrete bay, rendered as a passthrough-aligned floor grid with painted-style lane lines.
   - Numbered checkpoints appear as flat, glowing floor discs with large white numerals.
   - Hazard zones appear as red-and-amber virtual circles (forklift lanes) and blue-and-white circles (pedestrian crossings), drawn just above the floor so they read as real markings.
   - The portal is a green arch at the final checkpoint, with a clear, high-contrast edge.
   - Palette stays muted and industrial so the tone is serious, with red reserved for hazards.

2. **Story beats**
   - No narrative. A short, calm voiceover frames the task: "Follow the route in order. Stay out of marked hazard zones. Reach the portal."
   - On first entry into a hazard, a single low tone and a brief haptic pulse mark the jolt.
   - On reaching the portal, a plain confirmation line reads the reset count and elapsed time.

3. **The flow, with times**
   - 0:00 to 0:20: Briefing. Route appears as a numbered trail; the trainee is asked to read it and scan the floor.
   - 0:20: Start tone. Six-minute clock begins.
   - Walk phase, about 3 to 4 minutes: trainee moves checkpoint to checkpoint in order.
   - On hazard entry (any time): immediate jolt cue, the trainee is returned to the last checkpoint, reset counter increments.
   - Time limit reached at 6:00 with the portal not yet reached: run ends as a timeout and is logged as incomplete.
   - On portal reach: end card at about 0:15 after arrival, showing resets and time.
   - Total per attempt: about 4 to 6 minutes.

4. **Rules the player reads**
   - Visit numbered checkpoints in order, 1 to N, then reach the portal.
   - Do not step into any red or blue hazard circle.
   - A hazard entry sends you back to the last checkpoint you reached and counts as one reset.
   - You have six minutes in total.
   - Your run is logged with its reset count.

5. **Scoring**
   - Primary metric: number of resets, lowest is best.
   - Secondary: elapsed time, used only to break ties.
   - Result recorded per trainee as: completed or not completed, reset count, time.
   - Pass/fail threshold for the certificate is set by the health and safety lead, not by the prototype.

6. **What happens at the end**
   - Completed run: portal effect, then a summary card with resets and time, and the run is written to the log.
   - Timed out: a neutral "Time up, repeat with your supervisor" card, logged as incomplete.
   - Supervisor sees the log for each trainee; no leaderboard or competitive view is shown to trainees.

7. **Playtest questions**
   - Does the jolt on hazard entry register clearly on a real Quest headset, and is it too startling?
   - Can trainees read the route and hazard markings from the starting point without help?
   - Are six minutes enough for a full route in a 10 by 15 metre bay?
   - Do trainees who reset early change their scanning behaviour afterwards?
   - Does the logged reset count match what supervisors observe on the floor?
   - Is the physical tripping or collision risk in the bay acceptable with the headset on?

**Plan numbers:** 1 unit (the single route), 5 hazards (forklift lanes and crossings), six-minute limit, no turn limit, one player at a time.

Said to the creator: I've written the prototype plan for Route Walk: Forklift Lanes as a single walkable route with five hazard circles, a six-minute limit, and one trainee at a time. Each reset sends the trainee back to the last checkpoint and is logged, so you get a fewest-resets result per run. The pass/fail threshold for the certificate is yours to set, and I'd recommend testing the jolt strength and the bay's physical safety with the headset on before any live induction.

## Build plan

1. Genre: runner. Platform: Quest mixed reality, with PC keyboard fallback for preview.
2. Units: 1 route (Route Walk: Forklift Lanes).
3. Play area: 10 m x 15 m passthrough-aligned floor grid, with painted-style lane lines drawn on the floor plane.
4. Checkpoints: numbered flat glowing floor discs, numerals 1 to N, large white text, visited strictly in order.
5. Hazard zones: 5 total. Red-and-amber circles for forklift lanes, blue-and-white circles for pedestrian crossings. Drawn slightly above the floor so they read as markings.
6. Portal: green arch placed at the final checkpoint, high-contrast edge.
7. Palette: muted industrial greys and concrete tones; red reserved for hazards only.
8. Voiceover: one calm line at briefing: "Follow the route in order. Stay out of marked hazard zones. Reach the portal."
9. Briefing phase: 0:00 to 0:20, route shown as numbered trail, trainee scans floor.
10. Start tone at 0:20, six-minute clock starts (time_limit_s = 360).
11. Hazard entry: low tone plus brief haptic pulse on first entry; trainee returned to last reached checkpoint; reset counter +1. Applies at any time.
12. Timeout at 6:00 with portal not reached: neutral card "Time up, repeat with your supervisor"; log as incomplete.
13. Portal reached: portal effect, end card about 15 s after arrival showing resets and elapsed time; write run to log.
14. Log record per trainee: completed (bool), reset_count, elapsed_time_s. Reset count is primary (lowest best), elapsed time breaks ties.
15. Pass/fail threshold: configurable input set by the health and safety lead; do not hardcode.
16. Supervisor view: shows log per trainee. No leaderboard or competitive view for trainees.
17. Turn limit: none. Players at once: 1.
18. Rules screen text: visit checkpoints 1 to N in order, then portal; do not enter red or blue zones; hazard entry sends you to last checkpoint and counts one reset; six minutes total; run logged with reset count.
19. Playtest hooks to record: jolt intensity feedback, marking legibility from start, whether six minutes suffices, reset count vs supervisor observation, collision risk with headset on.

Said to the creator: The build plan is ready for the single forklift-lane route. It covers one 10 by 15 metre route with five hazard circles, checkpoints in order, a six-minute limit, and a portal finish. Each run logs resets, time, and completion for the supervisor, with the pass or fail threshold left for you to set.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":1,"hazards":5,"time_limit_s":360,"turn_limit_s":null,"players_at_once":1}
