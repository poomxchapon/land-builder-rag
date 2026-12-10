## Options

**Option A: Feed the Hungry Pret (runner, walking course, clock-free)**
- Genre: runner. Route of 4 checkpoints in order, hazard rings to step around, a portal at the end.
- Pitch: Each checkpoint is a feeding stop. Tall, sad pret are fed rice balls and sticky rice, and the finish shows them full and at peace.
- Core loop: walk to the next feeding stop, step out of red rings that send you back, reach the portal.
- Time: 120 s cutoff set by staff, no game clock. Settles 'a score to beat' by ranking boards-to-finish time.
- Why it fits: a walking game suits a crowded mall floor, and the feeding theme is respectful of Thai tradition.

**Option B: Spirit Gate Sword Battle (battle, three chapters plus boss)**
- Genre: battle. Three short chapters with grunts and shields, then the fixed boss.
- Pitch: Invented village spirits walk in from the edges and are sent away with the sword.
- Core loop: swing the right controller, step out of red rings, clear each chapter.
- Time: clock counts up, no game limit. Settles 'feeling like a hero' by a clear chapter structure ending well before the stop.
- Why it fits: the sword is the only real action, and standing still keeps the floor safe.

**Option C: Spirit Gate Tactics (tactics, four boards, solo chase)**
- Genre: tactics. Four 6 x 8 boards, each with a player piece capturing targets in order past guards.
- Pitch: a chess-piece puzzle where spirit guards move on a beat.
- Core loop: move the piece, capture targets in order, avoid guards.
- Time: the clock counts every board, each hit adds 5 s, no time limit. Settles 'a score to beat' by boards cleared then time.
- Why it fits: it gives a different verb and a mental challenge, and the same boards give everyone a fair comparison.

## Pick

Option A, the feeding runner. The brief asks for a walk-up experience for first-timers in a 3 x 4 m booth. A runner gives the calmest first minute, a clear finish facing the crowd, and no need for a stop rule, since the course ends by itself. It fits the daylight look and the family audience. The sword in Option B is strong, but a battle that staff must stop at two minutes needs a stopped-player rule the brief does not yet settle. Option A keeps the run short and the ending clear.

## Prototype decisions

1. Look: daylight, bright indoor preset (studio). Booth carpet is plain, with a warm village backdrop. Pret are tall and hunched, placed 2 m or more from the walking line. Colors are clear and readable under mall light. (Decided by the creator's daytime brief, sp-light-preset-by-venue.)
2. Story beats: the intro card has 2 sentences. Each checkpoint label says what the pret needs. The final portal shows the pret full and calm. (Decided by the designer, cu-pret-hungry-ghost.)
3. Flow with times: 0:00 look around, nothing threatens. 0:15 first checkpoint 2 to 3 m ahead in plain view. Hazards start after checkpoint 2. Checkpoints 2 to 4 are spaced to fit the floor. The portal is reached by about 90 s. (Decided by the designer, sp-players-first-time-vr, pt-flow-mr-first-time.)
4. Rules the player reads: walk to the feeding stops in order. Step out of red rings, which send you back to the last stop. Reach the portal to finish.
5. Scoring: time to finish, with the daily board showing the fastest run. Hits send you back and add time, shown at the end.
6. End: the portal faces the crowd. The score shows on the leaderboard screen. The run ends at the portal or at the staff stop at 120 s. (Decided by the designer, rv-stopped-from-outside.)
7. Stopped players: a player stopped at 120 s sees the course not finished and gets no daily ranking entry. This must be said to the creator plainly.
8. Playtest questions: Do first-timers look around before walking? Are the hazards too close to the lane? Does the crowd see the portal clearly? Is 120 s enough for four stops?

## Build plan

1. Mode: runner, MR on the booth floor, one player at a time.
2. Floor: use x from -0.9 to 0.9 m and z from -1.4 to 1.4 m, with 0.6 m kept clear at every edge.
3. Checkpoints: 4, placed 0.81 to 3.33 m apart in a straight line. Checkpoint 1 is 2 to 3 m ahead, in plain view.
4. Hazards: about 0.35 m radius, with 0.3 m between each hazard edge and any stop. None before checkpoint 2.
5. Walking lane: 1.2 m wide.
6. Time limit: none in the engine. Staff stop at 120 s.
7. Lighting: studio preset, daylight look, no night or neon.
8. Labels: short intro card of 2 sentences, then one label per checkpoint.
9. Portal: at the far end of the lane, facing the crowd.
10. Leaderboard: daily board on a wall screen, showing the fastest finish time.
11. Mascot: Prik the red chili welcomes at the start and cheers at the finish, with no dialogue.
12. Supervision: ages 10 and up with an adult supervising. PC version offered for younger children.

## Notes (not part of the design)

- Option A runner choice: [sp-players-first-time-vr], [pt-flow-mr-first-time]
- Daylight studio preset: [sp-light-preset-by-venue]
- Feeding theme with respect: [cu-pret-hungry-ghost]
- Stop rule and ranking: [rv-stopped-from-outside]
- Queue and mascot: [cs-short-queue-friendly-mall-battle]
- Booth layout with clear floor: [sp-mall-booth-fast-turnover-layout]
- Age floor 10 and up: [sp-quest-minimum-age-10]
- Spectator view of portal: [un-hidden-assumption-spectators-see]
- Floor size checked against the 3 x 4 m booth: engine limits for runner
- Hazard and checkpoint distances: engine limits for runner
