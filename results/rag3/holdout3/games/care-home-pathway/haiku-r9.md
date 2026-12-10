## Options

### 1. Garden Path Tour
- **Genre:** runner
- **Pitch:** A slow, scenic walk along a garden path to a glowing doorway, with a few soft labels pointing at flowers, a fountain and a bird bath.
- **Core loop:** Walk ordered checkpoints at a comfortable pace, read each label as it appears, step around one or two red rings placed well away from the line, and reach the portal for a warm finish everyone can clap for.
- **Why it fits:** Settles 'gentle path' by making it a guided runner with no timer, and fits the calm, scenic feeling the creator asked for. Hazards are few and wide, so being sent back feels like a gentle detour.

### 2. Tea Garden Chapter Collect
- **Genre:** battle
- **Pitch:** A calm battle chapter where small grunts wander in slowly and the player collects a few glowing flowers around a garden.
- **Core loop:** Move with W A S D and aim with the mouse, strike only the few grunts that approach, and collect 3 glowing flowers in any order to finish the chapter.
- **Why it fits:** Settles 'activity' by offering a collect goal instead of a route, while keeping the sword gentle. It breaks the assumption that a walk is the only shape, and uses no timer.

### 3. Garden Pattern Puzzle
- **Genre:** tactics
- **Pitch:** A quiet chess-piece puzzle on a 6 x 8 board where the player moves a knight through a few garden flower targets.
- **Core loop:** Capture 2 to 3 flower targets in order on each board, with guards that move at the gentlest beat and a few tables blocking the way, using the mouse to click squares.
- **Why it fits:** Settles 'activity' with a thinking puzzle rather than movement. It suits seated players, but is less of a walk and is less direct for residents who want to press arrow keys.

## Pick

**Garden Path Tour.** The creator asked for a gentle path to a glowing doorway and for residents who like to press the arrow keys themselves, which only the runner delivers with no timer. A runner with few hazards far from the line matches the peaceful, warm feeling and the clapping finish.

Said to the creator: I have picked the garden path walk, which is a calm runner with no timer and only one or two wide hazard rings well away from the route. The game can't use arrow-key-free checkpoints, and sound is only short tones, so there will be no music or voice.

## Prototype decisions

# Garden Path Tour: prototype

## 1. Look
- Soft pastel garden, morning light, painterly gradients on flat facets, warm and calm. Flowers, a fountain, a bird bath and a slowly turning windmill along the route.
- No flashing, no night or horror lighting, no high contrast.
- Art prompt style: storybook low-poly, soft pastel colours, gentle painterly gradients on flat facets, warm afternoon sun, calm cozy mood.

## 2. Story beats
- Beat 0 (start): a quiet opening line about the garden waking in the morning.
- Beats 1 to 5: five checkpoints in a wide loop, each a gentle invitation about the scenery (for example 'Rest by the fountain', 'Watch the bird bath', 'Notice the flowers').
- Beat 6 (portal): a soft line about the glowing doorway, then the warm finish everyone can clap for.

## 3. Flow with times
- 0:00 to 0:10: opening line, first checkpoint in view.
- Checkpoints 1 to 5 spaced 2.5 to 3 m apart on a wide loop, with open sightlines so the next stop is always visible. Walking pace is the player's own; there is no clock.
- Mid-route: one calm stretch with no hazards so the player can look around.
- Hazards: two soft red rings placed well away from the line, so stepping around them is a small detour, never a failure.
- Portal: reached at the end of the loop, with a warm finish.
- Nothing ends the game on the player. Pausing for tea waits.

## 4. Rules the player reads
- Walk with the arrow keys to each glowing stop in order.
- Each stop shows its label for about 2 seconds and plays a soft tone.
- Step around the red rings. Touching one sends you back gently to the last stop, with a kind line and no penalty feeling.
- The glowing doorway at the end finishes the walk.

## 5. Scoring
- +100 per checkpoint reached, as the engine gives it.
- -25 per hazard touched, as the engine gives it.
- +300 and a time bonus at the portal, as the engine gives it. The score is shown quietly and is never the point of the walk.

## 6. What happens at the end
- The doorway glows and the screen shows a warm finish moment for the room to clap for. No leaderboard pressure is shown during the walk.

## 7. Playtest questions
- Time the first half and the second half of the route. Do players walk slower on the second half?
- Do players stop to look at the scenery and turn their heads?
- Ask once after: on a 1 to 5 scale, how calm do you feel now compared with before?
- If players hurry to the portal, check whether the hazards or the score are pushing them, and soften them.

## Plan numbers
- Units (checkpoints): 6 (five scenic stops plus the portal approach).
- Hazards: 2.
- Time limit: none.
- Players at once: 1.
- Route: a wide loop with 2.5 to 3 m spacing, inside the engine limits.

Said to the creator: The game is a guided runner: the player walks with the arrow keys at their own pace, in order, past the stops, and steps around two soft red rings. Nothing is timed and nothing ends the game on them. The engine shows the score and a finish bonus at the doorway, so a score will still appear at the end, though it is kept quiet during the walk. Being sent back returns the player gently to the last stop.

## Build plan

1. Mode: runner, solo, 1 player at once, played on PC with the keyboard. No real floor, no venue or room questions. [gn-runner-pc]
2. Route: 6 ordered checkpoints (5 scenic stops and the approach to the doorway) on a wide loop, 3 m apart. Gap from the start to checkpoint 1 is 3 m, and gap from checkpoint 6 to the portal is 3 m. Total route about 21 m, clean run about 9 s. Open sightlines so the next stop is always visible. [pu-calm-tour-route] [engine limits]
3. Start card before the walk, not counted: 'The garden wakes slowly this morning.'
4. Checkpoint labels, in order, shown about 2 s on arrival with +100 each:
   - CP1: 'See the fountain sparkle'
   - CP2: 'Greet the bird bath'
   - CP3: 'Find the flowers in bloom'
   - CP4: 'Pass the turning windmill'
   - CP5: 'Watch the quiet lawn'
   - CP6: 'Reach the glowing doorway'
   Labels use arrival verbs or scenery lines only. No 'rest' or 'sit', since the player cannot do those. [st-label-safe-verbs] [gn-runner-calm-tour]
5. Hazards: exactly 2 red rings, radius about 0.8 m, each placed about 3.5 m off the line. Ring A sits between CP2 and CP3. Ring B sits between CP4 and CP5. Stepping around either is a small detour. [gn-runner-calm-tour] [engine limits]
6. Calm stretch: no hazards between CP3 and CP4 so the player can look around. [pu-calm-tour-route]
7. Touching a ring sends the player gently to the last stop reached, with a kind line on screen, score -25. Never show a fail screen. [gn-runner-scoring]
8. Rules shown to the player (3 lines, matching the real score):
   - 'Walk with W A S D to each glowing stop, in order.'
   - 'Red rings send you back gently to the last stop: -25.'
   - 'Reach the glowing doorway for +300 and a time bonus.'
   [gn-runner-scoring]
9. Portal: at the end of the route the doorway glows. Finish gives +300 plus time bonus. Show a warm finish card: 'The garden is glad you came.' with a small note for the room to clap. [gn-runner-calm-tour]
10. Score is shown quietly in a corner, never as a leaderboard during the walk.
11. No timer: time_limit_s null, turn_limit_s null. Nothing ends the run on the player. Pausing waits indefinitely. [creator brief]
12. Look: storybook low-poly, soft pastel, gentle painterly gradients on flat facets, warm morning sun, no flashing, no night or high contrast. Windmill animation loops continuously. [pu-calm-tour-route]
13. Sound: one short built-in tone on each checkpoint arrival. No music, voice or sound design beyond the tones.
14. Playtest hooks: log time at CP3 and at the portal to compare first and second halves; record hazard touches.
15. Plan numbers: units 6, hazards 2, time_limit_s null, turn_limit_s null, players_at_once 1.

Said to the creator: The walk uses W, A, S and D on PC, not the arrow keys, so the on-screen rule will show those keys; a carer can point them out. The route is short, about 21 m and a few seconds of walking at the engine's pace; with no timer residents can take it slowly, and the calm stretch and scenery give the length it can hold.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose a runner with no time limit and few distant hazards for a calm walk: th-mda-submission; Used scenic labels that point at garden features instead of targets: gn-runner-calm-tour; Set the time limit to null: Facts of this brief: no time limit; Kept the battle option melee-only with a sword and no shooting: cs-shooting-wish; Built the collect goal with 3 flowers in any order: cs-inventory-wish; Kept guards at 3.5 s in the tactics option: gn-tactics-hard-without-fast-beat; Suggested PC play for seated players as an alternative: sp-seated-alternative; Noted that the portal finish should be visible to watchers: th-mda-fellowship

**Prototype:** Art look: soft pastel, storybook low-poly, morning light: pt-style-storybook; Art prompt wording and no text in the picture: cs-key-art-ui-text; Wide loop route with open sightlines and 2.5 to 3 m spacing: pu-calm-tour-route; Invitation-style checkpoint labels that point at scenery: st-label-safe-verbs; Few, wide hazard rings and no time limit: gn-runner-calm-tour; Playtest by timing each half and asking a 1 to 5 calm rating: pu-measure-calm; Checkpoint count, spacing and hazard radius kept inside engine limits: none; Keyboard walking to ordered checkpoints, portal end: none

**Build:** Runner on PC, solo, one player, WASD keys, no room questions: gn-runner-pc; Six checkpoints on a wide loop, 3 m apart, open sightlines, calm stretch, scenic labels: pu-calm-tour-route; Checkpoint labels use arrival verbs or scenery lines, no 'rest' or 'sit': st-label-safe-verbs; Calm tour framing, two gentle hazards, no time limit, scenic labels: gn-runner-calm-tour; Rules shown match the real score: +100, -25, +300 plus time bonus: gn-runner-scoring; Route length about 21 m and hazards radius about 0.8 m within engine spacing and size: engine limits; No timer, no turn limit, nothing ends the run on the player: creator brief; Keys on PC are W A S D, so the rule shows those keys: gn-runner-pc
