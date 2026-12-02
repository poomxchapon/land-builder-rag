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
