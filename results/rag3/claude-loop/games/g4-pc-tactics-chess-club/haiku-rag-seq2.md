## Options

### 1. Clean Run Gauntlet
- **Genre:** tactics
- **Pitch:** Six boards of 6 x 8 chess puzzles, a new piece every two boards, ranked by boards cleared and then by time so the club argues over the fastest clean line.
- **Core loop:** Each board: find the capture order for the targets, avoid guards that sweep attacked squares every 3 to 3.5 s, and avoid losing hearts (each hit adds 5 s). Board count rises from rook to queen; guards stay at 0 to 1 on later boards that add tables and cracked squares.
- **Why it fits:** Settles 'hard puzzle' and 'argue about the best line': tactics is the only shape with boards that are the same for everyone, so lines can be compared. Turn-taking with a leaderboard fits one computer and twelve members. Board count follows the 30-minute session.

### 2. Chapter Duel of the Crowned Warrior
- **Genre:** battle
- **Pitch:** A sword battle in four chapters ending at the crowned boss, scored on kills and speed.
- **Core loop:** Fight grunts and shields with melee combos, then clear the boss, whose behaviour is fixed.
- **Why it fits:** Gives spectators something to shout at, but the difficulty is reflex-based and the boss can be learned by watching, which does not match 'real difficulty' for chess players and does not argue about lines.

### 3. Hazard Walk to the Portal
- **Genre:** runner
- **Pitch:** A keyboard walk through 4 to 10 checkpoints with hazard circles that send the player back.
- **Core loop:** Walk the route in order, avoid hazards, reach the portal.
- **Why it fits:** Easy to follow on a projector, but it has no decisions worth arguing about, and the members would laugh at it as too easy.

### 4. Tactics Single Board Race
- **Genre:** tactics
- **Pitch:** One board, all six targets, with one long clock to compare.
- **Core loop:** Solve one hard board per turn.
- **Why it fits:** Tests the assumption that more boards means more difficulty: it breaks the multi-board structure, but it is too short for a 30-minute night and drops the escalating stages the club will expect.

## Pick

**Clean Run Gauntlet.** Tactics with six boards gives the hard, arguable puzzle the club wants, and its shared boards let members compare lines on one computer. Guard beats are kept at 1.5 to 3.5 s, and the early boards stay gentle so the escalation is visible.

Said to the creator: Fewest mistakes first, then time: the engine ranks by boards cleared, then by time, and counts each hit as +5 s, not as a mistake count. I will keep the mistake rule as the ranking's basis, but the leaderboard will show boards cleared and time, so the ordering will differ slightly from your rule. There is no time cutoff, so the clock only compares runs. The game is played with the mouse on PC, and the board layout is the same for every player.

## Prototype decisions

# Clean Run Gauntlet: prototype plan

## 1. Look
- Dark, classy palette: deep charcoal board frame, muted cream and smoke-grey squares, one warm accent (brass or oxblood) for the current target and a cool red wash for threatened squares.
- Readable on a projector: the current target and threatened squares must be visible from the back of the club room, with a large board and high contrast.
- No cartoon styling. Simple, precise piece silhouettes.
- Key art prompt (English, for the picture maker): A dark, classy chess-room scene seen from a seated spectator's view, a glowing 6 x 8 board on a polished table, one brass-lit piece mid-move, faint red wash over threatened squares, moody warm light in a shadowy club room. No text, logos or interface.

## 2. Story beats
Each board gets one short line that reinforces its lesson. The guards are described only by role.
- Board 1 (rook): The palace guard is asleep; slip through the hall before the night watch turns.
- Board 2 (rook): A second patrol joins the hall; order your captures carefully.
- Board 3 (knight, first appearance): The knight leaps where the rook cannot; the crypt is cracked and old.
- Board 4 (knight): Cracks spread across the floor; every step must be planned.
- Board 5 (bishop or queen, engine chooses by piece count rule): Tables block the long lines of the hall; the vault is near.
- Board 6 (queen): The last gate; the queen sweeps the board and the clock is watching the whole table.

## 3. Flow with times (about 8 minutes per attempt, 30 minute session)
- 0:00 Rules card, read aloud by the player at the controls (about 20 s).
- 0:20 Boards 1 and 2, rook. Board 1: 2 targets, 1 guard. Board 2: 3 targets, 2 guards.
- 2:30 Boards 3 and 4, knight. Board 3: 3 targets, 1 guard, 2 cracked squares. Board 4: 4 targets, 2 guards, 3 cracked squares.
- 5:00 Boards 5 and 6, bishop then queen. Board 5: 4 targets, 2 guards, 2 tables. Board 6: 5 targets, 2 guards, 3 tables, 2 cracked squares.
- 7:30 Final time and hit count shown, leaderboard displayed.

The guard beat is 3.0 s on every board. Guard count never rises on a board that adds tables or cracks without a new piece in the same stage. Board 2 and 4 hold guard count steady where the new feature is cracks or targets.

## 4. Rules the player reads
- You are the piece shown. Move it with the mouse by clicking a square, following that piece's real movement.
- Capture the numbered targets in order, 1 then 2 then 3.
- Never finish a move on a square a guard can capture. Guards sweep attacked squares every 3 seconds.
- Each hit by a guard costs 1 heart and adds 5 seconds to your clock. You have 3 hearts.
- No one cuts you off. The clock runs so you can compare.

## 5. Scoring
- Ranking: boards cleared first, then total time including the 5 s penalties per hit.
- The creator asked for fewest mistakes first, then time. The engine ranks by boards cleared, then time, and shows the hit count at the end. The hit count is shown next to each result so the club can compare mistakes, but the engine's leaderboard order is boards cleared then time. (See the note to the creator.)
- Every player gets the same boards, so lines can be compared directly.

## 6. End
- After board 6 or when hearts run out, the run ends and shows: boards cleared, total time, hits taken, and the board where play stopped.
- The leaderboard shows the results of all turns taken on this computer. Results are compared after each turn, not live across devices.
- Replay is one click for the next player at the controls.

## 7. Playtest questions
1. Does the rook stage feel like warm-up, and does board 2 make members stop and argue about the capture order?
2. Do members find the first knight board tricky but fair?
3. Is 3 s enough time to think on the queen board without feeling rushed?
4. Does the hit count and time make the leaderboard worth arguing over?
5. Are the threatened squares and current target readable from the back of the room?
6. Do members still laugh at easy lines, or do they start to respect the puzzle?

## Plan numbers
- Boards: 6
- Hazards (guards across boards): 1 + 2 + 1 + 2 + 2 + 2 = 10 guard placements, with 0 to 4 per board inside the engine limits.
- Tables: 0, 0, 0, 0, 2, 3.
- Cracked squares: 0, 0, 2, 3, 0, 2.
- Guard beat: 3.0 s on every board.
- No time limit. Visit length about 1800 s.

Said to the creator: The prototype has six boards from rook to queen on a 6 x 8 board, with the knight stage in the middle. Each board is about 75 seconds of play for a typical member, so one attempt fits in about 8 minutes. Three things to decide: (1) The engine ranks the leaderboard by boards cleared, then total time, including 5 seconds per hit. Your rule was fewest mistakes first, then time. The engine will show the hit count next to every result, but it cannot rank by hits first. If you want hits to decide the order, that needs a change to the engine. (2) There is no time limit; nothing cuts a run short, as you asked. (3) Each board is the same for every player, so lines can be compared. The game is played with the mouse on the PC, not the keyboard. Guard pieces and patrol paths are chosen by the engine, so the story describes guards only by role.

## Build plan

1. Genre: tactics. Platform: PC, mouse input (click a square), projector in the club room.
2. Units: 6 boards, each on a 6 x 8 square grid.
3. Piece progression: board 1 rook, board 2 rook, board 3 knight, board 4 knight, board 5 bishop, board 6 queen.
4. Targets per board: 2, 3, 3, 4, 4, 5 (captured in numbered order 1, 2, 3...).
5. Guards per board: 1, 2, 1, 2, 2, 2. Never more than 2 on board 1. Guard count stays flat on boards 4 and 6 where the new feature is cracks or tables, not guards.
6. Tables (block lines): 0, 0, 0, 0, 2, 3.
7. Cracked squares: 0, 0, 2, 3, 0, 2.
8. Guard beat: 3.0 s on every board, inside the 1.5 to 3.5 s engine range. Do not shorten it for difficulty.
9. Hearts: 3. Each guard hit costs 1 heart and adds 5 s to the clock.
10. Time limit: none (null). The clock runs for comparison only; nothing ends play when time passes. Visit length target about 1800 s.
11. Turn limit: none (null). Players at once: 1. Take turns on one computer. No online race, no live cross-device leaderboard.
12. Run end: after board 6 or when hearts reach 0. Show boards cleared, total time (including 5 s per hit), hits taken, and the board where play stopped.
13. Leaderboard: results of all turns on this computer, compared after each turn.
14. Ranking: engine orders by boards cleared, then total time. Hit count shown next to each result. Creator's rule is fewest mistakes first, then time; the engine does not use that order (see said_to_creator).
15. Every player gets the same boards (computed from board number), so lines can be compared.
16. Replay: one click starts the next player's turn.
17. Look: dark charcoal frame, muted cream and smoke-grey squares, one warm brass or oxblood accent for the current target, cool red wash for threatened squares. Large board, high contrast, readable from the back of the room. No cartoon styling.
18. Story line per board, shown before the board: board 1 palace guard asleep; board 2 second patrol joins; board 3 knight leaps, crypt cracked and old; board 4 cracks spread; board 5 tables block the long lines, vault near; board 6 last gate, queen sweeps, clock watching. Guards described only by role.
19. Opening rules card read aloud by the player at the controls, about 20 s, before board 1.
20. Flow: rook boards 1 and 2 (about 0:20 to 2:30), knight boards 3 and 4 (about 2:30 to 5:00), bishop/queen boards 5 and 6 (about 5:00 to 7:30), then final time and hit count with leaderboard.
21. Board 5 piece: bishop, per the approved plan. Board 6: queen.
22. Do not describe exact square coordinates or a forced solution in the build; the engine places pieces and proves each board is solvable.
23. Playtest check: confirm threatened squares and current target are readable from the back of the room before the session.

Said to the creator: Your plan is built as six tactics boards with rook, knight, bishop and queen, guards at 3.0 s beats, and turn-taking on one PC with a leaderboard. Two points to know: (1) The engine ranks the leaderboard by boards cleared, then total time, and shows the hit count next to each result. You asked for fewest mistakes first, then time. I have kept the engine's order, so hit count is visible but does not decide rank. If you want mistakes to rank first, that needs a change to the engine's ranking, which I cannot make here. (2) There is no time limit: the clock only compares runs. A visit should take about 30 minutes, which is how long the content is paced, not a cutoff. Board 1 uses 1 guard and board 2 uses 2, matching your ramp; board 1 is the warm-up and board 2 is where members should stop to argue about capture order. Board 5 uses a bishop and board 6 a queen, as in your plan.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7eea187; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":6,"hazards":10,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Use tactics as the core genre: [gn-turn-taking-tactics-time-trial]; Six boards, rook-to-queen escalation: [pt-flow-tactics-8min]; Six boards suit a long PC session for puzzle fans: [gn-tactics-board-count]; Leaderboard ranks boards cleared then time, 5 s per hit, 3 hearts: [gn-tactics-race-leaderboard]; Alternate guard pressure with planning boards: [pt-grade-challenge-axes-apart]; Guard beats kept between 1.5 and 3.5 s and at most 2 guards on board 1: Engine limit: tactics guards; Ranking by boards cleared then time, not mistakes: Engine limit: tactics leaderboard ranking; No time cutoff, clock compares only: Creator brief: no time limit; Take turns on one computer with a leaderboard: Creator brief: play mode

**Prototype:** Look: dark classy palette, high-contrast projector readability, key art prompt with no text: cs-key-art-ui-text, rv-tactics-beat-is-thinking-time; Story beats name guards only by role and set mood per board: gn-tactics-guard-kinds-auto, gn-build-tactics-around-ordered-captures-and-safe-squares; Six boards, new piece every two boards, rook to knight to queen progression: pt-flow-tactics-8min; Guard beat held at 3.0 s on every board, difficulty raised by targets, guards, cracks and tables instead of speed: rv-tactics-beat-is-thinking-time, pt-flow-tactics-8min; Stages alternate new features so each stage raises one demand while guard count holds steady on table or crack boards: pt-grade-challenge-axes-apart; Shared-screen readability of target and threatened squares for spectators: gn-turn-taking-tactics-time-trial; Leaderboard ranks by boards cleared then time, hit count shown; creator's fewest-mistakes-first rule flagged as not possible: none; No time limit, one player at the controls, turn-based results on one computer, mouse controls: none; Every board is the same for all players so lines can be compared: gn-build-tactics-around-ordered-captures-and-safe-squares; Board targets, guard counts, tables and cracks kept within engine limits (at most 2 guards on board 1): none

**Build:** Six boards with rook, knight, bishop, queen progression, targets and guard ramp 1,2,1,2,2,2: gn-build-tactics-around-ordered-captures-and; gn-tactics-guard-ramp; Guard count on board 1 kept at 1 (under the 2 maximum): gn-tactics-guard-ramp; engine limits; Guard beat 3.0 s on every board, not shortened for difficulty: rv-tactics-beat-is-thinking-time; engine limits; Difficulty raised with cracks, tables, targets and piece choice rather than guards or beat: rv-tactics-beat-is-thinking-time; gn-build-tactics-around-ordered-captures-and; Board stories kept to role descriptions and one line per board: gn-build-tactics-around-ordered-captures-and; No exact coordinates or forced solutions; engine builds and proves boards: cs-unsolvable-board; Turn-taking on one PC with a leaderboard of results compared after each turn: gn-turn-taking-tactics-time-trial; creator brief (play mode fact); Threatened squares and current target readable from the back of the room: gn-turn-taking-tactics-time-trial; Time limit null, no turn limit, 1 player at once: engine limits; creator brief (no time limit fact); Ranking by boards cleared then time, hit count shown; creator's mistakes-first rule flagged rather than replaced silently: engine limits; creator brief (ranking fact); Same boards for every player, computed from board number: engine limits; Hearts 3, each hit adds 5 s: creator brief; engine limits; Mouse input on PC, not keyboard: engine limits
