# Review loop log

Each round: ChatGPT reviews the knowledge base on this branch, Claude checks every point before changing anything, then pushes.

## Round 1 (2 Dec 2026)
| Point from ChatGPT | Checked | Done |
|---|---|---|
| Separate hard rules from design advice; enforce the match length and tutorial in code | Agreed. v3 already marks each card RULE, sourced or advice, and the pitch review checks that the match phases add up to the exact length and that the tutorial stays outside it. The design steps do not check the tutorial yet. | No change this round |
| The review cards may not reach retrieval; test that a fresh timed race gets `rv-race-not-finished` | **Confirmed.** It was in the index on this branch (not on main), but vector search never sent it: rank 19 at best over 6 test steps. | Made it a rule (triggered by race words, runner, prototype and build). Rules the brief triggers now go before always-on rules of the same priority. Now sent in 6 of 6 steps (`pipeline/race-card.mjs`). Retrieval test unchanged: essential recall 0.70, precision 0.80. |
| Test on new briefs with real players | Agreed; AI reviewers cannot say whether a shortcut is fun. | Not possible here; the blind test on 20 new briefs is still pending |

Note: `rv-race-not-finished` comes from our own AI design reviews (`session` in provenance.json), not from an outside source.

## Round 2 (2 Dec 2026)
| Point from ChatGPT | Checked | Done |
|---|---|---|
| Match length, turn length and cutoff are different; send the timeout card only when play can end before the finish | **Confirmed.** The round 1 rule fired on race words, so a stopwatch race got it and a buzzer did not. | `cutoffState` in `src/rag3.mjs`: yes (time limit, buzzer, countdown, turns of N seconds, before the clock), no (untimed, stopwatch, no time limit), otherwise unknown. The build step reads the approved plan's `time_limit_s`. Only the creator's words count, never the AI's option titles. Unknown goes to the designer as an open question. |
| Retrieval priority is not authority | **Confirmed, a real bug:** every card sent by a rule was labelled RULE, so this card from our own reviews looked like an engine rule. | The label now comes only from provenance: RULE (engine), sourced, from our design reviews, advice. The prompt says the brief and the engine limits overrule all cards. |
| Offline regression test first, neutral option titles | Agreed. | `eval/timing-test.mjs`, 8 tests, no keys: untimed stroll, stopwatch race, buzzer, 60-second turns, session length only, build plan, AI title, label. |
| Measure the design outcome on fresh briefs, then play one with friends | Agreed. | Still pending: the blind test on 20 new briefs. |

Retrieval test after round 2: precision 0.81, essential recall 0.72 (unchanged).
Known edge: "a timed treasure race" with no other detail is unknown, not yes, because "timed" alone may mean a stopwatch.

## Round 3 (7 Dec 2026)
| Point from ChatGPT | Checked | Done |
|---|---|---|
| F1. "no time limit" and a countdown that only starts play both return yes | **Confirmed, both reproduced.** The round 2 code removed the cutoff words first and then looked for the negation, so "no" stood alone and was not seen. | New `src/timing.mjs`. Order is now: what the creator ruled out is taken away first, then what only starts play, and only what is left can be a cutoff. Both examples return no; a countdown that freezes the player at zero returns yes. |
| F2. "At zero, movement locks even if you are still on the course" returns unknown; extract the stated consequence as a structured fact with the creator's wording | **Confirmed.** Patterns for stated consequences were added ("at zero", "you have N seconds to", "whether or not you finished", "the track closes after ten minutes"). **But measuring showed patterns are not enough:** on 90 briefs never seen before, 77% right (43% before), and they cannot read a clock told through the story. A model that must quote the creator got 90 of 90 (`eval/timing/README.md`). | The brief now has a structured answer: `cutoff` (yes / no), `cutoff_quote` and `turn_seconds`. The interview model fills them; code rejects a cutoff whose quote is not in what the creator typed. The structured answer overrules the patterns, which stay as the fallback. The rule's reason now carries the evidence, for example: play can end before the finish (the creator said "turn lasts 60 seconds"). |
| F3. With `time_limit_s: null` and a 60-second turn in the plan, build returns no | **Confirmed.** A null runner timer ended the check. | The plan schema has an optional `turn_limit_s` (a hard cutoff per turn, outside the runner's timer). Build says yes for a runner time limit or a turn cutoff; with neither, it still says yes when the creator's own words state a cutoff, otherwise no. |
| F4. With the default budget of 4 a crowded brief loses the timeout card; the test used 6 | **Partly reproduced.** With "collect loot and talk to an NPC" the card still got the fourth slot here, but two rules about the same NPC wish used two slots, and one more wish would have pushed it out. The test did use 6. | Rules whose cards say nearly the same thing share a `topic` (found by embedding similarity, `pipeline/fact-topics.mjs`; 4 groups) and take one slot. A rule that rests on a fact of this brief (a cutoff) gets one extra slot when it does not fit. New tests use the default budget and the real rules. |
| Round 2, F4 (left open then). The design check rejects a 60 s limit and accepts 330 s for a five-minute race | **Confirmed.** | `briefErrors` in `src/space.mjs`: a limit on one run may be the creator's turn length, or any length shorter than the match when players take turns; never longer than the match. "Exactly five minutes" allows no slack (330 s fails), otherwise 10%. The prompt states the two clocks apart. |
| Round 2, F2. `pipeline/race-card.mjs` cannot run from this repository | True: it needs the app's embedding wrapper. | `eval/timing-test.mjs` is the offline version (22 tests, no keys). `pipeline/fact-topics.mjs` runs here. The other `pipeline/` scripts stay as a record of the method, as the README says. |

Checks after round 3: `node eval/timing-test.mjs` 22 passed; the app's own tests 69 passed. Retrieval on the 36 steps: precision 0.81, essential recall 0.71 (0.81 and 0.72 before; grouping four more rule pairs was tried and undone because precision fell to 0.80).

Not done: the interview step does not yet ASK about the cutoff when the brief is silent (the rule is only routed in the prototype and build steps, where it is passed on as an open question). `turn_limit_s` is in the plan schema, but the engines do not run a turn clock themselves yet: the shared-keyboard match layer of the test game was written by ChatGPT.

Also finished on 7 Dec: the three-way blind test on 20 new briefs (`blind-test/RESULT.md`). Overall 6.38 (no cards), 6.70 (old cards), 7.13 (v3); not significant.
