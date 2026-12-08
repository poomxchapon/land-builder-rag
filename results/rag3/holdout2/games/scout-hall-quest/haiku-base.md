## Options

### 1. Chapter Road
- **Genre:** battle
- **Pitch:** Scouts fight through three chapters of grunts and shields in the hall, each chapter a short clear goal, ending in the crowned troll boss. One scout at the controls per six-minute turn, the rest cheer from the benches.
- **Core loop:** Move, swing the sword, clear enemies to finish each chapter's goal, then face the troll boss. Chapter goals mix clear and collect so the fight changes shape.
- **Why it fits:** Settles 'sword adventure' and 'fight across chapters' directly. Battle has no time limit, so a six-minute cutoff is applied by the session, and the boss is the fixed final troll the pitch asks for. Spectators cheering fits the fellowship feeling.

### 2. Ghost Road Walk
- **Genre:** runner
- **Pitch:** A walking route across the 5 by 5 m floor with six or so checkpoints, each labelled as a stage of the sword road, hazard circles that send the scout back, and a portal at the end where the troll's lair is revealed to the benches.
- **Core loop:** Walk to each checkpoint in order, avoid hazard circles, reach the portal before the six-minute cutoff.
- **Why it fits:** Settles 'walk across chapters' as a physical journey rather than a fight. It is a runner shape with a clock, so it differs from the battle option on genre, goal structure and time.

### 3. Troll Bridge Puzzle
- **Genre:** tactics
- **Pitch:** A chess-style sword-free puzzle where the scout's piece crosses boards toward the troll's bridge, with guards moving on a beat. Each board is the same for every scout so the hall can compare lines.
- **Core loop:** Plan a route for the player piece, capture targets in order, avoid guards, clear boards up to three hearts.
- **Why it fits:** Breaks the obvious assumption that the game must be a sword fight. It needs at least 3 by 3 m of floor, which the hall provides, and it has no time limit, so the six-minute cutoff is the only clock. It is here to test that assumption, not to be picked.

## Pick

**Chapter Road.** The creator's main wish is a sword adventure with a final troll and chapters, and battle is the only shape that delivers it. Battle has a fixed boss, chapters and melee on the floor, all inside engine limits. Pick the battle option.

Said to the creator: Each scout gets one attempt of about six minutes; the game stops at that point and the next scout picks up. Battle has no game time limit, so the six-minute cutoff comes from the session, not the engine. The troll boss takes at least about twelve seconds of clean hits to defeat, so it may not finish in one turn for every scout.

## Prototype decisions

## Chapter Road: prototype plan (battle, MR, 5 x 5 m hall floor)

**Players:** one scout at the controls per turn (about 360 s). Everyone else sits on the benches watching the wall screen and cheering.

**1. Look.** Standing in the scout hall, passthrough on. Fantasy stone-road look: grey stone tiles on the floor markers, torch-coloured edge glow, a crowned troll silhouette at the far edge. The crowd sits on the benches to the player's back and side, so the fight faces away from them. The wall screen shows the same view as the player for the cheering crowd.

**2. Story beats (chapter labels).**
- Chapter 1, "The Road Gate": grunts walk in from the edges. Goal: clear.
- Chapter 2, "The Shield Wall": grunts plus a shield. Goal: collect the three ember stones that drop from fallen foes.
- Chapter 3, "The Troll's Bridge": a beast charges in, with grunts. Goal: survive for 40 s while the enemies come.
- Boss: "The Crowned Troll". Intro line: "The road ends at the troll's bridge. Break the crown!" (Chapter 2 line foreshadows it: "Ember stones light the way to the troll.")

**3. Flow with times (target).**
- 0:00 title and opening line.
- 0:10 chapter 1, clear: 3 grunts.
- 0:50 chapter 2, collect: grunts and a shield.
- 1:40 chapter 3, survive: a beast and grunts, the beast only after chapter 1.
- 2:30 the boss arrives, then the fight.
- Victory or stop by about 305 s, then score. The last chapter and boss are planned to end well before the 360 s cutoff.

**4. Rules the player reads.**
- "Swing the right controller to attack. A fast swing hits harder."
- "Step out of the red rings."
- "Stand your ground: enemies walk to you."
- "Cheer your scout on!"

**5. Scoring.** Kills (grunt 50, shield 80, beast 400, boss 2000), 200 per cleared chapter, and a win bonus for speed and health left. The score is shown on the wall screen.

**6. What happens at the end.** Win: the troll falls, the victory line plays, the score posts, and the next scout takes over. Stopped by staff at 360 s: the player sees the current score on screen. The result counts for the leaderboard only if the boss fell before the stop. A stopped run without a boss kill is recorded as unfinished.

**7. Playtest questions.**
- Can a scout swing and step for six minutes without tiring their arm?
- Do the benches cheer at the right moments?
- Is the boss reached with enough time before the 360 s cutoff?
- Does the beast charge stay clear of the benches in the 5 x 5 m floor?

**Notes.** The boss has fixed behaviour (red rings, two grunts every few seconds, faster below half health). The name and intro are the only parts the design sets.

Said to the creator: This is a sword battle in three chapters ending at the fixed crowned troll boss, as you asked, with each scout taking one turn. The engine has no time limit for battle, so the plan ends the last chapter and the boss by about 305 s, and staff must stop play at 360 s. A stopped scout sees their score; their result counts only if the troll fell. Chapter 3 uses a beast, which fits the 5 x 5 m floor. Enemies come from the edges away from the benches, so swings face away from the crowd.

## Build plan

1. Genre: battle, MR, 5 x 5 m hall floor, one player at the controls, play mode together (take turns).
2. Session: the engine has no time limit. The operator stops each turn at 360 s. Plan the boss to fall by about 305 s.
3. Chapter 1, "The Road Gate", goal clear: 3 grunts walking in from the edges. No beast. Line: "Swing the right controller to attack. A fast swing hits harder."
4. Chapter 2, "The Shield Wall", goal collect 3 ember stones dropped by fallen foes: 2 grunts and 1 shield, 3 enemies total. Line: "Ember stones light the way to the troll." Shield is hit from the side: "Step around them, hit their side."
5. Chapter 3, "The Troll's Bridge", goal survive 40 s: 1 beast, 2 grunts, 3 enemies total. Beast charges only after chapter 1 is cleared. Line: "Watch the red ring, step out, strike."
6. Boss: "The Crowned Troll", fixed behaviour (red rings, 2 grunts every few seconds, faster below half health). Intro: "The road ends at the troll's bridge. Break the crown!"
7. Timeline targets: title 0:00; chapter 1 at 0:10; chapter 2 at 0:50; chapter 3 at 1:40; boss arrives at 2:30 (150 s) and is down at 150 + 12 s at the very earliest, expected well before 305 s.
8. Enemies walk at about 60 percent of PC speed. Keep each chapter at 6 or fewer enemies; none exceed 3.
9. Spawn all enemies and the boss on the side of the hall away from the benches. Put the crowd on the benches behind and beside the player. Mark a 1 m edge strip next to the benches as clear floor. Plan a wrist strap for the controller.
10. Victory: the troll falls, the victory line plays, score posts, the next scout takes over.
11. Stopped by staff at 360 s: the player sees the current score on the wall screen. Result counts for the leaderboard only if the boss fell before the stop. A stopped run without a boss kill is recorded as unfinished.
12. Scoring from the engine: kills (grunt 50, shield 80, beast 400, boss 2000), 200 per cleared chapter, win bonus for speed and health left.
13. Player rules shown on the wall: "Swing the right controller to attack. A fast swing hits harder." "Step out of the red rings." "Stand your ground: enemies walk to you." "Cheer your scout on!"
14. Playtest: check arm fatigue over 6 minutes, benches cheering at the right beats, boss reached with time before 360 s, and beast charge clear of the benches on the 5 x 5 m floor.

Said to the creator: This is a sword adventure in the scout hall: you fight three chapters of grunts and shields, then the crowned troll, with one scout at the controls per turn. The engine has no time limit for battle games, so the session operator must stop each turn at 360 s; the plan has the boss fall by about 305 s so a finished turn never needs stopping. A player stopped at 360 s sees the current score, and only a run where the boss fell counts for the leaderboard. Chapter 3 is kept to 3 enemies, well under the 6-enemy limit for a mixed reality floor, so the beast charge has room on the 5 x 5 m hall floor.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":3,"time_limit_s":null,"turn_limit_s":360,"players_at_once":1}

**Options:** Chose battle genre for sword adventure with chapters and final troll: [st-feel-fellowship-words]; Settled shared-journey feeling as spectator cheering from benches: [st-feel-fellowship-words]; Used indoor hall lighting preset choice left to later step, no conflict with theme: [un-default-lighting]; Battle chapters limited to grunt and shield in early chapters, boss fixed: battle engine limits; Six-minute session cutoff, one player at controls, 5 by 5 m floor: Facts of this brief; Tactics option kept only as an assumption-breaking test, not picked: [rv-options-list-more-than-you-keep]

**Prototype:** Battle game with three chapters and a fixed crowned troll boss: gn-battle-boss-fixed; Enemies walk in from the edges, the player stands and swings, no running: gn-battle-mr-no-running; MR room-scale: head is the hero, right controller is the sword, arena sized to the 5 x 5 m floor: gn-anchor-mr-sword-combat-to-the; Fellowship as a shared journey and spectator cheering, no team roles: st-feel-fellowship-words; Enemies spawn on the side away from the benches; audience behind the player: rv-battle-crowd-behind-the-player; Plan the ending before the 360 s stop; say what a stopped player sees and whether the result counts: rv-stopped-from-outside; Three chapters with a beast only in chapter 3, at most 6 enemies each: pt-flow-battle-3min; Beast allowed because the floor is 5 x 5 m (4 x 4 m or more): none; Chapter goals mix clear, collect and survive: none

**Build:** Stopped-from-outside ending: boss planned by about 305 s, stopped-player rule stated: rv-stopped-from-outside; Chapter 1 grunts only; beast introduced in chapter 3: cs-beast-chapter-1; Chapters capped at 3 enemies, under the MR 6-enemy cap: gn-battle-mr-six-cap; Boss name and intro set; fixed boss behaviour kept; chapter 2 line foreshadows the boss: gn-battle-boss-fixed; Enemies and boss spawn away from the benches; crowd behind and beside; edge strip and wrist strap: rv-battle-crowd-behind-the-player; Chapter progression: clear, collect, survive, with the beast after chapter 1: cs-vague-space-game; Chapter line style and shield side-hit teaching mirrors the example structure with new names: gn-battle-example-forest-kids; Boss reached at 150 s with the 12 s minimum fall time checked against the 305 s target: none; Engine limits: 3 chapters, enemy counts, beast not in chapter 1, 40 s survive goal within 10 to 90 s, 360 s operator stop: none
