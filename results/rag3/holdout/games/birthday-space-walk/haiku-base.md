## Options

### 1. Arlo's Planet Dash
- **Genre:** runner
- **Pitch:** Arlo walks a space explorer through 6 planet checkpoints (Mercury to Neptune, in order) across a neon station floor, dodging space puddles and grumpy comets, until the glowing door opens at the end.
- **Core loop:** Walk to each planet checkpoint in order with the arrow keys, dodge red hazard rings by stepping around them, and when hit, step back a little and try the stretch again as often as needed.
- **Why it fits:** A runner is the one genre that walks with arrow keys on a PC, with no timer and no winner. Ordered planet checkpoints teach the solar system through feet and fit the brief's wish for a walk from planet to planet. [cs-inventory-wish] [pu-edu-solar-system] [cu-space]

### 2. Comet Clear Sky
- **Genre:** battle
- **Pitch:** Arlo's explorer fights off grumpy comets in a neon station, clearing one chapter after another until the crowned boss is defeated.
- **Core loop:** Move with W A S D, aim with the mouse, and strike grumpy comet grunts with the sword in short chapters.
- **Why it fits:** Battle offers a sword rather than a gun and has a fixed boss, but it adds combat and a boss fight the parent did not ask for, and its clear goal runs against the gentle no-pressure mood. [cs-shooting-wish] [cu-space] [th-target-feelings-guide-design-options]

### 3. Treasure Star Hunt
- **Genre:** tactics
- **Pitch:** On 6 x 8 neon boards, Arlo's knight captures glowing planet treasures in order while guards drift past on a slow beat, with hearts to spare.
- **Core loop:** Click a square to move the piece and capture the next planet target in order, avoiding guards that move every few seconds.
- **Why it fits:** Tactics suits a puzzle feel and the planet-by-planet order, but it is played with a mouse rather than the arrow keys the parent named, and its guards add a moving threat the brief did not want. [th-party-game-seconds-to-understand] [th-ask-for-feelings-as-playable-verbs]

Ruled out: battle (Battle is melee combat with a fixed boss and a clear goal. It adds fighting the parent did not ask for, and the boss fight conflicts with the calm, no-monsters tone.); tactics (Tactics is played with the mouse on PC, not the arrow keys Arlo knows, and its moving guards add pressure the parent wanted to avoid.)

## Pick

**Arlo's Planet Dash.** Planet Dash is the only option that fits the arrow keys, the walk from planet to planet, the no-timer rule and a happy, gentle tone. Its ordered planet checkpoints also teach the solar system while Arlo plays.

Said to the creator: Planet Dash is picked because it walks with the arrow keys. There is no timer and no winner: everyone who reaches the door gets a cheer, and the game can say Happy Birthday Arlo at the end. The engine cannot show a custom message at the door, so the birthday text will appear on the finish card. Hazards are red rings rather than anything scary. The planets are spaced evenly and are not to scale.

## Prototype decisions

# Arlo's Planet Dash: prototype plan

## 1. Look
- Neon space station floor at night, glowing lanes, a ringed planet backdrop far away (cu-space).
- Each planet checkpoint is a bright glowing pad in its planet's colour: Mercury grey, Venus pale yellow, Earth blue, Mars red, Jupiter orange, Neptune deep blue.
- Hazards are red rings that look like space puddles, and grumpy comets drawn with smiling-sulky faces, never teeth.
- Cheerful, sparkly, cartoon palette; no sharp or scary shapes.
- Key art prompt (for the picture maker): one frame of real play on a PC screen, a small cartoon explorer in a white suit walking a neon station corridor toward a glowing pad with a ringed planet behind, red puddle rings on the floor, night lighting. No text, logos or interface.

## 2. Story beats
- Intro card (shown before play, not a checkpoint): "Your explorer tours the planets from the Sun outward. The spacing between planets is not to scale."
- Six planet checkpoints in order, Mercury to Neptune. Each label is one planet name plus one fact, using arrival verbs (pu-edu-solar-system, st-label-safe-verbs):
  1. "Mercury: reach the small grey world"
  2. "Venus: cross the hot yellow clouds"
  3. "Earth: visit our blue home"
  4. "Mars: find the red dust"
  5. "Jupiter: pass the giant striped world"
  6. "Neptune: see the deep blue ocean planet"
- Story turn at Mars: the grumpy comets appear in the asteroid patches between Mars and Jupiter (hazards between stops 4 and 5, pu-edu-solar-system).
- Final stretch: the glowing door opens and shows "Happy Birthday Arlo".

## 3. Flow with times
The run is a short walk, so there is no timer at all (brief).
- 0:00 intro card, shows the planet order and that spacing is not to scale.
- 0:10 Mercury and Venus, open path, few hazards (teaches the rings).
- 0:45 Earth and Mars, hazard pairs appear.
- 1:30 asteroid patches between Mars and Jupiter, the comets are denser here.
- 2:10 Jupiter, calm stretch with no hazards.
- 2:40 Neptune, hazards return lightly.
- About 3:00 glowing door (portal) opens and the cheer plays.
- Route is 7 gaps of about 3 m each, about 21 m, so a clean run takes about 9 s of walking. Each run is short; the player can replay as often as they like.

The ordering of hard then calm then hard follows the rule that the difficulty must rise across the stages; the last stage is the densest.

## 4. Rules the player reads
- Walk with the arrow keys to each planet pad in order.
- Step around the red rings; touching one sends you back a little to try that stretch again.
- There is no time limit. Try again as often as you like.
- Reach the glowing door at the end to finish.

## 5. Scoring
- +100 per planet checkpoint (engine rule).
- -25 per hazard hit (engine rule).
- +300 and a time bonus at the finish (engine rule). The time bonus is shown but never punishes a slow run.
- The score is shown only as a friendly tally; there is no fail state.

## 6. What happens at the end
- The portal opens with a cheer and shows "Happy Birthday Arlo".
- Everyone who reaches the door gets the same cheer. No winner is named, as the creator asked.
- Per the engine, the finish screen shows the score tally; nothing is ranked against other players.

## 7. Playtest questions
- Can a 6-year-old step around a ring on the first try, or do they need the first two stops to teach it?
- Does Arlo read the planet label in the two seconds it shows, or do they need the planet name said aloud by a grown-up?
- Do the comets feel grumpy rather than scary?
- Does the group of six friends each get a turn in the party time they have?
- Does the "not to scale" card make sense to a 7-year-old?

Said to the creator: This prototype keeps your runner idea: Arlo walks a space explorer through six planet checkpoints from Mercury to Neptune, steering around space puddles and grumpy comets, to a glowing door that says Happy Birthday Arlo. The engine has no timer in this option, so the run never ends early and nobody is timed out. The engine gives 100 points per checkpoint and takes 25 off per hazard hit, but these numbers are shown as a friendly tally and nobody loses. The planets are spaced evenly for play, so the intro card says the spacing is not to scale. Only one player is at the controls at a time, and friends take turns on the same device.

## Build plan

1. Genre: runner, PC, keyboard arrow keys to walk (no jump, climb, fight or shoot). Solo, one player at the controls; the seven friends take turns on this device.
2. Route: spawn at the Sun, then 6 planet checkpoints in order (Mercury, Venus, Earth, Mars, Jupiter, Neptune), then the portal. Use 6 checkpoints, 2.5 to 9 m apart; target about 3 m between stops so the route is about 21 m, inside the engine range.
3. Checkpoint labels (shown about 2 s on arrival): 'Mercury: reach the small grey world', 'Venus: cross the hot yellow clouds', 'Earth: visit our blue home', 'Mars: find the red dust', 'Jupiter: pass the giant striped world', 'Neptune: see the deep blue ocean planet'.
4. Pads: glowing pad per planet in its colour (Mercury grey, Venus pale yellow, Earth blue, Mars red, Jupiter orange, Neptune deep blue).
5. Hazards: 6 red ring 'space puddles' and grumpy comets, each about 0.8 m radius, drawn with sulky smiling faces, no teeth or sharp shapes. Place: mostly absent in the Mercury-Venus stretch (2 rings to teach stepping around), a pair between Earth and Mars, comets in the asteroid patch between stops 4 and 5 (denser there), a calm stretch before Jupiter to Neptune, and a light pair before Neptune. Keep hazards out of the centre line of the path so a step around is always possible.
6. Hit rule: touching a hazard sends the player back a short distance to the start of that stretch; -25 points; no fail state, retry as often as needed.
7. Scoring: +100 per checkpoint, -25 per hazard hit, +300 and a time bonus at the portal. Show the score only as a friendly tally.
8. Time: no timer, no turn cutoff (timeLimit null, turnLimit null). Do not show any clock.
9. Intro card before play (not a checkpoint): 'Your explorer tours the planets from the Sun outward. The spacing between planets is not to scale.'
10. Portal: glowing neon door at the end; on reach, play the short cheer tone and show 'Happy Birthday Arlo' with the score tally. Same cheer for everyone; no winner named.
11. Look: neon space station floor at night, glowing lanes, ringed planet backdrop far away, cheerful sparkly cartoon palette. Use planets only as far backdrop.
12. Plan fields: units 6, hazards 6, timeLimit null, turnLimit null, playersAtOnce 1.
13. Game card rules (4 short lines): 'Walk to each planet in order', 'Step around the red rings; they send you back a little', 'No time limit: try again as often as you like', 'Reach the glowing door to finish'.
14. Do not add stars, coins, combos, jumping, combat or items. Do not add audio beyond short built-in tones.
15. Avoid any real agency logos or film-ship imagery.

Said to the creator: The build follows the approved prototype: six planet checkpoints from Mercury to Neptune, red rings and grumpy comets (never scary), no timer, and a cheer with 'Happy Birthday Arlo' at the glowing door for everyone who reaches it. Because the game is solo with turns on one device, results are not compared live between devices. The score is only a friendly tally shown after each run, and nothing is ranked.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":6,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner genre with arrow-key walking and ordered checkpoints: [cs-inventory-wish]; Six planet checkpoints from Mercury to Neptune, not to scale: [pu-edu-solar-system]; Neon station setting for space theme: [cu-space]; Gentle cartoon tone with no timer and no winner: [th-target-feelings-guide-design-options]; Keep battle and tactics as the ruled-out alternatives: [cs-shooting-wish]

**Prototype:** Neon space station look with planet backdrop and night lighting: cu-space; Key art prompt describes one frame with no text or interface: cs-key-art-ui-text; Checkpoint labels use arrival verbs such as reach, cross, visit, find, pass, see: st-label-safe-verbs; Six planet checkpoints in order, one planet name plus one fact each: pu-edu-solar-system; Asteroid comet patches between Mars and Jupiter: pu-edu-solar-system; Hard, calm, hard pacing so each stage differs from the one before: pt-flow-runner-5min; Score values of +100, -25, +300 and time bonus: none; No timer, replay as often as wanted: none; Solo play, one player at the controls, friends take turns on one device: none; Cheer for everyone at the door, no winner: none

**Build:** Runner genre on PC with arrow keys, solo at one device: [gn-runner-pc]; Six checkpoints with spacing inside 2.5 to 9 m, route about 21 m: Engine limits (runner on PC); Planet labels as one name plus one fact with arrival verbs: [pu-edu-solar-system]; Asteroid-belt hazards between Mars and Jupiter, spacing note on intro card: [pu-edu-solar-system]; Checkpoint labels as ordered story items, +100 per checkpoint as the count: [cs-inventory-wish]; Space station neon night look with planets as backdrop: [cu-space]; Scoring and rules written from the engine's fixed score, 4 short lines: [gn-runner-scoring]; timeLimit null, no turn cutoff, no clock shown: [cs-time-limit-range]; Hazard placement not blocking the centre line, so a step around is always possible: Engine limits (runner: hazard circles send them back); Hazard radius about 0.8 m and no audio beyond short tones: Engine limits (runner, sound)
