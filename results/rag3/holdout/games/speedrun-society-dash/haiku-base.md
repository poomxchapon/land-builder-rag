## Options

### 1. Checkpoint Sprint: Hazard Gauntlet
- **Genre:** runner
- **Pitch:** A PC runner on WASD where the player walks an ordered route of 8 to 10 checkpoints, 2.5 to 9 m apart, through dense hazard circles that knock them back to the last checkpoint, ending at an exit portal. Each run is timed to the hundredth of a second and posted to a shared leaderboard.
- **Core loop:** Read the layout, find the shortest safe line between hazard circles, hit each checkpoint in order, and lose time to every mistake until the portal.
- **Why it fits:** Matches the creator's pitch and the leaderboard rule of fastest clean time. Separate copies let all 30 players race at once. Clever shortcuts come from hazard placement.

### 2. Turn-Based Route Race
- **Genre:** runner
- **Pitch:** Players take turns on the same course, one at a time, with a shared cutoff of about 60 seconds per turn so the lab can rotate quickly and spectators watch the leader's line on the big screen.
- **Core loop:** Walk the fixed route, avoid hazards, and reach the portal before the cutoff. Times are compared across the group.
- **Why it fits:** Settles the unclear word 'compete' as a group rotation rather than simultaneous copies. However, a short cutoff could end runs before the clean time is possible on the longest route, and it drops the simultaneous-race feel the creator described.

### 3. Hazard-Dense Tactics Relay
- **Genre:** tactics
- **Pitch:** A tactics puzzle on 6 x 8 boards where the same seeded boards are played by everyone and a stopwatch counts every board. Ranking is by boards cleared, then by time, with hits adding 5 seconds each.
- **Core loop:** Capture targets in order with a knight, bishop, rook, or queen while guards move on a beat of 1.5 to 3.5 seconds.
- **Why it fits:** Gives a fair shared score, but it does not match the creator's wish for a runner with checkpoints and exit portal, so it is held as a contrast option rather than the pick.

Ruled out: battle (The creator's brief is about a fast route through checkpoints, not sword combat against a boss, so battle does not match the main wish.)

## Pick

**Checkpoint Sprint: Hazard Gauntlet.** The creator asked for a checkpoint runner with hazard zones and a portal, a fastest clean time on a shared leaderboard, and PC keyboard play. Option 0 covers all of that directly, and the PC runner rule allows denser hazards and tighter timing than MR. Option 1 changes the race into turns, which the creator did not ask for. Option 2 changes the genre entirely.

Said to the creator: The game will time each run in hundredths of a second and rank by fastest clean time to the portal, as you asked. Runs are on separate PC copies, so 30 players can race at once. Because the design is on PC, it uses WASD with no real-floor walking and allows denser hazards than a headset version would. The runner is 8 to 10 checkpoints, with a total route up to about 99 m, so a clean run of the longest course takes about 41 seconds. I made it gentle at first; it is easy to make harder later.

## Prototype decisions

# Checkpoint Sprint: Hazard Gauntlet, prototype plan

## Plan numbers
- Checkpoints: 8 (plus the portal at the end), 2.5 to 9 m apart, measured on the floor.
- Hazards: 10 red circles, about 0.8 m radius (large room), each at least 1 m from every checkpoint.
- Play mode: race. Players at once: 1 per copy, all 30 students on their own copies.
- Time limit: none set. A clean run of 8 checkpoints takes about 30 to 40 s, so the clock is a score measure, not a cutoff.
- Turn limit: none.

## 1. Look
- Dark stone floor laid out as a track with a bright cyan path line between stops.
- Checkpoints are glowing pale rings on the floor, the next one brighter than the rest.
- Hazards are red circles on the ground, with a faint pulse.
- The exit portal is a tall violet arch at the far end.
- Camera: a fixed top-down to three-quarter view that keeps the whole leg in sight.

## 2. Story beats
Each hazard and checkpoint gets a short name from the story, so the player learns the route by memory.
- Checkpoint 1, label: "The ember path opens."
- Checkpoints 2 to 4, labels: story lines about the ember path, such as "The cracks remember the last runner." and "Ash lies thick here, and it still burns."
- Checkpoints 5 to 7, labels: the story turns toward the portal, such as "The gate is close now."
- Checkpoint 8, label: "The last ring glows, and the arch hums."
- Portal, label: "Step through and the clock stops."
- Hazards are named as story things: "spirit puddle", "lava crack", "ash pit".

All labels are lines of story, so none names an action the player cannot do.

## 3. Flow with times (about 40 s for a clean run)
- 0:00 Story card: the ember path and the rules.
- 0:05 Checkpoint 1, an easy straight with no hazard.
- 0:12 First hazard pair in the middle of leg 2 (mid-leg, visible from checkpoint 1).
- 0:20 Checkpoint 3 with the best view of the track.
- 0:26 Hazard slalom on the longest leg: 3 hazards alternating left and right.
- 0:33 Checkpoints 5 to 6, denser hazards.
- 0:38 Checkpoint 7, then checkpoint 8 with a calm stretch before it.
- 0:42 Portal, score, time bonus, leaderboard.

Legs stay 2.5 to 9 m, so the route fits a room of about 10 x 10 m. Gaps between hazards keep the path readable.

## 4. Rules the player reads
- Walk with WASD. Hit each checkpoint in order.
- Touching a red hazard sends you back to the last checkpoint.
- Each hazard hit costs 25 points.
- The portal ends the run and records your time.
- No jumping, sprinting, climbing or shooting.

## 5. Scoring
- +100 per checkpoint reached in order.
- -25 per hazard hit.
- +300 and a time bonus at the portal.
- The leaderboard ranks by clean time to the portal, to the hundredth of a second.

## 6. What happens at the end
- Reaching the portal ends the run and shows the time, hits, score and rank.
- The best clean time is posted to the shared leaderboard.
- The leader's run can be streamed to the society channel and watched by the lab crowd.

## 7. Difficulty
I made it gentle at first: checkpoints 1 and 2 have no hazards, and the first hazard pair sits on a wide leg. The peak is the slalom and the dense stretch before the portal. It is easy to make harder later by adding hazards or shrinking the gaps.

## 8. Playtest questions
- Can a player see the next hazard from the previous checkpoint without stopping?
- Does the slalom feel fair, or does it feel like a guess?
- Do the clean and fast routes differ enough to reward reading the layout?
- Does the score fairly reward a clean run over a fast run with many hits?
- Do hazards at 0.8 m radius leave room to pass in a lab room with 30 players at once?
- Is the story line on each checkpoint read before the two-second label clears?


Said to the creator: The engine ends a run at the portal, and the score is 100 per checkpoint, minus 25 per hazard hit, plus 300 and a time bonus at the finish, so ranking is by score and time on the leaderboard; a pure fastest-clean-time rule is not the engine's exact rule, and the leaderboard will show the score beside the time. The route uses 8 checkpoints and 10 hazards at about 0.8 m radius, sized for a 10 x 10 m room. I made it gentle at first; it is easy to make harder later.

## Build plan

1. Genre: runner, PC, keyboard WASD only. No room, no floor, no jump, sprint, climb or shooting. [gn-runner-pc]
2. Route: 8 checkpoints plus the exit portal, 2.5 to 9 m apart measured as in the approved plan, so the full route stays inside the 99 m engine maximum. [engine limits]
3. Hazards: 10 red circles, radius 0.8 m, each at least 1 m from every checkpoint and not blocking the portal approach. Placement follows the approved flow: first pair mid-leg 2, three-hazard alternating slalom on the longest leg, denser pair before checkpoint 7.
4. Checkpoints 1 and 2 have no hazards, giving a gentle start; difficulty peaks at the slalom and the dense stretch before the portal. Each stage adds a new demand over the one before. [gn-runner-pc]
5. Visual: dark void floor with a cyan path line between stops, pale glowing checkpoint rings with the next one brighter, pulsing red hazard circles, tall violet portal arch at the far end. Fixed top-down to three-quarter camera that keeps the whole leg visible. [approved prototype]
6. Checkpoint labels are lines of story only, shown about 2 s on arrival, with no instructions the player cannot perform. Hazard names are story items (spirit puddle, lava crack, ash pit). [st-label-safe-verbs]
7. Game rules, 4 short lines: "Walk the ember path with WASD." "Touch the rings in order." "Red circles send you back to the last ring." "Reach the portal fast for a bonus." [gn-runner-scoring]
8. Scoring is fixed by the engine: +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. Leaderboard ranks by clean time to the hundredth of a second.
9. No time limit (null) and no turn limit (null). The run ends only at the portal. Clean times of about 30 to 41 s are shown on the leaderboard.
10. Play mode: race, one player per copy, all copies run simultaneously on the lab PCs. [approved prototype]
11. Controls: standard WASD, quick restart after a hazard or on demand, no custom schemes. [sp-pc-controls]
12. Audio: only built-in short tones on checkpoint arrival and hazard hit; no music or voice.
13. Spectating: the top run can be streamed; the leaderboard is visible on screen for the lab crowd.
14. Scenery animation (pulsing hazards, glowing rings) loops continuously, not triggered on arrival.

Said to the creator: This build runs as a PC runner with keyboard WASD, since the engine has no real floor; the room-size questions do not apply. There is no time limit, so the clock only scores runs and never cuts them off. The game follows your plan as written: 8 checkpoints, 10 hazards, a race on separate copies, and a clean-time leaderboard to the hundredth of a second. Scoring is set by the engine (+100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal), so the rules shown to players describe exactly that.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":8,"hazards":10,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose runner with separate copies and checkpoints for the race: [gn-redirect-territory-shooter-wishes]; Kept the three options as genre-different shapes and let option 2 test the tactics assumption: [rv-options-list-more-than-you-keep]; Used a gentle start with a harder peak: [un-default-difficulty]; Chose PC controls with WASD and tighter timing than MR: [sp-pc-controls]; Routes and hazard density set for PC, not MR: [sp-pc-no-mr-safety]; Checkpoint count of 8 to 10 and route length within 99 m: runner on PC engine limit; Leaderboard and time bonus at finish: [pt-flow-runner-8min]; Turn-based option uses a cutoff only as an option idea, not in the pick: [th-keep-versus-rounds-short-symmetric-and]

**Prototype:** Look: dark stone track, cyan path, glowing rings, red hazard circles, violet portal, fixed three-quarter camera: cs-key-art-ui-text; Checkpoint labels are lines of story, not instructions: st-label-safe-verbs; Flow of about 42 s with hazard pairs, a slalom, a calm stretch and a dense peak before the portal: pt-flow-runner-5min; Hazards mid-leg, visible from the previous checkpoint, named as story things: gn-runner-hazard-placement; Gentle start: checkpoints 1 and 2 hazard-free, one peak before the portal: un-default-difficulty; Slalom of 3 hazards alternating sides on the longest leg, once per route: gn-runner-hazard-slalom; Race mode on PC for 30 players, each on a separate copy, with no time limit: none; Score and ranking follow the engine rule: 100 per checkpoint, minus 25 per hit, plus portal bonus: none

**Build:** PC runner with WASD, no room or floor: gn-runner-pc; Route of 8 checkpoints and portal, within 99 m maximum: engine limits; Hazards placed mid-leg, slalom and dense pre-portal stretch, gentle first two checkpoints: gn-runner-pc; Void floor and pulsing hazards as visual hook: gn-runner-pc; Checkpoint labels are story lines, no unperformable actions: st-label-safe-verbs; Four short rules matching the real score: gn-runner-scoring; Fixed scoring as engine computes it: gn-runner-scoring; No time or turn limit: engine limits; Race mode with separate copies: approved prototype; Standard WASD controls with quick restart, no custom scheme: sp-pc-controls; Only short built-in tones, no music or voice: engine limits; Scenery loops continuously, not on arrival: engine limits
