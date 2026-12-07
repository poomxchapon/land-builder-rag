# Prik and the Smoke King

## Options

| | A. Prik and the Smoke King | B. Prik's Spice Trail | C. The Spirit Board |
|---|---|---|---|
| Genre | battle | runner | tactics |
| Pitch | Strike down smoke spirits with a glowing chili blade and face their king | Walk the fair from stall to stall while the monster's fire rings land around you | Step across a fair-ground board as a chess piece while spirits sweep the squares |
| Loop | swing, step out of red rings, three short chapters, a boss | reach stops in order, step around fire rings, 120 s limit | capture targets in order, avoid guards on a 3 to 3.5 s beat |
| Fit with "staff stops it at two minutes" | weak: a battle has no time limit, the staff is the clock | exact: the runner's own limit ends the run and the score counts | weak: no limit, and slow for a queue |
| Fit with "fight a monster" | exact | the monster is scenery | poor |

## Pick

**A, Prik and the Smoke King.** The creator asked for a fight and a hero feeling; B fits the clock better and is the fallback if stopped fights turn out not to post a score.

## Prototype decisions

| # | Decision |
|---|---|
| 1 | No fireballs. The right controller is a glowing chili blade; the monster's fire is the red rings to step out of. Said to the creator in one line |
| 2 | 3 chapters, the fewest a battle allows, then the boss |
| 3 | Chapter 1: 2 grunts, goal clear, no rain |
| 4 | Chapter 2: 3 grunts with rain rings, goal collect 2 chilies (down from 3, to save time) |
| 5 | Chapter 3: 3 grunts, goal clear (the shield is dropped to save time). No beast: a beast charge is tight under 4 x 4 m |
| 6 | Never more than 4 enemies at once |
| 7 | The boss is the engine's fixed crowned warrior, so the monster cannot be a serpent. Name: "The Smoke King". Intro: "The Smoke King has taken the fair. Send him home." |
| 8 | An invented spirit, no Buddha images, monks or temple objects in play |
| 9 | Timing target: look around until 0:15, boss arrives by about 1:05, fight over by about 1:45 (the boss has 48 health and a clean combo does 4 a second, so a first-time player needs about 30 to 40 seconds). The engine cannot stop the fight; the staff member ends it at 2:00 |
| 10 | A fight that staff stop early posts no score: a result is posted only when the game ends. The booth sign says "Beat the Smoke King to get on the board", and the prize is for finished fights only. Said to the creator in plain words |
| 11 | Score told on the rules card: "Every spirit scores." "Clear a wave to heal and gain 200." "Finish fast with health left for more." |
| 12 | Ages: 10 and up, with an adult beside players of 10 to 12; younger children watch the TV. The creator said "about 8"; told to him at the first answer as something the headset maker does not allow |
| 13 | Lighting preset studio. Not night, spooky or neon, although a folklore theme would suggest them |
| 14 | The boss appears on the open long side, facing the crowd; the leaderboard is on the TV between players |
| 15 | Prik the chili welcomes on the intro card and cheers on the result card. He does not talk back |
| 16 | Onboarding: 15 seconds of standing still to look around the fair, then one action: "Swing at the smoke" |
| 17 | 25 people an hour is 144 s each. With a fight of about 105 s, 39 s are left for the headset swap |
| 18 | Leaderboard shows nicknames only |

Playtest questions:
1. How many of ten first-time players reached the boss before 1:30?
2. How many of ten were stopped at 2:00 with the boss still standing, and how did they take "no score"?
3. Did anyone step off the carpet while backing out of a ring?
4. Did the crowd react to the boss, or only to the score?

## Build plan

1. Battle, mixed reality, floor 3 x 4 m, lighting studio, theme a Thai fair with warm lanterns. timeLimit null.
2. Chapter 1 "Cut the smoke": 2 grunts, clear, rain off, enemy speed 0.8.
3. Chapter 2 "Save the chilies": 3 grunts, collect 2, rain on, speed 0.9.
4. Chapter 3 "Hold the gate": 3 grunts, clear, rain off, speed 1.0.
5. Boss "The Smoke King", intro as above.
6. Rules card (3 lines above plus "Swing the right controller. Step out of red rings.").
7. Result card: "Prik salutes you. Your score is on the board."
8. Staff routine per player: headset on and strap (20 s), "swing at the smoke", start; stand at the open corner; at 2:00 say "time" and lift the headset; read the score from the TV; next.

## Notes (not part of the design)

Source file: g5-mr-battle-mall-booth/rag-round1.md

### Card behind each decision

- Options: cs-shooting-wish (no shooting in any engine; offer the sword, or a runner where rings are the "shots"), cs-short-queue-friendly-mall-battle, sp-mall-booth-fast-turnover-layout, cs-mall-brand-activation, un-hidden-assumption-spectators-see. The row on the two-minute stop comes from the engine limits (battle: no game time limit).
- Pick: cs-short-queue-friendly-mall-battle; the trade-off itself: none.
- Prototype decisions 1: cs-shooting-wish, pt-rev-impossible-ask, gn-battle-mr-no-running
- Prototype decisions 2: pt-flow-battle-2min-mr, engine limits
- Prototype decisions 3: gn-battle-chapter1-grunts-only
- Prototype decisions 4: pt-flow-battle-2min-mr (a different goal, plus rain); engine limits (collect 2 to 12)
- Prototype decisions 5: engine limits and gn-battle-mr-space-min, which now arrives at options
- Prototype decisions 6: gn-battle-mr-six-cap (4 is a normal MR chapter)
- Prototype decisions 7: gn-battle-boss-fixed
- Prototype decisions 8: cs-thai-folklore-adults, cs-mall-brand-activation (original characters)
- Prototype decisions 9: facts block (end by about 100 s), rv-stopped-from-outside. pt-flow-battle-2min-mr puts the boss at 1:25, which leaves it 15 s; not followed
- Prototype decisions 10: rv-stopped-from-outside
- Prototype decisions 11: gn-battle-scoring (cut from the build block; read from the corpus)
- Prototype decisions 12: sp-quest-minimum-age-10 (sourced, arrives at interview and options)
- Prototype decisions 13: facts block (daylight), sp-light-preset-by-venue
- Prototype decisions 14: un-hidden-assumption-spectators-see
- Prototype decisions 15: cs-short-queue-friendly-mall-battle, sp-mall-booth-fast-turnover-layout
- Prototype decisions 16: cs-short-queue-friendly-mall-battle
- Prototype decisions 17: none
- Prototype decisions 18: none (no privacy card arrived)

### What changed in the blocks

- sp-quest-minimum-age-10 arrives at interview and options with the reason "players from age 8".
- rv-stopped-from-outside arrives at prototype and build with the creator's sentence about the staff, and the facts block now says a battle has no time limit, that someone must stop it, and to finish by about 100 s.
- The battle limits now state the fixed boss, the 3 x 3 m minimum and the beast's ring; gn-battle-mr-space-min arrives at options.
- "Quest headset" no longer fires the rule about talking characters; rv-options-list-more-than-you-keep keeps its slot at options.
- gn-battle-scoring is still cut at build.

### Decisions that changed from round 0

| Round 0 | Round 1 | Why |
|---|---|---|
| Stopped fights: unknown whether a score posts | No score; prize for finished fights only; sign says so | rv-stopped-from-outside |
| Boss at about 1:25 | Boss by about 1:00; chapters 2 and 3 made smaller | facts block, rv-stopped-from-outside |
| Age 10 from one line in a session card | Age 10 from a sourced rule, raised at the first answer | sp-quest-minimum-age-10 |
| Beast left out on a card read by hand | Beast left out on the limits | engine limits |

### Header of the source file

Re-designed 8 Dec 2026 on the pinned copy, RAG v3 at b2fe915 (step files `steps/*-r1.json`). Same brief as round 0, with the new brief fields filled (two minutes is one attempt, exact, said by the creator; kids, teens, adults, first time in a headset; beginner).
In scope: Quest mixed reality at a snack brand's mall booth, 3 x 4 m carpet open on three sides, bright light, walk-up families and teens from about 8 years old, first time in a headset, one at a time, staff stops play at two minutes, about 25 people an hour, a daily top score wins a snack box. The creator also asked for fireballs.
Each decision names the card that shaped it, or "none".

### Closing note

Closed after 4 rounds (8 Dec 2026). The re-run on 43e4153 changed no decision: the two-minute battle flow arrives again, now with a line for a fight stopped from outside (boss by 1:00). The design keeps 15 seconds of looking around first and the boss by about 1:05, a designer's choice between that line and the first-time card.
