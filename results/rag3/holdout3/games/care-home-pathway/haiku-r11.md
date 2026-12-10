## Options

### 1. Garden Path Walk
- **Genre:** runner
- **Pitch:** A calm walk along a garden path past flowers and benches, with a few gentle red rings to step around, ending at a glowing doorway that the room can clap for.
- **Core loop:** Walk the path with the arrow keys from checkpoint to checkpoint; each label names a scenery item ("Smell the roses", "Hear the fountain"). Pass around a red ring if one is in the way, and reach the glowing portal at the end.
- **Why it fits:** Settles 'a gentle path' and 'peaceful, like a garden walk' by making the route itself the experience. Uses 0-2 hazards far from the main line, no time limit, and a soft morning lighting preset. The carer can follow the labels aloud.

### 2. Lantern Walk, Carer Calls the Way
- **Genre:** runner
- **Pitch:** The same garden walk, but the carer sits beside the player and calls out the next label, so the resident can watch the screen and press the keys in their own time.
- **Core loop:** Walk to each checkpoint in fixed order. The carer reads the label aloud as it appears. Hazards are at most two, placed well away from the line, and a hit only sends the player back a short way.
- **Why it fits:** Settles 'with help' by giving the carer a role beside the player, which suits residents with memory loss. Keeps the same route as option one but changes who guides it, so the group can share the moment.

### 3. Sunlit Garden Battle
- **Genre:** battle
- **Pitch:** A calm sword chapter where a few small grunts wander in and are struck up close, with no rain and no beasts, ending with a crowned warrior the room cheers down.
- **Core loop:** Step toward each grunt and swing the sword with a left click. Enemies come in small numbers and the player can step back out of their reach.
- **Why it fits:** Offers a different kind of time and goal from the runner: a clear goal with a fixed boss. It breaks the obvious assumption that the game must be a walk, but it risks feeling like a fight, which the brief does not want for these players.

Ruled out: tactics (Tactics needs a mouse click on each square and moving guards on a beat, which asks for precise hand control and quick planning that the creator said some residents cannot manage.)

## Pick

**Garden Path Walk.** The creator asked for a gentle path to a glowing doorway with a happy ending everyone can clap for, and the runner is the only genre that builds that walk. The garden-walk runner is the calmest fit for residents with shaky hands and memory loss, with no timer and very few hazards.

Said to the creator: The game will be a walk through a garden rather than a battle or puzzle, because that is the only design that fits a gentle path to a glowing door. Playing on the PC uses the arrow keys as you asked; residents who cannot press keys can still watch while the carer guides them. There will be no timer at all, so nothing ends the game on the player.

## Prototype decisions

# Garden Path Walk: prototype

## 1. Look
- Soft morning light, warm and pale, like a garden in early sun.
- Ground: a wide gravel or grass path, curving gently, with clear sightlines so the next checkpoint is always visible.
- Scenery: roses, a fountain, benches, and a slow turning windmill in the distance.
- The portal: a glowing doorway at the end of the path, warm gold, easy to see from far away.
- Palette: greens, soft pinks, cream, and gold. No neon, no night, no dark corners.

## 2. Story beats
- Intro card (invitation): "Take a slow walk through the garden."
- Checkpoint labels are gentle lines of scenery, each shown about 2 s on arrival:
  1. "Smell the roses"
  2. "Hear the fountain"
  3. "Rest by the bench"
  4. "Watch the windmill turn"
  5. "Feel the warm sun on the path"
  6. "Step through the glowing doorway"
- The labels describe what is around the player and only use arrival-style verbs (see, hear, rest, feel), so nothing asks for an action the player cannot take.

## 3. Flow, with times
- 0:00 Intro card, the player starts when ready. No countdown.
- Act 1 (first half, about 0 to 40 s): open, easy path with checkpoints 1 to 3 and no hazards.
- Act 2 (middle): one or two red rings placed well off the main line, with a clear way around. Hitting one only sends the player back to the last checkpoint with a soft, gentle message, never a failure screen.
- Rest stretch: a long calm section with a view and no hazards, so the player can slow down and look around.
- Final stretch: checkpoints up to the portal, still no hazards near the line.
- Portal: the room claps. Total clean walk about 25 to 35 s at 2.4 m/s over a short course. Nothing ends the run on a clock, so a tea break simply pauses the game.

## 4. Rules the player reads
- "Walk the path with the arrow keys."
- "Go around the red rings."
- "Reach the glowing doorway to finish."
- No jumping, climbing, or fighting. Keys only move the player forward, back, and turn.

## 5. Scoring
- +100 per checkpoint reached, shown as the score.
- -25 per red-ring step. The engine applies this as a small gentle score change, not a penalty screen.
- +300 plus a time bonus at the portal. The score is shown only as a warm number, never as a loss.
- No leaderboard pressure is shown during this solo walk.

## 6. What happens at the end
- The glowing doorway lights up and a short tone plays.
- The room is invited to clap.
- The final card reads: "The garden is lovely today." Then the game can be replayed at any time.

## 7. Playtest questions
- Do players walk slower in the second half than the first?
- Do they stop to look at the scenery and turn their heads?
- Ask once after: "On a scale of 1 to 5, how calm do you feel now compared to before?"
- If anyone hurries to the portal, check whether the red rings or the score are pushing them, and soften them.

## Plan numbers
- Checkpoints: 6 (the portal is the final stop after the checkpoints).
- Hazards: 2 red rings, placed off the main line.
- No time limit. No turn limit. Solo, one player at a time.

Said to the creator: This is a walking garden path with keyboard movement, as you asked: the player walks between checkpoints in order and steps around red rings, with no jumping, climbing, or fighting. There is no timer anywhere, so nothing ends a visit. The game shows the score as warm numbers and never as a loss. The red rings only send the player back a short way, with a gentle message. Each checkpoint label names something to see or feel, so your carer can read them aloud as the walk goes.

## Build plan

1. Genre: runner, PC with keyboard, solo, 1 player at a time.
2. Route: 6 checkpoints in story order, labels: "Smell the roses", "Hear the fountain", "Rest by the bench", "Watch the windmill turn", "Feel the warm sun on the path", "Step through the glowing doorway" is NOT a checkpoint; the portal is the final stop after checkpoint 6.
3. Spacing: 2.5 to 9 m between each stop, including start to checkpoint 1 and checkpoint 6 to portal; choose a wide gentle loop-like curve with long sightlines so the next stop is always visible; keep total route under 99 m.
4. Hazards: exactly 2 red rings, about 0.8 m radius, placed well off the main line with a clear way around, both in Act 2 (middle section), none in Act 1 or the final stretch.
5. Rest stretch: no hazards between checkpoints 3 and 4 with a long view.
6. Lighting: soft morning preset; palette greens, soft pinks, cream, gold; no neon, night or dark corners.
7. Scenery: roses, fountain, benches, slow turning windmill in the distance (animated loop, not triggered).
8. Portal: warm gold glowing doorway at route end, visible from afar.
9. Intro card: "Take a slow walk through the garden." Player starts when ready, no countdown.
10. Rules shown to player (3 lines): "Walk the path with the arrow keys." "Go around the red rings." "Reach the glowing doorway to finish."
11. Hazard hit: send player back to last checkpoint with a soft gentle message, no failure screen.
12. Scoring: +100 per checkpoint, -25 per red-ring step shown as a small gentle change, +300 plus time bonus at portal; show score only as a warm number; no leaderboard shown.
13. Time limit: none, time_limit_s null. Turn limit: null. Pausing for a tea break simply pauses the game.
14. Finish: portal lights up, short tone plays, room invited to clap, final card "The garden is lovely today." Replay available any time.
15. Controls: arrow keys move forward, back and turn only; no jump, climb, fight or sprint.
16. Plan values: units 6, hazards 2, time_limit_s null, turn_limit_s null, players_at_once 1.
17. Audio: short built-in tones only, no music or voice; do not design around sound.
18. Playtest hooks: log whether players slow in the second half, whether they turn to look at scenery, and the single 1 to 5 calm question after the walk.

Said to the creator: The walk is set up as a solo PC runner with 6 checkpoints, 2 gentle red rings placed off the main line, no time limit, and a warm morning look ending at a glowing gold doorway. The player walks and turns with the arrow keys only, since the game cannot offer jumping or fighting, and the score is shown as a warm number that never reads as a loss. Audio is only short built-in tones, so the clap invitation is a card on screen rather than a sound cue.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose a runner with a garden-walk route and labels that point at scenery: gn-runner-calm-tour; Set no time limit, 0-2 hazards far from the line, soft morning lighting, and a loop back near the start: th-mda-submission; Second option uses the carer to call labels aloud, sharing the moment with watchers: th-mda-fellowship; Excluded tactics because mouse clicks and a moving-guard beat are hard for slow hands: gn-tactics-hard-without-fast-beat; Kept the runner's hazards to a minimum so being sent back feels gentle: th-walk-in-casual-play-needs-instant; Battle option uses only grunts with no beasts or rain, and a fixed boss ending: th-mda-submission; Noted the seated PC version so players who cannot walk can still take part: sp-seated-alternative; Set time limit to null and kept the boss and enemy counts within engine limits: none

**Prototype:** Garden walk as a runner with keyboard movement and 6 checkpoints: gn-runner-calm-tour; Gentle invitation labels about scenery (see, hear, rest, feel): pu-calm-tour-route; Labels use arrival verbs only, no hand or speech verbs: st-label-safe-verbs; Soft morning light and warm garden palette: pu-calm-tour-route; Intro card invites rather than commands; no countdown or danger words: st-feel-submission-words; Red rings placed off the main line, 2 in total: gn-runner-calm-tour; Rest stretch with a view and no hazards mid-session: pt-flow-runner-8min; Playtest by timing each half and a 1 to 5 calm rating: pu-measure-calm; Score shown as warm numbers, no leaderboard pressure in solo play: none; Checkpoint count and hazard count set to 6 and 2 within engine limits: none

**Build:** Runner genre on PC with keyboard, solo: gn-runner-pc; Labels use arrival verbs (smell, hear, rest, watch, feel, step through) and none need hands or speech: st-label-safe-verbs; Calm wide route with long sightlines, garden scenery, morning lighting, invitation-style labels: pu-calm-tour-route; 0-2 gentle hazards, no time limit, scenery labels for a senior audience: gn-runner-calm-tour; Three short rules that match the real score (+100, -25, +300 with bonus): gn-runner-scoring; Checkpoint count of 6 as the collection of story stops in fixed order, score +100 each: cs-inventory-wish; Spacing 2.5 to 9 m, hazards 0.8 m radius, route under 99 m, time_limit null: none; Controls limited to forward, back, turn; no jump, climb or fight: none
