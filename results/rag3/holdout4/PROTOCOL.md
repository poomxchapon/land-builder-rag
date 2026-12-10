# Fourth hold-out test: do the knowledge cards add anything beyond the engine's limits and the brief's facts? (written 10 Dec 2026, 12:19 UTC, before any brief or design of this test exists)

**Why.** Three tests have shown that designs made with the base are judged better than designs made without it, and that most of the gain is buildability and honesty to the creator. Every write-up has added the same caution: the gain seems to come from the engine limits and the facts of the brief, which are read from code and from the interview, and not from the 1,100 knowledge cards, which are the part that is retrieval in the usual sense. That caution has never been tested. The arm "without the base" was told what the tool builds in five lines, so the earlier tests compare almost nothing against everything. This test takes the base apart.

**Base.** RAG v3 at app commit `d14c2c1` (round 12), in a pinned copy. The same base prints all three arms; only what it is allowed to print differs (`dev/rag3/v3-block.mjs --cards none | rules | all`).

**Arms.** For every brief and designer, the same three calls in sequence (options, prototype, build) with the same prompts as before (`design.mjs`):
- **limits**: the facts of the brief, the engine limits and the model library. No card and no open question. This is what a careful prompt could carry without any retrieval.
- **rules**: the same, plus the cards that a rule routed for this brief (safety, audience, the flow template) and the questions the rules could not settle. No card found by similarity search.
- **full**: the same, plus the cards found by similarity search. This is the base as the tool uses it.

180 designs. There is no arm without the base.

**Briefs, designers, reviewers.** 30 new briefs by Claude Opus 5.5 in one call with tools off, the same prompt as the second and third tests; none edited or dropped. The structured brief and the wish list as before. Designers: Claude Haiku 5.5 and Claude Sonnet 5.5. Reviewers: Claude Opus 5.5 and ChatGPT (Codex CLI), blind, the same wording as before, now with three designs (A, B, C) in an order fixed by a hash (`judge.mjs`, hash prefix `holdout4:`). 120 reviews, each scoring three designs.

**Primary measure, fixed now.** Overall score, **full minus limits**, mean per brief over two designers and two reviewers. Exact sign-flip test on the 30 brief differences, two-sided, alpha 0.05.

**What would count, fixed now.**
- A gain of 0.75 points or more for full over limits, significant: the cards earn their place.
- A difference inside plus or minus 0.75 that is not significant: **no gain from the cards shown.** With 30 briefs and the spread seen in the third test (standard deviation 1.09) this test would find a true gain of 0.75 about nine times in ten, so a null result here is informative, though it is not proof of no effect.
- A significant loss: the cards hurt.

**Two further comparisons, planned, reported with their own tests and no correction for three tests** (so each is to be read with care): rules minus limits (do the rule-routed cards add anything), and full minus rules (does similarity search add anything on top of them).

**Secondary, no claim of significance.** Truth to the creator, fit, the wish counts, which design each reviewer would build, per designer and per reviewer. The check by code (`mech.mjs`), designs with a number the engine cannot take, per arm. Build and play (`build-play.mjs`) for the battle and tactics designs, on the engine of the pinned copy. Length of each arm's block and of each design in words, because the arms differ a great deal in how much the designer is given to read.

**What will be done with the result.** Decided now, so that the result cannot choose the action: if no gain from the cards is shown, the report says so plainly, and the next round of work goes into the facts and limits (and into the missing baseline of the earlier tests) and not into more cards; the cards are not deleted, because one test with two designer models does not show they are useless for every model or every kind of brief. If the rule-routed cards help and similarity search does not, similarity search is switched off by default in the tool. If the cards help, they stay as they are.

**If something fails.** A call that fails is retried up to three times by the script. A brief that still lacks any of its six designs or four reviews is reported as missing and left out; nothing is re-run because of its result.

**Known limits, stated before the result.**
- Every designer and reviewer is an AI model, three of the four are Claude models, and Claude built the base. Nobody plays the games.
- The reviewers are shown the engine's limits, as before. All three arms were also given them, so here that no longer favours one arm.
- The reviewers are told not to reward length, and a longer block may still produce a longer design that reads as more thorough. Lengths are reported.
- A card can help in ways these reviewers do not score (a safety rule for children or older players that only matters when a real person plays). A null result here does not cover that.
- Two designer models. A weaker or a different model might use the cards differently.
- Three comparisons are made on the same designs; only the first is the primary one.
