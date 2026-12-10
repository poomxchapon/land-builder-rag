# Timing benchmark: can play end before the player finishes?

The timeout card (`rv-race-not-finished`) is sent only when the answer is yes. `src/timing.mjs` reads the answer from the creator's words. These files measure how well.

| File | What it is |
|---|---|
| `set-a.json` | 72 briefs (24 yes, 24 no, 24 unknown, 12 in Thai), written and labelled by Claude Sonnet 5.5 without seeing any code |
| `set-b.json` | 90 briefs (30 each, 18 in Thai), by Claude Opus 5.5, asked to make a third of each label hard |
| `set-c.json` | 90 briefs (30 each, 18 in Thai), by Claude Opus 5.5, asked to write what real creators type: 57 plain, 33 hard (`hard` field) |
| `set-d.json` | 60 briefs in 30 pairs (6 pairs in Thai), by Claude Opus 5.5: the scope set, see below |
| `timing-round3.mjs` | the reader as pushed after round 3, kept for the comparison on set D |
| `round4-cases.mjs` | the briefs ChatGPT reported in round 4, each with a paired variant |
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

## Set D: scope (review round 4)

ChatGPT showed that a timed phrase was read as a cutoff even when it only decides a bonus, changes the scenery or was withdrawn. The reader was fixed for its five briefs, then measured on `set-d.json`: 30 pairs written by Claude Opus 5.5 without seeing any code. In each pair the same kind of timed event ends the run in one brief and does not in the other, so a reader that only spots timing words gets half. Run: `node eval/timing-scope.mjs`

| Reader | Briefs right | Pairs with both right | Wrong and certain | Answered unknown |
|---|---|---|---|---|
| Patterns after round 3 | 28 / 60 | 3 / 30 | 9 | 23 |
| Patterns after round 4 | 24 / 60 | 2 / 30 | 7 | 29 |
| Claude Haiku 5.5, quote checked | 57 / 60 | | 1 | 2 |
| Claude Opus 5.5, quote checked | 53 / 60 | | 0 | 7 |

**The round 4 pattern fix did not generalise.** It passes the five reported briefs and their pairs and is no better than before on new ones (it is a little more careful: fewer wrong and certain, more unknown). Scope is a question of meaning, and the patterns cannot answer it. A model can.

## What this means

- Word patterns went from 43% to 77% on briefs they had never seen, and the tuned score (99%) says nothing: only steps 1, 3 and 5 are fair numbers.
- Patterns cannot read a clock told through the story ("the oxygen meter drains", "the ice cream van leaves"). They mostly answer "unknown" there, which is the safe side.
- After set D the patterns are trusted even less: when a structured answer and the patterns disagree about its quote, the patterns win only if the whole of the creator's words reads the same way; otherwise the answer is unknown and the designer asks.
- So the patterns are the fallback. The first source is now a structured answer in the brief (`cutoff`, `cutoff_quote`, `turn_seconds`), filled by the interview model from the creator's words; code checks that the quote is in what the creator typed. In the build step the approved plan (`time_limit_s`, `turn_limit_s`) goes first.

## After round 5: the patterns no longer decide

Following set D and ChatGPT's round 5 review, `timingFacts` returns `unknown` whenever the only evidence is a pattern match, with the match kept as `hint` and the creator's sentence as `clue` for a pointed question. So the scores on this page describe the **hint**, not what is sent to the designer as a fact. A cutoff is a fact only when the structured answer's quote holds up (the creator's words, long enough to show what happens to play, not reading as the opposite, not replaced by a later message) or, in the build step, when the approved plan says so. `round5-cases.mjs` holds the conflict cases; `../power.mjs` is the sample size calculation for the next blind test.

## Limits

- The sets were written and labelled by Claude models, and the two models that scored 90 / 90 are Claude models: they share the writer's reading of the definitions. No human labelled the sets.
- The sets are balanced (a third per label). Real briefs are mostly "unknown".
- Step 4 changed patterns after looking at set B, so only set C measures the final classifier, once.
