## Options

### 1. Quiet Steps
- **Genre:** tactics
- **Pitch:** A rook, then a bishop, then a knight walks one square at a time across a 6 x 8 board on the floor. Three boards rise in difficulty: 2, 3 then 4 targets to capture in order, with 1, 2 then 3 guards that step on a slow beat of 3.5 s, 3.2 s then 3 s.
- **Core loop:** Look at the board, plan the next square, step, watch the guards move on their beat, then step again. Capture each target in order to clear a board and move on to the next piece.
- **Why it fits:** Stepping as a chess piece with guards on a steady beat is the creator's own idea, so tactics is the native genre. Turns with one walker at a time suit a 4 x 4 m room, and the beat stays inside the 3 to 3.5 s range the floor allows.

### 2. Checkpoint Walk
- **Genre:** runner
- **Pitch:** A walk along a short labelled route of 4 chess-move stops across the floor, ending at a portal. Hazard circles on the route send the player back to the last stop. Each stop's label names a chess move.
- **Core loop:** Walk to the next labelled stop, avoiding the hazard circles, until the portal is reached. There is no clock and no branching.
- **Why it fits:** It is calm and walk-only, and it suits a 4 x 4 m floor. It treats the chess idea as scenery and labels rather than as the play, so the guards that move on a beat are missing.

### 3. Still Board
- **Genre:** tactics
- **Pitch:** One 6 x 8 board with one piece, two targets and two guards on a 3.5 s beat. A player walks it once, without a stopwatch, while the others watch from the long side and call hints.
- **Core loop:** Plan a route past the guards, capture both targets in order, and reach the end of the single board.
- **Why it fits:** It stays in tactics and keeps the guards, but with no stopwatch and fewer boards it settles the meaning of 'calm' as a board without a clock.

Ruled out: battle (The creator wants a calm game with no sense of being attacked, and battle is sword combat against enemies that walk in. That conflicts with the calm, in-control feeling and with avoiding guards.)

## Pick

**Quiet Steps.** Quiet Steps is the only option that keeps the creator's core idea: a chess piece stepping across the floor while guards move on a predictable beat. Its rising boards add variety without any countdown, and the spectators can call hints from the side. The other two either drop the guards or give up the difference between boards.

Said to the creator: Quiet Steps keeps your guards on a steady beat and uses no countdown; the clock only counts up and is never shown as a deadline. The tactics engine builds its own leaderboard by boards cleared and time, so it cannot be turned off here: the group will not see a public ranking if you remove it from the screens and the group's own view, but the engine still records it, and this needs your agreement before building. The 6 x 8 board on a 4 x 4 m floor will have small squares, so please confirm the group is happy with that size.

## Prototype decisions

# Quiet Steps: prototype (tactics, solo, Quest mixed reality)

## Look
- The 6 x 8 board is laid on the soft floor of the 4 x 4 m quiet room. Each square is the smaller of 1 m, width/6 and depth/8, never below 0.5 m. A 4 x 4 m floor gives squares of about 0.5 m, which is hard to stand on clearly, so the board is shrunk to fit as much of the floor as is safe, with the 8-square side along the longer wall. The player should be told that some squares may be small.
- Palette: soft, low-contrast tones for light and dark squares, with the guard squares marked by a calm, muted tint. No flashing, no sudden colour change.
- The player sees the real room throughout; only the floor is changed.
- Piece: a single chess piece (rook, then bishop, then knight), shown clearly so it reads as the piece on the board.

## Story beats (3 boards, each with a short line)
1. Rook board: "The rook walks the straight halls of the palace." Two targets, captured in order, with one night watch.
2. Bishop board: "The bishop keeps to its diagonals past the palace gardens." Three targets, two night watch guards.
3. Knight board: "The knight leaps around the palace walls." Four targets, three palace guards.
- Guards are described only by role (night watch, palace guards). The engine chooses their pieces and paths.

## Flow (about 8 minutes)
- 0:00 Rules card: how the piece moves, that you step one square at a time, and that guards move on a steady beat.
- 0:20 Board 1 (rook): 2 targets, 1 guard, beat 3.5 s.
- 2:30 Board 2 (bishop): 3 targets, 2 guards, beat 3.2 s.
- 5:00 Board 3 (knight): 4 targets, 3 guards, beat 3 s.
- Ends with a calm close, not a countdown.

## Rules the player reads
- Step onto a square for about a third of a second to move. Plan your next square.
- Capture each target in order to clear a board and move to the next piece.
- Do not finish a move on a square a guard can attack.
- Guards move every 3 to 3.5 s. You will always see the beat before you move.
- You have 3 hearts. Stepping on an attacked square costs a heart and sends you back to your last safe square.
- Nothing counts down and nothing ends suddenly.

## Scoring
- The engine counts boards cleared, then time, with 5 s added per hit, silently. Nothing on screen shows points, scores, bonuses, rankings or a leaderboard.
- The player sees only the boards they have cleared and the calm end card.

## What happens at the end
- After the last target of board 3, a calm end card shows the boards cleared and a gentle message. The player can stay on the card as long as they like, and nothing ends the session on its own.
- Others may watch on a tablet if they choose. No public ranking is shown.

## Playtest questions
- Do the 3 to 3.5 s beats feel predictable enough to plan with?
- Is the rook board clear enough to start without reading a manual?
- Does the small square size on a 4 x 4 m floor still feel safe to stand on?
- Do players feel in control, calm and quietly proud at the end?
- Does any player want a harder board, and is the 3 s beat on the last board enough challenge?
- Do turns between eight players feel fair and unhurried?

Said to the creator: This is a solo, turn-based tactics game, not a race: one player walks at a time, and nothing counts down. Your room is 4 x 4 m, so the 6 x 8 board will have squares near 0.5 m, which is small to stand on; I have kept the squares as large as the floor safely allows and placed the 8-square side along the longer wall. The engine ranks boards cleared then time, but nothing on screen shows points or a ranking, and the game does not end by itself. Your brief also left open whether play can be stopped from outside: I assumed it cannot, so the session only ends when the player chooses. Please confirm that assumption.

## Build plan

1. Genre: tactics, solo, one walking player, Quest mixed reality.
2. Floor: 4 x 4 m quiet room. Board 6 x 8 squares, squares sized as min(1 m, width/6, depth/8) with a 0.5 m floor per square; expect squares near 0.5 m. Lay the 8-square side along the longer wall. Show a safety notice that some squares are small.
3. Requirement check: tactics in MR needs at least 3 x 3 m of floor; the 4 x 4 m room meets it.
4. Boards: 3 boards in order, rook, bishop, knight, each on a 6 x 8 board.
5. Board 1 (rook): 2 targets captured in order, 1 guard, guard beat 3.5 s, 0 tables, 0 cracked squares.
6. Board 2 (bishop): 3 targets captured in order, 2 guards, guard beat 3.2 s, 0 to 1 tables, 0 cracked squares.
7. Board 3 (knight): 4 targets captured in order, 3 guards, guard beat 3.0 s, 0 to 1 tables, 0 to 1 cracked squares; keep the beat at 3 s, do not shorten it.
8. Difficulty comes from guard count, target count and piece, not from beat speed. Every guard beat stays within 3.0 to 3.5 s.
9. Stepping: a step takes about 1/3 s to register; a move is completed by stepping onto a square; guards attacking a square cost a heart and return the player to the last safe square.
10. Hearts: 3, shown as a calm icon count; no countdown anywhere.
11. Beat display: show the guard beat as a soft pulse, and show the attacked squares before the player must move.
12. Scoring: boards cleared, then total time with 5 s added per hit; computed silently. No score, points, bonus, ranking or leaderboard appears in goal, rules, HUD or story text.
13. Player sees: boards cleared, current board line, hearts, and the calm end card.
14. Rules card at 0:00: how the piece moves, one square per step, guards move on a steady beat, nothing counts down.
15. Story lines: rook 'The rook walks the straight halls of the palace.' bishop 'The bishop keeps to its diagonals past the palace gardens.' knight 'The knight leaps around the palace walls.' Guards described only as night watch or palace guards.
16. Flow: rules card 0:00, board 1 at 0:20, board 2 at about 2:30, board 3 at about 5:00, calm end card after the last target.
17. End card: boards cleared and a gentle message; stays until the player chooses to leave; no timeout, no auto-close.
18. Stop behaviour: no time limit and no turn cutoff in the engine; the session ends only when the player or a friend leaves. Assumed; see said_to_creator.
19. Turns: one player at a time, the same boards for all players so lines can be compared, hits shown at end card only if the creator wants them; spectators on tablet optional; no public ranking view.
20. Playtest hooks: log beat-feel answers, rook clarity, small-square safety, end-card feeling, and whether anyone asks for a harder board.

Said to the creator: This is a tactics game where one chess piece steps across a board on the floor and avoids guards on a steady beat, as you asked. Each board is 6 x 8 squares, but on your 4 x 4 m floor the squares will be about 0.5 m, so some will be small. Nothing counts down. The engine also keeps a silent time-and-hits count per board, but nothing shows points or a ranking, and no public ranking is shown, as you asked. The engine has no time limit and no turn cutoff, so I have assumed play ends only when the player or a friend leaves; if you want a gentle cutoff or a fixed end, tell me.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics as the genre, with guards on a predictable beat: cs-recognize-native-chess-fit; One walking player at a time with turns, not a simultaneous race: cs-race-small-room; Spectators on the long side calling hints, leaderboard kept off the floor: gn-tactics-spectators; Guard beat of 3 to 3.5 s on each board: engine limit: tactics guard beat 3 to 3.5 s on the MR floor; Indoor room lighting left at the default: un-default-lighting

**Prototype:** Tactics genre chosen for the chess-piece stepping loop: cs-recognize-native-chess-fit; Three boards with rising targets, guards and piece (rook, bishop, knight): gn-build-tactics-around-ordered-captures-and; Guards described by role only, not by piece: gn-tactics-guard-kinds-auto; Square size fitted to floor, shrunk to about 0.5 m, with 8-square side on longer wall: gn-tactics-mr-square-size; Beat kept at 3 to 3.5 s, lowered only through guards and targets on the last board: rv-tactics-beat-is-thinking-time; Introduce one new piece per board with a short flow: pt-flow-tactics-5min; Key art not produced here; visual described as one real frame: cs-key-art-ui-text; Ending assumed not stoppable from outside; flagged to creator: none

**Build:** Calm game: silent scoring, nothing shown as score, rank or leaderboard: none; Tactics chosen as native genre with ordered captures and attacked-square avoidance: [cs-recognize-native-chess-fit]; Guard counts 1, 2, 3 across boards, within the ramp: [gn-tactics-guard-ramp]; Board 1 at 1 guard, learnable before harder boards: [gn-tactics-guard-ramp]; Guard beats 3.5, 3.2, 3.0 s, all within the MR floor: [cs-guard-beat-fast-mr]; Difficulty raised by guards, targets and piece, beat kept at 3 s or more: [rv-tactics-beat-is-thinking-time]; Ordered captures, safe-square rule, story line per board: [gn-build-tactics-around-ordered-captures-and]; Floor sized 6 x 8 squares at about 0.5 m each; 3 x 3 m minimum met: none; No time limit and no turn cutoff; end is player-led, assumed: none
