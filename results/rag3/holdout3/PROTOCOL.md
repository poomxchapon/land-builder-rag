# Third hold-out test: does the base at round 11 hand the tool fewer plans it cannot take? (written 9 Dec 2026, about 18:40 UTC, before any brief or design of this test exists)

**Why.** The second hold-out test (`../holdout2/RESULT.md`) measured the base at round 9 against no base. Its check by code found that 14 of 60 designs made with the base still carried a number the engine cannot take. Since then two rounds were built and neither was measured:

- **Round 10** (8 Dec): flow templates are sent as the order of events only, without clock times or counts; one go must fit the length the creator gave; where a count is needed the limits ask for one number, never a range.
- **Round 11** (9 Dec, app commit `c20a0c5`): the limits explain the plan's fields from the schema (what `plan.units` counts and its range, the ceiling of 12 hazards, when a turn cutoff applies); and the check no longer calls a turn cutoff wrong when one go is the whole play.

This test asks whether those two rounds did what they were built for, on briefs nobody has seen, and whether they cost anything in the reviewed quality of the design.

**A correction to the second test, made before this one and stated here.** Four of the 14 breaks in the second test were "a turn cutoff as long as the whole play". All four are solo games where the creator gave the length of one attempt, so one go is the whole play and the plan is not wrong: the check was. With the corrected check the second test's counts are 22 of 60 without the base and **10 of 60** with it (`MECH-holdout2-r11-checks.json`; paired, 17 designs where only the no-base design breaks against 5 where only the base design does). This correction favours the base and was made after seeing the result, so both figures are reported wherever the second test is quoted. In this test the corrected check is applied to both arms.

**Bases.** Round 9: app commit `829a3aa` (the pinned copy used in the second test, untouched). Round 11: app commit `c20a0c5`, pinned in a second copy. Neither changes until this test is written up.

**Briefs.** 30 new ones, written in one call by Claude Opus 5.5 with tools off, with the same prompt as the second test (`make-briefs.mjs`, unchanged except its first comment line). The writer sees no card, rule, limit, earlier brief or code. No brief is edited or dropped. A brief close to one of the 42 earlier ones stays in and is reported. The structured brief and the wish list are made as before (`structure.mjs`, unchanged, with the schema of the round 9 copy; the brief schema is the same in both bases).

**Designers.** Claude Haiku 5.5 and Claude Sonnet 5.5.

**Arms.** For every brief and designer, the same three calls in sequence (options, prototype, build), with the same prompts as before (`design.mjs`):
- **r9**: at each step the block the round 9 base prints.
- **r11**: at each step the block the round 11 base prints.
- **r11c** (not a new design; counted by code only): the r11 design is read by the tool's own checks. Where they find a break, the prototype step is asked once more with the errors, and the build step is made again from the corrected prototype. Where they find none, the design is copied unchanged. This is what the real tool does at the prototype step and what the earlier harness lacked. One repair, no second try.

There is no arm without the base: that question was answered by the first two tests and is not asked again. 120 designs, plus the repairs.

**Primary measure, fixed now.** Designs with at least one number the engine cannot take (`mech.mjs`, the corrected checks of round 11, the same list of checks as the second test's addendum), r11 against r9, paired by brief and designer (60 pairs). Test: exact two-sided sign test on the pairs where only one of the two designs has a break, alpha 0.05. Reported with both counts.

**What this test can show.** On the second test's designs the round 9 base had 10 breaking designs in 60. If r9 has about 10 here and r11 removes all of them, the test will show it (10 against 0, p = 0.002). If r11 removes half, it will most likely not reach significance (for example 7 against 2, p = 0.18). So this test can show a large drop and cannot confirm a small one. A result that is not significant is reported as not shown.

**Second measure, also fixed now: no loss of quality.** Blind review of r9 against r11 by Claude Opus 5.5 and ChatGPT (Codex CLI), with the same wording as before (`judge.mjs`; the arms are renamed, the hash prefix is `holdout3:`, and the limits text shown to the reviewers is the round 11 one for both designs). 120 reviews. Overall score, r11 minus r9, mean per brief; exact sign-flip test on the 30 differences, two-sided. Nothing in rounds 10 and 11 was built to raise this score, so no gain is expected. A drop of 0.75 points or more would count as harm; a difference inside plus or minus 0.75 is reported as no difference shown, not as proof that the two are equal.

**Secondary, no claim of significance.** The kinds of break per arm and per designer. How many r11 designs were sent back, and how many still break after one repair (r11c). Truth to the creator, fit, the wish counts and which design each reviewer would build. For round 10: counted by a fixed pattern in the build plan, how often a count is written as a range ("3 to 5 guards") in each arm; and, for briefs where the creator gave the length of one go, whether the last time written in the prototype's flow runs past it. Both are rough text counts and are reported as such.

**If something fails.** A call that fails is retried up to three times by the script. A brief that still lacks a design or a review is reported as missing and left out; nothing is re-run because of its result.

**Known limits, stated before the result.**
- Every designer and reviewer is an AI model, three of the four are Claude models, and Claude built the base. Nobody builds or plays the games.
- The primary measure reads a handful of numbers. A design can pass it and still be a poor game.
- Round 11 was written from the breaks the same check found in the second test. That is fitting the base to the check: a drop here shows that the repair carries over to new briefs and the same two designers, not that the designs are better in any wider sense.
- The check's own rule about turn cutoffs was changed between the tests (above). It is applied to both arms here, and the count under the old rule is reported beside it.
- The two arms differ by rounds 10 and 11 together. This test cannot say which round did what, except through the rough text counts.
- The reviewers read the round 11 limits text, which includes the hazard ceiling; that favours r11 on that one point.

## Addendum (9 Dec 2026, 18:50 UTC): build the games and let the engine's test player finish them

Written while the designs of this test are being made. No design of this test has been opened, checked or reviewed. Committed before the reviews start.

Every earlier write-up ends with "nobody builds or plays the games". Part of that can be done by code, so it is added as a **secondary** measure (`build-play.mjs`), with no test of significance:

- Every design that picked a **battle** or a **tactics** game is given to the tool's own build step: the app's build prompt (`ai/flows.mjs`) with the approved prototype, checked by the app's own schema and checks (`ai/schema.mjs`), with at most two repairs, as the app does. The model that answers is Claude Sonnet 5.5, not the app's usual model. A design whose plan the build step cannot follow is counted as **refused**.
- Each game file that comes out is loaded into the real engine (`pc/battle.html`, `pc/tactics.html`) in headless Chrome and played by the engine's own test player (`?bot=1`), which makes real moves and cannot be hurt. Counted: games **played to the end**, and games that loaded and could not be finished.
- Arms: r9, r11 and r11c. An r11c design that was not sent back is the r11 design and is not built a second time.

**What this is not.** The test player cannot be hurt, so this says that a game loads and can be finished, not that it is fun, fair or of the right length. Walking courses are left out: their build step needs the 3D editor and the model catalogue in a browser. Mixed reality designs are run in the desktop preview of the same engine, not in a headset. No person plays anything.

**Seen before this addendum was written.** The script was tried on two games of the second test (seven designs). Four built and three were refused, all three because the plan's count was outside 3 to 6. Of the four that built, three were played to the end and one crashed the engine: the battle engine's art file uses a torus shape it never imported, so a "collect" goal with the default item shape throws an error. That is a bug in the engine, not in a design. It is repaired in the working copy (app commit `a307e61`) and not in the two pinned copies. So every play is run twice and both are reported: on the round 11 engine as pinned, and on the same engine with that one import repaired. The same script is also run on all designs of the second test (`BUILD-holdout2.json`), which is after the fact there.
