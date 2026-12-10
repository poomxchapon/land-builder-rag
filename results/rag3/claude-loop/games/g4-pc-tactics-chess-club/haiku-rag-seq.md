## Options

### 1. Knight's Gauntlet
- **Genre:** tactics
- **Pitch:** Five 6 x 8 boards that rise from a rook to a queen, each a sharp puzzle of ordered captures, with guards sweeping on a beat. Members argue over the best line on the projector.
- **Core loop:** Read the board, plan the capture order, move the piece, watch the guards sweep, adjust. Each hit adds 5 s; the fastest clean run tops the leaderboard.
- **Why it fits:** Settles 'hard' by making each board a real planning problem rather than a reflex test. Ordered captures and guard sweeps give members lines to argue about. The shared board suits a projector and a queue of turns. Board count follows the 30-minute session with several attempts.

### 2. Cracked Ground
- **Genre:** tactics
- **Pitch:** A slower, planning-first run: the first boards bring tables and cracked squares rather than extra guards, so the hard part is routing around the terrain instead of racing the beat.
- **Core loop:** Study the tables and cracked squares, plan a route through the targets, execute, learn the next board's terrain. Same boards for everyone, so lines can be compared.
- **Why it fits:** Settles 'hard' differently: difficulty comes from planning, not time pressure, which fits a club that wants to argue lines. Guard count stays low so no board is punished by speed alone. Still a leaderboard race by time, so the club has a score to chase.

### 3. Hunter's Corridor
- **Genre:** runner
- **Pitch:** A PC route of 4 to 10 checkpoints with hazard circles that send the player back, ending at a portal. Members take turns on the keys and race the clock.
- **Core loop:** Move along the route, dodge hazard circles, reach each checkpoint in order, finish at the portal. Score drops by 25 per hazard step.
- **Why it fits:** Offers a different kind of difficulty: reflex and route discipline rather than chess thinking. Would give the club a physical contrast, but the brief centres on arguing about lines, which a runner does not offer.

Ruled out: battle (The brief asks for a chess club puzzle that members argue over; a melee battle with one fixed boss does not invite line analysis and only one person plays at a time.)

## Pick

**Knight's Gauntlet.** Knight's Gauntlet is the only option that puts members in the chess argument the creator wants: several lines per board, guards on a beat, and a visible ranking. The turn-taking, projector and leaderboard all fit a club night of about twelve members.

Said to the creator: I picked a tactics game of five boards on the projector, rising from rook to queen, with guards on a beat of at least 3 seconds so members can talk through lines. Each attempt runs a few minutes; the clock is shown for comparison but never ends a run. Boards are the same for everyone so the club can compare solutions. Please confirm the board count and guard pacing in a playtest before club night.

## Prototype decisions

# Knight's Gauntlet: tactics prototype

## Look
- Dark, classy palette: charcoal and deep wine boards, ivory and brass piece outlines, muted gold rings.
- Floor colours follow the tactics language: green rings = squares you can move to, orange numbered tiles = targets in capture order, red squares = attacked now, light orange squares = attacked after the next guard move.
- Clean, non-cartoon piece shapes, readable from the back of a club room on a projector.
- Board numbers and the running clock sit at the top edge so spectators can follow without playing.

## Story beats (one line per board, no guard pieces named)
1. Board 1, Rook: The gatehouse. The night watch is thin, so learn the colours.
2. Board 2, Rook: The archive. More targets, the watch patrols closer.
3. Board 3, Bishop: The cellar stair. Diagonal routes, first cracked floor.
4. Board 4, Bishop: The chapel. Same piece, tables block the lines and planning matters more than speed.
5. Board 5, Queen: The hall of mirrors. Open lines, guards on a tighter beat.
6. Board 6, Queen: The vault. Maximum targets and guards for the final argument.

Guard kinds and patrol paths are chosen by the engine, so the story refers only to the night watch or palace guards.

## Difficulty ramp (one demand raised per stage)
- Boards 1 to 2 raise target count (2 then 3) with 1 to 2 guards and no cracks or tables.
- Boards 3 to 4 introduce the bishop and cracked squares; guards stay at 1 to 2 so the new piece is the new demand.
- Boards 5 to 6 introduce the queen and tables; board 5 adds guards on a slower beat, board 6 holds guard count steady and adds targets for planning.
- Guards never move faster than every 1.5 s; the gentlest beat used is 3.5 s on board 1 and the tightest is 2.0 s on board 5.

## Flow (about 8 to 10 minutes per full run, room for several attempts in 30 min)
- 0:00 Rules card: colours only, no chess notation. Player at the keyboard, group watching the projector.
- 0:20 Board 1 (Rook, 2 targets, 1 guard, beat 3.5 s).
- 1:30 Board 2 (Rook, 3 targets, 2 guards, beat 3.0 s).
- 3:00 Board 3 (Bishop, 3 targets, 1 guard, 2 cracks, beat 2.5 s).
- 4:30 Board 4 (Bishop, 4 targets, 2 guards, 2 tables, 3 cracks, beat 2.5 s).
- 6:00 Board 5 (Queen, 4 targets, 3 guards, 2 tables, beat 2.0 s).
- 7:30 Board 6 (Queen, 5 targets, 3 guards, 3 tables, 2 cracks, beat 2.0 s).
- 9:00 Final clock, hits listed, leaderboard shown.

Between runs the next member takes the keyboard. Every player sees the same five boards because they are computed from the board number.

## Rules the player reads
- Green rings: where your piece can move.
- Orange numbered tiles: capture these in order.
- Red squares: a guard can take you here now. Do not end your move on red.
- Light orange squares: attacked after the next guard move. Plan around them.
- Each hit costs 5 s and is shown at the end. You have 3 hearts. Nothing cuts you off.

## Scoring and end
- Leaderboard ranks by boards cleared, then by total clock time.
- Clock counts every board, hits add 5 s each.
- At the end: boards cleared, hits taken, total time, rank.

## Decisions and who made them
- Five-to-six-board progression with piece rise rook to queen: creator's pitch, engine limit of 3 to 6 boards.
- Target and guard counts per board: prototype choice within engine ranges, following the ramp rule.
- Beat values between 2.0 and 3.5 s: prototype choice within the engine range.
- Colour-based rules with no chess notation: design rule for this audience.
- Story lines name guard roles only: engine rule.
- Shared-board projector view with clock and leaderboard: creator's pitch.

## Playtest questions
1. Do members argue about the capture order on board 2 or 4 more than on board 1?
2. Is the 2.0 s beat on board 5 readable from the back of the room?
3. Do the orange light-attacked squares get noticed before a player moves into them?
4. Does a 9-minute run leave enough time for the group to rotate turns in 30 minutes?
5. Do players feel board 6 is hard because of planning and not because of speed?
6. Do the hit penalties (5 s each) push the group to compare lines rather than rush?

Said to the creator: I built a six-board Knight's Gauntlet plan for your club night: rook boards first, then bishop, then queen, with guard counts and beats rising one demand at a time. Nothing cuts you off, the clock only compares runs, and each board is the same for every player so members can argue over the same lines. The full prototype notes, rules and playtest questions are in the prototype text above.

## Build plan

1. Genre: tactics. Platform: PC with keyboard, shown on a projector in one room. One player at the controls; the group takes turns.
2. Boards: 6 boards of 6 x 8 squares, in this order and with these settings:
   - Board 1, Rook: 2 targets, 1 guard, 0 cracks, 0 tables, guard beat 3.5 s. Story: The gatehouse. The night watch is thin, so learn the colours.
   - Board 2, Rook: 3 targets, 2 guards, 0 cracks, 0 tables, guard beat 3.0 s. Story: The archive. More targets, the watch patrols closer.
   - Board 3, Bishop: 3 targets, 1 guard, 2 cracks, 0 tables, guard beat 2.5 s. Story: The cellar stair. Diagonal routes, first cracked floor.
   - Board 4, Bishop: 4 targets, 2 guards, 2 tables, 3 cracks, guard beat 2.5 s. Story: The chapel. Same piece, tables block the lines and planning matters more than speed.
   - Board 5, Queen: 4 targets, 3 guards, 2 tables, 0 cracks, guard beat 2.0 s. Story: The hall of mirrors. Open lines, guards on a tighter beat.
   - Board 6, Queen: 5 targets, 3 guards, 3 tables, 2 cracks, guard beat 2.0 s. Story: The vault. Maximum targets and guards for the final argument.
3. Story lines name only the night watch or palace guards. Do not name guard pieces or promise patrol routes.
4. Every board is computed from its number, so all players see the same five boards and can compare lines.
5. Flow: 0:00 rules card (colours only, no chess notation). Boards then run in order. End screen at about 9:00 with final clock, hits taken, boards cleared and leaderboard.
6. Rules card text: green rings = where you can move; orange numbered tiles = capture in order; red = a guard can take you now, do not end there; light orange = attacked after the next guard move. Each hit adds 5 s. 3 hearts. Nothing cuts you off.
7. Scoring: rank by boards cleared, then total clock time (every board counts, hits add 5 s each).
8. Visual: charcoal and deep wine boards, ivory and brass outlines, muted gold rings, clean non-cartoon pieces. Board number and clock at the top edge for spectators.
9. Check against engine limits: guards 0 to 2 on board 1 and 0 to 4 elsewhere; beats between 2.0 and 3.5 s; targets 2 to 6; tables and cracks 0 to 4 each; 3 to 6 boards.
10. No time limit (time_limit_s null, turn_limit_s null). Session length about 30 min is a target for content, not a cutoff.
11. Playtest questions to check: capture-order arguments on boards 2 and 4; 2.0 s beat readable from the back of the room on board 5; orange light-attacked squares noticed before moves; 9-minute run allows turn rotation in 30 min; board 6 feels hard from planning, not speed; 5 s hit penalty encourages comparing lines.

Said to the creator: The build plan follows your Knight's Gauntlet prototype: six tactics boards from rook to queen, with the guard ramp, beats and story lines as approved. Each board is built from counts and the engine places the pieces, so the difficulty comes from planning and guard sweeps, not hand-placed traps. Every player gets the same boards, so your club can compare lines on the projector. There is no time limit; the clock is for comparison only.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 43e4153; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":6,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics with 5 boards for a 30-minute session with several attempts: gn-tactics-board-count; Leaderboard ranking by boards cleared then time, each hit adds 5 s, 3 hearts, shown on the projector: gn-tactics-race-leaderboard; Rising piece order from rook to queen, one new piece every two boards: pt-flow-tactics-8min; Keep guards low and add tables and cracked squares for planning difficulty on the second option: pt-grade-challenge-axes-apart; Same boards for every player so lines can be compared: none; Guard beat at least 3 s, within engine range 1.5 to 3.5 s: none; Tactics as a shared-screen game with spectators following the target and threatened squares: gn-turn-taking-tactics-time-trial; Ruled out battle because it does not fit a chess puzzle with line analysis: none

**Prototype:** Six boards, rook to queen progression: gn-build-tactics-around-ordered-captures-and; Target, guard, table and crack counts per board: gn-build-tactics-around-ordered-captures-and; Ramp: one demand raised per stage, guards held steady on board 6: pt-grade-challenge-axes-apart; Introduce a new piece every two boards: pt-flow-tactics-8min; Guard beats kept between 2.0 and 3.5 s: pt-flow-tactics-8min; Story lines name guard roles only, not guard pieces: gn-tactics-guard-kinds-auto; Rules named by floor colours, no chess notation: gn-tactics-colour-language; Target and threat readable on shared projector for spectators: gn-turn-taking-tactics-time-trial; Dark classy look, no text or logos in key art: cs-key-art-ui-text; Board 1 has 1 guard so colours are learned: gn-tactics-colour-language; No time limit, hits add 5 s, rank by boards then time: none; Same boards for every player via fixed board numbers: none; Only one player at the controls, group takes turns: none

**Build:** Six boards, rook to queen, with piece progression and per-board counts and beats as approved in the prototype: gn-build-tactics-around-ordered-captures-and; Guard counts ramp 1, 2, 1, 2, 3, 3 (board 1 within the 2-guard cap); board 1 uses 1 guard: gn-tactics-guard-ramp; Board progression raises one demand per stage (targets, guards, cracks, tables, piece), with a new piece every two boards: pt-flow-tactics-8min; Difficulty expressed through counts and piece choice; no exact square placement or promised solution: cs-unsolvable-board; Story lines name only night watch or palace guards; no guard pieces or patrol routes named: gn-tactics-guard-kinds-auto; Guard beats between 2.0 and 3.5 s, within engine range: none; No time limit; clock for comparison; hits add 5 s; ranking by boards cleared then time: none; Target counts 2 to 6 and tables and cracks 0 to 4 per board: none
