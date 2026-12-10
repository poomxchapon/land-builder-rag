// Sample size for the next blind test, from the first one (results/rag3/blind-test/RESULT.json).  node eval/power.mjs [gain ...]
// Paired design, two-sided test, 80% power, normal approximation with the usual +2 for a t-test: n = ((z_alpha + z_beta) / dz)^2 + 2,
// dz = gain / sd of the paired differences. The sd is recovered from the published mean, interval and n.
import fs from 'node:fs';
const R = JSON.parse(fs.readFileSync(new URL('../results/rag3/blind-test/RESULT.json', import.meta.url))), T19 = 2.093, ZB = .8416, Z = { '0.05': 1.96, '0.025': 2.2414 };
const sd = c => (c.ci[1] - c.ci[0]) / 2 / T19 * Math.sqrt(c.n), n = (gain, s, a) => Math.ceil(((Z[a] + ZB) / (gain / s)) ** 2 + 2);
const gains = process.argv.slice(2).map(Number).filter(x => x > 0), G = gains.length ? gains : [.43, .5, .75, 1];
for (const [name, c] of [['v3 minus old cards (the main comparison)', R.main.new_old], ['v3 minus no cards', R.main.new_none]]) { const s = sd(c);
  console.log(`\n${name}: seen ${c.mean}, sd of the differences ${s.toFixed(2)}, effect size ${(c.mean / s).toFixed(2)}`);
  console.table(G.map(g => ({ 'gain to detect (points of 10)': g, 'effect size': +(g / s).toFixed(2), 'briefs, one planned test (alpha 0.05)': n(g, s, '0.05'), 'briefs, two planned measures with Holm (alpha 0.025)': n(g, s, '0.025') }))); }
