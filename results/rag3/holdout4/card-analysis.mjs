// Post hoc, after the result was seen (not in PROTOCOL.md): which cards were in the blocks of the designs that scored below the "limits" design of the same brief and designer?
// Description only, many comparisons, no test. It is used to choose what RAG v4 prints; v4 is then tested on briefs that did not exist when this was run.
//   node card-analysis.mjs -> CARD-ANALYSIS.json
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url)), G = path.join(D, 'games'), RV = path.join(D, 'reviews'), J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const score = {}; // game|designer|arm -> [overall...]
for (const f of fs.readdirSync(RV)) { const r = J(path.join(RV, f)); for (const [L, arm] of Object.entries(r.arm)) (score[`${r.game}|${r.designer}|${arm}`] ||= []).push(r.r[L].overall); }
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, r2 = x => Math.round(x * 100) / 100;
const rows = []; // one per design with cards
for (const g of fs.readdirSync(G)) for (const des of ['haiku', 'sonnet']) for (const arm of ['rules', 'full']) {
  const b = J(path.join(G, g, `${des}-${arm}-steps`, 'blocks.json')), a = J(path.join(G, g, `${des}-${arm}-steps`, 'answers.json'));
  const cards = new Map(); for (const st of Object.values(b)) for (const c of st.cards) cards.set(c.id, c);
  const cited = new Set([a.r1, a.r2, a.r3].flatMap(r => (r.used || []).flatMap(u => String(u.card || '').match(/[a-z]{2}-[a-z0-9-]+/g) || [])));
  rows.push({ g, des, arm, delta: mean(score[`${g}|${des}|${arm}`]) - mean(score[`${g}|${des}|limits`]), cards: [...cards.values()], cited, perStep: Object.values(b).map(s => s.cards.length), oq: Object.values(b).reduce((n, s) => n + s.open_questions.length, 0) });
}
const kind = c => /^rule: always/.test(c.via) ? 'rule: always' : /^rule/.test(c.via) ? 'rule: conditional' : c.via === 'dense' ? 'similarity' : c.via === 'graph' ? 'graph' : c.via;
const group = (key, rowsIn = rows) => { const m = {}; for (const r of rowsIn) for (const k of new Set(r.cards.map(key))) (m[k] ||= { with: [], cited: 0, shown: 0 }).with.push(r.delta);
  for (const r of rowsIn) for (const c of r.cards) { const k = key(c); m[k].shown++; if (r.cited.has(c.id)) m[k].cited++; }
  return Object.fromEntries(Object.entries(m).map(([k, v]) => { const without = rowsIn.filter(r => !r.cards.some(c => key(c) === k)).map(r => r.delta); return [k, { designs_with: v.with.length, mean_delta_with: r2(mean(v.with)), designs_without: without.length, mean_delta_without: without.length ? r2(mean(without)) : null, shown: v.shown, cited: v.cited, cited_share: r2(v.cited / v.shown) }]; }).sort((a, b) => a[1].mean_delta_with - b[1].mean_delta_with)); };
const byCard = group(c => c.id), freq = Object.fromEntries(Object.entries(byCard).filter(([, v]) => v.designs_with >= 8));
const n = r => r.cards.length, corr = (X, Y) => { const mx = mean(X), my = mean(Y); let a = 0, b = 0, c = 0; for (let i = 0; i < X.length; i++) { a += (X[i] - mx) * (Y[i] - my); b += (X[i] - mx) ** 2; c += (Y[i] - my) ** 2; } return r2(a / Math.sqrt(b * c)); };
const bins = rs => { const o = {}; for (const r of rs) { const k = n(r) <= 6 ? '0-6' : n(r) <= 10 ? '7-10' : n(r) <= 14 ? '11-14' : '15+'; (o[k] ||= []).push(r.delta); } return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { designs: v.length, mean_delta: r2(mean(v)) }])); };
const out = { note: 'post hoc description; delta = overall of this design minus overall of the limits design (same brief, same designer), mean of the two reviewers',
  designs: rows.length, mean_delta: r2(mean(rows.map(r => r.delta))),
  distinct_cards_per_design: { mean: r2(mean(rows.map(n))), min: Math.min(...rows.map(n)), max: Math.max(...rows.map(n)) },
  cards_vs_delta: { corr_all: corr(rows.map(n), rows.map(r => r.delta)), corr_haiku: corr(rows.filter(r => r.des === 'haiku').map(n), rows.filter(r => r.des === 'haiku').map(r => r.delta)), corr_sonnet: corr(rows.filter(r => r.des === 'sonnet').map(n), rows.filter(r => r.des === 'sonnet').map(r => r.delta)), bins_all: bins(rows), bins_haiku: bins(rows.filter(r => r.des === 'haiku')), bins_sonnet: bins(rows.filter(r => r.des === 'sonnet')) },
  cited_share_all: r2(rows.reduce((s, r) => s + r.cards.filter(c => r.cited.has(c.id)).length, 0) / rows.reduce((s, r) => s + n(r), 0)),
  by_route: group(kind), by_route_haiku: group(kind, rows.filter(r => r.des === 'haiku')), by_route_sonnet: group(kind, rows.filter(r => r.des === 'sonnet')),
  by_rests_on: group(c => c.rests_on), by_prefix: group(c => c.id.slice(0, 2)), by_prefix_haiku: group(c => c.id.slice(0, 2), rows.filter(r => r.des === 'haiku')),
  cards_in_8_or_more_designs: freq, distinct_cards: Object.keys(byCard).length, cards_never_cited: Object.values(byCard).filter(v => v.cited === 0).length,
  worst_designs: rows.slice().sort((a, b) => a.delta - b.delta).slice(0, 15).map(r => ({ g: r.g, des: r.des, arm: r.arm, delta: r2(r.delta), cards: n(r) })) };
fs.writeFileSync(path.join(D, 'CARD-ANALYSIS.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
