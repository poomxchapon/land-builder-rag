// Review round 4: the cases ChatGPT reported, each with a paired variant.  node eval/timing/round4-cases.mjs
import { timingOf, timingFacts } from '../../src/timing.mjs'; import { briefErrors } from '../../src/space.mjs';
export const CASES = [
  ['bonus', 'Deliver pastries along a rooftop route. Within 25 seconds you earn a gold ribbon. After that you can still make every delivery and finish.', 'no'],
  ['bonus, paired', 'Deliver pastries along a rooftop route. You must finish within 25 seconds, or the run is over.', 'yes'],
  ['scenery', 'The aquarium lights go out after four minutes for atmosphere. Guests can continue feeding fish and finish afterward.', 'no'],
  ['scenery, paired', 'The aquarium lights go out after four minutes and the visit ends there, even if fish are still hungry.', 'yes'],
  ['withdrawn', 'A deadline was in the first draft and we removed it. Players finish once they reach the lighthouse.', 'no'],
  ['withdrawn, paired', 'There was no deadline in the first draft and we added one: players must reach the lighthouse before the deadline.', 'yes'],
  ['stopwatch + battery', 'A stopwatch displays progress. The forklift battery drains on a fixed sixty-second cycle. When its indicator turns grey, the driver is immediately disqualified and the controls are disabled.', 'yes'],
  ['stopwatch only', 'A stopwatch displays progress. The forklift battery indicator is only decoration and the driver is never disqualified.', 'no'],
  ['until the tide', 'The expedition keeps going until the tide rises at dawn and sweeps the riders off the trail. That ends their run even if they are miles from the hut.', 'yes'],
  ['until the hut', 'The expedition keeps going until you reach the hut, however long it takes.', 'no'],
];
if (process.argv[1]?.endsWith('round4-cases.mjs')) {
  for (const [n, t, want] of CASES) { const r = timingOf(t); console.log(r.cutoff === want ? 'ok  ' : 'FAIL', n, '->', r.cutoff, 'want', want, JSON.stringify(r.evidence)); }
  const b = { platform: 'pc', concept: 'Our stage clock is just for lap stats. There is no time limit; everyone finishes their lap.', session_minutes: 5 };
  console.log('F3a', JSON.stringify(timingFacts({ phase: 'prototype', brief: { ...b, cutoff: 'yes', cutoff_quote: 'There is no time limit', turn_seconds: 60 } })));
  console.log('F3b', JSON.stringify(timingFacts({ phase: 'build', brief: { ...b, cutoff: 'no', cutoff_quote: 'There is no time limit' }, prototype: { plan: { time_limit_s: null, turn_limit_s: 60 } } })));
  const m = { platform: 'pc', concept: 'a match of exactly five minutes, take turns, each turn lasts 60 seconds', session_minutes: 5 };
  for (const s of [60, 90, 330]) console.log('F4 turn_limit_s', s, briefErrors(m, { time_limit_s: null, turn_limit_s: s }).length, 'errors');
}
