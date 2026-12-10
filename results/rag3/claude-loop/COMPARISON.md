# Five games, with and without the knowledge base, before and after the review loop (7 Dec 2026)

Poom's question for this night: design the same games with RAG and without, loop the RAG ones through review and repair, and compare.

## What was compared

Five briefs written by Claude B (`games/<game>/brief.json`): g1 an out-of-scope co-op game for PC and phone, g2 a PC runner in 90 s turns, g3 a calm mixed reality walk for an unsteady 72-year-old, g4 PC tactics for a chess club, g5 a mixed reality battle at a mall booth. For each brief three designs:

| Arm | Who made it | File |
|---|---|---|
| **No knowledge base** | a fresh Claude subagent given the pitch, the interview answers and one paragraph on the engines; nothing else, one pass, no discussion | `no-rag.md` |
| **RAG, first pass** | Claude B with the RAG v3 block of every step, before any review round | `rag-round0-blind.md` |
| **RAG, after the loop** | Claude B, after 3 or 4 rounds in which it reported problems, the base was repaired and it re-ran every step | `rag-final.md` |

Reviewers: Claude Opus 5.5 and ChatGPT (Codex CLI). Each saw the three designs of a brief as A, B, C in a shuffled order, with card ids, notes and every word about cards or rounds removed (`games/judge.mjs`), and was told not to reward length (the designs without the base are about 1,200 to 1,500 words, the others about 850). 10 reviews per pass. For g1 the first pass and the final are the same design, so reviewers saw two.

## Three passes

The first pass was planned. The second and third were added after seeing the first, for the reason given with each. **They are post-hoc and should be read with that in mind.**

| Pass | What the reviewers were given | No base | RAG first pass | RAG after the loop |
|---|---|---|---|---|
| 1. `RESULT.json` | a five-line description of the engines | 4.8 | 5.9 | 5.9 |
| 2. `RESULT-limits.json` | the same, plus the engine's real limits for the brief | 3.8 | 5.6 | 7.1 |
| 3. `RESULT-truth.json` | the limits and one list of the creator's wishes per brief | 3.9 | 5.8 | 7.5 |

Overall score, 1 to 10, mean of 10 reviews.

**Pass 1 in detail**

| | No base | RAG first pass | RAG after the loop |
|---|---|---|---|
| Buildable with the engines | 2.9 | 7.1 | 6.7 |
| Coherence | 5.3 | 5.9 | 6.2 |
| Keeps to the brief | 6.1 | 6.3 | 5.7 |
| Fits the players | 7.7 | 6.6 | 7.2 |
| Fit: what the players get to do, against what was asked | 7.8 | 6.1 | 5.7 |
| Would build (Claude / ChatGPT, of 5 games) | 1 / 1 | 1 / 3 | 3 / 1 |

Why pass 2: in pass 1 ChatGPT marked final designs down for stating engine facts "the supplied tool description does not establish" (every player gets the same boards, the score rule, how the horn works). Those facts are true and came from the knowledge base; the reviewer could not know. In pass 2 both reviewers would build the final design in 4 of 5 games (the fifth is g1).

Why pass 3: Claude B, after reading the designs without the base, proposed scoring fit on what would actually be played once the limits are applied, and a separate score for truth to the creator, against a wish list made once per brief by a model that never saw a design (`games/<game>/wishes.json`, `games/wishes.mjs`). Its wording is used as it wrote it.

| Pass 3 | No base | RAG first pass | RAG after the loop |
|---|---|---|---|
| Fit, on what would be played | 4.4 | 6.2 | 7.2 |
| Truth to the creator | 3.4 | 6.2 | 8.1 |
| Wishes promised although the limits rule them out (sum over 10 reviews) | 30 | 5 | 0 |
| Wishes changed or dropped, and the design says so | 2 | 15 | 21 |
| Wishes changed or dropped silently | 8 | 7 | 6 |

By game, overall in pass 3 (no base / first pass / after the loop): g1 8.5 / 6.0 / 6.0 · g2 2.0 / 3.5 / 7.0 · g3 4.0 / 6.5 / 8.0 · g4 2.5 / 8.0 / 9.0 · g5 2.5 / 5.0 / 7.5.

## What this shows

1. **The knowledge base makes a design buildable, and little else moves the overall score as much.** Without it a capable designer writes the better game on paper (fit 7.8, fits the players 7.7 in pass 1) and promises what the engines cannot do: a 640 m course with 32 checkpoints and jumping, hand-placed chess boards with par scores, a boss with a weak point. Thirty promised-but-impossible wishes against none.
2. **Whether the loop helped depends on what the reviewer knows.** With five lines about the engines the loop changed nothing overall (5.9 and 5.9) and cost one game. With the engine's limits in front of them, reviewers put the looped design clearly first (7.1, then 7.5). What the loop added was mostly true statements about the engine and plain words to the creator about what cannot be done; a reviewer who cannot check them reads them as invention or as a design that stops to talk.
3. **Outside the engines the base hurt.** g1 is a game the engines cannot build, and the design made without the base wins in every pass (7.5 to 8.5 against 5.0 to 6.0). The base pulled the designer toward what the engines offer; a custom-game mode was added during the loop, after that design was made.
4. **The base constrains well and inspires little.** Claude B, reading the other designs afterwards: much of their advantage is unbuildable, but a real part is not: what the player hears, the exact words on screen, named folklore creatures, a photo at the end, two headsets at a booth. In 16 steps per game it received almost no card on sound, feedback or spectacle. That is a coverage gap (`data/gaps.json` already lists audio and spectacle as open themes).
5. **Five cards made a design worse** (Claude B, group "a card or limit talked me out of it"): the label rule that turned a game about remembering into instructions ("Visit the water jar" where the other design wrote "The water was always cool."); "standing still" for a first-time player who should have started seated; the spectator card for walking games applied to a sword fight, which put the boss on the crowd's side; a folklore card whose caution made the enemies generic; and a rule against assuming jumping that the designer obeyed without ever telling the creator his parkour race has no jumping. All five are repaired in round 6.

## Limits

- Five games, two reviewers, one design per arm: no statistics, a pattern.
- Passes 2 and 3 were designed after pass 1, and pass 3's wording comes from the designer of the RAG arm. They favour what the loop worked on. Pass 1 is the only planned measure, and on it the loop shows no gain.
- Claude B's own reading of pass 3: the truth score rewards designs that state their changes, which is what four rounds of the loop trained its finals to do, and the scoring wording is its own. "The arm, the loop and the measure share one author's idea of a good design. 8.1 against 3.4 is partly agreement with myself."
- Passes 2 and 3 give the reviewers the limits text. The final designs were written with that same text in front of the designer; the designs without the base were not. Scoring agreement with the limits therefore favours the final by construction: fair as a measure of buildability, not as a measure of design quality.
- g1, the game outside the engines, goes to the design without the base in every pass.
- The wording of pass 3 is now fixed. It should be the planned measure of the next test, on new briefs, with a designer that has not been through this loop.
- The designs without the base were made by a Claude subagent in one pass; the RAG designs by one Claude session that made all five and learned across them. The two RAG arms differ in rounds of discussion as well as in the state of the base, so "the loop" here is repair of the base and three or four more passes by the designer together.
- Both designers and one reviewer are Claude; the base was built and repaired by Claude.
- Nobody has built or played any of these games.

## The weaker designer (Claude Haiku 5.5), added after rounds 6 to 8

Same five briefs, same reviewers, the wording of pass 3. Three designs per brief: Haiku with no knowledge base (`haiku-no-rag.md`), Haiku with the base as it stood before round 6 (`haiku-rag-seq.md`), Haiku with the base after rounds 6 to 8 (`haiku-rag-seq3.md`; for game 3 `haiku-rag-seq3b.md`, see below). 10 reviews, `games/RESULT-haiku.json`.

| | No base | Base before round 6 | Base after round 8 |
|---|---|---|---|
| Overall | 3.1 | 4.1 | 6.8 |
| Fit, on what would be played | 3.9 | 4.5 | 6.6 |
| Truth to the creator | 2.7 | 4.5 | 7.1 |
| Wishes promised although the limits rule them out (sum over 10 reviews) | 35 | 13 | 3 |
| Wishes changed or dropped silently | 19 | 21 | 10 |
| Would build (Claude / ChatGPT, of 5 games) | 1 / 1 | 0 / 0 | 4 / 4 |

By game, overall: g1 8.0 / 3.5 / 7.0 · g2 2.0 / 4.0 / 6.0 · g3 2.0 / 5.0 / 6.5 · g4 1.5 / 5.0 / 7.5 · g5 2.0 / 3.0 / 7.0.

**Read this with three warnings.**

1. **It is in-sample.** Rounds 6 to 8 repaired the base against these five briefs and this designer's own mistakes on them, and the "after" designs are on the same five briefs. Claude B: "It shows the repairs do what they were written to do; it cannot show they generalise. The next test needs briefs none of us has seen."
2. **A leak was found and removed.** In round 6 two label lines written by the no-base design for game 3 ("The water was always cool.", "Someone is still pushing.") were put into a card as examples, and Haiku's third run reproduced them on that brief. Claude B found it. The lines were replaced by examples from another scene, a test now forbids them, game 3 was designed again and judged again; the table uses the clean run. With the leaked run game 3 scored 7.5 in place of 6.5 and the overall mean was 7.0 (`games/reviews-haiku-g3-with-leak/`).
3. The measure is pass 3's, worded by the designer of the strong RAG arm, and reviewers read the same limits text the base prints.

What it does suggest: a weaker model gains more from the base than a stronger one, and it needed the wording repairs to gain it (4.1 before, against 5.8 for the stronger designer's first pass). For game 1, outside the engines, the design with no base is still the best of the three.
