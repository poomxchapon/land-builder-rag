# Club night puzzle game: design (no-RAG arm)

## Options

**1. The Quiet Move** (tactics)
- Pitch: one piece, numbered targets, guards on fixed patrols; find the only clean line.
- Core loop: read the patrols, argue the line, play one move per beat, capture targets in order, restart the board on any mistake.
- Why it suits: it is a calculation exercise in chess terms. Patrols are fully deterministic, so every argument can be settled on the board.

**2. Blindfold Corridor** (runner)
- Pitch: a dark hall of checkpoints where hazards sweep in fixed patterns and the room calls the route.
- Core loop: move to checkpoints in order, time the hazard gaps, reach the portal.
- Why it suits: it is loud and watchable, but it tests timing and reflexes more than calculation. Rated players would call it easy within one run.

**3. Sacrifice** (battle)
- Pitch: sword duels through chapters named after openings, ending in a boss.
- Core loop: fight, clear the chapter, beat the boss.
- Why it suits: it gives a show-off moment for the person at the controls, but the eleven watchers have nothing to calculate or argue about.

## Pick

Build **The Quiet Move**. It is the only option where difficulty comes from reading ahead, which is the skill this club respects and will argue over. Fixed patrols mean a "best line" exists and can be proven, so the shouting has a right answer. Mistakes-then-time scoring maps directly onto the creator's rule, and a four-board run fits a few minutes.

## Prototype decisions

Assumptions about the engine that I could not check: the player piece can use chess movement (knight, bishop), guard patrols are fixed loops, and one player move is allowed per beat. If any is false, the boards need rework.

**Rules**
- The player controls one piece. Each beat allows one move or a pass.
- Targets are numbered and must be captured in order by landing on them.
- Guards move one patrol step when the beat falls. Patrols are fixed loops and never react to the player.
- A guard attacks like its chess piece: rooks along ranks and files, bishops along diagonals, blocked by walls and targets.

**Objective:** capture every target in order on all 4 boards.

**Fail state:** nothing ends the run. A mistake restarts the current board and adds 1 to the mistake count while the clock keeps running. Mistakes are:
- ending a beat on a square a guard attacks;
- landing on a target out of order.

**Scoring:** fewest mistakes first, then lowest total time. Moves over par are shown but do not rank.

**Boards** (par move counts are design targets; each must be confirmed solvable by hand before club night)

| # | Name | Size | Piece | Targets | Guards | Walls | Beat | Par |
|---|------|------|-------|---------|--------|-------|------|-----|
| 1 | Opening | 6x6 | Knight | 3 | 2 rooks | 0 | 6 s | 8 |
| 2 | Pin | 7x7 | Knight | 4 | 2 rooks, 1 bishop | 3 | 6 s | 11 |
| 3 | Long Diagonal | 8x8 | Bishop | 4 | 3 rooks | 6 | 5 s | 13 |
| 4 | Zugzwang | 8x8 | Knight | 5 | 2 rooks, 2 bishops | 6 | 5 s | 16 |

A perfect run takes about 4 min 20 s, so five runs fit in 30 minutes.

**Difficulty ramp**
- Board 1: both patrols are 4 beats long, and one pass is required.
- Board 2: patrols of 4, 4 and 6 beats give a 12-beat cycle, and target 3 is safe on only 2 beats of 12.
- Board 3: the bishop cannot reach half the squares, so the order forces long retreats.
- Board 4: patrols of 3, 4, 4 and 6 beats. The natural shortest path fails, and the clean line needs two passes and a detour.

**Controls:** mouse only.
- Click a highlighted square to move.
- Right-click or Space to pass.
- Hold Tab to show attacked squares.
- R restarts the board and costs a mistake.

**Look:** a slate board on a dark walnut table, seen from a fixed three-quarter view. Pieces are matte Staunton shapes.
- Palette: charcoal #15171A, slate #2B3036, brass #B8975A for the player and UI, bone #E6DFD0 for targets, oxblood #7A1F23 for guards and threat.
- Lighting: one warm overhead key light, soft vignette, no bloom.

**Feedback**
- A low wooden metronome tick sounds each beat, with a softer tick one second before.
- Capture: a felt-damped piece click and a brass flash on the target number.
- Mistake: one low piano note, and the attacking line glows oxblood for 1 second before the reset.
- Board clear: a two-note chord.

**What watchers see:** everything is sized for a projector.
- Algebraic coordinates sit on the board edges so members can shout squares.
- Top bar: board name, beat number within the cycle (for example 7/12), mistakes, clock, moves against par.
- A move list in algebraic notation runs down the right side.
- The end screen shows the full line and the top 10 runs.

**Onboarding:** there is no tutorial level. Before board 1, a single screen shows four lines of rules and waits for a click. The clock starts on the first move.

**Playtest questions**
1. Did the room disagree about the line on board 4 for more than a minute?
2. Did anyone finish a first run with zero mistakes? If so, the game is too easy.
3. Is a 5-second beat long enough to hear the room and still feel pressure?
4. By the fourth run, are members still finding faster lines, or just replaying one?

## Build plan

Build in this order. Coordinates are starting layouts to be solve-checked.

1. **Board 1, Opening (6x6, beat 6 s)**
   - Knight on a1. Targets: 1 on c2, 2 on e3, 3 on d5.
   - Rook A patrols b4, c4, d4, e4 and back.
   - Rook B patrols e1, e2 and back.
2. **Board 2, Pin (7x7, beat 6 s)**
   - Knight on a1. Targets on b3, d4, f5, g7. Walls on c5, d2, e6.
   - Rook A loops 4 beats on rank 6. Rook B loops 4 beats on file f.
   - Bishop loops 6 beats on the a7 to d4 diagonal.
3. **Board 3, Long Diagonal (8x8, beat 5 s)**
   - Bishop on a1. Targets on d4, g7, h2, b8. Walls on c3, e5, f2, f6, c7, g3.
   - Rooks loop on rank 5 (4 beats), file e (4 beats) and rank 8 (6 beats).
4. **Board 4, Zugzwang (8x8, beat 5 s)**
   - Knight on a1. Targets on c2, e3, g4, f6, h8. Walls on d3, d6, e5, b5, g6, f2.
   - Rooks loop on rank 7 (3 beats) and file h (4 beats).
   - Bishops loop on a8 to h1 (4 beats) and c1 to h6 (6 beats).
5. **Clock and scoring**
   - Clock counts up from the first move, shows tenths of a second, and never cuts a run off.
   - It pauses only on the between-board card, which lasts 3 seconds.
   - Rank by mistakes, then time. Each entry takes three initials.
6. **Text shown to players**
   - Rules screen: "One move per beat, or pass. Take the targets in order. Never end a beat on an attacked square. Fewest mistakes wins, then time."
   - Mistake: "Attacked on e4. Board restarts. Mistakes: 2."
   - Out of order: "Target 3 before 2. Board restarts."
   - Board clear: "Pin cleared. 12 moves, par 11."
   - End: "4 boards. 3 mistakes. 6:42.3. Enter initials."
