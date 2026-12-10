## Options

### 1. Croissant Chess Walk
- **Genre:** tactics
- **Pitch:** Solo puzzle on 6 x 8 boards: your croissant piece must capture targets in order while guards sweep attacked squares on a slow beat. Every player gets the same boards, so scores are comparable.
- **Core loop:** Read the threatened squares, plan a route through the targets, click to move, clear the board, then face a harder board with more targets and tables.
- **Why it fits:** Settles 'chess pieces around a board' and 'brainy but cosy': tactics is the only genre that is a chess-style puzzle. The same boards per number let regulars compare results on the weekly leaderboard, which the creator needs. Guards held at 3.5 s keep it calm for the 30-70 crowd while the board grows harder by planning, not speed. Clear-the-board time gives a leaderboard ranking by boards cleared, then time.

### 2. Bakery Route Runner
- **Genre:** runner
- **Pitch:** Walk a short course of checkpoints labelled with pastry facts, avoiding hazard circles, to reach the portal.
- **Core loop:** Walk to each checkpoint in order, avoid hazards that send you back, collect points, reach the portal.
- **Why it fits:** Settles 'dodge guards' by making hazards simple. It is cosy and easy to pick up, but it is not chess and has little planning, so it misses the 'clever' feeling the creator wants.

### 3. Pastry Sword Trial
- **Genre:** battle
- **Pitch:** Chapters of pastry-themed fights ending in a crowned boss, scored on kills and speed.
- **Core loop:** Clear enemies with the sword in chapters, then fight the boss.
- **Why it fits:** Settles 'fun' but it is not chess or puzzle-like and fights are not calm for a coffee break, so it is a weaker fit.

Ruled out: battle (Not a chess-piece puzzle and a sword fight is less cosy for a coffee break; the creator's wish for clever chess play is not met by it.)

## Pick

**Croissant Chess Walk.** Tactics is the only shape that matches the chess pieces, the clever-and-cosy feeling and a fair weekly score. Mouse play on PC suits the counter setup. Guards stay at 3.5 s on every board, and difficulty rises through more targets and tables, so the board stays a real puzzle.

Said to the creator: I'm picking the chess-piece puzzle (tactics) because it matches your chess idea and the clever, cosy feel. Each player's copy uses the same boards, so the leaderboard can rank boards cleared, then time. The game has no countdown, but the leaderboard ranks by boards cleared and then by clock time, not by a single finish time. Guards move on a gentle beat so the puzzle stays calm. Croissants as the piece are possible in the theme; the board and guards are fixed by the engine.

## Prototype decisions

# Croissant Chess Walk: Prototype Plan

## 1. Look
- Warm bakery palette: cream board squares, toasted-brown alternates, a soft butter-yellow highlight for the current target, and a muted red wash on threatened squares.
- The player piece is a croissant. Guards are drawn as simple chess pieces in dark wood tones so they read clearly against the board.
- Targets are small pastries (a pain au chocolat, a bun, a roll). Tables are drawn as small round café tables with seated cartoon regulars who cheer on capture.
- Readable from across a counter: large squares, high contrast, no tiny text.

## 2. Story beats
- Board 1, "Morning Rush": a quiet first tray of the day. Learn how the croissant moves and in what order to collect the pastries. No guards.
- Board 2, "The Night Watch": the bakery's night watch walks the aisles. Avoid their lines while you collect.
- Board 3, "Cracked Tiles": the old floor has loose tiles. Some squares are cracked and need care.
- Board 4, "Café Corner": regulars sit at tables that block the sightlines. Use them as cover.
- Board 5, "Busy Saturday": more targets, more watchers, the hardest run of the day.
- Board 6, "Last Tray": the final board, the most targets and the most guards the engine allows.

## 3. Flow (about 6.5 minutes per full run)
- 0:00 Rules card: how the croissant moves, how guards threaten squares, the hit penalty.
- 0:20 Board 1: 2 targets, 0 guards, 0 cracked squares, 0 tables. Movement and capture order only.
- 1:20 Board 2: 3 targets, 1 guard.
- 2:30 Board 3: new piece, 1 to 2 cracked squares, 2 guards.
- 3:40 Board 4: 4 targets, 2 guards, 2 tables.
- 4:50 Board 5: 5 targets, 3 guards, 3 cracked squares.
- 5:50 Board 6: 6 targets, 4 guards, 4 tables, 4 cracked squares, guards on the slowest beat the top of the range allows.
- About 6.5 min: final time and leaderboard.

## 4. Rules the player reads
- The croissant moves like the chosen chess piece. Click a square to move.
- Targets must be captured in the numbered order shown.
- Never end a move on a square a guard can attack.
- Guards step on a beat (1.5 to 3.5 seconds). Threatened squares are shaded so you can plan.
- You have 3 hearts. A hit costs a heart and adds 5 seconds to your time.
- There is no time limit and nothing counts down. Take your coffee break.

## 5. Scoring
- Ranking is boards cleared first, then total time. Each hit adds 5 seconds.
- The end screen shows boards cleared, final time, and hit count.
- Everyone plays the same boards, so results are comparable.

## 6. What happens at the end
- After board 6 (or when hearts run out) the run ends and the score goes to the local leaderboard.
- The screen shows the result and an option to try again. A fresh run starts at board 1.
- The leaderboard is shown on screen so the owner can read it each Saturday.

## 7. Playtest questions
- Does board 1 teach movement and capture order without feeling like a test?
- Do guards on boards 2 and 3 feel readable, or do players get lost in threatened squares?
- Is the step from board 3 to board 4 a fair jump, given that tables appear there?
- Does a full run fit inside one coffee?
- Do regulars understand that the cracked squares and tables are the new rules, not surprises?
- Do spectators follow the current target and threatened squares from across the room?

Said to the creator: The game is a mouse-played solo puzzle: the croissant piece moves on 6 x 8 boards, collecting pastries in order while avoiding guards that step on a beat. Each board is the same for every player, so the weekly leaderboard compares fairly. There is no countdown; the leaderboard ranks boards cleared first, then total time, with 5 seconds added per hit. The engine plays on a mouse click rather than keyboard keys, and guards move between 1.5 and 3.5 seconds per step.

## Build plan

1. Genre: tactics. Use the Croissant Chess Walk prototype as the approved spec.
2. Boards: 6 boards, each 6 x 8 squares, computed from number so every player gets identical boards.
3. Piece: the croissant moves like a chosen chess piece. Board 1 uses a rook (easiest to read). Boards 2-3 use a bishop, boards 4-5 a knight (trickier), board 6 a queen (most open, but max guards) or keep knight for the hardest feel; choose one consistent progression and state it in the rules card.
4. Targets per board: B1 2, B2 3, B3 3, B4 4, B5 5, B6 6. Captured strictly in numbered order shown on screen.
5. Guards per board: B1 0 (no guards, teaches movement only), B2 1, B3 2, B4 2, B5 3, B6 4. Never more than 2 on board 1.
6. Tables (block lines): B1 0, B2 0, B3 0, B4 2, B5 3, B6 4. Tables appear first on board 4 as the new rule.
7. Cracked squares: B1 0, B2 0, B3 1-2, B4 2, B5 3, B6 4. Cracks appear first on board 3 as the new rule.
8. Guard beat (step interval): B1 n/a, B2 3.5 s, B3 3.5 s, B4 3.0 s, B5 2.5 s, B6 1.5 s (fastest allowed, the hardest setting). Every value within 1.5 to 3.5 s.
9. Difficulty comes from counts, piece choice and beat, not from exact square placement; do not script positions or promise forced solutions.
10. Hits: 3 hearts; each hit costs one heart and adds 5 s to the clock.
11. Time: no time limit, nothing counts down. Clock runs for the leaderboard only. Attempt length target about 390 s.
12. Scoring and ranking: boards cleared first, then total time including 5 s per hit. End screen shows boards cleared, final time, hit count.
13. End condition: run ends after board 6 or when hearts reach 0; score goes to the local leaderboard; offer try again starting at board 1.
14. Leaderboard: one list for this game, sorted per rule 12, shown on screen for the Saturday read-out.
15. Input: mouse click on a square to move (PC with keyboard present, but boards are played by click).
16. Threat display: threatened squares shaded muted red; current target highlighted butter-yellow; numbers large and high contrast for spectators.
17. Art: cream and toasted-brown squares, croissant player piece, guards as dark wood chess pieces, pastries as targets, round cafe tables with seated regulars who cheer on capture.
18. Rules card shown at start (about 20 s): how the piece moves, guard threat, hit penalty, no time limit.
19. Play mode: solo, 1 player at once. Friends take turns on the same PC; no simultaneous play.
20. Run flow target: roughly 6.5 minutes total for all six boards including rules card.

Said to the creator: This is a tactics build (chess-piece puzzle on 6 x 8 boards with guards that step on a beat), matching your pitch: the croissant moves like a chess piece, collects pastries in order, and dodges guards. Your clear-the-board time and hit count rank the weekly leaderboard, which you can read each Saturday. Engine limits: guard beats must stay between 1.5 and 3.5 seconds, so the hardest board uses the fastest beat allowed, and the first board has no guards. Nothing counts down, so people can pause for coffee.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics as the genre matching chess pieces and a puzzle feel: rv-options-list-more-than-you-keep; Solo chess tactics with a clock as a social score: gn-turn-taking-tactics-time-trial; Keep guards at 3.5 s and raise difficulty via targets and tables: gn-tactics-hard-without-fast-beat; Calm guard beat for adults and older players: gn-tactics-beat-by-audience; Tactics uses mouse on PC and boards are fixed per number: tactics engine limits; Leaderboard ranks by boards cleared then time, no countdown: tactics engine limits

**Prototype:** Tactics tie to the creator's brief: a croissant piece moves by a chess piece's rules, collects targets in order, and avoids guards: gn-build-tactics-around-ordered-captures-and; Board 1 has no guards, no cracks and only 2 targets, so the first board is a movement rehearsal: gn-tactics-opening-board-no-guards; Guards are described by story role (night watch), with the engine choosing their pieces: gn-tactics-guard-kinds-auto; Tables are blocked squares used as cover in the café and cracked-tile story beats: gn-tactics-tables-scene; Ranking is boards cleared, then time, with a 5 s penalty per hit, shown per board set: gn-rank-progress-before-speed-and-make; Flow introduces one new element every one or two boards, with the difficulty climbing through counts: pt-flow-tactics-8min; Difficulty rises through guards, targets, tables and cracks rather than a faster beat, and no board is impossible: cs-unsolvable-board; Look and palette described in English only, with no title or text in the art: cs-key-art-ui-text; Mouse-click control and no time limit follow from the engine and the creator's no-countdown request: none

**Build:** Tactics genre, six boards of 6 x 8 squares: gn-build-tactics-around-ordered-captures-and; Board 1 has 0 guards; guards ramp 0,1,2,2,3,4: gn-tactics-guard-ramp; Guard count per board kept at or under 4 and at most 2 on board 1: gn-tactics-guard-ramp; Difficulty set by counts, piece choice and beat, no exact square placement: cs-unsolvable-board; Ranking by boards cleared then time with 5 s per hit, separate list for this game: gn-rank-progress-before-speed-and-make; Solo play with friends taking turns on one PC, clear time as the social score, threatened squares and current target readable for spectators: gn-turn-taking-tactics-time-trial; Board 1 teaches movement with no guards or hazards, new rules introduced one at a time: gn-build-tactics-around-ordered-captures-and; Guard beat 1.5 to 3.5 s range; hardest board uses 1.5 s: none; Three hearts, hit adds 5 s, no time limit: none; Mouse click input on PC: none; Piece progression rook, bishop, knight, queen across boards: none
