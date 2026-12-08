## Options

### 1. The Troll Road
- **Genre:** runner
- **Pitch:** A campfire legend walked on the real hall floor. Scouts carry the quest through ordered checkpoints, dodge the troll's danger circles and finally reach the portal that ends the tale.
- **Core loop:** Walk to the next checkpoint, read where the hazard circles are, pick a safe line, and go back if caught. The next scout takes over at each turn while the benches call out warnings and cheer.
- **Why it fits:** It is the one kind described as playable in Quest mixed reality on a real floor. It suits turn taking and a watching crowd. It has no sword fighting or troll battle; the troll lives in the story and the danger.

### 2. The Troll of the Long Night
- **Genre:** battle
- **Pitch:** A sword adventure in chapters, passed from scout to scout, ending against the tool's one fixed boss.
- **Core loop:** Fight through a chapter, and hand over to the next scout when it is won or the player is beaten.
- **Why it fits:** It is closest to your pitch. However, it is not confirmed to run in mixed reality in your hall, and the fixed boss may not be a troll.

### 3. The Council of the Troll
- **Genre:** tactics
- **Pitch:** Scouts guide a chess piece past guards that move on a beat, with the troll legend told between boards.
- **Core loop:** Watch the guards' pattern, plan with advice from the benches, move, and pass to the next scout.
- **Why it fits:** It gives the strongest group discussion, but it has no sword or walking and is not confirmed for mixed reality.

Ruled out: custom (A new sword game with your own troll in mixed reality is outside what this tool builds.)

## Pick

**The Troll Road.** You have one Quest, a cleared 5 by 5 metre floor and an audience, and the walking game is the only option stated to work that way. This trades away the sword fight, so please agree to that before we build. If swords matter more than playing in the hall, choose the battle and first check which device it runs on.

Said to the creator: Important: I can't offer your sword fight in the hall as pitched. Only the walking game is described as working in Quest mixed reality, and it has no swords or boss fight. The battle has one fixed boss, which may not be a troll.

Timing: 18 turns of about six minutes is 108 minutes before headset swaps. Plan for about two and a half hours or shorter turns, and expect to need charging breaks. I have not confirmed that the game can be built with 18 chapters or turns of that length.

Before the day: ask the headset owner and each scout's parents for permission, and check Meta's current age and account rules, especially for the 10 to 12 year olds. Test the cast to the wall in the hall. Have an adult spotter, keep benches well back from the square, make it walking only, and wipe the headset between players.

## Prototype decisions

# The Troll Road: prototype decisions

## 1. Look
- The real hall stays visible. The road is laid over the cleared 5 by 5 metre square.
- Checkpoints are campfire-coloured markers, numbered 1 to 18. Only the next one is lit.
- Danger circles are flat, bright and clearly edged. In the story they are the troll's footprints.
- The portal is the way home and ends the legend.
- The cast on the wall is the audience's view. Check that circles and numbers can be read from the benches.

## 2. Story beats
A leader or scout reads these aloud.
- Start: "A troll has taken the road home. The troop must cross it, one scout at a time."
- Checkpoints 1 to 6, The Dark Wood: "The first footprints. Tread carefully."
- Checkpoints 7 to 12, The Broken Bridge: "The troll has been here, and not long ago."
- Checkpoints 13 to 18, The Troll's Door: "He is close. Stay together."
- Portal: "The road is ours again. Tell this one at the next campfire."

There is no sword fight and no troll to battle. The troll is in the story and the footprints.

## 3. Flow and times
- Setup, about 15 minutes: clear the square and a margin around it, put the benches outside the margin, set up the headset and cast, and have an adult walk the road once.
- Briefing, 3 minutes: read the rules and agree the order of 18 scouts.
- Turns: one chapter per scout, which is one leg of the road ending at the next checkpoint. Six minutes is the most a turn can last, kept by a leader. A leg will probably take well under that, often under a minute.
- Headset swap, about 1 minute: the next scout starts from the last checkpoint reached.
- Whole game: expected 30 to 45 minutes. If all 18 turns ran to six minutes it would be 108 minutes plus swaps.
- Ending, 3 minutes: the 18th scout reaches checkpoint 18 and walks into the portal.

## 4. Rules the player reads
1. Walk to the lit checkpoint. Never run or jump.
2. Stay out of the troll's footprints. Step in one and you go back to your last checkpoint.
3. Reach your checkpoint, then stop and hand over the headset.
4. The benches may call warnings and cheer. They stay seated.
5. If a leader says "Freeze", stand still.

## 5. Scoring
- One score for the whole troop: how many times the troll sent them back. Fewer makes a better legend.
- No individual ranking. A leader keeps the tally on paper.
- A turn that reaches six minutes passes to the next scout, who carries on with the same leg.

## 6. What happens at the end
The last scout enters the portal while everyone counts down. A leader reads the closing line and the troop's tally, then awards the camping badge. The badge does not depend on the score.

## 7. Playtest questions
- Can the next scout carry on from the last checkpoint after a headset swap, including if the headset sleeps?
- Do 12 circles fit in 5 by 5 metres with a safe path that is wide enough for a 10 year old and a 14 year old?
- How long does one leg really take? Is it long enough to feel like a chapter?
- Can the benches read the cast well enough to give useful warnings?
- Does the headset fit the smallest and largest scouts, and can it be wiped and refitted in about a minute?
- Has the lending parent checked the headset's age rules and set up access for each age group?
- Do the scouts miss the sword fight, or does the story carry it?

Said to the creator: I planned The Troll Road with 18 checkpoints, one for each scout, 12 troll footprints to avoid and a shared troop tally. It has no sword fighting or troll battle. Each chapter is a short walk, probably well under your six minutes, so I treated six minutes as the most a turn can last. Before the day, test that progress survives a headset swap and ask the lending parent to check the headset's age settings.

## Build plan

# The Troll Road: build plan

1. **Game type and play area.** Genre "runner", Quest mixed reality, passthrough on, one player at a time. Play square is 5.0 x 5.0 m. Coordinates are (x, y) in metres from one corner. Keep a clear margin of about 1 m outside the square, with benches beyond it.
2. **Start point.** (0.5, 0.5).
3. **Checkpoints.** 18, in strict order, each with a 0.2 m trigger radius. The road snakes across four rows.
   - 1 to 4: (1.5, 0.5), (2.5, 0.5), (3.5, 0.5), (4.5, 0.5)
   - 5 to 9: (4.5, 1.8), (3.5, 1.8), (2.5, 1.8), (1.5, 1.8), (0.5, 1.8)
   - 10 to 14: (0.5, 3.2), (1.5, 3.2), (2.5, 3.2), (3.5, 3.2), (4.5, 3.2)
   - 15 to 18: (4.5, 4.5), (3.5, 4.5), (2.5, 4.5), (1.5, 4.5)
4. **Portal.** (0.5, 4.5), radius 0.3 m. It opens only after checkpoint 18, and the 18th checkpoint's scout walks straight on into it.
5. **Danger circles.** 12, static, radius 0.2 m. Each sits 0.15 m to one side of its leg, so the player curves round it. Leg N ends at checkpoint N.
   - Dark Wood, legs 2, 3, 4, 6: (2.0, 0.35), (3.0, 0.35), (4.0, 0.35), (4.0, 1.65)
   - Broken Bridge, legs 7, 8, 11, 12: (3.0, 1.95), (2.0, 1.65), (1.0, 3.05), (2.0, 3.35)
   - Troll's Door, legs 13, 14, 17, 18: (3.0, 3.05), (4.0, 3.35), (3.0, 4.65), (2.0, 4.65)
   - Legs 1, 5, 9, 10, 15 and 16 have no circle.
6. **Look.** Campfire-orange numbered markers, with only the next one lit. Circles are flat, bright, hard-edged troll footprints. The portal is the way home. Numbers and circle edges must read on the wall cast from the benches.
7. **Getting caught.** Entering a circle adds 1 to the troop's count and sends the player back: they walk to their last checkpoint (the start point if none). Circles do not count again until they reach it. Show a clear "Go back" cue with sound.
8. **Detection.** Check what position the tool tests. If it is the headset's position, not the feet, say so in the briefing: "keep your head and body clear of the footprints".
9. **Turns.** One leg per turn. On reaching the checkpoint, show "Stop. Hand over the headset" and keep the next marker unlit until the next scout is ready. There is no game time limit. A leader keeps the 360 s turn limit; a timed-out leg passes to the next scout, and the order loops round until checkpoint 18 is reached.
10. **Resume.** Progress must survive a headset swap and sleep, restarting from the last checkpoint with the road in the same place on the floor. Test this first. If the road shifts, realign it before the next turn.
11. **Story text.**
    - Start: "A troll has taken the road home. The troop must cross it, one scout at a time."
    - Leg 1: "The Dark Wood. The first footprints. Tread carefully."
    - Leg 7: "The Broken Bridge. The troll has been here, and not long ago."
    - Leg 13: "The Troll's Door. He is close. Stay together."
    - Portal: "The road is ours again. Tell this one at the next campfire."
12. **Rules screen.** Walk to the lit checkpoint, never run or jump. Stay out of the troll's footprints or go back. Reach your checkpoint, stop and hand over. Benches may call and cheer but stay seated. If a leader says "Freeze", stand still.
13. **Score and ending.** One troop count of times sent back, with a paper tally as backup and no individual ranking. The portal shows the closing line and the count. The badge does not depend on the score.
14. **Playtest before the night.** An adult walks all 18 legs and times them. Check that each circle can be passed comfortably, the cast is readable, resume works and the headset can be wiped and refitted in about 60 s. The lending parent checks the headset's age rules and account setup for ages 10 to 14.

Said to the creator: The build plan is ready, with a position for all 18 checkpoints and 12 footprints inside your 5 by 5 metre square. Each leg is only about 1 to 1.3 metres, so a turn will likely take seconds rather than six minutes, and six of the legs have no footprint. The whole game may well finish sooner than the 30 to 45 minutes expected, with much of that time spent swapping the headset. Time a walk-through before the night, and test first that the road stays in place after a headset swap.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":18,"hazards":12,"time_limit_s":null,"turn_limit_s":360,"players_at_once":1}
