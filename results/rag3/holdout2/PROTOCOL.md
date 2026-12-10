# Second hold-out test: 30 new briefs (written 8 Dec 2026, before any brief or design exists)

**Why.** The first hold-out test (`../holdout/RESULT.md`) saw +1.75 points for the base on 12 unseen briefs, 9 of 12 briefs in its favour, p = 0.076: not shown. Three briefs went against the base because it repeated what the interview model had filled in wrongly. Those causes were repaired (round 9 in `../claude-loop/LOOP-LOG.md`) and, as promised there, not re-tested on the same briefs. This test asks the same question again on briefs nobody has seen, with the repaired base, and with enough briefs to detect a gain of the size seen.

**Base.** RAG v3 at app commit `829a3aa` (the pinned copy), public `51b21aa`. Nothing in the base changes until this test is finished and written up. Work on the base that goes on meanwhile stays outside the pinned copy and is not part of this test.

**How many briefs.** 30. In the first test the 12 brief differences had a mean of 1.75 and a standard deviation of 3.06 (effect size 0.57). For 80% power at alpha 0.05, two-sided, that needs 26 briefs; 30 leaves a margin. A true gain of 1.25 would be found about six times in ten with 30 briefs, and a true gain of 0.75 less than three times in ten: this test can show a large gain and cannot rule out a small one.

**Briefs.** 30, written in one call by Claude Opus 5.5 with tools off, with the same prompt as the first test except for the numbers (30 briefs; 15 for PC and 15 for Quest mixed reality; at least 10 with a rule about time). The writer sees only the five-line description of what the tool builds and the kinds of interview question; it sees no card, rule, limit, earlier brief or code. No brief is edited or dropped after it is written. A brief that turns out to be outside the engines, or close to one of the earlier 12, stays in and is reported.

**The structured brief** is filled by Claude Opus 5.5 from the pitch and interview only, with the same prompt and the same code as the first test (`structure.mjs`, unchanged). The schema it fills is the one in the pinned base, so it carries the round 9 change (a decision about a wish outside the engines needs the creator's own answer). Nobody reads or corrects a structured brief before the designs are made. The wish list is made the same way as before.

**Designers.** Claude Haiku 5.5 and Claude Sonnet 5.5, as in the first test.

**Arms.** For every brief and designer, two designs, each made in the same three calls in sequence (options, prototype, build) with the same prompts (`design.mjs`, unchanged):
- **none**: no material from the base.
- **base**: at each step the block RAG v3 prints for that step, for the option the designer itself picked.
120 designs.

**Reviewers.** Claude Opus 5.5 and ChatGPT (Codex CLI), blind, with the same wording and the same removal of card ids as the first test (`judge.mjs`; the only change is that the exact test is counted, not listed, because 2^30 cases are too many to list; the script gives 0.0757 on the first test's numbers, the published value). 120 reviews.

**Primary measure, fixed now.** The overall score (1 to 10). For each brief, the mean of base minus none over the two designers and two reviewers. Test: exact sign-flip permutation test on the 30 brief differences, two-sided, alpha 0.05. Reported with the mean difference and how many of the 30 briefs favour each arm.

**Secondary, reported without a claim of significance.** Truth to the creator; fit on what would be played; wishes promised although the limits rule them out; wishes changed silently (the first test saw this go up with the base, from 24 to 47); which design each reviewer would build; all per designer and per reviewer. Also counted, because it is what the first test found: how many base designs are a custom game, and for every brief where the base is behind, whether the structured brief was wrong.

**What would count.** A gain of 0.75 points or more is worth having. A significant result below that is reported as small. A result that is not significant is reported as not shown. The two hold-out tests are reported side by side and are not pooled into one test; any pooled figure is labelled as made afterwards.

**If something fails.** A design or review call that fails is retried up to three times by the script. A brief that still lacks any of its four designs or four reviews is reported as missing and left out of the test; nothing is re-run because of its score.

**Known limits, stated before the result.** As before: reviewers and designers are AI models, three of the four are Claude models, and Claude built the base. The reviewers read the same limits text that the base prints, which favours the base arm on buildability by construction. Nobody builds or plays the games. The creators are invented by a model, and the interview is one pass of written answers, not the live back-and-forth of the real tool. Round 9 was made after seeing the first test's failures, so this test is also a test of whether those repairs hold on new briefs.

## Addendum (8 Dec 2026, 22:44 UTC): a check that needs no reviewer

Written while the designs were being made, before any design of this test was opened, reviewed or scored. Committed before the reviews start.

Every limit above ends with "nobody builds or plays the games", and both reviewers are models. One part of buildability can be checked by code alone, so it is added as a **secondary** measure (`mech.mjs`): for each of the 120 designs, the genre of the option the designer picked and the numbers of its plan are checked against the engine at the pinned commit, with the app's own checks:

- the picked option is one of the three kinds of game the tool builds (otherwise it is counted as a custom game);
- the number of checkpoints, chapters or boards is in the engine's range (for a mixed reality walk, the range for that floor);
- the number of hazards is in the engine's range;
- a guard beat written in the prototype is in the engine's range; coordinates written in the build plan are inside the floor's margin;
- the plan's time limit and turn cutoff do not go against the structured brief.

Reported per arm and per designer: designs that are a custom game, designs with at least one break, and the number of breaks. No test of significance.

**What this check is not.** It reads a handful of numbers, not the design: a design can pass it and still be a poor game, or promise in its text something the engine lacks. It favours the base arm by construction, because the base prints these ranges and the other arm is told only the five-line description of the tool. A design without the base may also have meant something else by "units". So it answers one narrow question: without the base, how often does a designer hand the tool a plan it cannot take? The same script was run on the first test's designs after the fact (`MECH-first-test.json`): 12 of 24 designs without the base had a break, and with the base 5 of 24 had a break and 3 of 24 were a custom game. That figure was seen before this addendum was written.
