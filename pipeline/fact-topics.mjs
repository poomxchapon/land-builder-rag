// Which rules say nearly the same thing? Pairs of fact cards by cosine of their embeddings.  node pipeline/fact-topics.mjs [min]
// Used once (review round 3) to give overlapping rules a shared "topic" in data/facts.json, so one wish does not fill two slots.
import fs from 'node:fs'; import { loadIndex } from '../src/rag.mjs';
const ix = loadIndex(JSON.parse(fs.readFileSync(new URL('../data/index.json', import.meta.url)))), facts = JSON.parse(fs.readFileSync(new URL('../data/facts.json', import.meta.url))).facts;
const at = new Map(ix.cards.map((c, i) => [c.id, i])), dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }, min = +process.argv[2] || .8, out = [];
for (let i = 0; i < facts.length; i++) for (let j = i + 1; j < facts.length; j++) { const a = at.get(facts[i].id), b = at.get(facts[j].id); if (a == null || b == null) continue; const c = dot(ix.vecs[a], ix.vecs[b]); if (c >= min) out.push([+c.toFixed(3), facts[i].id, facts[j].id, facts[i].topic || '', facts[j].topic || '']); }
for (const r of out.sort((x, y) => y[0] - x[0])) console.log(r.join('  '));
