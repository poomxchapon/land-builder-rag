# Next blind test: plan (written 7 Dec 2026, before any brief or design exists)

The first three-way test (`PROTOCOL.md`, `blind-test/RESULT.md`) was inconclusive on its planned measure. This plan takes ChatGPT's review of that test (review round 4, `REVIEW-LOG.md`) and what the result itself showed. Nothing below has been run.

## What is asked

1. **Should the old cards be replaced by v3?** Main comparison: v3 minus old cards.
2. Does the knowledge base help at all? Second comparison: v3 minus no cards.

## What changes from the first test

| | First test | Next test |
|---|---|---|
| Version of v3 | commit `8c34170`, before the review rounds | the head of `feat/rag-v3` on the day the plan is frozen, named in the plan |
| What differs between arms | cards, rules, engine limits given and checked, prompt text | **only the retrieval package.** The designer, the prompt frame, the engine limits block and the code checks are the same in all three arms |
| Briefs | 20, written by the assistant that built v3 | **42 or more** (effect size 0.45 seen, 80% power), written by a model that has not seen the cards, **stratified by the experience asked for**: calm, learning, social, challenge; and by engine, **including timed PC runners**, which the first test lacked |
| Planned measures | overall score | (a) overall score; (b) **challenge and variety that fit the brief**: a calm game scores high when it stays calm and still varies, so pressure is not rewarded by itself |
| Planned subgroup | none | calm briefs against challenge briefs (the first test hinted v3 loses calm ones) |
| Designer and reviewers | designer Claude; reviewers Claude and ChatGPT | designer and reviewers from different model families where possible; at least one reviewer that is not the designer's family decides the main result |
| Human judgement | none | independent human designers score a random third of the plans with the same sheet; one game per stratum is built and played (`results/design-guards/PLAYTEST.md`) |

## Fixed in advance

- One design per brief and arm, each call a new session without tools or memory; the built option is the one the designer recommends.
- Reviewers see A, B, C in a shuffled order per brief and reviewer; card ids, sources and words that point to cards are removed.
- Tests: two-sided paired t-test on (a) for the two comparisons with Holm correction, alpha 0.05, 95% intervals; the same for (b), reported as the second planned family. Everything else is exploratory.
- A failed design starts again, at most 3 tries; usage-limit failures do not count as tries; every failure is logged.
- No briefs, designs or reviews are added after seeing results. The knowledge base is not tuned on these briefs.

## Known limits that stay

Reviewers are still mostly AI models. One design per brief and arm. Holding the checks constant means the test no longer measures the engine-limit check, which the first test already showed works (0 breaks against 2 and 2).
