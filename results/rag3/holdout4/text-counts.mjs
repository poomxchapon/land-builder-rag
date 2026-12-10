// Fourth hold-out, the two rough text counts for round 10 (PROTOCOL.md, secondary). Written before any design of this test was read.
//   node text-counts.mjs [dir] [arms]  -> TEXT-COUNTS.json
// 1. a count written as a range in the build plan ("3 to 5 guards"): round 10 asks for one number.
// 2. where the creator gave the length of one go: does the last clock time at the start of a line of the prototype run past it? (the app's own flowErrors, round 10)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = process.argv[2] ? path.resolve(process.argv[2]) : HERE, ARMS = (process.argv[3] || 'limits,rules,full').split(','), { flowErrors } = await import(pathToFileURL('D:/Unity/Oracle/rift-builder-rag3-pin12/ai/space.mjs').href);
const RANGE = /\b(\d+)\s*(?:to|-|–)\s*(\d+)\s+(?:[a-z]+\s+)?(guards?|targets?|tables?|cracked squares?|cracks?|checkpoints?|stops?|hazards?|enemies|grunts?|foes?|boards?|chapters?)\b/gi, TIME = /^\s*(?:[-*|>]\s*)?(?:\*\*)?(\d{1,2}:\d{2})\b/;
const rows = [];
for (const g of fs.readdirSync(path.join(D, 'games')).sort()) { const brief = JSON.parse(fs.readFileSync(path.join(D, 'games', g, 'brief.json'), 'utf8')).brief || {};
  for (const des of ['haiku', 'sonnet']) for (const arm of ARMS) { const f = path.join(D, 'games', g, `${des}-${arm}-steps`, 'answers.json'); if (!fs.existsSync(f)) continue; const { r2, r3 } = JSON.parse(fs.readFileSync(f, 'utf8'));
    const ranges = [...String(r3.build_md || '').matchAll(RANGE)].filter(m => +m[2] > +m[1]).map(m => m[0]), flow = String(r2.prototype_md || '').split('\n').map(l => l.match(TIME)).filter(Boolean).map(m => ({ t: m[1] })), over = flow.length ? flowErrors(brief, flow) : [];
    rows.push({ game: g, designer: des, arm, ranges, flow_times: flow.length, runs_over: over[0] || '' }); } }
const sum = F => Object.fromEntries(ARMS.map(a => { const X = rows.filter(r => r.arm === a && F(r)); return [a, { designs: X.length, with_a_range: X.filter(r => r.ranges.length).length, ranges: X.reduce((n, r) => n + r.ranges.length, 0), with_flow_times: X.filter(r => r.flow_times).length, flow_runs_over_the_go: X.filter(r => r.runs_over).length }]; }));
const out = { all: sum(() => true), haiku: sum(r => r.designer === 'haiku'), sonnet: sum(r => r.designer === 'sonnet'), rows };
fs.writeFileSync(path.join(HERE, D === HERE ? 'TEXT-COUNTS.json' : `TEXT-COUNTS-${path.basename(D)}.json`), JSON.stringify(out, null, 1)); console.log(JSON.stringify({ ...out, rows: undefined }));
