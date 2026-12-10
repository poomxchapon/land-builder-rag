## Options

### 1. Croissant Crossing
- **Genre:** tactics
- **Pitch:** A small 6 x 8 board where you guide a croissant piece across to the exit while guards (rolling rolling pins, sneaky pigeons) step on a steady beat. Each level is a tidy chess-style puzzle you can solve in a few minutes.
- **Core loop:** Study the board, plan a route for your piece, move on the beat so guards pass you by, reach the exit, and get a score based on moves used. Harder boards unlock as you go.
- **Why it fits:** Tactics is built for thinking puzzles with clear rules and a single board, which matches the brainy, cosy feel. Each board is short, so it fits a coffee break and can be paused without losing progress. Move counts give a clean number for the weekly leaderboard.

### 2. Pastry Dash
- **Genre:** runner
- **Pitch:** Walk a path of ordered checkpoints while dodging hazard circles that send you back, ending at a portal. Pastries are the collectibles along the way.
- **Core loop:** Move along the route with the keyboard, avoid hazards, hit each checkpoint in order, and reach the portal as fast as possible.
- **Why it fits:** Easy to learn for all ages, but it leans on reflexes and speed more than clever thinking, so it is less of a match for the clever, crossword-like mood the bakery wants.

### 3. Crumb Duel
- **Genre:** battle
- **Pitch:** A sword battle in chapters against one fixed boss, with pastry-themed swordplay.
- **Core loop:** Fight the boss in timed exchanges, read its attacks, counter, and advance through chapters.
- **Why it fits:** Fun, but the fast combat and boss focus do not suit the relaxed, puzzle-first tone, and the fixed boss gives less room for varied brainy play.

Ruled out: runner (Relies on reflexes and speed, which conflicts with the clever, crossword-like feel and could frustrate older players.); battle (Real-time combat and a single boss do not fit the puzzle-focused pitch or the relaxed, interruptible sessions.); custom (Not needed, since tactics already covers the chess-piece and guard-on-beat concept exactly.)

## Pick

**Croissant Crossing.** Croissant Crossing is a tactics puzzle that matches the pitch directly: chess-style pieces, guards on a beat, and a brainy but cosy feel. Short boards suit five to eight minute sessions with no countdown, and a move-based score gives a readable weekly leaderboard for the Saturday pastry prize.

Said to the creator: Tactics is the best fit: it delivers the chess-piece puzzle and moving guards you described, sessions stay short and pausable, and move-count scores make the Saturday leaderboard easy to read. Croissants can be the playable piece, and guards can be themed as rolling pins or pigeons.

## Prototype decisions

# Croissant Crossing: Prototype Decisions

1. **Look**
   - Warm cream and butter-brown palette on a 6 x 8 grid of soft squares, with light flour-dusted edges.
   - The player piece is a croissant. Exit is a small paper bag marked with a simple portal glow.
   - Guards: rolling pins (slow sweep) and pigeons (quick hops). Both are drawn at a readable size from across a counter.
   - Hazard markers are subtle crumb circles that pulse on each beat.

2. **Story beats**
   - No long text. Each board opens with one line from the bakery, such as "The morning rush has started. Get the croissant out the back door."
   - After each solved board, a single short line appears (e.g., "The pigeons are getting bolder.") to suggest progression.
   - The final board ends with a warm closing line about the bakery.

3. **The flow, with times**
   - 0:00 to 0:20: Title and a one-sentence rules card. Player presses a key to start.
   - 0:20 to 0:40: Board 1, a tutorial puzzle with one guard. Player is shown the beat indicator.
   - 0:40 to about 6:30: Boards 2 to 5 unlock in order, each solvable in roughly 60 to 120 seconds.
   - About 6:30 to 7:30: Final board, a more complex puzzle with two guard types.
   - 7:30 onward: Score screen. Player can pause at any point; progress is saved per board.
   - No countdown timer. Only the beat is timed.

4. **Rules the player reads**
   - Move your croissant one square per beat (keyboard arrow keys or WASD).
   - Guards step on the beat. Do not end your move on a square a guard is about to enter.
   - Reach the paper bag exit to finish the board.
   - Each move counts toward your score. Fewer moves is better.
   - Stepping onto a hazard circle sends you back to the last checkpoint on that board.

5. **Scoring**
   - Each board gives a score based on moves used, compared to a par value set by the designer.
   - A perfect board (at or under par) earns the maximum points for that board.
   - Total score is the sum across all boards.
   - Weekly leaderboard shows each player's best total, sorted highest first, so the bakery owner can read it each Saturday.

6. **What happens at the end**
   - After the final board, the total score and the player's best-of-week rank appear.
   - A short bakery message thanks the player and says the leaderboard resets on Monday.
   - Player can start again from Board 1 or hand the keyboard to the next person.

7. **Playtest questions**
   - Is a 5 to 8 minute run long enough for a coffee break without feeling rushed?
   - Is the beat easy to read from a standing position at the counter?
   - Do regulars understand the guard rules after the tutorial board?
   - Are par values fair for people aged 30 to 70, and for children?
   - Does the leaderboard show clearly enough to read on a Saturday?
   - Does pausing and resuming feel safe when someone is interrupted?

Said to the creator: I've drafted the prototype for Croissant Crossing: five short boards on a 6 x 8 grid, with a croissant piece, rolling-pin and pigeon guards on a steady beat, and no countdown so interruptions are fine. Each run should take about 5 to 8 minutes, and the weekly leaderboard ranks everyone's best total so you can read it on Saturdays. The plan has 8 units (the croissant plus guards across the boards), 6 hazard circles, no time or turn limit, and one player at the keyboard at a time.

## Build plan

1. Genre: tactics. One 6 x 8 board per level, rendered on a cream and butter-brown grid with flour-dusted square edges.
2. Player piece: croissant. Moves one square per beat via arrow keys or WASD.
3. Exit: paper bag with a portal glow. Reaching it completes the board.
4. Guard types: rolling pin (slow sweep) and pigeon (quick hop). Board 1 has one guard; final board uses both types.
5. Hazard markers: 6 crumb circles total across the level set, pulsing on each beat. Stepping on one returns the player to the last checkpoint on that board.
6. Beat indicator: visible on tutorial board and all boards; guards step on the beat and the player must not end a move on a square a guard is about to enter.
7. Level structure: title and rules card (0:00 to 0:20), Board 1 tutorial (0:20 to 0:40), Boards 2 to 5 unlocked in order (about 60 to 120 s each), final board (about 6:30 to 7:30).
8. Timing: no countdown; only the beat is timed. Pause allowed at any point with progress saved per board.
9. Scoring: per-board score from moves used against a designer-set par; at or under par earns max points; total is the sum across boards.
10. Leaderboard: weekly, best total per player, sorted highest first, readable on Saturday. Resets Monday.
11. End screen: total score, best-of-week rank, short bakery thank-you line, options to restart from Board 1 or hand over the keyboard.
12. Story text: one opening line per board, one short line after each solved board, closing bakery line after the final board.
13. Players at once: 1. Device: Windows PC with keyboard, no VR or mixed reality needed.
14. Playtest checks to build in: run length 5 to 8 minutes, beat readability from standing, guard rule comprehension after tutorial, par fairness for ages 30 to 70 and children, leaderboard legibility, pause and resume safety.

Said to the creator: I've put together the build plan for Croissant Crossing: a Windows PC tactics game with a croissant piece, paper bag exit, rolling pin and pigeon guards on a steady beat, and boards that unlock in order. Each board is scored on moves against par, and the weekly leaderboard is set up to read easily on Saturdays. The build includes pause-and-resume so interruptions at the counter are safe.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
