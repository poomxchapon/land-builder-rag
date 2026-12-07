## Options

### 1. Guard Lane
- **Genre:** tactics
- **Pitch:** A 6 x 8 chess board where the pupils move one piece at a time to slip past guards that step on every beat. Each board is a small sneaking puzzle with a clear exit square.
- **Core loop:** Look at the board, plan a short sequence of moves, place the piece, watch the guards beat, and adjust. Reaching the exit square clears the board and unlocks the next one.
- **Why it fits:** Chess pieces and a small board match what the club already loves, and the beat-based guards reward thinking a few moves ahead like a logic problem. Pictures of pieces and simple arrows can carry the meaning with almost no words, and boards start very easy so nobody gets stuck on the first one.

### 2. Hazard Walk
- **Genre:** runner
- **Pitch:** A keyboard-controlled walk through ordered checkpoints while avoiding hazard circles that send the player back.
- **Core loop:** Move along the route, dodge hazards, reach each checkpoint, and reach the portal at the end.
- **Why it fits:** Quick to play, but it rewards reflexes more than planning ahead, which is not the thinking-ahead puzzle the teacher wants.

### 3. Chapter Duel
- **Genre:** battle
- **Pitch:** A sword fight through chapters against one fixed boss.
- **Core loop:** Attack, defend, and time strikes against the boss across chapters.
- **Why it fits:** Has a clear progression, but it is a fight rather than a sneaky logic puzzle and does not match the chess-based request.

Ruled out: runner (Depends on reflexes and dodging hazards in real time, so it tests speed instead of planning several moves ahead, and it needs a keyboard-driven walk rather than a board puzzle.); battle (A sword fight with one fixed boss does not involve chess pieces or sneaking past guards, so it does not match the pitch.)

## Pick

**Guard Lane.** Guard Lane is the only option built around chess pieces on a small board where the player plans several moves ahead to sneak past guards. Its tactics format fits the club's love of chess, the sneaky feel, and the request for a logic puzzle. Easy opening boards keep first-time players from giving up.

Said to the creator: I recommend Guard Lane, a tactics puzzle on a 6 x 8 chess board. Pupils move a piece to slip past guards that move on a beat, and each board ends at an exit square. Boards start very easy and use pictures with only a few words on screen, which suits the dyslexic pupils. When the 5 minutes end, the puzzle stops and shows the highest board each group reached, with no losing screen and no winner. Please confirm this direction before I build the first boards.

## Prototype decisions

# Guard Lane: Prototype Decisions

1. **Look**
- Tactics board, 6 columns by 8 rows, light and dark squares like a real chessboard.
- Pieces shown as clear chess icons (king, knight, rook) in bright colours, with a picture of a guard on each guard square.
- Exit square marked by a big green door picture. Hazard squares marked by a red cone.
- Arrows show where a piece can move. No long text on screen.

2. **Story beats**
- Opening card: a picture of a castle with a sneaking figure, and the words "Slip past!"
- Each board is a new room in the castle. Board number is shown as a large numeral (1 to 6).
- Clearing a board shows a tick and a short sound, then the next room.
- No villain speech, no losing screen.

3. **The flow, with times**
- 0:00 to 0:10: Title card and a one-line picture demo (piece moves, guard steps, piece slips past).
- 0:10 to 0:20: Board 1 loads. Very easy, one guard, two moves to the exit.
- 0:20 to 4:30: Players place a piece, press Go, watch the guards beat, then adjust. Boards get harder roughly every two boards.
- 4:30 to 5:00: Final warning chime at 4:30. At 5:00 the puzzle stops immediately and shows a summary card.
- Summary card: the highest board reached, shown as a big numeral with a picture of the room. No score, no ranking.

4. **The rules the player reads**
- Card 1 (picture only): piece moves to a square.
- Card 2 (picture only): guard steps on every beat.
- Card 3 (picture only): reach the green door to clear the room.
- Each rule is shown once before board 1. A small picture icon stays on screen to recall them.

5. **Scoring**
- No points and no winner. The only result is the highest board reached.
- Clearing a board counts as reaching the next one.

6. **What happens at the end**
- At 5:00 the board freezes, the summary card appears, and the group reads off their board number to the class.
- Pressing a key starts the next group's session. The timer resets.
- Failed attempts send the piece back to its start square with a soft buzz. The player can always retry, so no one gets stuck.

7. **Playtest questions**
- Can a Year 6 pupil with dyslexia understand all three picture rules without help?
- Does board 1 feel solvable within the first minute?
- Do groups of four talk through moves together at the keyboard?
- Is 5 minutes enough to reach board 3 or 4?
- Do the watching tables stay engaged on the projector?
- Is the summary card clear enough for the group to say which board they reached?

**Plan numbers**
- Units: 1 piece per board (movable), plus guards that move on the beat.
- Hazards: 2 (red cones) across the set, rising to more on later boards.
- Time limit: 300 seconds per session.
- Turn limit: none.
- Players at once: 1 at the keyboard.

Said to the creator: The prototype plan is ready. It uses a 6 x 8 tactics board with picture-only rules, a 5 minute session that stops cleanly at the end, and no winner, just each group's highest board. Board 1 is very easy so nobody gets stuck early.

## Build plan

1. Genre: tactics. Board size: 6 columns x 8 rows, light and dark squares.
2. Units: 2 total (1 movable player piece, plus 1 guard on board 1; guards move on each beat).
3. Movable pieces per board: 1.
4. Hazards (red cones): 2 across the full set, rising on later boards.
5. Exit square: 1 per board, shown as a green door picture.
6. Board count: 6 rooms, numbered 1 to 6 as large numerals.
7. Board 1: 1 guard, exit reachable in 2 moves.
8. Difficulty step: increase guards or hazards roughly every 2 boards.
9. Beat cadence: guards step on every beat; enable Go button to start the beat sequence.
10. Failed attempt: piece returns to start square, soft buzz, retry allowed.
11. Clearing a board: tick icon plus short sound, then advance to next room.
12. Timer: 300 seconds per session.
13. Warning chime: at 270 seconds (4:30).
14. Time-up behaviour: at 300 seconds freeze board immediately and show summary card (no losing screen).
15. Summary card: highest board reached as a large numeral plus room picture. No score, no ranking.
16. Turn limit: none.
17. Players at once: 1 at keyboard (PC, keyboard only, no mouse required).
18. Opening card: castle picture with sneaking figure and the words "Slip past!".
19. Rule cards (picture only, shown once before board 1): (a) piece moves to a square, (b) guard steps on every beat, (c) reach the green door to clear the room.
20. Persistent recall icon: small picture icon that reopens the rule cards.
21. Arrows: show legal move squares for the selected piece.
22. Text policy: no long text on screen; short words only.
23. Reset: pressing a key starts the next group's session and resets the timer.
24. Scoring: none; only highest board reached is recorded.

Said to the creator: The build plan is ready. It covers a 6 x 8 tactics board with one movable piece, two red-cone hazards that rise on later boards, six numbered rooms, and a 300-second timer with a chime at 4:30 and a summary card at 5:00. Rules appear as picture cards, and there is no scoring or losing screen.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":2,"hazards":2,"time_limit_s":300,"turn_limit_s":null,"players_at_once":1}
