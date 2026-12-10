## Options

### 1. Port to Port
- **Genre:** runner
- **Pitch:** Steer through the ports of an 1840s voyage in their true order, dodging storm circles, and finish at the glowing harbour gate.
- **Core loop:** Steer with the arrow keys to the next port, pick a safe line past the storms, and if caught, restart from the last port reached.
- **Why it fits:** It is the pitch as asked, with simple controls for children and a route that families can follow over the player's shoulder.

### 2. Short Passage or Safe Passage
- **Genre:** runner
- **Pitch:** The same voyage, but some legs offer a short gap between storms or a longer way around them.
- **Core loop:** Look at the next leg, choose the risky short line or the safe long one, steer it, and reach the next port.
- **Why it fits:** It gives a sense of the choices sailors faced, lets younger children play safe, and gives older ones a reason to chase the best time of the day.

### 3. Gathering Weather
- **Genre:** runner
- **Pitch:** The voyage starts in calm water and the storms grow larger and closer together with each port, ending in a tight run to the harbour gate.
- **Core loop:** Reach a port, read the harder water ahead, thread the storms, and recover from the last port after a mistake.
- **Why it fits:** Danger builds steadily, so beginners get an easy start and spectators get a tense finish.

Ruled out: battle (A sword fight against one fixed boss has no voyage, ports or storms.); tactics (Guards on a puzzle board would lose the feeling of sailing, and puzzles can make the length of a turn hard to predict at a busy kiosk.); custom (The tool does not build other kinds of game, so free sailing with wind, trading or ship management is not available.)

## Pick

**Short Passage or Safe Passage.** It keeps the ordered ports and storm setbacks while adding a real decision on each leg that suits ages 7 to 14. The safe way helps more visitors finish within three minutes, and the short way rewards skill. Its first leg should be calm so new players can learn the keys.

Said to the creator: Please send the voyage you want shown: the ship or route, the ports in order, the dates, and a line about each port if you want text. I will not make up history for a museum exhibit, so a curator should also check the final wording. In this tool, the game is a route through checkpoints with hazard circles, so it will not simulate real sailing, wind or tides. Before we promise them to visitors, we need to confirm that the tool supports a three-minute ending, a best time that resets daily, and a ship and harbour gate appearance. Storm positions will be game design, not a record of real weather, and a small note on the kiosk could say so.

## Prototype decisions

# Short Passage or Safe Passage: prototype decisions

## 1. Look
- A top-down painted sea chart with parchment colours, inked coastlines and a compass rose.
- The player is a small sailing ship, large enough for onlookers to follow.
- Storms are dark swirling circles with a clear pale edge, so the danger area is easy to read.
- The next port flies a bright flag. The finish is a glowing harbour gate.
- Large text and strong contrast. Storms differ from the sea by shape and brightness, not only colour.

## 2. Story beats
The route below is a placeholder for an 1840s passage to Australia. The museum should replace or confirm it against the voyage it wants to tell.
1. Leave Plymouth: "Your voyage begins. Watch the skies."
2. Reach Madeira: "Fresh water and fruit aboard."
3. Reach Cape Verde: "The heat rises as you head south."
4. Reach Cape Town: "Repairs made. Rough southern seas lie ahead."
5. Reach Hobart: "One last leg. Hold your course."
6. Enter the harbour gate at Sydney: "Safe harbour!"

## 3. Flow and target times
The whole go is capped at 180 seconds. These are targets to test, not measured times.

| Part | Storms | Choice | Target time |
|---|---|---|---|
| Title and rules | 0 | none | 10 s |
| Leg 1, to Madeira | 1 | none, learn to steer | 15 s |
| Leg 2, to Cape Verde | 2 | first short or safe choice | 25 s |
| Leg 3, to Cape Town | 3 | short gap or wide way round | 30 s |
| Leg 4, to Hobart | 4 | tightest gap, longest detour | 35 s |
| Leg 5, to the gate | 3 | one last gamble | 25 s |

That totals 140 seconds, leaving 40 seconds for setbacks.

Every choice leg has a wide route that a 7-year-old can manage, and a narrow gap that is visibly shorter.

## 4. Rules the player reads
- Steer with the arrow keys.
- Visit each port in order.
- Touch a storm and you go back to your last port.
- Short way: quick but risky. Long way: slower but safer.
- Reach the glowing gate within 3 minutes.

## 5. Scoring
- No points. The only measure is voyage time, for completed voyages.
- The best time of the day is shown on the title and end screens.
- Setbacks carry no extra penalty beyond the time lost.

## 6. What happens at the end
- **Arrived:** the gate glows and the screen shows your time and the best of the day.
- **Time up:** "Night falls. You reached [last port]. A fine effort, sailor." The wording stays kind.
- Both screens invite the next sailor and should return to the title for the next go.
- To check in the build: the automatic return to the title, and how the best time is cleared each day.

## 7. Playtest questions
1. Can a 7-year-old finish within 3 minutes using the safe routes?
2. Do players notice there are two ways before they set off?
3. Does the short way save enough time to be worth the risk?
4. Is being sent back on leg 4 exciting or discouraging?
5. Can families watching tell where the ship should go next?
6. Do the port messages get read, or are they too long?
7. Do the arrow keys feel comfortable on the kiosk keyboard?

Said to the creator: I've planned a voyage with 4 ports of call, a glowing harbour gate at the end, 13 storms and a 3 minute limit. The first leg teaches steering, and the other four offer a risky short way or a safer long way. The route from Plymouth to Sydney is my placeholder, so please have someone at the museum confirm or replace it. In the build, we should also check that the kiosk returns to the title by itself and that the best time clears each day.

## Build plan

1. **Game:** genre "runner", PC keyboard, one player. 4 port checkpoints in fixed order, 13 storm circles, 1 finishing gate, 180 s limit.
2. **Chart:** 1600 x 900 units, top-down, whole chart on screen with no scrolling. x runs right and y runs down. Parchment sea, inked coastlines (decoration only, no collision), compass rose.
3. **Ship:** arrow keys, 8 directions, diagonals no faster than straight. Speed 45 units/s, instant stop on release, collision radius 12, drawn about 48 long. The ship's centre stays at least 12 inside the chart edges.
4. **Ports (x, y), arrival radius 35:** Start Plymouth (150,120). 1 Madeira (150,420). 2 Cape Verde (250,750). 3 Cape Town (750,750). 4 Hobart (1350,750). Gate at Sydney (1350,150), radius 45. Only the next target flies the bright flag or glows.
5. **Storm rule:** only the current leg's storms are visible and dangerous. They appear on reaching a port and do not move; the swirl is animation only. This keeps one leg's storms from closing another leg's route.
6. **Setback:** if the ship's circle touches a storm, return to the last port (Plymouth on leg 1). Show "Blown back!" for 1 s with controls locked. The clock keeps running.
7. **Leg 1 storm (x, y, radius):** (190,270,50). Steer left around it.
8. **Leg 2 storms:** (90,618,75), (291,557,55). Short: straight through an 80-unit gap. Safe: east, by way of (420,500).
9. **Leg 3 storms:** (500,845,60), (500,655,60), (500,545,60). Short: straight through a 70-unit gap. Safe: north, by way of (500,420).
10. **Leg 4 storms:** (1050,838,60), (1050,662,60), (1050,552,60), (1050,442,60). Short: straight through a 56-unit gap. Safe: north, by way of (1050,300).
11. **Leg 5 storms:** (1480,450,100), (1260,450,60), (1150,450,60). Short: straight through a 60-unit gap. Safe: west, by way of (1030,450).
12. **Route hints:** on legs 2 to 5, draw two faint dotted lines through the points above, labelled "Short: risky" and "Long: safer". They are guides only.
13. **Sailing time estimates (calculated, not played):** about 52 s on the short lines and 82 s on the safe ones. The short way saves about 5, 7, 11 and 6 s on legs 2 to 5.
14. **Storm look:** dark swirl with a pale edge 4 units wide, drawn exactly at the collision radius.
15. **Port messages:** large banner for 3 s, no pause, placed clear of the ship and storms.
   - Start: "Your voyage begins. Watch the skies."
   - Madeira: "Fresh water and fruit aboard."
   - Cape Verde: "The heat rises as you head south."
   - Cape Town: "Repairs made. Rough southern seas lie ahead."
   - Hobart: "One last leg. Hold your course."
   - Gate: "Safe harbour!"
16. **Title screen:** the five rules from the prototype in large text, best time of the day, "Press Space to set sail". The 180 s clock starts on that press.
17. **HUD:** time remaining and next port name, in large high-contrast text.
18. **End screens:** Arrived shows voyage time and best of the day. Time up shows "Night falls. You reached [last port]. A fine effort, sailor." using Plymouth if no port was reached. Both add "Next sailor, step up!" and return to the title after 10 s.
19. **Walk-aways:** the 180 s limit ends an abandoned voyage, and the end screen then returns to the title by itself.
20. **Best time:** completed voyages only, stored on the kiosk with the date, cleared when the date changes.
21. **Test before opening:** each safe and short route can be sailed with arrow keys; a child of 7 finishes in time; the automatic return works; the best time survives a restart and clears the next day.
22. **Museum to confirm:** the port list and messages are a placeholder 1840s passage to Australia. The chart positions are schematic, not geographic.

Said to the creator: I've written the build plan with positions for every port and storm. One change to check: only the storms for the current leg appear, so each short and safe route stays clear and easy for families to read. The sailing times are calculated and still need testing with children. Please also have the museum confirm the ports and messages against the voyage it wants to tell.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":13,"time_limit_s":180,"turn_limit_s":null,"players_at_once":1}
