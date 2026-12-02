# RAG v3: checked against the engine, sourced, and given the engine's limits

1 to 2 December 2026. Started from an outside review (ChatGPT) that compared two design conversations and asked for a review step with sources, and from our own study of 30 briefs, where four chess designs planned guard beats the engine cannot run.

## What changed

| | v2 | v3 |
|---|---|---|
| Cards | 1,035 | 1,104 (69 new, each from a page that was read, with its link) |
| Cards that contradict the engine | 66 (found below) | 0 found by the same check |
| What each card rests on | a source line | `data/provenance.json`: engine, document, named work, our own design sessions, or advice without a source |
| Rules | yes or no | yes, no or **unknown** (a missing room size is not a "no"); room-size rules never apply to PC or a virtual course |
| Engine limits | in some cards | read from the engine's schemas (`src/limits.mjs`, `data/ENGINE-LIMITS.md`), given to the designer and checked in its answer |
| Skilled players | no special handling | beginner, child and senior cards rank lower when the brief says the players are experienced |

## 1. Cards that said the engine works differently

`pipeline/engine-check.mjs` showed 839 cards that talk about the engines, next to the engine's real schemas and rules, to Claude Opus 5.5. A contradiction had to quote the code exactly (checked by code), and a second, separate call had to agree.

**66 cards contradicted the engine** (`data/engine-check.json`). Examples:
- guard beats of 4 to 5 s for children: the engine runs 1.5 to 3.5 s (3 to 3.5 s in MR)
- "the battle engine has exactly three enemy kinds" and "battle has no items": it has six kinds, collect goals and items
- checkpoint counts per room size that differ from the builder's own rules
- a 4 x 4 m floor "for 2 players": after the 0.6 m edge it holds one walking player

Many were written before the engines gained features (v0.17 to v0.19) and were never updated. In the 30-brief study, 14 of the 30 RAG designs received at least one of these cards, and one of them ("guards move on a beat of 3 s or slower") reached 5 of the 6 chess designs. This is a likely cause of the slow-guard plans, not a proven one.

All 66 were rewritten with the smallest change and checked again (`data/engine-fix.json` keeps the old and new text and the reason).

## 2. Where the cards come from

The 421 cards marked "design practice" were each compared with their 6 nearest passages among 1,432: our own documents and 1,062 passages from pages that were read (Meta Horizon MR health and design pages, the 23 Xbox Accessibility Guidelines, the Game Accessibility Guidelines, GameFlow, three works on dynamic difficulty, MDA, a paper on spectators). A model judged support and had to copy an anchor that code found in the passage; a second call had to agree.

**0 of 421 are fully supported, 21 partly.** They stay in the base, marked `advice`, so the designer is told they have no source.

## 3. New cards

`pipeline/distill-web.mjs` wrote 75 cards from those pages, in our own words, with the page, section and link. Each was kept only if its anchor words are in the passage, no run of 8 words is copied, every number is in the passage or the engine limits, a separate call says the passage supports it and the engines can build it, and no card says the same (cosine < 0.88). **69 kept** (`data/cards/web.json`, `data/web-cards.json` lists what was dropped and why). The page text itself is not published.

## 4. Retrieval test (development set)

The 36 recorded design steps of the v2 test. Every card any method would send was graded 0/1/2 by Claude Sonnet 5.5, blind to the method (`results/rag3/eval.json`).

| | Precision | Essential recall | Steps that receive a card the engine contradicts | Cards without a source |
|---|---|---|---|---|
| current (v1 cards, vector search) | 0.73 | 0.52 | 19 of 36 | 65% |
| v2 (new cards, rules first) | 0.80 | 0.73 | 0 | 39% |
| v3 | 0.81 | 0.72 | 0 | 34% |

v3 was tuned on these steps, so this is not a fair test of v3 against v2: it shows v3 is not worse on retrieval. A stronger weight on sourced cards cost recall (0.69), so evidence is now only a tie-breaker. Most of the gain over "current" comes from the corrected cards and the rules.

## 5. Pitch review

A review step for a pitch (and, if there is one, a demo description): the facts are taken out once with where each came from, physical and virtual space are kept apart, a disputed fact cannot decide a rule, one retrieval per area (platform, controls, players, space, challenge, engine), code finds what the pitch already breaks (for example 8 checkpoints on a 4 x 4 m floor that takes 3 to 6), and each finding names its evidence and source. Seven test pitches, including the Midnight Snack Dash case, are in `results/rag3/review-runs/`. The review code needs the design assistant's LLM wrapper, which is not in this repository.

## 6. Not finished

The three-way blind test (`results/rag3/PROTOCOL.md`, fixed before any design was made: 20 new briefs, no cards / old cards / v3, reviewed blind by Claude and ChatGPT) stopped at 53 of 60 designs on a usage limit. No result yet.

## Limits

LLM checks and labels, not human designers. The audit only searched the pages listed; a card without support there may still be right. The retrieval test is a development set. Nobody has played the games.
