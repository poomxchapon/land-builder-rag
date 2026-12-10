# Hold-out test: new briefs, with and without the knowledge base (written 7 Dec 2026, before any brief or design exists)

**Why.** The comparisons in `claude-loop/COMPARISON.md` are on five briefs that the base was repaired against, and two of their three passes were designed after seeing results. This test uses briefs nobody in the loop has seen and a measure fixed here, in advance.

**Base.** RAG v3 at app commit `90364ec` (the pinned copy), public `02c52ad`. Nothing in the base changes until the test is finished and written up.

**Briefs.** 12, written in one call by Claude Opus 5.5 with tools off. It is given only the five-line description of what the tool builds and the list of interview questions; it sees no card, rule, limit, earlier brief or code. Each brief is a creator's pitch and their interview answers, a game the tool can build: 6 for PC, 6 for Quest mixed reality, with different players, places and purposes, and at least 4 with a rule about time. No brief is edited or dropped after it is written; if one turns out to be outside the engines it stays in and is reported.

**The structured brief** (platform, floor, players, timing fields) is filled by Claude Opus 5.5 from the pitch and interview only, as the interview step does. Code keeps a quoted field only when the quote is found in the creator's words. The list of the creator's wishes is made by Claude Opus 5.5 from the pitch and interview only (`wishes.mjs` of the earlier comparison, unchanged).

**Designers.** Claude Haiku 5.5 and Claude Sonnet 5.5. Neither took part in the loop.

**Arms.** For every brief and designer, two designs, each made in the same three calls in sequence (options, prototype, build) with the same prompts:
- **none**: no material from the base.
- **base**: at each step the block RAG v3 prints for that step (cards, facts, limits), for the option the designer itself picked.
The only difference between the arms is that block. 48 designs.

**Reviewers.** Claude Opus 5.5 and ChatGPT (Codex CLI), blind: the two designs of a brief and designer as A and B in an order fixed by a hash, card ids and every word about cards removed, the "used" notes removed. They are given the engine's real limits and the wish list. The wording is pass 3 of the earlier comparison, unchanged. 48 reviews.

**Primary measure, fixed now.** The overall score (1 to 10). For each brief, the mean of base minus none over the two designers and two reviewers. Test: exact sign-flip permutation test on the 12 brief differences, two-sided, alpha 0.05. Reported with the mean difference and how many of the 12 briefs favour each arm.

**Secondary, reported without a claim of significance.** Truth to the creator; fit on what would be played; wishes promised although the limits rule them out; which design each reviewer would build; all of these per designer and per reviewer.

**What would count.** As in `PROTOCOL-NEXT.md`: a gain of 0.75 points or more is worth having. A significant result below that is reported as small. A result that is not significant is reported as not shown.

**Known limits, stated before the result.** Reviewers and designers are AI models; three of the four are Claude models, and Claude built the base. The reviewers read the same limits text that the base prints, which favours the base arm on buildability by construction. Nobody builds or plays the games. 12 briefs can detect only a large difference.
