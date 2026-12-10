## Options

### 1. Guard Ladder
- **Genre:** tactics
- **Pitch:** A quiet chess-piece puzzle set in a library-style castle. A knight slips past guards board by board, collecting targets in order.
- **Core loop:** Study the board, plan a route for the piece while guards sweep attacked squares on a beat, capture targets in order, and clear the board before the next one unlocks.
- **Why it fits:** Quiet, no sound needed, and clearly a thinking game. Four to five boards fit the 60-minute teen hour, and the shared clock gives teens a score to chase.

### 2. Silent Vault Run
- **Genre:** runner
- **Pitch:** A walk through a dim archive with labelled checkpoints and hazard circles that send you back, ending at a portal.
- **Core loop:** Walk the route between checkpoints, avoid hazard circles, and reach the portal as fast as you can.
- **Why it fits:** Sneaky and quiet, with a simple route. Its weakness is that it is less about chess pieces and guards than the brief asks for.

### 3. Crowned Rook Duel
- **Genre:** battle
- **Pitch:** A sword battle in chapters with grunts and shields, ending in a fixed crowned warrior boss.
- **Core loop:** Clear enemies chapter by chapter with the sword, then fight the boss.
- **Why it fits:** Gives a strong ending and a clear score, but it is loud in feel and far from the chess and sneaking the brief asks for.

Ruled out: runner (Kept as a backup option only. The brief centres on chess pieces and guards, which the runner does not offer.)

## Pick

**Guard Ladder.** Tactics matches the pitch of chess pieces and sneaking past guards, needs no sound, and suits a quiet corner. Its boards give a fair score to compare each week.

Said to the creator: The weekly board counts puzzles solved, so the game ranks by boards cleared and then by time. Each attempt is shorter than the 60-minute event (I assume about 5 minutes per attempt), and the event length will not decide the winner. If you want a turn to be shorter, that is your choice to make. The game also gives everyone the same boards, so players can compare their lines.

## Prototype decisions

# Guard Ladder: prototype (tactics, solo, one device)

**Look:** Top-down 6 x 8 library-style castle floor. Warm wood-brown and cream squares, shelves of books as walls, soft lamplight on the active board. Player piece is a knight with a clear silhouette; guards are dark-blue figures; targets are brass book-stands numbered 1 to 4 in order; cracked squares show as faded tiles; tables are wooden blocks that cut lines. Attacked squares glow pale red so spectators can read threats from across the room. Mood is quiet and sneaky, like a heist in a silent reading room.

**Story beats (one line per board, about the movement lesson):**
1. Board 1 (knight): "Slip past the reading room guard and collect the first three rare books."
2. Board 2 (bishop): "The diagonal corridor is open, but the guards watch the long halls."
3. Board 3 (rook): "Tables block the aisles; cut straight through the stacks."
4. Board 4 (queen): "The librarian's rounds are fast. Take the final four volumes before the lights go out."

**Flow with times:** Rules card (about 20 s, read on screen, no sound) -> Board 1 knight, 1 guard, 2 targets, beat 3.5 s -> Board 2 bishop, 2 guards, 3 targets, cracked squares appear, beat 2.5 s -> Board 3 rook, 2 guards, 3 targets, tables block lines, beat 2.0 s -> Board 4 queen, 3 guards, 4 targets, cracked squares and tables, beat 1.5 s -> final clock and leaderboard. Each board is a short game; only the total clock runs, and the team moves to the next player.

**Rules the player reads:**
- Click a square to move your piece by its real chess rules.
- Capture the numbered targets in order (1, then 2, and so on).
- Never end your move on a square a guard can attack; guards move on the beat.
- You have 3 hearts. Being caught costs one heart and returns you to the last safe square.
- Each hit adds 5 seconds to your clock.

**Scoring:** The leaderboard ranks boards cleared first, then total time (the clock, including 5 s per hit). The clock is shown on screen as it counts up.

**What happens at the end:** After the last board, the game shows boards cleared, total time, and hits. The result is posted to the board in the corner with first names only.

**Playtest questions:**
- Can a 12 year old read the attacked-square glow from a second chair?
- Does the knight on board 1 feel fair with one guard and a 3.5 s beat?
- Do players want to try again for a faster time, and do they cheer when a friend clears a board?
- Is the rules card short enough that players start within 20 s?
- Do hits feel costly enough to make players plan, without making board 1 frustrating?

Said to the creator: This is a chess-piece puzzle, not a walking course: the player moves one piece across boards past guards that step on a beat, with no fighting. The engine has no time limit for tactics, so the clock counts up for the leaderboard and the ranking is boards cleared first, then time (with 5 s added per hit). Your rule was a weekly board showing who solved the most puzzles, first names only; the engine ranks by boards cleared then time, so the board in the corner will show that order. Four boards fit the teen hour with time to spare, and a player stopped early keeps the boards they cleared, but the result only posts when the game ends, so a stopped player's result will not count for the weekly board.

## Build plan

1. Genre: tactics, solo, one device, one player at the controls (the group takes turns).
2. Units: 4 boards of 6 x 8 squares, in this order.
3. Board 1: knight, 2 targets captured in order, 1 guard, 0 tables, 0 cracked squares, guard beat 3.5 s.
4. Board 2: bishop, 3 targets captured in order, 2 guards, 0 tables, 2 cracked squares, guard beat 2.5 s.
5. Board 3: rook, 3 targets captured in order, 2 guards, 2 tables, 0 cracked squares, guard beat 2.0 s.
6. Board 4: queen, 4 targets captured in order, 3 guards, 2 tables, 2 cracked squares, guard beat 1.5 s.
7. Board text per board: use the four story lines from the prototype, one line each, shown before the board starts.
8. Rules card: shown on screen, no sound, about 20 s, then the player starts. Rules state the real engine rules: click a square to move by chess rules; capture targets in order; never end a move on an attacked square; 3 hearts; a hit costs one heart and returns to the last safe square; each hit adds 5 s to the clock.
9. Attacked squares glow pale red; current target and threatened squares must be readable from a second chair.
10. Clock counts up on screen across all boards; hits add 5 s each.
11. Play mode: solo, one device, mouse input only (click a square). No online race, no live cross-device leaderboard.
12. Ending: after board 4, show boards cleared, total time, and hits.
13. Ranking: boards cleared first, then total time (including 5 s per hit). Posted to the corner board with first names only, after each finished run.
14. Plan fields: units 4, hazards 0, time_limit_s null (tactics has no time limit), turn_limit_s null (one go is the whole play, nothing cuts it off from outside), players_at_once 1.
15. Stopped-from-outside rule: the four boards finish well before the 60-minute teen hour, so no run should be cut off. A player stopped partway shows no result and is not posted to the board.
16. Art: top-down library castle, warm wood-brown and cream squares, shelves as walls, soft lamplight on the active board, dark-blue guards, brass numbered target stands, knight silhouette, cracked tiles faded, wooden blocks as tables.
17. No audio required anywhere in the build.

Said to the creator: The game is a chess-piece puzzle as you asked: a knight, then bishop, rook and queen, slips past guards that move on a beat. Two changes from your wording. First, the weekly board ranks by boards cleared and then by total time, because the engine has no time limit and the clock counts up; it does not rank by puzzles solved alone. Second, a player stopped partway through the teen hour shows no result and is not posted, so the four boards are kept short enough that a run finishes well inside the 60 minutes.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Pick tactics with 4 to 5 boards for a 5 to 10 minute attempt: [gn-tactics-board-count]; Use a shared clock and compare results after each turn for the group: [gn-turn-taking-tactics-time-trial]; Targets and guard beats within engine ranges: tactics engine limits; Quiet, no-sound design: Pitch and runner audio limit; Teen-appropriate labels and terse tone: [st-voice-teens]; Three options, one ruled out with reason: [rv-options-list-more-than-you-keep]; Solo play mode: friends take turns on one device: [rv-wish-play-together]

**Prototype:** Quiet, no sound; thinking game with a knight past guards on a 6 x 8 library castle: gn-build-tactics-around-ordered-captures-and; Four boards, rising from knight to queen with more guards, targets, tables and cracks: pt-flow-tactics-8min; Hold guard count steady on board 2 while adding cracks, and raise demands in turn: pt-grade-challenge-axes-apart; Targets captured in numbered order with the score shown as a clock that counts up: cs-inventory-wish; Plan the end well before the stop: four boards, no time limit, result posts only at game end: rv-stopped-from-outside; Attacked squares glow and the current target is readable on the shared screen for spectators: gn-turn-taking-tactics-time-trial; Board 1 uses one guard and a 3.5 s beat so the first board is not hard: gn-build-tactics-around-ordered-captures-and; Boards use only mouse clicks on PC, no keyboard controls: none

**Build:** Four boards in rising piece order: knight, bishop, rook, queen: gn-tactics-guard-ramp; Guard counts 1, 2, 2, 3 with beats 3.5, 2.5, 2.0, 1.5 s, board 1 at one guard: gn-tactics-guard-ramp; Board 1 uses 0 cracked squares and 0 tables so the first board stays readable for kids: gn-tactics-guard-ramp; Ranking by boards cleared then time with 5 s per hit, instead of a plain puzzle count: cs-inventory-wish; Targets captured in fixed numbered order, not free order: cs-inventory-wish; Boards are built from counts and piece choice; no hand-placed squares or exact solutions: cs-unsolvable-board; Plan time_limit_s null and turn_limit_s null; clock counts up; four boards end well before the teen hour, with a stopped run posted nothing: rv-stopped-from-outside; Solo, one device, mouse input, no online race or shared floor: gn-turn-taking-tactics-time-trial; Attacked squares glow red and target/threat squares stay readable for spectators: gn-turn-taking-tactics-time-trial; Board stories and rules card kept from the approved prototype, no sound: none; Hazards set to 0 because tactics has no walking course: none
