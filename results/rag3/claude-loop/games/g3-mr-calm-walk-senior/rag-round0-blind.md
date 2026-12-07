# The Longan Garden

## Options

Battle is left out in one line: sword fighting on a real floor is wrong for an unsteady first-time player who asked for calm. That slot goes to a seated version.

| | A. The Longan Garden | B. The Jasmine Path | C. The Garden Window |
|---|---|---|---|
| Genre | runner, mixed reality | runner, mixed reality | runner, PC, seated |
| Pitch | A slow loop through four corners of her childhood garden | One straight path out to the swing, a rest, then the gate | The same garden on a screen, walked from a chair |
| Loop | visit 4 stops in order, no hazards | visit 3 stops in a line, rest at the last | the same stops with the keyboard |
| Why it suits her | the most garden for the floor; can be walked twice | fewest turns for unsteady feet | no balance risk at all; her daughter can sit beside her |

## Pick

**A, The Longan Garden**, with B's rest stop folded in. The creator asked for a walk, the floor allows four stops, and a loop lets her go round again if she wants.

## Prototype decisions

Usable floor: x from -0.9 to 0.9, z from -1.15 to 1.15. The sofa is on the -x side, the window on the +x side.

| # | Decision |
|---|---|
| 1 | 4 stops. The garden has five memories (longan trees, water jar, jasmine, chickens, swing); the floor allows 3 to 4, so the swing hangs from the longan tree and they share one stop |
| 2 | No hazards |
| 3 | No time limit (null) |
| 4 | No void floor, nothing sudden |
| 5 | Lighting preset: default (a lit living room in the afternoon) |
| 6 | No score, points or ranking in anything she reads |
| 7 | Stop 3 is the rest stop, placed on the sofa side so the real sofa is the seat. The label invites her to sit |
| 8 | Labels are invitations with arrival verbs |
| 9 | The story is on the intro card and in the order of the stops. The chickens are scenery beside the stop, they do not answer |
| 10 | Style: storybook low-poly, soft pastel, warm afternoon sun |
| 11 | The garden is a stylised one, not her real garden. Told to the creator |
| 12 | Home scenery only: trees, jar, flowers, swing. No temple objects |
| 13 | The daughter stands on the sofa side, half a step behind her mother's shoulder, and offers the rest at stop 3 |
| 14 | Legs of about 1.3 m between stops: two slow steps each |
| 15 | The portal is the garden gate. Reaching it ends the walk; she may start again |
| 16 | Key art: seen through a headset, the real living room visible, the floor a garden path, no text |

Stops (metres from the centre of the cleared floor):

| # | Position (x, z) | Distance from the one before | Scenery | Label |
|---|---|---|---|---|
| start | (0, -1.1) | | a wooden gate post | |
| 1 | (-0.6, -0.8) | 0.67 from the start | the clay water jar | "Visit the water jar" |
| 2 | (0.6, -0.2) | 1.34 | jasmine in flower | "Find the jasmine" |
| 3 | (-0.6, 0.4) | 1.34 | chickens under the eaves, the real sofa beside | "Rest with the chickens" |
| 4 | (0.5, 0.95) | 1.23 | the wooden swing under the longan tree | "Reach the swing" |
| gate | (0, 1.1) | 0.52 | the garden gate (portal) | |

Intro card: "This is the garden behind the old house. The longan trees are in fruit. Take your time."
Ending card: "The gate is open. Come back whenever you like."

Playtest questions:
1. Did she look down at her feet or at the garden?
2. Did she sit at stop 3 without being told?
3. Which stop did she talk about afterwards?
4. Did any turn make her reach for her daughter's arm?

## Build plan

1. Runner, mixed reality, floor 3 x 3.5 m, theme garden, lighting default, timeLimit null.
2. Four checkpoints at the positions above with the four labels, portal at (0, 1.1).
3. Hazards: none.
4. Scenery beside each stop, outside the 1.2 m lane: jar, jasmine bush, three chickens, swing on a longan tree. Two more longan trees at the window-side corners.
5. Intro and ending cards as written. Rules card, two lines: "Walk to each glowing stop." "There is no hurry."
6. Before she tries it: the daughter walks it once in the headset, checks that stop 3 is within reach of the sofa, and that the start is where her mother will be standing when the headset goes on.

## Notes (not part of the design)

Source file: g3-mr-calm-walk-senior/rag-round0.md

### Card behind each decision

- Options: gn-runner-calm-tour and cs-seniors-centre (a calm runner with no hazards and no clock), cs-solo-relaxation, sp-players-seniors (offer the PC version for anyone unsteady: option C), rv-seniors-rest-prompt (a rest stop with a story reason: option B). Leaving battle out and using two runner shapes: none, and it goes against the rule that three options are three genres.
- Pick: gn-runner-calm-tour, cs-too-many-checkpoints-small (a loop that can be walked twice).
- Prototype decisions 1: engine limits (3 to 4 on this floor), gn-runner-checkpoints-by-size, cs-too-many-checkpoints-small
- Prototype decisions 2: gn-runner-calm-tour, st-feel-submission-words
- Prototype decisions 3: the creator; cs-time-limit-range (null for relaxing games)
- Prototype decisions 4: sp-players-seniors (options step); un-default-constraints (interview step)
- Prototype decisions 5: sp-light-preset-by-venue, facts block (daylight, not night or neon)
- Prototype decisions 6: facts block (calm game)
- Prototype decisions 7: rv-seniors-rest-prompt (options step; it did not come back at prototype or build)
- Prototype decisions 8: st-label-safe-verbs, st-feel-submission-words
- Prototype decisions 9: cs-make-each-checkpoint-a-bedtime-story; cs-npc-dialogue-wish (it fired on the word "Quest", but this line of it is right)
- Prototype decisions 10: pt-style-storybook
- Prototype decisions 11: none
- Prototype decisions 12: cs-chiang-mai-market (its one usable line)
- Prototype decisions 13: rv-seniors-rest-prompt for the rest; where a helper stands on a floor this small: none
- Prototype decisions 14: engine limits (0.81 to 4 m); the choice of 1.3 m: none
- Prototype decisions 15: cs-seniors-centre (the arrival as the key moment)
- Prototype decisions 16: cs-key-art-ui-text

### What the blocks gave at each step

| Step | Cards | Used | Not useful here |
|---|---|---|---|
| interview (first message only) | 6 | un-missing-fact-floor-size, un-hidden-assumption-empty-floor, un-default-constraints, rv-seniors-rest-prompt, cs-seniors-centre | un-example-full-vague-brief |
| options | 9 | gn-runner-calm-tour, cs-seniors-centre, cs-solo-relaxation, sp-players-seniors, rv-seniors-rest-prompt, sp-light-preset-by-venue | cs-npc-dialogue-wish (fired on "Quest"), gn-anchor-mr-sword-combat-to-the (fired on "headset"), cs-chiang-mai-market |
| prototype | 9 | st-label-safe-verbs, st-feel-submission-words, pt-style-storybook, cs-make-each-checkpoint-a-bedtime-story, cs-key-art-ui-text, cs-seniors-centre | cs-npc-dialogue-wish as a rule, cs-chiang-mai-market, st-pitfall-label-promises-mechanic |
| build | 6 | cs-too-many-checkpoints-small, gn-runner-checkpoints-by-size, cs-time-limit-range | cs-npc-dialogue-wish, cs-chiang-mai-market; 7 rules were cut, among them cs-hazard-on-spawn and cs-route-crowded-corner |

### Header of the source file

Designed 7 Dec 2026 with RAG v3 at commit d735a4c, blocks from `dev/rag3/v3-block.mjs` (step files in `steps/`).
In scope: Quest mixed reality at home, one woman aged 72, first time in a headset, a little unsteady, 3 x 3.5 m of cleared floor, bright afternoon, no clock, nothing to win.
Each decision names the card that shaped it, or "none".
