// Offline regression test for the timeout card (review rounds 1 and 2). No keys, no network.  node eval/timing-test.mjs
import fs from 'node:fs'; import assert from 'node:assert/strict';
import { routeFacts3, cutoffState, knowledgeBlock3 } from '../src/rag3.mjs';
const facts = JSON.parse(fs.readFileSync(new URL('../data/facts.json', import.meta.url))).facts, by = new Map(facts.map(f => [f.id, f])), ID = 'rv-race-not-finished';
// neutral option titles, so only the brief can cause the match
const race = (concept, o = {}) => ({ phase: 'prototype', brief: { platform: 'pc', concept, players: 'two friends', session_minutes: 5, ...o }, option: { genre: 'runner', title: 'Option A', pitch: 'a game' } });
const sent = q => routeFacts3(facts, by, q, 6), has = (r, k) => r[k].some(x => x.card.id === ID);
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok', name); };
t('an untimed stroll: not sent', () => { const r = sent(race('an untimed stroll through a garden, no hurry')); assert.ok(!has(r, 'applies') && !has(r, 'unknown')); });
t('a stopwatch-only race: not sent', () => { assert.equal(cutoffState(race('race; a stopwatch records each lap, fastest lap wins')), 'no'); assert.ok(!has(sent(race('race; a stopwatch records each lap')), 'applies')); });
t('a cutoff described as a buzzer: sent', () => assert.ok(has(sent(race('grab the snacks and reach the door before the buzzer')), 'applies')));
t('a five-minute match of 60-second turns: sent', () => { for (const c of ['a five-minute match of 60-second turns', 'four turns of 60 seconds each', 'take turns; each turn lasts 60 s']) assert.equal(cutoffState(race(c)), 'yes', c); });
t('a session length alone: unknown, passed on as an open question', () => { const r = sent(race('two friends race a raccoon through a kitchen')); assert.ok(!has(r, 'applies') && has(r, 'unknown')); });
t('the build step reads the approved plan', () => { const q = { ...race('anything'), phase: 'build' }; assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: 300 } } }), 'yes'); assert.equal(cutoffState({ ...q, prototype: { plan: { time_limit_s: null } } }), 'no'); });
t('the AI option title never decides it', () => assert.equal(cutoffState({ ...race('a calm walk'), option: { genre: 'runner', title: 'Beat the Clock', pitch: 'race the timer' } }), 'unknown'));
t('a card from our reviews is not labelled RULE', () => { const s = knowledgeBlock3({ hits: [{ card: { id: ID, title: 't', text: 'x' }, via: 'rule: x' }], unknown: [] }, 'build', { [ID]: { kind: 'session' } }); assert.match(s, /\(from our design reviews\)/); assert.doesNotMatch(s, /\(RULE\)/); });
console.log(n, 'passed');
