# RAG v3: checked against the engine, sourced, and given the engine's limits

1 to 7 December 2026. Started from an outside review (ChatGPT) that compared two design conversations and asked for a review step with sources, and from our own study of 30 briefs, where four chess designs planned guard beats the engine cannot run.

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

## 6. Three-way blind test on 20 new briefs (finished 7 Dec)

Plan fixed before any design was made (`results/rag3/PROTOCOL.md`); full result in `results/rag3/blind-test/RESULT.md`.

| | No cards | Old cards | RAG v3 |
|---|---|---|---|
| Overall score (1 to 10, two blind reviewers) | 6.38 | 6.70 | 7.13 |
| Challenge and variety (exploratory) | 5.83 | 5.70 | 7.35 |
| Designs that break an engine limit | 2 | 2 | 0 |

- **Main result: not significant.** v3 minus no cards +0.75 (95% interval -0.04 to +1.54, p = 0.06, Holm 0.12); v3 minus old cards +0.43 (p = 0.29). About 42 briefs would be needed to settle a difference of this size.
- Exploratory: v3 is clearly ahead on challenge and variety (+1.5 and +1.65, better in 16 and 17 of 20 briefs), the thing its prompt and its handling of skilled players were built for. The other scores do not differ from the old cards.
- Claude prefers v3 more than ChatGPT does (+1.1 against +0.4 over no cards), and the designer is Claude.

## 7. Review loop with ChatGPT (2 to 7 Dec)

ChatGPT reads this branch, redesigns one test game with it and reviews the knowledge base; Claude checks every point before changing anything (`results/rag3/REVIEW-LOG.md`). Five rounds so far. What they changed:

- A lesson from our own design reviews (what happens when time runs out before the player finishes) was in the index but never retrieved; it is now a rule.
- The rule first fired on race words, then on a word list for cutoffs, and is now decided by **timing facts** (`src/timing.mjs`): match length, turn length and cutoff are three things; the creator's structured answer goes first, then the approved plan, then word patterns as a fallback.
- The fallback was measured on briefs it had never seen (`eval/timing/README.md`): 43% right before round 3, 77% after; a model that must quote the creator's words got 90 of 90. So the structured answer, filled by the interview model with a quote that code checks, is the first source.
- Round 4 asked whether the timed thing really ends the run (a bonus deadline, lights that dim for atmosphere). On 30 unseen pairs the patterns got 24 of 60 even after the fix, a model with a checked quote 57 of 60. When sources disagree the creator's words win and the disagreement is reported: a plan can no longer add a cutoff the creator ruled out.
- Round 5 took the last step: word patterns alone never decide. They give a hint and the creator's sentence as a clue, and the card becomes a pointed question unless a structured answer with a valid quote, or the approved plan, confirms it. A later message from the creator replaces an earlier one, and an open disagreement stays open through routing.
- A card's label in the prompt (RULE, sourced, from our design reviews, advice) comes from what it rests on, not from how it was found.
- Rules that say nearly the same thing share a topic and take one slot; a rule that rests on a fact of the brief is not crowded out.
- The design check no longer confuses match length with turn length.

Retrieval on the 36-step development set after round 5: precision 0.81, essential recall 0.72.

## Limits

LLM checks, labels and reviewers, not human designers. The audit only searched the pages listed; a card without support there may still be right. The retrieval test is a development set. Nobody has played the games.
