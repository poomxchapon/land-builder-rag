# Horn Run

## Options

| | A. Horn Run | B. Rooftop Brawl | C. Signal Heist |
|---|---|---|---|
| Genre | runner | battle | tactics |
| Pitch | Sprint across rain-slick rooftops from neon sign to neon sign; the horn ends the run and the furthest sign wins | Fight a gang across five rooftops to their boss; highest score wins | A thief piece crosses guarded rooftop boards; fastest clean run wins |
| Loop | reach signs in order, dodge hazards, 90 s | clear chapters of mixed enemies, then a boss | capture targets in order, avoid guards on a beat |
| How they compete | same course, same start, signs reached at the horn | score after a full run, turns | boards cleared, then time |
| Fit with the 90 s horn | exact: the runner has a time limit | poor: battle has no game time limit, so the horn cannot end a turn | poor: a stopwatch, nothing cuts a run off |

## Pick

**A, Horn Run.** It is the creator's pitch, and it is the only genre whose clock can end a run.

## Prototype decisions

| # | Decision |
|---|---|
| 1 | Time limit on one run: 90 s. The horn is the runner's own time limit |
| 2 | 10 signs (checkpoints), the most the PC runner allows |
| 3 | Three acts: signs 1 to 3 open rooftops, 4 to 7 hazard pairs with the big gap at 6, 8 to 10 the densest stretch |
| 4 | The best moment, a walk over the void between two towers, sits at sign 6, before the last third |
| 5 | Score is the engine's: +100 per sign, -25 per hazard step, +300 and a time bonus at the portal. "Furthest" becomes "most signs", and a hazard hit can flip a close turn. This is told to the creator as a change to his rule |
| 6 | The course is meant to be too long to finish in 90 s, so the horn always decides. Not guaranteed: the walking speed and the distances are not known |
| 7 | Time-out line: "HORN. Sign 7 of 10." Short and blunt for two gamers |
| 8 | Rules card, 4 lines: "Reach the signs in order." "Red circles send you back and cost 25." "The horn ends your run at 90 seconds." "Most signs wins the turn." |
| 9 | Labels use arrival verbs: Reach, Cross, Pass, Ring, Enter |
| 10 | Palette: background #0a0a1a to #16213e, player one #ff0055, player two #00d4ff, interface accent #00ff9f |
| 11 | Match: five turns each. Ten runs of 90 s is already 900 s, so with handovers the evening runs about 18 minutes, not 15. Told to the creator; his "best of five" is kept |
| 12 | Handover: the players restart the run and pass the laptop themselves. The engine has no turn clock |
| 13 | The watching friend sees the same screen |
| 14 | Key art: one runner mid-stride on a wet rooftop, neon signs behind, no text |

Signs:

| # | Label | Hazards before it | Act |
|---|---|---|---|
| 1 | Reach the noodle sign | 0 | 1 |
| 2 | Cross the laundry roof | 1 | 1 |
| 3 | Pass the water tanks | 1 | 1 |
| 4 | Enter the billboard frame | 2 | 2 |
| 5 | Cross the wet glass | 2 | 2 |
| 6 | Cross the gap between the towers (void floor) | 2 | 2 |
| 7 | Ring the rooftop bell | 3 | 2 |
| 8 | Pass the spinning fans | 4 | 3 |
| 9 | Reach the antenna | 4 | 3 |
| 10 | Enter the red portal sign | 4 | 3 |

Playtest questions:
1. Did either player reach the portal before the horn? If yes the course is too short.
2. How often did both players end on the same sign, and how was the tie settled?
3. Did a hazard penalty ever make the player who got further lose the turn, and did they accept it?
4. Was the handover fast enough that the watcher stayed interested?

## Build plan

1. game.timeLimit = 90. Theme neon, night, rain.
2. One straight-then-zigzag course, 10 checkpoints with the labels above, a portal after sign 10.
3. Hazards per segment: 0, 1, 1, 2, 2, 2, 3, 4, 4, 4 (23 in total). Void floor on the segment to sign 6.
4. Rules card (4 lines above), intro card: "Two runners. One roof. Ninety seconds each."
5. Time-out card: "HORN. Sign N of 10."
6. Play the course alone once at full speed before the evening. If the portal can be reached in under 90 s, add hazards to act 3 until it cannot.

## Notes (not part of the design)

Source file: g2-pc-runner-turns/rag-round0.md

### Card behind each decision

- Options: cs-pc-gamers (three genres for gamer friends at a PC), th-reuse-one-core-challenge-across-three (time attack for quick turns and watchers), th-keep-versus-rounds-short-symmetric-and (same course, same start, quick rematch), gn-battle-gamers-ramp (option B), gn-tactics-race-leaderboard (option C), un-word-competitive (score frames). The "fit with the horn" row comes from the engine limits block (battle: no game time limit).
- Pick: the engine limits; th-reuse-one-core-challenge-across-three.
- Prototype decisions 1: facts block (the creator's number); rv-race-not-finished
- Prototype decisions 2: gn-runner-pc
- Prototype decisions 3: pt-flow-runner-8min (its three acts, scaled from 8 minutes to 90 s by the designer)
- Prototype decisions 4: rv-race-not-finished (key moment by two thirds), gn-runner-pc (void floor as the hook on PC)
- Prototype decisions 5: gn-runner-scoring
- Prototype decisions 6: none
- Prototype decisions 7: rv-race-not-finished (a time-out line; its "kind words" and "helper walks them out" do not fit these players)
- Prototype decisions 8: gn-runner-scoring (3 to 5 lines that match the real score)
- Prototype decisions 9: st-label-safe-verbs, st-pitfall-label-promises-mechanic
- Prototype decisions 10: pt-high-contrast-neon-versus-palette
- Prototype decisions 11: facts block says 900 s exactly; the creator said "about 15 minutes". Conflict, designer's call
- Prototype decisions 12: none (from the review log, not from a card)
- Prototype decisions 13: cs-pc-gamers
- Prototype decisions 14: cs-key-art-ui-text (pt-ka-two-player-race is for an online race and was not used)

### What the blocks gave at each step

| Step | Cards | Used | Not useful here |
|---|---|---|---|
| interview (first message only) | 6 | cs-pc-venue-questions, un-word-together | three more cards that also say "skip room questions on PC" (un-platform-and-purpose-first, un-pc-skip-space-questions, sp-pc-no-room) |
| options | 9 | cs-pc-gamers, th-reuse-one-core-challenge-across-three, th-keep-versus-rounds-short-symmetric-and, un-word-competitive, gn-battle-gamers-ramp, gn-tactics-race-leaderboard | th-mda-fellowship, gn-runner-race-vs-together (online race; these two share a laptop) |
| prototype | 9 | rv-race-not-finished, pt-flow-runner-8min, pt-high-contrast-neon-versus-palette, st-label-safe-verbs, st-pitfall-label-promises-mechanic, cs-key-art-ui-text | pt-ka-two-player-race, gn-runner-race-vs-together |
| build | 6 | gn-runner-scoring, gn-runner-pc, rv-race-not-finished | cs-time-limit-range (contradicts the facts block), gn-runner-race-vs-together |

### Header of the source file

Designed 7 Dec 2026 with RAG v3 at commit d735a4c, blocks from `dev/rag3/v3-block.mjs` (step files in `steps/`).
In scope: PC, two friends taking turns on one laptop, a 90 second turn that the horn ends.
Each decision names the card that shaped it, or "none".
