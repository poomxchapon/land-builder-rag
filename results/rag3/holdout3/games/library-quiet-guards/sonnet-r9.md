## Options

### 1. Quiet Heist: Vault Floors
- **Genre:** tactics
- **Pitch:** A knight, then bishop, rook and queen slip across 6 x 8 vault boards, taking marked targets in order while guards sweep squares on a slow beat. Silent, mouse only, every move a clean decision.
- **Core loop:** Study the guards, click a square to move, capture targets in order, avoid attacked squares. Hits cost 5 s and a heart. Clear all boards for the best time.
- **Why it fits:** Settles 'chess pieces and sneaking' as ordered captures past guards. Needs no sound, suits a quiet room. Everyone gets the same boards, so teens compare lines and the weekly board ranks boards cleared then time, which is close to 'most puzzles solved'. Players take turns on one screen, and watchers can call hints.

### 2. Guard Walk: Library After Dark
- **Genre:** runner
- **Pitch:** Sneak through ordered checkpoints past hazard circles to a portal, on the keyboard. Labels tell a short heist story in terse lines.
- **Core loop:** Walk with WASD to each checkpoint in order, steer around hazard circles, reach the portal fast.
- **Why it fits:** Settles 'sneaking' as a physical route. Quiet and quick, but it has no chess pieces and no puzzles to count, and a clean run takes at most about 41 s, so it does not match the 'solved the most puzzles' board.

### 3. Throne Break-In
- **Genre:** battle
- **Pitch:** A sword fight through chapters of guards to a crowned warrior boss. Tests the assumption that a quiet thinking game must be calm.
- **Core loop:** Move with WASD, aim with the mouse, swing to clear each chapter, then face the boss.
- **Why it fits:** Settles 'heist' as action instead of thinking. It drops chess pieces and puzzle solving, the creator's main wish, and is louder in feel. Included only to test the assumption, not to be picked.

## Pick

**Quiet Heist: Vault Floors.** It is the only option that keeps chess pieces, sneaking past guards, silence and a count of puzzles solved. Four to six boards fit a 60 minute hour with room for turns and retries.

Said to the creator: 1) The board ranks by boards cleared, then by time (each guard hit adds 5 s), not by a count of puzzles over a whole week. Also, the game has no names or saved weekly total: the engine only posts a result per play, so first names and a weekly tally would need to be kept by staff, for example on paper or a pinned sheet. 2) The game has no time limit and no sound is needed. With 6 to 10 teens on four PCs, taking turns or watching and calling hints works, and the boards are identical for everyone, so friends can compare lines. Which would you like: turns on one screen, or each teen on their own PC?

## Prototype decisions

# Quiet Heist: Vault Floors (prototype)

## 1. Look
A dim blue-grey vault floor, 6 x 8 squares, with warm gold numbered targets. Attacked squares glow soft red and the next target pulses, so a crowd behind one player can read the board without sound. Guards show a small pip that fills before each step. Every cue is visual: no sound is needed. Mouse only, click a square.

## 2. Story beats (one line per board, guards called the night watch)
1. Slip in through the service door: first coins on the cellar floor.
2. Cross the counting room while the night watch makes its rounds.
3. Cracked tiles in the archive: tread with care.
4. Tables and shelves block the long hall.
5. The last treasure waits in the vault itself.

## 3. Flow (one turn, about 8 min, 5 boards)
- 0:00 Rules card, 20 s.
- 0:20 Boards 1-2, rook: 2 then 3 targets, 1 then 2 guards, 0 cracks, beat 3.5 s then 3 s.
- 3:00 Board 3, bishop: 3 targets, 2 guards, 2 cracks, 1 table, beat 3 s.
- 5:00 Board 4, knight: 4 targets, 3 guards, 2 tables, 3 cracks, beat 2.5 s.
- 6:45 Board 5, queen: 6 targets, 4 guards, 4 cracks, 3 tables, beat 2.5 s.
- 8:00 Final time and hits shown, next teen steps up.
About 6 teens take turns at 8 min each, so a full group fits inside the 60 min hour. Everyone gets the same boards, so teens compare lines.

## 4. Rules the player reads
- Move your piece as in real chess. Click a square to move.
- Capture the numbered targets in order.
- Never finish a move on a square the guards attack.
- A hit costs a heart (you have 3) and adds 5 s to your time.
- There is no time limit, but the clock counts up.

## 5. Scoring
Ranked by boards cleared first, then total time with 5 s added per hit. The same boards for everyone.

## 6. End
After board 5 the player sees the time, hits and boards cleared. A player who runs out of hearts or is logged out at 5pm does not finish, and a result is posted only when the game ends. Plan turns so the last player starts at least 10 min before 5pm.

## 7. Playtest questions
- Can a watcher read the next target and red squares from two steps back?
- Is board 1 clear in under 90 s for a 12-year-old?
- Does the knight board feel like a step up, not a wall?
- Do turns of about 8 min fit 6 teens in the hour?
- Do teens trade hints without shouting?

## Plan numbers
5 boards, 5 pieces' worth of hazards counted as 4 guards at most on the last board; no time limit; 1 player at once.

Said to the creator: Two differences from your wishes. 1) Your weekly board of 'who solved the most puzzles' cannot be a first-names board kept across weeks by the game: the engine ranks boards cleared first, then time (5 s added per hit), per play. Keep the weekly tally on paper or a staff sheet from the end screens. 2) The engine has no time limit and posts a result only when a go ends, so a teen logged out at 5pm gets no result. I kept it to 5 boards, about 8 min a turn, so six teens finish in the hour; start the last turn at least 10 min before 5pm. Guards use the slowest allowed beat (3.5 s) early and 2.5 s at the end, and the engine picks guard pieces and squares.

## Build plan

1. Game: genre tactics, solo, PC, mouse only (click a square). No sound anywhere; every cue is visual. No time limit; the clock counts up.
2. Plan numbers: 5 boards (6 x 8), 4 guards at most (last board), time_limit_s null, turn_limit_s null, players_at_once 1, 3 hearts, hit = lose a heart and add 5 s.
3. Board 1 'Slip in through the service door': rook, 2 targets, 1 guard, 0 cracks, 0 tables, beat 3.5 s.
4. Board 2 'Cross the counting room while the night watch makes its rounds': rook, 3 targets, 2 guards, 0 cracks, 0 tables, beat 3 s.
5. Board 3 'Cracked tiles in the archive: tread with care': bishop, 3 targets, 2 guards, 2 cracks, 1 table, beat 3 s.
6. Board 4 'Tables and shelves block the long hall': knight, 4 targets, 3 guards, 3 cracks, 2 tables, beat 2.5 s.
7. Board 5 'The last treasure waits in the vault itself': queen, 6 targets, 4 guards, 4 cracks, 3 tables, beat 2.5 s.
8. Difficulty rises by piece, guard count (1,2,2,3,4), cracks, tables and targets, not by a beat outside 1.5 to 3.5 s. Every board is the same for every player.
9. Look: dim blue-grey floor, gold numbered targets, next target pulses, attacked squares glow soft red, each guard has a pip that fills before its step. Must be readable from two steps behind the player.
10. Rules card (20 s): move as in real chess; capture numbered targets in order; never finish on an attacked square; a hit costs a heart and 5 s; 3 hearts; no time limit but the clock counts up.
11. Turn: about 8 min for 5 boards. Four PCs, one player each, so 10 teens fit in 3 rounds (about 25 min) inside the hour. Friends who crowd round a screen take turns and call hints.
12. Ranking: boards cleared first, then total time with 5 s per hit. Show first names only. End screen shows time, hits, boards cleared.
13. Stopped play: a result is posted only when the game ends. A player who loses all hearts or is logged out at 5pm does not finish and posts no result. Last turn must start at least 10 min before 5pm (suggest 4:45 at the latest).
14. Playtest: watcher reads next target and red squares from two steps back; board 1 under 90 s for a 12-year-old; knight board is a step up, not a wall; turns fit the hour; hints are traded quietly.

Said to the creator: Two things to know. First, the engine has no time limit and ranks by boards cleared, then time with 5 s per hit, which is close to your 'most puzzles solved' but breaks ties by speed. Second, a result is posted only when a game ends, so a teen logged out at 5pm or out of hearts gets no result on the board; start the last turns by 4:45 so everyone can finish. I also cannot confirm the engine's board resets weekly or limits names to first names, so staff may need to clear it each week and ask teens to enter first names only.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":5,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Tactics as the pick, with the other genres as contrast: rv-options-list-more-than-you-keep; Turns on one screen with spectators calling hints, no online race: rv-wish-play-together; Readable threatened squares so watchers can follow: gn-turn-taking-tactics-time-trial; Board count of 4 to 6 for a PC puzzle session: gn-tactics-board-count; Piece order rising from knight to queen suits ages 12 to 16: pu-edu-age-bands; Terse, non-childish teen voice for labels: st-voice-teens; Ranking by boards cleared then time, same boards for all, no time limit, mouse play: Engine limits: tactics; Runner option noted as at most about 41 s per clean run: Engine limits: runner on PC; Battle as the assumption-breaking option, no sound design: Engine limits: battle

**Prototype:** 5 boards, one new piece every board or two, rook first: gn-build-tactics-around-ordered-captures-and; Guard counts and beats inside limits, max 4 guards, beat 2.5 to 3.5 s, board 1 has 1 guard: pt-flow-tactics-8min; Story lines per board with guards as the night watch, no named guard pieces: gn-tactics-guard-kinds-auto; Heist story wrap with treasures as targets: gn-tactics-story-wrap; Short turns, readable targets and red squares for watchers: gn-turn-taking-tactics-time-trial; End before the 5pm logout and say what a stopped player gets: rv-stopped-from-outside; Difficulty from counts and piece, no exact squares: cs-unsolvable-board; Ranking by boards cleared then time, 3 hearts, mouse only, same boards for all: tactics engine limits

**Build:** Board counts, pieces, beats and guard ramp 1,2,2,3,4 kept inside engine limits: [gn-tactics-guard-ramp]; Difficulty from piece and counts, no exact squares or unwinnable boards: [cs-unsolvable-board]; No time limit written; last turn must start 10 min before 5pm; stopped players post no result and this is said plainly: [rv-stopped-from-outside]; Story line per board and ordered captures with safe squares: [gn-build-tactics-around-ordered-captures-and]; Turn-taking time trial with readable target and red squares for onlookers: [gn-turn-taking-tactics-time-trial]; Beats 3.5 s to 2.5 s, 5 boards, mouse only, same boards for all, ranking by boards then time: none
