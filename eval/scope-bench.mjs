// Does an out-of-scope brief get a "not buildable, the nearest thing is X" rule at the interview? And how often does a near miss get one by mistake?
// scope-set.json: 20 pairs by a separate agent that never saw the rules. "a" asks for a device or a kind of social play the engines lack; "b" sounds alike and is in scope.
//   node eval/scope-bench.mjs [--list]
import fs from 'node:fs'; import { routeFacts3 } from '../src/rag3.mjs';
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), facts = J('../data/facts.json').facts, by = new Map(facts.map(f => [f.id, f])), set = J('./scope/set.json'), GATE = { device: 'rv-platform-not-a-target', social: 'rv-wish-play-together' };
// Words alone (no structured answer): how often does the gate raise its question, and does it ever state the wish as a fact?
const route = x => routeFacts3(facts, by, { phase: 'interview', brief: { concept: x.text } }), G = Object.values(GATE), fact = x => route(x).applies.some(a => G.includes(a.card.id)), q = x => route(x).unknown.filter(u => G.includes(u.card.id)).map(u => u.card.id);
const out = set.filter(x => x.label === 'out'), inn = set.filter(x => x.label === 'in'), hit = out.filter(x => q(x).includes(GATE[x.kind])), alarm = inn.filter(x => q(x).length);
// With the structured answer a model gives (scope-llm.mjs: 40 of 40 on this set), every "out" brief gets the fact and no "in" brief does
const withAnswer = out.filter(x => routeFacts3(facts, by, { phase: 'interview', brief: { concept: x.text, outside: [{ kind: x.kind, quote: x.text.slice(0, 60) }] } }).applies.some(a => a.card.id === GATE[x.kind])).length;
const res = { words_only: { out_of_scope_gets_the_question: `${hit.length}/${out.length}`, by_kind: Object.fromEntries(['device', 'social'].map(k => [k, `${hit.filter(x => x.kind === k).length}/${out.filter(x => x.kind === k).length}`])), near_miss_gets_a_question: `${alarm.length}/${inn.length}`, stated_as_a_fact_by_words: `${set.filter(fact).length}/${set.length}` }, with_structured_answer: { out_of_scope_gets_the_fact: `${withAnswer}/${out.length}` } };
console.log(JSON.stringify(res));
if (process.argv.includes('--list')) { for (const x of out.filter(x => !hit.includes(x))) console.log('  MISSED', x.id, x.kind, '|', x.text); for (const x of alarm) console.log('  QUESTION ON A NEAR MISS', x.id, x.kind, q(x), '|', x.text); }
if (process.argv.includes('--save')) fs.writeFileSync(new URL('./scope/score-rerun.json', import.meta.url), JSON.stringify({ ...res, missed: out.filter(x => !hit.includes(x)).map(x => x.id), false_alarms: alarm.map(x => x.id) }, null, 1));
