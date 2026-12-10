## Options

1. Tactics: Siege of the Eighth Rank (chosen)
Genre: chess-piece puzzle on a 6 x 8 board.
Pitch: One king and a few pieces must reach the portal square while guards step on a shared beat. Every guard move is telegraphed, so the puzzle is solving, not reflexes.
Core loop: read the guards' pattern, find a line, execute. Mistakes are counted, not punished with a lockout.
Why it fits: pure chess logic that club members can argue about move by move.

2. Runner: Lantern Corridor
Genre: runner, keyboard on PC.
Pitch: Walk ordered checkpoints while hazard circles send you back to the last checkpoint, ending at a portal.
Core loop: time a dash through each hazard gap, then advance.
Why it fits: the watchers can call timing, but it rewards reflexes more than the chess argument the club wants.

3. Battle: The Ashen Chapters
Genre: sword battle in chapters against one fixed boss.
Pitch: Strike, parry, and read the boss across three chapters.
Core loop: learn the boss telegraphs, trade blows, survive to the next chapter.
Why it fits: dark and classy, and friends can take turns, but battle leans on timing more than calculation.

## Pick

Tactics. The club is made of rated chess players who enjoy finding the best line and arguing about it. Beat-based guards create tension like a clock without a hard cutoff, and the fewest-mistakes-then-time ranking gives them something to fight over on the projector. Mistakes are visible, so the crowd can point at the exact move that lost the line.

## Prototype decisions

1. Look: Dark walnut and slate board, muted gold for the player's king, grey stone guards with a faint pulse on each beat. No cartoon faces. One warm light over the board. Plain serif typography.

2. Story beats: Three short lines of text, no more.
- Beat one, before puzzle 1: 'The gate has eight ranks. Your king has one night.'
- Beat two, after puzzle 1: 'The watch changes on the beat.'
- Beat three, before puzzle 3: 'The portal opens for the cleanest line only.'

3. Flow with times:
- 0:00 to 0:20: title and one-line prompt.
- 0:20 to 1:30: puzzle 1 of 3 (4 guards, king to portal in 6 to 9 moves).
- 1:30 to 3:00: puzzle 2 of 3 (5 guards and a blocked square).
- 3:00 to 4:30: puzzle 3 of 3 (2 guards on a faster beat).
- 4:30 to 5:00: results screen.
A restart from the title takes under 15 seconds.

4. Rules the player reads:
- Pieces move by standard chess rules.
- Guards step once per beat, in the fixed order shown on the board.
- A king that steps onto a square a guard threatens on the next beat is caught, which counts one mistake.
- Reaching the portal square solves the puzzle.
- The clock runs for comparison only. Nothing ends the attempt early.
- Resetting a puzzle counts as one mistake.

5. Scoring: Primary key is mistakes (lower is better). Secondary key is total time in seconds. The leaderboard shows both. Ties on mistakes sort by time. Speed alone earns nothing.

6. End: After puzzle 3, show mistakes, total time, and the full move list in standard algebraic notation so the club can replay and argue. The portal opens with its single line. The session leaderboard appears.

7. Playtest questions:
- Can a typical club member solve puzzle 1 in under 90 seconds without help?
- Do members agree on the best line for puzzle 2 after one playthrough?
- Is the guard beat readable from the back of the room on the projector?
- Does the mistake count feel fair when a guard's threat was ambiguous?

## Build plan

1. Mode: tactics. Board is 6 files by 8 ranks.
2. Puzzles: 3 fixed puzzles in order, each stored as a starting position with its guard list and portal square.
3. Guards: 4 in puzzle 1, 5 in puzzle 2, 2 in puzzle 3. Beat interval is 1.0 s for puzzles 1 and 2, and 0.7 s for puzzle 3.
4. Solve condition: king reaches the portal square.
5. Caught condition: king moves onto a square threatened by a guard on the next beat. Adds 1 mistake.
6. Reset: manual reset adds 1 mistake. No lockout.
7. Timer: starts on first input, stops on solve, shown in seconds to one decimal. No cutoff.
8. Score record: mistakes as integer, time as float. Sort mistakes ascending, then time ascending.
9. Session: one player at the controls, leaderboard visible on the projector, up to 12 entries per session.
10. Visuals: palette and typography as in the look section. Minimum 28 px text on the projected screen.
11. Length: full run about 5 minutes, whole session including setup within 30 minutes.
