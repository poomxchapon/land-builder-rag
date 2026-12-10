## Options

### 1. Big Dave and the Six Bells
- **Genre:** custom
- **Pitch:** Six weekly chapters of real-time sword fighting. Big Dave, a tired gravedigger with a good blade, silences one bell a week to reach the necromancer Mother Mould. One member fights while nine act as his War Council, and the sword passes on several times a night.
- **Core loop:** Each chapter has ten short duels or skirmishes, about 20 minutes in all with retries. Before each one, the Council reads a lore clue about the foe and agrees a plan. The named fighter then dodges, blocks and strikes on the keyboard against slow, readable attacks. A death is marked against that fighter's name and the same fight restarts. The next fight goes to the next member.
- **Why it fits:** Settles 'together': everyone plans, one swings, and all ten share the goal. Everyone present gets turns, so the pint bet on who dies least can include them all. Strategy players can win through the clues even with rusty hands. Goal: clear duels in order. Time: no cutoff.

### 2. Big Dave Holds the Night
- **Genre:** custom
- **Pitch:** Each week Big Dave defends a different village landmark until dawn. One member fights for the whole chapter, and what the club saves decides who stands with him against the necromancer in week six.
- **Core loop:** Between waves the Council votes where to spend scarce help: a barricade, a lantern or a villager. The week's fighter then holds off the dead in real time. Deaths cost part of the landmark and are tallied by name.
- **Why it fits:** Settles 'build up': the final fight is shaped by five weeks of saved allies. It keeps one fighter per chapter. Goal: defend. Time: each wave lasts a set time. With six chapters, only six of the ten would get the sword.

### 3. Big Dave's Last Argument
- **Genre:** custom
- **Pitch:** Sword fighting as a turn-based duel of wits, with no reflexes at all. Big Dave and each foe commit to moves, and the club reads the tells to outguess them.
- **Core loop:** The foe shows a hint, the table debates, and the seated member picks a stance and a strike. Both reveal at once. A bad read costs health, and a death is tallied to whoever made the final pick.
- **Why it fits:** Tests the assumption that 'sword fighting' means action. Settles it as reading an opponent, which suits a board game club. Goal: win duels by deduction. Time: untimed turns.

## Pick

**Big Dave and the Six Bells.** It keeps real sword fighting, the six-week climb and the shared win, while giving all ten something to do each evening. It also makes the pint bet fairer than one fighter per chapter would, because more than six people get measured.

Said to the creator: I changed one thing: instead of one fighter per chapter, the sword passes on after each of ten short fights. Six chapters would give only six of your ten a turn, and this way everyone present can be in the pint bet, while the other nine plan each fight with the fighter.

The game's goal stays shared: beat the necromancer together. The death tally is a side bet only, shown as deaths per fight taken so a missed Tuesday does not win it. Saving that tally and your progress between weeks is still open, as nothing here has been checked for buildability.

## Prototype decisions

# Big Dave and the Six Bells: prototype decisions

Custom game, outside the tool's engines. Nothing here is checked for buildability. Each decision says who made it and whether a card covered it.

## 1. Look
- Dark fantasy with dry humour, grim and not gory. Beaten foes crumble to soil and buttons, with no blood. (Creator. No card.)
- Palette: peat black, moss green, bone white and candle amber. Amber is kept for attack warnings and bell metal. (Designer. No card.)
- Side-on view of one small arena, with large figures and large text for a room watching a TV. Readability on the pub TV is **open**. (Designer. No card.)
- Key art prompt: "Side view of a tired gravedigger with a fine sword facing a lantern-carrying skeleton in a muddy churchyard, a huge cracked bell behind, amber light, dark fantasy with a comic touch, no text, logos or interface." (Designer. Card cs-key-art-ui-text.)

## 2. Story beats
Big Dave dug every grave in the parish. Mother Mould keeps asking the occupants to get up, and he takes that personally. Six bells keep them awake. (Option and designer. Card st-voice-adults.)

| Week | Chapter | New demand | Council clue is about |
|---|---|---|---|
| 1 | The Lychgate Bell | Dodge, then strike | Which side a foe swings from |
| 2 | The Ferry Bell | Block and counter | Which blows can be blocked and which must be dodged |
| 3 | The Chapel Bell | Get round a guarded front | Where each guard is open |
| 4 | The Mill Bell | Close in on foes that throw from range | Which thrower to reach first |
| 5 | The Manor Bell | Two foes at once, one of which charges | The order to take them |
| 6 | The Mould Bell | Combine all five | What the earlier lore revealed about her |

- Each week has 10 fights, and fight 10 is that bell's keeper. (Option and designer. Card gn-battle-enemy-roles, as an example.)
- Each silenced bell yields one line about Mother Mould. The five lines are the clues to her three phases, so the last week is earned. (Designer. No card.)
- Week 6 is 7 fights, then her 3 phases. Each phase counts as one fight with its own fighter, and a death restarts only that phase. (Designer. No card.)

## 3. Flow for one evening, about 20 minutes
| Part | Time |
|---|---|
| Recap, who is here, fighting order | 60 s |
| 10 fights, each about 30 s of Council and 75 s of fighting with retries | 1050 s |
| Bell falls, lore line, death tally | 90 s |
| **Total** | **1200 s** |

- This is a planning length. No clock ends a fight or the evening. (Brief. No card.)
- The Council clue stays on screen until the fighter presses start. (Designer. No card.)
- A fighter keeps the sword until the fight is won, then it passes on. (Option. No card.)
- After 3 deaths in one fight, foe wind-ups get longer. Deaths still count. (Designer. No card.)
- Attacks are slow, with a clear wind-up and a flash on a successful hit. (Option. Card gn-make-enemy-roles-readable-through-behavior.)
- Keys: arrows to move, Space to dodge, Z to strike, X to block. (Designer. No card.)
- Progress and tally are saved after every fight. (Designer. No card.)

## 4. Rules the players read
1. Read the clue. Argue. Agree a plan.
2. The named fighter takes the keyboard. Everyone else may advise or heckle.
3. Arrows move, Space dodges, Z strikes, X blocks.
4. Die and your name gets a mark. The same fight starts again.
5. After three deaths in a fight, the foe slows its wind-up.
6. Win and the sword passes on.
7. Ten fights silence a bell.

## 5. Scoring and the pint bet
- There are no points. The shared goal is beating Mother Mould. (Creator. No card.)
- The tally shows each member's deaths, fights taken and deaths per fight, for the night and for the campaign. (Designer. No card.)
- The bet goes to the lowest deaths per fight, so missing a week or taking an extra turn does not decide it. Equal figures share the pints. (Designer. No card.)
- To be in the campaign bet, a member needs at least 3 fights. (Designer. No card.)
- The starting name moves along each week so one person is not always facing the keeper. With fewer than 10 present, the order loops. (Designer. No card.)

## 6. What happens at the end
- Each week: the bell cracks, Big Dave complains about his back, the new lore line appears, then the tally. (Designer. Card st-voice-adults.)
- Week 6: the last bell stops, the dead lie down, and Big Dave has to fill in all the holes. The campaign tally names who died least. (Designer. No card.)
- If an evening is cut short, the next one resumes at the same fight. (Designer. No card.)

## 7. Playtest questions
1. Does a rusty player clear a week 1 fight within 3 deaths?
2. Does a full week fit in 15 to 20 minutes?
3. Does the clue change what the fighter does, or is it ignored?
4. Can the back of the room read the clue and see the wind-ups on the TV? (**open**)
5. Is passing one keyboard around quick and comfortable? (**open**)
6. Do members think the death tally is fair, given that some fights are harder?
7. Can the Council use the five lore lines against Mother Mould without being told how?

Said to the creator: This game is outside what the tool can build, so treat it as a design on paper: nothing in it has been checked for buildability. The game itself names no winner, since you are all out to beat Mother Mould, but it keeps a death tally for the pint bet, ranked by deaths per fight so that absences and extra turns don't decide it.

## Build plan

# Big Dave and the Six Bells: build plan

Custom game, outside the tool's engines. Nothing here is checked for buildability. All numbers are starting values to playtest.

1. **Platform and screen.** PC game, one keyboard. Fixed side-on camera on one arena, 16 units wide and 4 deep, with no scrolling. Figures are at least 25% of screen height and clue text at least 5% of screen height. Output to the pub TV and legibility from the back of the room are **open**. Passing one keyboard around, including cable length and seating, is **open**. Include a text size option (100%, 125%, 150%) and a 5% safe margin.

2. **Look.** Peat black, moss green, bone white and candle amber. Amber is only for attack warnings and bell metal. Beaten foes crumble to soil and buttons, with no blood. Key art: "Side view of a tired gravedigger with a fine sword facing a lantern-carrying skeleton in a muddy churchyard, a huge cracked bell behind, amber light, dark fantasy with a comic touch, no text, logos or interface."

3. **Controls.** Left and right arrows move along the arena. Up and down arrows step nearer or further. Space dodges, Z strikes, X blocks (hold). Enter starts a fight from the clue screen. Esc pauses.

4. **Big Dave.** 3 health, refilled for every fight and boss phase. Speed 4 units/s. Strike: reach 1.5, 1 damage, 0.45 s between strikes. Dodge: 2.5 units in the held direction, safe for 0.4 s, passes through foes, 0.8 s cooldown. Block: stops blockable blows from the front. A blocked blow leaves the foe open for 1.2 s, and a strike then does 2 damage.

5. **Warnings.** Every attack has a wind-up pose, an amber mark and a sound. A bar on the weapon means it can be blocked. A ring or strip on the ground means dodge. Shape carries the meaning, not colour alone. Hits flash and knock back 0.5 units. Only the charger moves in sudden bursts.

6. **Foes** (health / speed / wind-up / recovery; every hit takes 1 health from Dave).
   - Digger (D): 3 / 1.5 / 1.2 s / 1.5 s. Sweeps the near or far half.
   - Ferryman (F): 4 / 1.5 / 1.1 s / 1.4 s. Mixes blockable oar thrusts with ground slams.
   - Pallbearer (P): 4 / 1.2 / 1.2 s / 1.5 s. Coffin lid stops front hits. Turning takes 1.0 s.
   - Miller's Lobber (L): 2 / 2.0 / 1.3 s / 1.8 s. Keeps 6 units away and throws at a ground ring. Stops retreating at the arena edge.
   - Hound (H): 4 / 1.5, charging at 5 / 1.3 s / 2.0 s. Charges along a marked strip.
   - Keepers: 10 health, using that week's foe attacks in a fixed, learnable pattern of 3.

7. **Fights by week.** Letters are the foes above. A plus sign means together, and "then" means one after another.

| Fight | W1 Lychgate | W2 Ferry | W3 Chapel | W4 Mill | W5 Manor | W6 Mould |
|---|---|---|---|---|---|---|
| 1 | D | F | P | L | D+H | D+H |
| 2 | D | F | P | L | F+H | F+L |
| 3 | D then D | D then F | D then P | D then L | P+H | P+H |
| 4 | D, faster sweep (1.0 s) | F | P then F | L then L | L+H | P+L |
| 5 | D then D | F then F | P then D | F then L | D+H | F+H |
| 6 | D, double sweep | F, delayed slam | P, shield shove | L+L | F+H | L+H |
| 7 | D then D then D | F then D then F | P then P | P+L | P+H | P+H, then F+L |
| 8 | D, feint then sweep | F then F then F | P, turns in 0.8 s | L+L then F | L+H | Phase 1 |
| 9 | D+D | F+D | P+D | L+L+P | P+H then L+H | Phase 2 |
| 10 | The Sexton's Echo | The Toll Ferryman | The Deaf Curate | The Floury Widow | Lord Gristle and hound | Phase 3 |

8. **Council clues.** Every fight and phase has one clue of at most 20 words. It stays on screen with a picture of the foes until Enter is pressed. It must change what the fighter does. Examples: W1 "He was left-handed in life. The first swing takes the near side." W2 "Wood on iron holds. Nobody has ever blocked the river." W3 "The lid guards his front. He is slow to turn." W4 "The one furthest back throws first." W5 "The hound rests after it runs. Its master does not." Write all clues to match the real attack patterns.

9. **Lore lines**, one per bell, saved in a Lore Book that can be opened from any clue screen.
   - W1: "Mould favours her left. Her spade always starts near."
   - W2: "Iron turns her spade. Nothing turns her rot."
   - W3: "While she sings, she never looks behind."
   - W4: "Her candles do the throwing. Snuff the furthest first."
   - W5: "When her hound has run, she must kneel to call it."

10. **Mother Mould.** Each phase is one fight with its own fighter, and a death restarts only that phase. The phase clue names no lore line, so the Council has to choose.
    - Phase 1, the Spade (uses W1 and W2): 10 health. Near sweep, far sweep, then rot ring. Block the spade, dodge the rot.
    - Phase 2, the Choir (uses W3 and W4): 8 health. Front is warded while she sings. 2 candles throw rings, each with 1 health. Snuff them and get behind her.
    - Phase 3, the Hound (uses W5): 10 health, hound cannot be killed. She takes damage only while kneeling, 2.5 s after each charge. Her spade and rot continue between charges.

11. **Turns and deaths.** One named member fights and the others advise. A death adds a mark to that name and restarts the same fight within 3 s, with no need to reread the clue. The fighter keeps the sword until winning. After 3 deaths in one fight or phase, all foe wind-ups there are 35% longer. This resets for the next fight. Deaths still count.

12. **Order.** At the start, tick who is present from a list of members (10 or more names allowed). The order loops if fewer than 10 are there. The starting name moves along by one each week.

13. **Evening length.** Plan for 1200 s: 60 s setup, 10 fights at about 105 s each (30 s Council, 75 s fighting with retries), then 90 s for the bell, lore and tally. No clock ends anything.

14. **Tally and pint bet.** Show deaths, fights taken and deaths per fight (2 decimals) for the night and the campaign. A fight counts as taken once the member starts it. Lowest deaths per fight wins the pints, and equal figures share. The campaign bet needs at least 3 fights taken. There are no points.

15. **Endings.** Each week the bell cracks, Big Dave complains about his back, the lore line appears, then the tally. After week 6 the dead lie down, Dave has to fill in all the holes, and the campaign tally names who died least.

16. **Intro card.** "Big Dave dug every grave in the parish. Mother Mould keeps asking the occupants to get up. He takes that personally."

17. **Rules screen.**
    1. Read the clue. Argue. Agree a plan.
    2. The named fighter takes the keyboard. Everyone else may advise or heckle.
    3. Arrows move, Space dodges, Z strikes, hold X to block, Enter starts.
    4. Die and your name gets a mark. The same fight starts again.
    5. After three deaths in a fight, foes wind up more slowly.
    6. Win and the sword passes on.
    7. Ten fights silence a bell.
    8. Fewest deaths per fight wins the pint bet. Campaign bet: at least 3 fights.

18. **Saving.** Save after every death and every win. A cut-short evening resumes at the same fight with the next present member. Offer an undo for a wrongly chosen name before the fight starts.

19. **Build order and playtest.** Build week 1 with the clue screen, turn order, tally and save first. Check these before building weeks 2 to 6: a rusty player wins a fight within 3 deaths; the week takes 15 to 20 minutes; the clue changes what the fighter does; the TV is readable (**open**); passing the keyboard is quick (**open**); the tally feels fair. Later, check that the Council can apply the lore lines unprompted.

Said to the creator: - The pint bet goes to the lowest deaths per fight, not the fewest total deaths, so missing a week doesn't decide it. You need at least 3 fights to be in the campaign bet. The game itself has no winner: you all beat Mother Mould together.
- This is a custom game, so nothing in the plan has been checked for buildability. TV readability and passing one keyboard around are still open, so test both in the pub with week 1.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":10,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":10}

**Options:** Genre is custom for all three options, with a Council that the fighter relies on: none; Three shapes that differ in goal, way of playing and time, with one that drops real-time action: rv-options-list-more-than-you-keep; All ten take part at once: one on the keyboard, nine planning (limit: play mode together): none; About 20 minutes per chapter, with no clock that ends play (limit: attempt length): none; Per-name death tally as a side bet, with a shared win (limit: creator's winner rule): none; Sword passes on after each fight instead of each chapter: none; Big Dave has a clear role as a gravedigger with a blade: th-mda-fantasy; Grim and wry tone, with lore kept to short lines: st-voice-adults; Six chapters that escalate to the necromancer: gn-escalate-chapters-before-the-boss; Slow, readable attacks for rusty action players: none; Saving progress and the tally across weeks is left open: none

**Prototype:** Key art describes one moment of play with no text or interface: cs-key-art-ui-text; Grim, witty tone with short lines and an ironic ending: st-voice-adults; Each week asks a different combat question: gn-battle-enemy-roles; Slow attacks with visible wind-ups and hit flashes: gn-make-enemy-roles-readable-through-behavior; Palette, side-on view and TV readability: none; Five lore lines feed the three phases of the final fight: none; Evening flow of about 1200 s with no cutoff: none; Same fighter retries, and wind-ups lengthen after 3 deaths: none; Keyboard controls: none; Pint bet ranked by deaths per fight, with shared ties and a 3 fight minimum: none; Starting name moves along each week and progress is saved: none

**Build:** PC and keyboard, with TV output and keyboard passing marked open: none; Palette, no gore and key art prompt: none; Warning shapes, wind-ups, hit flash, knockback and sudden bursts only for the charger: gn-make-enemy-roles-readable-through-behavior; Separate health, speed, wind-up and recovery for each foe: gn-make-enemy-roles-readable-through-behavior; Controls, depth stepping and Big Dave's combat numbers: none; Six weekly chapters, each adding a new demand, ending in the boss: none; Fight compositions and keeper names: none; Short, wry clues, lore lines and intro card in plain language: st-voice-adults; Mother Mould's three phases built from the five lore lines: none; About 1200 s per evening with no clock cutoff: limit: one attempt lasts about 1200 s; One fighter with the others advising, all 10 working together: limit: play mode together, 10 playing; Death tally and pint bet by deaths per fight, shared win against the necromancer: limit: creator's winner rule; Longer wind-ups after 3 deaths, turn order, saving and playtest order: none
