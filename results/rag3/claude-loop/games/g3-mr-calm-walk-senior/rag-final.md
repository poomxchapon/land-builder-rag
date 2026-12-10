# The Longan Path

## Options

Shapes listed: a straight three-stop walk; a four-stop loop; an out-and-back walk; a seated PC version; a slow tactics board on the floor.
Ruled out: battle (a calm walk for an unsteady first-time player; and on a 3 m floor the fighting area is tight). Tactics on this floor: left out by the designer because guards on a beat are pressure; whether a 6 x 8 board fits a 1.8 x 2.3 m usable floor is not stated anywhere.

| | A. The Longan Path | B. The Longan Garden | C. The Garden Window |
|---|---|---|---|
| Genre | runner, mixed reality | runner, mixed reality | runner, PC, seated |
| Route | 3 stops in one straight line, one turn at the end | 4 stops in a zigzag, three sharp turns | the same stops with the keyboard |
| Settles "calm" as | few steps, no turning | the most to look at | no standing at all |
| Risk | less to see | turns for unsteady feet | not a walk |

## Pick

**A, The Longan Path.**

## Prototype decisions

Usable floor: x from -0.9 to 0.9, z from -1.15 to 1.15. Sofa on the -x side, window on the +x side.

| # | Decision |
|---|---|
| 1 | 3 stops, the fewest the floor allows, in one straight line along x = 0.3 |
| 2 | The five memories go into three stops: the water jar; jasmine with the chickens under it; the swing under the longan tree |
| 3 | One turn in the whole walk: a quarter turn left at the swing, toward the gate and the sofa |
| 4 | The gate (portal) is on the sofa side, so the walk ends two steps from a real seat |
| 5 | Stop 2 is also a rest stop by its label; the daughter offers her arm there |
| 6 | The daughter walks on the sofa side at about x = -0.6, beside and just behind her mother, outside the 1.2 m lane, and steps back before the final turn so she is never between her mother and the gate |
| 7 | The daughter tries the helper's path in the room first |
| 8 | No hazards, no time limit, no void floor, nothing sudden |
| 9 | Large high-contrast labels |
| 10 | No score, points or ranking in anything she reads |
| 11 | Lighting preset default |
| 12 | Labels are invitations with arrival verbs |
| 13 | Story on the intro card and in the order of the stops |
| 14 | Style: storybook low-poly, soft pastel, warm afternoon sun |
| 15 | Home scenery only, no temple objects |
| 16 | A stylised garden, not her real one. Told to the creator |
| 17 | The walk begins with 15 to 20 seconds of standing still: she sees the real room, then the garden appears around her, and only then the first stop lights up |

Stops (metres from the centre of the cleared floor):

| # | Position (x, z) | Distance from the one before | Scenery | Label |
|---|---|---|---|---|
| start | (0.3, -1.1) | | a gate post | |
| 1 | (0.3, -0.6) | 0.50 from the start | the clay water jar | "Visit the water jar" |
| 2 | (0.3, 0.25) | 0.85 | jasmine in flower, chickens beneath | "Rest by the jasmine" |
| 3 | (0.3, 1.1) | 0.85 | the wooden swing under the longan tree | "Reach the swing" |
| gate | (-0.5, 1.1) | 0.80 | the garden gate (portal), the real sofa beyond it | |

Intro card: "This is the garden behind the old house. The longan trees are in fruit. Take your time."
Ending card: "The gate is open. Sit down. Come back whenever you like."

Playtest questions:
1. Did she look at her feet or at the garden, and did she walk more slowly in the second half than the first?
2. Did the single turn at the swing make her reach for her daughter's arm?
3. Was three stops enough, or did she ask what else was there?
4. Did she sit at the end without being told, and on a scale of 1 to 5 how calm did she feel afterwards compared with before?

## Build plan

1. Runner, mixed reality, floor 3 x 3.5 m, theme garden, lighting default, timeLimit null.
2. Three checkpoints and the portal at the positions above.
3. Hazards: none.
4. Scenery beside each stop on the window side, outside the lane; two more longan trees in the window-side corners. Nothing on the sofa side, where the daughter walks.
5. Intro, ending and a two-line rules card: "Walk to each glowing stop." "There is no hurry."
6. Before her first try the daughter walks both the route and her own path once.

## Notes (not part of the design)

Source file: g3-mr-calm-walk-senior/rag-round1.md

### Card behind each decision

- Options: rv-unsteady-fewer-turns, rv-options-list-more-than-you-keep, gn-runner-calm-tour, cs-seniors-centre, cs-solo-relaxation, sp-players-seniors (the seated alternative), rv-seniors-rest-prompt.
- Pick: rv-unsteady-fewer-turns. Option B is kept on the page as the richer walk with its risk named, for the creator to choose.
- Prototype decisions 1: engine limits (3 to 4); rv-unsteady-fewer-turns
- Prototype decisions 2: rv-unsteady-fewer-turns (put the richness into each stop)
- Prototype decisions 3: rv-unsteady-fewer-turns (count the turns)
- Prototype decisions 4: rv-seniors-rest-prompt (a real seat by the rest stop)
- Prototype decisions 5: rv-seniors-rest-prompt
- Prototype decisions 6: sp-helper-is-a-spotter-outside-the-route
- Prototype decisions 7: sp-helper-is-a-spotter-outside-the-route
- Prototype decisions 8: gn-runner-calm-tour, sp-players-seniors, facts block
- Prototype decisions 9: sp-players-seniors
- Prototype decisions 10: facts block (calm game)
- Prototype decisions 11: facts block (daylight)
- Prototype decisions 12: st-feel-submission-words; the label-verb cards were cut this round, kept from round 0
- Prototype decisions 13: cs-make-each-checkpoint-a-bedtime-story
- Prototype decisions 14: pt-style-storybook
- Prototype decisions 15: cs-chiang-mai-market (one line)
- Prototype decisions 16: none
- Prototype decisions 17: none (no card for a first time in a headset arrived)

### What changed in the blocks

- Three cards for older or unsteady players now arrive as rules at options, prototype and build: rv-seniors-rest-prompt, sp-players-seniors and the new rv-unsteady-fewer-turns.
- sp-helper-is-a-spotter-outside-the-route (from Meta's safety guide) arrives at prototype.
- rv-options-list-more-than-you-keep arrives at options, and gn-battle-mr-space-min arrives there marked "if the game is a battle".
- "Quest headset" no longer fires the rule about talking characters or the one about sword combat.
- The facts block says there is no time limit and that five minutes is about how long one visit lasts.
- The limits cap the spacing at 2.92 m, the floor's diagonal.

### What changed in the design

**The route.** Round 0 picked a four-stop zigzag with three sharp turns. rv-unsteady-fewer-turns says a turn is the risky moment for an unsteady walker and that fewer gentle turns beat more stops. Round 1 picks a straight line of three stops with one turn, at the very end, toward the sofa.

**The helper** now has a stated place: on the sofa side, beside and just behind her mother, outside the walking lane.

### Decisions that changed from round 0

| Round 0 | Round 1 | Why |
|---|---|---|
| 4 stops, zigzag, 3 sharp turns | 3 stops, straight line, 1 turn at the end | rv-unsteady-fewer-turns |
| Rest on the sofa at stop 3, mid-route | Rest prompt at stop 2, sofa at the gate | rv-seniors-rest-prompt with the new route |
| Daughter "on the sofa side, half a step behind", no source | Stated path outside the lane, tried first | sp-helper-is-a-spotter-outside-the-route |
| Battle left out against the three-genres rule | Battle ruled out with a reason, allowed | rv-options-list-more-than-you-keep, gn-battle-mr-space-min |

### Header of the source file

Re-designed 8 Dec 2026 on the pinned copy, RAG v3 at b2fe915 (step files `steps/*-r1.json`). Same brief as round 0, with the new brief fields filled (one attempt, "about", said by the creator; seniors, unsteady, first time in a headset; beginner).
Each decision names the card that shaped it, or "none".

### Closing note

Closed after 4 rounds (8 Dec 2026). The re-run on 43e4153 changed no decision: the first-time card, the helper card and the fewer-turns card now all arrive at prototype, and the hazard rule no longer fires on the words 'No hazards'. The 15 to 20 seconds of standing still at the start (decision 17) and two playtest questions were added in round 3 from pt-flow-mr-first-time and pu-measure-calm.
