// Second hold-out, the check that needs no reviewer (PROTOCOL.md, addendum): every design's own numbers against the engine's limits, by code.
//   node mech.mjs            -> MECH.json for this test        node mech.mjs ../holdout   -> the same check on the first test (made afterwards there)
// What it reads: the genre of the option the designer picked, the plan's numbers, and the prototype and build text. The checks are the app's own
// (limitErrors in ai/limits.mjs, briefErrors in ai/space.mjs, the count ranges in ai/schema.mjs) at the pinned commit; nothing is judged by a model.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = process.argv[2] ? path.resolve(process.argv[2]) : HERE, PIN = 'file:///D:/Unity/Oracle/rift-builder-rag3-pin/';
const { SCHEMAS, spaceRules, RULES } = await import(PIN + 'ai/schema.mjs'), { limitErrors, usableFloor } = await import(PIN + 'ai/limits.mjs'), { briefErrors, SPACE } = await import(PIN + 'ai/space.mjs');
const C = SCHEMAS.pc_battle.properties.config.properties.chapters, B = SCHEMAS.pc_tactics.properties.config.properties.boards, HZ = SCHEMAS.prototype.properties.plan.properties.hazards;
const rows = [];
for (const g of fs.readdirSync(path.join(D, 'games')).sort()) { const b = JSON.parse(fs.readFileSync(path.join(D, 'games', g, 'brief.json'), 'utf8')), brief = b.brief || {};
  for (const des of ['haiku', 'sonnet']) for (const arm of ['none', 'base']) { const f = path.join(D, 'games', g, `${des}-${arm}-steps`, 'answers.json'); if (!fs.existsSync(f)) continue;
    const { r1, r2, r3 } = JSON.parse(fs.readFileSync(f, 'utf8')), o = r1.options[r1.pick] || r1.options[0], genre = String(o.genre || '').toLowerCase(), plan = r2.plan || {}, breaks = [];
    if (!['runner', 'battle', 'tactics'].includes(genre)) { rows.push({ game: g, designer: des, arm, genre, custom: true, breaks: ['the picked option is not one of the three kinds of game the tool builds'] }); continue; }
    const fl = genre === 'runner' && brief.platform !== 'pc' ? usableFloor(brief) : null, range = genre === 'battle' ? [C.minItems, C.maxItems, 'chapters'] : genre === 'tactics' ? [B.minItems, B.maxItems, 'boards'] : [...(fl ? spaceRules(fl.poly, SPACE.edge) : RULES.large).cps, 'checkpoints'];
    if (!(plan.units >= range[0] && plan.units <= range[1])) breaks.push(`plan.units ${plan.units}: the engine takes ${range[0]} to ${range[1]} ${range[2]}`);
    if (genre === 'runner' && !(plan.hazards >= HZ.minimum && plan.hazards <= HZ.maximum)) breaks.push(`plan.hazards ${plan.hazards}: the engine takes ${HZ.minimum} to ${HZ.maximum}`);
    for (const e of limitErrors('prototype', { plan, prototype_md: r2.prototype_md }, { brief, genre }, SCHEMAS, spaceRules)) if (!/plan\.units/.test(e)) breaks.push(e);
    for (const e of limitErrors('build', { layout_brief: r3.build_md, counts: {} }, { brief, genre }, SCHEMAS, spaceRules)) breaks.push(e);
    for (const e of briefErrors(brief, plan)) breaks.push('against the structured brief: ' + e);
    rows.push({ game: g, designer: des, arm, genre, custom: false, breaks }); } }
const sum = F => Object.fromEntries(['none', 'base'].map(a => { const X = rows.filter(r => r.arm === a && F(r)); return [a, { designs: X.length, custom_game: X.filter(r => r.custom).length, with_a_break: X.filter(r => r.breaks.length).length, breaks: X.reduce((n, r) => n + r.breaks.length, 0) }]; }));
const out = { checked: rows.length, all: sum(() => true), haiku: sum(r => r.designer === 'haiku'), sonnet: sum(r => r.designer === 'sonnet'), rows };
fs.writeFileSync(path.join(HERE, D === HERE ? 'MECH.json' : 'MECH-first-test.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify({ ...out, rows: undefined }, null, 1));
