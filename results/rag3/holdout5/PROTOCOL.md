# Fifth hold-out test: does a lean card set (RAG v4) do better than the full one (RAG v3)? (written 1 Jan 2027, 13:25 UTC, before any brief or design of this test exists)

**Why.** The fourth test showed no gain from the knowledge cards beyond the engine limits and the facts of the brief (full minus limits -0.34, p = 0.11), and after the result the smaller designer model looked worse with cards (5.80 without, 5.00 with). The protocol of that test said the cards would not be deleted and that the comparison could be run again. This test asks whether printing far fewer cards removes the loss.

**What was changed, and from what.** The 30 briefs of the fourth test are now development material: their designs and reviews were read to choose the change (`../holdout4/card-analysis.mjs`, `CARD-ANALYSIS.json`, written after that result). They are not used again as a test. What was seen there:
- Designs with the two cards about a run that ends before the finish (57 of 120 designs) scored 0.75 below their limits-only partner; designs without them were level (+0.02).
- The reviewers struck out, again and again, a timeline stretched over minutes for a walk that takes seconds, and hazards switched on in time windows. These came from flow templates and from those two cards, not from the brief.
- Cards found by similarity search were cited by the designer for about half of the times they were shown (52%), against 85% for the cards printed for every brief, and made no difference to the score.
- The few cards that went with a higher score were fired by a fact about the people (older or unsteady players, first-time public players).

**RAG v4, "lean"** (`dev/rag3/v3-block.mjs --cards lean`, app commit `4a0c35d`, pinned copy). The base is the same 1,114 cards; nothing is deleted. The switch only chooses what is printed:
- Only cards that a rule fired from a fact of this brief (an audience, a space, a wish the engines cannot build). At most 4 per step.
- Not printed: cards printed for every brief, cards found by similarity search or the graph, worked examples and flow templates, the two cards about a run that ends before the finish, and the open questions.
- The cards come after the facts, the limits and the model library, not before them.
On the fourth test's steps this prints 1.7 cards per step on average (none in 43 of 180 steps), against 6 to 10.

**Arms.** For every brief and designer the same three calls in sequence (options, prototype, build) with the same prompts as before (`design.mjs`):
- **limits**: the facts of the brief, the engine limits and the model library. No card.
- **full**: RAG v3 as the tool uses it today (`--cards all`).
- **lean**: RAG v4 as described above.

180 designs. All three arms are printed by the same pinned copy.

**Briefs, designers, reviewers.** 30 new briefs by Claude Opus 5.5 in one call with tools off, the same prompt as the second, third and fourth tests; none edited or dropped. Designers: Claude Haiku 5.5 and Claude Sonnet 5.5. Reviewers: Claude Opus 5.5 and ChatGPT (Codex CLI), blind, the same wording as before, three designs as A, B, C in an order fixed by a hash (`judge.mjs`, hash prefix `holdout5:`). 120 reviews.

**Primary measure, fixed now.** Overall score, **lean minus full**, mean per brief over two designers and two reviewers. Exact sign-flip test on the 30 brief differences, two-sided, alpha 0.05.

**Power, stated now.** If lean only wins back what full lost in the fourth test (about 0.34), this test will find it about four times in ten (30 briefs, standard deviation about 1.1). It would find a gain of 0.75 about nine times in ten. A result that is not significant is therefore likely even if lean is truly a little better, and will be reported as "not shown", not as "no difference".

**What will be done with the result, decided now.**
- Lean is significantly better than full: lean becomes what the tool prints by default.
- No significant difference between lean and full, and lean is not significantly worse than limits: lean still becomes the default, because it gives the designer about 40% less to read for the same measured quality and keeps the cards about people's safety. The report says that a gain was not shown.
- Lean is significantly worse than full, or significantly worse than limits: lean is not adopted. The tool keeps printing as it does, and the next step is the limits-only print as the candidate default.
In every case the cards stay in the base.

**Four further comparisons, planned, each with its own test and no correction** (to be read with care): lean minus limits; full minus limits (does the fourth test's direction repeat on new briefs); lean minus full for designs by Haiku only, and for designs by Sonnet only (the fourth test hinted that the smaller model is the one that loses with cards; this is the planned check of that hint).

**Secondary, no claim of significance.** Truth to the creator, fit, the wish counts, which design each reviewer would build, per reviewer. The check by code (`mech.mjs`), designs with a number the engine cannot take, per arm. The two text counts (`text-counts.mjs`): ranges in the build plan, and flows that give clock times. Length of each arm's block and of each design in words (`lengths.mjs`). Building and playing the games by code is **not** part of this test: in the fourth test it was stopped by the machine for low memory.

**If something fails.** A call that fails is retried up to three times by the script. A brief that still lacks any of its six designs or four reviews is reported as missing and left out; nothing is re-run because of its result.

**Known limits, stated before the result.**
- Every designer and reviewer is an AI model, three of the four are Claude models, and Claude built the base and chose the change. Nobody plays the games.
- The lean rule was chosen from one test of 30 briefs after its result was seen. Several of its parts were chosen together, so this test cannot say which part matters (fewer cards, which cards, or their place after the limits).
- The cards that lean keeps are about people and safety. These reviewers may not score what such a card is for; a real player would.
- Two designer models.
- Five comparisons are made on the same designs; only the first is the primary one.
