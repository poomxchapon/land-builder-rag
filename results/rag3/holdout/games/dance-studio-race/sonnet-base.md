## Options

### 1. Neon Footwork
- **Genre:** runner
- **Pitch:** A timed neon course across the studio floor. The dancer hits eight glowing points in order, weaves between danger circles and finishes through a portal while the others cheer from the edge.
- **Core loop:** Walk to the next point, side step and turn around the danger circles, and take the cleanest line to the portal. Touching a circle sends you back and costs time. Later legs turn more sharply and thread tighter gaps.
- **Why it fits:** It is closest to your pitch: points in order, danger zones and a portal, with fastest time on the leaderboard. It settles 'dodging' as quick side steps and changes of direction on foot.

### 2. Spotlight Showdown
- **Genre:** battle
- **Pitch:** A music-video style sword fight in short chapters. Dancers step out of red danger rings, cut down rivals and face one crowned boss at the end.
- **Core loop:** Swing the controller as a sword, step clear of the rings, finish the chapter goal and move on to a harder mix of enemies, then the boss.
- **Why it fits:** It settles 'moving like a warm up' as constant footwork plus arm swings. The leaderboard ranks by score, not time to a portal, there are no ordered points, and turns are likely to be longer.

### 3. Choreo Chess
- **Genre:** tactics
- **Pitch:** A floor puzzle where each dancer plays a chess piece, capturing targets in order while guards move on a beat. It tests whether the day has to be about speed.
- **Core loop:** Read the board, pick a move between guard beats, capture the targets in order and clear boards that add guards and cracked squares.
- **Why it fits:** It settles 'hitting points in order' as planning a sequence. It ranks by boards cleared and then time, and gives much less of a warm up.

## Pick

**Neon Footwork.** It is the only option that has your ordered points, danger zones, portal and fastest-time winner all together. The difficulty for fit, competitive dancers comes from tight weaves, sharp turns and the time lost on every mistake.

Said to the creator: For safety, I recommend one dancer on the floor at a time, each racing the clock on their own copy, with times compared on the leaderboard. Headsets cannot be trusted to keep fast, competitive dancers apart, so use the spare three for fitting the next player and charging, and have an adult spot each run.

The game is walked: it does not detect jumps or twists and is not built for sprinting, so danger zones make dancers side step and turn. It also has only short tones, so play your own music on the studio speakers if you want the music-video feel.

## Prototype decisions

# Neon Footwork: prototype decisions

## 1. Look
- Mixed reality in the main studio. The real mirrors and walls stay visible and the course sits on the sprung floor.
- Music-video neon: dark faceted shapes with glowing edges, in magenta and cyan.
- Art style line: "neon synthwave low-poly, dark faceted geometry with glowing edges, glossy reflective floor, magenta and cyan light, energetic night mood".
- Dim the studio if you can do so with the floor still clearly visible. Check readability in your own lighting.
- Keep scenery low and sparse, away from the walking lane.
- Key art prompt: "First-person view through a mixed reality headset in a real dance studio with mirrors and a wooden floor, a glowing cyan point ahead, magenta danger circles on the floor, a neon portal beyond, energetic evening light, no text, logos or interface".

## 2. Story beats: one eight-count
Each label shows for about 2 s on arrival.

| Point | Position (x, z) in m | Leg to it | What the leg asks | Label |
|---|---|---|---|---|
| 1 | -3.5, -2 | 2.00 m from start | Find your feet | One: the floor wakes |
| 2 | -1, 0 | 3.20 m | First side step | Two: first spark |
| 3 | -3.5, 2.5 | 3.54 m | Sharp change of direction | Three: switch it up |
| 4 | 0, 3.5 | 3.64 m | Turn, then side step | Four: halfway to the drop |
| 5 | 3.5, 2.5 | 3.64 m | A second circle straight after the first | Five: double time glow |
| 6 | 1, 0 | 3.54 m | Sharp turn with a circle | Six: into the spotlight |
| 7 | 3.5, -2 | 3.20 m | Zigzag with a circle | Seven: lights on fire |
| 8 | 0.5, -3.5 | 3.35 m | Last circle after another hard turn | Eight: take your bow |
| Portal | -1.5, -3 | 2.06 m | Clean dash line, still walking | |

The start is at (-3.5, -4). The route is about 28 m.

**Danger circles** (6, radius 0.6 m), each in the middle of a straight leg so the dancer must step round it:
- A: (-2.25, -1)
- B: (-1.75, 3)
- C: (1.75, 3)
- D: (2.25, 1.25)
- E: (2.25, -1)
- F: (2, -2.75)

## 3. Flow and times
The times are estimates to test.
1. **Briefing, 3 min, once:** walk only, no running or jumping, and stop if a coach calls "freeze".
2. **Fit, 30 s:** the next dancer puts on a headset off the floor while the current one plays.
3. **Run, up to 90 s:** a coach says "go" and starts a stopwatch. It stops at the portal.
4. **Swap, about 30 s:** write down the time, wipe the headset and clear the floor.
5. **Whole group:** 24 dancers at up to 2 min each is about 48 min for one run each.
6. **Final, about 10 min:** the fastest four run once more.

One dancer is on the floor at a time. The others cheer from outside the 10 x 10 m area. One adult watches the runner.

## 4. Rules the player reads
- Walk to the glowing points in order, then go through the portal.
- Keep out of the danger circles. Touching one sends you back and costs 25 points.
- Each point is worth 100. Reaching the portal adds a bonus.
- You have 90 seconds.
- Walk. No running or jumping.

## 5. Scoring
- **In the headset:** 100 per point, minus 25 per circle touched, plus a bonus at the portal.
- **Studio leaderboard:** fastest stopwatch time to the portal, on a whiteboard.
- **Not finished in 90 s:** ranked below all finishers, by points reached, then fewer circle touches.
- **Tied times:** fewer circle touches wins. If still tied, both run again.

## 6. What happens at the end
- The run ends at the portal or at 90 s.
- The coach records the time and the score.
- After the final, the fastest dancer picks the music for the end of term show.

## 7. Playtest questions
1. Does an adult finish in well under 90 s at a brisk walk? Adjust the limit if not.
2. After touching a circle, is it clear where to go?
3. Do the circles produce real side steps and turns, or can dancers drift past them?
4. Does the course sit in the same place on all four headsets?
5. Do the mirrors upset tracking or make points and circles confusing?
6. Do dancers break into a run? If so, does the coach's "freeze" rule work?
7. Can the next point and the circles be told apart at a glance in your lighting?

## Plan numbers
8 points, 6 danger circles, 90 s time limit, no turn limit, 1 player on the floor at a time.

Said to the creator: Your dancers will walk this course: the game has no jumping and does not detect twisting, so the footwork comes from side steps round six danger circles and sharp changes of direction. For the winner, have a coach time each run with a stopwatch, because the game's score counts points reached, circle touches and a portal bonus rather than ranking by fastest time. I have set one dancer on the 10 x 10 m floor at a time for safety, with a 90 second limit per run.

## Build plan

# Neon Footwork: build plan

1. **Game setup**
   - Genre: runner, Quest 3 mixed reality, play mode: race.
   - Floor: 10 x 10 m. Coordinates are in metres from the centre.
   - `game.timeLimit`: 90 (seconds). No turn limit.
   - 8 checkpoints, 6 hazards, 1 dancer on the floor at a time.

2. **Start:** (-3.5, -4). Tape this spot on the real floor, 1.5 m from one side wall and 1 m from the adjoining wall. Use the same corner and facing direction for all four headsets.

3. **Checkpoints and portal** (place in this order)

| Stop | x, z | Distance from previous | Label |
|---|---|---|---|
| 1 | -3.5, -2 | 2.00 m | One: the floor wakes |
| 2 | -1, 0 | 3.20 m | Two: first spark |
| 3 | -3.5, 2.5 | 3.54 m | Three: switch it up |
| 4 | 0, 3.5 | 3.64 m | Four: halfway to the drop |
| 5 | 3.5, 2.5 | 3.64 m | Five: double time glow |
| 6 | 1, 0 | 3.54 m | Six: into the spotlight |
| 7 | 3.5, -2 | 3.20 m | Seven: lights on fire |
| 8 | 0.5, -3.5 | 3.35 m | Eight: take your bow |
| Portal | -1.5, -3 | 2.06 m | none |

The route is about 28.2 m.

4. **Hazard circles** (radius 0.6 m, each at the middle of its leg)

| Circle | x, z | Leg |
|---|---|---|
| A | -2.25, -1 | 1 to 2 |
| B | -1.75, 3 | 3 to 4 |
| C | 1.75, 3 | 4 to 5 |
| D | 2.25, 1.25 | 5 to 6 |
| E | 2.25, -1 | 6 to 7 |
| F | 2, -2.75 | 7 to 8 |

Every circle edge is at least 0.7 m from the stops on its leg. Legs 4 to 8 each have a circle, so the pressure builds through points 5 and 6.

5. **Look**
   - Art style: "neon synthwave low-poly, dark faceted geometry with glowing edges, magenta and cyan light, energetic night mood".
   - Checkpoints glow cyan and hazards magenta, where the engine allows colour choice.
   - Keep the real floor, mirrors and walls visible. Add no virtual floor.
   - Scenery is low, sparse and outside the 1.2 m walking lane. Any model animation loops all the time.
   - Sound is the engine's short built-in tones only.

6. **Rules text the player reads**
   - Walk to the glowing points in order, then go through the portal.
   - Keep out of the danger circles. Touching one sends you back and costs 25 points.
   - Each point is worth 100. Reaching the portal adds a bonus.
   - You have 90 seconds. The score you reach still counts if time runs out.
   - Walk. No running or jumping. Stop if a coach calls "freeze".

7. **Race sheet (run by the coach, on a whiteboard)**
   - Start a stopwatch on "go" and stop it at the portal.
   - Fastest time wins. A tie goes to fewer circle touches, then both run again.
   - Dancers who do not finish rank below finishers, by points reached, then fewer touches. Tell them how far they got, for example "You reached point six, great footwork".
   - The fastest four run once more. The winner of that final picks the music for the end of term show.

8. **Session flow**
   - Briefing: 3 min.
   - First round: 24 dancers at up to 2 min each, about 48 min.
   - Final: about 10 min.
   - Total: about 61 min.
   - The next dancer fits a headset off the floor. Wipe it between users.
   - Spectators stay off the course floor and one adult watches the runner.

9. **Test before games day**
   - An adult finishes well within 90 s at a brisk walk.
   - All four headsets put the course in the same place.
   - Mirrors do not upset tracking or make the circles confusing.
   - It is clear where to go after touching a circle.
   - The circles cause real side steps and turns.
   - Points and circles are easy to tell apart in your lighting.

Said to the creator: Dancers can't jump in this game: it is walking only, with side steps, turns and twists round six danger circles to get their feet moving.

For the winner, use a coach's stopwatch and a whiteboard for fastest time to the portal. The game's own score is different: 100 per point, minus 25 per circle touched, plus a portal bonus.

I have kept one dancer on the floor at a time for safety, with the others racing by time. A first round and a final take about an hour.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":8,"hazards":6,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** One walking dancer at a time, although the floor could physically be divided; a shared floor is not recommended at 10 x 10 m: cs-race-small-room; Keep competition through timed turns and a leaderboard, with the others cheering: th-single-headset-short-race; Tell the creator that jumping and sprinting are not part of the game, and use hazard circles instead: rv-wish-jump-climb; Three options that differ in genre and goal structure, one testing the speed assumption: rv-options-list-more-than-you-keep; Eight checkpoints and a portal for the runner course: runner on this floor; Neon look for an indoor, music-video feel: un-default-lighting; No in-game music; use the studio speakers: runner: the player walks

**Prototype:** Say that dancers walk, with side steps and turns standing in for jumps and twists: rv-wish-jump-climb; Neon low-poly look and art style line: pt-style-neon-synth; Magenta and cyan colours, checked under the studio's own lighting: pt-high-contrast-neon-versus-palette; Key art prompt showing one moment of play with no text or interface: cs-key-art-ui-text; Eight-count labels that name no impossible action: st-label-safe-verbs; Point and circle positions, spacing and clearances: runner on this floor; Sequential runs with comparable times while others cheer: th-single-headset-short-race; One dancer on the floor at a time, with a spotter: none; Stopwatch decides the winner alongside the engine score: runner; 90 s limit, ranking for unfinished runs and tie rule: none

**Build:** 90 s time limit for each dancer's run, written in seconds: cs-time-limit-range; 8 checkpoints on the 10 x 10 m floor, within the engine's count and spacing for this space: gn-runner-checkpoints-by-size; Score counts at time-out, non-finishers are ranked and get a kind word from the coach, and the double circles arrive before the last third: rv-race-not-finished; Walking only, with no jumping: engine limits; Stopwatch decides the winner because the engine's score is based on points and hazard hits: engine limits; Stop and hazard positions, leg distances and clearances: engine limits; No music or custom sound in the game: engine limits; One dancer on the floor at a time: none
