## Options

### 1. Three-stop sprint race with live board
- **Genre:** runner
- **Pitch:** Visitors race their own copy of one 60 s course on the sample floor, passing three checkpoints and one hazard circle, then turning to the portal with the logo. Each finish time posts to a live board that the crowd can watch.
- **Core loop:** Walk to the next checkpoint, dodge the hazard, turn at the last stop to reach the portal. Finish time ranks on the board; a run that does not reach the portal in 60 s ends unfinished.
- **Why it fits:** Settles 'race' and 'fastest' by using race mode with a live board, so rivals compare times without sharing a room. The 60 s cutoff matches the strict go length. Stops sit 0.85 m apart on a 90-degree route, which fits the 3 x 3 m floor.

### 2. Out-and-back solo stopwatch
- **Genre:** runner
- **Pitch:** A solo run through four checkpoints in a line, with the portal placed behind the last stop so the player must turn all the way back. The clock is a plain stopwatch against a personal best.
- **Core loop:** Sprint out to the far checkpoint, touch it, then run back past the earlier stops to the portal, avoiding hazard circles on the way.
- **Why it fits:** Tests the assumption that the route only goes forward. The turn is a full 180 degrees, and the walk back is the whole way. It is a test option, not the pick, because it weakens the race and the crowd board.

### 3. Friend turns on the same course
- **Genre:** runner
- **Pitch:** Two friends take turns on the same 60 s course with three checkpoints and two hazards, then compare finish times. The second player sees the first player's time before going.
- **Core loop:** Take a turn in the 60 s run, read the time on screen, then pass the headset and try to beat it on the same course.
- **Why it fits:** Settles 'together' in a way the engine supports: turns, not shared play. It differs from the race on way of playing with others, and from the out-and-back on the route shape.

Ruled out: battle (Battle has no time limit, but the creator needs a strict 60 s go. It is also a sword fight, not the sprint between checkpoints the creator asked for.); tactics (Tactics has no time limit, which breaks the strict 60 s go. It is a mouse-played puzzle, so it does not match the walk on the floor.)

## Pick

**Three-stop sprint race with live board.** The creator's main wish is a quick sprint for crowds that ends in a race ranking. The race with a live board is the only shape here that makes that visible to visitors. Battle and tactics are ruled out, so all three options are runner shapes.

Said to the creator: The game cannot collect visitors' emails; it can only ask for a name. Collect emails on a separate sign-up outside the game, and the drone prize is handled outside it too. The game also cannot count a run as finished after 60 s, so any run that has not reached the portal then ends unfinished.

## Prototype decisions

# Prototype: Three-stop sprint race (walking course)

## 1. Look
- Floor: 3 x 3 m carpet of the company's industrial flooring. Each stop is a flat round pad in a contrasting product colour, 0.3 m across.
- Stops: CP1 oak plank (-0.85, 0.00), CP2 grout line (0.00, 0.00), CP3 stone tile (0.00, 0.85).
- Portal: company logo on a standing arch at (0.85, 0.85).
- Hazard: one grey circle, radius 0.35 m, centre (-0.425, -0.50), sitting 0.5 m off the first leg.
- Palette: product colours only. Hazard in dark grey so it reads from the aisle.
- Route is a walking course with two 90-degree turns (at CP2 and CP3) and a 90-degree turn into the portal.

## 2. Story beats (intro card, 2 lines)
- Line 1: 'This floor is the one you will walk on every day.'
- Line 2: 'Reach each stop in order, keep off the grey circle, and find the logo.'

## 3. Flow with times (walking, 60 s cap)
- 0:00 Intro card. Player steps onto the start pad at CP1.
- 0:01 CP1 label 'Reach the oak plank' (about 2 s), tone, +100.
- 0:03 Walk the first leg east, 0.85 m. Hazard sits 0.5 m off the leg.
- 0:05 CP2 label 'Cross the grout line', tone, +100. Turn north.
- 0:07 Walk the second leg, 0.85 m. Key moment at about two thirds of the route: the turn east at CP3.
- 0:09 CP3 label 'Visit the stone tile', tone, +100. Turn east for the portal.
- 0:11 Walk the last leg, 0.85 m.
- 0:12 Portal label 'Enter the finish', logo shown, portal bonus, finish time stamped.
- 0:14 Finish card: time, score, rank on the live board.
- 0:60 Time-out line if the run is still on the course.

A clean run takes about 3 to 5 s of walking. The sixty-second cap is a safety limit and will rarely catch a finisher, so most of the play is the walk itself and the finish moment.

## 4. Rules the player reads
- 'Walk to each stop in order. Hitting the grey circle costs 25 points.'
- 'The clock stops at the portal. You have 60 seconds.'
- No sprint, jump or climb is mentioned: the player walks.

## 5. Scoring
- 100 per checkpoint reached, minus 25 per hazard touch, plus the portal bonus (engine).
- Board rank: fastest finish time, as the creator asked. The score is shown on the finish card but does not decide the rank.
- Tie-break: the earlier finish stamp wins.

## 6. What happens at the end
- Finished runs: finish time and score go on the live board for spectators to watch.
- Unfinished runs at 60 s: the score reached counts and shows on the board. The last card says: 'Good walk. You reached the stone tile. Come back and try the finish.' Staff walk the player off the floor.

## 7. Playtest questions
- Do adults in suits notice the grey circle and keep clear of it without being told?
- Is the 2 s label readable from the aisle?
- Do onlookers understand the course and cheer the finish?
- Is the walk long enough to feel like a contest at this floor size?
- Does the rank by time feel fair when most clean runs are within a second or two of each other?

Said to the creator: The player walks, not sprints: the runner has no sprint, jump or climb, so the course is a walk between three stops and the portal, with the grey circle and the 60 s clock for pressure. The game cannot take an email or a name inside the headset as far as I can plan, so collect those on a sign-up sheet at the stand. The board ranks finish time as you asked; the engine score (100 per stop, minus 25 per hazard touch, plus a portal bonus) is shown on the finish card but does not decide the rank. On this floor a hazard cannot sit on the route itself, so it sits 0.5 m off the first leg and the dodge is keeping to the centre of the lane.

## Build plan

1. Genre: runner, play mode race, one player at the controls, walked on a real floor in Quest mixed reality.
2. Floor: 3 x 3 m carpet of the company's industrial flooring, playable area x -0.9 to 0.9 m and z -0.9 to 0.9 m (0.6 m kept clear at every edge). Keep stops off the edges so a helper can stand beside the route.
3. Checkpoints (3 stops, in order): CP1 oak plank (-0.85, 0.00), CP2 grout line (0.00, 0.00), CP3 stone tile (0.00, 0.85). Each is a flat round pad 0.3 m across in a contrasting product colour. Spacing: CP1 to CP2 0.85 m, CP2 to CP3 0.85 m, both inside the 0.81 to 2.55 m engine range for 3 stops.
4. Portal: company logo on a standing arch at (0.85, 0.85). Leg CP3 to portal is 0.85 m east, a 90-degree turn from the north leg. Distance check: (0.85,0.85) to (0.00,0.85) = 0.85 m, inside the 0.81 to 2.55 m range.
5. Hazard: one dark grey circle, radius 0.35 m, centre (-0.425, -0.50). Gap from hazard edge to nearest stop: check against the 0.3 m minimum before final placement; if the engine rejects it, move the hazard 0.1 m south and report it.
6. Walking lane 1.2 m wide along all legs.
7. Time limit: 60 s, one run per go. The clock stops at the portal.
8. Intro card (2 lines): 'This floor is the one you will walk on every day.' / 'Reach each stop in order, keep off the grey circle, and find the logo.'
9. Checkpoint labels, each shown about 2 s on arrival with a tone and +100: CP1 'Reach the oak plank'; CP2 'Cross the grout line'; CP3 'Visit the stone tile'.
10. Portal label 'Enter the finish', logo shown, portal bonus, finish time stamped.
11. Finish card: finish time, score, rank on the live board.
12. Time-out card if still on the course at 60 s: 'Good walk. You reached the stone tile. Come back and try the finish.' Staff walk the player off the floor. Score reached is posted to the board.
13. Scoring (engine): 100 per checkpoint, minus 25 per hazard touch, plus portal bonus. Rank on the board is by fastest finish time; the score is shown but does not decide rank.
14. Tie-break: earlier finish stamp wins.
15. Rules the player reads: 'Walk to each stop in order. Hitting the grey circle costs 25 points.' / 'The clock stops at the portal. You have 60 seconds.' Walking only; no sprint, jump or climb is mentioned.
16. Key moment: the CP3 turn east sits at about two thirds of the route, so slower players still meet it before the last third.
17. Sound: built-in tones only; no music or voice is designed.
18. Route length is about 2.55 m of walking plus the approach from the start pad, well under 13 m, so a clean run takes a few seconds; the 60 s cap is a safety limit and will rarely catch a finisher.
19. Ranking caveat for playtest: most clean runs fall within a second or two; keep the tie-break in step 14 and watch whether the board feels fair.

Said to the creator: The brief asks visitors to sprint between checkpoints; this build has them walk in order and keep out of the grey circle, since the runner engine has no sprint, jump or climb. Your rule is fastest time wins a drone, and the engine ranks by fastest finish time, with the score shown but not deciding rank, so both agree. A run cut off at 60 s is not ranked by time; its score reached is posted instead, and its finish time is not on the board. Route spacing is 0.85 m, the minimum allowed for four stops, and three stops are used so the course fits the 3 x 3 m floor with its edge margin. Collecting email addresses in the game was not included in this build; say if you want it added as a separate step.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":1,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}

**Options:** Settle 'together' as a race with a live board, not shared play, and say no voice chat or shared tasks: [rv-wish-play-together]; Choose three shapes that differ on genre, goal, way of playing and time, with one assumption-breaking test option: [rv-options-list-more-than-you-keep]; Use a short, clear runner with a few checkpoints and one hazard for first-time visitors: [cs-first-time-vr-expo]; Set the 60 s cutoff and 0.85 m stop spacing on the 3 x 3 m floor: none; Rule out battle for the 3 x 3 m floor, no time limit, and no sprint: [gn-battle-mr-space-min]

**Prototype:** Walking course with labels that name arrival actions ('Reach', 'Cross', 'Visit', 'Enter'): st-label-safe-verbs; Walk in place of the sprint, with the clock and hazard as pressure: rv-wish-jump-climb; Three stops and portal at 0.85 m spacing on a 90-degree route: none; Hazard placed 0.5 m off the leg to keep 0.3 m clearance from every stop: none; Short two-line intro card and a single short play: cs-first-time-vr-expo; Live board and portal visible for spectators: sp-spectator-visible-live-competition; Kind time-out line and score at time-out counts; key moment at two thirds of the route: rv-race-not-finished; Tie-break by earlier finish stamp: rv-furthest-at-cutoff; Short play that a queue can watch from the aisle: cs-ninety-second-booth-with-queue; Name and email collected on a sign-up sheet, not in the headset: none

**Build:** Runner genre on real floor, race mode, walking only: none; Floor playable area and 0.6 m edge margin: none; Three checkpoints at 0.85 m spacing, inside engine range: [cs-too-many-checkpoints-small]; Portal placed 0.85 m from CP3 as final leg: none; Hazard placement and 0.3 m clearance check: none; 60 s limit for the walking course: [cs-time-limit-range]; Story on intro card, labels carry the story: [cs-npc-dialogue-wish]; Time-out card and staff walk-off for unfinished runs: [rv-race-not-finished]; Key moment at CP3 turn by two thirds of route: [rv-race-not-finished]; Score at time-out counts; no ranking by time for unfinished runs: [rv-furthest-at-cutoff]; Tie-break by earlier finish stamp: [rv-furthest-at-cutoff]; Checkpoint labels as ordered story beats, no free-order collecting: [cs-inventory-wish]
