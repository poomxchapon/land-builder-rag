## Options

### 1. Night rooftop walk, 90 s turns, horn decides
- **Genre:** runner
- **Pitch:** A neon, rainy rooftop route of 8 checkpoints. Each player walks it in a 90 s turn while hazard circles push them back, and the horn ends the turn wherever they stand.
- **Core loop:** Walk to the next checkpoint, weave around hazard circles, cross void floor stretches that read as gaps, and keep going until the portal or the horn.
- **Why it fits:** Keeps the creator's turns, horn and 'furthest wins' feel. The walking player keeps pressure from the clock and hazards in place of jumps. Turns make it a friendly contest on one laptop.

### 2. Same rooftop, fastest walk to the portal
- **Genre:** runner
- **Pitch:** Both players walk the same 5-checkpoint rooftop course on their own copy, and the faster time to the portal wins.
- **Core loop:** Walk the route as fast as possible, avoid hazards that send you back, and reach the portal first.
- **Why it fits:** Settles the unclear word 'furthest' by turning it into a time race. No cutoff, so the clock never ends a run early, and the result is easy to rematch.

### 3. Short void-gap dash, 40 s turns
- **Genre:** runner
- **Pitch:** A shorter 40 s turn on a longer route with more void floor stretches, so the horn cuts runs mid-route.
- **Core loop:** Walk as far along the route as possible in 40 s, using void floor and hazards as the obstacles, and score checkpoints reached.
- **Why it fits:** Tests the most obvious assumption, that 90 s turns are needed for a rooftop race. It shows whether a shorter turn gives tighter pressure, though it cuts the creator's 90 s and is not the pick.

Ruled out: battle (A rooftop race to the furthest point is not a sword fight, and the battle engine has no distance score.); tactics (A rooftop race is not a chess-piece puzzle, and the tactics engine ranks boards cleared and time, not distance.)

## Pick

**Night rooftop walk, 90 s turns, horn decides.** Option 0 keeps the creator's turns, horn and 90 s, and it gives the most game for one laptop. The 90 s cutoff will not decide most runs, since the longest course takes about 41 s, so the score carries the result.

Said to the creator: The player walks. There is no jump, no climb, no sprint and no falling, on the PC or in mixed reality, so the rooftop gaps become void floor stretches to cross, with hazard circles and the clock to add pressure. Please say if a walking race is still your game. Next: 10 turns of 90 s is 900 s, the whole 15 minutes, with no room for countdown or handovers, so the evening will run longer than 15 minutes. The longest course takes about 41 s to run cleanly, so the 90 s cutoff will rarely decide a turn. You can keep 90 s, use a turn of about 40 s, or let the score decide. The score is not raw distance: it is +100 per checkpoint, -25 per hazard step, and +300 plus a time bonus at the finish. The screen will show that score, not metres. Turns are played on one computer and compared after each turn, with no online race or live leaderboard between devices. There is no music or voice, only short tones.

## Prototype decisions

# Night Rooftop Walk: prototype

## 1. Look
A neon, rainy rooftop city at night. Saturated magenta, cyan and yellow signs reflect off wet floor tiles. Bold arcade low-poly shapes, hard shadows from the neon light sources, chunky simple shapes that read from across the room and on the leaderboard screen. Prompt style: "bold arcade low-poly, saturated primary colours, hard sunny shadows, simple chunky shapes, energetic competitive mood".

## 2. Story beats
- 0:00 card: "The city lights are on. Eight rooftops to the portal."
- Checkpoint 4 (about 60% along the route): a neon sign flickers on as the player arrives, a small story line only.
- Checkpoint 6: the rain thickens, a short memory line about the rooftop.
- Portal: a neon door opens.

## 3. Flow with times (one 90 s turn)
- 0:00 intro card, 3 s.
- Checkpoints 1 to 3: open easy path, one hazard pair at checkpoint 2 to teach the circles.
- Checkpoints 4 to 6: denser hazard pairs, void floor stretch between 5 and 6 that reads as a gap to cross.
- Checkpoints 7 to 8: tight hazards and a void stretch, then the portal.
- Horn at 90 s ends the turn wherever the player stands.

Route: 8 checkpoints, 9 legs of 2.5 to 9 m each (route length about 60 m, so a clean run takes about 25 s).

## 4. Rules the player reads
- You walk. There is no jump, climb or sprint on the computer.
- Reach each checkpoint in order. Hazard circles send you back.
- Void floor stretches are gaps: you cannot stand there, so route around or accept the setback.
- The horn ends the turn at 90 s. Your distance at that moment is your score.
- Take turns on one computer, best of five turns each.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 and a time bonus when the portal is reached.
- Winner: the player with the higher score after five turns each (engine score). Creator's rule is distance at the horn; see what the engine shows below.

## 6. What happens at the end
- Portal reached: finish bonus, score and time bonus shown, leaderboard updated.
- Horn before the portal: the score reached counts and shows on the leaderboard. Last card: "You got to checkpoint N tonight. The rain will still be here next time."
- Helper walks the player out of the route if the turn ends mid-leg.

## 7. Playtest questions
- Does the void-floor gap read clearly as a gap from the laptop screen?
- Does the 90 s turn feel like enough to make the route, or does the horn cut too often?
- Do both players feel the score tracks distance, or does the hazard penalty decide too much?
- Is the key moment (checkpoint 6 and the rain) seen by a slow player before the last third?
- Does a tie on checkpoints reached feel fair with the tie-break?

## Tie-break
If two players have the same checkpoints reached at the horn, the one who reached their last checkpoint earlier in the turn wins.

Said to the creator: Your rooftop walk is planned as a 90 s turn on one computer, with 8 checkpoints and the horn ending each turn. One thing to know first: on the computer the player walks, there is no jump, climb or sprint. The gaps are void floor stretches you route around, and the pressure comes from hazard circles and the clock. If a walking race still fits your game, it is planned below.

The longest possible course here is about 41 s to run cleanly, so a 90 s turn will usually be finished and the horn will rarely decide the winner. If you want the horn to matter, a turn of about 40 s is the option, or the winner can be decided by score. The match length of about 15 min comes from five turns each plus handovers; it is not the same as the 90 s turn.

Your rule says the winner is whoever is furthest at the horn. The engine ranks by score instead: +100 per checkpoint, minus 25 per hazard step. So a player who went further can score lower. The leaderboard will show the engine score, and I suggest deciding ties by the time at the last checkpoint reached. Please tell me whether you want checkpoints reached or the score to decide the winner.

## Build plan

1. Genre: runner, PC keyboard (WASD), take turns on one computer, 2 players, best of five turns each.
2. Route: 8 checkpoints, 9 legs of 2.5 to 9 m each (about 60 m total), ending at a neon portal.
3. Hazards: 8 hazard circles (about 0.8 m radius), one pair at checkpoint 2 as the teaching pair, denser pairs at checkpoints 4 to 6, tight pairs at checkpoints 7 to 8.
4. Void floor stretches: one between checkpoints 5 and 6, one between 7 and 8; render as gaps the player cannot stand on.
5. Turn timing: turn_limit_s and time_limit_s both 90 for each player's run. Intro card 3 s, horn at 90 s ends the turn wherever the player stands.
6. Scoring (engine): +100 per checkpoint, -25 per hazard step, +300 plus time bonus at portal.
7. Ranking: winner is the higher engine score after five turns each; creator's distance-at-horn rule is noted in said_to_creator.
8. Tie-break: if checkpoints reached are equal, the player who reached their last checkpoint earlier in the turn wins.
9. Time-out ending: score reached counts and shows on leaderboard; last card reads "You got to checkpoint N tonight. The rain will still be here next time."; helper walks the player out of the route if the turn ends mid-leg.
10. Key moment: checkpoint 4 neon sign flickers on (about 60 percent along), and checkpoint 6 rain-thickening memory line, placed before the final third so slow players see it.
11. Storyboard: 0:00 card "The city lights are on. Eight rooftops to the portal."; checkpoint 4 story line; checkpoint 6 memory line; portal neon door opens.
12. Look: bold arcade low-poly, saturated magenta/cyan/yellow neon, wet reflective tiles, hard shadows, chunky shapes.
13. Controls: WASD only, mouse look, instant restart between turns; no jump, climb or sprint.
14. Audio: built-in short tones only; no music or voice.
15. Match length: about 15 minutes total including handovers and results; the 90 s limit applies to each run only.
16. Leaderboard: updated after each turn for both players; no live cross-device view.

Said to the creator: Your design is set up as a neon rooftop walk with 8 checkpoints, hazard circles, and void gaps, played in 90-second turns on one laptop, best of five each. One thing to know: the longest course here takes about 41 seconds to walk cleanly at the keyboard's speed, so a 90-second turn will usually finish the route. That means the horn will rarely decide the turn, and the 'distance at the horn' idea you chose will mostly come down to how far a player gets before finishing. I kept your 90 seconds. If you want the horn to matter more, the turn could be about 40 seconds, but that is your call and would also shorten the whole evening. The engine ranks players by their score (checkpoints at +100, hazard steps at -25, portal bonus at +300), not by pure distance, so a player who reached further can score lower if they hit more hazards. Ties on checkpoints go to whoever reached their last checkpoint earlier. Please confirm which ranking you want.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7eea187; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":8,"hazards":8,"time_limit_s":90,"turn_limit_s":90,"players_at_once":1}

**Options:** Walking player, no jump or climb, with void floor, hazards and clock as stand-ins: rv-wish-jump-climb; Three options from more than three shapes, differing on way of playing and time, with one breaking the 90 s and walking assumptions: rv-options-list-more-than-you-keep; Short symmetric rounds, each player on the same course, result compared after the turn: th-keep-versus-rounds-short-symmetric-and; Challenge and fellowship pairing for the race: th-mda-pairs-that-work; Runner score is checkpoints, hazards and finish bonus, not distance; 90 s cutoff will rarely decide: engine limit: runner score and course length; Turns on one computer, no online race or shared floor: brief play mode: take turns on one computer; Match length 900 s is the sum of all phases, so 10 turns of 90 s overflows it: brief facts: match length and turn clocks

**Prototype:** Walking player with void floor gaps and hazard circles in place of jumps: rv-wish-jump-climb; Score reached counts at time-out, kind line on last card, key moment by two thirds of the route: rv-race-not-finished; Tie-break by time at last checkpoint; winner by score or checkpoints to be chosen by creator: rv-furthest-at-cutoff; Look: bold arcade low-poly, saturated primaries, hard shadows: pt-style-arcade-bold; Checkpoint labels are story or arrival lines, no hand or speech verbs: st-label-safe-verbs; Flow of acts with a calm mid-route stretch and 8 checkpoints: pt-flow-runner-8min; Route of 8 checkpoints, 90 s turn, 5 turns each, one computer: none; Look prompt written in English with no text, logos or UI: cs-key-art-ui-text

**Build:** Genre runner on PC with WASD, 90 s turns, one laptop: sp-pc-controls; Turn timing kept at 90 s per run, match length about 15 min, not the route length: cs-time-limit-range; Route of 8 checkpoints, 9 legs, about 60 m; clean run about 25 s, longest course about 41 s, so cutoff rarely decides: Engine limits: runner on PC route and speed; Engine score ranks players; distance-at-horn conflict stated to creator: Facts of this brief: winner rule; gn-runner-scoring; Score values +100, -25, +300 with time bonus; rules limited to 3-5 lines: gn-runner-scoring; Tie-break by time of last checkpoint reached: rv-furthest-at-cutoff; Time-out ending counts score, kind last card, helper walks player out: rv-race-not-finished; Key moment at checkpoint 4 and 6, before the last third: rv-race-not-finished; Difficulty ramps from easy checkpoints 1 to 3 to tight hazards at 7 to 8: cs-pc-gamers; Audio limited to short tones; no music or voice: Engine limits: runner audio; Leaderboard updated per turn, no live cross-device view: Facts of this brief: play mode take turns on one computer
