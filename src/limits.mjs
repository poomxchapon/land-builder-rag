// What the engines can really do, read from the schemas and rules that run them (never retyped, so it cannot drift).
//   limitsBlock(q)   the prompt block for this step: the numbers a plan must stay inside
//   limitErrors(...) the same numbers checked against the answer (only when ctx.limits is set: RAG v3)
// Pure code, no Node imports (runs in the local server and in the Cloudflare Worker).
import { floorOf, SPACE } from './space.mjs';

const r = s => `${s.minimum} to ${s.maximum}`, n = s => `${s.minItems} to ${s.maxItems}`;
/** the MR floor the engine clamps the guard beat to (pc/tactics.html beatLen; a test compares the two) */
export const MR_BEAT_MIN = 3;
const schemaBeat = S => S.pc_tactics.properties.config.properties.boards.items.properties.beat;
export const beatRange = (S, platform) => { const b = schemaBeat(S); return [platform === 'mr' ? Math.max(MR_BEAT_MIN, b.minimum) : b.minimum, b.maximum]; };
/** the floor the runner's route may use, in metres from the centre; null when there is no measured real floor */
export function usableFloor(b = {}) {
  const f = floorOf(b); if (!f) return null;
  const x = f.w / 2 - SPACE.edge, z = f.d / 2 - SPACE.edge;
  return { x: +x.toFixed(2), z: +z.toFixed(2), poly: [[-f.w / 2, -f.d / 2], [f.w / 2, -f.d / 2], [f.w / 2, f.d / 2], [-f.w / 2, f.d / 2]] };
}

export function limitsBlock(q, S, spaceRules) {
  const b = q.brief || {}, g = q.option?.genre, out = [], on = x => !g || g === x, core = !['fortal', 'lane'].includes(b.platform);
  if (!['options', 'prototype', 'build', 'review'].includes(q.phase)) return '';
  if (core && on('tactics')) {
    const c = S.pc_tactics.properties.config.properties.boards, p = c.items.properties, [lo, hi] = beatRange(S, b.platform);
    out.push(`- tactics: ${n(c)} boards of 6 x 8 squares. On each board: 1 player piece (${p.piece.enum.join(', ')}), ${r(p.targets)} targets captured in order, ${r(p.guards)} guards (at most 2 on board 1), ${r(p.tables)} tables that block lines, ${r(p.cracks)} cracked squares. Guards move every ${lo} to ${hi} s${b.platform === 'mr' ? ' (the MR floor)' : ''}: never write a guard beat outside that range anywhere. ${hi} s is the gentlest possible; to be gentler use fewer guards. To be harder, use the top of these ranges on the last board (most guards, most targets, cracked squares, the hardest piece), not a shorter beat. The engine places the pieces itself, so a plan cannot fix an exact position, a forced solution or a move limit.`);
  }
  // what two players can compare (Claude review round 3, F19), read from pc/tactics.html: a board is computed from its number, and the result adds 5 s per hit
  if (core && on('tactics')) out.push('- tactics: the same game gives every player the same boards (a board is computed from its number, not drawn anew each run), so players can compare their lines. The clock counts every board, each hit adds 5 s and the hits are shown at the end; the leaderboard ranks by boards cleared, then by that time. 3 hearts. No time limit. On PC the boards are played with the mouse (click a square), not the keyboard.' + (b.platform === 'mr' ? ' In mixed reality tactics needs at least 3 x 3 m of floor.' : ''));
  if (core && on('battle')) {
    const c = S.pc_battle.properties.config.properties, ch = c.chapters, gl = ch.items.properties.goal.properties;
    out.push(`- battle: ${n(ch)} chapters, at most ${b.platform === 'mr' ? 6 : 9} enemies in each, kinds ${ch.items.properties.foes.items.properties.kind.enum.join(', ')} (no beast in chapter 1), goals ${gl.type.enum.join(', ')} (collect ${r(gl.n)} things; timed goals ${r(gl.seconds)} s), enemy speed ${r(c.speed)}, one boss at the end whose look and behaviour are fixed (a large crowned warrior; the design sets only its name and intro). Health: grunt 3, shield 5, beast 14, the boss 48, the player 10; a sword hit does 1 and the third hit of a combo 2, so a full combo is 4 damage in about a second and the boss takes at least 12 s of clean hits, in practice several times that. Score: kills (grunt 50, shield 80, beast 400, the boss 2000), 200 for each cleared chapter, and on a win a bonus for speed and health left; a result is posted only when the game ends. Melee only, one player at the controls (on PC: W A S D to move, the mouse to aim, left click for the sword). No game time limit: the clock counts up.${b.platform === 'mr' ? ' Needs at least 3 x 3 m of empty floor; a beast charge is tight under 4 x 4 m (its warning ring is about 2.8 m across).' + (+b.width_m && +b.depth_m ? (Math.min(+b.width_m, +b.depth_m) < 4 ? ` This floor is ${+b.width_m} x ${+b.depth_m} m: plan no beast.` : ` This floor is ${+b.width_m} x ${+b.depth_m} m: a beast fits.`) : '') : ''} A boss that arrives at time T is down at T + 12 s at the very earliest: check the timeline against that.`);
  }
  if (core && on('runner') && b.platform !== 'pc') {
    const f = usableFloor(b);
    if (f) { const R = spaceRules(f.poly, SPACE.edge);
      out.push(`- runner on this floor: x from ${-f.x} to ${f.x} and z from ${-f.z} to ${f.z} (metres from the centre; ${SPACE.edge} m is kept clear at every edge). ${R.cps[0]} to ${R.cps[1]} checkpoints, ${R.stop[0]} to ${Math.min(R.stop[1], +Math.hypot(2 * f.x, 2 * f.z).toFixed(2))} m apart in a straight line (no two points on this floor are further apart than ${+Math.hypot(2 * f.x, 2 * f.z).toFixed(2)} m); hazards about ${R.hazardR} m in radius with ${R.hazardGap} m between a hazard's edge and any stop; walking lane 1.2 m wide. Stops in one straight line: 3 stops are at most ${+(Math.hypot(2 * f.x, 2 * f.z) / 2).toFixed(2)} m apart, 4 stops at most ${+(Math.hypot(2 * f.x, 2 * f.z) / 3).toFixed(2)} m, so an example's wider spacing does not fit here. The leg from the last checkpoint to the portal is part of the route: it follows the same spacing and counts as a turn if it changes direction. A portal behind the last stop (out and back) is a full turn of 180 degrees and a walk back the whole way: it is not "no turn". The x and z ranges are for the centre of a stop; a stop in a corner leaves no room beside it for a helper. At a slow walk of 0.5 to 1 m/s (our assumption, not measured) the longest route here, about ${+(Math.min(R.cps[1] + 1, 5) * Math.min(R.stop[1], Math.hypot(2 * f.x, 2 * f.z))).toFixed(0)} m, takes well under a minute: the rest of a longer turn is looking around, so do not stretch a timeline over it. Work out each distance from the coordinates before you write it.`); }
    else out.push('- runner: the floor is not measured, so give no distances in metres as facts; mark them as to be checked.');
  }
  // the PC runner has its own scale (Claude review round 3, F14): no real floor, the large-space rules, a fixed walking speed
  if (core && on('runner') && b.platform === 'pc') { const R = spaceRules(null);
    out.push(`- runner on PC: no real floor. ${R.cps[0]} to ${R.cps[1]} checkpoints, ${R.stop[0]} to ${R.stop[1]} m apart, hazards about ${R.hazardR} m in radius. The same spacing holds from the start to the first checkpoint and from the last one to the portal, so the longest route is ${(R.cps[1] + 1) * R.stop[1]} m. The player moves at 2.4 m/s with the keys: a clean run of the longest course takes about ${Math.round((R.cps[1] + 1) * R.stop[1] / 2.4)} s, and of any course about (route length / 2.4) s. A turn or time limit longer than that will usually be finished, so the cutoff will not decide. Score: +100 per checkpoint, -25 per hazard step, +300 and a time bonus at the finish.`); }
  // what a checkpoint can do, and what the player hears (Claude review round 6: the designer could not tell whether a stop can play a surprise on arrival), read from src/play.js
  if (core && on('runner')) out.push('- runner: the player walks (no jump, climb or sprint) to the checkpoints in order, hazard circles send them back, a portal ends it. No choosing between doors, no carrying, no branching. On arrival at a checkpoint the engine shows its label for about 2 s, adds the points and plays a short tone: nothing else can be made to happen there. Scenery models that have an animation play it in a loop all the time, not on arrival. All sound is short built-in tones: there is no music, no voice and no sound of your own, so do not design around audio.');
  if (b.platform === 'fortal') {
    const c = S.fortal_field.properties.config.properties;
    out.push(`- Fortal field: ${r(c.players)} players, ${n(c.phases)} phases of ${r(c.phases.items.properties.seconds)} s, at most ${c.foes.maxItems} foe kinds (${r(c.foes.items.properties.hits)} hits), boss ${r(c.boss.properties.hits)} hits, at most ${c.items.maxItems} item kinds and ${c.stations.maxItems} stations, stations x ${r(c.stations.items.properties.x)} and z ${r(c.stations.items.properties.z)}.`);
  }
  // Round 11 (second hold-out's check, 8 Dec 2026): a weak designer wrote plan.units 1, 9, 24 and 38 beside a text that said "5 boards", and three courses had
  // 14 to 16 hazards. The plan's fields were never explained and the hazard ceiling was nowhere in this block. Both are read from the schema.
  if (core && out.length && ['prototype', 'build'].includes(q.phase)) { const P = S.prototype.properties.plan.properties, f = b.platform === 'pc' ? null : usableFloor(b), R = f ? spaceRules(f.poly, SPACE.edge) : spaceRules(null),
      U = { tactics: `the number of boards, ${n(S.pc_tactics.properties.config.properties.boards)}`, battle: `the number of chapters, ${n(S.pc_battle.properties.config.properties.chapters)}`, runner: `the number of checkpoints, ${R.cps[0]} to ${R.cps[1]}` };
    out.push(`- The plan's numbers, one whole number each. plan.units is ${g && U[g] ? U[g] : Object.entries(U).map(([k, v]) => `${v} (${k})`).join('; ')}: the same number the text gives, and never a count of players, enemies, pieces, targets, turns or minutes. plan.hazards is the number of hazard circles on a walking course, ${r(P.hazards)}${g && g !== 'runner' ? `; a ${g} game has none, so it is 0` : '; battle and tactics have none, so there it is 0'}. plan.time_limit_s is a clock that ends one run of a walking course; it is null for battle and tactics and when nothing ends a run. plan.turn_limit_s is only for players who take turns on one device and are cut off by someone outside the game: it is shorter than the whole match. When one go is the whole play, leave it null.`); }
  if (core && on('runner') && ['options', 'review'].includes(q.phase)) out.push(`- runner: at most ${S.prototype.properties.plan.properties.hazards.maximum} hazard circles on one course.`);
  return out.length ? `## Engine limits (read from the engine itself, they overrule every card)\nA number outside these limits cannot be built. Check the storyboard, flow, decisions and rules against them too, not only the plan fields. Every option you list must be inside them, not only the one you pick. Where the builder needs a count or a time, write one number, never a range ("4 guards", not "3 to 5 guards").\n${out.join('\n')}` : '';
}

const strings = (v, at = '$', out = []) => {
  if (typeof v === 'string') out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) strings(x, `${at}.${k}`, out);
  return out;
};
const NUM = '(\\d+(?:\\.\\d+)?)', SEC = '[\\s-]*(?:s|secs?|seconds?)\\b';
// "guards move every 5 s", "one guard every 5 s", "4 s beat", "a beat of 4 seconds", "beat 4 s"
const BEATS = [`(?:guards?|patrols?)[^.;]{0,40}?every ${NUM}${SEC}`, `${NUM}${SEC} (?:guard )?beats?\\b`, `\\bbeats?(?: of| is| at|:)? ${NUM}${SEC}`].map(s => new RegExp(s, 'gi'));
export const beatsIn = t => BEATS.flatMap(re => [...String(t || '').matchAll(re)].map(m => +m[1]));
export const pointsIn = t => [...String(t || '').matchAll(/\(\s*(?:x\s*=?\s*)?([+-]?\d+(?:\.\d+)?)\s*(?:m\s*)?,\s*(?:z\s*=?\s*)?([+-]?\d+(?:\.\d+)?)\s*(?:m\s*)?\)/g)].map(m => [+m[1], +m[2]]);

/** errors when an answer breaks an engine limit */
export function limitErrors(step, res, ctx, S, spaceRules) {
  const e = [], b = ctx.brief || {}, g = ctx.genre;
  if (g === 'tactics' && ['prototype', 'pc_tactics'].includes(step)) {
    const [lo, hi] = beatRange(S, b.platform);
    for (const [at, t] of strings({ ...res, followed: undefined })) {
      const bad = beatsIn(t).find(v => v < lo || v > hi);
      if (bad != null) e.push(`${at}: it says guards move every ${bad} s, but the engine only runs ${lo} to ${hi} s. Write a beat in that range, or use fewer guards to make it gentler`);
    }
    if (step === 'pc_tactics') (res.config?.boards || []).forEach((x, i) => { if (x.beat < lo) e.push(`$.config.boards[${i}].beat: ${x.beat} s, but the engine does not go below ${lo} s here`); });
  }
  const f = g === 'runner' && b.platform !== 'pc' ? usableFloor(b) : null;
  if (f && ['prototype', 'build'].includes(step)) {
    const R = spaceRules(f.poly, SPACE.edge), k = step === 'build' ? res.counts?.checkpoints : res.plan?.units;
    if (k != null && (k < R.cps[0] || k > R.cps[1])) e.push(`${step === 'build' ? '$.counts.checkpoints' : '$.plan.units'}: ${k} checkpoints, but this floor takes ${R.cps[0]} to ${R.cps[1]}`);
  }
  if (f && step === 'build') {
    const bad = edgeBreaks(res.layout_brief, b);
    if (bad.length) e.push(`$.layout_brief: ${bad.slice(0, 4).map(([x, z]) => `(${x}, ${z})`).join(', ')} is closer than ${SPACE.edge} m to the edge. Every stop, hazard and portal stays within x ${-f.x} to ${f.x} and z ${-f.z} to ${f.z}; move it inside`);
  }
  return e;
}
/** what a pitch already breaks, found by code: [{ words, text }] (words = the part of the pitch, for the evidence) */
export function pitchBreaks(pitch, b, genre, S, spaceRules) {
  const out = [], t = String(pitch || ''), W = { three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 }, val = s => W[s.toLowerCase()] ?? +s, N = '(\\d{1,2}|three|four|five|six|seven|eight|nine|ten|eleven|twelve)';
  const add = (m, unit, lo, hi, where) => { if (m && (val(m[1]) < lo || val(m[1]) > hi)) out.push({ words: m[0], n: val(m[1]), lo, hi, unit, text: `"${m[0]}": the engine takes ${lo} to ${hi} ${unit}${where}` }); };
  const f = b.platform === 'pc' ? null : usableFloor(b), cp = t.match(new RegExp(`\\b${N} (?:[a-z]+ )?(?:checkpoints|stops)\\b`, 'i'));
  if (f && (!genre || genre === 'runner')) { const R = spaceRules(f.poly, SPACE.edge); add(cp, 'checkpoints', R.cps[0], R.cps[1], ` on this floor (${+(2 * f.x).toFixed(2)} x ${+(2 * f.z).toFixed(2)} m usable)`); }
  const core = !b.platform || ['mr', 'pc'].includes(b.platform);
  if (core && genre === 'tactics') { const c = S.pc_tactics.properties.config.properties.boards; add(t.match(new RegExp(`\\b${N} (?:[a-z]+ )?boards\\b`, 'i')), 'boards', c.minItems, c.maxItems, ''); const [lo, hi] = beatRange(S, b.platform);
    for (const re of BEATS) for (const m of t.matchAll(re)) if (+m[1] < lo || +m[1] > hi) out.push({ words: m[0], n: +m[1], lo, hi, unit: 'beat', text: `"${m[0]}": guards move every ${lo} to ${hi} s` }); }
  if (core && genre === 'battle') { const c = S.pc_battle.properties.config.properties.chapters; add(t.match(new RegExp(`\\b${N} (?:[a-z]+ )?chapters\\b`, 'i')), 'chapters', c.minItems, c.maxItems, ''); }
  return out;
}
/** stops, hazards, spawn and portal written with coordinates from the centre that sit inside the edge margin */
export function edgeBreaks(brief, b) {
  const f = usableFloor(b), t = String(brief || ''); if (!f) return [];
  const all = pointsIn(t); if (!all.some(([x, z]) => x < 0 || z < 0)) return [];   // only when the plan counts from the centre
  return [...t.matchAll(/(?:checkpoint|stop|cp|hazard|spawn|portal)\s*#?\s*\d*[^().;\n]{0,24}(\([^)]{3,30}\))/gi)].flatMap(m => pointsIn(m[1])).filter(([x, z]) => Math.abs(x) > f.x + .02 || Math.abs(z) > f.z + .02);
}
