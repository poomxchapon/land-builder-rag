## Options

### 1. The Audit Vault
- **Genre:** tactics
- **Pitch:** A heist across a ladder of vault boards. You move a chess piece past guards who patrol in a rhythm and crack as many vaults as you can in 20 minutes.
- **Core loop:** Read the guard pattern, plan a route, move the piece, reach the exit or get caught and retry, then open the next vault. Boards start very gentle and get steadily harder, adding one new idea at a time.
- **Why it fits:** It matches the grid, guards and safe-cracking tension in your pitch. Boards solved and move count give a clear score, and an easy opening lets people who last played Tetris get going.

### 2. Crew of Pieces
- **Genre:** tactics
- **Pitch:** Each vault hands you a different chess piece, such as a rook, bishop or knight, as the specialist for that job.
- **Core loop:** Learn how this board's piece moves, work out which squares are safe on each beat, slip through, and move on to the next specialist.
- **Why it fits:** The variety feels fresh and brainy, but people unfamiliar with chess would have to learn several movement rules against the clock.

### 3. Perfect Job
- **Genre:** tactics
- **Pitch:** A short set of tight vaults where the aim is to solve each one and then shave your route down to as few moves as possible.
- **Core loop:** Solve a board, replay it to find a shorter route, then decide whether to polish it or push on.
- **Why it fits:** It rewards careful thinking and makes the fewest-moves tiebreak matter, but strong players could run out of boards and replaying may confuse the ranking.

Ruled out: runner (It is about walking a route past hazards, not planning piece moves on a grid.); battle (A sword fight against a boss has neither the puzzle nor the heist feel you described.); custom (The tactics puzzle already covers your idea, and the tool builds only its three set kinds of game.)

## Pick

**The Audit Vault.** It is the easiest to pick up for a mixed group aged 22 to 63, and a long ladder of boards spreads players out on the leaderboard. It can borrow a little variety from the second option by introducing a new piece only after the basics are comfortable.

Said to the creator: The puzzle itself is a good fit, but please do not announce these features yet, because I have not confirmed the tool can do them: (1) a 20-minute lock that starts when you say go and records each person's best result; (2) a leaderboard sorted by boards solved, then fewest moves; (3) department names and an Audit versus Tax view; (4) a leaderboard display suited to the kitchen screen. I also need to confirm keyboard-only controls for the puzzle and that it runs well on your office laptops, so try it on one before Friday. If any of these are missing, possible fallbacks are calling time yourself and noting scores at that moment, asking people to enter names like 'Tax - Sam' if names can be typed, and tallying the departments by hand.

## Prototype decisions

# The Audit Vault: prototype decisions

## 1. Look
- A 6 x 8 vault floor seen from above, in dark steel blue with brass trim.
- Your piece is a gold chess piece. Guards are red pieces with torch markings. The exit is a round safe door.
- The squares guards will move to next are marked with both a colour and a symbol, so colour is not the only clue.
- Large text, flat graphics and few effects, to suit ordinary office laptops.
- On screen: vault number, time left, moves on this board and vaults cracked.

## 2. Story beats
- Start: "The year-end files are locked in the vault. You have 20 minutes."
- Vaults 1 to 3, The Lobby: learn to move, read one guard and wait for a gap.
- Vaults 4 to 6, The Archive: two guards and a new piece movement.
- Vaults 7 to 9, The Strongroom: three guards with crossing rhythms.
- Vaults 10 to 12, The Partner's Safe: four guards and tight timing, meant to stretch the strongest players.

## 3. Flow and times
These times are estimates for a steady player, to be checked in playtest.

| Stage | Clock | New idea |
|---|---|---|
| Rules card | before go | Read the rules and try the keys |
| Vaults 1 to 3 | 0:00 to 3:00 | Moving, one guard, waiting for the beat |
| Vaults 4 to 6 | 3:00 to 8:00 | Two guards, rook movement |
| Vaults 7 to 9 | 8:00 to 13:00 | Three guards, bishop movement |
| Vaults 10 to 12 | 13:00 to 20:00 | Four guards, knight movement |

Vault 1 starts with a king-style piece (one square at a time). Each vault sets which piece you use.

## 4. Rules the player reads
1. Get your piece to the safe door.
2. Use the arrow keys to choose a square and Enter to move there.
3. Guards move in a repeating rhythm. Watch it before you step.
4. If a guard catches you, the vault restarts. The clock keeps running.
5. Crack as many of the 12 vaults as you can in 20 minutes.
6. More vaults wins. If level, fewer moves wins.

## 5. Scoring
- First: number of vaults cracked.
- Second: total moves used on the successful attempts, fewer is better.
- Failed attempts cost time but add no moves.
- A vault left unfinished at 20:00 adds nothing.
- Department: each player enters a name with a prefix, for example "AUDIT Priya" or "TAX Tom".

## 6. What happens at the end
- At 20:00 on the player's clock, input locks and the result is recorded: vaults cracked and moves.
- The end card reads "Vault sealed" and shows that result.
- A player who cracks all 12 early finishes there.
- The organiser shows the leaderboard on the kitchen screen. Department totals can be added up by hand from the name prefixes.

To confirm in the build before Friday:
- The 20-minute lock works and no replay can replace a recorded result.
- The leaderboard sorts by vaults, then moves.
- Each copy's clock starts when that player starts, so everyone must press start on your "go". A late starter would otherwise finish after the others.

## 7. Playtest questions
1. Can someone who has not played since Tetris clear vault 1 within a minute without help?
2. Is it clear where each guard will go next?
3. Does being caught feel fair, and is the restart quick enough?
4. How far do a novice and a confident player get in 20 minutes? Does anyone finish all 12 too early?
5. Are there many ties on vaults and moves?
6. Does it run smoothly on the oldest office laptop, keyboard only?
7. Are the department prefixes readable on the kitchen screen from across the room?


Said to the creator: I've planned 12 vaults with 30 guards in total (1 per board at the start, 4 at the end) and a 20-minute limit. Please check three things before Friday. First, each person's clock starts when they start, so have everyone press start on your "go". Second, I haven't confirmed that the tool can lock results at 20:00 or sort by vaults and then moves, so test both. Third, I haven't planned on a separate department column: ask people to type AUDIT or TAX before their name, and add up department totals yourself. A trial run with one non-gamer on an older laptop would tell you whether the difficulty and speed are right.

## Build plan

# Build plan: The Audit Vault

1. **Setup.** Genre: tactics. 12 vaults, each 6 columns (A to F) by 8 rows (1 to 8, row 1 at the bottom). 30 guards in total. One player per copy, keyboard only, on ordinary office laptops. Time limit 1200 s.

2. **Controls.** Arrow keys move a selection cursor one square at a time over the grid. Enter moves the piece there if the move is legal. An illegal square shows a cross symbol and nothing happens. Legal squares are outlined. No mouse is needed on any screen, including name entry and start.

3. **Beat and moves.** Guards step once per beat on a repeating loop. The player can move at most once per beat and may wait any number of beats. Waiting adds no moves. Show a beat pulse, and mark each guard's next square with a colour and a symbol.

4. **Catching.** You are caught if you and a guard end a beat on the same square, if you swap squares, or if you move onto a guard. Rooks and bishops cannot slide through a guard. On being caught, restart that vault within 1 s with guards at their starting positions and board moves at 0.

5. **Vault table.** Shortest solution is a target for the builder, in player moves.

| Vault | Piece | Guards | Guard loop (beats) | Beat (s) | Shortest solution |
|---|---|---|---|---|---|
| 1 | King | 1 | 2 | 2.0 | 7 |
| 2 | King | 1 | 4 | 2.0 | 7 |
| 3 | King | 1 | 4 | 2.0 | 8 |
| 4 | Rook | 2 | 4 | 1.8 | 2 |
| 5 | Rook | 2 | 4 | 1.8 | 3 |
| 6 | Rook | 2 | 4 and 6 | 1.8 | 4 |
| 7 | Bishop | 3 | 4 | 1.6 | 3 |
| 8 | Bishop | 3 | 4 and 6 | 1.6 | 4 |
| 9 | Bishop | 3 | 4 and 6 | 1.6 | 5 |
| 10 | Knight | 4 | 4 | 1.5 | 4 |
| 11 | Knight | 4 | 4 and 6 | 1.5 | 5 |
| 12 | Knight | 4 | 4, 6 and 8 | 1.5 | 6 |

6. **Board checks.** The king moves 1 square in any of 8 directions. Start on row 1 and put the safe door on row 8 for vaults 1 to 3. For bishop vaults, the start and door must be the same square colour. No guard may reach the start square in the first 2 beats. Verify every vault is solvable with an automated search over position and beat phase.

7. **Chapters.** Vaults 1 to 3 The Lobby, 4 to 6 The Archive, 7 to 9 The Strongroom, 10 to 12 The Partner's Safe. Vaults unlock in order. When a new piece first appears (4, 7, 10), show a one-line movement card. The clock keeps running.

8. **Screen.** Top-down floor in dark steel blue with brass trim, gold player piece, red guards with torch markings, round safe door. Show vault number, time left, moves on this board and vaults cracked. Large text, flat graphics, few effects.

9. **Start.** The rules card has a key practice area and a name field with a department prefix, such as "AUDIT Priya" or "TAX Tom". The opening line reads: "The year-end files are locked in the vault. You have 20 minutes." The 1200 s clock starts when the player presses Enter on Start.

10. **Rules text.** (a) Get your piece to the safe door. (b) Use the arrow keys to choose a square and Enter to move there. (c) Guards move in a repeating rhythm. Watch it before you step. (d) If a guard catches you, the vault restarts. The clock keeps running. (e) Crack as many of the 12 vaults as you can in 20 minutes. (f) More vaults wins. If level, fewer moves wins.

11. **Scoring.** Rank by vaults cracked (high to low), then total moves on successful attempts (low to high). Failed attempts and unfinished vaults add no moves. Equal results share a rank.

12. **End.** At 1200 s, or on cracking vault 12, lock input and record the result once. Show "Vault sealed" with vaults and moves. Reloading or replaying must not reset the clock or replace the recorded result.

13. **Leaderboard.** Show rank, name with prefix, vaults and moves, readable on a kitchen screen. Department totals are added by hand.

14. **Tests before Friday.** Check the lock at 1200 s, reload during and after play, leaderboard sorting, keyboard-only play from start to end, and smooth running on the oldest laptop. Have a non-gamer try vault 1 (goal: cleared within 60 s). Time a novice and a confident player over the full 20 minutes and adjust beats or layouts.

Said to the creator: The build plan is ready: 12 vaults, 30 guards, a 20-minute lock and a leaderboard ranked by vaults, then moves. Department names go in as a prefix such as AUDIT or TAX, so you would add up department totals by hand. Each player's clock starts when they press Start, so ask everyone to press it on your "go". Before Friday, please test that reloading cannot give extra time, that all copies show up on one leaderboard, and that it runs well on your oldest laptop. The beat speeds and difficulty are estimates, so a short trial with a non-gamer is worth doing.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":12,"hazards":30,"time_limit_s":1200,"turn_limit_s":null,"players_at_once":1}
