// What RAG v3 gives the designer for one design step.   node examples/v3.mjs [step.json]
// Without keys: the rules that fire, the open questions and the brief's facts (everything that does not need a search).
// With CF_ACCOUNT_ID and CF_API_TOKEN (Cloudflare Workers AI): the full block, rules first and then the cards found by meaning.
import fs from 'node:fs'; import { loadIndex, ragQueries, queryText, EMBED_MODEL } from '../src/rag.mjs'; import { retrieve3, routeFacts3, knowledgeBlock3, customMode } from '../src/rag3.mjs'; import { factsBlock } from '../src/space.mjs';
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), ix = loadIndex(J('../data/index.json')), list = J('../data/facts.json').facts, prov = J('../data/provenance.json').cards;
const F = { list, ids: new Set(list.map(f => f.id)), byId: new Map(ix.cards.map(c => [c.id, c])) };
const q = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : { phase: 'interview', brief: { platform: 'pc', concept: 'online co-op with my friend, we beat the boss as a team', players: 'two adult gamers' } };
const { CF_ACCOUNT_ID: acc, CF_API_TOKEN: tok } = process.env; let kb;
if (acc && tok) { const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${acc}/ai/run/${EMBED_MODEL}`, { method: 'POST', headers: { authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: JSON.stringify({ text: ragQueries(q).map(queryText) }) }).then(r => r.json());
  kb = retrieve3(ix, r.result.data[0], q, { facts: F, prov }); }
else { const r = routeFacts3(list, F.byId, q); kb = { hits: r.applies.map(x => ({ card: x.card, score: 1, via: 'rule: ' + x.why })), unknown: r.unknown, cut: r.cut }; console.log('(no keys: rules and open questions only; the cards found by meaning are left out)\n'); }
console.log(`step "${q.phase}": ${kb.hits.length} cards, ${kb.unknown.length} open questions`); for (const h of kb.hits) console.log(`- ${h.card.id}  (${prov[h.card.id]?.kind || 'advice'}; ${h.via})`);
if (kb.cut?.length) console.log('rules left out:', kb.cut.map(c => c.id + (c.same_topic ? ` (same topic: ${c.same_topic})` : '')).join(', '));
console.log('\n' + [knowledgeBlock3(kb, q.phase, prov, { custom: customMode(q) }), factsBlock(q)].filter(Boolean).join('\n\n'));
