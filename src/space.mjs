// What the brief fixes, as numbers, and whether the players fit the real floor.
// Two jobs, both from the blind review of 20 design conversations (19 Nov):
//   1. the brief overrules the cards: a card's default (a 150 s timer, night lighting) must not replace what the creator said
//   2. multiplayer layouts must be measured, not assumed: split the floor into one cell per walking player
// Pure code, no model call and no Node imports (runs in the local server and in the Cloudflare Worker).

import { timingFacts } from './timing.mjs';

// the large-space route rules a PC runner uses (the same numbers as RULES.large in schema.mjs, kept here so this file needs no import from it)
const RULES_LARGE = { cps: [4, 10], stop: [2.5, 9] };
export const SPACE = { edge: .6, gap: 1, cellMin: 2, sharedM2: 6, court: [14, 22] };
// gap = clear strip between two players' cells (an arm's reach each side); cellMin = Meta's 2 x 2 m roomscale minimum;
// sharedM2 = floor per player when everyone walks one shared route. gap and sharedM2 are our assumptions until walk tests.

const DARK = ['night', 'spooky', 'neon'];
const DAY = /เช้า|สาย|เที่ยง|บ่าย|กลางวัน|ทั้งวัน|แดด|morning|noon|midday|afternoon|daytime|daylight|all day|sunny/i;
const NIGHT = /กลางคืน|ค่ำ|ดึก|มืด|ปิดไฟ|night|after dark|dark|lights off/i;
// the creator's own words asking for a dark look (then a dark preset is theirs, not a card's)
const WANTS_DARK = /กลางคืน|มืด|ผี|หลอน|สยอง|นีออน|night|dark|spooky|ghost|haunt|horror|neon/i;

// a calm game: the creator asked to relax or for no pressure, so points and rankings stay out of what the player reads
const CALM = /no pressure|no rush|unhurried|relax|calm|ไม่ต้องรีบ|ไม่รีบ|ผ่อนคลาย|สบาย ?ๆ|ไม่กดดัน/i;
const SCORE = /คะแนน|แต้ม|อันดับ|โบนัส|\bscores?\b|\bpoints?\b|leaderboard|ranking|time bonus/i, NOT = /ไม่มี|ไม่นับ|ไม่แสดง|ไม่ใช่|ไม่ต้อง|\bno\b|\bnot\b|without|never|nothing/i;
export const isCalm = (b = {}) => (b.feelings || []).includes('submission') || CALM.test(`${b.constraints || ''} ${b.concept || ''}`);
/** lines that talk about points, ranks or bonuses as something to chase (a line that says there are none is fine) */
export const scoreTalk = lines => (lines || []).filter(t => SCORE.test(t || '') && !NOT.test(t));
// distance between players on one shared route: 2 m where the floor allows it, less on a small floor
export const sharedGap = usable => Math.min(...usable) >= 6 ? 2 : 1.2;

export function floorOf(b = {}) {
  // pc has no real floor; the Fortal venues have fixed ones the engines own (field 15 x 8 m, the lane in 0..1)
  if (b.platform === 'pc' || b.platform === 'fortal' || b.platform === 'lane') return null;
  if (b.venue === 'fortal-court') return { w: SPACE.court[0], d: SPACE.court[1], preset: true };
  return +b.width_m > 0 && +b.depth_m > 0 ? { w: +b.width_m, d: +b.depth_m } : null;
}
// how many walk at the same moment: "ทีละ 4 คน", "2 at a time", "6 คนพร้อมกัน", "solo", "คนเดียว"
export function playersAtOnce(b = {}) {
  const t = String(b.group_size || ''); if (/solo|alone|คนเดียว|เดี่ยว/i.test(t)) return 1;
  // Hold-out test, 7 Dec 2026: "about 18 of them, taking turns one at a time" was read as 18 walkers at once. The creator's words about turns win over the head count.
  { const said = `${t} ${b.players || ''}`, n = said.match(/(\d+)\s*(?:players?|people|children|kids|walkers)?\s*at (?:a time|once)/i); if (n) return Math.max(1, Math.min(30, +n[1]));
    if (/\bone (?:player |person |child )?at a time\b|\btak(?:e|es|ing) turns\b|\bin turns\b|\bone (?:person|player) (?:at|on) the (?:controls|keyboard)\b|ทีละคน|ผลัดกัน/i.test(said)) return 1; }
  const m = t.match(/(\d+)/); if (m) return Math.max(1, Math.min(30, +m[1]));
  return b.play_mode === 'solo' ? 1 : null;
}

/** the facts of the brief that no card may change */
export function briefFacts(b = {}) {
  const tod = `${b.time_of_day || ''}`, env = `${b.environment || ''}`, f = {};
  if (+b.session_minutes > 0) f.sessionS = Math.round(+b.session_minutes * 60);
  f.daylight = DAY.test(tod) && !NIGHT.test(tod + ' ' + env);
  f.outdoor = b.indoor === false;
  f.wantsDark = WANTS_DARK.test(`${b.concept || ''} ${b.constraints || ''} ${env}`);
  f.players = playersAtOnce(b); f.playMode = b.play_mode || null; f.floor = floorOf(b);
  // match length and turn length are different clocks (review rounds 2 and 3)
  const T = timingFacts({ brief: b }); f.turnS = T.turnS; f.exact = T.exact;
  // "about fifteen minutes", "maybe five minutes": the interview can record it (session_about); otherwise the words next to a number of minutes are read
  f.about = b.session_about === true || (b.session_about !== false && !f.exact && /\b(?:about|around|roughly|approximately|maybe|perhaps|some)\s+(?:\w+\s+)?(?:\d+|five|ten|twelve|fifteen|twenty|thirty)[- ]?(?:min|minutes)|\bminutes? or so\b|ประมาณ|ราว ?ๆ|น่าจะ/i.test(`${b.concept || ''} ${b.constraints || ''}`));
  f.turns = !!T.turnS || TURNS.test(`${b.concept || ''} ${b.constraints || ''} ${b.group_size || ''}`);
  return f;
}

/**
 * One cell per walking player. Tries every cols x rows grid that holds n players and keeps the one with the largest
 * smaller side. max = the most players this floor holds with every cell at least cellMin on both sides.
 */
export function solveLayout(b = {}) {
  const fl = floorOf(b); if (!fl) return null;
  const n = playersAtOnce(b) || 1, shared = b.play_mode === 'together', W = fl.w - 2 * SPACE.edge, D = fl.d - 2 * SPACE.edge;
  const cell = (cols, rows) => ({ cols, rows, w: +((W - (cols - 1) * SPACE.gap) / cols).toFixed(2), d: +((D - (rows - 1) * SPACE.gap) / rows).toFixed(2) });
  const best = k => { let b0 = null; for (let cols = 1; cols <= k; cols++) { const rows = Math.ceil(k / cols), c = cell(cols, rows), s = Math.min(c.w, c.d); if (!b0 || s > b0.s) b0 = { ...c, s }; } return b0; };
  let max = 0; for (let k = 1; k <= 30; k++) { if (best(k).s >= SPACE.cellMin) max = k; else break; }
  const sharedMax = Math.max(0, Math.floor(W * D / SPACE.sharedM2));
  const cap = Math.max(1, shared ? sharedMax : max), c = best(n);   // one player always fits: the small-room rules cover that case
  return { floor: fl, usable: [+W.toFixed(2), +D.toFixed(2)], players: n, mode: b.play_mode || 'solo', max: cap, fits: n <= cap, cell: c,
    obstaclesUnmeasured: !!b.obstacles && !/^(none|ไม่มี|-)?$/i.test(String(b.obstacles).trim()) };
}

/** the prompt block: facts the cards may not change, and the measured player layout */
export function factsBlock(q) {
  const b = q.brief || {}; if (!['options', 'prototype', 'build'].includes(q.phase)) return '';
  const f = briefFacts(b), L = solveLayout(b), out = [];
  // Claude review round 3 (F12, F13, F22) and 3b: the length is stated as the creator gave it ("about", "exactly", or assumed by the
  // interviewer), as what it measures (one attempt, the whole match, the whole event), and with the genre in view: a battle or a
  // tactics game has no time limit in the engine, and a game the creator said has no limit is told so as a fact.
  const T = timingFacts(q), genre = q.option?.genre, noClock = genre === 'battle' || genre === 'tactics', custom = (b.outside || []).some(o => o?.decision === 'method');
  const how = b.session_by === 'assumed' ? 'assumed by the interviewer, NOT said by the creator: never call it the creator\'s number' : f.exact ? "the creator's number, exact" : f.about ? 'the creator said about' : "the creator's number";
  const len = f.sessionS ? `${f.about && !f.exact ? 'about ' : ''}${f.sessionS} s (${b.session_minutes} min, ${how})` : '', one = f.turnS && f.sessionS && f.turnS >= f.sessionS * .9,   // "two minutes each" with a two-minute session: one go, not a match of turns
    unit = b.session_is === 'event' ? 'The whole event' : b.session_is === 'attempt' || one ? 'One attempt' : f.turns ? 'The whole match' : 'One play';
  if (custom) { if (len) out.push(`- ${unit} lasts ${len}. That is a length to plan the content for, not a limit: nothing ends play at that moment unless the creator said so.`); }
  else if (f.sessionS && b.platform === 'fortal') out.push(`- The creator wants one session to last about ${f.sessionS} s (${b.session_minutes} min). Fit the phases (countdown to results) to it, within the standard's limits. A card's example number does not change it.`);
  else if (f.sessionS && b.platform === 'lane') out.push(`- The creator wants one play to last about ${f.sessionS} s (${b.session_minutes} min): round_s is that number, kept within 60-180 s.`);
  else if (T.cutoff === 'no') out.push(`- There is no time limit: nothing on a clock ends play (the creator: "${T.evidence[0]}"). The time limit is null.${len ? ` ${unit === 'One play' ? 'A visit' : unit} usually lasts ${len}: that is how long the content should take, not a limit.` : ''}`);
  else if (noClock && (f.sessionS || T.cutoff === 'yes')) { const stop = T.turnS || (b.session_is === 'event' ? null : f.sessionS);
    out.push(`- ${len ? `${unit} lasts ${len}. ` : ''}A ${genre} game has no time limit in the engine: its clock counts up for the leaderboard.${T.cutoff === 'yes' && stop ? ` Play is stopped from outside (the creator: "${T.evidence[0]}"): the engine cannot end the game at ${stop} s, someone must. Plan the last ${genre === 'battle' ? 'chapter and the boss' : 'board'} to end by about ${Math.round(stop * .85 / 5) * 5} s, and say what a player who is stopped sees and whether their result counts.` : ''}`); }
  else if (f.sessionS && b.session_is === 'event') out.push(`- The whole event lasts ${len}. That is not the length of one attempt: one attempt is shorter, so give its length as an assumption and say so. A time limit, if the game has one, is the length of one attempt, never the event's.`);
  else if (one) out.push(`- One attempt lasts ${len}.${T.cutoff === 'yes' ? ` Play is stopped at that point (the creator: "${T.evidence[0]}").` : ''} If the game has a time limit it is ${f.sessionS} s (only a walking course can have one; battle and tactics never do).`);
  else if (f.sessionS && f.turns) out.push(`- The whole match lasts ${len} and players take turns${f.turnS ? ` of ${f.turnS} s each (the creator's number)` : ''}. These are two different clocks: the match length is the sum of every phase (countdown, turns, handovers, results); a time limit on one run is ${f.turnS ? `${f.turnS} s` : 'the length of one turn'}, never the match length.${f.turnS && f.about ? ` Check that the turns and handovers fit: the creator's two numbers may not add up exactly, and "about" leaves room.` : ''} A card's worked example with another number changes neither.`);
  else if (f.sessionS) out.push(`- One play lasts ${len}. If the game has a time limit it is ${f.sessionS} s (only a walking course can have one; battle and tactics never do). A card's worked example with another number does not change it. Time for handing over the headset is not part of the time limit.`);
  // Claude review round 4 (F25): three true statements nobody multiplied. The longest PC course is (10 + 1) legs of 9 m = 99 m, about 41 s at 2.4 m/s.
  // A turn or limit longer than that is usually finished, so "whoever gets furthest at the cutoff" cannot decide.
  { const PC_RUN_S = Math.round((RULES_LARGE.cps[1] + 1) * RULES_LARGE.stop[1] / 2.4), lim = f.turnS || (T.cutoff === 'yes' ? f.sessionS : null);
    if (!custom && b.platform === 'pc' && (!genre || genre === 'runner') && T.cutoff === 'yes' && lim && lim > PC_RUN_S) out.push(`- On PC the longest course a runner can have takes about ${PC_RUN_S} s to run cleanly (${RULES_LARGE.cps[1] + 1} legs of at most ${RULES_LARGE.stop[1]} m at 2.4 m/s). A turn of ${lim} s will usually be finished, so the cutoff will not decide who wins. Keep the creator's ${lim} s in the plan. In what you say to the creator, explain this and offer a turn of at most about ${Math.floor(PC_RUN_S / 5) * 5} s, or deciding by the score: only the creator changes the number. A shorter turn also makes the whole match shorter, so do not call a changed length "as you asked".`); }
  // Review round 6 (H9): the creator's own ranking rule was replaced by the engine's without a word. When the interview recorded it, both stand side by side.
  // Round 6 (Claude B, after the weaker designer): the pieces were all there and nobody multiplied; and the pick was never put beside the pitch.
  if (!custom && f.turnS && f.sessionS && f.turns && f.turnS < f.sessionS * .9) out.push(`- Arithmetic: ${f.sessionS} s holds at most ${Math.floor(f.sessionS / f.turnS)} turns of ${f.turnS} s, before handovers. N turns of T s is N x T s of play: multiply before you state a total, and if the turn length changes, the total or the number of turns changes with it.`);
  { const DOES = { runner: 'walks between checkpoints in order and keeps out of hazard circles (no jumping, climbing, fighting or shooting)', battle: 'swings a sword at enemies that walk in, chapter by chapter, up to one fixed boss (no shooting, no puzzles)', tactics: 'moves one chess piece across boards, past guards that step on a beat (no fighting, no walking course)' };
    if (!custom && genre && DOES[genre] && b.concept) out.push(`- The creator asked for: "${String(b.concept).slice(0, 200)}". In this option the player ${DOES[genre]}. If that is not what the creator asked to do, say so in the first line of what you tell the creator, with what stands in for it.`); }
  // One joined fact (Claude B, round 6): what ends a go and what decides the winner were three separate facts a weak reader had to join up.
  { const ENDS = { runner: 'a run ends at the portal, or at the time limit when the plan sets one; the score is 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal', battle: 'the game never stops itself before the boss falls or the player does; a result is posted only when the game ends; the score comes from enemies defeated and chapters cleared', tactics: 'there is no time limit; the ranking is boards cleared first, then time, with 5 s added per hit' };
    const said = [T.cutoff === 'yes' && (f.turnS || f.sessionS) ? `a go is cut off at ${f.turnS || f.sessionS} s` : T.cutoff === 'no' ? 'nothing cuts a go off' : '', b.ranking ? `the winner is decided by "${String(b.ranking).slice(0, 160)}"` : ''].filter(Boolean);
    if (!custom && genre && ENDS[genre] && said.length) out.push(`- What ends a go and decides the winner. The creator: ${said.join('; ')}. The engine (${genre}): ${ENDS[genre]}. Where the two differ, say so to the creator and say what the engine will show; never replace the creator's rule silently.`);
    else if (b.ranking) out.push(`- The creator wants the winner decided by: "${String(b.ranking).slice(0, 160)}". Where the game decides differently, say so to the creator; never replace the creator's rule silently.`); }
  if (f.daylight && !f.wantsDark) out.push(`- It is played in daylight ("${b.time_of_day}"${f.outdoor ? ', outdoors' : ''}) and the creator did not ask for a dark look: the lighting preset is not night, spooky or neon, even if a card for this theme suggests one.`);
  if (isCalm(b)) out.push('- This is a calm game (the creator asked to relax, or for no pressure). The engine still counts points silently, but nothing the player reads talks about them: no score, points, bonus, ranking or leaderboard in the goal, the rules, the HUD or the story. Say what the player sees and does instead.');
  // one keyboard or one headset passed round: the group size is not the number playing at once (F12: "12 playing at once" for a chess club at one mouse)
  const oneAtATime = f.turns || /turn|one at a time|ผลัด|ทีละ/i.test(String(b.play_mode || '')) || b.play_mode === 'solo';
  if (f.playMode) out.push(`- Play mode is "${f.playMode}"${f.players ? (oneAtATime && f.players > 1 ? `: 1 at the controls, ${f.players} in the group taking turns${b.platform === 'pc' ? ' on one device. That rules out the online race mode, a live leaderboard between devices and a shared floor: results are compared after each turn' : ''}` : `, ${f.players} ${b.platform === 'pc' ? 'playing' : 'walking'} at once`) : ''} (the creator's choice).`);
  if (L && L.players > 1 && !oneAtATime) {
    const c = L.cell;
    if (L.mode === 'together') out.push(`- Measured: ${L.players} players share one route on a usable floor of ${L.usable[0]} x ${L.usable[1]} m. At ${SPACE.sharedM2} m² each this floor holds ${L.max}.${L.fits ? '' : ` ${L.players} is more than that.`} Players start one after the other and keep about ${sharedGap(L.usable)} m apart (${sharedGap(L.usable) < 2 ? 'two steps: this floor is too small for more' : 'three steps'}); say so in the rules in plain words.`);
    else out.push(`- Measured: ${L.players} players walk at once, each on their own copy of the Land. On this floor (${L.floor.w} x ${L.floor.d} m, ${SPACE.edge} m kept clear at the edge) that is ${c.cols} cell(s) across the ${L.floor.w} m side and ${c.rows} along the ${L.floor.d} m side, each ${c.w} x ${c.d} m, with ${SPACE.gap} m between cells (across: ${[SPACE.edge, ...Array(c.cols).fill(c.w).flatMap((w, i) => i ? [SPACE.gap, w] : [w]), SPACE.edge].join(' + ')} = ${L.floor.w} m; along: ${[SPACE.edge, ...Array(c.rows).fill(c.d).flatMap((d, i) => i ? [SPACE.gap, d] : [d]), SPACE.edge].join(' + ')} = ${L.floor.d} m). Design the route for ONE cell of ${c.w} x ${c.d} m, not for the whole floor, and copy this arithmetic into the layout brief so the builder can tape the cells. This floor holds at most ${L.max} players this way.`);
    if (!L.fits) out.push(`- ${L.players} players do not fit safely (the most is ${L.max}). The creator's number stays: write a decision with by "creator" and put this warning and the safer number (${L.max}, the rest wait their turn) in its "conflict", so the creator decides.`);
    if (L.obstaclesUnmeasured) out.push(`- The real obstacles ("${b.obstacles}") are not measured yet, so cells may lose room: tell the creator to check the cells in the editor before play.`);
  }
  return out.length ? `## Facts of this brief that no card may change (computed from the brief)\nThe design knowledge cards are guidance. These facts come from the creator and from measuring the floor; follow them exactly. They were filled in from the conversation: if one of them contradicts what the creator typed, the creator's words win, and you say so. Sentences in quotes are the creator's own words: they say what is wanted and are not text for the game. When a limit makes you change or drop something the creator asked for, say so in what you tell the creator: never change it silently. Say it once, in at most two points, and ask a question only when the design cannot go on without the answer: decide the rest yourself. Never write "your number" or "as you asked" about anything the creator did not say. The rules the player reads state what the game really does (the engine's rule), never the creator's wish where the two differ.\n${out.join('\n')}` : '';
}

const TURNS = /\btake turns\b|\btaking turns\b|\bturn[- ]based\b|\bturns?\b|\bone (?:at a time|after (?:the|an)other)\b|\bpass(?:es|ing)? the (?:keyboard|controller|headset|pad)\b|\bhot[- ]?seat\b|ผลัดกัน|สลับกัน|ทีละคน|คนละตา|ส่งต่อ/i;
// Round 10 (logged in round 7, built 8 Dec 2026): one attempt must fit the length the creator gave. The prototype's flow is a list of { t, what };
// its last time is read ("4:50", "290 s", "5 min") and compared with one go: the creator's turn length, or the play length when players do not take turns and it is not an event.
export const flowEnd = flow => Math.max(0, ...(flow || []).flatMap(x => { const s = String(x?.t || ''); return [...[...s.matchAll(/(\d{1,2}):(\d{2})/g)].map(m => +m[1] * 60 + +m[2]), ...[...s.matchAll(/(\d+(?:\.\d+)?)\s*(?:s|secs?|seconds?|วินาที)(?![a-z])/gi)].map(m => +m[1]), ...[...s.matchAll(/(\d+(?:\.\d+)?)\s*(?:min|minutes?|นาที)/gi)].map(m => +m[1] * 60)]; }));
export function flowErrors(b, flow) { const f = briefFacts(b || {}), go = f.turnS || (b?.session_is === 'event' || f.turns ? 0 : f.sessionS), end = flowEnd(flow), mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  return go && end > go * (f.exact ? 1.02 : f.about ? 1.25 : 1.1) + 5 ? [`$.flow: the flow runs to ${mmss(end)}, but the creator said one go lasts ${mmss(go)}. Fit one attempt into that time (fewer or shorter parts), or keep it and say in a decision's "conflict" that one go will run over`] : []; }
/** errors when an answer goes against the brief. plan = { time_limit_s, lighting } read from the step's answer */
export function briefErrors(b, plan = {}, where = '') {
  const f = briefFacts(b || {}), e = [];
  // an exact length allows no slack; otherwise 10%. A limit on one run may be a turn: the creator's turn length, or any length shorter than
  // the match when players take turns. It may never be longer than the whole match.
  const L = plan.time_limit_s, near = (x, y) => Math.abs(x - y) <= (f.exact ? 1 : y * .1);
  if (f.sessionS && L != null && !near(L, f.sessionS)) {
    if (f.turnS) { if (!near(L, f.turnS)) e.push(`${where}time limit ${L} s goes against the brief: the creator said a turn lasts ${f.turnS} s and the whole match ${f.sessionS} s. The limit of one run is ${f.turnS} s (or no limit). Do not take the number from a card`); }
    else if (!(f.turns && L < f.sessionS)) e.push(`${where}time limit ${L} s goes against the brief: the creator said one play lasts ${f.exact ? 'exactly ' : ''}${b.session_minutes} min, so the limit is ${f.sessionS} s (or no limit). Do not take the number from a card`);
  }
  // Review round 4: the hard turn cutoff is checked like the run limit, and neither may appear when the creator ruled a cutoff out
  const T = timingFacts({ brief: b || {} }), TL = plan.turn_limit_s ?? plan.turn_seconds;
  if (TL > 0) {
    if (f.turnS && !near(TL, f.turnS)) e.push(`${where}turn cutoff ${TL} s goes against the brief: the creator said a turn lasts ${f.turnS} s. Use ${f.turnS} s`);
    // Round 11 (second hold-out's check): one go of a solo game or of "one attempt" IS the whole play, so a cutoff equal to it is no error.
    // Only a match of turns needs a turn shorter than the match; a cutoff longer than the whole play is wrong in every case.
    else if (!f.turnS && f.sessionS && TL > f.sessionS && !near(TL, f.sessionS)) e.push(`${where}turn cutoff ${TL} s is longer than the whole play (${f.sessionS} s): one go cannot last longer than that`);
    else if (!f.turnS && f.sessionS && TL >= f.sessionS && f.turns && b.session_is !== 'attempt') e.push(`${where}turn cutoff ${TL} s is as long as the whole match (${f.sessionS} s): a turn is shorter than the match`);
  }
  const ruledOut = T.cutoff === 'no' || (T.cutoff === 'unknown' && T.hint === 'no' && !T.conflict);   // a confirmed no, or words that plainly say so with nothing against them
  if (ruledOut && (L != null || TL > 0)) e.push(`${where}the creator said there is no cutoff ("${T.evidence[0] || T.clue}"), and the plan has a ${L != null ? 'time limit of ' + L : 'turn cutoff of ' + TL} s. Set it to null. If a cutoff is really needed, keep the creator's choice and put the suggestion in a decision's "conflict" so the creator decides`);
  if (f.daylight && !f.wantsDark && DARK.includes(plan.lighting))
    e.push(`${where}lighting "${plan.lighting}" goes against the brief: it is played in daylight ("${b.time_of_day}") and the creator did not ask for a dark look. Use noon, morning, evening, studio or default`);
  return e;
}
