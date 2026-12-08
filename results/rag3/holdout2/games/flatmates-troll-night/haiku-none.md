## Options

### 1. Chapter Blade: The Ember Warden
- **Genre:** battle
- **Pitch:** A sword fight in chapters, each one a harder run of foes that builds to a single massive final boss the whole flat takes turns against.
- **Core loop:** Read the boss's telegraphed swings, parry or dodge, strike in the gap, and survive to the next chapter. One chapter per turn, and a death ends the round.
- **Why it fits:** Chapters plus one fixed boss is exactly what the pitch asks for, and sword combat suits a 3.5 by 4 metre lounge in Quest mixed reality. Hard, sweaty and dramatic matches the tension of a single fatal mistake.

### 2. Gauntlet of Hazards
- **Genre:** runner
- **Pitch:** Walk an ordered course of checkpoints dodging hazard circles that send you back, ending at a portal.
- **Core loop:** Move through checkpoints, avoid hazards, reach the portal faster than the others.
- **Why it fits:** Walking on a real floor in mixed reality works well and the hazards are punishing, but it has no swords, no chapters and no boss, so it misses the core of the pitch.

### 3. Crown of Squares
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 by 8 board where guards move on a beat.
- **Core loop:** Plan piece moves around guards that step in rhythm and solve each board before they catch you.
- **Why it fits:** It is hard and rewards sharp play, but it is a board puzzle rather than a sword fight, and it has no physical lounge element for the group.

Ruled out: runner (No sword combat, no chapter structure and no boss; checkpoints and hazards do not match the pitch.); tactics (Chess-piece boards on 6 by 8 grids are not a sword battle and do not use the lounge floor.); custom (The tool builds only runner, battle and tactics games, so a custom genre cannot be built here.)

## Pick

**Chapter Blade: The Ember Warden.** Battle is the only option with swords, chapters and one fixed final boss, which are the defining features in the pitch. Its one-death-ends-your-round rule and per-chapter turns fit the group's hard, dramatic, trash-talking style, and the per-player leaderboard can rank the flatmates for the washing-up forfeit.

Said to the creator: The design tool can build the sword battle with chapters and one final boss, and it supports taking turns, racing on individual copies with a leaderboard, or watching, so the lowest-ranked flatmate can be decided by the leaderboard. It cannot text the chore rota to the loser, since messaging is outside what this tool builds, so the rota will need to be shared another way. The 3.5 by 4 metre floor should be cleared before play to keep everyone safe during swings.

## Prototype decisions

# Chapter Blade: The Ember Warden - Prototype Decisions

1. **Look**
   - Mixed reality on Quest, lounge floor as the arena (about 3.5 x 4 m).
   - The Ember Warden: a towering armoured figure with glowing ember cracks in its plating, drawn large enough to dominate the room.
   - Telegraphs are shown by red-orange arcs that flare on the boss's shoulder or weapon arm before each swing, with a short audio sting.
   - Player sword has a faint trail so swings read clearly from across the room.

2. **Story beats**
   - Chapter 1: The Ember Warden wakes in a cinder hall. Five escalating foes stand between the player and the gate.
   - Chapter 2: Gate opens onto the warden's forge. Two heavier foes guard the way.
   - Chapter 3: The Warden itself rises. The final boss fight begins, with the whole flat taking turns as the same warden.
   - Ending: The warden's ember core cracks open, or the player falls and the round ends.

3. **The flow, with times**
   - 0:00 - 0:10: Title and tutorial prompt (one parry, one dodge, one strike).
   - 0:10 - 0:20: Chapter 1 intro card, foes spawn in sequence.
   - 0:20 - 2:00: Chapter 1 fight (five foes).
   - 2:00 - 2:15: Chapter transition, gate opens.
   - 2:15 - 4:00: Chapter 2 fight (two heavy foes).
   - 4:00 - 4:15: Boss intro.
   - 4:15 - 8:00: Boss fight, three phases with rising telegraph speed.
   - 8:00 - 8:20: Result screen and leaderboard entry.

4. **Rules the player reads**
   - Watch the red-orange arc. When it flares, dodge or parry.
   - Parry on the flash of the arc to stagger the boss.
   - Strike only in the recovery gap after a swing.
   - One death ends the chapter attempt for that turn.
   - Each flatmate plays their own copy; leaderboard ranks by furthest chapter and then time.

5. **Scoring**
   - Points for each foe defeated, parry bonus, and clean-chapter bonus.
   - Boss damage counts toward a phase score.
   - Leaderboard: furthest chapter reached, then total score, then time.

6. **What happens at the end**
   - Victory: warden's core breaks, victory card, score posted.
   - Defeat: round ends, leaderboard updates, lowest ranked player is flagged for the chore rota.

7. **Playtest questions**
   - Are telegraphs readable from 3 m away in the lounge lighting?
   - Does one death per turn feel fair or too punishing for the boss fight?
   - Is the boss phase length right for a single turn?
   - Do the parry windows feel forgiving enough for sweaty, dramatic play?
   - Does the chapter-by-chapter pacing keep spectators engaged while they wait?

Said to the creator: I've written the prototype plan for Chapter Blade: The Ember Warden as a battle-genre game: three chapters (five foes, then two heavy foes, then the boss) with a three-phase final fight, built for one player at a time on Quest mixed reality. The plan sets 8 units, 12 hazards, and an 8-minute turn limit. Each flatmate takes one chapter per turn, and the leaderboard ranks on furthest chapter, then score, then time. The ideal chore-rota text message isn't in this prototype, since the tool only builds the three genres and can't send texts.

## Build plan

1. **Scene setup:** Mixed reality on Quest, lounge floor as arena, calibrated to about 3.5 x 4 m.
2. **Boss model:** The Ember Warden, large armoured figure with glowing ember cracks in its plating, scaled to dominate the room.
3. **Telegraph system:** Red-orange arc flares on shoulder or weapon arm before each swing, paired with a short audio sting.
4. **Player sword:** Faint trail on swings so they read from across the room.
5. **Flow timing:** Title and tutorial 0:00-0:10; Chapter 1 intro 0:10-0:20; Chapter 1 fight 0:20-2:00 (five foes); transition 2:00-2:15; Chapter 2 fight 2:15-4:00 (two heavy foes); boss intro 4:00-4:15; boss fight 4:15-8:00; result 8:00-8:20.
6. **Chapter 1 foes:** Five escalating foes spawned in sequence.
7. **Chapter 2 foes:** Two heavier foes guarding the gate.
8. **Boss phases:** Three phases, telegraph speed rising each phase.
9. **Parry rule:** Parry on the flash of the arc to stagger the boss.
10. **Strike rule:** Strike only in the recovery gap after a swing.
11. **Death rule:** One death ends the chapter attempt for that turn.
12. **Scoring:** Points per foe defeated, parry bonus, clean-chapter bonus, boss damage counted toward phase score.
13. **Leaderboard:** Rank by furthest chapter, then total score, then time. Each flatmate plays their own copy.
14. **Victory end:** Warden core breaks, victory card shown, score posted.
15. **Defeat end:** Round ends, leaderboard updates, lowest ranked player flagged for chore rota.
16. **Time limits:** Turn limit and time limit both 480 s; one player at controls at a time.
17. **Playtest checks:** Telegraph readability at 3 m, fairness of one death per turn, boss phase length per turn, parry window forgiveness, spectator pacing.

Said to the creator: The build plan is ready: 17 numbered steps covering the Quest mixed reality lounge setup, the Ember Warden and its telegraphs, the timed chapter flow, the rules, scoring, leaderboard, and end states, plus the five playtest checks. Time and turn limits are both set to 480 seconds with one player at the controls.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":8,"hazards":12,"time_limit_s":480,"turn_limit_s":480,"players_at_once":1}
