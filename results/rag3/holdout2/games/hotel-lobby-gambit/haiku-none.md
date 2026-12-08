## Options

### 1. Night Rounds
- **Genre:** runner
- **Pitch:** You are a chess piece slipping across the lobby's tiled squares. Guards patrol on a beat, and you must reach the portal, the hotel's exit, in as few moves as possible, without being caught in their sweep zones.
- **Core loop:** Read the guard rhythm, step onto a tile during a safe beat, advance to the next checkpoint, and avoid hazard circles that send you back to the last checkpoint. Reaching the portal ends the run and records your move count.
- **Why it fits:** The runner genre supports walking on a real floor in Quest mixed reality, which matches the 4 by 6 metre marble lobby. Checkpoints and hazard circles map naturally onto tile positions, and a run of about ten minutes with a clean ending suits check-in traffic. Fewest moves is a direct fit for the weekly leaderboard.

### 2. Gambit at the Concierge
- **Genre:** tactics
- **Pitch:** A spy-film chess puzzle on a 6 by 8 board. Your piece must capture or slip past the target while guards move on a beat, and each solved board unlocks the next.
- **Core loop:** Study the board and guard rhythm, plan a sequence of moves, execute it on the beat, and solve the puzzle in the fewest moves. Solving every board completes the game.
- **Why it fits:** The tactics genre is built around chess-piece puzzles with beat-based guards, so the chess theme and witty spy tone come through directly. Fewest moves is a clear score. However, the board is 6 by 8 tiles, and the lobby floor is a physical 4 by 6 metre area, so it fits less naturally to the room.

### 3. The Silent Duel
- **Genre:** battle
- **Pitch:** A sword battle in chapters against one fixed boss, staged as a spy-style duel in the lobby.
- **Core loop:** Dodge and strike the boss across chapters until it falls.
- **Why it fits:** Battle offers a strong combat feel but does not match the pitch's emphasis on chess pieces, guards on a beat, or fewest moves as the winning measure. It would also not produce a fewest-moves leaderboard.

Ruled out: battle (Its core is sword combat against a single boss, which does not match the chess-piece, beat-based guard concept or the fewest-moves scoring.)

## Pick

**Night Rounds.** Night Rounds uses the runner genre, which is the only option that supports walking on the real marble floor in Quest mixed reality at the concierge desk. Its checkpoints and hazard circles can be laid out across the 4 by 6 metre area, the run length fits about ten minutes, and fewest moves gives the weekly leaderboard a clear measure. The chessboard tiles can serve as the walkable grid and the guards can patrol on a beat, which keeps the chess-piece and spy-film feel.

Said to the creator: I picked the runner genre because it is the only one that supports walking the real lobby floor in Quest mixed reality. Tactics was the strongest alternative for the chess theme, but its 6 by 8 board does not map to the 4 by 6 metre room. Please confirm that guests will walk the tiles one at a time and that the concierge desk can host the headset setup.

## Prototype decisions

# Night Rounds: Prototype Plan

1. **Look**
   - Marble lobby floor rendered as an 8 x 6 chessboard grid over the real 4 x 6 m floor area, with light cream and dark green tiles.
   - The player is a glowing chess piece (a knight-style silhouette in brass). Guards are dark-suited figures with lantern-shaped sweep cones.
   - Hazard circles appear as soft red rings on the tiles. Portal is a warm amber door frame at the far edge.
   - Palette and tone: art deco, muted, spy-film.

2. **Story beats**
   - Opening line from a hotel concierge voice: "The lobby is quiet tonight. Slip out before the night rounds begin."
   - Mid-run beat when the player reaches the first checkpoint: "Two guards have changed their pattern."
   - Final beat at the portal: "Clean exit. The bar is waiting."
   - Caught beat when a hazard sends the player back: "Too close. Back to the last safe tile."

3. **The flow, with times**
   - 0:00 to 0:30: Intro and calibration. Player sees the board and the guard rhythm.
   - 0:30 to 1:00: Tutorial run on a short 3-checkpoint path with one hazard.
   - 1:00 to 8:30: Main run across 5 checkpoints with 4 hazards and 2 guards on separate beats.
   - 8:30 to 9:30: Final stretch to the portal with rising guard tempo.
   - 9:30 to 10:00: Ending card with move count and leaderboard position. Session closes gracefully.

4. **Rules the player reads**
   - Move one tile per step, only onto tiles outside sweep cones.
   - Guards sweep on a beat. Step during the safe beat, shown by a green pulse.
   - Entering a hazard circle returns you to the last checkpoint.
   - Checkpoints save progress. Reaching the portal ends the run.
   - Each step counts as one move.

5. **Scoring**
   - Score equals total moves to the portal. Lower is better.
   - Returning to a checkpoint does not reset the move count; every step still counts.
   - Weekly leaderboard shows rank, move count, and first name with last initial only.

6. **What happens at the end**
   - On reaching the portal: show move count, rank, and cocktail voucher prompt for the top solvers.
   - On time limit (about 10 minutes): the run ends with a soft fade and a message that the guests can try again at the desk.
   - Session ends cleanly so the next guest can start.

7. **Playtest questions**
   - Can a guest read the guard beat within the first 30 seconds?
   - Does walking on the real floor feel safe for couples at the desk?
   - Is 5 checkpoints the right length for about 10 minutes?
   - Do hazard resets feel fair or frustrating?
   - Is the fewest-moves score clear enough to motivate repeat play?

**Plan numbers:** 48 tiles (8 x 6 grid), 4 hazards, 2 guards, 5 checkpoints, 10-minute time limit, no turn limit, 1 player at a time.

Said to the creator: I drafted the Night Rounds prototype plan: an 8 x 6 tile grid over your 4 by 6 metre lobby floor, two guards on separate beats, four hazard circles, five checkpoints, and a 10-minute limit with a graceful end. Scoring is fewest moves, shown on the weekly leaderboard with first names and last initials only. Please review the playtest questions, especially whether guests can read the guard rhythm within 30 seconds.

## Build plan

1. **Genre and device:** Build a `runner` game for Quest mixed reality, walked on the real marble lobby floor (about 4 x 6 m free area, mapped to an 8 x 6 tile grid of 48 tiles).
2. **Session length:** Hard time limit of 600 seconds (10 minutes). On expiry, play a soft fade and show a message that guests can try again at the desk. The session must close cleanly so the next guest can start.
3. **Players:** 1 player at a time. No turn limit.
4. **Hazards:** 4 hazard circles rendered as soft red rings on tiles. Entering one returns the player to the last checkpoint.
5. **Checkpoints:** 5 checkpoints. Reaching one saves progress. The first checkpoint triggers the mid-run beat.
6. **Guards:** 2 guards on separate beats. Each has a lantern-shaped sweep cone. Moves are only legal onto tiles outside sweep cones.
7. **Beat timing:** Guards sweep on a beat. Show a green pulse during the safe beat. Rising guard tempo in the final stretch (8:30 to 9:30).
8. **Player piece:** Glowing brass knight-style silhouette. One tile per step.
9. **Portal:** Warm amber door frame at the far edge. Reaching it ends the run.
10. **Scoring:** Score = total steps to the portal. Returning to a checkpoint does not reset the count. Lower is better.
11. **Leaderboard:** Weekly, showing rank, move count, and first name with last initial only.
12. **Flow:** 0:00-0:30 intro and calibration; 0:30-1:00 tutorial (3 checkpoints, 1 hazard); 1:00-8:30 main run (5 checkpoints, 4 hazards, 2 guards); 8:30-9:30 final stretch; 9:30-10:00 ending card with move count, rank, and voucher prompt for top solvers.
13. **Story beats:** Opening: "The lobby is quiet tonight. Slip out before the night rounds begin." Checkpoint 1: "Two guards have changed their pattern." Portal: "Clean exit. The bar is waiting." Hazard reset: "Too close. Back to the last safe tile."
14. **Look and tone:** Art deco, muted, spy-film palette. Light cream and dark green tiles. Dark-suited guard figures.
15. **Playtest checks to instrument:** guard beat readable within 30 seconds; floor feels safe for couples; 5 checkpoints fit about 10 minutes; hazard resets feel fair; fewest-moves score motivates repeat play.

Said to the creator: The Night Rounds build plan is ready. It sets up a 10-minute runner for one player on the 8 x 6 tile lobby floor, with 5 checkpoints, 4 hazards, 2 guards on separate beats, and a fewest-moves weekly leaderboard. The plan also covers the tutorial, the final stretch, the soft ending at the time limit, and the five playtest questions.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":2,"hazards":4,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
