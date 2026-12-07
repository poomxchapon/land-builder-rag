// Offline regression test for the timeout card and the timing facts (review rounds 1 to 4). No keys, no network.  node eval/timing-test.mjs
import fs from 'node:fs'; import assert from 'node:assert/strict';
import { routeFacts3, cutoffState, knowledgeBlock3 } from '../src/rag3.mjs'; import { timingOf, timingFacts } from '../src/timing.mjs'; import { briefErrors, briefFacts } from '../src/space.mjs'; import { CASES } from './timing/round4-cases.mjs';
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), facts = J('../data/facts.json').facts, by = new Map(facts.map(f => [f.id, f])), ID = 'rv-race-not-finished';
// neutral option titles, so only the brief can cause the match
const race = (concept, o = {}) => ({ phase: 'prototype', brief: { platform: 'pc', concept, players: 'two friends', session_minutes: 5, ...o }, option: { genre: 'runner', title: 'Option A', pitch: 'a game' } });
const sent = q => routeFacts3(facts, by, q, 6), has = (r, k) => r[k].some(x => x.card.id === ID), cut = c => cutoffState(race(c));
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok', name); };

// round 2
t('an untimed stroll: not sent', () => { const r = sent(race('an untimed stroll through a garden, no hurry')); assert.ok(!has(r, 'applies') && !has(r, 'unknown')); });
t('a stopwatch-only race: not sent', () => { assert.equal(cut('race; a stopwatch records each lap, fastest lap wins'), 'no'); assert.ok(!has(sent(race('race; a stopwatch records each lap')), 'applies')); });
t('a cutoff described as a buzzer: sent', () => assert.ok(has(sent(race('grab the snacks and reach the door before the buzzer')), 'applies')));
t('a five-minute match of 60-second turns: sent', () => { for (const c of ['a five-minute match of 60-second turns', 'four turns of 60 seconds each', 'take turns; each turn lasts 60 s']) assert.equal(cut(c), 'yes', c); });
t('a session length alone: unknown, passed on as an open question', () => { const r = sent(race('two friends race a raccoon through a kitchen')); assert.ok(!has(r, 'applies') && has(r, 'unknown')); });
t('the build step reads the approved plan', () => { const q = { ...race('anything'), phase: 'build' }; assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: 300 } } }), 'yes'); assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: null } } }), 'no'); });
t('the AI option title never decides it', () => assert.equal(cutoffState({ ...race('a calm walk'), option: { genre: 'runner', title: 'Beat the Clock', pitch: 'race the timer' } }), 'unknown'));
t('a card from our reviews is not labelled RULE', () => { const s = knowledgeBlock3({ hits: [{ card: { id: ID, title: 't', text: 'x' }, via: 'rule: x' }], unknown: [] }, 'build', { [ID]: { kind: 'session' } }); assert.match(s, /\(from our design reviews\)/); assert.doesNotMatch(s, /\(RULE\)/); });

// round 3, F1: negation and what the event does
t('F1 "no time limit" is a no', () => assert.equal(cut('A kitchen race with no time limit. Each player may finish at their own pace.'), 'no'));
t('F1 a countdown that only starts play is not a cutoff', () => { assert.equal(cut('A countdown starts the lap. After GO, finish at your own pace.'), 'no'); assert.equal(cut('a 3-2-1 countdown, then race a raccoon through a kitchen'), 'unknown'); });
t('F1 a countdown that locks movement at zero is a cutoff', () => assert.equal(cut('A countdown runs during the lap and at zero the raccoon freezes.'), 'yes'));
// F2: the stated consequence
t('F2 "at zero, movement locks" is a cutoff; a stopwatch that keeps recording is not', () => { assert.equal(cut('You have 60 seconds to reach the exit. At zero, movement locks even if you are still on the course.'), 'yes'); assert.equal(cut('A stopwatch keeps recording after zero, fastest lap wins.'), 'no'); });
t('a real cutoff beats a stopwatch said elsewhere', () => assert.equal(cut('a stopwatch shows your lap for the record board, but the track closes after ten minutes'), 'yes'));
t('the evidence is the creator\'s words; turn length and "exactly" are read', () => { const T = timingOf('each turn lasts 60 s, exactly five minutes in all'); assert.equal(T.turnS, 60); assert.ok(T.exact); assert.match(T.evidence[0], /turn/); });
// F3: the plan's turn cutoff
t('F3 an untimed runner inside a hard turn cutoff has a cutoff; without one it has none', () => { const q = { ...race('anything'), phase: 'build' };
  assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: null, turn_limit_s: 60 } } }), 'yes'); assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: null, turn_seconds: 60 } } }), 'yes');
  assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: null, turn_limit_s: null } } }), 'no'); assert.equal(cutoffState({ ...race('take turns, each turn lasts 60 s'), phase: 'build', prototype: { plan: { time_limit_s: null } } }), 'yes'); });
// F4: the default budget (4 rules), the real rules
t('F4 with the default budget a crowded brief still gets the timeout card beside the engine warnings', () => { for (const phase of ['prototype', 'build']) {
  const r = routeFacts3(facts, by, { ...race('a 60-second snack race: collect loot, trade items and talk to an NPC shopkeeper; each turn lasts 60 seconds'), phase }), ids = r.applies.map(x => x.card.id);
  assert.ok(ids.includes(ID), phase + ' ' + ids); assert.ok(ids.includes('cs-inventory-wish') && ids.includes('cs-npc-dialogue-wish'), phase + ' ' + ids); assert.ok(ids.length <= 5); } });
t('F4 two rules about the same wish take one slot', () => { const r = routeFacts3(facts, by, { ...race('talk to an NPC quest giver'), phase: 'prototype' }), ids = r.applies.map(x => x.card.id);
  assert.ok(ids.includes('cs-npc-dialogue-wish') && !ids.includes('un-impossible-npc-talk')); assert.ok(r.cut.some(x => x.id === 'un-impossible-npc-talk' && x.same_topic === 'wish-npc')); });
// the creator's own answer, taken down by the interview, goes first
t('a structured answer in the brief overrules the word patterns', () => { assert.equal(cutoffState(race('a timed race against the clock', { cutoff: 'no', cutoff_quote: 'nothing stops you' })), 'no'); assert.equal(cutoffState(race('walk through a garden', { cutoff: 'yes' })), 'yes'); assert.equal(timingFacts(race('a game', { turn_seconds: 45 })).cutoff, 'yes'); });
// round 2, F4: match length against turn length in the design check
const five = (concept, o = {}) => ({ platform: 'pc', concept, session_minutes: 5, ...o }), lim = (b, s) => briefErrors(b, { time_limit_s: s }).length;
t('a five-minute match with 60-second turns takes a 60 s limit', () => { const b = five('a five-minute match, take turns, each turn lasts 60 seconds'); assert.equal(lim(b, 60), 0); assert.equal(lim(b, 400), 1); assert.equal(lim(b, 300), 0); assert.equal(briefFacts(b).turnS, 60); });
t('"exactly five minutes" allows no slack: 330 s fails', () => { assert.equal(lim(five('one race of exactly five minutes'), 330), 1); assert.equal(lim(five('a match of exactly five minutes, take turns, each turn lasts 60 seconds'), 330), 1); assert.equal(lim(five('one race of about five minutes'), 330), 0); });
t('turns without a stated length allow a shorter limit, never a longer one', () => { const b = five('two friends take turns racing a raccoon'); assert.equal(lim(b, 60), 0); assert.equal(lim(b, 400), 1); assert.equal(lim(five('one solo race'), 60), 1); });
// round 4: does the timed thing end the run? Each brief ChatGPT reported, with a paired variant (eval/timing/round4-cases.mjs)
for (const [name, text, want] of CASES) t('r4 ' + name, () => assert.equal(timingOf(text).cutoff, want, text));
t('r4 a brief that says both that play goes on and that it stops is unknown, with the conflict', () => { const T = timingOf('Lights go out after four minutes for atmosphere, and at that moment the driver is disqualified.'); assert.equal(T.cutoff, 'unknown'); assert.ok(T.conflict); });
const lap = { platform: 'pc', concept: 'Our stage clock is just for lap stats. There is no time limit; everyone finishes their lap.', session_minutes: 5 };
t('r4 F3 a quote that says the opposite does not support the answer; the creator\'s words stand and the card is not sent', () => { const T = timingFacts({ phase: 'prototype', brief: { ...lap, cutoff: 'yes', cutoff_quote: 'There is no time limit', turn_seconds: 60 } });
  assert.equal(T.cutoff, 'no'); assert.equal(T.turnS, null); assert.match(T.conflict, /opposite/);
  assert.ok(!routeFacts3(facts, by, race(lap.concept, { cutoff: 'yes', cutoff_quote: 'There is no time limit', turn_seconds: 60 })).applies.some(x => x.card.id === ID)); });
t('r4 F3 a plan cannot add a cutoff the creator ruled out', () => { const T = timingFacts({ phase: 'build', brief: { ...lap, cutoff: 'no', cutoff_quote: 'There is no time limit' }, prototype: { plan: { time_limit_s: null, turn_limit_s: 60 } } });
  assert.equal(T.cutoff, 'no'); assert.match(T.conflict, /plan has a turn cutoff/); assert.equal(briefErrors(lap, { time_limit_s: null, turn_limit_s: 60 }).length, 1); assert.equal(briefErrors(lap, { time_limit_s: 300 }).length, 1); assert.equal(briefErrors(lap, { time_limit_s: null }).length, 0); });
t('r4 F4 the turn cutoff is checked against the stated turn and the match', () => { const m = five('a match of exactly five minutes, take turns, each turn lasts 60 seconds'), tl = (b, s) => briefErrors(b, { time_limit_s: null, turn_limit_s: s }).length;
  assert.equal(tl(m, 60), 0); assert.equal(tl(m, 90), 1); assert.equal(tl(m, 330), 1); const u = five('two friends take turns racing a raccoon'); assert.equal(tl(u, 45), 0); assert.equal(tl(u, 300), 1); });
// the unseen benchmark must not get worse (eval/timing-bench.mjs)
t('set C (unseen when scored): at least 69 of 90 right, at most 6 wrong and certain', () => { let ok = 0, hard = 0; for (const x of J('./timing/set-c.json')) { const g = timingOf(x.text).cutoff; if (g === x.label) ok++; else if (g !== 'unknown') hard++; } assert.ok(ok >= 69, 'correct ' + ok); assert.ok(hard <= 6, 'wrong and certain ' + hard); });
console.log(n, 'passed');
