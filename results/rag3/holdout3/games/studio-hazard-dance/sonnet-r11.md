## Options

### 1. Weave the Studio
- **Genre:** runner
- **Pitch:** Dancers travel a floor path of 5 checkpoints across the studio, each named as a stage in a short dance phrase, while hazard circles mark zones to steer around. A portal ends the piece. Each turn is up to 120 s and the finish time is shown to compare.
- **Core loop:** Walk to each checkpoint in order, curve around the hazard circles, lose your place if you touch one, reach the portal. Take turns while the class watches and gives notes on pathways and spacing.
- **Why it fits:** It is the direct match for travelling between points while avoiding zones. 'Zones moving like other dancers' is settled as hazards placed so the route has to bend around them, because runner hazards are fixed circles and do not move. Time is a stopwatch with a 120 s cutoff, played as turns, with times compared and no winner.

### 2. Floor Pattern Puzzle
- **Genre:** tactics
- **Pitch:** Dancers plan a path as a chess piece across 6 x 8 boards, capturing targets in order while guards step on a beat. They walk the board on the real floor, thinking about pathways and spacing before they move.
- **Core loop:** Read the board, choose a line past the guards, capture targets in order, finish all boards. Hits add 5 s to the clock. Everyone gets the same boards, so the class can compare lines.
- **Why it fits:** 'Zones' is settled as guards that really move on a beat, which is closer to dancers weaving around each other than fixed circles. It is a thinking game about pathways. It has no time limit, so it will not fit a 120 s piece of music, and the beat is 3 s or slower.

### 3. Duel the Partner
- **Genre:** battle
- **Pitch:** A sword battle in chapters where the dancer moves around approaching enemies and a fixed boss, using the controller as a sweeping arm line.
- **Core loop:** Dodge, step and swing through chapters until the boss falls. The clock counts up.
- **Why it fits:** This breaks the assumption that the game is about avoiding. 'Avoiding zones' is tested by making fighting the centre. It is there to test the idea, not to be picked, because it drops travelling between points and avoiding, and it has no 120 s cutoff.

## Pick

**Weave the Studio.** It is the only option that keeps the creator's main wish: travelling between points while avoiding zones, with a 120 s turn, a time to compare, and a floor of 9 x 6 m that suits a flowing route.

Said to the creator: Two things to know. First, the zones in this game are fixed circles, so they cannot move like dancers. I will place them so the route has to curve around them, and a changed layout between turns can give variety. Second, there is no winner: each dancer's time is shown for comparing for fun. Mirrors and lighting are not an issue; I will use steady studio lighting.

## Prototype decisions

1. **Look (creator: flowing, graceful; mirrors on one wall).** Mixed reality on the real sprung floor. Only the floor changes: soft pale path ribbons between checkpoints, hazard circles as slow-looking dark ink pools, and a portal as a ring of light. The mirror is on the north long wall (z = +2.4 side). It stays visible and nothing covers the walls or ceiling. Checkpoints sit where dancers can see their own line in the mirror.

2. **Story beats (intro card, 3 sentences).** 'A short phrase travels across the floor. Let your path curve around the pools. Finish at the ring of light.' No characters talk. The story is carried by the checkpoint labels in order.

3. **Course (5 checkpoints, 5 hazards, portal), metres from centre, x then z.**
- C1 (-3.6, -1.6) label 'Opening: begin with a long breath'
- C2 (-1.2, -1.8) label 'Gather toward the centre' (2.41 m from C1)
- C3 (0.2, 0.9) label 'Rise: see your line in the mirror' (3.04 m)
- C4 (2.0, -1.0) label 'Turn and let the path curve' (2.62 m)
- C5 (3.6, 1.6) label 'Release into the last line' (3.05 m)
- Portal (1.4, 1.9), 2.22 m from C5 (a turn back toward the middle).
- Hazards (radius 0.45): H1 (-2.4, -1.7), H2 (-0.5, -0.45), H3 (1.1, -0.05), H4 (2.8, 0.3), H5 (2.5, 1.75). Each is at least 0.85 m from every stop, so the 0.4 m edge gap holds. Each sits near the straight line between two stops, so the route must bend around it.
- Route length is about 13.3 m.

4. **Flow with times.** 0 to 10 s: story card and first view. About 10 to 30 s: easy first leg C1 to C2 past H1, one bend. About 30 to 55 s: C2 to C3 around H2, then the mirror moment at C3 (the third stop, before two thirds of the route). About 55 to 80 s: C3 to C4 past H3, then C4 to C5 past H4, the tightest curves. About 80 to 100 s: C5 to the portal past H5, then the finish. The clean walk is about 30 to 50 s at a slow dance walk. The rest of the 120 s is for slower, more expressive travel, which suits the class. Nothing is stretched to fill it.

5. **Rules the player reads.** Walk to each glowing point in order. Touching a dark pool sends you back, so curve around it. The ring of light ends your turn. A turn stops at 2 minutes.

6. **Scoring.** The engine scores 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. The finish time is shown as a stopwatch. There is no winner. The class compares times for fun and discusses pathways. Time and score are both shown, and the teacher decides what to discuss.

7. **End.** At the portal: 'You travelled the whole phrase' with the time. At time-out: checkpoints reached count, with a kind line such as 'Lovely travelling, the phrase continues next turn', and a helper walks the dancer off. Then the next dancer steps in. One dancer walks at a time, so no cells are needed. The other 11 watch from the sides, off the route.

8. **Playtest questions.** Do dancers keep a flowing pace or rush to beat the clock? Do the pools read as 'other dancers to weave around' even though they do not move? Is the mirror visible from C3 and C4? Do watchers have clear notes to give on pathways and spacing?

Said to the creator: Two things differ from your wish. Hazards cannot move, so 'zones moving like dancers' becomes 5 fixed circles placed so the route has to bend around them. The game has no music, only short tones, so dancers cannot move to a piece of music through the game; play your own track from a speaker for the 2-minute turn. A clean walk takes only about 30 to 50 s, so the rest of the turn is for slow, expressive travel. The game also shows a score (100 per checkpoint, minus 25 per hazard hit) next to the time, and there is still no winner. Which long wall are the mirrors on? I assumed the north side, and the route can flip if not.

## Build plan

1. Genre runner, title 'Weave the Studio', mixed reality on the Quest, solo play, one dancer at a time, 12 dancers taking turns.
2. Floor: 9 x 6 m studio. Stop centres stay within x -3.9 to 3.9 and z -2.4 to 2.4. The mirror is on the north long wall (z = +2.4 side). Only the floor is augmented, so walls and mirror stay clear.
3. plan: units 5, hazards 5, time_limit_s 120, turn_limit_s null, players_at_once 1.
4. Checkpoints in order (x, z in m, leg length from the previous stop):
   - C1 (-3.6, -1.6) 'Opening: begin with a long breath'
   - C2 (-1.2, -1.8) 'Gather toward the centre', 2.41 m
   - C3 (0.2, 0.9) 'Rise: see your line in the mirror', 3.04 m
   - C4 (2.0, -1.0) 'Turn and let the path curve', 2.62 m
   - C5 (3.6, 1.6) 'Release into the last line', 3.05 m
5. Portal at (1.4, 1.9), 2.22 m from C5. Total straight-line route is 13.34 m. All legs are within 1.2 to 4 m.
6. Hazards, radius 0.45 m: H1 (-2.4, -1.7), H2 (-0.5, -0.45), H3 (1.1, -0.05), H4 (2.8, 0.3), H5 (2.5, 1.75). Every hazard centre is at least 1.11 m from every stop and the portal, so the 0.4 m edge gap holds. H2 sits exactly on the C2 to C3 line. Each hazard sits near a leg so the route must bend. Walking lane is 1.2 m wide.
7. Look: pale path ribbons between stops, hazards as dark ink pools, portal as a ring of light.
8. Intro card (3 sentences): 'A short phrase travels across the floor. Let your path curve around the pools. Finish at the ring of light.' No characters and no talking. The story is carried by the order of the five checkpoint labels, which the engine shows for about 2 s on arrival.
9. Key moment: C3 is reached after 5.45 m of 13.34 m (about 41 percent), before two thirds of the route, so slow dancers still meet it.
10. Rules shown to the player: walk to each glowing point in order; touching a dark pool sends you back, so curve around it; the ring of light ends your turn; a turn stops at 2 minutes and the score at that moment counts.
11. Scoring is the engine's: 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus. A stopwatch shows the finish time. No winner is declared. The teacher uses the times to compare for fun and to lead notes on pathways and spacing.
12. End at the portal: 'You travelled the whole phrase' with the time. At 120 s: checkpoints reached, plus a kind line 'Lovely travelling, the phrase continues next turn'. A helper walks the dancer off, then the next dancer steps in. The other 11 watch from the sides, off the route.
13. Pacing: a clean slow dance walk takes about 30 to 50 s, so the rest of the 120 s is for slower, expressive travel. Nothing is stretched to fill the time. Sound is only the engine's short tones.
14. Playtest: do dancers keep a flowing pace or rush; do the pools read as dancers to weave around; is the mirror visible from C3 and C4; do watchers have clear notes to give.

Said to the creator: 1. The zones cannot move: runner hazards are fixed circles, so I placed them so the route has to bend around them like other dancers. 2. The engine shows a score as well as the stopwatch time and has no winner mode; you can simply discuss the times and ignore the score, and at 120 s the checkpoints reached are shown with a kind closing line.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":5,"time_limit_s":120,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick runner with 5 checkpoints and a 120 s turn: [th-single-headset-short-race]; Three options differ on genre, goal, time and way of playing, one breaks the avoid assumption: [rv-options-list-more-than-you-keep]; Studio lighting for a steady-lit indoor studio: [un-default-lighting]; Hazards are fixed circles, not moving dancers; tactics guard beat 3 s or slower: none; Turn length 120 s and time compared with no winner: none; Story kept on labels, no dialogue: [cs-npc-dialogue-wish]

**Prototype:** 5 checkpoints, 5 hazards, spacing 2.2 to 3.05 m, all inside the floor ranges and the 0.85 m hazard to stop clearance: Engine limits; Fixed hazard circles placed to force curved pathways instead of moving zones: Engine limits; Checkpoint labels use story lines and arrival verbs only (see), no body actions: st-label-safe-verbs; Story on a short intro card plus ordered labels, no talking characters: cs-npc-dialogue-wish; Only the floor changes, mirror wall and ceiling stay visible, no fake walls: pt-ka-mr-no-fake-walls; Mirror moment at checkpoint 3, before two thirds of the route, and a kind time-out line with a helper walking the dancer off: rv-race-not-finished; Flow order: easy first leg, first hazards, best-view checkpoint, tight curves, last checkpoint, portal: pt-flow-runner-2min; 120 s cutoff, one dancer at a time, finish time shown with no winner: none

**Build:** 5 checkpoints, 1.2 to 4 m apart, hazards 0.45 m with 0.4 m edge gap, coordinates inside the 0.6 m edge margin: gn-runner-checkpoints-by-size; time_limit_s 120 as the length of one turn, turn_limit_s null: cs-time-limit-range; Story only on intro card and checkpoint labels, no NPC talk: cs-npc-dialogue-wish; Kind time-out ending, score at time-out counts, helper walks dancer off, mirror moment at C3 before two thirds of the route: rv-race-not-finished; No winner and no tie-break needed because the clean run (30 to 50 s) is not meant to be cut off and no ranking is made: rv-furthest-at-cutoff; Hazards fixed, not moving; engine score shown alongside time; short tones only: none
