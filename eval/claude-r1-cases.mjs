// Review loop with a second Claude session, round 1: the six problems it reported.  node eval/claude-r1-cases.mjs
import fs from 'node:fs'; import { routeFacts3, isSkilled, knownPlatform } from '../src/rag3.mjs'; import { loadIndex, retrieve } from '../src/rag.mjs';
const facts = JSON.parse(fs.readFileSync(new URL('../data/facts.json', import.meta.url))).facts, by = new Map(facts.map(f => [f.id, f]));
const ids = r => r.applies.map(x => x.card.id + (x.why ? ` [${String(x.why).slice(0, 40)}]` : '')), R = q => routeFacts3(facts, by, q);
export const coop = { platform: 'pc', concept: 'online co-op with my friend, we beat the boss as a team', players: 'two adult friends' };
export const keyboard = { phase: 'prototype', brief: { platform: 'pc', concept: 'a race through a neon city', players: 'two adult gamers' }, option: { genre: 'runner', title: 'Neon Dash', pitch: 'run the rooftops', theme: 'neon' }, history: [{ who: 'creator', text: 'we share one keyboard and take turns' }] };
if (process.argv[1]?.endsWith('claude-r1-cases.mjs')) {
  for (const phase of ['interview', 'options']) { const r = R({ phase, brief: coop }); console.log('F1', phase, ids(r), 'unknown', r.unknown.map(x => x.card.id)); }
  console.log('F2 keyboard', ids(R(keyboard))); console.log('F2 title "Two Keys"', ids(R({ ...keyboard, history: [], option: { ...keyboard.option, title: 'Two Keys' } }))); console.log('F2 golden key', ids(R({ ...keyboard, history: [{ who: 'creator', text: 'collect the golden key' }] })));
  console.log('F3 pc interview', ids(R({ phase: 'interview', brief: { platform: 'pc', concept: 'a calm puzzle' } }))); console.log('F3 mr options, no time of day', ids(R({ phase: 'options', brief: { platform: 'mr', venue: 'space', width_m: 5, depth_m: 5, concept: 'a walk' } })));
  for (const phase of ['interview', 'options']) { const r = R({ phase, brief: { ...coop, platform: 'mobile' } }); console.log('F4 mobile', phase, ids(r), 'unknown', r.unknown.map(x => x.card.id + ':' + x.ask)); }
  const ix = loadIndex(JSON.parse(fs.readFileSync(new URL('../data/index.json', import.meta.url)))), z = new Float32Array(ix.vecs[0].length);
  console.log('F4 eligible cards for platform mobile', retrieve(ix, z, knownPlatform({ phase: 'options', brief: { ...coop, platform: 'mobile' } }), 0, true).filter(x => x.score >= 0).length, 'of', ix.cards.length);
  for (const id of ['th-make-cooperation-a-visible-two-step', 'th-short-cross-role-power-windows']) { const c = ix.cards.find(c => c.id === id); console.log('F5', id, JSON.stringify(c?.tags), '|', c?.source); }
  for (const p of ['two adult gamers', 'gamers who play every day', 'adults who play a lot of games', 'experienced gamers', 'new gamers', 'not experienced']) console.log('F6', p, isSkilled({ players: p }));
}
