// The 30 briefs of the fourth hold-out test: the same prompt as the second (PROTOCOL.md); one call, tools off, the writer sees only this prompt.   node make-briefs.mjs  -> briefs.json
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url)), { ask } = await import(pathToFileURL('D:/Unity/Oracle/rift-builder-rag3-pin12/knowledge/ingest/provenance.mjs'));
export const ENG = 'The tool builds only these kinds of game: a walk through ordered checkpoints with hazard circles that send the player back, ending at a portal (genre "runner"; on PC with the keyboard, or walked on a real floor in Quest mixed reality); a sword battle in chapters with one fixed boss (genre "battle"); a chess-piece puzzle on 6 x 8 boards with guards that move on a beat (genre "tactics"). One player is at the controls; friends can take turns, race on their own copy with a leaderboard, or watch.';
if (fs.existsSync(path.join(D, 'briefs.json'))) { console.log('briefs.json exists: not written again'); process.exit(0); }
const r = await ask(`You write test material for a game design tool. Invent 30 different people who each want a game made, and write for each what they would type and answer. They are not game designers: a teacher, a shop owner, a parent, a club, a museum, a care home, a company, and so on. Write as they would, with their own details, wishes and numbers, including wishes that may be awkward.

${ENG}

Rules for the set:
- Every game must be one this tool could build. 15 are for a computer (PC), 15 for a Quest headset in mixed reality on a real floor (give the floor size in metres in an answer).
- Different players (ages, skill, how many), places and purposes in every brief. Do not name a genre; describe what they want.
- At least 10 briefs have a rule about time in the creator's own words (a turn length, something that ends play, or that nothing should cut the player off).
- "pitch": 2 to 4 sentences, what they first type. "interview": 5 or 6 questions the tool asks and their answers (which device, who plays, the place and floor for mixed reality, how long and what happens when time is up, which feelings, who watches or how a winner is decided). Answers are 1 to 2 sentences.
- "id": three lower-case words joined by hyphens.

Reply with ONLY a JSON object: {"briefs":[{"id":"","pitch":"","interview":[{"q":"","a":""}]}]}`, 'claude-opus-5-5', 'medium');
if (r.briefs?.length !== 30) throw new Error('expected 30 briefs, got ' + r.briefs?.length);
fs.writeFileSync(path.join(D, 'briefs.json'), JSON.stringify({ written_by: 'claude-opus-5-5, one call, tools off, at ' + new Date().toISOString(), briefs: r.briefs }, null, 1));
for (const b of r.briefs) console.log(b.id, '|', b.pitch.slice(0, 90));
