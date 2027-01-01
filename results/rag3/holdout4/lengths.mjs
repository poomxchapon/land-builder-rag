// Words in the block each arm's designer was given (re-printed from the saved step inputs by the pinned copy) and words in each design.
// Promised in PROTOCOL.md as a secondary measure. Writes LENGTHS.json.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), PIN = path.resolve(HERE, '../../../../rift-builder-rag3-pin12');
const CARDS = { limits: 'none', rules: 'rules', full: 'all' }, STEPS = ['options', 'prototype', 'build'];
const words = s => s.split(/\s+/).filter(Boolean).length, mean = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const block = {}, design = {}, cards = {};
for (const g of fs.readdirSync(path.join(HERE, 'games'))) for (const d of ['haiku', 'sonnet']) for (const arm of Object.keys(CARDS)) {
  const S = path.join(HERE, 'games', g, `${d}-${arm}-steps`), md = path.join(HERE, 'games', g, `${d}-${arm}.md`);
  if (!fs.existsSync(md)) continue;
  (design[arm] ??= []).push(words(fs.readFileSync(md, 'utf8')));
  for (const st of STEPS) {
    const B = JSON.parse(execFileSync('node', [PIN + '/dev/rag3/v3-block.mjs', path.join(S, st + '.json'), '--json', '--cards', CARDS[arm]], { encoding: 'utf8', maxBuffer: 1e8 }));
    ((block[arm] ??= {})[st] ??= []).push(words(B.block)); ((cards[arm] ??= {})[st] ??= []).push(B.cards.length);
  }
}
const out = { note: 'mean words; block re-printed from the saved step inputs by ' + path.basename(PIN), block_words: {}, cards_in_block: {}, design_words: {} };
for (const arm of Object.keys(CARDS)) {
  out.block_words[arm] = Object.fromEntries(STEPS.map(s => [s, mean(block[arm][s])]));
  out.cards_in_block[arm] = Object.fromEntries(STEPS.map(s => [s, mean(cards[arm][s])]));
  out.design_words[arm] = { designs: design[arm].length, mean: mean(design[arm]) };
}
fs.writeFileSync(path.join(HERE, 'LENGTHS.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
