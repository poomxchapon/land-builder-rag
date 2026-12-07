# The Night Gallery

## Options

Shapes listed first: tactics as a solo time trial; tactics as one shared run with a new driver per board; a knight-only tactics gauntlet; a six-chapter battle with combined threats; a runner speedrun. Kept, the three that differ most:

| | A. The Night Gallery | B. The Committee | C. The Vault Guard |
|---|---|---|---|
| Genre | tactics | tactics | battle |
| Pitch | A lone piece crosses three guarded halls of a private gallery; each pair gets one run and the room argues the line | One run for the whole club: a new member drives each of six boards and the room must agree on every move | Six chapters of sword fighting against mixed enemies; the opposite of chess, for the laugh |
| Loop | capture numbered targets in order, never end on an attacked square | the same, but nobody plays alone | clear, survive and capture goals, then a boss |
| Playing with others | turns in pairs, leaderboard | the watchers call, one hand on the mouse | turns, score |
| Why this club | a comparable result per pair and a line to argue about | the argument is the game | breaks the assumption that chess players want a board |

## Pick

**A, The Night Gallery.** The creator wants results to compare ("fewest mistakes first, then time") and attempts of a few minutes, which B cannot give.

## Prototype decisions

| # | Decision |
|---|---|
| 1 | 3 boards per attempt, about 4 to 5 minutes, so six pairs fit in 30 minutes |
| 2 | Members play in pairs: one drives, one advises, the room shouts |
| 3 | Guard beat 3.0 s on boards 1 and 2, and 2.5 s on board 3 as a deliberate test: is a faster last board harder, or only more hurried? |
| 4 | Difficulty comes from the piece, guard count, capture order, tables and cracked squares |
| 5 | Board 1: knight, 4 targets, 2 guards, 2 cracked squares. Raises: knight geometry under threat |
| 6 | Board 2: bishop, 5 targets, 2 guards, 4 tables, 2 cracked squares. Raises: blocked lines. Guards held at 2 |
| 7 | Board 3: knight, 6 targets, 4 guards, 2 tables, 4 cracked squares. Raises: everything at the engine's maximum |
| 8 | No hand-made positions and no "mate in three" puzzles: the engine builds each board from the counts and proves it solvable |
| 9 | Scoring is the engine's: boards cleared, then time; each hit adds 5 s; 3 hearts. The creator asked for "fewest mistakes first, then time"; that order is not available. Told to him. The engine shows the hits at the end of a run, so the club can read them off the screen and keep its own "fewest mistakes" list |
| 10 | No time limit. The stopwatch runs for the leaderboard only |
| 11 | Every pair gets the same three boards, so lines can be compared and argued over. Said to the creator as the reason this works for his club |
| 12 | Threatened squares and the next target stay clearly lit for the projector |
| 13 | Theme: dark. Black marble floor, brass targets, guards in deep red. No cartoon faces |
| 14 | One story line per board |
| 15 | Rules card says "the room may shout", not that the room plays |
| 16 | Key art: a black knight on a marble floor, three red guard pieces, long brass light, no text |

Board lines:
1. "The Knight's Hall. Four bronzes. Two watchmen who never look where you expect."
2. "The Long Gallery. Five miniatures. The cabinets block your diagonals."
3. "The Owner's Room. Six pieces. Four watchmen. No one leaves by accident."

Playtest questions:
1. Did the room argue about a move before the driver made it, or only after a hit?
2. Did any pair clear board 3? If more than half did, it is too easy for this club.
3. Did the 3 s beat on boards 1 and 2 feel like thinking time or like waiting, and was board 3 at 2.5 s harder or only more hurried?
4. Did two pairs get the same board, and did they compare lines?

## Build plan

1. Tactics, PC, theme dark, timeLimit null.
2. Board 1: knight, 4 targets, 2 guards, 0 tables, 2 cracked, beat 3.0 s.
3. Board 2: bishop, 5 targets, 2 guards, 4 tables, 2 cracked, beat 3.0 s.
4. Board 3: knight, 6 targets, 4 guards, 2 tables, 4 cracked, beat 2.5 s.
5. Rules card: "Take the pieces in number order." "Never stop on a red square." "Each hit costs 5 seconds. Three hits end the run." "The room may shout. One hand on the mouse."
6. Intro card: "The gallery is closed. The watchmen are not asleep."
7. Leaderboard on the projector between pairs.

## Notes (not part of the design)

Source file: g4-pc-tactics-chess-club/rag-round1.md

### Card behind each decision

- Options: rv-options-list-more-than-you-keep, gn-turn-taking-tactics-time-trial, gn-tactics-race-leaderboard, cs-pc-gamers (battle for gamers), un-word-competitive. Two tactics options in one set goes against cs-reskin-options; they differ in how people play together and in what is compared.
- Pick: gn-tactics-race-leaderboard, gn-turn-taking-tactics-time-trial.
- Prototype decisions 1: gn-tactics-board-count (a board takes 45 s to 2 min on PC; 3 boards for a short slot); engine limits (3 to 6 boards)
- Prototype decisions 2: cs-pc-classroom-lab (pair play for discussion; the card is about a Grade 8 class, this one line carried over)
- Prototype decisions 3: rv-tactics-beat-is-thinking-time for boards 1 and 2. Board 3 at 2.5 s is the designer's call against the card, because the card comes from design reviews and nobody has played it
- Prototype decisions 4: rv-tactics-beat-is-thinking-time, cs-unsolvable-board
- Prototype decisions 5: gn-tactics-guard-ramp (at most 2 guards on board 1), cs-unsolvable-board (knight boards are the tricky ones)
- Prototype decisions 6: pt-grade-challenge-axes-apart (raise one demand, hold the others)
- Prototype decisions 7: engine limits (6 targets, 4 guards, 4 cracked squares)
- Prototype decisions 8: cs-unsolvable-board, engine limits
- Prototype decisions 9: engine limits (hits are shown at the end; ranked by boards cleared, then time), gn-tactics-race-leaderboard
- Prototype decisions 10: the creator; cs-time-limit-range (tactics never has a limit)
- Prototype decisions 11: engine limits (a board is computed from its number)
- Prototype decisions 12: gn-turn-taking-tactics-time-trial
- Prototype decisions 13: cs-pc-venue-questions (the PC theme list has "dark"); the palette: none (gn-tactics-colour-language was cut from the block at prototype and at build)
- Prototype decisions 14: gn-build-tactics-around-ordered-captures-and
- Prototype decisions 15: st-feel-fellowship-words
- Prototype decisions 16: cs-key-art-ui-text

### What changed in the blocks

- The limits now say that every player gets the same boards, that hits are shown at the end, and how the leaderboard ranks.
- The facts block says there is no time limit, that 30 minutes is the whole event, and that one person is at the controls with 12 taking turns.
- cs-pc-gamers, pt-flow-tactics-8min and cs-pc-classroom-lab are labelled worked examples, so the block no longer has two rules giving opposite guard beats.
- st-feel-fellowship-words now arrives at options, prototype and build because the brief lists fellowship as a feeling; gn-tactics-colour-language is still cut at prototype and build.

### Decisions that changed from round 0

| Round 0 | Round 1 | Why |
|---|---|---|
| Same boards for every pair: unknown, open question | Known: the same boards | engine limits |
| Hits kept on a whiteboard as a guess | Hits read from the end screen | engine limits |
| 3.0 s on every board | 3.0, 3.0 and 2.5 s | the designer's own doubt about an unplayed card |

### Header of the source file

Re-designed 8 Dec 2026 on the pinned copy, RAG v3 at b2fe915 (step files `steps/*-r1.json`). Same brief as round 0, with the new brief fields filled (the 30 minutes are the whole event, said by the creator; adults; experienced).
In scope: PC on a projector, about twelve rated club chess players, one at the controls and the rest watching, real difficulty, a clock that compares but never cuts anyone off, 30 minutes.
Each decision names the card that shaped it, or "none".

### Closing note

Closed after 3 rounds (8 Dec 2026). The re-runs on c930e41 changed no decision. Recorded and fixed afterwards on 43e4153: a rule about guard speed in mixed reality arriving in a PC build, and an accessibility card for slow reactions arriving for experienced players.
