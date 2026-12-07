# Three-way blind test of RAG v3: result (7 Dec 2026)

Plan: `../PROTOCOL.md`, written on 1 Dec before any design was made. 20 new briefs, three designs each (no cards, the old cards, RAG v3), all by Claude Opus 5.5 with the same pipeline. Two reviewers, Claude Opus 5.5 and ChatGPT (Codex CLI), scored each brief's three designs as A, B, C in a shuffled order, without card ids, sources or any word about cards.

The run stopped on 1 Dec at 53 of 60 designs on a usage limit and was finished on 7 Dec. The 7 missing designs (3 of them in the v3 arm) were made with the code as it was on 1 Dec (commit `8c34170` of this branch, before review rounds 1 to 3), so all 20 v3 designs come from the same version. All 60 designs passed on the first try; all 40 reviews were made.

## Main result (fixed in the plan)

Overall score, 1 to 10, mean of the two reviewers:

| No cards | Old cards | RAG v3 |
|---|---|---|
| 6.38 | 6.7 | 7.13 |

| Comparison | Difference [95% interval], paired t-test | p after Holm |
|---|---|---|
| v3 minus no cards | +0.75 [-0.037, 1.537], p = 0.0607, 12 better / 6 worse / 2 equal | 0.1214 |
| v3 minus old cards | +0.42 [-0.394, 1.244], p = 0.2908, 11 better / 7 worse / 2 equal | 0.2908 |

**Overall gains were inconclusive: neither difference is significant at 0.05.** v3 has the highest mean, and the interval for v3 against no cards runs from about zero to +1.5 points, so this test cannot tell a real gain from chance. With the spread seen here (effect size 0.45), about 42 briefs would be needed for 80% power.

## Exploratory (not corrected, read as hints)

| Score | No cards | Old | v3 | v3 minus none | v3 minus old |
|---|---|---|---|---|---|
| players | 6.88 | 7.4 | 7.3 | +0.42 (p = 0.1983) | -0.10 (p = 0.7703) |
| challenge and variety | 5.83 | 5.7 | 7.35 | +1.52 (p = 0.0001) | +1.65 (p = 0.0001) |
| brief | 7 | 7.4 | 7.47 | +0.47 (p = 0.1353) | +0.07 (p = 0.8453) |
| coherence | 6.2 | 6.83 | 6.85 | +0.65 (p = 0.1691) | +0.03 (p = 0.9586) |

- **Both reviewers scored v3 higher on challenge and variety, an exploratory result.** By reviewer, v3 minus no cards and v3 minus old cards: Claude +1.80 and +1.85 (better in 17 and 17 of 20 briefs), ChatGPT +1.25 and +1.45 (16 and 17). ChatGPT recomputed these from the 40 review files in review round 4.
- **Challenge and variety is where v3 differs**: +1.5 against no cards and +1.65 against the old cards, better in 16 and 17 of 20 briefs. v3's prompt tells the designer that a card never removes variety or difficulty, and ranks beginner cards lower for skilled players, so this is the change it was built for. It is one of four exploratory scores, not the planned measure.
- Fit to the players, following the brief and coherence do not differ between the old cards and v3.
- **The reviewers disagree on size.** Claude alone: v3 minus none +1.10 [0.242, 1.958], p = 0.0147, 14 better / 6 worse / 0 equal. ChatGPT alone: +0.40 [-0.464, 1.264], p = 0.3449, 11 better / 8 worse / 1 equal. Claude would build the v3 design in 11 of 20 briefs (old 5, none 4); ChatGPT in 6 (old 8, none 6). They picked the same design in 14 of 20 briefs; their overall scores correlate at r = 0.71. The designer is also Claude, so Claude's larger preference may be a taste it shares with the designer.
- By kind of game (overall, none / old / v3): mr 5.2 / 7.1 / 6.7; battle 7.5 / 6.2 / 7.2; tactics 6.4 / 6.6 / 7.7; fortal 5.67 / 6.67 / 7.17; lane 7.5 / 7.25 / 6.5. v3 is ahead on tactics and the Fortal field and behind on the LED floor; 2 to 5 briefs per kind, so no conclusion.
- Looking at the table below, v3 tends to win the briefs that ask for difficulty (vault-heist, gear-tower, reactor-team, archive-thief) and to lose calm ones (balcony-herbs, river-delta, snow-shrine, paint-rain). This was seen after the fact and needs its own test.

## Engine limits (by code)

Designs whose plan breaks an engine limit: no cards 2, old cards 2, v3 0 (all four are checkpoint counts a small floor cannot take). The v3 arm is checked by the same code while it designs, so 0 shows the check works, not that the designs are better.

## Cost

Input tokens per design: no cards 56630, old 63405, v3 71268 (v3 is 26% more than no cards). Repairs per design: 0.6, 0.6, 0.8. No design had to start again.

## Every brief

Overall score, mean of the two reviewers.

| Brief | Kind | No cards | Old cards | v3 | Claude would build | ChatGPT would build |
|---|---|---|---|---|---|---|
| balcony-herbs | mr | 6 | 8 | 6.5 | old | old |
| river-delta | mr | 6.5 | 8 | 6 | old | old |
| vault-heist | mr | 4 | 5.5 | 6.5 | new | new |
| ward-balloon | mr | 6 | 8 | 7 | old | old |
| bakery-dawn | mr | 3.5 | 6 | 7.5 | new | new |
| clock-fortress | battle | 8 | 6 | 8.5 | new | none |
| coral-guard | battle | 5.5 | 7 | 8 | new | new |
| desert-post | battle | 8.5 | 6 | 7 | none | none |
| snow-shrine | battle | 7.5 | 6 | 5.5 | none | none |
| circus-night | battle | 8 | 6 | 7 | none | none |
| archive-thief | tactics | 7 | 6 | 8 | new | new |
| orchard-bees | tactics | 5.5 | 8 | 7.5 | new | old |
| night-train | tactics | 7.5 | 7 | 7 | none | old |
| tea-house | tactics | 6 | 8 | 8 | new | old |
| gear-tower | tactics | 6 | 4 | 8 | new | new |
| harvest-night | fortal | 4 | 8 | 6 | old | old |
| reactor-team | fortal | 5 | 6 | 7.5 | new | new |
| museum-stars | fortal | 8 | 6 | 8 | new | none |
| paint-rain | lane | 7 | 8 | 5 | old | old |
| rhythm-river | lane | 8 | 6.5 | 8 | new | none |

A design was the single best of its brief 7 times for v3, 6 for the old cards, 4 for no cards.

## Limits

- The v3 tested here is commit `8c34170`, before review rounds 1 to 4; later fixes are not in this result.
- No timed PC runner was among the briefs (the PC briefs were battles and tactics), so the test says nothing about the timeout card the review loop worked on.
- "Challenge and variety" was scored the same way for every brief, so a calm game may have been marked down for being calm. The next plan (`../PROTOCOL-NEXT.md`) scores it against what the brief asked for.
- 20 briefs, one design per brief and arm. Not significant; see above.
- The designer and one reviewer are Claude. The briefs were written by the assistant that built v3.
- v3 changes several things at once (corrected cards, new cards, rules, engine limits, prompt text), so a difference cannot be credited to one of them.
- Blinding: two phrases in one v3 design ("the story card says", "the intro card says", cards inside the game's story) were reworded by the automatic filter. No other design mentioned cards.
- Documents were reviewed. Nobody played the games.

## Files

`designs/` the 60 designs with every model call, its retrieved card ids, repairs and token use · `reviews/` the 40 reviews with the arm behind each letter · `RESULT.json` all numbers · `RESULT-TABLE.json` the per-brief table · code: `judge.mjs`, `run.mjs` in the Land Builder app (not in this repository).
