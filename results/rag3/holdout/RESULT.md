# Hold-out test: result (7 Dec 2026)

Protocol: `PROTOCOL.md`, committed with the 12 briefs before any design was made (public commit `69b84e1`). Base: RAG v3 at app commit `90364ec`. 48 designs (12 briefs x Claude Haiku 5.5 and Claude Sonnet 5.5 x no base / base), 48 blind reviews (Claude Opus 5.5 and ChatGPT). Nothing was dropped or re-run.

## Primary measure

Overall score, base minus none, mean per brief: **+1.75 points** (none 4.02, base 5.77). The base is ahead on **9 of 12 briefs**, behind on 3. Exact sign-flip permutation test, two-sided: **p = 0.076. Not significant at 0.05.**

So by the rule fixed in advance: a gain larger than the 0.75 we called worth having was observed, and it is **not shown** at the planned level, because three briefs went strongly the other way.

## Secondary (no claim of significance)

| | No base | Base |
|---|---|---|
| Overall | 4.02 | 5.77 |
| Truth to the creator | 3.29 | 5.92 |
| Fit, on what would be played | 5.15 | 5.94 |
| Wishes promised although the limits rule them out (sum over 48 reviews) | 130 | 80 |
| Wishes changed or dropped, and the design says so | 38 | 112 |
| Wishes changed or dropped silently | 24 | 47 |
| Would build: Claude (of 24) | 7 | 17 |
| Would build: ChatGPT (of 24) | 6 | 18 |

By designer, overall: Haiku 3.75 to 5.08; Sonnet 4.29 to 6.46. By reviewer, overall: Claude 4.25 to 5.92; ChatGPT 3.79 to 5.63. The two reviewers agree on the direction and nearly on the size.

Two things differ from the in-sample comparison. Impossible promises fall but do not vanish (80, where the loop games had 0 to 3). And silent changes go **up** with the base (24 to 47): the base makes a designer change more of what the creator asked for, and it does not always say so.

## Per brief (overall, mean of 4 reviews)

| Brief | No base | Base | Difference |
|---|---|---|---|
| bookshop-dragon-duel | 2.50 | 7.50 | +5.00 |
| maths-club-knights | 2.25 | 7.00 | +4.75 |
| office-heist-puzzle | 2.75 | 7.00 | +4.25 |
| dance-studio-race | 3.75 | 7.75 | +4.00 |
| birthday-space-walk | 4.50 | 8.25 | +3.75 |
| speedrun-society-dash | 4.25 | 6.75 | +2.50 |
| library-late-night | 5.25 | 7.50 | +2.25 |
| lounge-garden-stroll | 3.75 | 6.00 | +2.25 |
| museum-dig-trail | 4.75 | 5.50 | +0.75 |
| rehab-step-path | 4.25 | 2.25 | -2.00 |
| tuesday-night-saga | 4.25 | 2.00 | -2.25 |
| scout-hall-quest | 6.00 | 1.75 | -4.25 |

## Why three briefs went against the base (looked at after the result; exploratory)

All three have the same cause, and it is not a card. **The base trusted a structured brief that the interview model had filled wrongly**, and the arm without the base, which reads only the creator's own words, was not affected.

- **rehab-step-path** and **tuesday-night-saga**: the interview model marked a side wish as outside the engines ("ideally record patient names in it"; "some want to bet pints on who dies least") and also filled `decision: "method"`, which means "the creator was told it cannot be built and chose to keep it". Nobody had asked the creator. That switched the base into custom-game mode, and both designers then wrote a custom game that the tool cannot build, for a creator who had asked for a plain walk and a plain sword fight. Reviewers: "B cannot be built at all."
- **scout-hall-quest**: the creator said "about 18 of them, taking turns one at a time". The interview model filled `play_mode: "race"` and group size 18. The base computed a floor split into 18 cells of 0.97 x 1.6 m with no room for hazards, and the designers followed it. Sonnet even wrote: "this draft follows the setting of 18 scouts walking at once ... Your interview said one at a time", and followed the setting anyway.

So the hold-out found a weakness the loop could not find, because in the loop the structured briefs were written carefully by the reviewing session: **the facts layer is only as good as the structured brief, and the base states a wrong fact with the same authority as a right one.** On the nine briefs where the structured brief was right, the base is ahead on all nine (differences +0.75 to +5.00). That split was made after seeing the result and is not a test.

## What follows

1. `decision` must never come from the interview model: it is set only when the creator answers the question after being told. Custom mode must need that answer.
2. A structured field that contradicts the creator's own words (play mode against "taking turns one at a time") must be caught: check `play_mode` and the group size against the quoted text, as is already done for the cutoff.
3. When a fact and the creator's words disagree, the designer must be told to follow the words and say so.
4. These are fixed after this write-up (round 9 in `claude-loop/LOOP-LOG.md`). The fix is **not** re-tested on these 12 briefs: that would be in-sample again. The next test needs new briefs, and should include the interview step as it really runs.

## Limits

Reviewers and designers are AI models, three of four from the Claude family; Claude built the base. Reviewers read the same limits text the base prints. Nobody built or played a game. Twelve briefs; the test could only detect a large difference, and it found a large mean difference with three large exceptions.
