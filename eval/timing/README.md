# Timing benchmark: can play end before the player finishes?

The timeout card (`rv-race-not-finished`) is sent only when the answer is yes. `src/timing.mjs` reads the answer from the creator's words. These files measure how well.

| File | What it is |
|---|---|
| `set-a.json` | 72 briefs (24 yes, 24 no, 24 unknown, 12 in Thai), written and labelled by Claude Sonnet 5.5 without seeing any code |
| `set-b.json` | 90 briefs (30 each, 18 in Thai), by Claude Opus 5.5, asked to make a third of each label hard |
| `set-c.json` | 90 briefs (30 each, 18 in Thai), by Claude Opus 5.5, asked to write what real creators type: 57 plain, 33 hard (`hard` field) |
| `score-*.json` | the scores below as saved at the time |
| `llm-c-*.json` | what a model answers on set C when it must copy the creator's words as evidence |

Run: `node eval/timing-bench.mjs ./timing/set-c.json --list`

## Results (7 Dec 2026)

"Round 2" is the word list pushed after review round 2. "Wrong and certain" is the costly mistake: a wrong yes sends the card as a fact, a wrong no hides it. A wrong "unknown" only passes the question to the designer.

| Step | Set | Round 2 | Round 3 | Wrong and certain (round 2 → 3) |
|---|---|---|---|---|
| 1. New classifier written, set A never seen | A | 30 / 72 (42%) | 54 / 72 (75%) | 7 → 3 |
| 2. Tuned on the mistakes of set A | A | | 71 / 72 (99%) | → 1 |
| 3. Set B, never seen | B | 35 / 90 (39%) | 60 / 90 (67%) | 9 → 6 |
| 4. Tuned on set B's certain mistakes only | B | | 76 / 90 (84%) | → 0 |
| 5. **Set C, never seen, classifier not changed after** | C | 39 / 90 (43%) | **69 / 90 (77%)** | 11 → 6 |

On set C: 48 of 57 plain briefs and 21 of 33 hard ones; 12 of 18 Thai briefs.

**A model reading the same set C** (texts only, labels hidden, quote checked by code): Claude Haiku 5.5 90 / 90, Claude Opus 5.5 90 / 90, every quote found in the brief.

## What this means

- Word patterns went from 43% to 77% on briefs they had never seen, and the tuned score (99%) says nothing: only steps 1, 3 and 5 are fair numbers.
- Patterns cannot read a clock told through the story ("the oxygen meter drains", "the ice cream van leaves"). They mostly answer "unknown" there, which is the safe side.
- So the patterns are the fallback. The first source is now a structured answer in the brief (`cutoff`, `cutoff_quote`, `turn_seconds`), filled by the interview model from the creator's words; code checks that the quote is in what the creator typed. In the build step the approved plan (`time_limit_s`, `turn_limit_s`) goes first.

## Limits

- The sets were written and labelled by Claude models, and the two models that scored 90 / 90 are Claude models: they share the writer's reading of the definitions. No human labelled the sets.
- The sets are balanced (a third per label). Real briefs are mostly "unknown".
- Step 4 changed patterns after looking at set B, so only set C measures the final classifier, once.
