// How well does the cutoff classifier read a brief?  node eval/timing-bench.mjs [set] [--list]   (set: ./timing/set-a.json, set-b.json or set-c.json; default set-c)
// Three sets of briefs, each written and labelled by a separate AI agent that never saw the classifier (eval/timing/README.md).
// "round 2" is the classifier as it was pushed after review round 2, kept here unchanged for the comparison.
import fs from 'node:fs'; import { timingOf } from '../src/timing.mjs';
const NO_CUT = /\b(no|without (?:a |any )?)(?:time limit|timer|countdown|clock|cutoff|hurry|rush)|\buntimed\b|\bstopwatch\b|\bcounts? up\b|\btake your time\b|ไม่จับเวลา|ไม่มีเวลาจำกัด|ไม่ต้องรีบ/i;
const CUT = /\btime limit\b|\bcount ?down\b|\bbuzzer\b|\btime runs? out\b|\bbefore (?:the )?(?:time|timer|clock|bell|buzzer)\b|\b(?:beat|against|race) the (?:clock|timer)\b|\btimed (?:race|run|round|lap|turn)s?\b|\b\d+[- ]?(?:s|secs?|seconds?|min(?:ute)?s?)[- ](?:turns?|rounds?|runs?|heats?)\b|\b(?:turns?|rounds?|runs?|heats?) (?:of|last(?:ing|s)?) \d+ ?(?:s|secs?|seconds?|min(?:ute)?s?)\b|หมดเวลา|ภายในเวลา/i;
const round2 = t => CUT.test(t) && !NO_CUT.test(t.replace(CUT, '')) ? 'yes' : NO_CUT.test(t) && !CUT.test(t) ? 'no' : CUT.test(t) ? 'yes' : 'unknown';
const L = ['yes', 'no', 'unknown'], set = JSON.parse(fs.readFileSync(new URL(process.argv.find(a => a.endsWith('.json')) || './timing/set-c.json', import.meta.url)));
export function score(fn) { const m = Object.fromEntries(L.map(a => [a, Object.fromEntries(L.map(b => [b, 0]))])), wrong = [];
  for (const x of set) { const g = fn(x.text); m[x.label][g]++; if (g !== x.label) wrong.push({ id: x.id, want: x.label, got: g, text: x.text }); }
  // the costly mistake is a wrong certainty: "yes" sends the card as a fact, "no" hides it. Calling it "unknown" only asks the designer.
  const hard = wrong.filter(w => w.got !== 'unknown').length;
  return { n: set.length, correct: set.length - wrong.length, accuracy: +((set.length - wrong.length) / set.length).toFixed(3), wrong_certain: hard, wrong_unknown: wrong.length - hard, matrix: m, wrong }; }
const R = { round2: score(round2), round3: score(t => timingOf(t).cutoff) };
for (const [k, r] of Object.entries(R)) { console.log(`${k}: ${r.correct}/${r.n} correct (${r.accuracy}), wrong and certain ${r.wrong_certain}, wrongly unknown ${r.wrong_unknown}`); console.log('  label -> answer', JSON.stringify(r.matrix)); }
if (process.argv.includes('--list')) for (const w of R.round3.wrong) console.log(`  ${w.id} want ${w.want} got ${w.got}: ${w.text}`);
if (process.argv.includes('--save')) fs.writeFileSync(new URL('./timing-bench.json', import.meta.url), JSON.stringify(Object.fromEntries(Object.entries(R).map(([k, r]) => [k, { ...r, wrong: r.wrong.map(w => ({ id: w.id, want: w.want, got: w.got })) }])), null, 1));
