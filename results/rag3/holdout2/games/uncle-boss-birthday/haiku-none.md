## Options

### 1. Dragon's Gauntlet Run
- **Genre:** runner
- **Pitch:** Arjun sprints through a sequence of castle courtyards, a forest and a bridge, dodging hazard circles that knock him back to the last checkpoint, until he reaches the portal where a big crowned king waits.
- **Core loop:** Move forward on keyboard, avoid spinning hazard circles, reach each checkpoint, then enter the portal to reach the crowned boss stage.
- **Why it fits:** Runner is simple to learn in seconds, so eight kids can take turns quickly, and the leaderboard lets them compare times against the same finish. It fits a 10-minute slot and works well with a crowd shouting.

### 2. Crown Knight Chapters
- **Genre:** battle
- **Pitch:** Arjun fights through three sword-combat chapters of smaller foes, then faces one fixed crowned boss at the end, a big man with a crown whom the kids can compare their results against.
- **Core loop:** Swing and block with the keyboard through chapters of enemies, then duel the same boss each run.
- **Why it fits:** Sword fighting matches Arjun's obsession directly and gives the heroic feel. The fixed boss makes results comparable, and it is non-bloody and silly enough for strict parents.

### 3. Crown Guard Chess Trial
- **Genre:** tactics
- **Pitch:** Players move chess-style pieces across 6 by 8 boards while guards step on a beat, reaching a final board where the crowned king waits.
- **Core loop:** Plan moves on the keyboard to avoid beat-driven guards and reach the goal square.
- **Why it fits:** Tactics is calm and puzzle-based, but it does not involve swords, and it suits thinking more than the excited crowd energy the party needs.

Ruled out: tactics (It has no swords and is slow and puzzle-driven, which doesn't match the heroic, crowd-friendly party energy wanted.); runner (It lacks the sword fighting Arjun is obsessed with, so it would miss the main appeal for him even though it is quick to play.)

## Pick

**Crown Knight Chapters.** Battle gives Arjun the sword fighting he loves, keeps the same fixed boss for every child to compare against, stays non-bloody and silly, and works for a crowd watching and shouting while taking turns.

Said to the creator: Battle is picked because it gives Arjun sword fighting and one fixed crowned boss everyone can compare against. The boss can be a big man with a crown, and Ravi's face can be added if you want. The game is keyboard-only, so controls will be kept simple, with about 10 minutes per child.

## Prototype decisions

# Crown Knight Chapters: Prototype Plan

1. **Look**
   - Keyboard-only sword battle, bright and cartoonish, no blood. Hits show sparks and a soft "clang" and the enemy wobbles and puffs into stars.
   - Arjun's knight is a small armored hero with a blue plume. Chapter enemies are silly foes: wooden-shield goblins, bouncing slime knights, and a stubby armored rabbit.
   - The boss is a big man with a golden crown and a cape, drawn in a playful style. If the team later wants a Ravi likeness, it stays optional; the default is the generic crowned figure.

2. **Story beats**
   - Chapter 1, The Gate: Arjun's knight marches to the castle and meets goblin guards who bounce off his shield.
   - Chapter 2, The Hedge Maze: slime knights and a rabbit squad block the path; the knight learns to block before striking.
   - Chapter 3, The Bridge: a final run of mixed foes, then the crowned boss appears on the bridge and shouts a silly challenge.
   - Ending: the boss falls over comically, crown rolls away, and the knight is cheered. No blood, no lasting harm.

3. **The flow with times**
   - 0:00-0:10 Title and one-line instruction screen ("Swing: Space. Block: Shift. Move: arrows.").
   - 0:10-1:30 Chapter 1, two goblin waves, about 90 seconds.
   - 1:30-3:00 Chapter 2, slime knights and rabbit squad, about 90 seconds.
   - 3:00-4:30 Chapter 3, mixed foes, about 90 seconds.
   - 4:30-6:30 Boss duel, fixed moveset, about two minutes.
   - 6:30-7:00 Victory or defeat screen with the result card and a "Next player" prompt.
   - Each turn is capped at 10 minutes, the party cap from the interview.

4. **The rules the player reads**
   - Arrows move, Space swings, Shift blocks. A block only works if held just before a hit lands.
   - Three hearts per chapter; losing all hearts sends the knight back to the start of that chapter.
   - The boss has a fixed pattern: a wind-up, a charge, and a crown-toss. Each pattern telegraphs with a yellow flash.

5. **Scoring**
   - Points for clean hits, perfect blocks, and foes defeated.
   - Time bonus for finishing the boss within 2 minutes of its first hit.
   - Score is shown on a leaderboard across all players so kids can compare against the same boss.

6. **What happens at the end**
   - Boss defeat plays the comic fall and crown roll. Victory card shows total score, time to boss kill, and hearts left.
   - If the 10-minute turn expires, the card shows the best boss damage dealt instead.

7. **Playtest questions**
   - Do kids understand the block timing from the first screen alone?
   - Does a 90-second chapter feel long enough for a 9-year-old and short enough for the party queue?
   - Is the boss's crown-toss readable enough that players can dodge it without the instructions?
   - Do the 10-minute turns fit comfortably with nine players, or do they need a shorter cap?

**Plan numbers:** 3 chapters of enemies plus 1 boss (4 units total), 3 hazard types (goblin shields, slime pools, the boss's crown-toss), turn limit 600 seconds per child, no overall time limit, 1 player at the controls at once.

Said to the creator: I've written a three-chapter prototype plan ending in one fixed crowned boss, with a 10-minute cap per child and no blood. Each turn is one player at the keyboard, and the boss result card is built for comparing scores across the party.

## Build plan

1. Scene: title and instruction screen showing "Swing: Space. Block: Shift. Move: arrows." (0:00-0:10).
2. Player knight: small armored hero with a blue plume, controlled by arrow keys (move), Space (swing), Shift (block; block only works if held just before a hit lands).
3. Player health: 3 hearts per chapter; losing all hearts resets the knight to the start of that chapter.
4. Chapter 1, The Gate (about 90 s): two goblin waves with wooden shields that bounce off the knight's shield.
5. Chapter 2, The Hedge Maze (about 90 s): slime knights and a stubby armored rabbit squad; teach blocking before striking.
6. Chapter 3, The Bridge (about 90 s): mixed foes from chapters 1 and 2.
7. Hazard 1: goblin shields (blocked or bounced, no damage when blocked on time).
8. Hazard 2: slime pools (damage on contact, knight slows while inside).
9. Hazard 3: boss crown-toss (telegraphed, dodgeable by movement).
10. Boss: one fixed big crowned man with golden crown and cape, same in every run. Duel lasts about 2 minutes (4:30-6:30).
11. Boss moveset (fixed): wind-up, charge, crown-toss; each attack telegraphed with a yellow flash before it lands.
12. Hit feedback: sparks, soft "clang" sound, enemy wobbles and puffs into stars. No blood, no gore.
13. Boss defeat: comic fall and crown rolls away; knight is cheered; no lasting harm.
14. Scoring: points for clean hits, perfect blocks, and foes defeated.
15. Time bonus: if boss is defeated within 120 s of its first hit.
16. Leaderboard: shared across all players, keyed to the same boss.
17. Result card (6:30-7:00): total score, time to boss kill, hearts left, plus a "Next player" prompt.
18. Turn cap: 600 seconds per child. If the timer expires, the result card shows best boss damage dealt instead of a kill time.
19. No overall time limit; one player at the controls at a time.
20. Playtest checks to add as in-tool notes: block timing understood from first screen alone; 90 s chapter length; crown-toss readability; whether 600 s turns fit nine players or need a shorter cap.

Said to the creator: The build plan is ready. It covers the keyboard controls, three 90-second chapters, the three hazards, the fixed crowned boss with its telegraphed moveset, scoring with a 2-minute boss time bonus, and a 600-second turn cap. The playtest questions are included as in-tool notes so you can check them with the kids at the party.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":3,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}
