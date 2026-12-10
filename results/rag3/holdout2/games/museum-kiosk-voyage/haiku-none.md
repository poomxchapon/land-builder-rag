## Options

### 1. Storm Passage
- **Genre:** runner
- **Pitch:** The player steers a sailing ship from port to port along the 1840s voyage route, dodging storm circles that push the ship back to the last port. Reaching the final port opens a glowing harbour gate that ends the run.
- **Core loop:** Sail between ordered checkpoints, avoid hazard circles, get sent back to the last port when hit, and race the three-minute clock to reach the harbour gate.
- **Why it fits:** Ordered checkpoints map directly onto the port-to-port voyage. Hazard circles give the sense of danger sailors faced. Keyboard control suits the kiosk. The runner's restart-at-checkpoint structure keeps short attempts fast and lets the queue move.

### 2. Captain's Duel
- **Genre:** battle
- **Pitch:** The player fights a single fixed sea-captain boss through chapters of sword combat, each chapter representing a stage of the voyage.
- **Core loop:** Trade sword strikes with the boss, read its attacks, and push through chapters until the boss falls.
- **Why it fits:** Combat is dramatic, but the pitch centres on sailing between ports, not a duel. A single boss also fails to express the voyage's sequence of places.

### 3. Harbour Watch
- **Genre:** tactics
- **Pitch:** The player moves a chess-style piece across a 6 x 8 board of guards that patrol on a beat, reaching the harbour gate on each board in turn.
- **Core loop:** Plan piece moves around beat-timed guards to reach the gate on each board.
- **Why it fits:** Puzzle play is calm and thoughtful, but it lacks the sense of sailing and of danger at sea that the brief asks for.

Ruled out: battle (Its single fixed boss does not express the sequence of ports, and sword combat drifts from the maritime voyage theme.); tactics (Board puzzles are slow and cerebral, which conflicts with the adventurous feel and the three-minute kiosk pacing.)

## Pick

**Storm Passage.** Storm Passage is the only option that literally sails from port to port in order, makes storms the hazard that sends the player back, and ends at a harbour gate. Its runner structure fits a three-minute timed kiosk go, and a best-time leaderboard suits the families watching over the shoulder.

Said to the creator: Storm Passage is the runner pick. It can be played on the PC kiosk with the keyboard. Quest mixed-reality mode is available but not needed for the kiosk. Each go is about three minutes and ends politely. Families can watch, and a best time of the day can be shown without scoring.

## Prototype decisions

# Storm Passage: Prototype Decisions

1. **Look**
   - Side-on, slightly top-down sea view, muted 1840s palette: grey-blue water, ochre harbour walls, cream sails.
   - Ship is a single three-masted sloop, centred horizontally, scrolling forward.
   - Ports are small stone quays with a brass flag marker. Storm hazards are dark swirling circles with pale foam edges.
   - The final harbour gate is a tall arch with a warm glowing lantern.

2. **Story beats**
   - Opening card: "Departure from the first port, 1840."
   - Each port reached shows its name and year on a short banner (e.g. "Port 2 of 6").
   - A storm hit shows a brief line: "Gale driving us back to the last port!"
   - Final card on the gate: "Harbour reached. The voyage is complete."

3. **The flow, with times**
   - 0:00 Title card and 3-second countdown.
   - 0:03 Ship departs port 1; voyage begins.
   - 0:03 to 2:50 Player sails between ordered ports, dodging storm circles.
   - Hit storm: 1-second fade, ship returns to last port reached, 2-second grace period.
   - 2:50 Clock warning appears if the gate is not reached.
   - 3:00 Run ends politely: "Time's up. Next sailor, please." Best time of the day is shown.

4. **Rules the player reads**
   - Steer with left and right arrow keys (or A and D). Speed is automatic.
   - Sail through each port in order to reach the next.
   - Avoid storm circles. A hit sends you back to the last port.
   - Reach the harbour gate before the three minutes run out.

5. **Scoring**
   - No score. A single best time of the day, the fastest arrival at the gate, is displayed.
   - If the gate is not reached, no time is recorded.

6. **What happens at the end**
   - Gate reached: short celebration, final card, best time updated if faster.
   - Time out: polite message, return to title for the next visitor.

7. **Playtest questions**
   - Can a child aged 7 understand the arrow keys within 10 seconds?
   - Is the storm push-back frustrating or tense enough to feel historical?
   - Do families finish a run within three minutes on average?
   - Does the best-time display motivate watchers to take a turn?

**Plan numbers:** 6 ports (units), 8 storm hazards, 180-second time limit, no turn limit, 1 player at once.

Said to the creator: The prototype plan is ready for Storm Passage: six ports in 1840s order, eight storm hazards, a three-minute limit, and one player at the keyboard. Families can watch and see the best time of the day.

## Build plan

1. Genre: runner, PC keyboard (left/right arrow keys or A/D). Quest mixed reality is out of scope for this kiosk build.
2. Units (ports): 6, ordered 1 to 6, each a stone quay with brass flag marker and name plus year banner ("Port N of 6").
3. Hazards: 8 dark swirling storm circles with pale foam edges.
4. Ship: single three-masted sloop, horizontally centred, scrolling forward; speed automatic.
5. Palette: grey-blue water, ochre harbour walls, cream sails; side-on, slightly top-down view.
6. Final harbour gate: tall arch with warm glowing lantern, reached after port 6.
7. Time limit: 180 seconds (3:00) total run time, no turn limit, 1 player at once.
8. Timeline: 0:00 title card and 3-second countdown; 0:03 departure from port 1 (card: "Departure from the first port, 1840."); 2:50 clock warning if gate not reached; 3:00 run ends with "Time's up. Next sailor, please."
9. Storm hit: 1-second fade, ship returns to last port reached, show "Gale driving us back to the last port!", then 2-second grace period.
10. Gate reached: short celebration, final card "Harbour reached. The voyage is complete.", update best time if faster.
11. Scoring: none; store and display a single best time of the day (fastest gate arrival). No time recorded if gate not reached.
12. Rules screen text: steer with arrow keys or A/D; sail through ports in order; avoid storms, a hit sends you to the last port; reach the gate before time runs out.
13. Playtest checks: child age 7 understands arrow keys within 10 seconds; storm push-back feels tense; average run finishes within 3 minutes; best-time display motivates watchers.

Said to the creator: The build plan for Storm Passage is ready: a PC keyboard runner with 6 ports, 8 storm hazards, a 180-second limit, one player at a time, and a best-time-of-the-day display. Check the numbered list to confirm it matches the approved prototype.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":8,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}
