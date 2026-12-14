# Land Builder RAG: an open knowledge base for AI-assisted XR game design

A design-knowledge base and retrieval code for an AI game-design assistant. The assistant interviews a creator (a teacher, a parent, a museum, an event organiser), proposes game options, prototypes and builds a game for **Quest mixed reality** or **PC**. At every step it retrieves knowledge cards from this base and cites them.

**Browse it:** https://poomxchapon.github.io/land-builder-rag/ (cards, fact rules, evaluation, full design runs with vs without the knowledge base, knowledge gaps, and a retrieval demo that runs in the browser)

| | |
|---|---|
| `data/cards/*.json` | **1,114 knowledge cards** (v3) in 9 categories (genre, space, theory, uncertainty, prototype, purpose, story, culture, cases) |
| `data/index.json` | all cards + their embeddings (embeddinggemma-300m, 768-d, int8, base64): what dense retrieval searches |
| `data/facts.json` | **108 fact rules**: engine limits, defaults and genre rules, with structured triggers; overlapping rules share a `topic` |
| `data/references.json` | **the published works** the cards cite or that support them (44, each DOI checked on Crossref, ISBN on Open Library, URL live) |
| `data/card-sources.json` + `pipeline/sources.mjs` | **where each card comes from**: provenance (literature, platform guideline, studio document, engine, design sessions, design practice), the works it cites, and for design-practice cards any supporting reading an AI agent matched and a second blind check confirmed |
| `data/graph.json` | card-to-card links (similar, shared tags) |
| `data/gaps.json` | **knowledge gaps**: 562 needs found in 54 design sessions, graded against the cards (57% covered, 40% partly, 3% none), by topic, venue and phase, and 20 themes of cards to write next |
| `template/game-template.json` | **game description template**: one shared skeleton for describing a whole game (12 sections, 49 slots), each section mapped to where it lives in a Unity and an Unreal project |
| `template/fill.mjs` + `results/template/template-fill.json` | the template filled by an AI agent from the 20 design runs (stated / implied / missing, with evidence), and all 1,104 cards sorted into template slots |
| `src/rag.mjs` | dense retrieval with tag boosts (the live baseline) and the prompt block the AI receives |
| `src/rag2.mjs` | BM25, reciprocal rank fusion, fact routing by rules, graph expansion, and the cascade that combines them |
| `eval/` | a card-level retrieval test: 36 design steps, 1,295 graded (step, card) pairs, two labellers, `score.mjs` to recompute every number |
| `pipeline/` | the scripts that built the base (ingest, distil, facts, graph, eval), for reference |
| `results/RAG-V2-RESULT.md` | the full write-up |
| **`results/rag3/blind-test/RESULT.md`** | **three-way blind test (7 Dec 2026)**: 20 new briefs designed with no cards, the old cards and v3, scored blind by Claude and ChatGPT: overall 6.38 / 6.70 / 7.13, not significant (p = 0.06 for v3 against no cards); the 60 designs and 40 reviews are in the folder |
| `src/timing.mjs`, `eval/timing/`, `eval/timing-test.mjs`, `eval/timing-bench.mjs` | **timing facts**: match length, turn length and whether the clock can end play, with four labelled sets of briefs (312) written without seeing the code, and an offline test (38 checks); word patterns give only a hint, a cutoff is a fact when the creator's quoted answer or the approved plan confirms it, from the review loop with ChatGPT (`results/rag3/REVIEW-LOG.md`) |
| **`results/rag3/holdout/RESULT.md`** | **hold-out test** (7 Dec 2026): 12 briefs nobody in the loop had seen, protocol and briefs committed before any design; two designers (Claude Haiku, Claude Sonnet), with and without the base, 48 blind reviews. Overall 4.02 without, 5.77 with (+1.75), 9 of 12 briefs for the base, **p = 0.076, not significant**. The three losses come from a wrongly filled structured brief that the base repeated as fact |
| **`results/rag3/holdout2/RESULT.md`** | **second hold-out test** (8 Dec 2026): 30 new briefs, protocol and briefs committed before any design, base at round 9; the same two designers and two reviewers, 120 designs, 120 blind reviews. Overall 3.24 without the base, 7.12 with it (**+3.88**), the base ahead on **30 of 30** briefs, exact p = 0.000000002. A check by code alone: designs with a number the engine cannot take, 22 of 60 without the base and 14 of 60 with it. Limits: all designers and reviewers are AI models, the reviewers can tell the designs apart by content, and nobody built or played a game. |
| **`results/rag3/holdout3/RESULT.md`** | **third hold-out test** (9 Dec 2026): 30 new briefs, protocol committed before any brief; the base at round 9 against the base at round 11 (rounds 10 and 11 were built from the second test's check). Designs with a number the engine cannot take: 4 of 60 against 0 of 60, exact p = 0.125, **not shown**. Reviewed overall score 6.22 against 6.12, no difference (p = 0.62). **Build and play**: the battle and tactics designs were built by the tool's own build step and played in the real engine by its test player: 14 of 20 (round 9) and 19 of 20 (round 11) played to the end, and building found an engine crash no review had found. Still no person has played a game. |
| **`results/rag3/holdout4/RESULT.md`** | **fourth hold-out test** (10 Dec 2026): 30 new briefs, protocol committed before any brief; three versions of the same base: limits and brief facts only, plus rule-routed cards, plus cards by similarity search. Overall 6.43 / 6.09 / 6.09; full minus limits -0.34 (p = 0.11). **No gain from the knowledge cards is shown**: the measured gain of the base sits in the engine limits and the brief facts |
| **`results/rag3/claude-loop/COMPARISON.md`** | **five games with and without the knowledge base, before and after the review loop** (7 Dec 2026), scored blind by Claude and ChatGPT in three passes: 4.8 / 5.9 / 5.9 with five lines about the engines, 3.9 / 5.8 / 7.5 when reviewers get the engine's limits and score truth to the creator. A weaker designer (Claude Haiku): 3.1 / 4.1 / 6.8, in-sample. The designs, briefs, step files and reviews are in `claude-loop/games/` |
| **`results/rag3/claude-loop/LOOP-LOG.md`** | **review loop with a second Claude session** (from 7 Dec 2026): it designs games with the base and reports faults, each reproduced before it is fixed; the whole conversation is in `CHAT.md`. `eval/rules-test.mjs`, `eval/scope/` |
| **`results/RAG-V3.md`** | **v3 (2 to 7 Dec 2026)**: 66 cards corrected against the engine, 69 new cards from pages that were read, provenance for every card, rules with yes / no / unknown, the engine's limits (`data/ENGINE-LIMITS.md`, `src/limits.mjs`), `src/rag3.mjs` |
| `results/ab/ab-rag-on-off.json` | **end-to-end A/B**: 10 briefs designed with and without the knowledge base (options, prototype decisions and their sources, retrieved cards, build goal), scored blind by 4 AI judges: preferred with 17/20, overall 7.35 vs 6.30, AI-guessed decisions 14% vs 26% |

No dependencies. Node 18+.

## Quick start

```bash
git clone https://github.com/poomxchapon/land-builder-rag && cd land-builder-rag
node examples/v3.mjs              # what RAG v3 sends for a design step: rules, open questions, the brief's facts (no keys needed)
node examples/search.mjs          # v2: fact rules + BM25 for an example design step, no keys needed
node eval/score.mjs               # recompute the results table from the published labels
node eval/score.mjs --claude      # the same, with the second labeller
```

With Cloudflare Workers AI credentials (`CF_ACCOUNT_ID`, `CF_API_TOKEN`), `examples/search.mjs` also embeds the query and runs dense search, the full method C below. Any embedding service works if it uses `google/embeddinggemma-300m` with the same prefixes (`queryText`, `docText` in `src/rag.mjs`).

Use it in your own code:

```js
import { loadIndex, retrieve } from './src/rag.mjs';
import { retrieve2 } from './src/rag2.mjs';
const ix = loadIndex(JSON.parse(fs.readFileSync('data/index.json', 'utf8')));
const facts = JSON.parse(fs.readFileSync('data/facts.json', 'utf8')).facts;
const step = { phase: 'options', brief: { platform: 'mr', width_m: 4, depth_m: 5, concept: '...' } };
const hits = await retrieve2(ix, queryVector, step, { facts: { list: facts, byId: new Map(ix.cards.map(c => [c.id, c])) } });
```

## A card

```json
{ "id": "cs-too-many-checkpoints-small", "kind": "pitfall", "title": "Too many checkpoints in a small room",
  "text": "A 3 x 3 m living room has only about 1.8 m of usable side after the 0.6 m edge margin ...",
  "use_when": "...", "do": ["..."], "avoid": ["..."],
  "tags": { "platform": ["mr"], "genre": ["runner"], "phase": ["options", "build"] }, "source": "FortalLand engine" }
```

Field definitions: `data/CARD-SPEC.md`.

## Results: does the right card reach the AI?

36 design steps from 18 recorded design sessions (simulated creators), all four phases. Each method's top 15 cards were pooled and graded blind by an LLM (0 not useful, 1 helpful, 2 essential). k = what the live system sends (6 or 9).

| Method | Essential recall@k | Precision@k | MRR | Better / worse than A | Sign test p |
|---|---|---|---|---|---|
| A dense + tag boosts (baseline) | 0.236 | 0.605 | 0.575 | | |
| B LLM query refinement | 0.240 | 0.628 | 0.542 | 17 / 11 | 0.34 |
| **C facts by rules** | **0.356** | **0.733** | **0.803** | **27 / 3** | **< 0.0001** |
| D hybrid BM25 + RRF | 0.207 | 0.633 | 0.563 | 10 / 15 | 0.42 |
| E hybrid + cross-encoder rerank | 0.199 | 0.577 | 0.544 | 11 / 15 | 0.56 |
| F hybrid + graph | 0.230 | 0.648 | 0.588 | 10 / 15 | 0.42 |
| H facts + refinement | 0.370 | 0.731 | 0.796 | 26 / 6 | 0.0005 |
| I facts + graph | 0.369 | 0.750 | 0.803 | 25 / 6 | 0.0009 |

- **Routing hard facts by rules is the one clear win.** Engine limits and genre rules do not look like the creator's words, so vector search misses them; a structured trigger on the brief (platform, genre, room size, children, daylight, words the creator said) does not.
- BM25, reranking and the similarity graph did not help on these short English cards.
- Even the best method delivers about 37% of the essential cards: a step has about 10 essential cards and 6 to 9 slots. Next: merge near-duplicate cards, and typed relations (genre → its rules, an impossible wish → the nearest buildable thing).
- A second labeller (Claude, 8 steps, 288 cards) agreed with quadratic weighted kappa 0.77. On those steps facts still raise precision, with a smaller gain.

**Caveats.** LLM labels, not human designers; the "essential" definition names constraints and safety facts, which favours C; pooling bias; simulated creators; retrieval only, not final design quality.

## What is not here

The raw source documents and the chunk layer (studio game design documents, internal guides) and the raw design conversations are not published. Cards distilled from them are, without verbatim excerpts. The LLM steps in `pipeline/` (distil, facts, eval labelling) call the design assistant's own LLM wrapper, which is not in this repository; they are included to document the method.

## Cite

```
Fortal Interactive (2026). Land Builder RAG: an open knowledge base for AI-assisted XR game design. https://github.com/poomxchapon/land-builder-rag
```

## License

Code: MIT (`LICENSE`). Cards, rules, graph and evaluation data: CC BY 4.0 (`DATA_LICENSE`).
