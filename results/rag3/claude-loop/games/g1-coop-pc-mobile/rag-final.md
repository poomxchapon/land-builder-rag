# Two Keys

## Options

Three readings of "challenge" for two people, one per genre family.

| | A. Lantern & Blade | B. Two Keys | C. Tethered |
|---|---|---|---|
| Family | battle | tactics | runner |
| Challenge is | reflexes | planning together | timing and trust |
| Loop | one player exposes enemies, the other can only hurt exposed ones | both are pieces on a grid, both pick a move in secret each beat, both resolve at once | two climbers on one rope, one anchors while the other moves |
| Phone fit | weak | strong | medium |
| Online difficulty | high | low | highest |

## Pick

**B, Two Keys.** A phone player and a PC player are equal (tap or click a square), a slow connection does not hurt because moves are sent once per beat, and it is the smallest build.

## Prototype decisions

| # | Decision |
|---|---|
| 1 | Board of 6 x 8 squares per room |
| 2 | Two thieves on one board. Each beat both choose one move in secret (one square in any of 4 directions, or wait), then both moves resolve at the same moment |
| 3 | After the thieves move, every guard takes one step of a fixed patrol. A guard sees 3 squares in a straight line; tables block sight |
| 4 | No real-time pressure inside a beat: a beat resolves when both have locked in. So "beat" is a turn, not a clock |
| 5 | Objective: carry each stolen object back to its numbered pedestal, in order |
| 6 | A thief carries one object. Thieves on adjacent squares may pass it as part of the beat |
| 7 | Doors stay open only while a thief stands on their plate |
| 8 | Seen by a guard = one alarm. The pair shares 3 alarms per room; the third restarts the room |
| 9 | Winning: clearing all 5 rooms. Stars per room for beats used and alarms left. No clock cutoff |
| 10 | 5 rooms, about 2 to 3 minutes each |
| 11 | Each room raises one demand and holds the others |
| 12 | Guards per room 1, 1, 2, 2, 3 |
| 13 | Guard sight squares and the next pedestal are always lit, so a watcher can follow |
| 14 | One ping per player per beat (hold a square to mark it). No text chat |
| 15 | Story on an intro card and one line per room; the number of objects in the story equals the pedestals on the boards (12) |
| 16 | Look: night museum, moonlight blue floor, brass objects, amber guard sight |
| 17 | Controls: click a square on PC, tap a square on a phone, then Lock in |

Rooms:

| Room | Raises | Guards | Objects | New thing | Line |
|---|---|---|---|---|---|
| 1 The Coat Hall | moving at the same time | 1 | 2 | none | "Two shadows, one step at a time." |
| 2 The Clock Room | holding a door for each other | 1 | 2 | plates and doors | "One of you holds the door. Decide who." |
| 3 The Long Gallery | guard pressure | 2 | 2 | crossing patrols | "They turn when you least want them to." |
| 4 The Glass Room | planning a hand-off | 2 | 3 | passing, 3 tables | "Pass it on. Do not drop the moon." |
| 5 The Owner's Study | all of it | 3 | 3 | the owner wakes after 3 alarms in total | "Put the last one back. Then vanish." |

Playtest questions:
1. In room 1, did both players understand that moves resolve at once without being told twice?
2. Did one player end up telling the other what to do every beat?
3. Where did the first alarm happen, and did they laugh or blame?
4. Did the phone player ever mis-tap a square?

## Build plan

1. Rules on one screen first: rooms 1 and 2 as a hot-seat page, both moves entered on one device. Test the simultaneous move on two people before any networking.
2. One web client for both devices (canvas, portrait layout on a phone, landscape on PC).
3. A room server that collects two moves per beat, resolves them and sends the result to both. Join by a 4-letter room code.
4. Rooms 3 to 5, then art and sound.
5. Test on a real phone on mobile data against a PC.

Risks: one player directing the other (decision 2 does not prevent it on a voice call); 12 minutes may be too short for 5 rooms; touch accuracy on a 6 x 8 grid on a small phone.

## Notes (not part of the design)

Source file: g1-coop-pc-mobile/rag-final-v1.md

### Card behind each decision

- Options: th-mda-pairs-that-work (challenge with expression suits tactics: several valid lines), th-social-is-a-separate-decision (a well-tuned solo challenge is not social by itself, so every option has a common task). The dependency mechanics, phone fit and online difficulty: none.
- Pick: none for the pick itself; th-mda-pairs-that-work supports tactics for challenge with expression.
- Prototype decisions 1: gn-build-tactics-around-ordered-captures-and (borrowed size, not a rule here)
- Prototype decisions 2: none
- Prototype decisions 3: gn-build-tactics-around-ordered-captures-and (never end on an attacked square; tables block lines)
- Prototype decisions 4: none (the engine's 1.5 to 3.5 s guard beat does not fit a phone on a call)
- Prototype decisions 5: gn-build-tactics-around-ordered-captures-and (ordered captures)
- Prototype decisions 6: none
- Prototype decisions 7: none
- Prototype decisions 8: none
- Prototype decisions 9: none; un-reconcile-speed-and-teamwork says to ask the creator, and that answer is still open
- Prototype decisions 10: none for the count (session is assumed)
- Prototype decisions 11: pt-grade-challenge-axes-apart
- Prototype decisions 12: gn-tactics-guard-ramp (borrowed ramp, at most 2 in room 1)
- Prototype decisions 13: gn-turn-taking-tactics-time-trial
- Prototype decisions 14: none
- Prototype decisions 15: st-example-tactics (story total matches the boards), gn-build-tactics-around-ordered-captures-and (a line per board)
- Prototype decisions 16: none (cs-key-art-ui-text was cut from the block)
- Prototype decisions 17: none; marked not covered (rv-platform-not-a-target)

### Brief

| Slot | Value | From |
|---|---|---|
| Platform | PC and phone, cross-play | creator |
| Play mode | Online co-op, two players in different places, real time | creator |
| Feelings | Challenge, fellowship, fantasy and story | creator |
| Players | Two adult friends who play games | assumed, none |
| Session | About 12 minutes | assumed, none |
| Talking | Their own voice call | rv-wish-play-together (no voice chat) |
| Scope | Not buildable in the engines; design steps used as a method | rv-platform-not-a-target, rv-wish-play-together |

### What the blocks gave at each step

| Step | Cards | Used | Engine-only (not usable here) |
|---|---|---|---|
| interview (with brief.outside) | 6 | rv-wish-play-together, rv-platform-not-a-target | th-mda-fellowship; un-word-realistic fired on "real time" |
| options (with brief.outside) | 9 | th-mda-pairs-that-work, th-social-is-a-separate-decision | st-feel-fellowship-words, cs-pc-fantasy-story, gn-runner-race-vs-together, cs-pc-gamers |
| prototype | 9 | pt-grade-challenge-axes-apart, gn-build-tactics-around-ordered-captures-and, gn-turn-taking-tactics-time-trial, st-example-tactics | cs-inventory-wish and pt-rev-impossible-ask (fired on the title "Two Keys" in the creator's message), st-feel-fellowship-words, cs-pc-fantasy-story |
| build | 6 | gn-tactics-guard-ramp (as a borrowed ramp) | cs-time-limit-range, cs-inventory-wish, cs-pc-fantasy-story |

### After the review loop (3 rounds, proposed closed 7 Dec 2026)

Re-run on the app at 9664086 with the creator's decision recorded as "method" (`steps/prototype-method.json`, `steps/build-method.json`). No decision above changed. What changed is what the block says about itself:

- It now opens by saying the game is outside the engines and nothing is checked for buildability; engine cards are labelled "engine example", not RULE; the engine limits section is left out.
- "Go with Two Keys." and "in real time" no longer fire rules about collecting items or realistic art.
- The interview question quotes the creator's own two sentences.

Still not right in this mode:
- The facts block keeps engine statements ("only a walking course can have a time limit") under "facts that no card may change".
- "One play lasts 720 s (the creator's number)": the 12 minutes are the designer's assumption, not the creator's.
- st-feel-fellowship-words still takes a rule slot on the word "together", although the creator kept the co-op wish.

Open for the creator: his own pick among options A, B and C, and whether winning means only clearing the rooms or also a clock or stars.

### Header of the source file

Designed 7 Dec 2026 with RAG v3 at commit d735a4c, blocks from `dev/rag3/v3-block.mjs` (step files in `steps/`).
Mode: custom game, the knowledge base used as a method. The brief is outside the engines (phone, real-time co-op).
**Option B was picked by the designer because the creator was asleep. The creator's own pick is still open.**

Each decision names the card that shaped it, or "none" when it is the designer's own judgment.
