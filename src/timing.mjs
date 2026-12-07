// Timing facts of a brief (review rounds 2 and 3). Three different things, kept apart:
//   match length   how long one whole game or visit lasts (session_minutes, "a five-minute match")
//   turn length    how long one player's go lasts ("60-second turns", "each player gets 45 seconds")
//   cutoff         can play end before the player finishes? yes / no / unknown
// A cutoff is an event that ENDS play (a time limit, a buzzer, a turn that ends on the clock, "at zero the doors lock").
// A stopwatch that only records, "no time limit" and a countdown that only STARTS play are not cutoffs.
// Order matters: what the creator ruled out is taken away first, then what only starts play, and only what is left can be a cutoff.
// Pure code, no model call and no Node imports.

const U = '(?:s|secs?|seconds?|mins?|minutes?)';
const WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, 'forty-five': 45, 'forty five': 45, forty: 40, fifty: 50, sixty: 60, ninety: 90, 'half a': .5 };
const NUM = '(?:\\d+(?:\\.\\d+)?|forty[- ]five|half a|' + Object.keys(WORDS).filter(w => !/[ -]/.test(w)).sort((a, b) => b.length - a.length).join('|') + ')';
const GO = '(?:turns?|rounds?|runs?|heats?|goes|attempts?|tries)';
const WHO = '(?:players?|person|kids?|child(?:ren)?|teams?|one|friends?|students?|guests?|visitors?|runners?|racers?|sides?|of (?:you|us|them))';
const SIGNAL = '(?:bell|buzzer|alarm|whistle|gong|horn|siren|music|song|tune)';
const re = (s, f = 'i') => new RegExp(s, f);

// 1. ruled out by the creator: no cutoff
const NEG = [
  re(`\\b(?:no|not any|without(?: a| any)?|never (?:a|any)|isn'?t (?:a|any)|there(?:'s| is| are) no|zero)\\s+(?:hard |fixed |strict |real |actual |final )?(?:time[- ]?limits?|timers?|count ?downs?|clocks?|cut-?offs?|deadlines?|time pressure|ticking clocks?|hurry|rush|schedule|time cap|${SIGNAL}s?)\\b`, 'gi'),
  /\b(?:untimed|not timed|isn'?t timed|aren'?t timed|never timed|open-?ended)\b/gi,
  /\b(?:at|in) (?:your|their|his|her|its|one'?s|our|my|each (?:player|person|child|kid|team)'?s|every(?:one|body)'?s) own (?:pace|time|speed)\b|\bown pace\b/gi,
  /\btake (?:your|their|all the|as much) time\b|\bas (?:long|much time) as (?:you|they|he|she|it|anyone|players?|everyone) (?:like|likes|want|wants|need|needs|wish|wishes|please|pleases)\b|\ball the time (?:you|they) (?:need|want)\b|\bhowever long it takes\b/gi,
  /\bstop-?watch(?:es)?\b|\bcounts? up(?:wards?)?\b|\b(?:timer|clock) (?:only |just |simply )?(?:records?|measures?|tracks?|shows?|counts? up)\b|\b(?:only|just) (?:records?|measures?|tracks?) (?:the |your |their |each )?(?:time|lap|laps|run)\b|\bkeeps? (?:recording|running|counting|going) (?:after|past)\b/gi,
  /\b(?:never|nothing|no one|nobody|doesn'?t|does not|won'?t|will not|don'?t|do not|can'?t|cannot) (?:ever )?(?:cuts?|ends?|stops?|kicks?|locks?|times?) (?:you|them|a run|the run|a player|players|anyone|play|the game|the round|it) ?(?:off|out|short)?\b/gi,
  // a negative subject with a timing verb: "nobody is cut off by a timer", "nothing interrupts a turn", "the match cannot expire"
  /\b(?:nobody|no one|none|nothing|never)\b[^.;!?]{0,40}\b(?:tim(?:es|ed|ing)\b|cut off\b|cuts? \w+ off\b|cut short\b|kicked out\b|interrupts?\b|expires?\b|runs? out\b|ends? early\b|on a schedule\b|(?:eye on|watch(?:es|ing)?|looks? at) the (?:time|clock)\b)/gi,
  /\bno (?:fixed|set|maximum|max) (?:duration|length|time)\b|\b(?:don'?t|doesn'?t|do not|does not) have a (?:length|duration|time limit)\b|\b(?:can'?t|cannot) (?:fail|lose) by being (?:slow|late)\b|\bhas no effect on when (?:play|the game|it) ends\b/gi,
  /\b(?:cannot|can'?t|can not|never|doesn'?t|does not|won'?t|will not) (?:expire|time out|run out|(?:stops?|ends?) (?:on its own|by itself|early))\b|\bonly (?:finishing|quitting|winning|losing)\b[^.;!?]{0,30}\bends? (?:it|the run|the game|play)\b/gi,
  // play that runs until something in the game happens, not until a clock: "keeps going until every runner has finished"
  re(`\\b(?:continues?|keeps? going|keep going|runs?|goes on|go on|lasts?|plays? on|carr(?:y|ies) on|fights? on) (?:\\w+ )?until (?!(?:the )?(?:time|timer|clock|count ?down|${SIGNAL}|\\d))[^.;!?]{3,60}`, 'gi'),
  /ไม่(?:มีการ)?จับเวลา|ไม่มี(?:การ)?(?:จำกัดเวลา|กำหนดเวลา|เวลาจำกัด|นับถอยหลัง|หมดเวลา|เส้นตาย)|ไม่จำกัดเวลา|ไม่ต้องรีบ|ไม่รีบ|ไม่มีเวลากดดัน|เล่นได้เรื่อย ?ๆ|นานแค่ไหนก็ได้|นานเท่าไ(?:ร|หร่)ก็ได้|จับเวลา(?:ไว้)?(?:เฉย ?ๆ|อย่างเดียว|เพื่อ(?:ดู|บันทึก|เทียบ)สถิติ)|แค่(?:จับ|บันทึก)เวลา|นาฬิกาจับเวลา/g,
  /ไม่มี(?:เสียง)?(?:ออด|กริ่ง|ระฆัง|นกหวีด|สัญญาณ)[^ ]{0,20}|จนกว่า(?!เวลา|เพลง|เสียง|นาฬิกา)[^ .]{2,40}/g,
];
// 2. a countdown or signal that only starts play: not a cutoff, and says nothing either way
const START = [
  /\b(?:[\w-]+ )?count ?down\b[^.;!?,]{0,25}\b(?:at the (?:start|beginning|outset)|kicks? off|to (?:start|begin|launch|set off))\b/gi,
  /นับถอยหลัง ?(?:3|สาม)[ ,-]*(?:2|สอง)[ ,-]*(?:1|หนึ่ง) ?(?:แล้ว)?(?:ปล่อย|เริ่ม|ออก|ไป|ลุย)/g,
  /\b(?:\d+[- ]second |short |quick |starting |start )?count ?down (?:that |which |to |before |until |then )?(?:starts?|begins?|kicks? off|launch(?:es)?|opens?|the start|go\b|kick-?off|the race|the lap|the run|the round|the match|the game|play)\b[^.;!?]{0,40}/gi,
  /\b(?:open|start|begin|kick off|launch)(?:s|ing)? (?:\w+ )?(?:with|on|after) (?:an? |the )?(?:[\w-]+ ){0,4}count ?down\b|\bready[- ,]+(?:set|steady)[- ,]+go(?: count ?down)?\b/gi,
  /\b(?:3|three)[\s,.-]+(?:2|two)[\s,.-]+(?:1|one)(?:[\s,.-]+go)?(?:[- ]count ?down)?\b|\bcount ?down,? (?:and )?then\b|\bafter (?:the )?(?:go|count ?down|whistle)\b|\bon (?:the )?(?:go|whistle)\b/gi,
  /นับถอยหลัง(?:ก่อน|เพื่อ)?(?:ปล่อยตัว|เริ่ม|ออกตัว)|นับ ?(?:3|สาม)[ ,-]*(?:2|สอง)[ ,-]*(?:1|หนึ่ง)|นับถอยหลัง ?(?:3|สาม)(?: ?วิ(?:นาที)?)? ?(?:แล้ว|ก่อน)?(?:เริ่ม|ออกตัว|ไป)/g,
];
// 3. what is left: events that end play
const END = [
  /\btime[- ]?limits?\b|\bdeadlines?\b|\bbuzzers?\b|\bcount ?downs?\b|\bcut-?offs?\b|\bticking clock\b|\bhourglass\b|\bsand ?timer\b|\bchess clock\b|\btime (?:forfeit|cap)\b|\bloses? on time\b/i,
  /\btime(?:'s| is)? (?:up|over)\b|\b(?:time|clock|timer|sand) runs? out\b|\b(?:run|runs|running|ran) out of time\b|\bout of time\b/i,
  /\b(?:timer|clock|time|count ?down|counter) (?:hits|reaches|gets to|runs (?:down )?to|drops to|is at|strikes) (?:zero|0)\b|\bat (?:zero|0:00|0)\b|\bwhen it (?:hits|reaches) zero\b/i,
  re(`\\bwhen (?:the )?(?:time|timer|clock|sand|candle|${SIGNAL}) (?:ends?|stops?|is up|is over|runs? out|finishes|burns? (?:out|down)|rings?|goes off|sounds?|blows?)\\b|\\b(?:until|till|before) (?:the )?(?:final |last )?(?:time|timer|clock|${SIGNAL})\\b|\\bon the (?:final|last) ${SIGNAL}\\b|\\bat the ${NUM}[- ]?${U} mark\\b|\\bcapped at\\b|\\b${NUM}[- ]?${U} per (?:question|task|puzzle|command|move|station|item)\\b`),
  re(`\\b(?:beat|against|race|racing) the (?:clock|timer)\\b|\\brace against (?:the )?(?:clock|time)\\b|\\btimed (?:turns?|rounds?|goes)\\b|\\b(?:signal|referee|${SIGNAL}) (?:forces|ends|stops|calls|cuts)\\b|\\bforced (?:handoff|hand-?over|swap|switch)\\b|\\b(?:orders?|tickets?|offers?|the match|the round|the run|the level) expires?\\b`),
  // a turn of fixed length
  re(`\\b${NUM}[- ]?${U}[- ]${GO}\\b|\\b${GO} (?:of|last(?:ing|s)?|is|are|takes?|runs? for|each last(?:s|ing)?) (?:only |just |exactly |about )?${NUM} ?${U}\\b|\\b${NUM}[- ]?${U} (?:per|each|a|every) (?:${GO}|${WHO})\\b`),
  re(`\\b(?:each|every) ${WHO} (?:gets?|has|have|is given|are given) (?:only |just |exactly |about )?${NUM}[- ]?${U}\\b|\\b(?:you|they|we|players?|teams?|kids|children|everyone|each (?:player|team)) (?:only |just |each )?(?:have|has|get|gets|got|are given|is given) (?:only |just |exactly |about )?${NUM}[- ]?${U} (?:to|before|until|each)\\b`),
  re(`\\b(?:only |just )?${NUM}[- ]?${U} to (?:reach|finish|escape|get|grab|find|clear|complete|solve|cross|collect|deliver|catch|make|leave|exit|save|rescue|scan|hit|win|do)\\b|\\b(?:within|inside|in under|in less than) ${NUM}[- ]?${U}\\b|\\bin ${NUM}[- ]?${U} or (?:less|you|they|it|the)\\b`),
  // a clock told through the fiction: "the lights go out after eight minutes", "after one minute the guard returns and you are caught"
  re(`\\b(?:ends?|closes?|locks?|shuts?|expires?|go(?:es)? out|burns? (?:out|down)|go(?:es)? dark|stops?|returns?|comes? (?:in|back)|collapses?|floods?|sinks?|leaves?|departs?)\\b (?:[\\w']+ ){0,3}(?:after|in|at|every) ${NUM}[- ]?${U}\\b|\\b(?:after|once) ${NUM}[- ]?${U}\\b[^.;!?]{0,60}\\b(?:ends?|is over|are out|is out|sent back|locks?|closes?|not counted|stops?|fails?|loses?|eliminated|kicked|caught|too late)\\b`),
  // being stopped while still playing: "whether or not you have finished", "no matter who is mid-throw", "anyone still running"
  /\b(?:finished|done|found|ready|solved|complete) or not\b|\bwhether [^.;!?]{0,40} or not\b|\b(?:whether or not|even if|even though|no matter (?:who|what|where|how))\b[^.;!?]{0,50}\b(?:finish(?:ed)?|done|mid-?\w+|still|scored|completed?|ready)\b|\b(?:anyone|everyone|whoever|players?|those|all|who) (?:who (?:is|are) |is |are )?still (?:running|inside|playing|walking|moving|standing|on the course|on the floor|in the maze|out there)\b/i,
  /หมดเวลา|เวลาหมด|ภายในเวลา|ภายใน ?\d+ ?(?:วิ(?:นาที)?|นาที)|จำกัดเวลา|นับถอยหลัง|ก่อนเวลา|ให้เวลา(?:คนละ|ทีมละ|ตาละ|รอบละ)? ?\d+ ?(?:วิ(?:นาที)?|นาที)|(?:ตา|คน|รอบ|ทีม)ละ ?\d+ ?(?:วิ(?:นาที)?|นาที)|\d+ ?(?:วิ(?:นาที)?|นาที)ต่อ(?:ตา|รอบ|คน|ทีม)|มีเวลา(?:แค่|เพียง)? ?\d+ ?(?:วิ(?:นาที)?|นาที)|เส้นตาย|เป็นศูนย์/,
  /ก่อน(?:เสียง)?(?:ออด|กริ่ง|ระฆัง|นกหวีด|เพลง)(?:ดัง|จบ|หยุด)?|(?:พอ|เมื่อ|ตอน)(?:เสียง)?(?:เพลง|ออด|กริ่ง|ระฆัง|นกหวีด)(?:หยุด|จบ|ดัง)|ยังไม่(?:เสร็จ|ถึง)(?:ก็)?(?:ต้อง|ถูก|จะ)/,
];
// the length of one go, when the creator gave it
const TURN = [
  re(`\\b(${NUM})[- ]?(${U})[- ]${GO}\\b`), re(`\\b${GO} (?:of|last(?:ing|s)?|is|are|takes?|runs? for|each last(?:s|ing)?) (?:only |just |exactly |about )?(${NUM}) ?(${U})\\b`),
  re(`\\b(${NUM})[- ]?(${U}) (?:per|each|a|every) (?:${GO}|${WHO})\\b`), re(`\\b(?:each|every) ${WHO} (?:gets?|has|have|is given|are given) (?:only |just |exactly |about )?(${NUM})[- ]?(${U})\\b`),
  /(?:ตา|คน|รอบ|ทีม)ละ ?(\d+) ?(วิ(?:นาที)?|นาที)/, /(\d+) ?(วิ(?:นาที)?|นาที)ต่อ(?:ตา|รอบ|คน|ทีม)/,
];
const secs = (n, u) => { const v = WORDS[String(n).toLowerCase().replace(/\s+/g, ' ')] ?? parseFloat(n); return Math.round(v * (/^(?:m|นาที)/i.test(u) ? 60 : 1)); };
const EXACT = /\bexact(?:ly)?\b|\bprecisely\b|\bsharp\b|\bon the dot\b|\bno more,? no less\b|พอดี|เป๊ะ/i;

/** the creator's own words: the brief, a note, and what they typed in the chat. Never the AI's option titles or pitches */
export const creatorText = q => { const b = q?.brief || {}; return [b.concept, b.constraints, b.players, b.group_size, q?.note, ...(q?.history || []).filter(x => x.who !== 'ai').map(x => x.text)].filter(Boolean).join(' . '); };

/** @returns { cutoff: 'yes' | 'no' | 'unknown', evidence: [the creator's words], turnS, exact } from free text */
export function timingOf(text = '') {
  let t = ' ' + String(text) + ' '; const neg = [], end = [];
  for (const r of NEG) t = t.replace(r, m => { neg.push(m.trim()); return ' ~ '; });
  for (const r of START) t = t.replace(r, ' ~ ');
  for (const r of END) { const m = t.match(r); if (m) end.push(m[0].trim()); }
  let turnS = null; for (const r of TURN) { const m = t.match(r); if (m) { turnS = secs(m[1], m[2]); break; } }
  // a cutoff stated anywhere wins over a stopwatch stated elsewhere ("a stopwatch shows your lap, and each turn ends at 60 seconds")
  return { cutoff: end.length ? 'yes' : neg.length ? 'no' : 'unknown', evidence: end.length ? end : neg, turnS, exact: EXACT.test(text) };
}

/** the timing of one design step. The build step trusts the approved plan first: a runner time limit or a hard turn cutoff. A plan
 * with neither still has a cutoff when the creator's own words state one (the turn clock lives outside the runner timer). */
export function timingFacts(q = {}) {
  const b = q.brief || {}, w = timingOf(creatorText(q)), p = q.prototype?.plan, turn = p && (p.turn_limit_s ?? p.turn_seconds);
  const out = { ...w, matchS: +b.session_minutes > 0 ? Math.round(+b.session_minutes * 60) : null, from: 'words' };
  // the creator's own answer, taken down by the interview with their words as evidence, overrules the word patterns
  if (b.turn_seconds > 0) out.turnS = +b.turn_seconds;
  if (b.cutoff === 'yes' || b.cutoff === 'no') Object.assign(out, { cutoff: b.cutoff, evidence: [b.cutoff_quote || `brief: cutoff ${b.cutoff}`], from: 'brief' });
  else if (b.turn_seconds > 0 && out.cutoff === 'unknown') Object.assign(out, { cutoff: 'yes', evidence: [`brief: turns of ${b.turn_seconds} s`], from: 'brief' });
  if (q.phase === 'build' && p && ('time_limit_s' in p || turn != null)) {
    if (p.time_limit_s != null) return { ...out, cutoff: 'yes', evidence: [`plan: time limit ${p.time_limit_s} s`], from: 'plan' };
    if (turn > 0) return { ...out, cutoff: 'yes', turnS: +turn, evidence: [`plan: turns end at ${turn} s`], from: 'plan' };
    return out.cutoff === 'yes' ? out : { ...out, cutoff: 'no', evidence: ['plan: no time limit and no turn cutoff'], from: 'plan' };
  }
  return out;
}
