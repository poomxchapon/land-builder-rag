// How ordinary is each trigger word? (Claude review round 3, F15: "Quest" and "headset" fired wish rules in every mixed reality interview)
// Counts, for every trigger word of every rule, the share of unrelated briefs it fires in: the 312 timing briefs, the 40 scope briefs
// and the creators' messages of the loop games. None of those texts was written about the rule's topic, so a word that fires often is an ordinary word.
//   node eval/word-audit.mjs [min share, default 0.02] [loop-games folder]
import fs from 'node:fs'; import path from 'node:path'; import { wordHit } from '../src/rag2.mjs';
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), facts = J('../data/facts.json').facts, min = +process.argv[2] || .02, LG = process.argv[3];
const texts = [...['timing-heldout.json', 'timing-heldout-b.json', 'timing-heldout-c.json', 'timing-heldout-d.json', 'scope-set.json'].flatMap(f => J('./' + f).map(x => x.text))];
if (LG && fs.existsSync(LG)) for (const g of fs.readdirSync(LG)) { const d = path.join(LG, g, 'steps'); if (fs.existsSync(d)) for (const f of fs.readdirSync(d).filter(f => f.endsWith('.json'))) { const q = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); for (const h of q.history || []) if (h.who !== 'ai') texts.push(h.text); } }
const T = [...new Set(texts)].map(t => t.toLowerCase()), rows = [];
for (const f of facts) for (const w of f.words || []) { const n = T.filter(t => wordHit(t, w)).length; if (n / T.length >= min) rows.push({ rule: f.id, word: w, fires_in: n, share: +(n / T.length).toFixed(3), priority: f.priority || 1, gate: f.gate || '' }); }
rows.sort((a, b) => b.share - a.share); console.log(`${T.length} unrelated texts; trigger words that fire in at least ${min * 100}% of them:`); console.table(rows);
if (process.argv.includes('--save')) fs.writeFileSync(new URL('./word-audit.json', import.meta.url), JSON.stringify({ texts: T.length, min, rows }, null, 1));
