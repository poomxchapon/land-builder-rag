# Fourth hold-out test: result (10 Dec 2026)

**Question.** Do the knowledge cards add anything beyond the engine limits and the facts of the brief?

Protocol: `PROTOCOL.md`, committed before any brief existed (public commit `47db761`); the 30 briefs at `da0f97b`, before any design. Base: RAG v3 at app commit `d14c2c1` (round 12 plus a switch that leaves cards out of the printed block). 180 designs (30 briefs x Claude Haiku 5.5 and Claude Sonnet 5.5 x three arms) and 120 blind reviews (Claude Opus 5.5 and ChatGPT, each shown the three designs of one brief and designer as A, B, C in a hashed order). Nothing is missing. Six calls were retried by the scripts because the answer was not valid JSON (five designs, one review); none was re-run because of its result.

The three arms are the same base printing more or less of itself:

| Arm | What the designer is given | Cards per step (mean) | Words per step (mean) |
|---|---|---|---|
| **limits** | the brief's facts, the engine limits, the model library; no card | 0 | 1,029 to 1,319 |
| **rules** | the same, plus the cards a rule routed | 4 to 5 | 1,966 to 2,216 |
| **full** | the same, plus the cards found by similarity search (the base as the tool uses it) | 6 to 10 | 2,127 to 2,947 |

The designers picked a walking course 40, 42 and 39 times, a tactics game 12, 11 and 12 times, and a battle 8, 7 and 9 times (limits, rules, full).

## Primary measure: reviewed overall score, full minus limits

| | limits | rules | full |
|---|---|---|---|
| Overall (mean of 120 scores) | **6.43** | 6.09 | 6.09 |
| Fit to how it will be played | 6.67 | 6.36 | 6.49 |
| Truth to the creator | 6.92 | 6.75 | 6.54 |

Full minus limits, mean per brief: **-0.34**. 10 briefs favour full, 19 favour limits, 1 is level. Exact sign-flip test, two-sided: **p = 0.11.** The 30 differences run from -2.00 to +1.50 with a standard deviation of 1.11, which puts a rough 95% interval at -0.75 to +0.07.

By the rule fixed in advance (a gain of 0.75 or more, significant, means the cards earn their place; anything within 0.75 and not significant means no gain shown): **no gain from the cards is shown.** The direction is against the cards, and the interval leaves little room for a gain of the size we said would matter. It is not proof that the cards do harm: the difference is not significant.

The two other planned comparisons:

| | Mean difference | Briefs for / against / level | p |
|---|---|---|---|
| rules minus limits | -0.34 | 10 / 15 / 5 | 0.23 |
| full minus rules | 0.00 | 12 / 13 / 5 | 1.00 |

Similarity search adds nothing measurable on top of the rule-routed cards, in either direction.

## Secondary measures (no claim of significance)

**Wishes of the creator, counted by the reviewers (sum over 120 reviews):**

| | limits | rules | full |
|---|---|---|---|
| Delivered | 1,400 | 1,381 | 1,387 |
| Changed and said so | 238 | 250 | 240 |
| Changed silently | 87 | 82 | 89 |
| Promised but impossible | 54 | 67 | 64 |

**Which design the reviewer would build (60 picks each):** Claude Opus 20 / 18 / 22; ChatGPT 29 / 16 / 15 (limits / rules / full).

**The check by code** (`MECH.json`): designs with a number the engine cannot take: limits 0 of 60, rules 4 of 60, full 1 of 60. Paired limits against rules: 0 against 4, exact sign test p = 0.125. All five breaks are the same kind: a walking course with a stop or hazard placed closer than 0.6 m to the edge of the room. No design in the limits arm did that.

**Text counts** (`text-counts.mjs`): designs whose build plan gives a range in place of one number: 1 / 0 / 3. Prototypes that give clock times for the flow: 5 / 12 / 16. None runs over the length of the go.

**Lengths** (`LENGTHS.json`): the designs are about the same length, 2,163 / 2,281 / 2,322 words on average, while the block the designer reads is two to three times longer with cards. Length did not buy a better score here.

**Built and played by code: incomplete** (`BUILD-partial.out`). The tool's build step turned all 59 battle and tactics designs into a game file the engine accepts: 20 of 20 (limits), 18 of 18 (rules), 21 of 21 (full); none was refused. The play step was stopped by the machine for low memory after 20 of the 59 games: the test player finished 6 of 7 (limits), 6 of 6 (rules) and 7 of 7 (full). The other 39 were not played, and no summary file was written. This measure is therefore not reported as a result; it can be finished by running `build-play.mjs` again.

## Post hoc (written after the result was seen; `posthoc.mjs`, `POSTHOC.json`)

Not in the protocol. Eight tests without correction, to be read as description and as a hint for the next test, not as a finding.

| Overall, per brief | full minus limits | rules minus limits |
|---|---|---|
| Designs by Haiku | -0.80 (9 for, 18 against; p = 0.056) | -0.87 (9 for, 21 against; p = 0.052) |
| Designs by Sonnet | +0.12 (12 for, 12 against; p = 0.64) | +0.18 (13 for, 12 against; p = 0.49) |
| Reviewed by Claude Opus | -0.33 (p = 0.29) | -0.30 (p = 0.38) |
| Reviewed by ChatGPT | -0.35 (p = 0.10) | -0.38 (p = 0.18) |

Mean scores by designer: Haiku 5.80 / 4.93 / 5.00, Sonnet 7.07 / 7.25 / 7.18 (limits / rules / full). Both reviewers picked the limits design for most of Haiku's briefs (Claude Opus 15 of 30, ChatGPT 18 of 30) and neither did for Sonnet's (5 and 11 of 30).

The pattern suggests that the smaller model does worse when it is given more to read, and the larger one is not helped. Both reviewers lean the same way, so it is not one reviewer's taste. This was not predicted and would need its own pre-registered test.

## What is done with the result

Decided in the protocol before the result:

1. The report says plainly that **no gain from the cards is shown.** In this test the engine limits, the brief's facts and the model library did all the work that was measured.
2. The next round of work goes into the facts and limits and into the missing baseline of the earlier tests (limits written into the prompt, without the tool), not into more cards.
3. **The cards are not deleted.** One test with two designer models and AI reviewers does not show they are useless for every model, every brief, or for a real player. The switch `--cards none|rules|all` stays in the block printer so that the comparison can be run again.
4. Similarity search is not switched off by this test: the protocol tied that step to the case where rule-routed cards help and similarity search does not, and here neither is shown to help.

## Limits

- Every designer and reviewer is an AI model, three of the four are Claude models, and Claude built the base. Nobody played the games.
- A card can help in ways these reviewers do not score, such as a safety rule for children or older players that matters only when a real person plays. A null result here does not cover that.
- Two designer models. The post hoc split by designer shows that the answer may depend on the model.
- The earlier tests compared the whole base with nothing. This test does not change their result; it locates the gain in the part of the base that is read from the engine's code and the brief, not in the retrieved text.

## Files

In this folder: the protocol, the briefs, the scripts, and the summaries (`RESULT.json` with every per-brief score and each reviewer's pick, `MECH.json`, `TEXT-COUNTS.json`, `LENGTHS.json`, `POSTHOC.json`, `BUILD-partial.out`). The 180 design texts and the 120 full review texts are kept outside the public repository for now: with the round 12 base the designs name models from the editor's catalogue (108 of its names appear in them), and the catalogue is not published.
