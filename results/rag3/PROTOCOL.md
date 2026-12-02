# Three-way blind test of the knowledge base: plan fixed before any design was made (1 Dec 2026)

- 20 new English briefs (`briefs.json`), not used in any earlier study: 5 MR walks, 5 PC battles, 5 PC tactics, 3 Fortal field, 2 LED floor. 60 designs: each brief once per arm.
- Arms: **none** = no cards; **old** = the cards and retriever of the 60-game study (checkout b2a6e83, vector search); **new** = RAG v3 (this branch: corrected cards, 69 new cards, rules with three answers, engine limits given to the designer and checked).
- Designer: Claude Opus 5.5, low effort, the same pipeline (options, prototype, build), every call a new session without tools or memory. The built option is always the one the designer recommends.
- A failed run (rules still broken after two repairs, connection error, no cards in a RAG arm, text not English) starts again from the beginning, at most 3 tries, the same for every arm. Every failure is logged. A brief that lacks one of the three designs is dropped for the comparison it lacks and reported.
- Reviewers: Claude Opus 5.5 and ChatGPT (Codex CLI, its default model). Each sees the brief and the three designs as A, B, C in a shuffled order that differs per brief and per reviewer. Card ids, sources, who-decided-what and any word that points to cards are removed. They are not told about RAG, cards or arms.
- Scores 1 to 10: overall, fits the players, challenge and variety, follows the brief, plan holds together (numbers and rules agree). Plus the one they would build.
- Main measure: overall score, averaged over the two reviewers. Two paired comparisons: new minus none, new minus old. Two-sided paired t-test, Holm correction for the two tests, alpha 0.05, with 95% intervals. Everything else is exploratory.
- Also reported by code, per arm: plans that break an engine limit (`ai/limits.mjs`). The new arm is checked by that same code while it designs, so it must be near 0 there; this shows that the check works, not that the designs are better.
- No briefs, designs or reviews are added after seeing results, and the knowledge base is not tuned on these briefs.
- Known limits: both the designer and one reviewer are Claude; the briefs were written by the assistant that built v3; one design per brief and arm; the "new" arm changes several things at once, so a difference cannot be credited to one of them; nobody plays the games.
