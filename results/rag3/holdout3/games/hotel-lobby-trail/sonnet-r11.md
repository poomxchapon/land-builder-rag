## Options

### 1. Secret Door Trail
- **Genre:** runner
- **Pitch:** Children wear the headset and walk the ballroom floor to 6 clue checkpoints in story order, steering around 8 trap circles that send them back. The last leg ends at a glowing portal, the secret door. The stopwatch runs, and play stops at 240 s.
- **Core loop:** Read the clue label, walk to the next stop, dodge the trap circles, reach the portal. Each stop gives +100, and the best time goes on the weekly board.
- **Why it fits:** It is the closest match to the pitch: follow clues point to point, avoid traps, find a secret door. It settles 'turn' as one 240 s walk against a stopwatch, so staff can stop it at any moment. The portal sits on the side of the room where the waiting children and staff stand, so they can cheer.

### 2. Guard Floor Puzzle
- **Genre:** tactics
- **Pitch:** Children move a chess piece across 3 boards of 6 x 8 squares laid out on the ballroom floor. They capture 3 clue targets in order while guards step on a 3.5 s beat. The last board hides the secret door.
- **Core loop:** Plan a move, capture the next target, avoid the guards and cracked squares. Each hit adds 5 s, and there are 3 hearts.
- **Why it fits:** It settles 'avoiding traps' as thinking ahead rather than walking fast, and it suits older children. Every child gets the same boards, so they can compare their lines. It has no time limit, so staff can end a turn at any point. The ranking is boards cleared first, then time, which differs from a pure best-time rule.

### 3. Parent-Call Trail on PC
- **Genre:** runner
- **Pitch:** The same clue-and-trap walk is played with the keyboard on a PC. The child under 10 moves while the waiting children call out directions. The run ends when the 240 s limit stops it, or at the portal.
- **Core loop:** Walk to each clue checkpoint in order, dodge the trap circles, reach the portal. Friends watch the screen and shout hints.
- **Why it fits:** It tests the assumption that the game must be a headset game. It settles 'children aged 6 to 12' for the younger ones, who are below the Quest age floor. It is not meant to be the main pick, because the creator asked for a headset adventure on the real ballroom floor.

Ruled out: battle (Sword fighting does not match 'follow clues and avoid traps', and a battle has no time limit that could stop a turn, so it was not offered.)

## Pick

**Secret Door Trail.** It keeps the creator's main wish: a headset walk on the ballroom floor following clues, avoiding traps, to a secret door. It also fits 4-minute solo turns and a best-time leaderboard.

Said to the creator: 1) Meta sets a minimum age of 10 for Quest, and says an adult should always supervise a child using the headset. Your club includes ages 6 to 9, so the headset game suits ages 10 to 12 with a staff member beside them. Younger children can use a PC version (option 3) or join as watchers who call out hints. 2) Spectators outside the headset see only bodies walking, not the virtual floor. I will put the finish portal and the leaderboard on a wall screen near where the waiting children stand, outside the walking route. The ranking is by best time as you asked, and staff enter first name and room number.

## Prototype decisions

1. **Look.** The ballroom is seen through the headset with the real room visible, and only the parquet changes. Warm gold lantern glows mark the 6 clue stops. The 8 trap circles are soft dark-blue "ink pools" with a faint purple edge, friendly rather than scary. The portal is a tall glowing golden doorway at the east end, the side where staff and waiting children stand and cheer.

2. **Route (metres from the room centre, x then z).** Start at the west end by stop 1.
- Stops: 1 (-4.0, -2.0), 2 (-2.0, 1.5), 3 (-0.2, -1.8), 4 (1.2, 2.2), 5 (2.4, -1.8), 6 (3.4, 2.2). Portal (4.0, 0.0).
- Leg lengths: 4.03, 3.76, 4.24, 4.18, 4.12 m, then 2.28 m to the portal. The route is about 22.6 m plus the first step from the start.
- Traps (0.6 m radius, each at least 1.3 m from every stop): T1 (-3.4, 0.0), T2 (-2.4, -1.0), T3 (-1.0, 0.0), T4 (-0.6, 2.4), T5 (0.5, -0.4), T6 (1.6, 0.4), T7 (2.6, -0.4), T8 (2.8, 0.9).
- Every stop and the portal sit inside the 0.6 m clear margin.

3. **Story beats.** The story is carried only by the intro card and the stop labels. Nobody talks and nothing is picked up.
- Intro card: "The old hotel hides a secret door. Follow the clues in order and keep out of the ink pools. Find the glowing door!"
- Stop 1: "Clue 1: The hotel clock stopped at midnight."
- Stop 2: "Clue 2: A lantern glows where the dancers once turned."
- Stop 3: "Clue 3: Cross the moonlit floor. The mice are watching."
- Stop 4 (best moment, at two thirds of the route): "Clue 4: The wall hums. The door is close!"
- Stop 5: "Clue 5: See the golden handle shimmer."
- Stop 6: "Last clue: Step into the glow."
- All labels use arrival verbs or story lines. None asks for a hand action, jumping or sitting.

4. **Flow with times.**
- 0 to 30 s: a staff member fits the headset and reads the intro card aloud. The stopwatch starts when the child starts walking.
- Legs 1 and 2 (2 traps each side, by the first two stops) teach the traps.
- Leg 3 (stop 3 to 4) and leg 4 have the densest traps: T5, T6, T7.
- Stop 4 is the story turn.
- Leg 5 has one trap (T8). Leg 6, stop 6 to the portal, has no traps, so there is a calm walk to the door.
- A clean walk at 0.5 to 1 m/s takes roughly 25 to 45 s. Most children will finish well inside the turn, and the 240 s cap is a safety stop.
- Staff can stop a turn at any moment, and the score so far is kept.

5. **Rules the player reads.** Walk to the clues in order. Stay out of the ink pools: touching one sends you back. Reach the glowing door to finish. A turn lasts at most 4 minutes. Walk, do not run.

6. **Scoring.** The engine gives 100 per stop (600 for all 6), minus 25 per trap hit, plus a bonus at the portal. The score is also the clue count, so there is no item row.
- Winner for the weekly sundae: the creator's rule applies, so the best finishing time wins. The stopwatch time is the deciding number, not the engine score. A fast child with trap hits can score lower than a slower clean one.
- Tie-break: the lower number of trap hits, then the earlier day of the week.
- Staff keep the weekly list by hand with first name, room number and time.

7. **What happens at the end.** At the portal the child sees the score and time, and staff write the time on the list. If time runs out, or staff stop the turn, the score reached still counts and the last card says kindly: "Great searching! The door is hiding a little longer. Come back and find it!" The helper walks the child off the floor. A run that did not reach the portal is listed as stops reached and cannot win the sundae.

8. **Playtest questions.**
- Do 6 to 8 year olds read the labels while standing, or does the helper have to read them aloud?
- Do the 6 to 8 year olds find the dense middle traps unfair, and do 11 to 12 year olds find the course too easy?
- Can the helper stand at the east wall and still see the whole floor?
- Do children wait too long between turns with 10 in the club?
- Is the staff time list easy to keep?

Said to the creator: 1) The engine scores 100 per stop, minus 25 per trap hit, plus a portal bonus, but your sundae goes to the best time. So I kept your rule: time decides, and staff keep the weekly list with first name, room number and time by hand. 2) A clean walk on this floor takes well under a minute, so the 4 minute turn is a safety stop rather than the normal ending. Staff can stop a turn at any time, and a child who is stopped keeps their score and sees a kind last card.

## Build plan

1. Genre runner, solo, 1 child walking at once, Quest mixed reality, room 10 m x 7 m, usable x -4.4 to 4.4 and z -2.9 to 2.9.
2. plan.units = 6 checkpoints, plan.hazards = 8, plan.time_limit_s = 240, plan.turn_limit_s = null (one go is the whole play; staff can stop it at any moment).
3. Stops in order (x, z in m): S1 (-4.0, -2.0), S2 (-2.0, 1.5), S3 (-0.2, -1.8), S4 (1.2, 2.2), S5 (2.4, -1.8), S6 (3.4, 2.2). Portal (4.0, 0.0) at the east end. Start at S1.
4. Legs: 4.03, 3.76, 4.24, 4.18, 4.12 m, then 2.28 m to the portal, total about 22.6 m. All legs are within 1.8 to 6 m. Every point is inside the x and z limits.
5. Traps, radius 0.6 m: T1 (-3.4, 0.0), T2 (-2.4, -1.0), T3 (-1.0, 0.0), T4 (-0.6, 2.4), T5 (0.5, -0.4), T6 (1.6, 0.4), T7 (2.6, -0.4), T8 (2.8, 0.9). Checked: the nearest stop or portal is at least 1.41 m from each trap centre, so the edge gap is at least 0.8 m (limit 0.7 m).
6. Trap density: legs 1 and 2 teach the traps, legs 3 and 4 are densest (T5, T6, T7), leg 5 has T8, the last leg to the portal has none.
7. Intro card: "The old hotel hides a secret door. Follow the clues in order and keep out of the ink pools. Find the glowing door!"
8. Labels: S1 "Clue 1: The hotel clock stopped at midnight." S2 "Clue 2: A lantern glows where the dancers once turned." S3 "Clue 3: Cross the moonlit floor. The mice are watching." S4 "Clue 4: The wall hums. The door is close!" S5 "Clue 5: See the golden handle shimmer." S6 "Last clue: Step into the glow." Story lives only on the card and labels, no talking, nothing picked up.
9. Best moment is S4, at 12.03 m of 22.6 m (53% of the route), before two thirds.
10. Scoring by the engine: 100 per stop, minus 25 per trap hit, plus a portal bonus. No item row; the score is the clue count.
11. Winner for the sundae: best finishing time at the portal, kept by staff by hand (first name, room number, time). Tie-break: fewer trap hits, then earlier day of the week. Runs that do not reach the portal are listed as stops reached and cannot win.
12. End at 240 s or when staff stop the turn: the score reached counts. Last card: "Great searching! The door is hiding a little longer. Come back and find it!" A helper walks the child off the floor.
13. Look: real room visible, only the parquet changes. Gold lantern glows at stops, soft dark-blue ink pools with a faint purple edge, tall golden door portal at the east end where staff stand.
14. Rules shown: walk to the clues in order, stay out of the ink pools (touching sends you back), reach the glowing door, a turn lasts at most 4 minutes, walk do not run.

Said to the creator: 1. The engine scores points (100 per stop, minus 25 per trap hit, plus a portal bonus) and does not keep a name, room number or weekly board, so staff keep the list by hand and the sundae goes to the best finishing time, not the highest score. 2. A child who is stopped or times out before the portal keeps their score and is listed by stops reached, but cannot win the sundae.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":8,"time_limit_s":240,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options chosen from more candidate shapes, differing on genre, others and time: rv-options-list-more-than-you-keep; Age floor of 10 stated, PC and watcher alternatives offered: sp-quest-minimum-age-10; Spectator plan: portal and leaderboard on the audience side, children kept outside the route: un-hidden-assumption-spectators-see; Clues become ordered checkpoint labels, score +100 each, no bag or free-order collecting: cs-inventory-wish; Story told on intro card and labels, no talking characters: cs-npc-dialogue-wish; Solo turns with waiting children outside the route and a visible leaderboard: sp-turn-one-headset-into-a-party; 240 s cap, 6 checkpoints, 8 hazards within runner limits on a 10 x 7 m floor: none; Tactics option uses 3 boards, 3 targets, guard beat 3.5 s, floor needs 3 x 3 m: none

**Prototype:** Story told by intro card and stop labels only, no talking characters: cs-npc-dialogue-wish; Labels use story lines and arrival verbs, nothing needing hands or jumping: st-label-safe-verbs; Score reached at time-out counts, kind last card, best moment at stop 4 of 6: rv-race-not-finished; Winner by best finishing time, tie-break named, engine score difference stated: rv-furthest-at-cutoff; One child per turn, spectators and staff at the east wall near the portal: pu-single-headset-birthday-race; Traps get denser through the middle, then a calm final leg to the portal: pt-flow-runner-5min; Score of 100 per stop used as the clue count, no item row: cs-inventory-wish; 6 stops, 8 traps, spacing 1.8 to 6 m, traps at least 1.3 m from stops, all inside the 0.6 m margin, 240 s limit: engine limits: runner floor and plan numbers

**Build:** 6 stops, 8 traps, spacing and trap gaps checked against the floor limits: [gn-runner-checkpoints-by-size]; time_limit_s 240 as one turn, turn_limit_s null: [cs-time-limit-range]; Story only on intro card and stop labels, no talking: [cs-npc-dialogue-wish]; Score is the clue count, no item row: [cs-inventory-wish]; Kind time-out card, score counts, helper walks child off, best moment at stop 4 before two thirds: [rv-race-not-finished]; Winner by finishing time, tie-break by trap hits, unfinished runs cannot win: [rv-furthest-at-cutoff]; Coordinates, trap radius, portal leg and x/z ranges: Engine limits
