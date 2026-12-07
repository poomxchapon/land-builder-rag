# Game 2, RAG arm, round 1: Horn Run

Re-designed 8 Dec 2026 on the pinned copy, RAG v3 at b2fe915 (step files `steps/*-r1.json`). Same brief as round 0, with the new brief fields filled (session is the match, "about", said by the creator; adults; experienced).
Each decision names the card that shaped it, or "none".

## What changed in the blocks

- The engine limits now give the PC runner's scale: 4 to 10 checkpoints, 2.5 to 9 m apart, 2.4 m/s, and the score rule.
- New card rv-furthest-at-cutoff arrives at prototype and build with the creator's sentence about the horn.
- The facts block says "about 900 s" and "1 at the controls, 2 in the group taking turns".
- cs-pc-gamers is now labelled a worked example, not a rule.
- The two label cards (st-label-safe-verbs, st-pitfall-label-promises-mechanic) no longer arrive at prototype or build; st-feel-fellowship-words arrives at options, prototype and build because the brief lists fellowship as a feeling.

## What changed in the design

**The creator's rule cannot be built as he said it, and round 0 did not know.** The longest course the engine allows is 10 checkpoints 9 m apart, about 99 m with the start and the portal. At 2.4 m/s that is a clean run of about 41 seconds. A 90 second turn will be finished by both players, hazards included, so the horn will almost never decide anything. rv-furthest-at-cutoff asks for a course nobody finishes; within the limits that needs a turn of about 40 seconds or less.

Round 0 said "the course is meant to be too long to finish in 90 s. Not guaranteed." Round 1 knows it is impossible.

## Options

Unchanged from round 0: A Horn Run (runner), B Rooftop Brawl (battle), C Signal Heist (tactics). Cards: rv-options-list-more-than-you-keep (five shapes listed: runner with a cutoff, runner as a stopwatch race, battle for score, tactics time trial, runner with the friend calling hazards; the three kept differ in genre and in what the clock does), cs-pc-gamers (as an example), th-reuse-one-core-challenge-across-three, gn-tactics-race-leaderboard, gn-battle-gamers-ramp, un-word-competitive.

## Pick

**A, Horn Run**, with a choice put to the creator before building:

1. **Keep 90 seconds** (his number). Both players will usually reach the portal. The turn is then won on the engine's score: signs, hazard steps, and the time bonus at the finish. It is a stopwatch race with a horn as a safety net.
2. **Cut turns to 40 seconds.** Nobody finishes a clean run in 40, so the horn decides, as he pitched it. Five turns each then take about 7 minutes of play.

The build below follows his words (90 seconds). The designer recommends choice 2. Cards: rv-furthest-at-cutoff, engine limits; the recommendation itself: none.

## Prototype decisions

| # | Decision | Card |
|---|---|---|
| 1 | Time limit on one run: 90 s | facts block (the creator's number) |
| 2 | 10 signs, each leg 9 m: the longest course the engine allows, about 99 m | engine limits; rv-furthest-at-cutoff (make the clean run as long as possible) |
| 3 | Clean run about 41 s; with hazard steps a good player finishes in about 50 to 60 s. Said to the creator in those words | engine limits (2.4 m/s); rv-furthest-at-cutoff |
| 4 | A turn is won on the engine's score, not on "furthest". Said on the rules card and kept to | rv-furthest-at-cutoff (say whether checkpoints or the score decides), engine limits (score rule) |
| 5 | Tie-break if scores are equal: fewer hazard steps, then replay the turn | rv-furthest-at-cutoff (name the tie-break) |
| 6 | Three acts: signs 1 to 3 open, 4 to 7 hazard pairs with the gap at 6, 8 to 10 densest | pt-flow-runner-8min (a worked example, scaled by the designer) |
| 7 | The void crossing sits at sign 6, before the last third | rv-race-not-finished |
| 8 | If the horn does catch a player: "HORN. Sign 7 of 10." The score so far counts | rv-race-not-finished |
| 9 | Rules card: "Reach the signs in order." "Red circles send you back and cost 25." "Finish fast for a bonus." "Highest score wins the turn. The horn ends your run at 90 seconds." | engine limits (score rule); gn-runner-scoring was cut from the build block |
| 10 | Labels with arrival verbs, as in round 0 | none in this round's blocks (both label cards were cut); kept from round 0 |
| 11 | Palette as in round 0 | pt-high-contrast-neon-versus-palette |
| 12 | Match: five turns each, about 900 s of play plus handovers, about 17 minutes. "About 15" leaves room | facts block ("check that the turns and handovers fit") |
| 13 | Handover by hand; the watcher sees the same screen | none; cs-pc-gamers (example) |
| 14 | Key art: one runner on a wet rooftop, no text | cs-key-art-ui-text |

Signs and hazards: as in round 0 (10 signs, hazards per leg 0, 1, 1, 2, 2, 2, 3, 4, 4, 4).

Playtest questions:
1. What was the fastest finish? If under 45 s, the 90 s horn is decoration.
2. Did the two players accept "highest score wins" when one of them had run further before a hazard?
3. Would they rather play 40 second turns? Try one round of each.
4. Was the handover fast enough that the watcher stayed interested?

## Build plan

1. game.timeLimit = 90 (or 40 if the creator takes choice 2). Theme neon, night, rain.
2. 10 checkpoints, 9 m apart, the round 0 labels, portal 9 m after sign 10.
3. Hazards per leg as above, radius about 0.8 m. Void floor on the leg to sign 6.
4. Rules card and time-out card as above. Intro card: "Two runners. One roof. Highest score takes the turn."
5. Run it once at full speed and note the finish time before the evening.

## Decisions that changed from round 0

| Round 0 | Round 1 | Why |
|---|---|---|
| "Furthest" becomes "most signs" | The engine's score decides, said plainly | rv-furthest-at-cutoff |
| Course "meant to be too long to finish", not guaranteed | Known to be finishable in about 41 s; choice of 40 s turns put to the creator | PC runner limits |
| No tie-break | Fewer hazard steps, then replay | rv-furthest-at-cutoff |
| Leg lengths not stated | 9 m, the maximum | PC runner limits |
