// Review round 5: the three conflict cases ChatGPT reported.  node eval/timing/round5-cases.mjs
import { timingFacts } from '../../src/timing.mjs'; import { factState } from '../../src/rag3.mjs';
const rule = { id: 'rv-race-not-finished', platform: ['mr', 'pc'], genre: ['runner'], phase: ['prototype', 'build'], priority: 2, cutoff: true }, opt = { genre: 'runner', title: 'Option A', pitch: 'a game' };
export const R5 = {
  changed_mind: { phase: 'build', option: opt, brief: { platform: 'pc', concept: 'No time limit for the parkour run.', cutoff: 'no', cutoff_quote: 'No time limit for the parkour run', session_minutes: 5 },
    history: [{ who: 'creator', text: 'No time limit for the parkour run.' }, { who: 'ai', text: 'Noted.' }, { who: 'creator', text: 'I changed my mind. Each turn lasts 45 seconds and the horn ends the run.' }], prototype: { plan: { time_limit_s: null, turn_limit_s: 45 } } },
  changed_back: { phase: 'build', option: opt, brief: { platform: 'pc', concept: 'Each turn lasts 45 seconds and the horn ends the run.', cutoff: 'yes', cutoff_quote: 'Each turn lasts 45 seconds and the horn ends the run', session_minutes: 5 },
    history: [{ who: 'creator', text: 'Each turn lasts 45 seconds and the horn ends the run.' }, { who: 'creator', text: 'Actually, scrap that. No time limit, everyone finishes their run.' }], prototype: { plan: { time_limit_s: null, turn_limit_s: null } } },
  planning_target: { phase: 'prototype', option: opt, brief: { platform: 'pc', concept: '40-second turns is just our planning target. At that mark play continues, and each player may finish at their own pace.', cutoff: 'no', cutoff_quote: '40-second turns', session_minutes: 5 } },
  planning_target_paired: { phase: 'prototype', option: opt, brief: { platform: 'pc', concept: 'The turn ends at 40 seconds even mid-run.', cutoff: 'yes', cutoff_quote: 'The turn ends at 40 seconds even mid-run', session_minutes: 5 } },
  disputed_buzzer: { phase: 'build', option: opt, brief: { platform: 'pc', concept: 'Players can still finish after the buzzer. The buzzer ends their run even if they are still playing.', session_minutes: 5 }, prototype: { plan: { time_limit_s: null, turn_limit_s: 45 } } },
};
export const WANT = { changed_mind: 'yes', changed_back: 'no', planning_target: 'no or unknown', planning_target_paired: 'yes', disputed_buzzer: 'unknown' };
if (process.argv[1]?.endsWith('round5-cases.mjs')) for (const [k, q] of Object.entries(R5)) { const T = timingFacts(q), S = factState(rule, q); console.log(k, '| want', WANT[k], '| timing', T.cutoff, T.from, JSON.stringify(T.evidence), '| conflict:', T.conflict || '-', '| rule', S.state, S.why || '', (S.ask || []).join(',')); }
