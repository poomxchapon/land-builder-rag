// Build and play: the designs that picked a battle or a tactics game are turned into the engine's own game file by the tool's build step,
// loaded into the real engine in headless Chrome, and played to the end by the engine's own test player (?bot=1).
//   node build-play.mjs <test dir> <arms> [--port 5199]      e.g. node build-play.mjs ../holdout2 none,base   -> BUILD-<dir>.json
// Needs the app's local server (PORT=5199 node server.mjs in the round 11 copy). Walking courses are not covered: their build step needs the
// 3D editor and the model catalogue in a browser.
// What it is: the tool's own build prompt (ai/flows.mjs designTask) and its own checks (ai/schema.mjs validate + CHECKS), with at most 2 repairs
// as in the app (ai/engine.mjs), answered by Claude Sonnet 5.5 instead of the app's model. The test player cannot be hurt: it shows that the
// game loads and can be finished, not that it is fun or of the right difficulty.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), argv = process.argv.slice(2), D = path.resolve(argv[0]), ARMS = argv[1].split(','), PORT = argv.includes('--port') ? argv[argv.indexOf('--port') + 1] : '5199', BASE = 'http://localhost:' + PORT, TAG = argv.includes('--tag') ? '-' + argv[argv.indexOf('--tag') + 1] : '';   // --tag fixed: the plays again on another copy of the engine (play-fixed.json, BUILD-<dir>-fixed.json)
const APP = 'D:/Unity/Oracle/rift-builder-rag3-pin11', U = pathToFileURL(APP).href + '/', { SCHEMAS, CHECKS, validate, normalize, coerce, autofix } = await import(U + 'ai/schema.mjs'), { designTask } = await import(U + 'ai/flows.mjs'), { ask } = await import(U + 'knowledge/ingest/provenance.mjs');
const DOC = fs.readFileSync(APP + '/prompts/design.md', 'utf8'), sleep = ms => new Promise(r => setTimeout(r, ms)), MAX_REPAIR = 2;
const jobs = []; for (const g of fs.readdirSync(path.join(D, 'games')).sort()) for (const des of ['haiku', 'sonnet']) for (const arm of ARMS) { const S = path.join(D, 'games', g, `${des}-${arm}-steps`); if (!fs.existsSync(path.join(S, 'answers.json'))) continue;
  const { r1, r2 } = JSON.parse(fs.readFileSync(path.join(S, 'answers.json'), 'utf8')), o = r1.options[r1.pick] || r1.options[0], genre = String(o.genre || '').toLowerCase(); if (['battle', 'tactics'].includes(genre)) jobs.push({ g, des, arm, S, o, genre, r2 }); }
console.log(jobs.length, 'designs picked a battle or a tactics game');

// ---------- 1. the build step
async function build(j) { const f = path.join(j.S, 'pc.json'); if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  // r11c is the r11 design unless the tool's checks sent it back: an unchanged design is not built a second time
  if (j.arm === 'r11c' && JSON.parse(fs.readFileSync(path.join(j.S, 'answers.json'), 'utf8')).repaired === false) { const src = path.join(D, 'games', j.g, `${j.des}-r11-steps`, 'pc.json'); for (let k = 0; k < 2400 && !fs.existsSync(src); k++) await sleep(500); fs.copyFileSync(src, f); return JSON.parse(fs.readFileSync(f, 'utf8')); }
  const b = JSON.parse(fs.readFileSync(path.join(D, 'games', j.g, 'brief.json'), 'utf8')), history = [{ who: 'creator', text: b.pitch }, ...b.interview.flatMap(x => [{ who: 'ai', text: x.q }, { who: 'creator', text: x.a }]), { who: 'creator', text: `Go with ${j.o.title}.` }];
  const t = designTask({ phase: 'build', lang: 'en', brief: b.brief, option: { genre: j.genre, title: j.o.title, pitch: j.o.pitch, theme: j.o.pitch }, prototype: { title: j.o.title, plan: j.r2.plan, decisions: [] }, history }, DOC, null), schema = SCHEMAS[t.step];
  const prompt = `${t.prompt.replace(/\n\nAnswer with the tool call\./, '')}\n\n## The approved prototype, as the designer wrote it\n${j.r2.prototype_md}\n\nThere is no tool in this session: reply with ONLY the JSON object that submit_${t.step} would carry. Its JSON schema:\n${JSON.stringify(schema)}`;
  const out = { step: t.step, attempts: 0, problems: [], built: false }; let last = null;
  for (let a = 1; a <= MAX_REPAIR + 1; a++) { out.attempts = a; let r;
    try { r = await ask(a === 1 ? prompt : `${prompt}\n\n## Your earlier answer\n${JSON.stringify(last)}\n\nIt broke these rules:\n- ${out.problems.at(-1).join('\n- ')}\n\nFix every problem and reply with the complete corrected JSON object.`, 'claude-sonnet-5-5', 'low'); } catch (e) { out.problems.push(['no valid JSON came back: ' + String(e.message).slice(0, 100)]); continue; }
    const res = normalize(t.step, coerce(schema, r)); autofix(t.step, res, t.ctx); delete res._fixed; const errs = [...validate(schema, res), ...(CHECKS[t.step]?.(res, t.ctx) || [])]; last = res;
    if (!errs.length) { out.built = true; out.result = res; break; } out.problems.push(errs); }
  if (!out.built) out.last = last; out.plan_units = j.r2.plan?.units; out.config_units = (last?.config?.boards || last?.config?.chapters || []).length;
  fs.writeFileSync(f, JSON.stringify(out, null, 1)); return out; }
let next = 0; const built = new Array(jobs.length);
await Promise.all(Array.from({ length: 4 }, async () => { while (next < jobs.length) { const i = next++, j = jobs[i]; built[i] = await build(j); console.log('build', j.g, j.des, j.arm, j.genre, built[i].built ? `ok in ${built[i].attempts}` : 'REFUSED: ' + String(built[i].problems.at(-1)?.[0]).slice(0, 110)); } }));

// ---------- 2. the engine and its test player, in headless Chrome (DevTools protocol, as dev/fortal/field-test.mjs does)
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => p && fs.existsSync(p)); if (!CHROME) throw new Error('Chrome not found');
const port = 9300 + Math.floor(Math.random() * 500), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'build-play-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check', '--window-size=1280,720', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
let ws, seq = 0, logs = []; const waits = new Map(), subs = [];
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; waits.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const once = (method, ms = 60000) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout waiting for ' + method)), ms); const f = m => { if (m.method === method) { clearTimeout(t); subs.splice(subs.indexOf(f), 1); res(m.params); } }; subs.push(f); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
const go = async url => { const l = once('Page.loadEventFired'); await send('Page.navigate', { url }); await l; };
let target; for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch { } } if (!target) throw new Error('Chrome did not start');
ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && waits.has(m.id)) { const w = waits.get(m.id); waits.delete(m.id); m.error ? w.rej(new Error(m.error.message)) : w.res(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') logs.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 200));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') logs.push('error: ' + m.params.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 200));
  for (const f of [...subs]) f(m); };
await send('Page.enable'); await send('Runtime.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
const SHOTS = path.join(HERE, 'shots'); const rows = [];
for (let i = 0; i < jobs.length; i++) { const j = jobs[i], B = built[i], row = { game: j.g, designer: j.des, arm: j.arm, genre: j.genre, plan_units: B.plan_units, config_units: B.config_units, built: B.built, attempts: B.attempts, first_problems: B.problems[0] || [], refused_for: B.built ? undefined : B.problems.at(-1) };
  if (B.built) { const pf = path.join(j.S, `play${TAG}.json`);
    if (fs.existsSync(pf)) row.play = JSON.parse(fs.readFileSync(pf, 'utf8'));
    else { logs = []; try { await go(BASE + '/styles.css'); await evaluate(`localStorage.setItem('fl-pc-preview', ${JSON.stringify(JSON.stringify({ genre: j.genre, game: B.result.game, config: B.result.config }))}); true`);
        await go(`${BASE}/pc/${j.genre}.html?preview=1&bot=1`); let rep = null; const T0 = Date.now(); while (!rep && Date.now() - T0 < 220000) { await sleep(500); rep = await evaluate('window.__bot ? JSON.stringify(window.__bot) : null'); }
        const r = rep ? JSON.parse(rep) : { ok: false, outcome: 'no report', error: 'no report from the page in 220 s' };
        row.play = { ok: !!r.ok, outcome: r.outcome, error: r.error || '', units_played: r.boards || r.chapters, moves: r.moves, sim_seconds: r.simSeconds, script: r.script, script_off: r.scriptOff || undefined, real_ms: r.realMs, page_errors: logs.filter(l => !/three\.module|GPU stall|WebGL|favicon/i.test(l)).slice(0, 5) };
        if (argv.includes('--shots') && i % 6 === 0) { fs.mkdirSync(SHOTS, { recursive: true }); const { data } = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(SHOTS, `${j.g}-${j.des}-${j.arm}.png`), Buffer.from(data, 'base64')); }
      } catch (e) { row.play = { ok: false, outcome: 'page failed', error: String(e.message).slice(0, 160), page_errors: logs.slice(0, 5) }; }
      fs.writeFileSync(pf, JSON.stringify(row.play, null, 1)); }
    console.log('play', j.g, j.des, j.arm, row.play.ok ? 'finished' : 'NOT finished: ' + row.play.error); }
  rows.push(row); }
try { ws.close(); } catch { } try { chrome.kill(); } catch { } await sleep(400); try { fs.rmSync(dir, { recursive: true, force: true }); } catch { }
const sum = F => Object.fromEntries(ARMS.map(a => { const X = rows.filter(r => r.arm === a && F(r)); return [a, { designs: X.length, built_first_try: X.filter(r => r.built && r.attempts === 1).length, built_after_repair: X.filter(r => r.built && r.attempts > 1).length, refused: X.filter(r => !r.built).length, played_to_the_end: X.filter(r => r.play?.ok).length, loaded_but_not_finished: X.filter(r => r.built && !r.play?.ok).length, units_differ_from_plan: X.filter(r => r.built && r.plan_units !== r.config_units).length }]; }));
const out = { test: path.basename(D), build_model: 'claude-sonnet-5-5 with the app\'s build prompt and checks (app at c20a0c5)', all: sum(() => true), battle: sum(r => r.genre === 'battle'), tactics: sum(r => r.genre === 'tactics'), haiku: sum(r => r.designer === 'haiku'), sonnet: sum(r => r.designer === 'sonnet'), rows };
fs.writeFileSync(path.join(HERE, `BUILD-${path.basename(D)}${TAG}.json`), JSON.stringify(out, null, 1)); console.log(JSON.stringify({ ...out, rows: undefined }, null, 1)); process.exit(0);
