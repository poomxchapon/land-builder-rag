# Third hold-out test: result (9 Dec 2026)

Protocol: `PROTOCOL.md`, committed before any brief existed (public commit `78c2427`); the 30 briefs at `b87cab4`, before any design; the build-and-play addendum at `d47afb5` and the two text counts at `c5bc564`, both before any design of this test was read. Bases: RAG v3 at app commit `829a3aa` (round 9) and `c20a0c5` (round 11). 120 designs (30 briefs x Claude Haiku 5.5 and Claude Sonnet 5.5 x the two bases), 120 blind reviews (Claude Opus 5.5 and ChatGPT). Nothing is missing; nothing was dropped or re-run because of a result. No design call was retried; four review calls were retried by the script.

The briefs: 15 for PC and 15 for mixed reality. Several are close to earlier ones (a dentist's waiting room, a football fundraiser, a Scout troop, a chess club, an escape room, a library, a museum). They stayed in, as the protocol says. The designers picked a walking course 40 times, a battle 10 times and a tactics game 10 times in each arm.

## Primary measure: designs with a number the engine cannot take

| | Round 9 base | Round 11 base |
|---|---|---|
| Designs with at least one break (of 60) | **4** | **0** |
| by Haiku (of 30) | 1 | 0 |
| by Sonnet (of 30) | 3 | 0 |

Paired by brief and designer: 4 pairs where only the round 9 design breaks, 0 where only the round 11 design does. Exact two-sided sign test: **p = 0.125. Not significant at 0.05.**

By the rule fixed in advance this is reported as **not shown**. The direction is the one the repair was built for, and the protocol said before the test that it could show only a large drop: it expected about 10 breaking designs with round 9 and found 4.

All four breaks are the same kind: a battle whose `plan.units` is not a number of chapters (0, 12, 17 and 30, where the engine takes 3 to 6). No round 11 design wrote such a number. No hazard count was over 12 in either arm, so that part of round 11 was not tested by these briefs.

**The same count under the check as it was in the second test** (`MECH-r9-checks.json`): 10 of 60 with round 9, 1 of 60 with round 11 (9 pairs against 0, p = 0.004). Six of those ten are the turn-cutoff rule that was corrected before this test (a solo game whose one go is the whole play). Round 11 both corrected that rule and told the designer to leave the field empty in that case, so this figure mostly measures a rule I changed, and it is not the result.

**r11c (the design sent back once with what the checks found):** no round 11 design had a break, so none was sent back. That step was not exercised.

## Second measure: reviewed quality

Overall score, round 11 minus round 9, mean per brief: **-0.11** (round 9 6.22, round 11 6.12). 14 briefs favour round 11, 14 favour round 9, 2 are level. Exact sign-flip test, two-sided: **p = 0.62.** The 30 differences run from -2.50 to +1.75 with a standard deviation of 1.09, which puts a rough 95% interval at -0.52 to +0.30.

By the rule fixed in advance: no difference shown, and no sign of the harm we defined (a drop of 0.75 or more). This is not proof that the two bases are equal.

| | Round 9 | Round 11 |
|---|---|---|
| Overall | 6.22 | 6.12 |
| Truth to the creator | 6.00 | 6.07 |
| Fit, on what would be played | 6.89 | 6.69 |
| Wishes promised although the limits rule them out (sum over 120 reviews) | 90 | 78 |
| Wishes changed or dropped, and the design says so | 176 | 189 |
| Wishes changed or dropped silently | 101 | 123 |
| Would build: Claude (of 60) | 31 | 29 |
| Would build: ChatGPT (of 60) | 29 | 31 |

By designer, overall: Haiku 5.48 and 5.25; Sonnet 6.97 and 6.98. By reviewer, overall: Claude 6.67 and 6.45; ChatGPT 5.78 and 5.78.

Two things to note. Silent changes are a little higher with round 11 (101 to 123); with these numbers that may be noise, and it is logged to watch. And both bases score lower here (about 6.2) than the round 9 base did in the second test (7.12). The briefs are different and the two designs under review are now both made with the base, so a reviewer who uses the whole scale has to spread two similar designs apart. The two tests' scores are not comparable.

## The two rough text counts for round 10 (`TEXT-COUNTS.json`)

| | Round 9 | Round 11 |
|---|---|---|
| Build plans that write a count as a range ("3 to 5 guards"), of 60 | 7 | 0 |
| Prototypes whose clock times run past the creator's length of one go | 0 | 0 |
| Prototypes with clock times at the start of a line, of 60 | 44 | 13 |

Ranges are gone with round 11, which is what "one number, never a range" asked for. No prototype ran over the creator's length in either arm, so that check found nothing to stop here. The last row was not planned as a measure: with round 11 far fewer prototypes write a timeline with clock times at all. That fits the flow templates now being sent without times, but it also means the overrun count rests on 13 designs, and I have not checked whether a design is worse for having no timeline.

## Build and play (`build-play.mjs`, `BUILD-holdout3.json`, `BUILD-holdout3-waits.json`)

Every design that picked a battle or a tactics game (20 in each arm) went through the tool's own build step and, when it built, into the real engine in headless Chrome, where the engine's own test player played it.

| Of 20 designs | Round 9 | Round 11 |
|---|---|---|
| Built at the first try | 14 | 17 |
| Built after a repair | 2 | 3 |
| Refused by the build step | 4 | 0 |
| Played to the end, engine as pinned | 12 | 14 |
| Played to the end, engine with two repairs (below) | **14** | **19** |

The four refusals are the four designs the code check flagged: the build step cannot make 0, 12, 17 or 30 chapters and the check that the game keeps the approved plan does not let it choose another number. So a break found by the code check is not a matter of form: that design does not become a game.

**Two things the engine and its test player got wrong, found by building for real.**

1. **A crash in the battle engine.** Its art file draws the "orb" and "key" items with a torus shape it never imported, so a chapter whose goal is to collect things, with the default item, throws an error and cannot be played. Five of the games built in this test hit it (two with round 9, three with round 11). It is a bug in the engine, not in a design. Repaired in the working copy (app commit `a307e61`); the main app has the same line.
2. **The test player gave up too early.** In tactics it stopped as soon as a guard stood in its only line, where a person would wait a beat. It now waits (app commit `332738f`). This was changed after seeing the plays of the second test's designs, so the row "engine with two repairs" is after the fact.

After both repairs, three tactics games still cannot be finished by the test player (two with round 9, one with round 11). I traced the same outcome in the second test's designs to one board (a bishop, three targets, two guards, one table): an exhaustive search over the position, the next target and the guards' phase (`dev/rag3/tactics-winnable.mjs` in the app) shows that board can be won, with good timing past a patrolling guard, so there the limit is the test player's. I did not trace each of the three games here one by one. The same search over all 14,000 board settings the schema allows found **one** setting whose board cannot be won at all (the engine checks that a board can be solved before it places the guards). That is rare, and it is an engine flaw to repair.

**The same script on the second test's designs** (after the fact, `BUILD-holdout2.json`, `BUILD-holdout2-waits.json`), battle and tactics only:

| | No base (22 designs) | Round 9 base (29 designs) |
|---|---|---|
| Built | 17 | 22 |
| Refused | 5 | 7 |
| Played to the end, engine as pinned | 12 | 18 |
| Played to the end, engine with two repairs | 16 | 21 |

Here the base makes little difference: 16 of 22 without it and 21 of 29 with it reach the end (73% and 72%). The reviewed scores of that test differ by 3.88 points; this count does not. The reason is what the count measures. The build step holds every design to the engine's ranges, so a design without the base that promised things the engine lacks still becomes a game that runs: it is just not the game that was promised. Whether a game runs and whether it is what the creator asked for are two questions, and this script answers only the first.

## What this test does and does not show

- Rounds 10 and 11 did what they were built for in this sample: no round 11 design carries a number the engine cannot take, none writes a range, and all 20 battle and tactics designs build. The primary test did not reach significance (4 against 0, p = 0.125), so by our own rule the drop is **not shown**.
- They cost nothing that the reviewers could see: -0.11 points, p = 0.62.
- Round 11 was written from the breaks this same check found in the second test. A drop on new briefs shows that the repair carries over to new briefs with the same two designers. It does not show that the designs are better in any wider sense, and the reviews say they are not.
- Building for real found two faults that no reviewer and no code check of the plans had found, both in the engine or its test player and neither in a design.
- Still nobody has played a game. The test player cannot be hurt; it shows that a game loads and can be finished, not that it is fun, fair or the right length. Walking courses, 40 of the 60 picks, were not built.
- Round 12 (the catalogue index, app commit `dcb2d3a`) was built after the round 11 copy was pinned and is not measured by anything.
