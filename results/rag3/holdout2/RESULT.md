# Second hold-out test: result (8 Dec 2026)

Protocol: `PROTOCOL.md`, committed with the 30 briefs before any design was made (public commit `4d553e7`; the addendum on the mechanical check at `650271b`, before any design was read). Base: RAG v3 at app commit `829a3aa` (round 9). 120 designs (30 briefs x Claude Haiku 5.5 and Claude Sonnet 5.5 x no base / base), 120 blind reviews (Claude Opus 5.5 and ChatGPT). No brief, design or review is missing; nothing was dropped or re-run because of a score. Six calls failed once and were retried by the script as the protocol allows (5 design calls, 1 review that came back as broken JSON).

## Primary measure

Overall score, base minus none, mean per brief: **+3.88 points** (none 3.24, base 7.12). The base is ahead on **30 of 30 briefs**; the smallest difference is +1.75 and the largest +5.75. Exact sign-flip permutation test, two-sided: only 2 of the 2^30 sign patterns are as extreme, **p = 0.000000002. Significant at 0.05.** (`RESULT.json` shows 0 because the script rounds to four places.)

By the rule fixed in advance: a gain above the 0.75 we called worth having, and shown.

## Secondary (no claim of significance)

| | No base | Base |
|---|---|---|
| Overall | 3.24 | 7.12 |
| Truth to the creator | 2.94 | 7.12 |
| Fit, on what would be played | 4.38 | 7.35 |
| Wishes promised although the limits rule them out (sum over 120 reviews) | 353 | 63 |
| Wishes changed or dropped, and the design says so | 135 | 317 |
| Wishes changed or dropped silently | 66 | 60 |
| Would build: Claude (of 60) | 0 | 60 |
| Would build: ChatGPT (of 60) | 2 | 58 |

By designer, overall: Haiku 3.13 to 6.27; Sonnet 3.35 to 7.97. By reviewer, overall: Claude 3.27 to 7.53; ChatGPT 3.22 to 6.70. Both designers and both reviewers agree on the direction. The stronger designer gains more from the base (+4.62) than the weaker one (+3.14), and on truth to the creator the weaker designer with the base reaches only 5.63.

Silent changes, which went up with the base in the first test (24 to 47), are level here (66 to 60), while changes that the design states rose from 135 to 317.

**What the first test found, counted as promised.** No base design is a custom game (0 of 60; the first test had 3 of 24). No brief has the base behind, so there is no losing brief to trace to a wrong structured brief. The interview model marked a wish as outside the engines in 9 of the 30 briefs and gave none of them a decision, so none switched to custom mode.

## The check that needs no reviewer (`mech.mjs`, `MECH.json`)

| | No base | Base |
|---|---|---|
| Designs that are a custom game (of 60) | 0 | 0 |
| Designs with at least one number the engine cannot take (of 60) | 22 | 14 |
| by Haiku (of 30) | 14 | 8 |
| by Sonnet (of 30) | 8 | 6 |

The base lowers the count and does not remove it. The 14 breaks with the base are of three kinds, and all three are things to repair:

- **7 plans give a number of boards or chapters outside 3 to 6** (Haiku 6, Sonnet 1): "1" for a tactics game four times, and 9, 24 and 38 for a battle. The designer wrote something else into the plan's count (one game, or the number of enemies) although the limits state the range. The real tool rejects such a plan at the prototype step and asks again; this harness has no such step, so the numbers stand here.
- **4 plans set a turn cutoff as long as the whole play** (2 minutes of play, a 120 s turn), which the structured brief contradicts.
- **3 plans by Sonnet have 14 to 16 hazards** where the engine takes 12.

Without the base the commonest break is the number of checkpoints (12 of the 25).

## Per brief (overall, mean of 4 reviews)

| Brief | No base | Base | Difference |
|---|---|---|---|
| hotel-lobby-gambit | 2.25 | 8.00 | +5.75 |
| logic-seminar-boards | 2.25 | 8.00 | +5.75 |
| escape-room-warmup | 2.25 | 7.75 | +5.50 |
| junior-chess-club | 2.25 | 7.75 | +5.50 |
| cafe-floor-patrol | 3.00 | 8.25 | +5.25 |
| bakery-counter-knights | 2.50 | 7.50 | +5.00 |
| scout-hall-quest | 2.00 | 7.00 | +5.00 |
| football-fundraiser-dash | 3.00 | 7.75 | +4.75 |
| science-centre-heist | 2.75 | 7.50 | +4.75 |
| flatmates-troll-night | 3.50 | 8.00 | +4.50 |
| pensioners-chess-corner | 2.50 | 7.00 | +4.50 |
| uncle-boss-birthday | 2.75 | 7.25 | +4.50 |
| quiet-knight-board | 3.25 | 7.25 | +4.00 |
| youth-hall-exodus | 3.00 | 7.00 | +4.00 |
| slow-sword-therapy | 2.25 | 6.00 | +3.75 |
| dentist-waiting-trail | 4.25 | 7.75 | +3.50 |
| museum-kiosk-voyage | 3.75 | 7.25 | +3.50 |
| office-quarter-sprint | 4.00 | 7.50 | +3.50 |
| granny-garden-stroll | 5.00 | 8.25 | +3.25 |
| library-saga-night | 4.25 | 7.50 | +3.25 |
| trade-fair-stand | 3.25 | 6.50 | +3.25 |
| wedding-reception-duel | 2.75 | 6.00 | +3.25 |
| care-home-meadow | 3.50 | 6.50 | +3.00 |
| physio-steps-path | 3.25 | 6.25 | +3.00 |
| dance-studio-steps | 3.75 | 6.50 | +2.75 |
| gym-agility-course | 3.50 | 6.25 | +2.75 |
| living-room-dragon | 3.00 | 5.75 | +2.75 |
| warehouse-safety-walk | 4.50 | 6.75 | +2.25 |
| gallery-pilgrim-route | 4.00 | 6.00 | +2.00 |
| fractions-trail-dash | 5.00 | 6.75 | +1.75 |

## How to read this next to the first test

| | First test (7 Dec) | Second test (8 Dec) |
|---|---|---|
| Base | round 8 (`90364ec`) | round 9 (`829a3aa`) |
| Briefs | 12 | 30 |
| Overall, none to base | 4.02 to 5.77 | 3.24 to 7.12 |
| Difference | +1.75 | +3.88 |
| Briefs for the base | 9 of 12 | 30 of 30 |
| p | 0.076 | 0.000000002 |

The two tests are not pooled. The difference between them has two possible sources that this design cannot separate: the round 9 repairs (in the first test, the nine briefs whose structured brief was right had a mean difference of +3.28, close to what is seen here), and the briefs themselves, which are a new draw from the same writer.

## Limits

- Reviewers and designers are AI models, three of the four from the Claude family, and Claude built the base. Nobody built or played a game.
- **The reviewers can tell the two designs apart by content.** They are not told that one design had help, and card ids and words about cards are removed, but 47 of the 60 base designs say "the engine" somewhere and none of the designs without the base does. A design that knows the engine's numbers reads differently from one that does not; that is the effect being measured, and it also means the review is blind to the arm's name, not to its nature.
- The reviewers are given the engine's real limits and score promises against them. The base prints the same limits to the designer. So a large part of this result is: **a designer who is told what the tool can build designs something the tool can build.** The test does not separate the cards from the limits and the facts; the earlier three-way test (`../blind-test/RESULT.md`) and the loop notes suggest the limits and facts carry most of it.
- The arm without the base is told what the tool builds in five lines and nothing more. A product would tell it more than that even without a knowledge base, so "no base" here is a floor, not a competitor's product.
- The creators are invented by a model and answer once in writing.
- Round 9 was made after seeing the first test's failures. This test shows those repairs hold on 30 new briefs; it is not evidence about briefs unlike these.

## What follows

1. The count in the plan needs a name the designer cannot misread ("boards", "chapters", "checkpoints" for the chosen genre, not "units"), and the weaker designer needs the range next to the field.
2. A turn cutoff equal to the whole play should be caught in the facts, not only by the app's check.
3. The hazard ceiling (12) should be printed in the runner's limits line; today it is only in the schema.
4. The weaker designer's truth score with the base (5.63) is the lowest number on the base side: it still changes or promises things without saying so.
5. A person building and playing even a few of these designs remains the missing evidence.
