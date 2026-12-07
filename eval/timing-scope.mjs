// Set D (scope): 30 pairs, the same timed event ends the run in one brief and not in the other. Unseen when scored.  node eval/timing-scope.mjs
// A pair counts only when both of its briefs are right. timing-round3.mjs is the reader as pushed after review round 3.
import fs from 'node:fs'; import { timingOf } from '../src/timing.mjs'; import { timingOf as r3 } from './timing/timing-round3.mjs';
const set = JSON.parse(fs.readFileSync(new URL('./timing/set-d.json', import.meta.url))), KIND = { 1: 'bonus deadline', 2: 'scenery', 3: 'withdrawn limit', 4: 'until X', 5: 'stopwatch + cutoff', 6: 'turn ends on action / on time' };
const score = fn => { const g = Object.fromEntries(set.map(x => [x.id, fn(x.text).cutoff])), ok = set.filter(x => g[x.id] === x.label), pairs = [...new Set(set.map(x => x.pair))];
  const pairOk = pairs.filter(p => set.filter(x => x.pair === p).every(x => g[x.id] === x.label));
  return { correct: ok.length, n: set.length, pairs_both_right: pairOk.length, pairs: pairs.length, wrong_certain: set.filter(x => g[x.id] !== x.label && g[x.id] !== 'unknown').length, wrong_unknown: set.filter(x => g[x.id] === 'unknown').length,
    by_kind: Object.fromEntries(Object.entries(KIND).map(([k, n]) => [n, ok.filter(x => x.kind == k).length + '/' + set.filter(x => x.kind == k).length])), wrong: set.filter(x => g[x.id] !== x.label).map(x => ({ id: x.id, want: x.label, got: g[x.id] })) }; };
const out = { round3: score(r3), round4: score(timingOf) }; fs.writeFileSync(new URL('./timing/score-d-rerun.json', import.meta.url), JSON.stringify(out, null, 1));
for (const [k, r] of Object.entries(out)) console.log(k, `${r.correct}/${r.n} briefs, ${r.pairs_both_right}/${r.pairs} pairs, wrong and certain ${r.wrong_certain}, unknown ${r.wrong_unknown}`, JSON.stringify(r.by_kind));
