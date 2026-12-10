## Options

### 1. Vault Guard Sweep
- **Genre:** tactics
- **Pitch:** A knight leaps across 6 x 8 boards to capture targets in order while guards sweep attacked squares on a beat. Solving the boards reveals the code.
- **Core loop:** Read the guard pattern, plan a route through the sweep, capture the targets in order, and avoid hits that add 5 s to the clock.
- **Why it fits:** Tactics is the only buildable genre with real guards moving on a beat and no floor needed. Its shared boards let a group take turns and compare times. The clock counts every board, which fits the 12-minute target, and the leaderboard ranks by boards cleared then time, which matches the wall of fame idea.

### 2. Corridor Run
- **Genre:** runner
- **Pitch:** A walking route of checkpoints labelled as vault rooms passed, with red hazard rings the guards sweep across. The portal ends the run before the lock closes.
- **Core loop:** Walk the route on the keys, step around hazard rings, and reach each checkpoint in order to earn points.
- **Why it fits:** Runner suits the escape framing and has a real time limit. However, the longest course finishes in about 41 s, so the 720 s limit would rarely decide anything, and the brief asked for a central puzzle rather than a walk.

### 3. Sword Vault Chapters
- **Genre:** battle
- **Pitch:** Chapters of guards that walk in toward the player, cleared with the sword before a boss in the vault.
- **Core loop:** Move with WASD, aim with the mouse, and strike guards up close in each chapter, then defeat the crowned boss.
- **Why it fits:** Battle offers the most action and tension, but the brief asks for a chess-piece puzzle that reveals a code, and a boss fight does not produce one.

Ruled out: battle (Battle is kept as a comparison option but does not produce a puzzle or a code, and the brief centres on a puzzle.)

## Pick

**Vault Guard Sweep.** Tactics is the only option that delivers the chess-piece puzzle, guards that step in time, and a code reveal the brief describes. It is also the only genre where the group can share boards and compare results on the wall of fame.

Said to the creator: The tactics option runs on a mouse, not the arrow keys and Enter you described, because the engine plays tactics boards with the mouse. Also, the leaderboard ranks by boards cleared and then by total time, rather than time alone, so a group that clears all boards always beats one that clears fewer, even if it is faster. The 720 s length you asked for is kept as the planned session length, but the engine has no game time limit for tactics, so the clock simply counts up.

## Prototype decisions

# Vault Guard Sweep: Prototype

## 1. Look
- Six by eight board in dark slate and brass, like an old bank vault floor. Light squares are steel grey, dark squares are charcoal.
- Targets are gold safe-deposit keys with numbers 1 to 4 on them. Guards are red-lit sentry figures. Attacked squares glow faint red and pulse on each guard beat.
- The current target is outlined in bright gold and the next target is shown in the corner so spectators can follow on the shared screen.
- The player piece is a brass knight. Hearts and the clock sit in a thin bar at the top of the terminal screen.

## 2. Story beats
- Board 1, "The Lobby": the knight slips past the front desk and collects keys in order. Simple setup, one guard.
- Board 2, "The Corridor": the guards widen their sweep. A table blocks one line.
- Board 3, "The Vault Door": cracked floor tiles appear. The knight must plan around them.
- Board 4, "The Final Lock": the last keys are guarded by the most guards on the quickest beat. Clearing this board reveals the code for the next lock.

## 3. Flow with times
- 0:00 to 0:40: rules card on the terminal, one short read-aloud by the host.
- 0:40 to 3:00: Board 1, knight piece, 2 targets, 1 guard, 0 tables, 0 cracks, guard beat 3.0 s.
- 3:00 to 6:30: Board 2, knight piece, 3 targets, 2 guards, 1 table, 0 cracks, guard beat 2.5 s.
- 6:30 to 10:00: Board 3, knight piece, 4 targets, 3 guards, 2 tables, 2 cracks, guard beat 2.0 s.
- 10:00 to 10:10: Board 4, knight piece, 5 targets, 4 guards, 3 tables, 4 cracks, guard beat 1.5 s. Last board ends by about 610 s on a clean run, leaving time before the host's hint at minute 15.
- 10:10: code reveal and leaderboard entry.

Helpers at the screen call out threatened squares. The player at the keyboard can talk through moves with the group.

## 4. Rules the player reads
- You are the knight. Move it like a chess knight.
- Capture the numbered keys in order, 1 then 2 then 3.
- Never finish a move on a square a guard can attack when the guards step.
- Each hit on a guard costs 5 seconds and 1 heart. You have 3 hearts.
- The clock counts every board. There is no time limit in the game itself.

## 5. Scoring
- Ranking: boards cleared first, then total time including 5 s per hit.
- Hits are listed at the end of each run.
- Every group gets the same boards, so times can be compared directly.

## 6. What happens at the end
- A run ends when all boards are cleared or when the hearts run out.
- The code for the next lock is shown on the final board's clear screen.
- If a group is stopped by the room host before the run ends, the screen shows the boards cleared so far and the time on the clock. A stopped run is recorded only if at least one board was cleared; the host decides how it is shown on the wall of fame.

## 7. Playtest questions
- Can a group read the guard threat quickly enough on Board 1 with a 3.0 s beat?
- Does the 1.5 s beat on Board 4 feel tense without being unfair to people who are new to chess moves?
- Do helpers find it easy to call out the next target and the threatened squares from the side of the screen?
- Does a full run finish near 10 minutes for an average group, and do groups who struggle still reach the end before minute 15?
- Is the code reveal clear enough for the next lock?

Said to the creator: This is a tactics game, not a walking course: the player moves a chess knight across boards and avoids guard sweeps on a beat. There is no fighting and no walking. The engine has no time limit, so the game does not end itself at 12 minutes. The room host must stop it if needed, and the last board is set to finish near 10 minutes so most groups end cleanly. Your rule is that the winner is decided by total escape time; the engine ranks by boards cleared first, then time, with 5 seconds added per hit. Groups that clear all four boards will still be ordered by time. If a group is stopped before finishing, the screen shows their progress and it is recorded only if at least one board was cleared. Please confirm how you want stopped runs shown on the wall of fame.

## Build plan

1. Genre: tactics, 4 boards, 6 x 8 squares each, same boards for every player.
2. Play mode: together, 1 player at the mouse at a time; helpers call out threats from the shared screen.
3. Piece: knight on all boards, since the creator's approved piece is a knight and knight boards feel trickier.
4. Board 1 (The Lobby): 2 targets, 1 guard, 0 tables, 0 cracked squares, guard beat 3.0 s.
5. Board 2 (The Corridor): 3 targets, 2 guards, 1 table, 0 cracked squares, guard beat 2.5 s.
6. Board 3 (The Vault Door): 4 targets, 3 guards, 2 tables, 2 cracked squares, guard beat 2.0 s.
7. Board 4 (The Final Lock): 5 targets, 4 guards, 3 tables, 4 cracked squares, guard beat 1.5 s. Targets are captured in order 1 to 5 on every board.
8. Guards step on the shared beat for each board; attacked squares glow red and pulse on each beat. Current target outlined in gold, next target shown in the corner.
9. Hits: each hit on a guard costs 5 s and 1 heart; 3 hearts total; hits listed at end of run.
10. Clock counts every board. No time limit in the engine. Target: last board clears by about 610 s on a clean run so the group is done well before the host hint at minute 15.
11. Ranking: boards cleared first, then total time including 5 s per hit.
12. Stopped runs: if the host stops a run, the screen shows boards cleared and clock time. A stopped run is recorded only if at least one board was cleared; host decides wall-of-fame display.
13. Clear screen of Board 4 shows the code for the next lock. Run ends when all boards are cleared or hearts run out.
14. Rules card on the terminal, one short read-aloud by the host, covering the 0:00 to 0:40 window.
15. Rules text the player reads states only what the engine does: knight moves like chess, capture numbered targets in order, avoid finishing on a guard-attacked square when guards step, 5 s and 1 heart per hit, 3 hearts, clock counts every board.

Said to the creator: This is a tactics build with four boards, because the engine has no fighting or walking course, so the chess-piece-past-guards idea maps directly onto it. The engine has no time limit, so the last board is planned to clear near 610 s and the host stops anything still running at minute 15. A stopped run is recorded only if at least one board was cleared, which is the one rule for stopped players you should confirm with your host. Mouse is the input on PC, not the arrow keys and Enter from your brief, because the tactics engine plays with a mouse click on a square.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":4,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Chose tactics as the genre because the brief needs chess-piece guards on a beat and a puzzle: cs-shooting-wish; Kept three options that differ on genre, goal structure, group play and time: rv-options-list-more-than-you-keep; Shared boards and a clock with the leaderboard for group comparison: gn-turn-taking-tactics-time-trial; Used the tactics engine's fixed boards and clock rules to set the time and leaderboard: [engine limit: tactics]; Offered runner as an option with its time limit reasoning: st-escape; Noted the 41 s runner course length against the 720 s limit: [engine limit: runner on PC]

**Prototype:** Tactics chosen as the genre with a knight piece, guards on a beat and ordered targets: gn-build-tactics-around-ordered-captures-and; Four boards rising in pieces, targets, guards, tables, cracks and beat: pt-flow-tactics-8min; Targets as numbered keys captured in order, story-wrapped as a heist: gn-tactics-story-wrap; Targets are keys taken in fixed order, not free-order collection: cs-inventory-wish; Board counts and beats chosen within engine ranges, no exact squares: cs-unsolvable-board; Last board ends near 610 s, stopped-run rule stated to the creator: rv-stopped-from-outside; Shared screen shows current target and threatened squares for spectators and helpers: gn-turn-taking-tactics-time-trial; Knight on a 6 x 8 board, no walking, no jumping; stated in the first line to the creator: rv-wish-jump-climb

**Build:** Four boards with 2 to 5 targets, 0 to 4 guards and beats of 3.0, 2.5, 2.0, 1.5 s from the approved prototype: gn-tactics-guard-ramp; Guards at 1 on board 1, ramping to 4 on the final board: gn-tactics-guard-ramp; Keep the knight piece on every board and use board story to set mood: cs-unsolvable-board; Targets captured in fixed order 1 to 5 as the collection: cs-inventory-wish; Shared boards and clear times so groups compete, with the current target and threats readable on the shared screen: gn-turn-taking-tactics-time-trial; Stopped run rule: plan the last board to end by about 610 s and state what a stopped player sees: rv-stopped-from-outside; Mouse input on PC instead of arrow keys and Enter, since the engine uses click-to-move on tactics boards: none; Ranking by boards cleared then total time including hit penalties, matching the creator's wall of fame idea: none
