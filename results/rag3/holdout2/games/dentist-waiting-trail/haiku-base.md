## Options

### 1. Tooth Trail (story walk)
- **Genre:** runner
- **Pitch:** A toothbrush hero walks from tooth to tooth in order, sugar puddles push them back a little, and a sparkling portal ends the run in under a minute.
- **Core loop:** Walk to the next numbered tooth checkpoint, steer around sugar-puddle hazards, collect the points, reach the portal. Solo, no clock pressure, no score shown to others.
- **Why it fits:** Ordered checkpoints and hazard circles match the pitch exactly; a short 6 to 8 checkpoint course finishes well inside the 120 s match. Settles 'over before I call them in' by keeping the course short.

### 2. Brush Buddy Battle
- **Genre:** battle
- **Pitch:** A toothbrush hero clears sugar-germ grunts in one short chapter before a friendly crowned boss appears.
- **Core loop:** Sword-fight a few grunts to clear a chapter, then face the fixed boss.
- **Why it fits:** Offers a fight, but the boss needs at least 12 s of clean hits and the grunts add pressure; it drifts from 'reassured' toward challenge and does not match the pitch's walk through teeth in order.

### 3. Tooth Puzzle Walk
- **Genre:** tactics
- **Pitch:** A toothbrush knight moves across a 6 x 8 board to capture teeth in order while sugar guards move slowly.
- **Core loop:** Click squares to move the brush piece and capture targets in order, avoiding guards on a beat.
- **Why it fits:** Shows a logic challenge in a calm way, but mouse play and guards conflict with the child-sized keyboard and the 'no scary' feeling; it breaks the pitch's walking and portal.

## Pick

**Tooth Trail (story walk).** Only the runner matches the pitch's walk, ordered teeth, hazards that push back, and portal ending, and it keeps the 2-minute limit easy to meet with a short course. Its solo, no-score play suits waiting-room children.

Said to the creator: A full run of the longest course takes only about 41 s on PC, so a 120 s turn will almost always finish and the time will not decide anything; I suggest a turn of about 40 s, or deciding by the score. The winner is not decided by score in this design; each child simply finishes with a well-done message, as you asked. Your 120 s match length is kept in the plan unless you change it.

## Prototype decisions

# Tooth Trail (story walk): prototype plan

## 1. Look
- Storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood. Toothbrush hero in a bright mint-blue, teeth as cream-white rounded blocks, sugar puddles as pale pink flat discs, the portal as a soft sparkling arch.
- No text, logos or UI in any key art.
- Sound: built-in short tones only, no music or voice.

## 2. Story beats (labels, one want per character)
- No named characters are required. Checkpoint labels carry the story through arrival lines, for example "Reach the first tooth, it is wobbly" is avoided; use story lines such as "The gums are calm today."
- Labels use arrival verbs only (reach, enter, cross, visit, see, pass).

## 3. Flow (one run, 120 s match with one turn)
- 0:00 story card: a line about the toothbrush hero setting off.
- 0:05 start, first view of the course.
- 0:10 checkpoint 1, an easy straight, about 20 s walk between checkpoints.
- 0:30 first hazard pair (sugar puddles).
- 0:50 checkpoint 3 with the best view.
- 1:10 tight zig-zag of hazard circles.
- 1:30 last checkpoint.
- 1:40 portal, score shown with a kind line.
- The course has 7 checkpoints, 2.5 to 9 m apart, with hazards about 0.8 m in radius, placed so the first hazard appears by the second checkpoint and the key view is before the last third.

## 4. Rules the player reads
- Walk to the numbered teeth in order.
- Sugar puddles push you back a little; steer around them.
- Reach the sparkling portal to finish.
- No time pressure shown on screen; no score is compared between players.

## 5. Scoring (engine rule)
- +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the portal.
- The score is shown to the player at the end only. No leaderboard is shown; the watching family sees the finish, not a ranking.

## 6. What happens at the end
- The final card says well done, whatever happened, with the portal arriving or the time running out.
- A player who does not reach the portal in time still hears well done; the run is not judged.

## 7. Playtest questions
- Do children under 7 stay calm through the first hazard pair?
- Does the story line on arrival make them want to keep walking?
- Does a full run finish comfortably inside the match with the waiting-room pace?
- Do parents understand the controls without help?
- Does the ending feel kind when a child is pushed back many times?

Said to the creator: I built the story walk as you asked: the toothbrush hero walks to each tooth in order, sugar puddles push them back, and a sparkling portal ends the run. The player only walks and steers; no jumping or fighting. The engine's rule is the score: +100 per tooth, -25 per puddle hit, a bonus at the portal. The score is shown only to the player at the end, with no ranking, so your waiting-room families see no comparison. The whole match is kept at 120 s. A full course takes about 41 s or less on PC, so the time limit will rarely decide anything; if you want a shorter go, a turn of about 40 s is possible, but that is your choice to make. The run ends with a well done line whatever happened.

## Build plan

1. Genre: runner, PC keyboard only, solo, one player at a time. No Quest/mixed reality.
2. Course: 7 checkpoints (within 4 to 10), spaced 2.5 to 9 m apart, plus the start-to-first and last-to-portal legs so the route stays under 99 m. Target a clean run of about 25 to 35 s so it fits well inside one turn.
3. Checkpoint labels use arrival verbs only (reach, enter, cross, visit, see, pass), e.g. 'Reach the first tooth', 'The gums are calm today'. No named characters, no NPC dialogue, no audio beyond built-in short tones.
4. Story card at start: one line about the toothbrush hero setting off. No text, logos or UI in key art.
5. Hazards: sugar puddles, pink flat discs of about 0.8 m radius. First hazard pair appears between checkpoint 1 and 2 (before the second checkpoint). Place a tight zig-zag of hazard circles in the middle-late section, and place the best view at checkpoint 3 or 4, before the last third of the route.
6. Hazard hit: player is pushed back a little and -25 points. No jump, climb, sprint, fight or shoot.
7. Score: +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the portal. Show total only at the end.
8. Ending: portal (sparkling arch) ends the run with a score line in kind words. A run that does not reach the portal in the turn still ends on a final card that says well done. The run is not judged and no ranking is shown.
9. Turn limit: keep 120 s as the creator set it (match length, all turns and handovers). Per-run time limit: game.timeLimit set to null because this is a kids' game and no one should be rushed; the 120 s turn is the only cutoff.
10. Leaderboard: none shown to players or family. Watchers see the finish only.
11. Game rules shown to the player (3 to 5 short lines): 'Walk to the numbered teeth in order.' 'Sugar puddles push you back a little; steer around them.' 'Reach the sparkling portal to finish.' 'No timer on screen; nobody is ranked.'
12. Playtest focus: check under-7s through the first hazard pair, check arrival lines keep them walking, check full run fits the waiting-room pace, check parents understand controls, check the ending feels kind after many push-backs.

Said to the creator: This is a walking course on PC with the keyboard, so the 120 s turn is kept as you set it, but a full run finishes in well under a minute, so the cutoff will not decide anything; each run ends at the portal. If you want the turn shorter, a value of about 40 s or less is possible, but that is your call. The engine's winner rule is the score (100 per checkpoint, minus 25 per hazard hit, plus a finish bonus), and the creator's 'there's no need for scores' is handled by showing the score only to the finishing player and never ranking anyone. Every run ends on a well done card, whether or not the portal was reached.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":7,"hazards":4,"time_limit_s":null,"turn_limit_s":120,"players_at_once":1}

**Options:** Use an untimed, soft-failure runner as the core, with 'well done' ending regardless of result: th-walk-in-casual-play-needs-instant; Keep the first course short and gentle so the run is over quickly: th-sixty-second-party-round; Keep hazards playful and avoid any scary sound or jump scare for young children: un-conflict-scary-for-young-kids; Choose the runner shape from the child's wish to walk and follow ordered teeth: th-ask-for-feelings-as-playable-verbs; Offer three options that differ in genre, goal, and pace: rv-options-list-more-than-you-keep; Runner course of 6 to 8 checkpoints, about 41 s clean run, within engine limits: runner on PC: no real floor; Match length kept at 120 s and turn length flagged to creator: Facts of this brief

**Prototype:** Storybook low-poly palette for the look: pt-style-storybook; Arrival-verb labels only (reach, enter, cross, visit, see, pass): st-label-safe-verbs; Story lines in labels instead of speech, no named characters needed: st-npc-want-in-label; Key-view checkpoint placed before the last third of the route: rv-race-not-finished; Kind well done ending for every run regardless of outcome: rv-race-not-finished; Seven checkpoints with about 20 s between them, under the 2 min pace: pt-flow-runner-2min; Key art described as one frame with no text, logos or UI: cs-key-art-ui-text; Walk-only controls, no jump or fight, engine limit on runner: none; Score shown to player only, no leaderboard, per creator's no-scores request: none; Turn kept at 120 s and cutoff flagged as rarely deciding: none; Playtest questions on pace and kindness for young children: none

**Build:** Runner genre on PC keyboard, solo, one player at a time: none; 7 checkpoints, 2.5 to 9 m spacing, route under 99 m: [cs-time-limit-range] and engine limits; Clean run about 25 to 35 s so it fits inside one turn: engine limits (2.4 m/s); Arrival verb labels, no NPCs, no voice or music: engine limits (runner labels, audio); Best view at checkpoint 3 or 4, before the last third: [rv-race-not-finished]; Score rules and no invented collectibles: [gn-runner-scoring]; Turn kept at 120 s; explained that cutoff will not decide and offered 40 s or score-based decision: engine limits (runner turn length); timeLimit set to null for a kids' game; 120 s turn is the only cutoff: [cs-time-limit-range]; Tie-break and winner rule: score shown only at finish, no ranking: [rv-furthest-at-cutoff]; Kind well done ending for runs that do not reach the portal: [rv-race-not-finished]
