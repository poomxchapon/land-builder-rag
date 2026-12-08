## Options

### 1. Portal Dash
- **Genre:** runner
- **Pitch:** A short lap of numbered checkpoints around the hall zone. Walk it briskly, steer around the red circles and step into the portal. The fastest clean time goes on the class board.
- **Core loop:** Find the next checkpoint, pick a safe line past the hazard circles, reach it, repeat to the portal, then try to beat your time.
- **Why it fits:** It is the simplest to learn and gets pupils moving quickly. It gives less reason to keep going for pupils who finish early.

### 2. Energy Circuit
- **Genre:** runner
- **Pitch:** A longer winding route that crosses the zone several times, with wide lanes and a few well spaced hazard circles. It is sized so most pupils can finish within two minutes at a brisk walk, and quicker pupils compete on time.
- **Core loop:** Walk to the next checkpoint, weave around hazard circles, get sent back if you clip one, and reach the portal before the whistle.
- **Why it fits:** It gives more continuous movement for a fitness unit. Wide lanes and turns placed well inside the edges discourage charging at walls, and time rewards both pace and careful steering.

### 3. Zigzag Precision
- **Genre:** runner
- **Pitch:** A compact slalom where hazard circles make careful footwork matter more than speed.
- **Core loop:** Read the gaps, step through them with control, collect checkpoints in order and enter the portal cleanly.
- **Why it fits:** It narrows the gap between fitness levels and keeps speed low. It is the weakest of the three for exercise.

Ruled out: battle (A sword fight against a boss does not give the checkpoint course you described, and swinging arms add risk in a class setting.); tactics (It is a board puzzle with guards moving on a beat, so it would not serve a fitness unit.)

## Pick

**Energy Circuit.** Energy Circuit best balances movement, competition and safety for mixed abilities. The route should keep checkpoints and turns at least 1.5 metres inside the 10 by 12 metre zone, avoid long straights, and be tested by an adult before pupils try it.

Said to the creator: 1. Only two pupils can play at once, one per headset, each on their own copy. The whole class cannot run together. Others can take turns or watch.
2. Two runners need two separate clear zones with a wide gap between them. Do not put both in the same 10 by 12 metre space.
3. With 30 pupils at 2 minutes each, one headset needs at least 60 minutes of play and two need at least 30, before fitting and cleaning headsets. Plan other fitness stations for those waiting.
4. I can't promise that the game will stop at your whistle or at 2 minutes. It cannot be assumed to hear the whistle, and a built-in time limit is not a confirmed feature. Plan to stop the runner by voice and check how to end the turn on the headset.
5. Also check whether times from two headsets appear on one leaderboard. Keep a paper list as a backup.
6. Treat this as a brisk walking course, not a sprint. A headset does not make running safe, so have an adult spotter for each zone and keep other pupils well outside it.
7. Hazards are circles on the floor that you walk around. There is nothing to duck under.
8. Walking in short turns is light exercise, so it should not be the only activity in your fitness unit.
9. Before the unit, check Meta's current age rules (some pupils aged 11 or 12 need parent-managed accounts), your school's consent and safeguarding policy, headset fit, hygiene wipes, and let any pupil who feels dizzy or unwell stop or opt out.

## Prototype decisions

# Energy Circuit: prototype decisions

## 1. Look
- A bright "charging circuit" laid over the real sports hall floor, with the hall still clearly visible.
- Checkpoints are large numbered rings. Only the next one glows strongly and the one after shows faintly.
- Hazard circles are flat red-orange discs with a striped edge, so they differ by pattern as well as colour.
- The portal is a tall ring of light, placed well inside the zone so nobody has to run at a wall to reach it.

## 2. Story beats
1. Start: "The circuit is out of power. Charge it up."
2. Checkpoint 5: "Halfway. Keep it steady."
3. Checkpoint 10: "Fully charged. Get to the portal."
4. Portal: "Circuit complete!"

## 3. Flow and times
Zone: 10 x 12 m. The route stays at least 1.5 m inside every edge, using a 7 x 9 m area. It crosses the zone in 5 lanes about 2.25 m apart, roughly 45 m in total.

| Stage | Time |
|---|---|
| Headset on, zone check, stand at start | about 30 s, before the clock |
| Checkpoints 1 to 4: learn the turns, 2 hazards | 0 to about 25 s |
| Checkpoints 5 to 7: 2 hazards | about 25 to 45 s |
| Checkpoints 8 to 10: 2 hazards, then the portal | about 45 to 65 s |
| Hard stop | 120 s |

These are estimates for a brisk walk with no mistakes. Slower pupils and send-backs have the rest of the two minutes.

## 4. Rules the player reads
- Walk, don't run.
- Step into the glowing rings in order.
- Stay out of the striped circles. Touch one and you go back: return on foot to your last ring.
- Reach the portal before time runs out.
- If your teacher says stop, or you see a person or object in the way, stop at once.

## 5. Scoring
- Score is the time from start to portal. Lowest time ranks highest on the class leaderboard.
- Hazards add no extra penalty: the walk back is the cost.
- Pupils who do not finish see how many rings they reached, as a personal target for next time. They get no leaderboard time.

## 6. End
- Portal: the circuit lights up and shows your time.
- At 120 s: the game stops, says "Time! Stand still", and shows rings reached.
- Then the headset passes to the next pupil.
- The game's own timer ends the turn. It does not hear your whistle, so start the two minutes in the game and blow when it shows time up.

## 7. Playtest questions
1. Can your least active pupils finish within 120 s?
2. Does anyone break into a run, and on which lane or turn?
3. Does anyone drift towards the edge of the zone?
4. Are the lanes wide enough to pass each hazard comfortably?
5. Do quicker pupils feel challenged with a route of about a minute?
6. How long does a headset swap and clean really take?
7. Do watching pupils stay outside the zone?

Said to the creator: I've planned 10 checkpoints, 6 well spaced hazards and a portal on a route of about 45 m, with a 120 second stop. The game's timer ends the turn; it can't hear your whistle.

Plan your lesson time: 30 pupils at 2 minutes each is 60 minutes on one headset, before swaps. With two headsets it is about 30 minutes plus swaps, but only if each has its own separate clear zone. Don't put two headset runners on the same floor space. If you only have room for one zone, run one at a time and give waiting pupils another fitness station.

Please also check that your headsets are approved for children of this age (Meta sets a minimum age and requires parent-managed accounts for younger users), along with your school's consent and hygiene rules. If you use two headsets, check whether their times appear on one leaderboard, or keep a class sheet.

## Build plan

# Energy Circuit: build plan

1. **Build type:** genre "runner", Quest mixed reality, walked on a real floor, hall visible. One player at a time.
2. **Zone and coordinates:** 10 m wide (x from -5 to 5) by 12 m long (z from -6 to 6), origin at the centre. All ring, hazard and portal centres stay within x -3.5 to 3.5 and z -4.8 to 4.8. Before each class, line the course up with the taped zone and check the start and portal positions.
3. **Route:** start at (-3.5, -4.5). Five lanes run across the width at z = -4.5, -2.25, 0, 2.25 and 4.5, joined alternately at the ends. Total length 44 m.
4. **Checkpoints** (radius 0.5 m, taken in order) as (x, z):
   1. (0, -4.5)
   2. (3.5, -4.5)
   3. (3.5, -2.25)
   4. (-3.5, -2.25)
   5. (-3.5, 0)
   6. (3.5, 0)
   7. (3.5, 2.25)
   8. (-3.5, 2.25)
   9. (-3.5, 4.5)
   10. (0, 4.5)
5. **Portal:** (3.5, 4.5), tall ring of light, trigger radius 0.6 m. It becomes active only after ring 10.
6. **Hazards** (6, static, radius 0.4 m) as (x, z): H1 (-1.75, -4.8), H2 (0, -2.55), H3 (-1.5, 0.3), H4 (1.5, -0.3), H5 (0, 1.95), H6 (-1.75, 4.8). Each sits 0.3 m off its lane line, leaving a way past on the other side. On the two outer lanes that way is towards the middle of the zone, away from the edge.
7. **Send-back:** if the player's floor position (taken from the headset) enters a hazard, show "Go back to ring N" and highlight the last ring reached. The next ring counts again only after the player steps into that ring. Before ring 1, return to the start. The clock keeps running and there is no added time penalty.
8. **Visuals:** large numbered rings, with the next one glowing strongly and the one after faint. Hazards are flat red-orange discs with striped edges. The portal is a tall ring of light. Keep the real hall clearly visible.
9. **Start:** show the rules, then the player stands at the start and begins the turn. Headset setup (about 30 s) is not timed.
   - Walk, don't run.
   - Step into the glowing rings in order.
   - Stay out of the striped circles. Touch one and you go back: return on foot to your last ring.
   - Reach the portal before time runs out.
   - If your teacher says stop, or you see a person or object in the way, stop at once.
10. **Messages:** at start "The circuit is out of power. Charge it up." At ring 5 "Halfway. Keep it steady." At ring 10 "Fully charged. Get to the portal." At the portal "Circuit complete!" Show each once per turn without blocking the view ahead.
11. **Timer:** 120 s limit, visible to the player. At 0 the game stops, shows "Time! Stand still" and the number of rings reached out of 10.
12. **Scoring:** time from start to portal, lowest first, on the class leaderboard. Unfinished turns show rings reached and get no leaderboard time.
13. **Handover:** after the result, offer "Next pupil", which resets the rings, timer and messages and keeps the leaderboard.
14. **Test before class:** walk the full route in the hall. Check that every hazard can be passed comfortably, a send-back recovers correctly, the 120 s stop works and nothing leads anyone outside the taped zone. Then time a few less active pupils.

Said to the creator: Here is the build plan: a 44 m winding circuit with 10 rings, 6 hazards, a portal and a 120 s hard stop. Three things to plan around. First, 30 pupils on one headset could take about 75 minutes at 2.5 minutes each. With two headsets, each in its own separate clear zone with its own copy, that is roughly halved, but the whole class cannot run at once. Second, the game cannot hear your whistle, so blow it when the game shows time up, or when you need to stop someone early. Third, before the unit, check Meta's current age and account rules for 11 and 12 year olds, along with your school's consent and headset cleaning policies.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":10,"hazards":6,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}
