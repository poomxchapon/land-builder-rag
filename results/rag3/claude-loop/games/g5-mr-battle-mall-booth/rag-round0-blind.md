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
| 4 | Chapter 2: 3 grunts with rain rings, goal collect 3 chilies |
| 5 | Chapter 3: 3 grunts and 1 shield, goal clear. No beast: on a 3 x 4 m floor the fighting area is about 2 x 3 m and a beast's warning ring is about 2.8 m across |
| 6 | Never more than 4 enemies at once |
| 7 | The boss is the engine's fixed crowned warrior, so the monster cannot be a serpent. Name: "The Smoke King". Intro: "The Smoke King has taken the fair. Send him home." |
| 8 | An invented spirit, no Buddha images, monks or temple objects in play |
| 9 | Timing target: boss arrives at about 1:25, fight over by about 1:45. The engine cannot stop the fight; the staff member ends it at 2:00 |
| 10 | Whether a fight that staff stop early still posts a score is not known. The daily prize depends on it. Open question to the builder |
| 11 | Score told on the rules card: "Every spirit scores." "Clear a wave to heal and gain 200." "Finish fast with health left for more." |
| 12 | Ages: the booth sign says 10 and up, younger children watch the TV. The creator said "about 8"; told to him as a change |
| 13 | Lighting preset studio. Not night, spooky or neon, although a folklore theme would suggest them |
| 14 | The boss appears on the open long side, facing the crowd; the leaderboard is on the TV between players |
| 15 | Prik the chili welcomes on the intro card and cheers on the result card. He does not talk back |
| 16 | Onboarding is one action: "Swing at the smoke" |
| 17 | 25 people an hour is 144 s each. With a fight of about 105 s, 39 s are left for the headset swap |
| 18 | Leaderboard shows nicknames only |

Playtest questions:
1. How many of ten first-time players reached the boss before 1:30?
2. When staff stopped a fight at 2:00, did the score appear on the TV?
3. Did anyone step off the carpet while backing out of a ring?
4. Did the crowd react to the boss, or only to the score?

## Build plan

1. Battle, mixed reality, floor 3 x 4 m, lighting studio, theme a Thai fair with warm lanterns. timeLimit null.
2. Chapter 1 "Cut the smoke": 2 grunts, clear, rain off, enemy speed 0.8.
3. Chapter 2 "Save the chilies": 3 grunts, collect 3, rain on, speed 0.9.
4. Chapter 3 "Hold the gate": 3 grunts and 1 shield, clear, rain off, speed 1.0.
5. Boss "The Smoke King", intro as above.
6. Rules card (3 lines above plus "Swing the right controller. Step out of red rings.").
7. Result card: "Prik salutes you. Your score is on the board."
8. Staff routine per player: headset on and strap (20 s), "swing at the smoke", start; stand at the open corner; at 2:00 say "time" and lift the headset; read the score from the TV; next.

## Notes (not part of the design)

Source file: g5-mr-battle-mall-booth/rag-round0.md

### Card behind each decision

- Options: cs-shooting-wish (no shooting in any engine; offer the sword, or a runner where rings are the "shots"), cs-short-queue-friendly-mall-battle, sp-mall-booth-fast-turnover-layout, cs-mall-brand-activation, un-hidden-assumption-spectators-see. The row on the two-minute stop comes from the engine limits (battle: no game time limit).
- Pick: cs-short-queue-friendly-mall-battle; the trade-off itself: none.
- Prototype decisions 1: cs-shooting-wish, pt-rev-impossible-ask, gn-battle-mr-no-running
- Prototype decisions 2: pt-flow-battle-2min-mr, engine limits
- Prototype decisions 3: gn-battle-chapter1-grunts-only
- Prototype decisions 4: pt-flow-battle-2min-mr (a different goal, plus rain); engine limits (collect 2 to 12)
- Prototype decisions 5: gn-battle-mr-space-min (read from the corpus; it was not in any block). This overrides pt-flow-battle-2min-mr, which puts a beast in chapter 3
- Prototype decisions 6: gn-battle-mr-six-cap (4 is a normal MR chapter)
- Prototype decisions 7: gn-battle-boss-fixed
- Prototype decisions 8: cs-thai-folklore-adults, cs-mall-brand-activation (original characters)
- Prototype decisions 9: pt-flow-battle-2min-mr; engine limits. The facts block says "a time limit on one run is 120 s", which a battle cannot have
- Prototype decisions 10: none (rv-race-not-finished is tied to the runner and did not arrive)
- Prototype decisions 11: gn-battle-scoring (cut from the build block; read from the corpus)
- Prototype decisions 12: cs-short-queue-friendly-mall-battle (the only card that mentions it)
- Prototype decisions 13: facts block (daylight), sp-light-preset-by-venue
- Prototype decisions 14: un-hidden-assumption-spectators-see
- Prototype decisions 15: cs-short-queue-friendly-mall-battle, sp-mall-booth-fast-turnover-layout
- Prototype decisions 16: cs-short-queue-friendly-mall-battle
- Prototype decisions 17: none
- Prototype decisions 18: none (no privacy card arrived)

### What the blocks gave at each step

| Step | Cards | Used | Not useful here |
|---|---|---|---|
| interview (first message only) | 6 | un-missing-fact-floor-size, un-question-spectators, un-default-constraints | un-example-full-vague-brief; two cards that both say "ask the platform first" |
| options | 9 | cs-shooting-wish, un-hidden-assumption-spectators-see, cs-short-queue-friendly-mall-battle, sp-mall-booth-fast-turnover-layout, cs-mall-brand-activation | cs-npc-dialogue-wish (fired on "Quest"), sp-create-mr-scares-without-provoking-a, cs-vague-space-game; cut: rv-options-list-more-than-you-keep |
| prototype | 9 | gn-battle-boss-fixed, gn-battle-mr-no-running, pt-rev-impossible-ask, pt-flow-battle-2min-mr, cs-thai-folklore-adults, cs-short-queue-friendly-mall-battle | cu-pret-hungry-ghost (a throwing game; dark theme) |
| build | 6 | gn-battle-chapter1-grunts-only, gn-battle-mr-six-cap, cs-beast-chapter-1 | cs-time-limit-range; cut: gn-battle-scoring, gn-battle-boss-fixed, gn-battle-mr-no-running |

### Header of the source file

Designed 7 Dec 2026 with RAG v3, blocks from `dev/rag3/v3-block.mjs` (step files in `steps/`). The app folder had uncommitted changes when the blocks were printed, so they are newer than commit d735a4c.
In scope: Quest mixed reality at a snack brand's mall booth, 3 x 4 m carpet open on three sides, bright light, walk-up families and teens from about 8 years old, first time in a headset, one at a time, staff stops play at two minutes, about 25 people an hour, a daily top score wins a snack box. The creator also asked for fireballs.
Each decision names the card that shaped it, or "none".
