## Options

### 1. Sixty-Second Floor Dash
- **Genre:** runner
- **Pitch:** A zigzag across your own sample floor in mixed reality: four product checkpoints, hazard 'spills' to steer around, and a finish portal. Everyone gets the same course and the fastest time of the day wins.
- **Core loop:** Walk briskly to the checkpoints in order, pick a clean line past the hazard circles (a touch sends you back), and reach the portal within 60 s. The next visitor tries to beat your time.
- **Why it fits:** It keeps your checkpoints, hazards, portal and daily race. Turns are short, and the crowd can watch the player move on your product. It settles 'sprint' as a quick, careful walk, which suits adults in suits on a small floor.

### 2. Showroom Tour Relay
- **Genre:** runner
- **Pitch:** Two colleagues from the same company take turns on a gentle three-checkpoint loop, each stop naming one strength of your flooring, then compare times.
- **Core loop:** Walk the loop past one hazard, read each product label, finish at the portal within 60 s, then hand the headset to your colleague.
- **Why it fits:** It settles 'memorable brand moment' as learning three product points, and uses friendly rivalry in turns instead of an open race. It is easier for first-time headset users but gives less thrill, and handovers make the queue slower per pair.

### 3. Floor Plan Gambit
- **Genre:** tactics
- **Pitch:** The stand floor becomes a chessboard: move a knight, then other pieces, to capture targets while guards step on a beat. Three boards, ranked by boards cleared and then time.
- **Core loop:** Read the guards' beat, step to a safe square, capture the targets in order and clear the next board.
- **Why it fits:** It tests whether 'quick thrill' really needs speed: here it comes from timing and nerve. It has no 60-second cutoff and takes longer to explain, so it is a contrast rather than my recommendation.

Ruled out: battle (It has no time limit and runs through at least three chapters and a boss, so it cannot hold your strict sixty seconds or rank visitors by fastest time.)

## Pick

**Sixty-Second Floor Dash.** It is the closest to what you described, is understood in one sentence, fits a 3 by 3 m stand, and gives a time that visitors can try to beat.

Said to the creator: 1. Players can only walk here; there is no sprint. Your 3 m stand leaves about 1.8 by 1.8 m for the course, so keep a staff member beside it and spectators outside. Times will probably be well under 60 s. 2. I can't promise email collection, a name prompt when time runs out, your logo on the portal or a daily leaderboard reset: none is a feature I know the tool has. Plan for staff to record each day's fastest finisher, show your logo on a stand banner, and collect emails on a separate sign-up form with clear consent. Check the privacy and prize-draw rules that apply where the fair is held.

## Prototype decisions

# Sixty-Second Floor Dash: prototype

## 1. Look
- Mixed reality: your carpeted sample floor and the stand stay visible, under bright, even studio lighting.
- Checkpoints are large numbered markers in your brand colour. Hazard "spills" are amber circles that stand out against the carpet.
- The portal carries your company name. Hang your logo on the stand wall behind it so the crowd and photos catch it.

## 2. Story beats and layout
Intro card: "A spill alert on the shop floor. Check four zones, keep out of the spills, and reach the exit."

Positions are x, z in metres from the centre.

| Stop | Position | Distance from previous stop | Label | What it asks |
|---|---|---|---|---|
| 1 | -0.8, -0.8 | start | Zone 1: see the floor | Find your first marker |
| 2 | 0.8, -0.5 | 1.63 m | Zone 2: pass the spill | Walk around a spill on the direct line |
| 3 | -0.8, 0.2 | 1.75 m | Zone 3: through the gap | Thread between both spills |
| 4 | 0.8, 0.5 | 1.63 m | Zone 4: last spill | Pick a side around the second spill |
| Portal | -0.6, 0.9 | 1.46 m | [Company name] | Bend your line so you don't clip that spill again |

Spill A is at 0, -0.65 and spill B at 0, 0.35, each 0.35 m in radius.

Replace "Zone" labels with product names if you like.

## 3. Flow of one go
Times are estimates, assuming a walk of 0.5 to 1 m/s.
- Before the clock: staff fit the headset, ask the visitor to put bags down, and say "walk, don't run".
- 0:00 Intro card and first marker.
- About 0:03 Zone 1.
- About 0:06 Zone 2, after the first detour.
- About 0:10 Zone 3, through the gap. This is the moment the crowd can read.
- About 0:14 Zone 4.
- About 0:17 Portal. Careful or first-time players may take twice as long or more.
- 0:60 Cut-off for anyone still on the course.

## 4. Rules the player reads
- Walk to the markers in order, 1 to 4, then into the portal.
- Touching a spill sends you back and costs 25 points.
- You have 60 seconds.
- Walk briskly. No running or jumping.

## 5. Scoring
- In game: 100 per checkpoint, minus 25 per spill hit, plus a bonus at the portal.
- Drone prize: fastest portal finish of the day. Staff time each go with a stopwatch and note spill hits.
- Tie-break: fewer spill hits, then a play-off go.
- A go that times out keeps its score but cannot win the drone.

## 6. End of a go
- Finish: score on screen. Staff take the name, write it beside the time on a visible "Today's fastest" board, and take back the headset.
- Time-out: "Good effort. Your points count. Have another look at our floor on the way out." Staff guide the player off.
- Email: offer a separate tablet or paper form with an optional consent tick box. Playing should not depend on joining a marketing list.

## 7. Playtest questions
1. Can a person in office shoes finish cleanly without feeling rushed into running?
2. Are both spills avoidable comfortably, especially the gap on the way to Zone 3?
3. After being sent back, does the player know where to go?
4. Are finish times spread enough to pick a daily winner?
5. How long is a full turn including headset handover?
6. Can the crowd tell when a player hits a spill or finishes? A screen showing the headset view would help, if your setup allows it.
7. Does anyone drift towards the stand edge or the onlookers?

Said to the creator: Players walk briskly rather than sprint: the game has no sprinting, and your 3 by 3 m stand suits a careful dash around two spill circles, with four checkpoints and a portal.

The in-game score is points (100 per checkpoint, minus 25 per spill hit, plus a portal bonus), not a fastest-time ranking. For the drone, have staff time each go with a stopwatch and post the day's times. Plan on staff taking names too, and collect emails on a separate tablet or form with optional consent. Check the privacy and prize-draw rules where the fair is held.

The portal shows your company name in this plan, so put the logo itself on the wall behind it.

## Build plan

# Build plan: Sixty-Second Floor Dash

1. **Setup:** genre runner, Quest mixed reality, play mode race, one player at a time, time limit 60 s. Floor 3 x 3 m. Stop centres stay within x and z of -0.9 to 0.9.
2. **Intro card:** "A spill alert on the shop floor. Check four zones, keep out of the spills, and reach the exit."
3. **Checkpoints, in order (x, z in metres):**
   1. (-0.8, -0.8), "Zone 1: see the floor"
   2. (0.8, -0.5), "Zone 2: pass the spill"
   3. (-0.8, 0.2), "Zone 3: through the gap"
   4. (0.8, 0.5), "Zone 4: last spill"
4. **Portal:** (-0.6, 0.9), labelled with the company name. The name is still needed.
5. **Leg lengths:** 1 to 2 is 1.63 m, 2 to 3 is 1.75 m, 3 to 4 is 1.63 m, 4 to portal is 1.46 m. Total from Zone 1 is 6.47 m.
6. **Hazards:** two amber circles, radius 0.35 m. Spill A at (0, -0.65), spill B at (0, 0.35). The gap between their edges is 0.30 m.
7. **Tight spots to test on the real floor:**
   - Zone 2 to 3: the straight line runs through the gap with about 11 cm to each spill.
   - Zone 4 to portal: the straight line clears spill B by only about 1 cm, so players need to bend outwards.
   - If testers clip the gap too often, move A to (0, -0.7) and B to (0, 0.4). This widens the gap to 0.40 m and keeps all spacing within limits.
8. **Look:** passthrough view with the carpet visible. Numbered markers in the brand colour. No sound design beyond the built-in tones. Hang the physical logo on the stand wall behind the portal.
9. **Rules the player reads:**
   - "Walk to markers 1 to 4 in order, then into the portal."
   - "Touching a spill sends you back and costs 25 points."
   - "You have 60 seconds. Your points count even if time runs out."
   - "Walk briskly. No running or jumping."
10. **Score:** 100 per checkpoint, minus 25 per spill hit, plus the portal bonus.
11. **End of a go:** the run ends at the portal or at 60 s. Time-out line, if the end card text can be set, otherwise spoken by staff: "Good effort. Your points count. Have another look at our floor on the way out."
12. **Drone winner (run by staff):** fastest portal finish of the day, timed by stopwatch from the start of the run. Tie-break: fewer spill hits, then a play-off. A timed-out go cannot win. Write name, time and hits on a visible "Today's fastest" board.
13. **Stand routine:** clear bags, start the visitor on the left side near (-0.8, -0.3), say "walk, don't run", and keep onlookers off the carpet. A staff member watches the Zone 1 to 2 side, where passing outside spill A takes the player close to the stand edge.
14. **Email:** separate tablet or paper form with an optional, unticked consent box. Playing does not depend on it.
15. **Playtest before the fair:** clean finish in office shoes, gap comfort, knowing where to go after being sent back, spread of finish times, and full turn length including headset handover.

Said to the creator: Players walk briskly rather than sprint: the game has no sprinting, and your 3 x 3 m stand leaves little room for it.

The screen shows a score (checkpoints, spill hits and a finish bonus), and a go ends at the portal or at 60 seconds. For your fastest-time drone prize, have staff time each go with a stopwatch, take the name and keep a "Today's fastest" board. Don't rely on the game to ask for names or to rank by time.

Don't plan on collecting emails in the game. Use a separate form with an optional consent box, and check the data protection rules where the fair is held.

Test the gap between the two spills on your carpet before the fair, as it is narrow. I have also put the company name on the portal, with your logo hung on the wall behind it. What name should it show?

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":4,"hazards":2,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}

**Options:** Walking course with 3 to 4 checkpoints on a 1.8 by 1.8 m area, no sprint: none; Battle left out because it has no time limit and is long for a 60 s turn: none; Three options that differ in genre, way of playing and time, with one testing the speed assumption: rv-options-list-more-than-you-keep; Race means each visitor plays the same course on their own go; turns offered as the alternative: rv-wish-play-together; Short, clear rules and a staff spotter for first-time headset users: cs-first-time-vr-expo; Public leaderboard and a finish that onlookers can see: cs-mall-brand-activation; Product strengths carried by checkpoint labels: cs-npc-dialogue-wish

**Prototype:** Walking instead of sprinting, stated up front: rv-wish-jump-climb; Four checkpoints, stop positions and spacing inside the floor limits: none; Two spills, with each leg asking for a different line: none; Labels use only arrival actions or plain place names: st-label-safe-verbs; Intro card carries the short story: cs-npc-dialogue-wish; 60 second limit with a kind time-out ending and score kept: rv-race-not-finished; Drone decided by staff-timed finishes, with a named tie-break: rv-furthest-at-cutoff; One player at a time, short rules, staff helping at the edge: cs-first-time-vr-expo; Design for the watching crowd as well as the player: cs-ninety-second-booth-with-queue; Emails collected outside the game with optional consent: none

**Build:** Four checkpoints, 1.46 to 1.75 m apart, inside the -0.9 to 0.9 area: cs-too-many-checkpoints-small; Time limit of 60 s, one turn per visitor: cs-time-limit-range; Score counts at time-out, kind closing line, gap moment at Zone 3 before the last third: rv-race-not-finished; Story told through the intro card and checkpoint labels: cs-npc-dialogue-wish; Spill radius, stop clearance and walking instead of sprinting: none; Staff-run stopwatch, tie-break and name board for the drone prize: none; Email collected on a separate optional consent form: none
