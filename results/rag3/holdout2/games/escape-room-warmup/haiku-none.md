## Options

### 1. Guard Beat Chess Escape
- **Genre:** tactics
- **Pitch:** A 6 x 8 chess-piece puzzle where the player moves pieces across the board to reach a goal square while guards step on a steady beat. Each guard's move is fixed to the rhythm, so the player must read the pattern, time moves, and avoid being caught. Solving it within five minutes yields a clue code shown on the leaderboard screen.
- **Core loop:** Read the guards' beat pattern, plan a route for the pieces, move on the beat to avoid capture, reach the goal before the timer hits zero.
- **Why it fits:** Tactics is the only available genre built around chess pieces, boards, and guards that move on a beat, matching the pitch directly. The grid size and timed structure suit a five-minute kiosk session and a group that can shout advice.

### 2. Runner Route to the Portal
- **Genre:** runner
- **Pitch:** Players walk an ordered set of checkpoints while avoiding hazard circles that send them back. Reaching the portal ends the run. Keyboard controls work on the lobby PC.
- **Core loop:** Move through checkpoints, dodge hazards, reach the portal before time runs out.
- **Why it fits:** Runner supports keyboard play and timed leaderboard ranking, but its movement and hazard model does not express chess pieces or beat-based guards, so it misses the core concept of the pitch.

### 3. Sword Battle Chapters
- **Genre:** battle
- **Pitch:** A chaptered sword fight against one fixed boss with a five-minute limit. Players fight through chapters and defeat the boss to win.
- **Core loop:** Attack and defend against the boss across chapters until it falls or time expires.
- **Why it fits:** Battle can use keyboard input and a timed leaderboard, but it has no puzzle logic, no chess pieces, and no guard pattern, so it does not match the clever, tense escape-room mood the owner described.

Ruled out: runner (Movement through checkpoints and hazard circles does not model chess pieces, grid puzzles, or beat-timed guards.); battle (A sword fight against one boss lacks puzzle solving and the chess-piece board the pitch depends on.)

## Pick

**Guard Beat Chess Escape.** Tactics is the only genre that can represent chess pieces on a 6 x 8 board with guards stepping on a beat, which is the core of the owner's teaser. It also fits the five-minute limit, keyboard-only kiosk, and group play, and its puzzle nature matches the escape-room feel.

Said to the creator: Tactics is the best fit. The unlock of the real room's door is out of reach for this tool, so the teaser can only show a clue code on the leaderboard screen; a physical link to the room would need to be handled by staff outside the game. The five-minute lock with a sad face is supported by the timed structure.

## Prototype decisions

# Guard Beat Chess Escape: Prototype Decisions

1. **Look**
   - A 6 x 8 board drawn in dark slate and brass, lit like an escape room's puzzle table.
   - Player pieces are white chess pieces (a knight, a rook, a bishop). Guards are black pawns with a bright red ring that pulses on each beat.
   - A goal square glows green. A large on-screen countdown sits at the top.
   - Each beat shows a visible tick bar so the whole group can see the rhythm.

2. **Story beats**
   - Opening card: "The gallery is locked. Move the pieces to the exit before the guards close in."
   - Mid-run card (after the first capture or near-miss): "Watch the rhythm. They only move on the beat."
   - Win card: "Clue unlocked: check the leaderboard."
   - Lose card (timer hits zero): sad face and "The gallery is sealed."

3. **The flow, with times**
   - 0:00 to 0:10: Title and rules card. Players may press Start.
   - 0:10 to 0:15: One tutorial level with one piece and one guard.
   - 0:15 to 4:45: Main puzzle. Timer counts down from 5:00 on the wall.
   - On each beat, guards advance one square along their fixed path. Player moves are made on the beat.
   - 4:45 to 5:00: Warning state. Timer turns red and the tick speeds up.
   - At 0:00 on the timer, the board locks and the lose screen shows.
   - Win at any time before the timer ends moves to the leaderboard screen with the clue code.

4. **Rules the player reads**
   - Pieces move by normal chess rules for their type.
   - Guards advance one square per beat along a printed path.
   - Touching a guard, or stepping onto a square a guard is entering on the same beat, is a capture. A captured piece returns to its start square.
   - Only one player at the keys. Others may shout advice.
   - Reach the green goal square with any piece to finish.

5. **Scoring**
   - Finish time is the score. Lower is better.
   - Captures add 5 seconds each to the final time as a penalty.
   - Leaderboard lists group name and final time, sorted ascending.
   - Only completed runs appear on the board.

6. **What happens at the end**
   - On a win: the clue code appears on the leaderboard screen, plus the group's rank.
   - On a timeout: the board locks, shows the sad face, and offers a Retry button.
   - Session resets after 30 seconds of no input so the next group can start.

7. **Playtest questions**
   - Do groups read the beat pattern within the first two minutes, or do they guess?
   - Is five minutes enough for a group of six to shout advice without the keyboard player freezing?
   - Do captures feel fair, or do players blame the beat timing?
   - Does the warning state at 4:45 create the same tension as the real rooms?
   - Does the clue code feel worth the time, and does it make players book the real room?

**Numbers in the plan**
   - Units (pieces): 3
   - Hazards (guards): 4
   - Time limit: 300 seconds
   - Turn limit: none (beat-driven, so no turn limit)
   - Players at once: 1 at the keys

Said to the creator: I've written the prototype plan for Guard Beat Chess Escape. It uses 3 player pieces and 4 guards on a 6 x 8 board, with a 300-second timer and one player at the keys. Captures add a 5-second penalty, and finished groups go on a leaderboard that shows the clue code. Unlocking the real room's door is out of scope for this tool, so the clue code is the reward instead. Playtest questions are included to check the beat reading and the five-minute tension.

## Build plan

1. Genre: tactics (chess-piece puzzle on a 6 x 8 board).
2. Board: 6 columns x 8 rows, dark slate and brass styling, lit like an escape room puzzle table.
3. Player units: 3 white chess pieces (1 knight, 1 rook, 1 bishop), each moving by standard chess rules for its type.
4. Guards (hazards): 4 black pawns, each with a bright red pulsing ring, moving exactly 1 square per beat along a fixed printed path.
5. Goal: 1 green-glowing square; reaching it with any piece wins the run.
6. Capture rule: touching a guard, or entering a square a guard is entering on the same beat, captures the piece; the piece returns to its start square.
7. Time limit: 300 seconds (5:00) shown as a large countdown at the top of the screen.
8. Turn limit: none (beat-driven).
9. Players at once: 1 at the keyboard.
10. Beat: show a visible tick bar; guards and player moves resolve on the beat.
11. Tutorial: 0:10 to 0:15, one piece and one guard.
12. Main puzzle: 0:15 to 4:45.
13. Warning state: 4:45 to 5:00, timer turns red and the tick speeds up.
14. Scoring: final time in seconds plus 5 seconds per capture; lower is better.
15. Leaderboard: group name and final time, sorted ascending; only completed runs listed.
16. Win screen: clue code and group rank on the leaderboard screen.
17. Timeout screen: board locks, sad face, Retry button.
18. Idle reset: session resets after 30 seconds of no input.
19. Story cards: opening card, mid-run card after first capture or near-miss, win card, lose card, using the approved copy from the prototype.
20. Input: keyboard only.

Said to the creator: The build plan is ready for the Guard Beat Chess Escape kiosk: 3 pieces, 4 guards, a 300-second timer, no turn limit, and one player at the keys. It follows the approved prototype, including the tutorial, warning state, capture penalty, and idle reset.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":4,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
