// RAG v3 = v2's rules-first retrieval, with
//   three answers      a rule's condition is yes, no or unknown; unknown rules that matter are passed on separately
//   two kinds of size  a room size is a real floor: PC, Fortal and lane games never meet a room-size rule
//   skilled players    beginner, child and senior cards step back when the creator says the players are experienced
//   evidence           every card carries what it rests on (knowledge/provenance.json); weak evidence ranks lower
//   no repeats         a card that says almost the same as one already chosen is skipped
// Pure functions, no Node imports: the same file can run in the local server and in the Cloudflare Worker.
import { retrieve, knowledgeBlock } from './rag.mjs';
import { factMatches } from './rag2.mjs';
import { floorOf } from './space.mjs';

const PLAT = p => p === 'fortal' || p === 'lane' ? 'mr' : p;
/** the players are experienced at games, or the creator wants real difficulty (not the same as "has worn a headset") */
export const isSkilled = (b = {}) => { const t = [b.players, b.constraints, b.concept].filter(Boolean).join(' . ');
  return /\b(experienced|expert|skilled|veteran|advanced|competitive|regular players?|club (?:chess )?players?|hard but fair|real difficulty|hardcore|speedrun)/i.test(t) && !/\b(not|in|never|less) ?-?(?:very )?experienced|inexperienced|\b(?:un|low[- ])skilled|beginners?\b/i.test(t); };

// Timing (review round 2): the length of a match, the length of a turn and a cutoff are different things. A cutoff is the
// moment play can end before the player finishes (a time limit, a buzzer, a turn that ends on the clock); a stopwatch that only
// records the time is not one, and neither is the session length on its own.
const NO_CUT = /\b(no|without (?:a |any )?)(?:time limit|timer|countdown|clock|cutoff|hurry|rush)|\buntimed\b|\bstopwatch\b|\bcounts? up\b|\btake your time\b|ไม่จับเวลา|ไม่มีเวลาจำกัด|ไม่ต้องรีบ/i;
const CUT = /\btime limit\b|\bcount ?down\b|\bbuzzer\b|\btime runs? out\b|\bbefore (?:the )?(?:time|timer|clock|bell|buzzer)\b|\b(?:beat|against|race) the (?:clock|timer)\b|\btimed (?:race|run|round|lap|turn)s?\b|\b\d+[- ]?(?:s|secs?|seconds?|min(?:ute)?s?)[- ](?:turns?|rounds?|runs?|heats?)\b|\b(?:turns?|rounds?|runs?|heats?) (?:of|last(?:ing|s)?) \d+ ?(?:s|secs?|seconds?|min(?:ute)?s?)\b|หมดเวลา|ภายในเวลา/i;
/** 'yes' | 'no' | 'unknown': can play end before the player finishes? The build step reads the approved plan; earlier steps read the creator's own words, never the AI's option titles */
export function cutoffState(q) {
  const p = q.prototype?.plan; if (q.phase === 'build' && p && 'time_limit_s' in p) return p.time_limit_s != null ? 'yes' : 'no';
  const b = q.brief || {}, t = [b.concept, b.constraints, b.players, b.group_size, q.note, ...(q.history || []).filter(x => x.who !== 'ai').map(x => x.text)].filter(Boolean).join(' . ');
  return CUT.test(t) && !NO_CUT.test(t.replace(CUT, '')) ? 'yes' : NO_CUT.test(t) && !CUT.test(t) ? 'no' : CUT.test(t) ? 'yes' : 'unknown';
}

/** @returns { state: 'applies' | 'unknown' | 'no', why, ask } for one rule and one step */
export function factState(f, q) {
  const b = q.brief || {}, plat = PLAT(b.platform), no = { state: 'no' }, ask = [];
  if (q.phase !== 'review' && f.phase?.length && !f.phase.includes(q.phase)) return no;   // a review looks at every step's rules
  if (plat && f.platform?.length && !f.platform.includes(plat)) return no;
  if (f.genre?.length && q.option?.genre && !f.genre.includes(q.option.genre)) return no;
  if (!plat && f.platform?.length === 1) ask.push('platform');
  if (f.genre?.length && !q.option?.genre) ask.push('genre');
  if (f.cutoff) { const c = cutoffState(q); return c === 'yes' ? (ask.length ? { state: 'unknown', ask, why: 'play can end before the finish' } : { state: 'applies', why: 'play can end before the finish' }) : c === 'no' ? no : { state: 'unknown', ask: [...ask, 'timing'], why: '' }; }
  const sized = f.side_max_m != null || f.side_min_m != null, real = !['pc', 'fortal', 'lane'].includes(b.platform), floor = real ? floorOf(b) : null;
  const lit = f.dark != null, darkKnown = !!(b.time_of_day || b.environment);
  // the conditions the brief can answer, checked by v2's matcher on the measured floor only
  const known = { ...f, platform: [], genre: [], phase: [] };
  if (!floor) { delete known.side_max_m; delete known.side_min_m; }
  if (lit && !darkKnown) delete known.dark;
  const why = factMatches(known, floor ? { ...q, brief: { ...b, width_m: floor.w, depth_m: floor.d } } : { ...q, brief: { ...b, width_m: undefined, depth_m: undefined } });
  const others = f.always || f.words?.length || f.kids || f.missing || f.outdoor || (lit && darkKnown) || (sized && floor);
  const missing = [...(sized && real && !floor ? ['size'] : []), ...(lit && !darkKnown ? ['light'] : [])];
  let state;
  if (f.all) state = others && why == null ? 'no' : sized && !real ? 'no' : missing.length ? 'unknown' : 'applies';   // every condition is needed
  else state = why != null ? 'applies' : missing.length ? 'unknown' : 'no';                                         // any one is enough
  if (state === 'no') return no;
  const all = [...ask, ...(state === 'unknown' ? missing : [])];
  return all.length ? { state: 'unknown', ask: all, why: why || '' } : { state: 'applies', why };
}
export function routeFacts3(facts, byId, q, max = q.phase === 'interview' ? 3 : 4) {
  const all = facts.filter(f => byId.has(f.id)).map(f => ({ f, ...factState(f, q) })), n_ = x => String(x.why || '').split(',').length;
  // a rule the brief itself triggered (its words, size, children) goes before one that is always on, at the same priority
  const spec = x => x.why && x.why !== 'always' ? 1 : 0, rank = (a, b) => (b.f.priority || 1) - (a.f.priority || 1) || spec(b) - spec(a) || n_(b) - n_(a);
  // a genre that is not chosen yet is the normal state of the first steps, not a missing fact
  const early = x => x.state === 'unknown' && x.ask.length === 1 && x.ask[0] === 'genre';
  const ap = all.filter(x => x.state === 'applies' || early(x) && (q.phase === 'review' && x.why || q.phase === 'options' && /said "/.test(x.why) && x.f.priority >= 3)).sort(rank);
  const open = all.filter(x => x.state === 'unknown' && !early(x) && ((x.f.priority || 1) >= 3 || x.f.cutoff)).sort(rank);
  return { applies: ap.slice(0, max).map(x => ({ card: byId.get(x.f.id), why: x.why })), cut: ap.slice(max).map(x => ({ id: x.f.id, priority: x.f.priority })),
    unknown: open.slice(0, 3).map(x => ({ card: byId.get(x.f.id), ask: x.ask.filter(a => a !== 'genre') })) };
}

// what a card rests on: engine (our code), document (a passage we hold), named (a work named, no passage), session (our own AI design sessions), advice (no source)
export const EVIDENCE = { engine: .005, document: .005, named: .005, session: 0, advice: 0 };   // a tie-breaker only: with .02 it cost essential recall (0.69 against 0.73, dev/rag3/eval.mjs)
const K = { interview: 6, options: 9, prototype: 9, build: 6, review: 5 };
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

/** opts: { facts: { list, byId, ids }, prov: { cardId: { kind } }, k, max, accept(card) }
 * @returns { hits: [{ card, score, via }], unknown, cut } */
export function retrieve3(ix, qvec, q, opts = {}) {
  const k = opts.k || K[q.phase] || 6, { list, byId, ids } = opts.facts, F = routeFacts3(list, byId, q, opts.max), skilled = isSkilled(q.brief);
  const ranked = retrieve(ix, qvec, q, 0, true).filter(x => x.score > 0 && !ids.has(x.card.id) && (!opts.accept || opts.accept(x.card))).map(x => {
    const p = x.card.tags?.players || [];
    let s = x.score + (EVIDENCE[opts.prov?.[x.card.id]?.kind] ?? 0);
    if (skilled && p.some(v => ['kids', 'seniors', 'first-time-vr'].includes(v)) && !p.some(v => ['gamers', 'adults'].includes(v))) s -= .06;
    if (skilled && p.includes('gamers')) s += .03;
    return { ...x, score: s };
  }).sort((a, b) => b.score - a.score);
  const hits = F.applies.map(x => ({ card: x.card, score: 1, via: 'rule: ' + x.why })), per = {}, vecs = [];
  for (const x of ranked) {
    if (hits.length >= k) break;
    const v = ix.vecs[x.i]; if ((per[x.card.cat] || 0) >= 3 || vecs.some(u => dot(u, v) > .9)) continue;
    per[x.card.cat] = (per[x.card.cat] || 0) + 1; vecs.push(v); hits.push({ card: x.card, score: x.score, via: 'dense' });
  }
  return { hits, unknown: F.unknown, cut: F.cut };
}

const WORD = { platform: 'the platform', size: 'the real size of the space', light: 'the light and time of day', timing: 'whether play can end before the player finishes' };
/** the prompt block: the cards with what each rests on, then the rules that cannot be settled yet */
export function knowledgeBlock3(kb, phase, prov = {}) {
  let s = knowledgeBlock(kb.hits, phase);
  const unknown = kb.unknown?.length ? `## Rules that cannot be settled yet\nThe brief does not say enough to know whether these apply. Do not treat them as facts: ${phase === 'interview' ? 'ask for what is missing' : 'say what is assumed, or make the choice safe either way'}.\n${kb.unknown.map(x => `- ${x.card.title} (depends on ${x.ask.map(a => WORD[a]).join(' and ')})`).join('\n')}` : '';
  if (!s) return unknown;
  // how a card was found (a rule or a search) says nothing about how much it weighs: that comes from what it rests on (review round 2)
  const tag = h => ({ engine: 'RULE', document: 'sourced', named: 'sourced', session: 'from our design reviews' })[prov[h.card.id]?.kind] || 'advice';
  for (const h of kb.hits) s = s.replace(`\n[${h.card.id}] `, `\n[${h.card.id}] (${tag(h)}) `);
  s += `\n\nHow to weigh them: RULE is how the engines or the space work, follow it. "sourced" rests on a document. "from our design reviews" is a lesson from earlier AI design sessions. "advice" has no source behind it. The creator's brief and the engine limits overrule all of them; the others help decide what the brief leaves open, and only where they fit these players.\nDo not let a card make the game flatter: a card about gentle starts or beginners never removes the variety, the central decision or the difficulty the creator asked for. Every stage asks for something the one before it did not.`;
  return unknown ? s + '\n\n' + unknown : s;
}
