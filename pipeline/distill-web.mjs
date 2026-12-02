// New cards from pages that were really read (.cache/web-passages.json). Each card keeps the source, section and link, is written in
// our own words, and is kept only if (1) its anchor words are in the passage, (2) a separate call, which sees only the card and the
// passage, says the passage supports the main claim, (3) the engines can build it, (4) no card says it already.
// Usage: node knowledge/ingest/distill-web.mjs   -> knowledge/cards/web.json + knowledge/web-cards.json (what was dropped and why)
import fs from 'node:fs'; import path from 'node:path';
import { K, J, cache, ask, pool, embed, dot, anchored, passages } from './provenance.mjs';
import { limitsBlock } from '../../ai/limits.mjs'; import { SCHEMAS, spaceRules } from '../../ai/schema.mjs'; import { docText } from '../../ai/rag.mjs';
const P = passages().filter(p => p.ref.url), byP = Object.fromEntries(P.map(p => [p.id, p])), of = re => P.filter(p => re.test(p.id));
const GROUPS = [['space-health', /^meta-mr-health-(general|passthrough|scene)#/, 8, 'what the headset hides, depth and field of view, objects and clutter, people nearby, warnings to players'], ['space-shared', /^meta-(mr-health-ssa|boundaryless-best-practices)#/, 7, 'several players in one space, boundaries, spacing, latency'], ['mr-design', /^meta-mr-design-guideline#/, 7, 'designing for a real room, onboarding, content placement, reach'],
  ['text-visual', /^xag(101|102|103|117|118)#/, 7, 'text size, contrast, colour alone, motion and flashes'], ['input', /^xag(106|107|110)#/, 6, 'controls, remapping, one hand, mouse and keyboard, haptics'], ['difficulty', /^xag(108|116)#/, 5, 'difficulty options, time limits'], ['clarity', /^xag(109|112|114|115|123)#/, 6, 'clear objectives, feedback, errors, mental load'], ['access-list', /^gag#/, 5, 'cognitive and motor access for children, older adults and first-time players'],
  ['flow-a', /^gameflow#/, 9, 'challenge that grows, skills, mastery for skilled players, clear goals, variety, feedback'], ['flow-b', /^gameflow2020#/, 5, 'challenge, player skill, control, social play'], ['dda-a', /^dda-(hunicke|sepulveda)#/, 5, 'matching difficulty to skill, what players notice'], ['dda-b', /^dda-intech#/, 4, 'matching difficulty to skill, limits of adapting'], ['mda-spect', /^(mda|spect)#/, 4, 'from the wanted feeling to the rules; spectators as part of the game']];
const eng = ['mr', 'pc', 'fortal'].map(platform => limitsBlock({ phase: 'options', brief: { platform, venue: 'space', width_m: 5, depth_m: 5 } }, SCHEMAS, spaceRules)).join('\n');
const spec = fs.readFileSync(path.join(K, 'CARD-SPEC.md'), 'utf8'), raw = cache('web-raw') || {};
await pool(GROUPS.filter(g => !raw[g[0]]), 5, async ([name, re, n, topic]) => {
  raw[name] = await ask(`Write up to ${n} design-knowledge cards from the passages below. Topic: ${topic}.

${spec}

More rules
- Use only what the passages say. Put it in your own words; never copy a sentence. A number is allowed only if it is in the passage.
- Each card must change a decision a designer makes in THIS tool, and must be something these engines can do. The tool designs games; it cannot add settings menus, remapping, narration, adaptive difficulty or new input devices. When a passage asks for such a feature, either write the closest thing a design can do (a simpler rule, a slower stage, an icon beside a colour, a practice stage) and say so, or skip it.
- Prefer ideas for skilled players, variety between stages, real challenge, shared rooms, and safety that a designer would otherwise miss. No generic truisms. Fewer good cards are better than ${n} weak ones.
- One idea per card. id prefix by category: sp- space, th- theory, gn- genre, pt- prototype, pu- purpose. Add "cat" (space, theory, genre, prototype, purpose), "passage" (the id), and "anchor": 5 to 12 consecutive words copied exactly from that passage (used only to check you).
- "source" is the passage's title.

Engines
${eng}

Passages
${of(re).map(p => `[${p.id}] (${p.title}; ${p.ref.section}) ${p.text}`).join('\n').slice(0, 90000)}

Reply with a JSON array of cards.`, 'claude-opus-5-5', 'medium'); cache('web-raw', raw); process.stdout.write('.'); });
console.log(); const cards = Object.entries(raw).flatMap(([g, l]) => l.map(c => ({ ...c, group: g }))), drop = [], keep0 = [];
const KINDS = ['principle', 'pattern', 'heuristic', 'question', 'default', 'genre-rule', 'example', 'pitfall'], CATS = ['space', 'theory', 'genre', 'prototype', 'purpose'], T = { phase: ['interview', 'options', 'prototype', 'build'], platform: ['mr', 'pc'], genre: ['battle', 'tactics', 'runner'], feelings: ['sensation', 'fantasy', 'narrative', 'challenge', 'fellowship', 'discovery', 'expression', 'submission'], players: ['kids', 'teens', 'adults', 'families', 'seniors', 'first-time-vr', 'gamers', 'groups', 'solo'] };
const old = J(path.join(K, 'index.json')).cards, seen = new Set(old.map(c => c.id));
// a run of 8 words in a row taken from the passage counts as copying
const copied = (c, p) => { const w = s => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean), a = w(c.text), t = ' ' + w(p.text).join(' ') + ' '; return a.some((_, i) => i + 8 <= a.length && t.includes(' ' + a.slice(i, i + 8).join(' ') + ' ')); };
for (const c of cards) { const p = byP[c.passage]; let why = null;
  if (!p) why = 'unknown passage'; else if (!anchored(c.anchor, p.text)) why = 'anchor not in the passage'; else if (copied(c, p)) why = 'copies the passage'; else if (!KINDS.includes(c.kind) || !CATS.includes(c.cat)) why = 'kind or cat'; else if (/—/.test(JSON.stringify(c))) why = 'em-dash';
  else { const nums = s => (s.match(/\d+(?:\.\d+)?/g) || []); const bad = nums(c.text).filter(x => !nums(p.text).includes(x) && !nums(eng).includes(x)); if (bad.length) why = 'number not in the passage: ' + bad.join(', '); }
  if (why) { drop.push({ id: c.id, why }); continue; }
  for (const k of Object.keys(T)) c.tags = { ...c.tags, [k]: (c.tags?.[k] || []).filter(v => T[k].includes(v)) }; if (!c.tags.phase.length) c.tags.phase = ['options', 'prototype'];
  while (seen.has(c.id)) c.id += '-b'; seen.add(c.id); keep0.push(c); }
const sup = cache('web-sup') || {}; { const left = keep0.filter(c => !sup[c.id]), parts = []; for (let i = 0; i < left.length; i += 6) parts.push(left.slice(i, i + 6));
  await pool(parts, 5, async part => { const r = await ask(`For each card: does its passage support the card's main claim, and can these engines build what it asks? A design translation of the passage's point into this tool is fine if the point itself is in the passage. "supports": "yes" | "weak" | "no". "buildable": true | false. Reply with a JSON array {"id","supports","buildable","why"}.\n\nEngines\n${eng}\n\n${part.map(c => `### ${c.id}\n${c.title}. ${c.text} DO: ${(c.do || []).join('; ')} AVOID: ${(c.avoid || []).join('; ')}\nPASSAGE: ${byP[c.passage].text}`).join('\n\n')}`); for (const c of part) { const x = r.find(y => y.id === c.id); if (!x) throw new Error('missing ' + c.id); sup[c.id] = x; } cache('web-sup', sup); process.stdout.write('.'); }); console.log(); }
const ok = keep0.filter(c => { const s = sup[c.id]; if (s.supports === 'yes' && s.buildable) return true; drop.push({ id: c.id, why: `second check: supports ${s.supports}, buildable ${s.buildable}. ${s.why}` }); return false; });
const v = await embed([...ok, ...old].map(c => docText(c))), vo = v.slice(ok.length), out = [], vk = [];
ok.forEach((c, i) => { let m = [0, '']; vo.forEach((u, j) => { const d = dot(v[i], u); if (d > m[0]) m = [d, old[j].id]; }); vk.forEach((u, j) => { const d = dot(v[i], u); if (d > m[0]) m = [d, out[j].id]; });
  if (m[0] >= .88) { drop.push({ id: c.id, why: `already said by ${m[1]} (${m[0].toFixed(2)})` }); return; }
  const p = byP[c.passage]; vk.push(v[i]); out.push({ id: c.id, cat: c.cat, kind: c.kind, title: c.title, text: c.text, use_when: c.use_when, do: c.do || [], avoid: c.avoid || [], tags: c.tags, source: p.title, ref: p.ref }); });
fs.writeFileSync(path.join(K, 'cards/web.json'), JSON.stringify(out, null, 1) + '\n'); fs.writeFileSync(path.join(K, 'web-cards.json'), JSON.stringify({ built: new Date().toISOString(), written: cards.length, kept: out.length, dropped: drop }, null, 1));
console.log('written', cards.length, 'kept', out.length); const by = {}; out.forEach(c => by[c.source] = (by[c.source] || 0) + 1); console.log(by); drop.forEach(d => console.log('-', d.id, d.why.slice(0, 130)));
