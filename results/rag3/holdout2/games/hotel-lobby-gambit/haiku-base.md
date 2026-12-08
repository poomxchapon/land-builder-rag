## Options

### 1. Lobby Heist: Tactics Relay
- **Genre:** tactics
- **Pitch:** Guests move a chess piece across 6 x 8 boards laid out as lobby tiles, dodging guards that step on a slow beat, and capture targets in order.
- **Core loop:** Read the board, pick the route for the piece, capture targets in order while avoiding guards that move every 3.5 s, then clear the next board with a new piece.
- **Why it fits:** Fits the chessboard-tiled floor and the 'chess piece across boards' pitch. Solo, one walker at a time. The clock counts every board with a 5 s penalty per hit, so the finish is a time to compare on the weekly leaderboard by boards cleared. Settles 'how a winner is decided' by using the creator's fewest-moves idea as the leaderboard basis where the engine allows it.

### 2. Guard Patrol Runner
- **Genre:** runner
- **Pitch:** Guests walk a short route of checkpoints across the marble floor, avoiding hazard circles that send them back, ending at a portal.
- **Core loop:** Walk to each checkpoint in order, step around hazard circles, reach the portal.
- **Why it fits:** Fits the 4 x 6 m free floor and a clear finish. Works without a boards-cleared rule, but a runner has no move count, so it does not match the creator's fewest-moves wish as closely as tactics. Settles 'elegant and witty' through checkpoint labels only.

### 3. Vault Battle
- **Genre:** battle
- **Pitch:** Guests fight through chapters of guards to reach a crowned boss, using sword combos in a 4 x 6 m arena.
- **Core loop:** undefined
- **Why it fits:** Fits the floor size for a beast and the boss. Breaks the assumption that the game is a puzzle: it is a melee game, which is the least like a spy film of chess and the weakest fit for elegant and witty, and it has no move count for the leaderboard.

Ruled out: battle (Melee combat does not fit the elegant spy-film tone or the chess-piece idea the creator described; kept only as a test option.)

## Pick

**Lobby Heist: Tactics Relay.** Tactics matches the chessboard floor, the chess-piece pitch, a solo walker and the 10-minute target, and it can rank players on the leaderboard. The runner option is the fallback; the battle option tests the assumption that this is a puzzle and is not picked.

Said to the creator: The leaderboard in the engine ranks by boards cleared, then by time, not by fewest moves, so the rule shown on the lobby screen will say that. Guards move every 3 to 3.5 s on this floor, so the puzzle pace is set by that limit.

## Prototype decisions

# Lobby Heist: Tactics Relay: Prototype

## 1. Look
- Mixed reality on the Quest, at the concierge desk. The real marble lobby stays visible; only the floor is changed into the chessboard overlay.
- Floor area about 4 x 6 m, so each square is 0.75 m (6 m / 8 squares is 0.75 m; 4 m / 6 squares is about 0.67 m, so the smaller size, 0.67 m, is used). Run the 8-square side along the longer 6 m wall.
- Palette: warm marble cream for light squares, deep bronze-brown for dark squares. Green rings for legal moves, red squares for attacked now, light orange squares for attacked after the next guard move, orange numbered pieces for targets.
- Mood: elegant, witty, spy-film. Gold trim on the target markers, dark suited silhouettes for guards.
- Key art prompt (for the picture maker, English only): "Seen through a mixed-reality headset in a luxury hotel lobby with marble floor; the floor shows a 6 by 8 chessboard pattern in cream and bronze, a single glowing chess piece stands on one square, faint green move rings, numbered gold markers on distant squares, dark-suited guard figures in the background, real lobby furniture and warm light visible, elegant spy-film mood. No text, logos or interface."

## 2. Story beats (heist, one line per board)
The thief sneaks through the hotel lobby and takes the stones before the night watch turns.
- Board 1 (bishop, 2 targets, 1 guard): "Slip along the chapel diagonals and lift the first two stones."
- Board 2 (rook, 3 targets, 1 guard): "Charge down the long hall before the watch turns."
- Board 3 (knight, 3 targets, 2 guards, 1 table, 1 cracked square): "Leap the garden hedges and take three stones."
- Board 4 (rook, 4 targets, 2 guards, 2 tables, 2 cracked squares): "The vault corridor. Take four stones while the watch circles back."
- Board 5 (queen, 5 targets, 3 guards, 3 tables, 3 cracked squares): "The ballroom. Five stones on display, and the watch is everywhere."
- Board 6 (queen, 6 targets, 4 guards, 4 tables, 4 cracked squares): "The duke's study. Take the last stone under his nose and walk out clean."

Guards are described only by story role ("the night watch"), never by piece. Code chooses their kinds and paths.

## 3. Flow (about 8 to 10 minutes, one walker at a time)
- 0:00 Rules card shown at the desk in colours, not chess terms.
- 0:20 Board 1: bishop, few guards, learn the colours.
- 1:45 Board 2: rook, longer lines.
- 3:15 Board 3: knight, first tables and cracked squares.
- 5:00 Board 4: rook again with more guards and cracks.
- 6:30 Board 5: queen, three guards, the top of the ranges begins.
- 8:00 Board 6: queen, the hardest board: most guards, targets, tables and cracks.
- Each board adds one new feature, so every stage asks for something the one before did not.
- Guards move every 3.5 s on boards 1 to 2 and every 3 s on boards 5 to 6 for the hardest final push. Guard beat never goes outside 3 to 3.5 s.
- The run ends after board 6 is cleared or when the clock reaches about 10 min. A soft close: the concierge announces the result as the player finishes.

## 4. Rules the player reads
- Green rings: where your piece can move this turn.
- Orange numbered markers: capture them in order, 1 then 2 then the next.
- Red squares: a guard can take you here right now. Do not stop on them.
- Light orange squares: attacked after the next guard move. Plan around them.
- Cracked squares: they break if you stand on them too long.
- Tables: they block your line of movement.
- You have 3 hearts. A hit costs a heart and adds 5 s to your clock.
- Click a square to move on PC; on the headset, stand on a green square for about a third of a second.

## 5. Scoring
- Ranking is boards cleared first, then total time. Each hit adds 5 s.
- The final screen shows boards cleared, total time, and the number of hits.
- Weekly leaderboard shown on the lobby screen with first name and initial only.

## 6. Ending
- Full clear: a short spy-film line ("The stones are yours. Enjoy your evening.") and the cocktail voucher prompt at the desk.
- Time runs out before a full clear: a witty fail line, the best board reached, and an invitation to try again.
- Leaving early is allowed at any time; the run is recorded with the boards cleared so far.

## 7. Playtest questions
- Can a guest read the colours on board 1 within 30 seconds without help from the concierge?
- Does the 0.67 m square feel large enough to stand on clearly?
- Is the 10 min ending reached gracefully, or does the lobby get interrupted?
- Do couples feel the game is shared and fun, or does one person take over?
- Is the "attacked next" warning understood without chess terms?
- Does the leaderboard feel fair across the same boards?

## Notes on the brief
- The brief said a fixed 10-minute length; the tactics engine has no time limit, so the run is counted on a clock and the concierge ends it around 10 minutes.
- The creator asked for "fewest moves"; the engine ranks by boards cleared, then by time with 5 s per hit. The leaderboard uses that engine rule.

Said to the creator: The game is a tactics board, not a walking course: one chess piece crosses six boards on the lobby floor while guards step on a slow beat, and guests who clear them get a cocktail voucher. The engine has no time limit, so the run is counted on a clock and the concierge closes it near 10 minutes. The leaderboard ranks by boards cleared, then by time with 5 s added per hit, instead of by fewest moves, because that is what the engine can measure.

## Build plan

1. Genre: tactics. Players: 1 at a time, solo. Device: Quest mixed reality at the concierge desk; PC with mouse is a secondary mode.
2. Boards: 6 boards of 6 x 8 squares, laid over the marble lobby floor. Floor is about 4 x 6 m: run the 8-square side along the 6 m wall; square size 0.67 m. Tactics needs at least 3 x 3 m, which is met.
3. Board 1: bishop; 2 targets; 1 guard; guard beat 3.5 s; 0 tables; 0 cracked squares.
4. Board 2: rook; 3 targets; 1 guard; guard beat 3.5 s; 0 tables; 0 cracked squares.
5. Board 3: knight; 3 targets; 2 guards; guard beat 3.5 s; 1 table; 1 cracked square.
6. Board 4: rook; 4 targets; 2 guards; guard beat 3.25 s; 2 tables; 2 cracked squares.
7. Board 5: queen; 5 targets; 3 guards; guard beat 3 s; 3 tables; 3 cracked squares.
8. Board 6: queen; 6 targets; 4 guards; guard beat 3 s; 4 tables; 4 cracked squares.
9. Guard counts ramp 1, 1, 2, 2, 3, 4. Board 1 has 1 guard (at most 2 allowed). No board uses 3 or more guards on board 1.
10. Guard kinds and patrol paths are chosen by the engine; guards are described only as "the night watch" in story text and on the rules card.
11. Guard beat is always within 3 to 3.5 s; no beat under 3 s.
12. Targets are numbered orange markers, captured in order 1, 2, 3 and so on. Each target is captured in order; a wrong order does not count.
13. Hearts: 3. A guard hit costs one heart and adds 5 s to the clock.
14. Clock: counts across all boards. No time limit; play is not cut off by the clock. Typical run about 600 s, used as a pacing target only; the concierge closes the session around 10 min.
15. Ranking for the weekly leaderboard: boards cleared first, then total time including hit penalties. Leaderboard shows first name and last initial only, on the lobby screen.
16. Final screen shows boards cleared, total time and number of hits.
17. Full clear shows the line "The stones are yours. Enjoy your evening." and the cocktail voucher prompt at the desk. Partial run shows a witty fail line, best board reached, and an invitation to try again. Leaving early records boards cleared so far.
18. Rules card, shown at 0:00 in colours not chess terms: green rings for legal moves; orange numbered markers for targets to take in order; red squares for attacked now; light orange squares for attacked after the next guard move; cracked squares break if stood on too long; tables block lines; 3 hearts; hit costs a heart and 5 s. On the headset, stand on a green square for about a third of a second to move.
19. Story lines per board follow the approved prototype (heist, one line each), with the last board line as the climax.
20. Palette: marble cream for light squares, bronze-brown for dark squares, gold trim on targets, dark suited silhouettes for guards. No chess terms on the player-facing card.
21. Playtest hooks to log: colour reading within 30 s on board 1; square size comfort; whether the 10 min close is graceful; whether one player dominates; whether the attacked-next warning is understood; leaderboard fairness on identical boards.

Said to the creator: This is a solo tactics game: you walk one chess piece across six boards laid over the lobby floor, dodging the night watch on a slow beat and taking numbered stones in order. Because tactics has no time limit, the run is counted on a clock and ends around 10 minutes with a soft close from the concierge. The weekly leaderboard ranks by boards cleared and then by total time (each hit adds 5 s), not by fewest moves as you asked; the lobby screen will show that ranking and first name with last initial only. Guards are described only by story role, and the engine chooses their pieces and paths.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":10,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Choose tactics as the genre because the floor is chessboard-tiled and the pitch is a chess piece: cs-chess-club; Guard beat kept between 3 and 3.5 s for the MR floor: pt-flow-tactics-8min; Leaderboard ranks by boards cleared then time, not fewest moves: none; Solo play, one walker at a time: none; Runner kept as fallback option with checkpoints inside the 4 x 6 m floor: cs-npc-dialogue-wish; Battle option sized for 4 x 6 m floor with a beast allowed: gn-battle-mr-space-min; Lighting not chosen here; indoor steady light in lobby: sp-light-preset-by-venue

**Prototype:** Tactics with a piece crossing 6 boards, targets captured in order, safe squares: gn-build-tactics-around-ordered-captures-and; Square size 0.67 m on a 4 x 6 m floor, longer side along the 6 m wall: gn-tactics-mr-square-size; Guards described by story role only, engine picks pieces: gn-tactics-guard-kinds-auto; Floor colours (green move, red danger, light orange next, orange targets) and rules in colours: gn-tactics-colour-language; Heist story wrap with one line per board: gn-tactics-story-wrap; Key art prompt in English, one frame, no text or UI: cs-key-art-ui-text; Introduce one new feature per board, pieces rising from bishop to queen: pt-flow-tactics-8min; Heist lines and board counts modelled on a worked example, numbers taken from engine limits: st-example-tactics; Guard beat 3 to 3.5 s only, harder via counts on the last board: none; Solo, one walker at a time, 3 hearts, clock counts all boards: none; Clock-based end near 10 min, since the engine has no time limit: none; Leaderboard ranked by boards cleared then time, replacing fewest moves: none

**Build:** Guard counts ramp 1, 1, 2, 2, 3, 4 with board 1 at 1 guard: gn-tactics-guard-ramp; Guard beat 3.5 s on boards 1-3, 3.25 s on board 4, 3 s on boards 5-6; never under 3 s: cs-guard-beat-fast-mr; Ordered captures, safe squares and per-board tables and cracks building progression: gn-build-tactics-around-ordered-captures-and; Guards described by story role only; engine picks kinds and paths: gn-tactics-guard-kinds-auto; Heist story line per board with last board as climax: gn-tactics-story-wrap; Mixed-reality floor sizing: 8-square side on the 6 m wall, 0.67 m squares, at least 3 x 3 m met: none; Leaderboard ranks by boards cleared then time with 5 s per hit, replacing fewest moves: Engine limits (tactics ranking rule); No time limit; about 10 min is a pacing target with concierge close: Facts of this brief (no time limit); Each board adds one new feature (bishop, rook, knight, tables, cracks, queen): none
