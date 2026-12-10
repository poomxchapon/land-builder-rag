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
import { timingFacts, timingQuestion, quoteOf } from './timing.mjs';

const PLAT = p => p === 'fortal' || p === 'lane' ? 'mr' : p;
// Claude review round 1 (F4): a platform the engines do not build ("mobile") was taken as a real platform that matched nothing: no rule,
// no question, and almost no card. It is now an unknown platform, and what was asked for is kept in the note so a rule can answer it.
const KNOWN_PLAT = ['mr', 'pc', 'fortal', 'lane'];
export const knownPlatform = q => { const p = q?.brief?.platform; return !p || KNOWN_PLAT.includes(p) ? q : { ...q, brief: { ...q.brief, platform: undefined, platform_asked: p }, note: [q.note, `platform asked for: ${p}`].filter(Boolean).join(' . ') }; };
/** the players are experienced at games, or the creator wants real difficulty (not the same as "has worn a headset") */
// Claude review round 1 (F6): "gamers" alone, the commonest way to say it, was not read. The interview can also state it (brief.skill); the words are the fallback.
export const isSkilled = (b = {}) => { if (b.skill === 'experienced') return true; if (b.skill === 'beginner') return false; const t = [b.players, b.constraints, b.concept].filter(Boolean).join(' . ');
  return /\b(experienced|expert|skilled|veteran|advanced|competitive|regular players?|club (?:chess )?players?|hard but fair|real difficulty|hardcore|speedrun|gamers?\b|play(?:s|ing)? (?:a lot|every ?day|daily|all the time|often))|เกมเมอร์|เล่นเกมเก่ง|เล่นเกมบ่อย|เล่นเกมทุกวัน/i.test(t) && !/\b(not|in|never|less) ?-?(?:very )?experienced|inexperienced|\b(?:un|low[- ])skilled|beginners?\b|\bnew (?:to (?:games|gaming)|gamers?)\b|\bnon-?gamers?\b|\bcasual\b|\bfirst[- ]time gamers?\b|มือใหม่|ไม่เคยเล่นเกม/i.test(t); };

// Timing (review rounds 2 and 3): match length, turn length and cutoff are different things, see timing.mjs.
/** 'yes' | 'no' | 'unknown': can play end before the player finishes? */
export const cutoffState = q => timingFacts(q).cutoff;

/** @returns { state: 'applies' | 'unknown' | 'no', why, ask } for one rule and one step */
export function factState(f, q) {
  const b = q.brief || {}, plat = PLAT(b.platform), no = { state: 'no' }, ask = [];
  if (q.phase !== 'review' && f.phase?.length && !f.phase.includes(q.phase)) return no;   // a review looks at every step's rules
  if (plat && f.platform?.length && !f.platform.includes(plat)) return no;
  if (f.genre?.length && q.option?.genre && !f.genre.includes(q.option.genre)) return no;
  if (!plat && f.platform?.length === 1) ask.push('platform');
  if (f.skilled && !isSkilled(b)) return no;                                                     // a lesson for experienced players, routed by the brief and not left to the search (round 6, H8)
  if (f.skip_if_method && customMode(q)) return no;
  if (f.needs_clock && timingFacts(q).cutoff === 'no') return no;
  // Round 5 (F33): "No hazards, no clock, nothing to win" fired the rule about where to put hazards. The plan's count decides; without a plan, a pitch that says there are none
  if (f.needs_hazards && (q.prototype?.plan?.hazards === 0 || /\b(?:no|without(?: any)?|zero)\s+(?:hazards?|obstacles?|traps?|red circles?)\b|ไม่มี(?:อันตราย|สิ่งกีดขวาง|กับดัก)/i.test(`${q.option?.pitch || ''} ${q.brief?.constraints || ''} ${q.brief?.concept || ''}`))) return no;                                // a rule about time limits has nothing to say to a game the creator said has none                                              // the creator kept the wish this card warns against (round 3b)
  // a rule that decides whether a genre fits the floor is needed BEFORE the genre is picked (F24): at the options step it is sent for every genre still possible
  const fitNow = f.fit && f.genre?.length && !q.option?.genre && q.phase === 'options';
  if (f.genre?.length && !q.option?.genre && !fitNow) ask.push('genre');
  // A scope gate (a device or a kind of playing together the engines lack) is a fact only when the interview wrote it down with the
  // creator's words (brief.outside). A trigger word alone only raises a question: on 20 unseen pairs the words caught 11 of 20 real
  // cases and fired on 8 of 20 near misses ("find your lost smartphone"), a model with a checked quote got 40 of 40 (Claude review round 1).
  // Once the creator has decided (Claude review round 2, F9), the gate has done its work: "nearest" = they take the nearest buildable thing,
  // "method" = they keep the wish and use the design steps as a method (customMode below). Either way the card stops firing.
  if (f.gate) { const o = (b.outside || []).find(x => x && x.kind === f.gate && String(x.quote || '').trim()); if (decided(o)) return no; if (o) return { state: 'applies', why: `the creator asked for it: "${String(o.quote).trim().slice(0, 120)}"` };
    if (f.gate === 'device' && b.platform_asked) return { state: 'applies', why: `the brief's platform is "${b.platform_asked}"` };
    const hit = factMatches({ ...f, platform: [], genre: [], phase: [] }, q, true), w = /^said "([^"]+)"/.exec(hit || '')?.[1]; if (!w) return no;
    const Q = quoteOf(q, w), said = Q.text, by = Q.by;
    return { state: 'unknown', ask: ['wish'], why: '', note: f.gate === 'device' ? `${by} "${said}": is that the device the game should be played on, or is it part of the story, or used by someone watching or afterwards?`
      : `${by} "${said}": which kind of playing together do they mean: each on their own copy with a leaderboard, taking turns, a friend who watches and calls hints, or tasks and roles that need two players at once (which cannot be built)?` }; }
  // the timeout rule: a fact only when the cutoff is confirmed; otherwise an open question that carries the clue or the conflict (review round 5)
  if (f.cutoff) { const T = timingFacts(q), why = `play can end before the finish (${T.from === 'brief' ? 'the creator said "' + T.evidence[0] + '"' : T.evidence.join('; ')})`;
    return T.cutoff === 'yes' ? (ask.length ? { state: 'unknown', ask, why } : { state: 'applies', why }) : T.cutoff === 'no' ? no : { state: 'unknown', ask: [...ask, 'timing'], why: '', note: timingQuestion(T) }; }
  const sized = f.side_max_m != null || f.side_min_m != null, real = !['pc', 'fortal', 'lane'].includes(b.platform), floor = real ? floorOf(b) : null;
  const lit = f.dark != null, darkKnown = !!(b.time_of_day || b.environment);
  // the conditions the brief can answer, checked by v2's matcher on the measured floor only
  const known = { ...f, platform: [], genre: [], phase: [] };
  if (!floor) { delete known.side_max_m; delete known.side_min_m; }
  if (lit && !darkKnown) delete known.dark;
  const why = factMatches(known, floor ? { ...q, brief: { ...b, width_m: floor.w, depth_m: floor.d } } : { ...q, brief: { ...b, width_m: undefined, depth_m: undefined } }, true);
  const others = f.always || f.words?.length || f.kids || f.missing || f.outdoor || (lit && darkKnown) || (sized && floor);
  const missing = [...(sized && real && !floor ? ['size'] : []), ...(lit && !darkKnown ? ['light'] : [])];
  let state;
  if (f.all) state = others && why == null ? 'no' : sized && !real ? 'no' : missing.length ? 'unknown' : 'applies';   // every condition is needed
  else state = why != null ? 'applies' : missing.length ? 'unknown' : 'no';                                         // any one is enough
  if (state === 'no') return no;
  const all = [...ask, ...(state === 'unknown' ? missing : [])];
  return all.length ? { state: 'unknown', ask: all, why: why || '' } : { state: 'applies', why: fitNow ? `if the game is a ${f.genre.join(' or ')}: ${why}` : why };
}
export function routeFacts3(facts, byId, q, max = q.phase === 'interview' ? 3 : q.phase === 'build' ? 4 : 5) {
  q = knownPlatform(q);
  const all = facts.filter(f => byId.has(f.id)).map(f => ({ f, ...factState(f, q) })), n_ = x => String(x.why || '').split(',').length;
  // a rule the brief itself triggered (its words, size, children) goes before one that is always on, at the same priority
  const spec = x => x.why && x.why !== 'always' ? 1 : 0, rank = (a, b) => (b.f.priority || 1) - (a.f.priority || 1) || spec(b) - spec(a) || n_(b) - n_(a);
  // a genre that is not chosen yet is the normal state of the first steps, not a missing fact
  const early = x => x.state === 'unknown' && x.ask.length === 1 && x.ask[0] === 'genre';
  const ap = all.filter(x => x.state === 'applies' || early(x) && (q.phase === 'review' && x.why || q.phase === 'options' && /said "/.test(x.why) && x.f.priority >= 3)).sort(rank);
  const gates = all.filter(x => x.state === 'unknown' && x.f.gate), open = [...gates, ...all.filter(x => x.state === 'unknown' && !x.f.gate && !early(x) && ((x.f.priority || 1) >= 3 || x.f.cutoff)).sort(rank)];   // a scope question goes first: it decides what the rest is about
  // Review round 3: several warnings about the same wish ("talk to an NPC" has two) must not use up every slot. One rule per topic
  // is sent; the next of that topic waits in "cut". A rule that rests on a measured fact of this brief (a cutoff) is never
  // crowded out: when it does not fit, it gets one extra slot beside the warnings (the search then sends one card fewer).
  const seen = new Set(), uniq = [], dup = [];
  for (const x of ap) { const k = x.f.topic; if (k && seen.has(k)) dup.push(x); else { if (k) seen.add(k); uniq.push(x); } }
  // Claude review round 4 (F28): rules routed by who plays (older or unsteady players, a first time in a headset, an age floor, a helper)
  // have a small budget of their own (four slots), so three cards about one group cannot push out the rules about the route, and are not pushed out by them.
  // Round 5 (F34): the slots are filled one per group first (older or unsteady, first time, helper, age floor), then a second card from any group:
  // three cards about older players had taken all three slots, so a 72-year-old on her first time in a headset got no first-time card.
  const S0 = uniq.filter(x => x.f.safety), firsts = S0.filter((x, i) => S0.findIndex(y => (y.f.safety_group || y.f.id) === (x.f.safety_group || x.f.id)) === i), safe = [...firsts, ...S0.filter(x => !firsts.includes(x))].slice(0, 4), other = uniq.filter(x => !x.f.safety), keepNow = x => x.f.cutoff || (Array.isArray(x.f.keep) ? x.f.keep.includes(q.phase) : x.f.keep);
  const top = [...other.slice(0, max), ...safe], rest = [...other.slice(max), ...uniq.filter(x => x.f.safety && !safe.includes(x))], keep = rest.filter(keepNow).slice(0, 2);   // keep: the step's own method card (the options rule), which a crowd of wish warnings must not push out
  return { applies: [...top, ...keep].map(x => ({ card: byId.get(x.f.id), why: x.why })), safety: safe.length, cut: [...rest.filter(x => !keep.includes(x)).map(x => ({ id: x.f.id, priority: x.f.priority })), ...dup.map(x => ({ id: x.f.id, priority: x.f.priority, same_topic: x.f.topic }))],
    unknown: open.slice(0, 3).map(x => ({ card: byId.get(x.f.id), ask: x.ask.filter(a => a !== 'genre'), ...(x.note ? { note: x.note } : {}), ...(x.f.gate ? { gate: x.f.gate } : {}) })) };
}

// what a card rests on: engine (our code), document (a passage we hold), named (a work named, no passage), session (our own AI design sessions), advice (no source)
export const EVIDENCE = { engine: .005, document: .005, named: .005, session: 0, advice: 0 };   // a tie-breaker only: with .02 it cost essential recall (0.69 against 0.73, dev/rag3/eval.mjs)
const K = { interview: 6, options: 9, prototype: 9, build: 6, review: 5 };
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

/** opts: { facts: { list, byId, ids }, prov: { cardId: { kind } }, k, max, accept(card) }
 * @returns { hits: [{ card, score, via }], unknown, cut } */
export function retrieve3(ix, qvec, q, opts = {}) {
  q = knownPlatform(q);
  const k = opts.k || K[q.phase] || 6, { list, byId, ids } = opts.facts, F = routeFacts3(list, byId, q, opts.max), skilled = isSkilled(q.brief);
  // Claude review round 3: a card whose only job is to get a brief slot asked ("asks", knowledge/asks.json) has nothing left to say once
  // every one of its slots is filled. On PC the room slots count as filled: there is no room to ask about.
  const b0 = q.brief || {}, pc = b0.platform === 'pc', FILLED = { platform: !!b0.platform, feelings: (b0.feelings || []).length > 0, players: !!b0.players, size: pc || (+b0.width_m > 0 && +b0.depth_m > 0), light: pc || !!(b0.time_of_day || b0.environment),
    play_mode: !!b0.play_mode, session: +b0.session_minutes > 0, concept: !!b0.concept, spectators: pc || !!b0.spectators, obstacles: pc || !!b0.obstacles }, answered = c => opts.asks !== false && q.phase === 'interview' && c.asks?.length && c.asks.every(s => FILLED[s]);
  const FOR_A_LIMIT = /\bslow(?:er)? reactions?\b|\blow vision\b|\bcolou?r[- ]?blind|\bone[- ]handed\b|\blimited mobility\b|\bmotor (?:difficult|impair)|\bcannot (?:stand|walk)\b|\bseated players?\b|\bwheelchair/i,
    needs = /\bslow (?:hands|reactions?)\b|\blow vision\b|\bcolou?r[- ]?blind|\bwheelchair|\bseated\b|\bdisab|\baccessib|\blimited mobility\b|\bunsteady\b|ช้า|สายตา|วีลแชร์/i.test(`${b0.players || ''} ${b0.constraints || ''} ${b0.concept || ''}`) || (b0.player_groups || []).some(g => g === 'seniors' || g === 'unsteady');
  const ranked = retrieve(ix, qvec, q, 0, true).filter(x => x.score > 0 && !ids.has(x.card.id) && !answered(x.card) && (!opts.accept || opts.accept(x.card))).map(x => {
    const p = x.card.tags?.players || [];
    let s = x.score + (EVIDENCE[opts.prov?.[x.card.id]?.kind] ?? 0);
    if (skilled && p.some(v => ['kids', 'seniors', 'first-time-vr'].includes(v)) && !p.some(v => ['gamers', 'adults'].includes(v))) s -= .06;
    if (skilled && p.includes('gamers')) s += .03;
    // Round 5 (F36): "for players with slow reactions, hold every guard at 3.5 s" reached rated chess players, labelled sourced
    if (skilled && !needs && FOR_A_LIMIT.test(`${x.card.title} ${x.card.use_when || ''} ${String(x.card.text).slice(0, 220)}`)) s -= .08;
    // who plays outweighs a place name (F29: a night-market booth for tourists arrived for a 72-year-old on the words "Chiang Mai")
    const oneDevice = /turn|one at a time|ผลัด|ทีละ/i.test(String(q.brief?.play_mode || '')) && q.brief?.platform === 'pc', keptSocial = (q.brief?.outside || []).some(o => o?.kind === 'social' && decided(o) === 'method');
    if ((oneDevice || keptSocial) && /\brace mode\b|\bonline modes?\b|\bshared floor\b|\blive leaderboard\b|\bleaderboard on a wall\b/i.test(`${x.card.title} ${String(x.card.text).slice(0, 260)}`)) s -= .1;
    const AGE = ['kids', 'teens', 'adults', 'seniors'], G = (q.brief?.player_groups || []).filter(g => AGE.includes(g)), pa = p.filter(v => AGE.includes(v)); if (G.length && pa.length) s += pa.some(v => G.includes(v)) ? .03 : -.06;
    return { ...x, score: s };
  }).sort((a, b) => b.score - a.score);
  const hits = F.applies.map(x => ({ card: x.card, score: 1, via: 'rule: ' + x.why })), per = {}, vecs = [], room = k + (F.safety || 0);   // safety rules do not take the searched cards' room
  for (const x of ranked) {
    if (hits.length >= room) break;
    const v = ix.vecs[x.i]; if ((per[x.card.cat] || 0) >= 3 || vecs.some(u => dot(u, v) > .9)) continue;
    per[x.card.cat] = (per[x.card.cat] || 0) + 1; vecs.push(v); hits.push({ card: x.card, score: x.score, via: 'dense' });
  }
  // Round 5 (F37): the only timeline for a two-minute MR battle ranked 7th behind cases that matched the theme, and was lost when rules took more room.
  // At the prototype step the flow template of the chosen genre and platform whose length is nearest to one go is sent as a worked example; it takes no searched card's place.
  const g = q.option?.genre, plat = PLAT(q.brief?.platform), oneGo = (timingFacts(q).turnS || (q.brief?.session_is === 'event' ? 0 : +q.brief?.session_minutes * 60 || 0)) / 60;
  if (q.phase === 'prototype' && g && oneGo > 0 && !customMode(q)) { const flows = ix.cards.map(c => ({ c, m: /^pt-flow-[a-z]+-(\d+)min/.exec(c.id) })).filter(x => x.m && (x.c.tags?.genre || []).includes(g) && (!plat || (x.c.tags?.platform || []).includes(plat)));
    const best = flows.sort((a, b) => Math.abs(+a.m[1] - oneGo) - Math.abs(+b.m[1] - oneGo) || (a.c.tags.platform || []).length - (b.c.tags.platform || []).length)[0];
    if (best && !hits.some(h => h.card.id === best.c.id)) hits.push({ card: best.c, score: 1, via: `flow template nearest to ${+oneGo.toFixed(1)} min` }); }
  return { hits, unknown: F.unknown, cut: F.cut };
}

/** the creator kept a wish the engines cannot build and uses the design steps as a method: nothing later is checked for buildability */
/** what the creator kept, in their words, for a custom game */
export const customKept = q => (q?.brief?.outside || []).filter(o => decided(o) === 'method' && o.quote).map(o => String(o.quote).trim().slice(0, 140));
// Hold-out test, 7 Dec 2026: the interview model filled decision "method" for wishes nobody had asked the creator about, and two plain games
// became custom games. A decision counts only with the creator's own answer to the question (decision_quote, two words or more).
export const decided = o => o?.decision && String(o.decision_quote || '').trim().split(/\s+/).length >= 2 ? o.decision : null;
export const customMode = q => (q?.brief?.outside || []).some(o => decided(o) === 'method');
const WORD = { platform: 'the platform', size: 'the real size of the space', light: 'the light and time of day', timing: 'whether play can end before the player finishes', wish: 'what the creator means' };
/** the prompt block: the cards with what each rests on, then the rules that cannot be settled yet */
// Round 10 (Claude B's test from round 7, built 8 Dec 2026): a flow template is sent as the order of its events only. Its clock times, its counts
// and its numbered do and avoid lines are another game's numbers, and a weaker designer copied them although the label said not to. The order is
// written by hand on the card ("order"); a first try that cut the numbers out with patterns lost half the events, so nothing is cut by pattern.
export const flowOrder = c => c?.order ? { ...c, title: String(c.title || '').split(',')[0].trim() + ', the order of events', text: `${c.order}. The clock times and counts of the original are left out: take yours from the facts and the limits.`, do: (c.do || []).filter(x => !/\d/.test(x)), avoid: (c.avoid || []).filter(x => !/\d/.test(x)), excerpt: undefined } : c;
export function knowledgeBlock3(kb, phase, prov = {}, opts = {}) {
  let s = knowledgeBlock(kb.hits.map(h => h.card?.order ? { ...h, card: flowOrder(h.card) } : h), phase);
  const unknown = kb.unknown?.length ? `## Rules that cannot be settled yet\nThe brief does not say enough to know whether these apply. Do not treat them as facts: ${phase === 'interview' ? 'ask for what is missing' : 'say what is assumed, or make the choice safe either way'}.\n${kb.unknown.map(x => `- ${x.card.title} (depends on ${x.ask.map(a => WORD[a]).join(' and ')}${x.note ? ': ' + x.note : ''})${x.gate ? ' If that is what they want: ' + x.card.text : ''}`).join('\n')}` : '';
  if (!s) return unknown;
  // how a card was found (a rule or a search) says nothing about how much it weighs: that comes from what it rests on (review round 2)
  // Claude review round 3 (F18): a worked example or a flow template that describes the engine is not a rule. Two cards labelled RULE gave opposite
  // guard beats in one block, and the right one had the weaker label. RULE needs engine evidence AND a card that states a rule, not a case.
  const CASE = ['example', 'palette', 'style'], ofEngine = h => /FortalLand engine|engine README|tactics engine|battle engine|runner engine/i.test(h.card.source || '');
  const EX = 'worked example for another brief: take the order of events, never the numbers; the limits and the facts overrule them', FLOW = 'the order of events of a worked example for another brief: the times and counts come from the facts and the limits', skilledNow = opts.skilled ? '; it starts at the easiest setting, which is too easy for these players' : '';
  const tag = h => { const k = prov[h.card.id]?.kind; if (h.card?.order) return FLOW + skilledNow; if (String(h.via || '').startsWith('flow')) return EX + skilledNow; if (k === 'engine' || (opts.custom && ofEngine(h))) return CASE.includes(h.card.kind) ? EX : opts.custom ? 'engine example' : 'RULE';
    return { document: 'sourced', named: 'sourced', session: 'from our design reviews' }[k] || 'advice'; };
  for (const h of kb.hits) s = s.replace(`\n[${h.card.id}] `, `\n[${h.card.id}] (${tag(h)}) `);
  if (opts.custom) { s = `This game is outside the engines: the creator kept a wish that cannot be built here and uses the design steps as a method.${opts.kept?.length ? ` The design must deliver what the creator kept: ${opts.kept.map(k => `"${k}"`).join('; ')}. Do not replace it with what the engines offer. The genre is "custom": do not pick or rule out an engine genre, do not take an engine's score, checkpoint count or flow as the design, and a rule that makes the players depend on each other is allowed. Mark every decision about a device the engines do not cover as open.` : ''} Nothing below is checked for buildability. Cards marked "engine example" show how the engines do it and are examples, not rules; say for each decision whether a card covered it.\n\n` + s + `\n\nHow to weigh them: "engine example" is how the engines work, not a rule for this game. "sourced" rests on a document. "from our design reviews" is a lesson from earlier AI design sessions. "advice" has no source behind it. The creator's brief overrules all of them.\nDo not let a card make the game flatter: a card about gentle starts or beginners never removes the variety, the central decision or the difficulty the creator asked for. Every stage asks for something the one before it did not.`; return unknown ? s + '\n\n' + unknown : s; }
  s += `\n\nHow to weigh them: RULE is how the engines or the space work, follow it. A "worked example for another brief" shows one design that fitted other players: copy nothing from it; where it gives a number, use the limits and the facts. "sourced" rests on a document. "from our design reviews" is a lesson from earlier AI design sessions. "advice" has no source behind it. The creator's brief and the engine limits overrule all of them; the others help decide what the brief leaves open, and only where they fit these players.\nDo not let a card make the game flatter: a card about gentle starts or beginners never removes the variety, the central decision or the difficulty the creator asked for. Every stage asks for something the one before it did not.`;
  return unknown ? s + '\n\n' + unknown : s;
}
