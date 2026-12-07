# Next blind test: plan (draft 2, 7 Dec 2026, before any brief or design exists)

The first three-way test (`PROTOCOL.md`, `blind-test/RESULT.md`) was inconclusive on its planned measure. This plan takes ChatGPT's review of that test (review round 4) and its review of draft 1 of this plan (round 5, `REVIEW-LOG.md`). Nothing below has been run. **Not frozen yet:** one decision is still open (section 2).

## 1. What is asked, and what would justify switching

**Should the old cards be replaced by RAG v3?** The main comparison is v3 minus old cards, with the rest of the pipeline held constant.

Two planned measures, both for that comparison, tested with Holm correction (alpha 0.05 over the two):

- **(a) overall score**, 1 to 10;
- **(b) fit score**: challenge and variety that fit what the brief asked for, 1 to 10, with the anchors of section 4.

**Decision rule, fixed now.** Switch to v3 when at least one of (a) and (b) is significantly better after Holm **and** the other is not worse (its 95% interval does not lie wholly below zero). The fit score alone can justify switching only under that condition. If neither is significant, the result is "no evidence to switch", whatever the means are.

v3 minus no cards is reported as a secondary comparison (same two measures, its own Holm pair), and decides nothing.

## 2. Sample size (reproduce with `node eval/power.mjs`)

Draft 1 took 42 briefs from the effect seen for v3 against **no cards** (0.45). The main comparison here is v3 against **old cards**, where the first test saw +0.43 points with a standard deviation of the paired differences of 1.75: an effect size of 0.24.

| Smallest gain worth switching for (points of 10) | Effect size | Briefs, two planned measures with Holm (alpha 0.025, 80% power) |
|---|---|---|
| 0.43 (what the first test saw) | 0.25 | 160 |
| 0.5 | 0.29 | 119 |
| **0.75** | 0.43 | **54** |
| 1.0 | 0.57 | 32 |

**Open decision (Poom and the supervisor): the smallest gain worth switching for.** Proposed: **0.75 points, 54 briefs.** Reason: v3 costs 12% more input tokens than the old cards and needs its cards kept in step with the engine, so a gain under three quarters of a point is not clearly worth the upkeep; and 54 briefs with three designs each is about the largest run one account's limits allow in a few days. The cost of this choice is stated: a true gain of 0.5 would be found less than half the time. If the answer must also cover gains of 0.5, the plan needs 119 briefs.

## 3. What changes from the first test

| | First test | Next test |
|---|---|---|
| Version of v3 | commit `8c34170`, before the review rounds | the head of `feat/rag-v3` on the day the plan is frozen, named in the plan |
| What differs between arms | cards, rules, engine limits given and checked, prompt text | **only the retrieval package.** The designer, the prompt frame, the engine limits block and the code checks are the same in all three arms |
| Briefs | 20, written by the assistant that built v3 | the number from section 2, written by a model that has not seen the cards, **stratified by the experience asked for** in equal parts: calm, learning, social, challenge; and by engine, **including timed PC runners** |
| Designer and reviewers | designer Claude; reviewers Claude and ChatGPT, averaged | see section 5 |
| Human judgement | none | see section 6 |

## 4. The fit score: anchors

Reviewers score **what players get to do, measured against what the brief asked for**. A gentle activity is rewarded when the brief asked for calm.

For a brief that asks for calm, rest or no pressure:

| Score | Meaning |
|---|---|
| 1 to 3 | Monotonous (one action repeated with nothing to choose), or the design undermines the calm with pressure the player cannot avoid: a timer, a fail state, a score to chase |
| 4 to 7 | Stays calm and offers some real variation, though activities repeat or the player's choices change little |
| 8 to 10 | Stays calm throughout and offers distinct, self-paced ways to engage (noticing, choosing, arranging), with an easy way to pause or skip |

Example: a garden walk where players choose which herbs to inspect, compare scents and arrange a bouquet can score 9 without any timer.

For a brief that asks for challenge: 1 to 3 = no real decision or one difficulty throughout; 4 to 7 = difficulty rises but stages ask for the same thing; 8 to 10 = each stage asks for something the one before did not, and failure is fair and readable. Learning and social briefs are scored the same way against their own aim (what is learned and practised; what players do with each other).

**Every fit score must cite two concrete player actions from the design and one pressure or pacing check** (what happens if the player stops, or is slow). A score without them is returned to the reviewer once, then dropped.

## 5. Whose scores count

- **Designer:** one model, named when the plan is frozen.
- **Primary reviewer pool:** reviewers that are **not** of the designer's model family, at least two. Their scores are averaged per design; that average is the unit of analysis. A reviewer of the designer's family is run too and reported separately, and decides nothing (in the first test the same-family reviewer preferred v3 by +1.1, the other by +0.4).
- **Calm against challenge:** planned as a difference of effects: (v3 minus old on calm briefs) minus (v3 minus old on challenge briefs), with its 95% interval, on both measures. Reported, not part of the decision rule.
- **Failed designs:** a design that fails three tries (usage-limit failures not counted) stays in the analysis with the lowest score given to any design of that brief by each reviewer, and is listed. Briefs are not dropped. A sensitivity analysis without those briefs is reported next to it.

## 6. People

- **Human designers:** independent of the project, score a random third of the briefs (all three designs of each) with the same sheet and anchors, blind to the arm. Their agreement with the primary pool is reported (correlation and the share of briefs where they would build the same design). They do not enter the decision rule; a clear disagreement is reported as a reason not to trust it.
- **Playtest:** for a small number of briefs, the **same brief** is built in two arms (old cards, v3) with equal implementation effort, and each group plays both in counterbalanced order. This can show which version of one brief plays better. It cannot show which retrieval arm causes better games in general: too few briefs.
- One built game per stratum, as in draft 1, is kept only as a usability check and is not read as a comparison of arms.

## 7. Fixed in advance

- One design per brief and arm, each call a new session without tools or memory; the built option is the one the designer recommends.
- Reviewers see A, B, C in a shuffled order per brief and reviewer; card ids, sources and words that point to cards are removed.
- Two-sided paired t-tests with 95% intervals; Holm within each comparison's pair of measures. Everything not named above is exploratory.
- No briefs, designs or reviews are added after seeing results. The knowledge base is not tuned on these briefs.

## Known limits that stay

Reviewers are still mostly AI models. One design per brief and arm. Holding the checks constant means the test no longer measures the engine-limit check, which the first test already showed works (0 breaks against 2 and 2). With 54 briefs, gains smaller than 0.75 points can be missed.
