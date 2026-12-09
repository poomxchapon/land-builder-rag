## Options

### 1. Clue Trail to the Secret Door
- **Genre:** runner
- **Pitch:** Kids walk the ballroom floor in mixed reality, following six clue checkpoints in story order while dodging trap circles that send them back, and the last leg ends at a glowing secret-door portal.
- **Core loop:** Walk to the next clue, read its label, steer around the trap circles, repeat until the portal. A stopwatch runs, the turn is cut at 240 s, and the fastest finish goes on the weekly board. Staff can end a turn at any moment.
- **Why it fits:** This is the most direct build of 'follow clues point to point, avoid traps, find a secret door'. It settles 'clues' as checkpoint labels touched in order, and 'traps' as hazard circles. The 10 x 7 m floor fits 6 stops at 2 to 4 m apart. Best time is the creator's own winner rule. It is gentle and has no scares.

### 2. Key Keeper's Vault
- **Genre:** battle
- **Pitch:** Over a few chapters the child swings a sword to clear guards and gather keys in any order, then faces the crowned warrior who guards the secret door.
- **Core loop:** Clear or collect in each chapter with progress shown on screen, then move to the next chapter, and finally the boss. The clock counts up. A staff member stops the turn at 240 s.
- **Why it fits:** It settles 'find' as collecting 2 to 12 keys in free order, and 'traps' as enemies. The floor is large enough for a beast. The cost is that it does not follow the clue-to-clue route the creator described. A result is only posted when the game ends, so a turn stopped at 4 minutes posts nothing, and a full run may not fit in 4 minutes.

### 3. Knight's Secret Door (PC, for the little ones)
- **Genre:** tactics
- **Pitch:** Younger children play at a screen with the mouse. They move a chess piece across boards, capturing treasure targets in order while guards move on a beat, and the last board opens the secret door. This breaks the assumption that everyone must wear the headset.
- **Core loop:** Click a square to move, capture targets in order, avoid guards and cracked squares, clear 3 to 4 boards. The clock counts every board, each hit adds 5 s, and there is no time limit. Staff stop a turn at 240 s.
- **Why it fits:** It settles 'players' as children under 10 who cannot use a Quest, and 'traps' as guards and cracks. Waiting children can call out hints. It is there to test the headset assumption, not to be picked. Its board ranks by boards cleared, then time, which differs from the creator's best-time rule.

## Pick

**Clue Trail to the Secret Door.** It matches the pitch most closely: clues from point to point, traps to avoid, and a secret door as the portal. It also fits the 10 x 7 m floor and the best-time winner rule, and a turn is easy to stop at 240 s.

Said to the creator: 1) A Quest headset is for ages 10 and up, and an adult should supervise every child who plays, so your 6 to 9 year olds cannot officially wear it. Choose one: the headset game for ages 10 to 12 with a staff member beside each child, a PC version for the younger ones, or the younger children as watchers who cheer and call out. 2) People watching see only bodies walking, not the virtual floor. Plan a wall screen for the leaderboard, keep waiting children seated outside the walking floor, and put the portal on the side where the crowd stands so they can cheer the finish.

## Prototype decisions

## Prototype: Clue Trail to the Secret Door

**1. Look**
- Mixed reality: the real parquet stays visible and only the floor is changed. Warm lamplight, a storybook feel, nothing scary.
- Clues are glowing brass lanterns. Traps are soft pulsing red rings on the floor (about 0.6 m radius). The portal is a tall glowing secret door.
- Parents and friends sit along the walls. The 0.6 m edge margin is kept clear, and no stop sits in a corner, so a staff member can stand beside the player.

**2. Story (intro card, 3 sentences)**
A hotel secret was hidden in the ballroom long ago. Follow the six clues in order and keep your feet out of the red rings. The last clue shows where the secret door is.

**3. Route (metres from floor centre)**
| Stop | x, z | Leg from previous | Label |
|---|---|---|---|
| 1 | -3.6, -2.0 | start | The old clock stopped at seven. |
| 2 | -1.2, -2.2 | 2.41 m | See the fox who guards the stairs. |
| 3 | 0.8, -0.6 | 2.56 m | Pass under the painted moon. |
| 4 | 3.4, -1.8 | 2.86 m | The map was torn here. Nearly there! |
| 5 | 3.2, 1.6 | 3.41 m | A secret hums behind the curtains. |
| 6 | 0.2, 2.2 | 3.06 m | The last candle points to a hidden door. |
| Portal | -3.4, 1.4 | 3.69 m | Secret door |

The route is about 18 m, and every leg is inside 1.8 to 6 m.

Trap rings (centre, each at least 1.3 m from every stop):
- T1 (-2.4, -1.2), beside leg 1-2.
- T2 (-0.6, -0.6), beside leg 2-3.
- T3 (2.0, -1.6), on leg 3-4.
- T4 (3.4, 0.0), on leg 4-5.
- T5 (1.8, 2.0), on leg 5-6.

The last leg to the portal has no traps, so it is a calm finish.

**4. Flow with times**
- 0:00 Staff fit the headset and the intro card shows. Parents watch from the walls.
- 0:15 Stops 1 and 2 with T1 and T2 beside the path. Kids learn to step around a ring.
- Stop 3 to stop 4: T3 sits in the way and forces a curve. Stop 4 is two thirds along (the story turn: the torn map), so slow players still reach it.
- Stops 4 to 6 are the densest part (T4, T5), then the calm walk to the portal.
- A steady walker takes roughly 1.5 to 3 minutes. The walking itself is only about 18 to 36 s, and the rest is looking around.
- 4:00 The turn is cut at 240 s. Staff can also end a turn at any moment.

**5. Rules the player reads**
- Walk to each lantern in order. Its clue shows for about 2 seconds.
- Step into a red ring and you are sent back. It also costs points.
- Reach the glowing door to finish. A turn lasts at most 4 minutes.
- Walk, do not run. Stay on the cleared floor.

**6. Scoring**
- +100 per clue, so the score doubles as the clue count (max 600 from clues).
- -25 for every trap step.
- A bonus is added at the portal.
- At time-out the score reached so far counts and is shown.

**7. Ending**
- Portal: the door glows open and the score and time show.
- Time-out or early stop: the last card reads kindly, such as "You found X clues. The door is still waiting for you!" Staff walk the child off the floor and the next child steps up.

**8. Winner and leaderboard**
- The creator's rule is best time wins the weekly sundae. The engine ranks by score, so a trap step can cost a faster child. Decision: the board follows the engine's score, and staff note the stopwatch time to break ties.
- First name and room number go on the board as staff enter or record them.

**9. Playtest questions**
- Do 6 year olds find the next lantern without help? Do 12 year olds find the trail too easy?
- Do the rings read as friendly and are they easy to see on parquet in the evening light?
- Is T3 or T4 too hard to go around in the 1.2 m lane?
- Does the 4 minute cap ever matter, or should staff end turns sooner to keep the queue short?
- Do the children understand the torn-map moment at stop 4?

Said to the creator: 1) The engine's score (100 per clue, minus 25 per trap step, plus a portal bonus) decides the board, not time alone, so a faster child who steps in a trap can rank lower. I show the stopwatch time so staff can note it as a tie-break. 2) The route is about 18 m, so a quick child could finish in well under a minute. The 240 s cap is a safety stop, and children who do not finish keep their score and get a kind last card.

## Build plan

1. Genre: runner, solo, 1 player at a time, Quest mixed reality on the 10 x 7 m ballroom floor. Usable floor for stop centres: x -4.4 to 4.4, z -2.9 to 2.9 (0.6 m edge kept clear).
2. Title: Clue Trail to the Secret Door. Intro card (3 sentences): A hotel secret was hidden in the ballroom long ago. Follow the six clues in order and keep your feet out of the red rings. The last clue shows where the secret door is.
3. Checkpoints (6, in order, metres from floor centre, leg length computed from the coordinates):
   - Stop 1 (-3.6, -2.0): The old clock stopped at seven.
   - Stop 2 (-1.2, -2.2), leg 2.41 m: See the fox who guards the stairs.
   - Stop 3 (0.8, -0.6), leg 2.56 m: Pass under the painted moon.
   - Stop 4 (3.4, -1.8), leg 2.86 m: The map was torn here. Nearly there!
   - Stop 5 (3.2, 1.6), leg 3.41 m: A secret hums behind the curtains.
   - Stop 6 (0.2, 2.2), leg 3.06 m: The last candle points to a hidden door.
   - Portal (-3.4, 1.4), leg 3.69 m: Secret door.
   All legs are inside 1.8 to 6 m. Route is about 18.0 m. No stop is in a corner, so a staff member can stand beside the child.
4. Hazard rings (5, radius about 0.6 m, each centre at least 1.3 m from every stop so 0.7 m of clear edge): T1 (-2.4, -1.2), T2 (-0.6, -0.6), T3 (2.0, -1.6) on leg 3-4 and forces a curve, T4 (3.4, 0.0) on leg 4-5 (go round on the wider west side), T5 (1.8, 2.0). No ring on the last leg to the portal, so the finish is calm. Walking lane stays 1.2 m wide around every ring.
5. Look: real parquet stays visible. Clues are glowing brass lanterns, rings are soft pulsing red, the portal is a tall glowing secret door. Warm lamplight, nothing scary. Scenery models only, no talking: a clock by stop 1, a fox by stop 2, a painted moon by stop 3, a torn map by stop 4, curtains by stop 5, a candle by stop 6. Scenery animations loop all the time, so use only gentle ones. Do not place scenery inside rings or the 1.2 m lanes.
6. On arrival at a lantern the engine shows its label for about 2 s, adds 100 and plays a short tone. Nothing else happens there. All sound is short built-in tones.
7. Scoring (engine rule): +100 per clue (max 600 from clues), minus 25 per hazard step, plus the engine's bonus at the portal. A ring step sends the child back. The score doubles as the clue count, with no bag or key row on screen.
8. Time: one turn is 240 s (game time limit 240). A stopwatch is shown. Clean walking is only about 18 to 36 s, so the cap is a safety net, not a pressure. The best moment (stop 4, the torn map) is at 43% of the route distance and 4 of 6 stops, before the last third, so slow children still reach it.
9. Endings: Portal: the door glows open, score and time show. Time-out (240 s): the score reached so far counts, and the last card says kindly, for example 'You found X clues. The door is still waiting for you!' Staff walk the child off the floor and the next child steps up. Staff can stop a turn at any moment by taking the headset from the child, and the partial score stands.
10. Rules the player reads: Walk to each lantern in order. A red ring sends you back and costs 25 points. Reach the glowing door to finish. A turn lasts at most 4 minutes and your score so far counts. Walk, do not run. Stay on the cleared floor.
11. Leaderboard: the engine ranks by score. Staff write down first name, room number and stopwatch time after each turn. Equal scores are separated by the faster stopwatch time.
12. Staff setup: clear the floor after breakfast, keep the 0.6 m edge free, parents and friends sit along the walls, staff fit the headset and stand beside the child.
13. Playtest: can 6 year olds find the next lantern alone, is it too easy for 12 year olds, are the rings visible on parquet in evening light, is T3 or T4 too tight, does the 240 s cap ever matter.

Said to the creator: 1. Your rule is best time wins the sundae, but the game ranks by score (100 per clue, minus 25 per ring step, plus a portal bonus). So a child who steps in rings can rank below a slower, cleaner one. The plan keeps the game's score for the board and has staff note the stopwatch time to break ties; say if you would rather staff pick the weekly winner by stopwatch time alone among children who reached the door. 2. The game does not take names, so staff write down first name, room number and time after each turn.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":5,"time_limit_s":240,"turn_limit_s":240,"players_at_once":1}

**Options:** Offered three options that differ on genre, goal and time, with the PC tactics one as the assumption-breaker: rv-options-list-more-than-you-keep; Told the creator about the Quest age floor of 10 and offered 10+ with an adult, PC, or watchers: sp-quest-minimum-age-10; Spectator plan: wall leaderboard, seated crowd outside the floor, portal near the audience: un-hidden-assumption-spectators-see; Clues become checkpoint labels in story order, with the score as progress: cs-inventory-wish; Story told on the intro card and labels, with no talking characters: cs-npc-dialogue-wish; Solo turns with waiting children cheering outside the floor, kept friendly with no scares: sp-make-one-headset-party-queues-part; Turn length 240 s cutoff, solo mode, best-time winner rule: none; Runner route within 4 to 8 stops, spacing and hazard limits on the 10 x 7 m floor: none; Battle result is only posted when the game ends, and tactics ranks by boards then time, so both differ from the creator's rule: none

**Prototype:** Clues are checkpoint labels touched in story order, written as story lines with no hand verbs: st-label-safe-verbs; Story lives on a 3-sentence intro card and the label order, with no characters to talk to (the fox is only a label): cs-npc-dialogue-wish; Clues act as the collection, with +100 each as the count: cs-inventory-wish; Score at time-out counts, kind last card, key story moment at stop 4 of 6 (two thirds): rv-race-not-finished; Cozy storybook look and no scares, one clue per page of the story: cs-make-each-checkpoint-a-bedtime-story; Short solo turns with a visible score and leaderboard, friends watch from the walls: pu-single-headset-birthday-race; Hazard density rises toward stops 4 to 6, then a calm final leg: pt-flow-runner-5min; Stop and trap coordinates, spacing 1.8 to 6 m, traps at least 1.3 m from stops, 0.6 m edge margin, 5 traps, 6 stops: engine limits; Board follows engine score with stopwatch time as the staff tie-break, turn cut at 240 s: rv-furthest-at-cutoff

**Build:** 6 checkpoints plus portal, legs 2.41 to 3.69 m on a 10 x 7 m floor: gn-runner-checkpoints-by-size; All stop and ring coordinates inside x +-4.4, z +-2.9, rings 1.3 m from stops, 1.2 m lanes, no corner stops: none; Time limit 240 s equal to one turn, in seconds: cs-time-limit-range; Kind time-out card, partial score counts, staff walk the child off, key moment at stop 4 before the last third: rv-race-not-finished; Tie-break by stopwatch time and stating that the engine's score decides the board, not best time: rv-furthest-at-cutoff; Story only on intro card and labels, scenery models beside stops, no dialogue: cs-npc-dialogue-wish; Clues are checkpoint labels touched in order, score as the clue count, no HUD bag: cs-inventory-wish; Only short built-in tones and looping scenery animation, no voice or music: none
