# Review loop log

Each round: ChatGPT reviews the knowledge base on this branch, Claude checks every point before changing anything, then pushes.

## Round 1 (2 Dec 2026)
| Point from ChatGPT | Checked | Done |
|---|---|---|
| Separate hard rules from design advice; enforce the match length and tutorial in code | Agreed. v3 already marks each card RULE, sourced or advice, and the pitch review checks that the match phases add up to the exact length and that the tutorial stays outside it. The design steps do not check the tutorial yet. | No change this round |
| The review cards may not reach retrieval; test that a fresh timed race gets `rv-race-not-finished` | **Confirmed.** It was in the index on this branch (not on main), but vector search never sent it: rank 19 at best over 6 test steps. | Made it a rule (triggered by race words, runner, prototype and build). Rules the brief triggers now go before always-on rules of the same priority. Now sent in 6 of 6 steps (`pipeline/race-card.mjs`). Retrieval test unchanged: essential recall 0.70, precision 0.80. |
| Test on new briefs with real players | Agreed; AI reviewers cannot say whether a shortcut is fun. | Not possible here; the blind test on 20 new briefs is still pending |

Note: `rv-race-not-finished` comes from our own AI design reviews (`session` in provenance.json), not from an outside source.
