// Do the cards that say "FortalLand engine" agree with the engine? A model reads each card next to the real schemas, rules and
// checks and reports a contradiction with the exact code text; code checks that text is really in the file; a second call must agree.
// Usage: node knowledge/ingest/engine-check.mjs   -> knowledge/engine-check.json  (cards are not changed here)
import fs from 'node:fs'; import path from 'node:path';
import { K, J, cache, ask, pool } from './provenance.mjs';
const R = path.join(K, '..'), read = f => fs.readFileSync(path.join(R, f), 'utf8');
const sch = read('ai/schema.mjs'), html = read('pc/tactics.html').split('\n'), bat = read('pc/battle.html').split('\n');
const code = [['ai/schema.mjs', sch.slice(0, sch.indexOf('// small fixes that need no second opinion'))], ['ai/space.mjs', read('ai/space.mjs')], ['pc/tactics.html', html.filter(l => /beatLen|hearts|const BOARDS|targets|guards|hits \* 5|enemyBeat/.test(l)).join('\n').slice(0, 9000)], ['pc/battle.html', bat.filter(l => /hearts|hp\b|score|combo|dash|mr\?\.|goal/.test(l)).join('\n').slice(0, 9000)]];
const all = code.map(([f, t]) => `=== ${f}\n${t}`).join('\n\n'), flat = s => String(s).replace(/\s+/g, ' ').trim();
const cards = fs.readdirSync(path.join(K, 'cards')).flatMap(f => J(path.join(K, 'cards', f))).filter(c => c.source === 'FortalLand engine' || /battle|tactics|runner|guard|beatb|enem|chapter|board|checkpoint|hazard|engine|sword|boss/i.test(JSON.stringify([c.title, c.text, c.do, c.avoid])));
const prompt = list => `Here is the code that runs a game-design tool and its engines (some files are cut to the lines that matter).

${all}

For each card below: does it state something the code shown CONTRADICTS (a wrong number, a feature the engine does not have, a limit the engine does not use)? Only report a real contradiction you can point at in the code above. Something the code shown says nothing about is "ok". Advice that stays inside the limits is "ok". Earlier designs cut the text short, so missing code is never a contradiction.
Reply with a JSON array, one object per card: {"id","verdict":"ok"|"contradicts","claim":"the words of the card that are wrong","code":"8 to 120 characters copied exactly from the code","fix":"the corrected statement in one sentence"}.

${list.map(c => `[${c.id}] ${c.title}. ${c.text} DO: ${(c.do || []).join('; ')} AVOID: ${(c.avoid || []).join('; ')}`).join('\n')}`;
const run = async (name, list, B) => { const res = cache(name) || {}, left = list.filter(c => !res[c.id]), parts = []; for (let i = 0; i < left.length; i += B) parts.push(left.slice(i, i + B));
  await pool(parts, 5, async part => { const r = await ask(prompt(part), 'claude-opus-5-5', 'medium'); for (const c of part) { const x = r.find(y => y.id === c.id); if (!x) throw new Error('missing ' + c.id); res[c.id] = x.verdict === 'contradicts' && !flat(all).includes(flat(x.code)) ? { ...x, verdict: 'ok', bad: 1 } : x; } cache(name, res); process.stdout.write('.'); }); console.log(); return res; };
const one = await run('eng1', cards, 18), sus = cards.filter(c => one[c.id].verdict === 'contradicts'), two = await run('eng2', sus.slice().reverse(), 10);
const bad = sus.filter(c => two[c.id].verdict === 'contradicts').map(c => ({ id: c.id, title: c.title, claim: two[c.id].claim, code: two[c.id].code, fix: two[c.id].fix }));
fs.writeFileSync(path.join(K, 'engine-check.json'), JSON.stringify({ built: new Date().toISOString(), checked: cards.length, flagged_once: sus.length, contradicts: bad }, null, 1)); console.log(cards.length, 'checked', sus.length, 'flagged once', bad.length, 'twice'); bad.forEach(b => console.log(`- ${b.id}\n   says: ${b.claim}\n   code: ${b.code}\n   fix: ${b.fix}`));
