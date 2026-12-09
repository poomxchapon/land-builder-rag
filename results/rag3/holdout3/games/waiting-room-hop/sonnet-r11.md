## Options

### 1. Hop to the Sparkly Door
- **Genre:** runner
- **Pitch:** A bright path of big tooth-shaped stepping stones leads past giant toothbrushes and floss ribbons to a sparkly door. Walk with the arrow keys from stone to stone and the door opens at the end. Walking replaces hopping, because the engine has no jump.
- **Core loop:** Walk to the next glowing stone, see a short silly label such as 'Brush brush!', and carry on until the door. The route is a gentle straight path with 5 checkpoints and 0 hazards, so nobody is ever sent back. There is no time limit, so a child can stop at any point and the next child starts fresh.
- **Why it fits:** Settles 'hop along a path' as a simple walk with no failure. It fits a keyboard-only kiosk, ages 4 to 11, and a game that is fine to abandon when a name is called.

### 2. Floss Loop Garden
- **Genre:** runner
- **Pitch:** A looping garden path of toothbrush trees and bubble clouds that curls back near where it began, finishing at the sparkly door. Two soft sugar-bug puddles sit well away from the path. Stepping in one only sends you back a little.
- **Core loop:** Follow the loop through 6 checkpoints, steer wide of 2 hazard circles, and reach the door. Mistakes cost a short walk back, never the whole game. There is no time limit.
- **Why it fits:** Settles 'short' as a slightly longer walk with a light touch of play for the older kids. It still has no score or race. The cost is that the hazards could frustrate the 4-year-olds.

### 3. Toothbrush Puzzle Rooms
- **Genre:** tactics
- **Pitch:** A rook-shaped toothbrush slides along a board to collect shiny teeth in order, with no guards, and three small boards lead to the door. This option breaks the assumption that the game must be a walk.
- **Core loop:** Click a square to slide, collect 2 targets in order, and finish 3 boards. Each board adds one more table to plan around. There are no guards, so nothing chases the child.
- **Why it fits:** Settles 'play' as thinking instead of walking, and suits the older children. It needs the mouse, not the keyboard, and it shows a clock and a leaderboard by design, which clashes with 'no scores'. It is there to test the assumption and should not be picked.

Ruled out: battle (The creator wants a cheerful game with no drills or needles, and the engine's sword fights, health and kill scores add a combat tone and points that would cause sibling arguments.)

## Pick

**Hop to the Sparkly Door.** It is the only shape that works with a simple keyboard, needs no reading or mouse skill for a 4-year-old, shows no ranking, and has no fail state. Option 1 also leaves the child free to walk away at any moment.

Said to the creator: Two things. First, the longest walk the engine can build takes about 40 seconds to run cleanly, so a child will usually reach the door well before your 3 minutes. I kept 180 s in the plan. Tell me if you would rather set the turn to about 40 s, or keep the walk short and let the door celebration fill the rest. Second, the runner counts points inside the engine, and I will not show any leaderboard, so there is no ranking between siblings. I cannot confirm the engine can return to the start screen after 30 seconds of no key presses, so please check that on the kiosk. If it cannot, a short route with no time limit means the next child just starts a new walk.

## Prototype decisions

1. Look: a bright path of big tooth-shaped stepping stones in a pastel candy world. Giant toothbrushes, floss ribbons and bubbles stand beside the path. The last stone leads to a sparkly door that is the portal. No drills, needles or scary items. The player walks with the arrow keys.
2. Story beats: start on a welcome stone with a friendly title. Five glowing stones follow. Stone 3 sits under a giant toothbrush arch and is the best view, placed before two thirds of the route. Stone 5 leads straight to the door. Labels are cheerful lines, not instructions, so nothing asks for an action the child cannot do: 1 'Brush brush!', 2 'Floss ribbons wiggle!', 3 'Look at the giant toothbrush!', 4 'Bubbles everywhere!', 5 'Your smile is sparkly!'.
3. Flow: start screen, then a walk of 6 legs of 7 m (42 m), about 18 s clean. Most children will dawdle and look around, so a real go is likely 1 to 3 minutes. There is no clock on the child. Then the door opens and an end screen shows. The next child starts fresh from the start screen.
4. Rules the player reads: 'Walk to each glowing stone in order with the arrow keys. Walk through the sparkly door at the end.' There are no hazards, so nobody is sent back.
5. Scoring: the engine gives 100 per checkpoint and a bonus at the door. With 0 hazards nobody loses points. No leaderboard or winner is promoted, and the kiosk is not set up for racing.
6. End: the door opens with a kind line such as 'You did it! Great smiling!'. If a child leaves early, nothing is lost and no one is told they failed.
7. Playtest questions: do 4 year olds find the next stone without help? Does the end screen feel like a fair finish for a child who walked away early? Do siblings argue over the score number shown? Is the 3 minute feel right, or is the walk too short?

Plan numbers: 5 checkpoints, 0 hazards, no time limit, no turn limit, 1 player at once.

Said to the creator: Walking replaces hopping, because the engine has no jump: the child walks stone to stone with the arrow keys, with 5 checkpoints and 0 hazards so no one is ever sent back. Two things differ from what you asked: (1) The longest possible course takes only about 41 s to walk cleanly, and this one is about 18 s, so 3 minutes will only happen when children stroll and look around. I kept no time limit; tell me if you want a longer route of up to 9 m legs (about 22 s clean). (2) The engine shows a score (100 per stone plus a door bonus) and I cannot see any way to hide it or to reset to the start screen after 30 s of no keys. The score cannot go down here, but if the 30 s reset matters, the kiosk may need a small outside restart setup. Is that acceptable?

## Build plan

1. Genre runner on PC, arrow keys, solo, 1 player at once.
2. Title: Hop to the Sparkly Door. Start screen with a friendly title, then the walk.
3. Route: 5 checkpoints, 7 m between each, including start to first stone and last stone to portal. That is 6 legs and 42 m, about 18 s clean at 2.4 m/s.
4. Hazards: 0. Nobody is ever sent back.
5. time_limit_s: 180 as a backstop only, so a run left alone ends and the next child starts fresh. turn_limit_s: null.
6. Checkpoint labels in order: 1 'Brush brush!', 2 'Floss ribbons wiggle!', 3 'Look at the giant toothbrush!', 4 'Bubbles everywhere!', 5 'Your smile is sparkly!'.
7. Stone 3 sits under a giant toothbrush arch. It is the best view and comes before two thirds of the route.
8. Scenery: pastel candy world, tooth-shaped stones, giant toothbrushes, floss ribbons, bubbles. No drills or needles. Portal is a sparkly door.
9. Rules text: 'Walk to each glowing stone in order with the arrow keys. Walk through the sparkly door at the end.'
10. End lines: door opens with 'You did it! Great smiling!'. Time-out line: 'Great walking! Ready for the next smile?' Nobody is told they failed.
11. No leaderboard, no winner, no racing. Keep the checkpoint labels as the only collection feel.
12. Plan: units 5, hazards 0, time_limit_s 180, turn_limit_s null, players_at_once 1.

Said to the creator: Walking replaces hopping, because the engine has no jump. Also, the engine cannot detect 30 seconds of no key presses, so the nearest option is a 180 second limit: a run left alone ends and the next child starts fresh. A clean walk takes about 18 s, so most children will finish well before 180 s; I can set a shorter limit if you want. The engine also shows its points score, which I cannot hide, so the end screen will use kind words and no winner; please watch whether siblings argue about the number.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Listed six shapes and kept three that differ on genre, route shape and time: rv-options-list-more-than-you-keep; Picked a runner with no time limit, 0 hazards and a soft look so failure costs nothing: th-mda-submission; Kept the goal clear in 30 seconds and the round short, with no forced ranking: th-walk-in-casual-play-needs-instant; Used 5 checkpoints and 0 hazards for the youngest band, with short 1 to 3 word labels: pu-edu-age-bands; Told the creator that a runner run lasts at most about 40 s, not 180 s: none; Ruled out battle and put tactics only as the assumption-breaking option, because tactics uses the mouse and a clock: none

**Prototype:** Told the creator the player walks instead of hopping and said what stands in for it: rv-wish-jump-climb; Labels are cheerful lines or arrival-safe phrases with no hand or speech verbs: st-label-safe-verbs; Best moment (giant toothbrush arch) at stone 3, before two thirds of the route, and a kind ending for children who leave early: rv-race-not-finished; Used the 100 per checkpoint score as the only count and promised no bag or collecting: cs-inventory-wish; 5 checkpoints, 7 m legs, 0 hazards, no time limit, one player at once: none; Said the 180 s cannot be reached by clean running and that the engine shows a score and has no known idle reset: none

**Build:** 5 checkpoints at 7 m spacing, 42 m route, 0 hazards: none; Time limit 180 s as a backstop, turn limit null, within the engine's 30 to 3600 range and matching the 3 minute session: cs-time-limit-range; Stone 3 with the toothbrush arch placed before two thirds of the route, and a kind line for children who run out of time: rv-race-not-finished; Labels act as the collection, with the +100 per checkpoint score as the count and no bag or HUD rows: cs-inventory-wish; Walking only, no jump; keyboard speed 2.4 m/s gives about 18 s clean; no audio design: none; Explained that a 180 s limit will usually not be reached, and that the score shows: rv-furthest-at-cutoff
