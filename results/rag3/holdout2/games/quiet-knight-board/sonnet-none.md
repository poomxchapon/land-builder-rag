## Options

### 1. Quiet Gambit
- **Genre:** tactics
- **Pitch:** A calm chess-piece puzzle on 6 x 8 boards where guards repeat the same pattern on a steady, visible beat. It is not confirmed to work as a walked floor game in the headset.
- **Core loop:** Watch the guards' pattern, plan a route using your piece's chess movement, move, reach the goal, then pass to the next person when ready.
- **Why it fits:** It keeps the chess and the predictable guards, and gives skilled players something to work out and feel quietly proud of. Design aims: no countdown, no forced ending and no ranking.

### 2. The Knight's Path
- **Genre:** runner
- **Pitch:** A walked trail in Quest mixed reality across your quiet room, visiting chess-themed checkpoints in order and stepping around still hazard circles to reach a portal.
- **Core loop:** See the next checkpoint, choose a safe line, walk it slowly, finish at the portal and hand over the headset.
- **Why it fits:** It keeps the real floor and the view of the room, and still circles are very predictable. It has chess theming only, with no piece movement or moving guards, and touching a circle sends the player back.

### 3. Study Room
- **Genre:** tactics
- **Pitch:** A set of gentle puzzle boards, from one slow guard up to harder combinations for strong chess players, taken in turns with others helping only if invited.
- **Core loop:** Pick up at the next board, study the repeating pattern, solve it, and stop or continue as you like.
- **Why it fits:** A gradual climb suits mixed skill levels, and familiar rules on every board support a sense of control.

Ruled out: battle (A sword fight with a boss does not fit a calm, chess-based game for this group.); custom (The tool only builds runner, battle and tactics games, so a new floor-chess type with moving guards cannot be promised.)

## Pick

**Quiet Gambit.** Chess movement and guards with a predictable rhythm are the heart of your pitch, and only the puzzle genre offers both. This pick depends on you accepting that headset floor walking may be lost. If walking in the room matters more, choose The Knight's Path.

Said to the creator: Please decide this before we go further: the tool lists walking on a real floor in Quest mixed reality only for the walking game (runner). It does not list it for the chess puzzle, so I can't promise your teenagers will step across a chess board in the headset. You can have chess with rhythmic guards (my pick), or a real walk in the room with still hazards and no chess moves. I also haven't confirmed what happens when a guard catches a player, whether the beat can wait until the player is ready, whether any timer or end screen can appear, or whether watching works on your tablet. Check these in a test build before the group sees it, because a sudden reset could be distressing. For no public ranking, use turn-taking rather than racing on separate copies, and check that no leaderboard is shown.

## Prototype decisions

# Quiet Gambit: prototype decisions

**Check first:** the tool is not confirmed to run this tactics puzzle as a walked floor game in Quest mixed reality. Only the checkpoint runner is described as walked on a real floor. Treat floor stepping as unproven until it has been tried. The items below are design aims to verify in the build.

## 1. Look
- Soft, matte 6 x 8 board with low-contrast squares and a clearly marked goal square.
- Guards are simple chess-like shapes in one consistent colour. Each guard's full path is always drawn.
- A visible beat marker shows when guards will move, and the next square of each guard is highlighted.
- No flashing, shaking, sudden sounds or pop-ups. Sound is optional and quiet.
- If floor play works: 8 rows along 4 m gives squares of at most 0.5 m, with no spare margin at the two ends. Try 0.4 m squares (2.4 x 3.2 m) first.

## 2. Story beats
1. A quiet garden board at evening. You are a chess piece walking home.
2. Each board lights one lantern when you reach the goal.
3. After board 6, all six lanterns glow steadily. Nothing else changes suddenly.

## 3. The flow with times
Times are rough planning estimates, never limits.

| Board | Your piece | Guards | Likely time |
|---|---|---|---|
| 1 | Rook | 1 | 1 to 2 min |
| 2 | Bishop | 1 | 1 to 3 min |
| 3 | Knight | 2 | 2 to 4 min |
| 4 | King | 2 | 2 to 4 min |
| 5 | Knight | 3 | 3 to 6 min |
| 6 | Queen | 3 | 3 to 8 min |

- Before each board, the guards repeat their pattern while the player watches for as long as they like.
- A turn is one board. The next board starts only when someone chooses to start it.
- Anyone can stop at any point, and stopping is a normal choice.
- With eight players and six boards, plan a second round or replays so everyone gets a turn.

## 4. The rules the player reads
1. Move the way your chess piece moves.
2. Guards repeat the same pattern every time.
3. The beat marker shows when they move. The highlight shows where they will go.
4. If a guard catches you, you go back to the start of this board. The pattern starts again from the beginning.
5. There is no timer. Take as long as you like.
6. You can stop or pass the turn whenever you want.

## 5. Scoring
- No points, stars, move counts, times or leaderboard.
- A lit lantern means the board was solved.

## 6. What happens at the end
- A still, quiet screen: "All six lanterns are lit. Stay as long as you like."
- No automatic restart, exit or fade. The player or coordinator chooses to replay or close.

## 7. Playtest questions
1. Does the puzzle run in the Quest headset in mixed reality, and can a player move by stepping?
2. Can guards wait for the player's move before each beat? If they move on a clock, is the pace comfortable?
3. Can players predict every guard move before it happens?
4. How should knight moves and long moves be made safely on foot?
5. Does being sent back feel calm or upsetting?
6. Can the leaderboard, scores and any countdown be fully off?
7. Can others watch on a tablet, and can the player tell when someone is watching?
8. Are boards 5 and 6 satisfying for strong chess players?

Try it with an adult first, including taking the headset off midway and coming back.

Said to the creator: I've planned six calm boards with 12 guards in total, no timer, no turn limit and no ranking. One important caution: I can't confirm that this chess puzzle can be walked on the floor in the Quest headset. The only game type described as floor-walked is the checkpoint runner, which wouldn't give you the same chess puzzle. Please test this before telling your group they'll be stepping across a board. Also check whether guards can wait for the player instead of moving on a clock, since that would suit predictability and your no-pressure aim best.

## Build plan

# Quiet Gambit: build plan

1. **Test the platform first.** It is not confirmed that a tactics puzzle can be walked in Quest mixed reality. Build one test board and check floor placement, stepping to a square and seeing the room. If it fails, tell the creator before building the other boards. Do not swap in another genre without their agreement.
2. **Size.** 6 boards, each 6 columns (a to f) by 8 rows (1 to 8). 12 guards in total. 1 player at a time. No time limit and no turn limit.
3. **Floor layout.** Use 0.4 m squares, giving a 2.4 x 3.2 m board. Centred in the 4 x 4 m room, this leaves 0.8 m at each side and 0.4 m at each end. Keep furniture and watchers off the board and margins.
4. **Beat.** One guard step is 1 square. Preferred: guards step only after the player confirms a move, with a "Wait one beat" control. If the tool only supports a clock, start at 4 s per beat, let the adult tester adjust it before a session, and never change it during a board. Include a pause control.
5. **Moving.** The player selects a highlighted legal square, walks there, then confirms. Walking time never counts against them. Knights may walk any comfortable way to the landing square. No jumping or running.
6. **Catching.** Proposed rule: a player is caught only when they and a guard are on the same square after a move or beat. Squares passed over during a long move do not count. Guards do not attack like chess pieces. If the tool handles this differently, show its actual rule in the player text.
7. **Guard patterns.** Each guard goes back and forth along one full row, from a to f and back, repeating every 10 beats. The start square and first direction are given below.

| Board | Piece | Start | Goal | Guards (start square, direction) |
|---|---|---|---|---|
| 1 | Rook | a1 | f8 | a4 right |
| 2 | Bishop | b1 | e8 | f5 left |
| 3 | Knight | b1 | e8 | a3 right; f6 left |
| 4 | King | c1 | d8 | a3 right; f5 left |
| 5 | Knight | a1 | f8 | a3 right; f5 left; c7 right |
| 6 | Queen | a1 | f8 | f2 left; a4 right; d6 left |

8. **Check the puzzles.** These layouts are a first draft and have not been run. Confirm each is solvable in the build. Expect them to be easy for strong chess players, especially boards with long moves. After testing, adjust start squares or rows, keeping the guard counts and visible repeating patterns.
9. **Always visible.** Show each guard's full path, its next square, the goal and the beat marker. Before each board, patterns repeat until the player chooses "Start". At Start, guards return to the listed squares.
10. **Being caught.** Show "Back to the start. The guards begin their pattern again." Highlight the start square and let the player walk back in their own time. Resume only when they choose "Start". No sound sting, flash or fade.
11. **Turns and stopping.** One turn is one board. Offer "Start", "Pause", "Pass the headset" and "Stop". Passing mid-board returns that board to its start for the next player. Keep lit lanterns. Nothing advances by itself. Allow replay of any board so all 8 teenagers can have a turn.
12. **Look and sound.** Soft matte colours, low-contrast squares, one guard colour and a clearly marked goal. Keep guards and paths easy to see against the floor. Sound is off by default.
13. **Scoring and end.** No points, stars, move counts, times or leaderboard. Each solved board lights 1 of 6 lanterns. After all six: "All six lanterns are lit. Stay as long as you like." No automatic restart or exit.
14. **Watching.** Tablet viewing is optional and shows no ranking. Check that it works, and show a quiet "Someone is watching" marker if the tool can. If it cannot, the coordinator should tell the player.
15. **Adult test before the group.** Play all 6 boards. Check that every guard move can be predicted, and test pause, being caught, passing, and removing the headset midway. Check that headset sleep, boundary warnings or battery alerts do not cause a surprise, and start each session well charged.

Said to the creator: I've written the build plan, but one thing needs testing first: I can't confirm that this chess puzzle can be walked on the floor in the Quest headset. The board layouts are an untested draft and may be easy for your strongest chess players. Please have an adult try it all before the group does, including any headset warnings the game may not be able to control.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":12,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
