// POST HOC, written after the result was seen (10 Dec 2026). Not in PROTOCOL.md; no claim rests on it.
// The overall score split by designer and by reviewer (same exact sign-flip test, on the 30 briefs), and each reviewer's pick of the design to build.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), RV = path.join(HERE, 'reviews');
const R = fs.readdirSync(RV).map(f => JSON.parse(fs.readFileSync(path.join(RV, f), 'utf8'))), games = [...new Set(R.map(x => x.game))].sort();
const L = (x, a) => Object.keys(x.arm).find(k => x.arm[k] === a), sc = (x, a) => x.r[L(x, a)].overall, mean = v => v.reduce((p, q) => p + q, 0) / v.length;
const test = (F, hi, lo) => {
  const d = games.map(g => { const X = R.filter(x => x.game === g && F(x)); return mean(X.map(x => sc(x, hi) - sc(x, lo))); }), obs = Math.abs(d.reduce((p, q) => p + q, 0));
  let dist = new Map([[0, 1]]); for (const x of d.map(x => Math.round(x * 4))) { const n = new Map(); for (const [s, c] of dist) for (const t of [s + x, s - x]) n.set(t, (n.get(t) || 0) + c); dist = n; }
  let ge = 0; for (const [s, c] of dist) if (Math.abs(s) >= Math.round(obs * 4)) ge += c;
  return { mean_diff: +mean(d).toFixed(2), [`briefs_for_${hi}`]: d.filter(x => x > 0).length, [`briefs_for_${lo}`]: d.filter(x => x < 0).length, ties: d.filter(x => x === 0).length, p_two_sided_exact_sign_flip: +(ge / 2 ** d.length).toFixed(4) };
};
const out = { note: 'post hoc; eight tests without correction, read as description only', overall: {} };
for (const [k, F] of [['designer haiku', x => x.designer === 'haiku'], ['designer sonnet', x => x.designer === 'sonnet'], ['reviewer claude', x => x.w === 'claude'], ['reviewer chatgpt', x => x.w === 'chatgpt']])
  out.overall[k] = { full_minus_limits: test(F, 'full', 'limits'), rules_minus_limits: test(F, 'rules', 'limits') };
out.would_build = {}; for (const w of ['claude', 'chatgpt']) for (const d of ['haiku', 'sonnet']) { const o = { limits: 0, rules: 0, full: 0 }; for (const x of R) if (x.w === w && x.designer === d) o[x.arm[x.r.build]]++; out.would_build[`${w}, designs by ${d}`] = o; }
fs.writeFileSync(path.join(HERE, 'POSTHOC.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
