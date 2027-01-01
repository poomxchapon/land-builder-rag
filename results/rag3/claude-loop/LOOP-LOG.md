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

### Round 1, afterwards: the 25 mixed cards
`pipeline/scope-fix.mjs` rewrote 24 of the 25 mixed cards with the smallest change (Claude Opus 5.5; a separate Claude Sonnet 5.5 call had to find no team play left); old and new text are in `data/scope-fix.json`. One card could not be rewritten and is tagged field-only. The two co-op design papers Claude B named resolve on Crossref (Seif El-Nasr et al. 2010; Zagal, Rick and Hsi 2006; the third does not), but their full text could not be read (publisher and author copies returned 403), so **no card on two-player patterns was written**: a sourced card rests on a page that was read.

### Round 2 (7 Dec 2026)
Claude B took its option through prototype and build with real v3 blocks (`node dev/rag3/v3-block.mjs step.json` in the app) and set up five games, each with a brief and a design made without the knowledge base by a fresh subagent.

| Point from Claude B | Checked | Done |
|---|---|---|
| The gate's question quoted `brief.concept` as "the creator wrote". The interviewer writes that field; the creator's sentences are in the history | **Confirmed.** A question that misquotes the creator is the failure the quote check exists to stop. | `quoteOf` in `src/timing.mjs`: the creator's own messages are searched first; the brief is the fallback and is then called "the brief says". Used by the scope gate and by the timing question. |
| The together card does not say whether the leaderboard is live, and "watch and call" for remote friends needs a screen share | Checked in the engine code: the board shows each player's rank, score, checkpoints passed and time while they play; players do not see each other. | Both are now in `rv-wish-play-together`. |
| F7. `un-word-realistic` fires on "in real time" | **Confirmed.** A whole word can still be the wrong word. | The bare word "real" is removed; realistic, lifelike, photoreal, "looks real", "feels real" stay. |
| F8. "Go with Two Keys." fires the inventory rule: the AI's option title comes back in as the creator's words | **Confirmed.** | The titles of the offered options are taken out of the creator's text before trigger words are matched. "Go with Two Keys, and I want them to collect keys" still fires. |
| F9. After the interview the system forgets the creator said "not in your engines": prototype and build get engine rules labelled RULE and the engine limits | **Confirmed.** The gate had a question and nowhere to keep the answer. | `brief.outside[i].decision`: "nearest" (the creator takes the nearest buildable thing) or "method" (the creator keeps the wish and uses the design steps as a method). Either way the gate stops firing. With "method" every later block opens with "This game is outside the engines ... nothing below is checked for buildability", engine cards are labelled "engine example" instead of RULE, and the engine limits section is left out. Not done: the app's own schema checks still assume an engine game. |
| F10. `th-social-is-a-separate-decision` (sourced, tagged mr and pc) tells the designer to "choose the Fortal field" when the brief says together | **Confirmed.** The first scope pass looked only at cards without a platform tag or from studio documents. | The sentence is rewritten to what PC and home mixed reality have. A second pass (`pipeline/scope-check.mjs --field`) over all 21 cards that name the field while tagged for PC or home MR: 10 more cards are now field-only (`data/scope-check-field.json` records each decision). A test asserts that no card a PC or home MR brief can receive says "choose the Fortal field". |
| Answer 2. "Three options = three genres" is enforced and forces throwaway options when the brief rules a genre out | Confirmed: the app's option check rejected two options of one genre. | The check now asks for three genres only when the brief leaves the genre open. A genre the brief rules out is named in `ruled_out` with the creator's reason and frees its slot; the pairwise difference check still applies. New card `rv-options-list-more-than-you-keep` (list five or six shapes, keep the three that differ most; inside the engines a shape is genre, goal structure, way of playing with others, time), written from Claude B's own wording and corrected by it for the engine genres. |
| Smaller: at interview three of the four searched cards say the same thing (ask platform and feelings first) | Seen. | Not fixed this round. |

Checks: `node eval/rules-test.mjs` 17 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 49 passed. Retrieval on the 36 steps, previous commit against this one under the same grades: precision 0.804 to 0.812, essential recall 0.677 to 0.665 (about one essential card over 36 steps).

**A flaw in the retrieval number, found this round.** Essential recall divides by all cards ever graded essential for a step, and every run grades the cards it had not seen before, so the denominator grows over time. Recall figures from different days are therefore not comparable (0.72 on 2 Dec and 0.67 today are partly this). From now on a change is judged by running the previous commit and the new one in the same run.

## Games 2 to 5: in-scope briefs written by Claude B

`g2` PC runner, two friends taking 90 s turns, a horn ends the run · `g3` home MR calm walk for a 72-year-old who is unsteady, 3 x 3.5 m · `g4` PC tactics for a chess club that wants it hard · `g5` MR battle at a mall booth, staff stops play at two minutes, players from about 8. For each game a fresh subagent first designed it without the knowledge base, from the pitch and interview answers alone.

### Round 3 (7 Dec 2026): first full designs with v3, 14 problems
Claude B designed all four games through build with real v3 blocks and saved every step. It also pointed out that the block script read a folder that was being edited, so its five designs did not all see the same base. From this round the script prints the commit it ran on and Claude B runs from a pinned, clean copy.

| Point from Claude B | Checked | Done |
|---|---|---|
| F11. `cs-time-limit-range` (RULE) says the limit must be within 10% of the session; the facts block says a run's limit is the 90 s turn | **Confirmed.** Round 3 with ChatGPT fixed the check and not the card. | Card rewritten; the rule is now sent to runner builds only. |
| F12. "2 playing at once", "12 playing at once" for one shared keyboard | **Confirmed.** | The facts block says "1 at the controls, 12 in the group taking turns" when players take turns or the mode is solo. |
| F13. "The whole match lasts 900 s" for "about 15 minutes"; "one play lasts 300 s" for "no time limit, maybe five minutes"; 1,800 s called one play for a club night | **Confirmed, all three.** One number carried neither how firmly it was said nor what it measures. | New brief fields `session_about`, `session_is` (attempt, match, event) and `session_by` (creator, assumed), with a word fallback for "about". A game the creator said has no limit is told "There is no time limit" as a fact; an event length is not called one play; an assumed length is called assumed. |
| F14. The PC runner has no numbers in the limits; "furthest at the horn" needs a course nobody finishes and a tie rule | **Confirmed.** | The limits now give the PC runner its scale, read from the code: 4 to 10 checkpoints, 2.5 to 9 m apart, 2.4 m/s walking speed, the score rule. New card `rv-furthest-at-cutoff`. |
| F15. "Quest headset" fires the NPC rule ("quest") and the sword rule ("headset"), and pushes safety rules out | **Confirmed.** | "quest" alone no longer triggers ("a quest", "side quest", "quests" do). The sword rule lost its words and is sent when the genre is battle. A new script, `eval/word-audit.mjs`, counts how often every trigger word fires on 393 unrelated briefs, to find ordinary words. |
| F16. Cards for older players vanish at prototype and build, where the route is placed; a night-market case arrives on the place name | **Confirmed.** | Safety cards for older or unsteady players are routed by who plays (`player_groups`, or the players' description), at options, prototype and build. |
| F17. Nothing says where a helper stands beside an unsteady player | **Confirmed.** | New card `sp-helper-is-a-spotter-outside-the-route`, **sourced**: Meta's Quest 3 safety guide was fetched and read that night (a spotter, people kept out of the play space, the boundary does not stop anyone, 30 to 60 cm beyond the boundary). The guide says nothing specific on fall risk for older users beyond "consult a doctor"; the card says where our own advice starts. |
| F18. A worked example and a flow template are labelled RULE and contradict a design-review card with a weaker label | **Confirmed.** | RULE now needs engine evidence and a card that states a rule. Cards of kind example, palette or style are labelled "worked example for another brief". |
| F19. Nothing says whether two players get the same boards, or what the leaderboard shows | Checked in `pc/tactics.html`: a board is computed from its number. | One limits line: the same game gives every player the same boards; 5 s per hit, hits shown at the end; ranked by boards cleared, then time. |
| F20. "arguing together" fires the fellowship-words rule | **Confirmed.** | The rule now fires on the fellowship feeling the creator picked, or on teamwork words, and not in a custom game. |
| F21. A battle with a stop from outside gets no cutoff lesson (the rule was runner-only) | **Confirmed.** | New card `rv-stopped-from-outside` for battle and tactics: the engine will not stop; plan the ending before the stop; say what a stopped player sees and whether their result counts. |
| F22. "A time limit on one run is 120 s" for a battle, next to "No game time limit" | **Confirmed.** | The facts block looks at the genre: a battle or tactics game is told the engine has no time limit and cannot end the game, and when to aim the ending. |
| F23. Players "from about 8": the only age floor is one line in a session card | **Confirmed.** | New card and platform rule `sp-quest-minimum-age-10`, **sourced** from Meta's parent page and safety guide, read that night: a minimum account age of 10, under-10s cannot use Quest 2 and 3, a parent manages the account for ages 10 to 12, an adult supervises. Fires at interview and options when the players' ages go below 10. |
| F24. The floor rule for MR battle is withheld until a genre is picked; the two-minute battle flow puts a beast on a floor too small for it | **Confirmed.** | Genre-fit rules are sent at the options step for every genre still possible, marked "if the game is a battle". The flow card gives the beast a floor condition; the limits state the 3 x 3 m minimum and the beast's ring. |
| Round 3b, game 1 in method mode: the facts block still makes engine statements; the 12 minutes were assumed, not said; the fellowship rule still fires | **Confirmed.** | In a custom game the facts block states only what the creator fixed; `session_by: assumed`; the fellowship rule is off. Game 1 is closed at 3 rounds: no decision changed in the last re-run. |
| Limits: "0.81 to 4 m apart" on a floor whose diagonal is 2.92 m | **Confirmed.** | The maximum spacing is the smaller of the rule and the floor's diagonal. |
| Redundancy: three pairs of rules say one thing | Tested in one run. | The battle chapter-1 pair shares a slot (no loss). The label-verbs pair and the checkpoint-count pair are **left alone**: grouping them lowered essential recall (0.616 to 0.592 and 0.582), because the grader counts both cards of a pair as essential. The metric rewards redundancy here; the designer's view and the metric disagree, and this is recorded, not settled. |
| The options method card was pushed out by wish warnings | **Confirmed** in game 5. | A step's own method card keeps a slot. |
| Advice Claude B followed and now doubts: all tactics boards at 3 s; four stops with sharp turns for an unsteady walker | Taken as a finding about the base. | New card `rv-unsteady-fewer-turns` (from this review, labelled as such, not tested with players). The 3 s lesson stays, and its label already says it comes from our own reviews. |

Not done this round: dropping interview cards whose brief slot is already answered (Claude B's suggestion; needs each question card to declare what it asks). Patterns for two players stay unwritten (no readable source).

Checks: `node eval/rules-test.mjs` 34 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 50 passed. Retrieval on the 36 steps, previous commit against this one in the same run: precision 0.812 to 0.823, essential recall 0.583 to 0.622.

**What Claude B reported across the five games** (its words, shortened): the base clearly improved a design through engine limits on a small floor, the fixed boss, the 3 s beat lesson and the cutoff lesson; three of those four are engine facts or lessons from our own reviews, not literature cards. It added noise in every game through ordinary trigger words, worked examples labelled RULE, and the same message three or four times at the interview. It was silent on scoring when play is cut short, on PC scale, on a helper on the floor and on ages.

### Between rounds: interview cards whose question is already answered
Claude B's suggestion from round 3. `pipeline/asks.mjs`: two separate model calls looked at the 280 cards that can arrive at the interview and named the brief slot each exists to get asked; 17 cards were named by both (`data/asks.json`). At the interview such a card is left out once every one of its slots is filled (on PC the room slots count as filled). Same run, with and without: precision 0.823 to 0.841, essential recall 0.622 to 0.614.

### Round 4 (7 Dec 2026): all four games re-run on one pinned commit; 8 problems, two caused by round 3's fixes
Claude B re-ran every step on a clean copy (app commit b2fe915) with the new brief fields and saved `rag-round1.md` for each game. **The loop changed the design in all four games:**
- **g2:** the new PC runner limits showed that the creator's own rule cannot work. The longest course is 11 legs of 9 m, about 41 s at 2.4 m/s, so a 90 s turn is finished by both players and the horn never decides. Round 0 did not know. Round 1 tells the creator and offers 40 s turns, or the score.
- **g3:** the route changed from four stops with three sharp turns to three stops in a straight line, and the helper has a stated path outside the lane.
- **g4:** "do two players get the same boards?" went from an open question to the reason the game suits the club; Claude B also kept one board faster as a test of the 3 s lesson it had doubted.
- **g5:** a stopped fight posts no score, so the prize is for finished fights only; the boss arrives by 1:00; the age limit is raised in the first answer from a sourced rule.

| Point from Claude B | Checked | Done |
|---|---|---|
| F25. Card, limits and fact are each right and nobody multiplies them: no line says a 90 s turn will be finished | **Confirmed.** | The limits state the longest route (99 m) and the longest clean run (about 41 s); the same spacing rule covers the start and portal legs (read from the route check). When a turn or limit on PC is longer than that, the facts block says the cutoff will not decide and offers a turn of about 40 s or the score. |
| F26. **Caused by the F20 fix:** the fellowship-words rule now fires on the fellowship feeling, in games of rivals and a club, and still pushes the tactics palette card out | **Confirmed.** A feeling is broader than the word it replaced. | The rule fires only on teamwork words in the creator's text. `gn-tactics-colour-language` now arrives in g4's prototype. |
| F27. Both label cards are cut at the runner prototype, where labels are written: the pair is all-or-nothing | **Confirmed.** This is the evidence asked for in round 3, and it goes against the metric. | The pair is grouped and one keeps a slot at the prototype step. |
| F28. **Caused by the F16 fix:** three older-player cards take three of four rule slots; the sourced helper card and the route rules are cut | **Confirmed.** | Rules routed by who plays (older or unsteady players, a first time in a headset, the age floor, a helper) have three slots of their own and no longer compete with the route rules. The two general older-player cards share a topic. A rule about time limits is not sent to a game the creator said has none. In g3's build step the helper card and `cs-route-crowded-corner` both arrive. |
| F29. A night-market case still arrives for a 72-year-old on the words "Chiang Mai" | **Confirmed.** | When the brief names an age band, a card tagged for other age bands only is ranked lower, and a matching one higher. It no longer arrives in g3. |
| F30. Nothing about a first time in a headset; nothing says whether tactics fits the floor | **Confirmed.** | First-time cards are routed by who plays; the limits give the MR tactics floor minimum. |
| F31. The only timeline in the block puts the boss at 1:25 while the fact says to end by about 100 s; nothing says how strong the boss is | **Confirmed.** | The battle limits now give health (grunt 3, shield 5, beast 14, the boss 48, the player 10) and what a combo does, read from the engine code; the flow card has a second line for a stopped event with the boss by 1:00. |
| F32. The battle score rule is cut at build and is not in the limits | **Confirmed.** | The battle limits carry the score rule and "a result is posted only when the game ends". |
| The grader may count a card essential although the limits block states the same number | Checked: the grader of the 36-step test is shown the brief and the creator's words, not the limits or facts blocks. | **Not fixed, recorded as a second flaw of the metric:** it cannot see that a card repeats the limits, so it rewards redundancy with them. |

More rule room at options and prototype: the rule budget is 5 there (it was 4), tested in one run.

Checks: `node eval/rules-test.mjs` 39 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 51 passed. Retrieval on the 36 steps, previous commit against this one in one run: precision 0.855 and 0.855, essential recall 0.596 to 0.580. The loss comes from grouping the label pair, which the designer's evidence supports and the metric penalises.

State: g1 closed at 3 rounds. g2, g3, g5 at 2 rounds with the design changed in round 1. g4 at 2 rounds, one more re-run before it closes.

### Round 5 (7 Dec 2026): the blocks stop changing the designs; 5 more problems
Claude B re-ran all 16 steps on the pinned copy (c930e41) and wrote each game's final design as one self-contained file. In g2 and g4 nothing changed in the design, so both are closed at 3 rounds. g3 and g5 changed a little (15 to 20 s of standing still at the start for a first time in a headset; the boss's time planned from its health instead of a guess). It answered the four over-correction questions: the safety slots did not crowd the searched cards out (blocks of 11 to 12 cards, still usable), the budget of 5 added no noise, and the 41 s sentence does not fire for a stopwatch race or a 30 s turn.

| Point from Claude B | Checked | Done |
|---|---|---|
| F33. "No hazards, no clock, nothing to win" fires the rule about where to put hazards | **Confirmed.** | As Claude B asked, not patched with more word patterns alone: the plan's hazard count decides (0 turns the rule off); without a plan, a pitch that says there are none also turns it off. |
| F34. **The round 4 fix did not hold for g3:** three older-player cards take all three safety slots, so a 72-year-old on her first time in a headset gets no first-time card | **Confirmed.** | The slots are filled one per group first (older or unsteady, first time, helper, age floor), then a second card from any group; four slots. g3's prototype now carries the first-time card, the fewer-turns card and the helper card. |
| F35. `cs-guard-beat-fast-mr` ("guards moving too fast in MR") is sent to a PC build | **Confirmed.** | Platform mr only. |
| F36. A card "for players with slow reactions, hold every guard at 3.5 s" reaches rated chess players, labelled sourced, against the block's own "do not make the game flatter" | **Confirmed.** | A card written for players with a stated limit (slow reactions, low vision, seated, limited mobility) ranks lower when the brief says the players are experienced and names no such need. It no longer arrives in g4's options; a brief that says "some of our members have slow hands" still gets it. |
| F37. The only timeline for a two-minute MR battle no longer arrives at g5's prototype | **Confirmed**: it ranked 7th among searched cards, behind cases that matched the theme, and rules now take more room. | At the prototype step the flow template of the chosen genre and platform whose length is nearest to one go is routed as a worked example and takes no searched card's place (2 minutes for g5, 2 minutes for g2's 90 s turns, none when the length is that of a whole event). |
| Smaller: `pu-calm-tour-route` gives 2.5 to 3 m spacing against the limits of a small floor | True. | The card now defers to the engine limits and to a straight line for an unsteady walker. |
| The block script failed when this machine's embedding login ran out | Seen here too. | The script refreshes the login once and tries again. |

Checks: `node eval/rules-test.mjs` 44 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 51 passed. Retrieval on the 36 steps, previous commit against this one in one run: precision 0.855 and 0.855, essential recall 0.580 and 0.580 (the 36 steps have none of the new brief fields, so they do not exercise these changes).

**Rounds per game so far: g1 3 (closed), g2 3 (closed), g3 3, g4 3 (closed), g5 3.** The plan was 10 to 15 rounds per game. Claude B's judgment, which the re-runs support, is that after round 4 the blocks mostly stopped changing what it would build, so more rounds with the same designer would be padding. The loop continues from another angle instead (see below).

**Claude B's ranking after five games of what makes the base good** (its words, shortened): (1) engine facts read from the code did the most: every one changed or settled a decision; finish them for all engines before writing more advice. (2) Facts carried from the interview with the creator's own sentence; word triggers failed in every round they were used alone. (3) Lessons from design reviews: useful and unplayed, they need playtests more than they need more of them. (4) Literature cards: two shaped a decision in five games; they may matter more for a weaker designer model. (5) Coverage is still thin for remote and paired play on PC, playtest questions, what the model catalogue holds for a theme, and creators who want something the engines lack.

All five games are closed: **g1 3 rounds, g2 3, g3 4, g4 3, g5 4.** The last re-run of each changed no decision.

### Round 6 (7 Dec 2026): two new angles
**6a. The designs made without the knowledge base.** After the first blind comparison (`COMPARISON.md`) showed that reviewers found those the better games, Claude B read them and sorted what they give the players that its own designs do not: impossible in the engines, possible and not thought of, or possible and a card talked it out of it. The last group is five cards:

| Card | What it did | Done |
|---|---|---|
| `st-label-safe-verbs` (always on at the runner prototype) | Turned the labels of a game about remembering into instructions: "Visit the water jar" where the other design wrote "The water was always cool." | The card now says what it protects against (a label that names an action the player cannot do) and that a label need not be an instruction: a line of story or memory is welcome. |
| `pt-flow-mr-first-time` | "15 to 20 s of standing still" for an unsteady 72-year-old; the other design started her seated | "Being still"; seated first for an unsteady or elderly player. |
| `un-hidden-assumption-spectators-see` | Written for walking games; in a sword battle it put the boss on the crowd's side, so swings point at the public | The card says it is for walking games. New card `rv-battle-crowd-behind-the-player`: enemies come from the side without people; routed for an MR battle with people watching. |
| `cs-thai-folklore-adults` | Its caution ("invented spirit names") made the enemies generic | The caution is about sacred things; named folklore creatures are allowed where the catalogue has them. |
| `gn-runner-pc` ("avoid assuming PC adds jumping") | Obeyed silently: the creator was never told his parkour race has no jumping | New card and wish rule `rv-wish-jump-climb`: say that the player walks, and what stands in for a jump. |

Also from 6a, read from the engine code: what a checkpoint does on arrival (shows its label for about 2 s, adds the points, plays a tone; nothing else can be triggered) and that all sound is built-in tones with no music or voice. Both are now in the runner's limits line, because the designer could not tell whether a stop can play a surprise or a sound.

**6b. A weaker designer.** Claude Haiku 5.5 designed the same five games with the blocks, in three calls in sequence as the real tool works, each block printed for the option it picked itself (`games/weak-designer-seq.mjs`, `haiku-rag-seq.md`). Claude B read its designs against the blocks it was given: 12 findings (H1 to H12). In short, a weaker reader copies the numbers of worked examples, reads "offer" as "do", follows a card and a fact that disagree, and can be talked out of the creator's main wish.

| Finding | Done |
|---|---|
| H1. "Offer a turn of about 40 s" was read as permission: the creator's 90 s became 40 in the plan, with "as you asked" | The sentence now says to keep the creator's number in the plan, put the alternative in what is said to the creator, and that only the creator changes it. |
| H2. The creator's quoted sentence ("even mid-jump") was copied into the rules the player reads, in a game with no jumping | The facts say quoted sentences are the creator's words, not text for the game; the runner's limits say the player walks. |
| H3. A card about the online race mode was followed for two people sharing one laptop | The play-mode fact says what it rules out; cards about the online modes rank lower when players take turns on one device. |
| H4. **The most serious:** a label "Sit for a moment by the swing" at a stop with no real chair, for an unsteady player | The rest card: not the first stop, and "sit" only at the stop that has the real chair. The label card: no sit, lean or lie down in mixed reality unless a real seat stands there. |
| H5, H6. "Four stops 2.0 to 2.9 m apart" on a floor whose diagonal is 2.92 m; a portal that needs a full turn back; a stop in a corner | The limits give the spacing for 3 and 4 stops in a line on the measured floor, say that the leg to the portal is part of the route and counts as a turn, and that a stop in a corner leaves no room for a helper. |
| H8. A beginner flow template copied almost number for number for rated chess players; the lesson that would have stopped it never arrived (it had reached Claude B only by search) | The beat lesson is routed by the brief for experienced tactics players. A worked example's label now reads "take the order of events, never the numbers; the limits and the facts overrule them", and a flow template sent to experienced players says it starts too easy. |
| H9. The creator's ranking rule replaced by the engine's without a word; "player at the keyboard" for boards that are clicked | New brief field `ranking`: the creator's rule is stated next to the engine's with "say so". The limits name the PC input of each genre. |
| H10. The creator asked to fight a monster; the weaker designer picked a three-gate runner with no monster and did not say so, pushed by "one option breaks the most obvious assumption" | The options card: that option is there to test the assumption, not to be picked; a pick that drops the creator's main wish says so in its first line; exactly three options. |
| H11. A two-minute timeline stretched over a route a few metres long | The MR runner limits say how long the longest route on the floor takes at a slow walk (our assumption, stated as such). |
| H12. In a custom game the weaker designer still designed an engine game | The block's first line names what the creator kept, in their words, and cards about what the engines offer for playing together rank lower there. A length in a custom game is called a length, not a limit. |
| H7 (one board where the limit says 3 to 6, in an option it did not pick) | A slip of the model; nothing changed. |

Checks: `node eval/rules-test.mjs` 52 passed, `node eval/timing-test.mjs` 38 passed, the app's tests 52 passed. Retrieval on the 36 steps, previous commit against this one in one run: precision 0.855 to 0.847, essential recall 0.537 to 0.539.

Next: the weaker designer runs again on the repaired base, to see which of H1 to H12 come back.

**After 6b, same day.** From Claude B's answers: the facts now multiply ("N s holds at most K turns of T s, before handovers"), and when a genre is picked they print the creator's pitch beside what the player does in that genre, with "if that is not what the creator asked to do, say so in the first line".

### Round 7 (7 Dec 2026): the weaker designer again, on the repaired base
Claude Haiku designed the five games a second time (`games/<game>/haiku-rag-seq2.md`, made on 7eea187). Claude B read them against H1 to H12.

| | Findings |
|---|---|
| **Gone (7)** | H1 (the creator's 90 s is kept; the 40 s turn is an option "and is not the pick"), H3, H4 (rest at the middle stop with the real chair, label "The water was always cool. Rest here if you like."), H5 (three stops 1.4 m apart, as the floor allows), H9 (the ranking is said in all three boxes; mouse input), H10 (the battle is picked: "runner keeps only the walk and drops the fight"), and the main failure of H12 (the custom game now has a real two-player rule: a door opens when both reach their rune). |
| **Changed shape (4)** | H2: the rules the player reads still say "your distance is your score" while the game scores otherwise. H6: an out-and-back route written beside "does not change direction". H8: the beat is fixed at 3.0 s but the template's skeleton and clock are still copied, and one attempt is 8 minutes where the creator said a few. H11: a boss that arrives at 1:30 and is "finished by about 100 s". Three of the four are one habit: the corrected sentence is written next to the uncorrected plan. |
| **Still there (1)** | H7: an option with one tactics board where the limit says 3 to 6. |
| **New, caused by the repairs (3)** | N1: the hard puzzle is now flat. Speed was forbidden and guards were held down by another card, so the last board is no harder than the second; the weaker designer took the prohibition and not what the rule asks for in exchange. N2: a condition copied into the plan and not evaluated ("floor must be 4 x 4 m or more for the beast") on a 3 x 4 m floor. N3: over-explaining to the creator, three questions per step, card ids shown to the creator, and "as you asked" about numbers the creator never gave. |

Done in this round:
- The facts header: say a change once, in at most two points, ask only when the design cannot go on; never "your number" or "as you asked" about something the creator did not say; the rules the player reads state what the game really does. An assumed length is printed as "NOT said by the creator".
- One joined fact for what ends a go and what decides the winner: the creator's cutoff and ranking beside the engine's rule for the picked genre.
- Limits: every listed option must be inside them; "this floor is 3 x 4 m: plan no beast" is evaluated; a boss that arrives at T is down at T + 12 s at the earliest; a portal behind the last stop is a turn of 180 degrees; for a harder tactics game use the top of the ranges on the last board, not a shorter beat.
- Cards: `rv-unsteady-fewer-turns` (out and back has one full turn, plan it at a stop), `rv-tactics-beat-is-thinking-time` and `pt-grade-challenge-axes-apart` (reach the top of the limits by the last board for experienced players).
- Custom games: the block says the genre is "custom", not to pick or rule out an engine genre, not to take an engine's score or flow as the design, and that a rule making players depend on each other is allowed.

Not done, and why:
- **Flow templates still carry their clock times and counts.** Claude B's test (send only the order of events) is the next experiment; and when the brief has an outside stop, only the stopped-event timeline should be sent.
- **Custom mode.** Claude B's judgement: "When every card is an engine example, a weak reader builds the engine's game and adds the wish as an exception; a strong one ignores most of the cards. Neither is the base helping." It proposes sending a custom game only the method cards and the creator's kept wishes, and testing that against no cards before believing it helps. That is a product decision for Poom.
- A check that one attempt fits what the creator said ("a few minutes").

Checks: rules 54 passed, timing 38, the app's tests 53.

### Round 8 (7 Dec 2026): the weaker designer's third run, and a leak
Claude B read `haiku-rag-seq3.md` (made on 7947ea2). Gone: H2, H6, H7, H11, N1 (board 6 now has "6 targets, 4 guards, 4 tables, 4 cracks, 3.0 s beat"). Smaller: H8 (the template's ladder is still the skeleton), N2 (the beast is decided, but counts are left as ranges: "grunts only (2 to 4)"), N3 (one question asked twice). Game 1 is now a custom game with a rule of its own ("each holds a half of a lantern that reveals only part of the room"); Claude B rates it the best of the weaker designer's five.

**The leak.** Two label lines from the no-base design of game 3, which Claude B had quoted in round 6a as better labels, had been written into `st-label-safe-verbs` as examples, and Haiku reproduced them on the same brief. Removed (examples from another scene), a test forbids them (`eval/rules-test.mjs`, "round 8"), game 3 re-run and re-judged. See `COMPARISON.md`.

**Claude B's wider point, recorded as a limit of the whole loop:** every card written in this loop was written from these five briefs, and the later runs are on the same five. Before against after on these briefs is in-sample.

**Is another round on this designer worth it?** Claude B: "No. Wording has done what it can here." What is left needs building: flow templates without clock times and counts, a check that one attempt fits what the creator said, a plan schema that refuses a range, the catalogue of models, and custom mode with method cards only. The loop stops here.

Checks: rules 55 passed, timing 38, the app's tests 53.

### Round 9 (7 Dec 2026): from the hold-out test, not from a review
The hold-out test on 12 unseen briefs (`results/rag3/holdout/RESULT.md`: +1.75 overall, 9 of 12 briefs for the base, p = 0.076, not significant) lost three briefs for one reason: the base stated as fact what the interview model had filled in wrongly.

| Cause | Done |
|---|---|
| The interview model filled `decision: "method"` for a side wish nobody had asked the creator about, and a plain game became a custom game (two briefs) | A decision counts only with `decision_quote`, the creator's own answer after being told. Without it the wish stays an open question and the game stays an engine game. |
| "About 18 of them, taking turns one at a time" with `play_mode: "race"` was computed as 18 walkers at once, on a floor cut into 18 cells | The creator's words about turns win over the head count ("N at a time" gives N; "one at a time", "taking turns" give 1). |
| The designer saw the contradiction, wrote it down, and followed the wrong fact | The facts header says the facts were filled in from the conversation, and where one contradicts what the creator typed, the creator's words win and the designer says so. |

On the three briefs the repaired code now gives one walker and no custom mode. That is a check that the fix does what it says, **not a re-test**: the 12 briefs are used up. Checks: rules 56 passed, timing 38, the app's tests 53.

What the hold-out showed that eight rounds of review could not: in the loop the structured briefs were written with care by the reviewing session. The real interview step is a model, and it makes mistakes the base then repeats with authority. The next test has to include that step as it really runs.

### Second hold-out test (8 Dec 2026): the round 9 base on 30 new briefs
`results/rag3/holdout2/RESULT.md`. Protocol and briefs committed first (`4d553e7`), base pinned at round 9. **+3.88 overall (3.24 to 7.12), 30 of 30 briefs for the base, exact p = 0.000000002.** No base design is a custom game; the interview model marked an outside wish in 9 briefs and gave none a decision. Promises the limits rule out: 353 to 63. Silent changes level (66 to 60). A check by code alone (`mech.mjs`): designs with a number the engine cannot take, 22 of 60 without the base, 14 of 60 with it.

What the 14 show, for the next round (not done): the plan's count is called "units" and the weaker designer wrote 1, 9, 24 and 38 into it; four plans set a turn cutoff equal to the whole play; the hazard ceiling of 12 is in the schema and not in the limits text.

### Round 10 (8 Dec 2026): three items logged as not built, built while the test ran
Made in the app copy while the second hold-out ran on the pinned copy; **not part of that test and not measured.**

| Logged in | Item | Done |
|---|---|---|
| Round 7 | Flow templates carry their clock times and counts; a weaker designer copies them although the label says not to | Each of the 10 flow cards has an `order` written by hand: the events in order, with no digit in it. That is what is sent, labelled "the order of events of a worked example for another brief: the times and counts come from the facts and the limits"; do and avoid lines that contain a number are left out. A first version cut the numbers out with patterns and lost half the events (one card came out as "intro, boss, results"), so nothing is cut by pattern. |
| Round 7 | A check that one attempt fits the length the creator gave | The prototype's flow is read to its last time and compared with one go (the creator's turn length, or the play length when players do not take turns and it is not an event). More than 10% over (25% when the creator said "about", 2% when exact) is returned to the designer, unless a decision's conflict says that one go will run over. This is a check in the app (`flowErrors`), not text in the block. |
| Round 8 (N2) | Counts left as ranges ("grunts only (2 to 4)") | The limits header says: where the builder needs a count or a time, write one number, never a range. In the real tool the build step's schema already takes only numbers; the ranges appeared in the free-text harness. |

Not built: the catalogue index of models; the three items the second hold-out's mechanical check found.

Checks: rules 57 passed, timing 38, the app's tests 53. App commit `9f3ab3f`.

### Round 11 (9 Dec 2026): the three things the second hold-out's check found
Built before the third hold-out and measured by it (`../holdout3/RESULT.md`). App commit `c20a0c5`.

| Found by the check | Cause | Done |
|---|---|---|
| 7 plans gave a number of boards or chapters outside 3 to 6 (1, 9, 24, 38) beside a text that said "5 boards" | The plan's fields were never explained to the designer: `units` is a bare name | The limits say, from the schema, what `plan.units` counts for the picked kind of game and its range, "the same number the text gives, and never a count of players, enemies, pieces, targets, turns or minutes" |
| 3 walking courses had 14 to 16 hazards | The ceiling of 12 was in the schema and nowhere in the limits text | Printed, read from the schema |
| 4 plans had a turn cutoff as long as the whole play | **The check was wrong, not the plans.** All four are solo games where the creator gave the length of one attempt, so one go is the whole play | The check now objects only to a cutoff longer than the whole play, or as long as the match when players take turns in a match. The limits also say when the field applies and to leave it empty otherwise. The second test's count with the corrected check is 22 of 60 without the base and 10 of 60 with it, reported beside the original 14 |

### Third hold-out (9 Dec 2026): round 11 against round 9 on 30 new briefs
Protocol before any brief. Designs with a number the engine cannot take: 4 of 60 (round 9), 0 of 60 (round 11); exact sign test p = 0.125, **not shown**. Reviewed overall score 6.22 and 6.12 (-0.11, p = 0.62): no difference. Counts written as ranges: 7 build plans to 0. Full result and limits: `../holdout3/RESULT.md`.

**Build and play.** For the first time designs were built: every battle and tactics design through the tool's own build step, then played in the real engine by its test player in headless Chrome. Round 9: 4 of 20 refused (the four the check flagged), 14 played to the end. Round 11: none refused, 19 of 20 played to the end. On the second test's designs the base made little difference to whether a game runs (16 of 22 without it, 21 of 29 with it): the build step holds every design to the engine's ranges, so this count says whether a game runs, not whether it is the game the creator asked for.

**Found by building, not by any review:** the battle engine crashed on a "collect" goal with the default item (a shape its art file never imported; repaired at app commit `a307e61`); the tactics test player gave up when a guard stood in its line (it now waits, `332738f`); and an exhaustive search of all 14,000 tactics board settings found one whose board cannot be won.

### Round 12 (9 Dec 2026): the catalogue index, logged since round 7
For a walking course, the designer is told which words of the brief have a ready model and which themed sets the library holds, read from the editor's own baked catalogue (1,925 models). The match is by what a model is (the end of its name) and its tags: a first version matched any word and found a "gear-tooth bridge" for "tooth". A word with no match is only "no model under that name"; "boat" does not find "ship". Built after the round 11 copy was pinned: **not measured.** App commit `dcb2d3a`. The code is in `src/catalog.mjs`; the catalogue itself is not published here.

Not built: a decision on games outside the engines (send only method cards, or say so and stop); repairs for the one unwinnable tactics board and for walking courses, which the build-and-play script does not cover.

Checks: rules 59 passed, timing 38, the app's tests 53.

### Fourth hold-out (10 Dec 2026): do the cards add anything beyond the limits and the brief's facts
Protocol before any brief, 30 new briefs, the same two designers and two reviewers, three arms of the same base (round 12): **limits** (brief facts, engine limits, model library, no card), **rules** (plus rule-routed cards), **full** (plus cards by similarity search). Reviewed overall score 6.43 / 6.09 / 6.09. Primary comparison, full minus limits: -0.34 per brief (10 briefs for, 19 against), exact sign-flip p = 0.11: **no gain from the cards shown**, and no significant harm. Full minus rules: 0.00 (p = 1.00). Check by code: designs the engine cannot take 0 / 4 / 1 of 60, all five a stop or hazard too close to the room's edge. Post hoc only: the drop is in Haiku's designs (5.80 / 4.93 / 5.00), Sonnet's are level (7.07 / 7.25 / 7.18). Build and play was stopped by the machine after 20 of 59 games and is not reported as a result. Full result and limits: `../holdout4/RESULT.md`.

**What follows, as fixed in the protocol:** the next work goes into the facts and limits and into the missing baseline (limits written into a plain prompt, without the tool), not into more cards. The cards are not deleted; the switch `--cards none|rules|all` stays in the block printer (app commit `d14c2c1`).

**Also repaired (app commit `6144ddf`):** the tactics engine now checks every board with its guards in place; the exhaustive search finds 0 unwinnable boards of 14,000 (was 1).
