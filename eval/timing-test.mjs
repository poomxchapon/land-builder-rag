// Offline regression test for the timeout card and the timing facts (review rounds 1 to 5). No keys, no network.  node eval/timing-test.mjs
// Since round 5: word patterns alone never decide a cutoff. They give a hint and a clue; the answer is yes or no only when the brief's
// structured answer holds up or, in the build step, when the approved plan says so.
import fs from 'node:fs'; import assert from 'node:assert/strict';
import { routeFacts3, cutoffState, knowledgeBlock3 } from '../src/rag3.mjs'; import { timingOf, timingFacts } from '../src/timing.mjs'; import { briefErrors, briefFacts } from '../src/space.mjs';
import { CASES } from './timing/round4-cases.mjs'; import { R5 } from './timing/round5-cases.mjs';
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), facts = J('../data/facts.json').facts, by = new Map(facts.map(f => [f.id, f])), ID = 'rv-race-not-finished';
// neutral option titles, so only the brief can cause the match
const race = (concept, o = {}) => ({ phase: 'prototype', brief: { platform: 'pc', concept, players: 'two friends', session_minutes: 5, ...o }, option: { genre: 'runner', title: 'Option A', pitch: 'a game' } });
const sent = (q, max) => routeFacts3(facts, by, q, max), has = (r, k) => r[k].some(x => x.card.id === ID), open = r => r.unknown.find(x => x.card.id === ID), hint = c => timingFacts(race(c)).hint;
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok', name); };

// ---- what the patterns read (a hint, never the answer)
t('patterns alone never decide: the answer stays unknown and the hint says what was read', () => { for (const [c, h] of [['grab the snacks and reach the door before the buzzer', 'yes'], ['an untimed stroll through a garden, no hurry', 'no'], ['two friends race a raccoon through a kitchen', 'unknown']]) { assert.equal(cutoffState(race(c)), 'unknown', c); assert.equal(hint(c), h, c); } });
t('r2 hints: stopwatch only no; 60-second turns yes; the AI option title is never read', () => { assert.equal(hint('race; a stopwatch records each lap, fastest lap wins'), 'no');
  for (const c of ['a five-minute match of 60-second turns', 'four turns of 60 seconds each', 'take turns; each turn lasts 60 s']) assert.equal(hint(c), 'yes', c);
  assert.equal(timingFacts({ ...race('a calm walk'), option: { genre: 'runner', title: 'Beat the Clock', pitch: 'race the timer' } }).hint, 'unknown'); });
t('r3 hints: "no time limit" no; a countdown that only starts play is not a cutoff; one that freezes the player at zero is', () => { assert.equal(hint('A kitchen race with no time limit. Each player may finish at their own pace.'), 'no'); assert.equal(hint('A countdown starts the lap. After GO, finish at your own pace.'), 'no');
  assert.equal(hint('a 3-2-1 countdown, then race a raccoon through a kitchen'), 'unknown'); assert.equal(hint('A countdown runs during the lap and at zero the raccoon freezes.'), 'yes'); });
t('r3 hints: the stated consequence is read; a real cutoff beats a stopwatch said elsewhere', () => { assert.equal(hint('You have 60 seconds to reach the exit. At zero, movement locks even if you are still on the course.'), 'yes'); assert.equal(hint('A stopwatch keeps recording after zero, fastest lap wins.'), 'no'); assert.equal(hint('a stopwatch shows your lap for the record board, but the track closes after ten minutes'), 'yes'); });
t('turn length and "exactly" are read from the words', () => { const T = timingOf('each turn lasts 60 s, exactly five minutes in all'); assert.equal(T.turnS, 60); assert.ok(T.exact); assert.match(T.evidence[0], /turn/); });
for (const [name, text, want] of CASES) t('r4 pattern reading, ' + name, () => assert.equal(timingOf(text).cutoff, want, text));
t('r4 a brief that says both that play goes on and that it stops is a conflict', () => { const T = timingOf('Lights go out after four minutes for atmosphere, and at that moment the driver is disqualified.'); assert.equal(T.cutoff, 'unknown'); assert.ok(T.conflict); });

// ---- routing: a fact only when confirmed, otherwise a pointed question
t('r5 a pattern match becomes a question with the clue, not a fact', () => { const r = sent(race('grab the snacks and reach the door before the buzzer')); assert.ok(!has(r, 'applies')); assert.match(open(r).note, /before the buzzer.*can a player who has not finished still finish/); });
t('r5 a pattern "no" asks too, and silence asks plainly', () => { assert.match(open(sent(race('an untimed stroll through a garden, no hurry'))).note, /nothing on a clock can end a run early/); assert.match(open(sent(race('two friends race a raccoon through a kitchen'))).note, /did not say/); });
t('a confirmed answer with the creator\'s quote sends the card as a fact, or keeps it away', () => { const c = 'grab the snacks and reach the door before the buzzer', r = sent(race(c, { cutoff: 'yes', cutoff_quote: 'reach the door before the buzzer' })); assert.ok(has(r, 'applies'));
  const u = 'a race against the clock in name only, nothing ever stops your run', s = sent(race(u, { cutoff: 'no', cutoff_quote: 'nothing ever stops your run' })); assert.ok(!has(s, 'applies') && !open(s)); assert.equal(timingFacts(race('a game', { turn_seconds: 45 })).cutoff, 'yes'); });
t('the build step reads the approved plan: run limit, turn cutoff, or none', () => { const q = { ...race('anything'), phase: 'build' }, st = plan => cutoffState({ ...q, prototype: { plan } });
  assert.equal(st({ time_limit_s: 300 }), 'yes'); assert.equal(st({ time_limit_s: null }), 'no'); assert.equal(st({ time_limit_s: null, turn_limit_s: 60 }), 'yes'); assert.equal(st({ time_limit_s: null, turn_seconds: 60 }), 'yes'); assert.equal(st({ time_limit_s: null, turn_limit_s: null }), 'no'); });
t('r5 a plan with no cutoff against words that suggest one is a conflict, not a silent no', () => { const T = timingFacts({ ...race('take turns, each turn lasts 60 s'), phase: 'build', prototype: { plan: { time_limit_s: null } } }); assert.equal(T.cutoff, 'unknown'); assert.match(T.conflict, /suggest a cutoff/); });
t('a card from our reviews is not labelled RULE', () => { const s = knowledgeBlock3({ hits: [{ card: { id: ID, title: 't', text: 'x' }, via: 'rule: x' }], unknown: [] }, 'build', { [ID]: { kind: 'session' } }); assert.match(s, /\(from our design reviews\)/); assert.doesNotMatch(s, /\(RULE\)/); });
t('the open question reaches the prompt with its clue', () => { const r = sent(race('reach the door before the buzzer')), s = knowledgeBlock3({ hits: [], unknown: r.unknown }, 'prototype', {}); assert.match(s, /cannot be settled yet/); assert.match(s, /before the buzzer/); });
t('r3 F4 with the default budget a crowded brief still gets the confirmed timeout card beside the engine warnings', () => { for (const phase of ['prototype', 'build']) {
  const r = sent({ ...race('a 60-second snack race: collect loot, trade items and talk to an NPC shopkeeper; each turn lasts 60 seconds', { cutoff: 'yes', cutoff_quote: 'each turn lasts 60 seconds' }), phase }), ids = r.applies.map(x => x.card.id);
  assert.ok(ids.includes(ID), phase + ' ' + ids); assert.ok(ids.includes('cs-inventory-wish') && ids.includes('cs-npc-dialogue-wish'), phase + ' ' + ids); assert.ok(ids.length <= 7); } });
t('r3 F4 two rules about the same wish take one slot', () => { const r = sent(race('talk to an NPC quest giver')), ids = r.applies.map(x => x.card.id); assert.ok(ids.includes('cs-npc-dialogue-wish') && !ids.includes('un-impossible-npc-talk')); assert.ok(r.cut.some(x => x.id === 'un-impossible-npc-talk' && x.same_topic === 'wish-npc')); });

// ---- when sources disagree
const lap = { platform: 'pc', concept: 'Our stage clock is just for lap stats. There is no time limit; everyone finishes their lap.', session_minutes: 5 };
t('r4 F3 a quote that says the opposite does not support the answer: no fact, the conflict is carried', () => { const b = { cutoff: 'yes', cutoff_quote: 'There is no time limit', turn_seconds: 60 }, T = timingFacts({ phase: 'prototype', brief: { ...lap, ...b } });
  assert.equal(T.cutoff, 'unknown'); assert.equal(T.hint, 'no'); assert.equal(T.turnS, null); assert.match(T.conflict, /opposite/); const r = sent(race(lap.concept, b)); assert.ok(!has(r, 'applies')); assert.match(open(r).note, /two sources disagree/); });
t('r4 F3 a plan cannot add a cutoff the creator ruled out', () => { const T = timingFacts({ phase: 'build', brief: { ...lap, cutoff: 'no', cutoff_quote: 'There is no time limit' }, prototype: { plan: { time_limit_s: null, turn_limit_s: 60 } } });
  assert.equal(T.cutoff, 'no'); assert.match(T.conflict, /plan has a turn cutoff/); assert.equal(briefErrors(lap, { time_limit_s: null, turn_limit_s: 60 }).length, 1); assert.equal(briefErrors(lap, { time_limit_s: 300 }).length, 1); assert.equal(briefErrors(lap, { time_limit_s: null }).length, 0); });
t('r5 F1 the creator changes their mind, untimed to timed: the later message and the plan agree, so yes', () => { const T = timingFacts(R5.changed_mind); assert.equal(T.cutoff, 'yes'); assert.equal(T.turnS, 45); assert.ok(T.evidence.some(e => /horn ends/.test(e))); assert.ok(!T.conflict); });
t('r5 F1 and back, timed to untimed: no', () => { const T = timingFacts(R5.changed_back); assert.equal(T.cutoff, 'no'); assert.ok(!T.conflict); });
t('r5 F1 before a plan exists, a replaced answer is an open conflict that names the later message', () => { const T = timingFacts({ ...R5.changed_mind, phase: 'prototype', prototype: undefined }); assert.equal(T.cutoff, 'unknown'); assert.equal(T.hint, 'yes'); assert.match(T.conflict, /later message says otherwise.*45 seconds/); });
t('r5 F1 a change of mind inside one message is read from the marker on', () => { assert.equal(hint('Each turn lasts 45 seconds and the horn ends the run. Actually, scrap that: no time limit, everyone finishes.'), 'no'); assert.equal(hint('No time limit. I changed my mind, each turn lasts 45 seconds.'), 'yes'); });
t('r5 F2 a quote too short to show what happens to play is not evidence', () => { const T = timingFacts(R5.planning_target); assert.equal(T.cutoff, 'unknown'); assert.match(T.conflict, /too short/); assert.equal(timingFacts(R5.planning_target_paired).cutoff, 'yes'); });
t('r5 F3 a dispute in the creator\'s own words stays open through routing, even with a plan', () => { const T = timingFacts(R5.disputed_buzzer); assert.equal(T.cutoff, 'unknown'); assert.match(T.conflict, /both/);
  const r = sent(R5.disputed_buzzer); assert.ok(!has(r, 'applies')); assert.match(open(r).note, /two sources disagree.*goes on.*stops/); });

// ---- the design check: match length, turn length, turn cutoff
const five = (concept, o = {}) => ({ platform: 'pc', concept, session_minutes: 5, ...o }), lim = (b, s) => briefErrors(b, { time_limit_s: s }).length, tl = (b, s) => briefErrors(b, { time_limit_s: null, turn_limit_s: s }).length;
t('a five-minute match with 60-second turns takes a 60 s limit', () => { const b = five('a five-minute match, take turns, each turn lasts 60 seconds'); assert.equal(lim(b, 60), 0); assert.equal(lim(b, 400), 1); assert.equal(lim(b, 300), 0); assert.equal(briefFacts(b).turnS, 60); });
t('"exactly five minutes" allows no slack: 330 s fails', () => { assert.equal(lim(five('one race of exactly five minutes'), 330), 1); assert.equal(lim(five('a match of exactly five minutes, take turns, each turn lasts 60 seconds'), 330), 1); assert.equal(lim(five('one race of about five minutes'), 330), 0); });
t('turns without a stated length allow a shorter limit, never a longer one', () => { const b = five('two friends take turns racing a raccoon'); assert.equal(lim(b, 60), 0); assert.equal(lim(b, 400), 1); assert.equal(lim(five('one solo race'), 60), 1); });
t('r4 F4 the turn cutoff is checked against the stated turn and the match', () => { const m = five('a match of exactly five minutes, take turns, each turn lasts 60 seconds'); assert.equal(tl(m, 60), 0); assert.equal(tl(m, 90), 1); assert.equal(tl(m, 330), 1); const u = five('two friends take turns racing a raccoon'); assert.equal(tl(u, 45), 0); assert.equal(tl(u, 300), 1); });

// ---- the pattern reader must not get worse on the unseen sets (timing-bench.mjs)
t('set C (unseen when scored): at least 69 of 90 right, at most 6 wrong and certain', () => { let ok = 0, hard = 0; for (const x of J('./timing/set-c.json')) { const g = timingOf(x.text).cutoff; if (g === x.label) ok++; else if (g !== 'unknown') hard++; } assert.ok(ok >= 69, 'correct ' + ok); assert.ok(hard <= 6, 'wrong and certain ' + hard); });
console.log(n, 'passed');
