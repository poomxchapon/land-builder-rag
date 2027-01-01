// Fourth hold-out, the check that needs no reviewer (PROTOCOL.md): every design's own numbers against the engine's limits, by code.
//   node mech.mjs                         -> MECH.json: this test, arms limits rules full, with the checks of the round 12 base
//   node mech.mjs <dir> <arms> <pin> <out> -> the same check on another test, or with another base's checks (e.g. ../holdout2 none,base D:/.../rift-builder-rag3-pin12 MECH-holdout2-r11-checks.json)
// The checks are the app's own (limitErrors in ai/limits.mjs, briefErrors in ai/space.mjs, the count ranges in ai/schema.mjs); nothing is judged by a model.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), D = process.argv[2] ? path.resolve(process.argv[2]) : HERE, ARMS = (process.argv[3] || 'limits,rules,full').split(','), PINDIR = process.argv[4] || 'D:/Unity/Oracle/rift-builder-rag3-pin12', OUT = process.argv[5] || 'MECH.json';
export async function checker(pin) { const P = pathToFileURL(pin).href + '/', { SCHEMAS, spaceRules, RULES } = await import(P + 'ai/schema.mjs'), { limitErrors, usableFloor } = await import(P + 'ai/limits.mjs'), { briefErrors, SPACE } = await import(P + 'ai/space.mjs');
  const C = SCHEMAS.pc_battle.properties.config.properties.chapters, B = SCHEMAS.pc_tactics.properties.config.properties.boards, HZ = SCHEMAS.prototype.properties.plan.properties.hazards;
  /** @returns null for a custom game, otherwise the list of breaks */
  return (brief, genre, plan, prototype_md, build_md) => { const breaks = []; if (!['runner', 'battle', 'tactics'].includes(genre)) return null;
    const fl = genre === 'runner' && brief.platform !== 'pc' ? usableFloor(brief) : null, range = genre === 'battle' ? [C.minItems, C.maxItems, 'chapters'] : genre === 'tactics' ? [B.minItems, B.maxItems, 'boards'] : [...(fl ? spaceRules(fl.poly, SPACE.edge) : RULES.large).cps, 'checkpoints'];
    if (!(plan.units >= range[0] && plan.units <= range[1])) breaks.push(`plan.units ${plan.units}: the engine takes ${range[0]} to ${range[1]} ${range[2]}`);
    if (genre === 'runner' && !(plan.hazards >= HZ.minimum && plan.hazards <= HZ.maximum)) breaks.push(`plan.hazards ${plan.hazards}: the engine takes ${HZ.minimum} to ${HZ.maximum}`);
    for (const e of limitErrors('prototype', { plan, prototype_md }, { brief, genre }, SCHEMAS, spaceRules)) if (!/plan\.units/.test(e)) breaks.push(e);
    for (const e of limitErrors('build', { layout_brief: build_md, counts: {} }, { brief, genre }, SCHEMAS, spaceRules)) breaks.push(e);
    for (const e of briefErrors(brief, plan)) breaks.push('against the structured brief: ' + e);
    return breaks; }; }
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { const check = await checker(PINDIR), rows = [];
  for (const g of fs.readdirSync(path.join(D, 'games')).sort()) { const brief = JSON.parse(fs.readFileSync(path.join(D, 'games', g, 'brief.json'), 'utf8')).brief || {};
    for (const des of ['haiku', 'sonnet']) for (const arm of ARMS) { const f = path.join(D, 'games', g, `${des}-${arm}-steps`, 'answers.json'); if (!fs.existsSync(f)) continue;
      const { r1, r2, r3, repaired } = JSON.parse(fs.readFileSync(f, 'utf8')), o = r1.options[r1.pick] || r1.options[0], genre = String(o.genre || '').toLowerCase(), br = check(brief, genre, r2.plan || {}, r2.prototype_md, r3.build_md);
      rows.push({ game: g, designer: des, arm, genre, custom: !br, repaired: repaired || undefined, breaks: br || ['the picked option is not one of the three kinds of game the tool builds'] }); } }
  const sum = F => Object.fromEntries(ARMS.map(a => { const X = rows.filter(r => r.arm === a && F(r)); return [a, { designs: X.length, custom_game: X.filter(r => r.custom).length, with_a_break: X.filter(r => !r.custom && r.breaks.length).length, breaks: X.filter(r => !r.custom).reduce((n, r) => n + r.breaks.length, 0) }]; }));
  // paired, the first two arms: designs (brief x designer) where only one of the two has a break; exact two-sided sign test on those
  const [a, b] = ARMS, key = r => r.game + ' ' + r.designer, bad = arm => new Set(rows.filter(r => r.arm === arm && (r.custom || r.breaks.length)).map(key)), A = bad(a), Bk = bad(b), onlyA = [...A].filter(k => !Bk.has(k)).length, onlyB = [...Bk].filter(k => !A.has(k)).length, n = onlyA + onlyB;
  const choose = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; }, tail = Array.from({ length: Math.min(onlyA, onlyB) + 1 }, (_, k) => choose(n, k)).reduce((p, q) => p + q, 0) / 2 ** n, p = n ? Math.min(1, 2 * tail) : 1;
  const out = { checks_of: PINDIR.split('/').pop(), checked: rows.length, all: sum(() => true), haiku: sum(r => r.designer === 'haiku'), sonnet: sum(r => r.designer === 'sonnet'), paired: { arms: [a, b], [`only_${a}_breaks`]: onlyA, [`only_${b}_breaks`]: onlyB, both: [...A].filter(k => Bk.has(k)).length, p_two_sided_exact_sign: +p.toFixed(4) }, rows };
  fs.writeFileSync(path.join(HERE, OUT), JSON.stringify(out, null, 1)); console.log(JSON.stringify({ ...out, rows: undefined }, null, 1)); }
