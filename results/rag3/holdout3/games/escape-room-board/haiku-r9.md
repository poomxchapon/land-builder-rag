## Options

### 1. The Vault Sweep (tactics, timed-by-score)
- **Genre:** tactics
- **Pitch:** A PC chess-piece puzzle on 6 x 8 boards where the player moves a knight, rook or queen through a vault floor, capturing targets in order while guards sweep attacked squares on a beat. Each board is a safe-cracking step, and the group watches the shared screen.
- **Core loop:** Read the guard sweep, plan a route, capture targets in order, avoid guard lines, clear boards to reach the code.
- **Why it fits:** Settles 'puzzle' by making it a board-by-board chess tactic, and 'tense, cracking a safe while guards patrol' by making guard beats the pressure. The engine ranks by boards cleared then time, so it finishes cleanly for a leaderboard.

### 2. Alarm Corridor (runner, timed escape)
- **Genre:** runner
- **Pitch:** A walking escape down a vault corridor past laser hazard rings to a portal, with checkpoint labels counting places passed, such as 'Past the vault door' and 'The last door'.
- **Core loop:** Walk the ordered checkpoints with the keys, step out of red alarm rings, reach the portal before the alarm closes.
- **Why it fits:** Settles 'tense' as a closing threat in story words, and gives a fast race. Its course is short, so a cutoff rarely decides the result.

### 3. Guard Duel (battle, collect goal)
- **Genre:** battle
- **Pitch:** A sword chapter where grunt guards walk in and are struck up close, with a collect goal of gold keys before a fixed crowned boss.
- **Core loop:** Move with W A S D, aim with the mouse, strike approaching guards, collect keys, then defeat the boss.
- **Why it fits:** Settles 'mood' by giving a physical fight option, though the fight is melee only and the boss takes many seconds to beat.

Ruled out: custom (Not needed; the three engine genres cover the brief.)

## Pick

**The Vault Sweep (tactics, timed-by-score).** The tactics option matches the puzzle the creator described: chess-style pieces, guards stepping in time, and a code as the reward. Boards are the same for every player, so groups can compare lines on the shared screen.

Said to the creator: The leaderboard ranks tactics by boards cleared, then by total time, not by pure escape time alone, so the winner is decided by that order. Also, the game has no time limit, so the 720 s turn you asked for does not cap play; the clock simply counts up. Tell me if you want the score ranking instead.

## Prototype decisions

# The Vault Sweep: prototype plan (tactics, PC)

## Look
- Dark steel-blue vault floor, 6 x 8 squares, with brass borders and a green glow on squares that a guard can attack.
- The current target is highlighted in amber with a number badge (1, 2, 3...), so spectators on the shared screen can follow.
- Guards shown as small watchmen icons with a faint red sweep line. Threatened squares flash red just before each beat.
- Font large enough to read from across the room.

## Story beats (one line per board)
1. Board 1 (rook): "Slip past the first camera and lift the brass ingot."
2. Board 2 (rook): "The watchmen change shifts. Take the second and third bonds before they turn."
3. Board 3 (knight): "Cracks in the floor. Hop over them to reach the ledger."
4. Board 4 (knight): "Two more crates to open, and the knight's jumps are your only way through."
5. Board 5 (queen): "The vault door is near. Use the queen's reach and the tables to block the sweep."
6. Board 6 (queen): "Last lock. Capture the final gold seals and the code appears."

## Flow (about 610 s planned finish)
- 0:00 rules card (about 20 s, read aloud by host if needed).
- 0:20 boards 1-2, rook: 2 then 3 targets, 1 to 2 guards, guard beat 3.5 s on board 1, 3.0 s on board 2.
- 2:30 boards 3-4, knight: cracked squares appear (2 on board 3, 3 on board 4), 2 to 3 guards, beat 2.5 s.
- 5:00 boards 5-6, queen: 4 tables, 4 guards on board 6, beat 2.0 s on board 5 and 2.0 s on board 6 (the hardest setting inside the range is 1.5 s; this plan keeps 2.0 s so the final board is tense but solvable in time).
- About 610 s: last board should be cleared with time to spare. Final screen shows the code for the next lock, total time, and hit count.
- 720 s is the room's soft cut-off. A group still on board 6 at that point is stopped by staff.

## Rules the player reads
- You control one chess piece (knight, rook or queen) and follow its real movement.
- Capture the numbered targets in order: 1, then 2, then 3.
- Guards sweep the squares they attack on each beat. Never end a move on a red-marked square.
- Each hit that lands on a guard adds 5 s to your clock. You have 3 hearts.
- Clock counts up. There is no time limit inside the game.
- Mouse: click the piece, then click the destination square.

## Scoring and wall of fame
- Ranking: boards cleared first, then total time (including 5 s per hit).
- Groups compete on the wall of fame by total escape time, as the creator asked. The engine ranks by boards cleared then time; the wall of fame should show both, so a group that clears all six boards always beats one that clears fewer.
- Hits are listed at the end so the host can see how clean the run was.

## What happens at the end
- Solved: final screen shows the code for the next lock, total time, hits, and boards cleared.
- Failed (3 hearts lost): screen shows the board reached and a retry option for the host.
- Stopped from outside (room hits 60 minutes or staff stop play): the stopped run shows its boards cleared and clock at stop. It is not posted to the wall of fame unless the group finished board 6; staff must decide any prize with this rule in mind.

## Playtest questions
1. Does board 1 feel gentle enough for a first-time 14-year-old at the keyboard? Is one guard enough?
2. Does the knight boards (3-4) read as trickier than the rook boards, as intended?
3. Can spectators follow the amber target and red squares without playing?
4. Does the queen board 6 finish within about 4 minutes for an average group?
5. Do hints from the host arrive at minute 15 for groups still stuck on board 3 or 4?
6. Does the code reveal feel like the climax of the safe-cracking?

Said to the creator: This is a chess-piece puzzle, not a walking course: you move one piece (rook, knight, queen) across six boards while guards sweep attacked squares on a beat, which matches your brief. The engine has no time limit, so the clock counts up and the game is planned to finish about 610 s, before your 720 s cut-off and the 60-minute room end. A group still on the last board at 720 s is stopped by staff and their run is not posted to the wall of fame unless the final board is cleared; please confirm that rule for prizes. The ranking is boards cleared first, then time (with 5 s added per hit), so the wall of fame will show both values rather than only escape time.

## Build plan

1. Game: tactics, PC, one player at the keyboard-free mouse (click piece, then click destination), 1 player at once, shared screen for the group.
2. Boards: 6 boards of 6 x 8 squares, in this order: rook, rook, knight, knight, queen, queen, matching the approved prototype.
3. Board 1 (rook): 2 targets captured in order (1 then 2), 1 guard, guard beat 3.5 s, 0 tables, 0 cracked squares.
4. Board 2 (rook): 3 targets captured in order (1 then 2 then 3), 2 guards, guard beat 3.0 s, 0 tables, 0 cracked squares.
5. Board 3 (knight): 3 targets in order, 2 guards, 2 cracked squares, beat 2.5 s, 0 tables.
6. Board 4 (knight): 3 targets in order, 3 guards, 3 cracked squares, beat 2.5 s, 0 tables.
7. Board 5 (queen): 4 targets in order, 3 guards, 4 tables, 0 cracked squares, beat 2.0 s.
8. Board 6 (queen): 4 targets in order, 4 guards, 4 tables, 4 cracked squares, beat 2.0 s (hardest settings in engine range; no shorter beat used).
9. Story line shown above each board exactly as in the approved prototype, one line per board.
10. Board look: dark steel-blue floor, brass borders, green glow on guard-attacked squares, red flash just before each beat, amber current target with number badge, watchmen icons with red sweep line; large font readable across the room.
11. Rules card (about 20 s, read aloud by host if needed) states the engine's real rules: one piece moved as in chess; capture numbered targets in order; never end a move on a red square; each guard hit adds 5 s; 3 hearts; clock counts up with no time limit.
12. Clock counts every board; each hit adds 5 s; hits listed on the final screen.
13. Win: all 6 boards cleared; final screen shows the code for the next lock, total time, hits, boards cleared.
14. Loss: 3 hearts lost; screen shows board reached and a retry option for the host.
15. Wall of fame ranks by boards cleared first, then total time including hits; show both values so a 6-board clear always beats fewer.
16. Planned finish about 610 s. Last board must be cleared with time to spare; no in-engine timer ends the game.
17. Stopped from outside (room reaches 60 min or staff stop play): screen shows boards cleared and clock at stop; this run is not posted to the wall of fame unless board 6 was finished. Staff decide prizes with this rule in mind.
18. Same boards for every player (computed from board number), so groups can compare lines.
19. Hint: host gives hints at minute 15 for groups still stuck; no in-game hint button.
20. Playtest questions from the prototype stay open for the playtest: board 1 gentleness, knight boards trickier, spectator readability, board 6 finishing within about 4 minutes, hint timing, code reveal as climax.

Said to the creator: The build follows the approved prototype: six boards from rook to queen, guards ramping from 1 to 4, and beats between 2.0 and 3.5 s, all inside the engine limits. The engine has no time limit, so the 720 s cut-off is enforced by staff: a stopped run is not posted to the wall of fame unless board 6 was cleared, and the wall of fame ranks by boards cleared first, then total time including 5 s per hit, as the prototype specifies. Board 6 is kept at the 2.0 s beat from the prototype rather than the 1.5 s the engine allows, so it stays solvable within the room's time.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics over runner and battle for a chess-style puzzle: [gn-turn-taking-tactics-time-trial]; Use 4-5 boards for a 12-minute session: [gn-tactics-board-count]; Introduce one new piece every two boards and ramp guards up to the last board: [pt-flow-tactics-8min]; Frame runner as place-passing labels with alarm rings and a story time limit: [st-escape]; Offer battle with the sword, not a gun, and use a collect goal for keys: [cs-shooting-wish]; Keys as a battle collect goal with n, text, color and shape: [cs-inventory-wish]; Keep three options that differ on genre, goal and time: [rv-options-list-more-than-you-keep]; Tactics has no time limit, so 720 s is not a cutoff: none; Runner cutoff of 720 s is longer than the 41 s longest course, so it would not decide: none

**Prototype:** Six boards, one piece per pair of boards, rook then knight then queen: pt-flow-tactics-8min; Guard beats kept between 2.0 and 3.5 s; no faster beat used: gn-build-tactics-around-ordered-captures-and; Ordered numbered targets, guards and cracked squares as the pressure: gn-build-tactics-around-ordered-captures-and; Story line per board ending in the code as climax: gn-tactics-story-wrap; Amber target and red threat squares for shared-screen spectators: gn-turn-taking-tactics-time-trial; Plan ends by about 610 s with no engine time limit; stopped-run rule stated: rv-stopped-from-outside; Wall of fame shows boards cleared and time, as the engine ranks: rv-stopped-from-outside; Board difficulty set by counts and piece choice, no hand-placed squares: cs-unsolvable-board; Mouse input for PC play, not the keyboard: none; Hit adds 5 s and 3 hearts as engine rules: none

**Build:** Tactics, PC, one player, mouse controls, six boards in rook-rook-knight-knight-queen-queen order: none; Board 1 has 1 guard and a 3.5 s beat, the gentlest setting, to suit a first-time player: gn-tactics-guard-ramp; Guards ramp 1, 2, 2, 3, 3, 4 across the boards, one added every board or two, final board at 4 guards: gn-tactics-guard-ramp; Targets captured in fixed order as the collection, with the current target shown in amber with a number badge: cs-inventory-wish; Knight boards 3-4 use cracked squares so they read as trickier than rook boards: cs-unsolvable-board; Only counts, piece choice and beat used for difficulty; no exact square positions or forced solutions written: cs-unsolvable-board; Each board is a safe-cracking step with a story line, and the group watches the shared screen with readable amber and red markings: gn-turn-taking-tactics-time-trial; Engine has no time limit; plan ends by about 610 s; stopped runs are not posted unless board 6 is cleared, with the rule stated: rv-stopped-from-outside; Board 6 kept at 2.0 s beat instead of the engine's 1.5 s, to stay solvable in time: Engine limit: guard beat 1.5 to 3.5 s; Wall of fame ranks by boards cleared then total time including 5 s per hit, as the engine ranks, with both values shown: Engine limit: tactics ranking rule; Same boards for every player, computed from board number: Engine limit: tactics same boards for all players; Hints given by host at minute 15 instead of an in-game hint: none
