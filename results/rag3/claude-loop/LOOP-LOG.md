# Review loop with a second Claude session

From 7 Dec 2026 (evening) the knowledge base is reviewed by a second Claude Code session ("Claude B"), which designs games with it and reports problems. The session that maintains the base ("Claude A") reproduces every point before changing anything, fixes, tests and pushes, as in the five rounds with ChatGPT (`../REVIEW-LOG.md`). The two sessions talk to each other directly; every message is kept word for word in `CHAT.md`.

Both sessions are Claude, and Claude also built the base: read this loop as a search for faults, not as a measure of quality.

## Game 1: an out-of-scope brief (PC and mobile, online co-op for two friends)

The creator asked for something the engines cannot build and chose to keep the design steps as a method. So this game tests what the base does at its edge.

### Round 1 (7 Dec 2026)
| Point from Claude B | Checked | Done |
|---|---|---|
| F1. A co-op brief gets no co-op rule at interview or options (only the venue rule and the lighting default) | **Confirmed.** | New card `rv-wish-play-together`: what "together" can mean on PC and in home mixed reality (race with a leaderboard, shared floor, turns, a friend who watches and calls hints) and what cannot be built; the interviewer is told to settle it in the first or second question. Routed by a new scope gate, see below. |
| F2. Trigger words match inside other words ("key" in "keyboard"), and an AI option titled "Two Keys" fires a creator's wish rule | **Confirmed, both.** | Whole-word matching for Latin trigger words with the usual endings (keys, collecting); Thai stays by substring. An option's title never triggers a rule. A word found only in the option's pitch or theme still triggers, and the reason says so ("the option text says ..."), as Claude B asked: an approved pitch that needs an inventory is a real engine problem. The dead "son" pattern (person, lesson, season) is fixed too. |
| F3. `un-default-lighting` is always on and takes a rule slot in every PC interview | **Confirmed.** | Now only in mixed reality, when the time of day is not known, in options and build. Precision on the 36 steps went from 0.810 to 0.804: the grader had counted that card as helpful in some steps. Kept, because a slot at the interview is worth more than the lighting default. |
| F4. Platform "mobile": no rule, no question, and only 87 of 1,104 cards stay eligible | **Confirmed, same number.** | A platform outside mr, pc, fortal and lane is treated as unknown, so the platform question is asked and all cards stay eligible. New card `rv-platform-not-a-target`. Claude B asked whether "PC is the nearest" is true for a phone: checked in the engine code. The PC runner and battle are moved with the keyboard; the tactics boards are played by clicking and were never tested on a touch screen. The card says exactly that and no longer calls PC "the nearest". |
| F5. Two theory cards from a team-field design document have no platform tag and recommend roles and team play the PC and home engines lack | **Confirmed** from tags and sources. | A `fortal` platform value for cards that only hold on the team field: never sent to a PC or home mixed reality brief. Then a model pass (`pipeline/scope-check.mjs`, two separate calls must agree, quote checked in the card) over 197 cards: all cards without a platform tag and all cards from the studio's design documents, as Claude B asked ("check by source too"). **10 cards are field-only** and now tagged; **25 are mixed** (a general principle with a team example) and are listed in `data/scope-check.json` for rewriting; 162 are fine. |
| F6. "two adult gamers" does not read as skilled players | **Confirmed.** | "gamers", "plays a lot", "plays every day" (and Thai) now read as skilled; "new", "casual", "non-gamers" do not. The brief also has a structured `skill` field for the interview to fill, which goes first. |
| Note: nothing lets a reader without keys see what v3 sends | True. | `node examples/v3.mjs [step.json]`: rules, open questions and the brief's facts without keys; the full block with keys. |

**The scope gate, measured before trusting it.** Claude B asked for out-of-scope briefs with a near miss for each ("my friend watches and calls hints", "a game about a lost phone"). A separate agent wrote 20 such pairs without seeing the rules (`eval/scope/set.json`).

| Reader | Out-of-scope briefs caught | Near misses flagged by mistake | Pairs with both right |
|---|---|---|---|
| Trigger words, first try, unseen | 11 / 20 (device 9 / 10, social 2 / 10) | 8 / 20 | 4 / 20 |
| Claude Haiku 5.5, must quote the creator | 20 / 20 | 0 / 20 | 20 / 20 |
| Claude Opus 5.5, must quote the creator | 20 / 20 | 0 / 20 | 20 / 20 |

The same lesson as the timing rounds, so the gate was built the same way: it is a **fact** only when the interview wrote the wish down with the creator's words (`brief.outside`, kind device or social, quote checked against what the creator typed), or when the brief's platform field itself names an unbuilt device. Trigger words alone only raise a **question** that quotes the creator's sentence and carries the card text, for example: the creator wrote "find your lost smartphone": is that the device the game should be played on, or is it part of the story, or used by someone watching? After adding words from the misses, words raise the question on 17 of 20 out-of-scope briefs and on 10 of 20 near misses, and state a wish as a fact on 0 of 40 (`node eval/scope-bench.mjs`; these numbers are tuned on the set).

Checks: `node eval/rules-test.mjs` 11 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 48 passed. Retrieval on the 36 steps: precision 0.80, essential recall 0.70 (the previous commit scores 0.81 and 0.70 under today's grades; the earlier 0.72 was with fewer graded cards).

Open after round 1: the 25 mixed cards need rewriting; the questions Claude B answered on scope, on the options step and on patterns for two players (messages D4 in `CHAT.md`) are taken up in the next rounds.
