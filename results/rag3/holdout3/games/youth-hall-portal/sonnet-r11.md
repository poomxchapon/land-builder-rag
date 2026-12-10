## Options

### 1. Light to Light
- **Genre:** runner
- **Pitch:** A young person walks the hall alone from lamp to lamp. Six glowing checkpoints, each labelled with a short line to think about, cross the floor in a gentle zigzag. Soft shadow circles lie between them and send the walker back a little if stepped in. The last leg ends at a bright doorway portal facing the projector and the group.
- **Core loop:** Walk to the next light, read its label, steer around the shadow circles, reach the doorway. There is no clock and no ranking, so people can pause and look.
- **Why it fits:** It is the journey from light to light you described, and it is peaceful. It settles 'shadows' as soft hazard circles that cost a short walk back, never a fail. It settles 'journey' as an ordered walk with the story carried by the checkpoint labels. Solo turns suit 15 young people watching on the projector, and the doorway gets the applause.

### 2. Guided by the Group
- **Genre:** runner
- **Pitch:** The same light-to-light walk, but the watchers are the guides. One walker crosses a longer 8-checkpoint route with shadow circles placed so the audience, standing along one wall, can see gaps the walker cannot. The group calls out where to step. The route ends at the doorway portal next to the audience.
- **Core loop:** Walk to each light while friends call directions around the shadows. Each checkpoint label is a question the whole group can answer together afterwards.
- **Why it fits:** It settles 'move from light to light' as a shared effort, not a solo test, which matches a church group that talks together afterwards. It differs from the first option in route shape (longer, with more turns) and in how others take part (they actively help). It stays calm, with no time pressure.

### 3. The Queen Crosses the Dark
- **Genre:** tactics
- **Pitch:** A floor board of 6 x 8 squares becomes a map from darkness to light. The player is a queen who must reach each lit square in order while slow shadow guards drift on a beat. Three boards get a little harder each time, and the group calls hints from the side.
- **Core loop:** Think about a move, step to the square, reach each target in order, and avoid the guards. The group discusses the best line together.
- **Why it fits:** This option breaks the assumption that the journey is a long walk, and tests whether the thought-provoking part works better as a puzzle. It settles 'avoid shadows' as guards that must be outwitted, not dodged. It is not the pick, because a walk across the whole hall to a doorway is the creator's main picture. Hits add time and the board ranks by time, which pulls against 'no winners'.

Ruled out: battle (A sword fight against enemies and a boss is not the peaceful, thoughtful mood the creator asked for, and it needs a winner and a score.)

## Pick

**Light to Light.** It keeps the creator's main picture: a walk across the hall from light to light, past shadows, to a bright doorway, with calm solo turns that fit four minutes each and an audience that applauds at the end.

Said to the creator: 1) The game cannot have music, voice or conversation: the story lives on a short intro card and the checkpoint labels, so write the lines you want to talk about afterwards as labels. 2) The walk itself takes under a minute on this floor, so the rest of the four minutes is reading labels and looking around, and the game will still record points and a finish for each person even though you want no winners: you can simply ignore the scores and applaud everyone who reaches the doorway.

## Prototype decisions

1. **Look.** Mixed reality in the real hall with the stacked chairs left alone. Only the floor changes, to a dim warm dusk. Six lamp-like glowing checkpoints, soft dark circles for shadows, and a bright doorway portal at the end, placed to face the projector and the group. Peaceful, no scary shapes.

2. **Route (metres from centre, all inside the floor limits).** Stops: 1 (-4.0,-2.5), 2 (-2.4,1.5), 3 (-0.6,-2.0), 4 (1.2,2.0), 5 (2.6,-2.0), 6 (3.6,2.0), portal (4.0,-2.5). Legs are 4.3, 3.9, 4.4, 4.2, 4.1 and 4.5 m, about 25 m in total. Shadows (radius 0.6 m) at (-1.5,-0.25), (0.3,0.0), (1.9,0.2) and (3.8,-0.25). Each is at least 1.3 m from every stop and leaves a 1.2 m lane.

3. **Story beats (labels, about 2 s each, no actions the player cannot do).**
- Stop 1: "Every journey starts in the dark."
- Stop 2: "A small light is enough to begin."
- Stop 3: "Shadows are only places the light has not reached yet."
- Stop 4: "Someone lit this lamp before you came."
- Stop 5: "You are not walking alone."
- Stop 6: "The doorway is bright. Go and see."
- The intro card is 3 sentences: you are in a dark hall, follow the lights in order, and the bright doorway is waiting.

4. **Flow with times (one go, about 240 s, no clock).**
- 0 to 30 s: intro card and a look around the hall.
- 30 to 70 s: leg 1 has no shadows, an easy start.
- 70 to 150 s: legs 2 to 4 have one shadow each, a gentle teaching stretch with time to read each label.
- 150 to 190 s: leg 5 has one shadow, then stop 6.
- 190 to 240 s: the last leg has one shadow, then the portal reveal toward the group, who applaud.
- Walking takes under a minute. The rest is reading and pausing.
- The wider spacing and quiet legs at the start and end serve as the calm stretches.

5. **Rules the player reads.** Walk to each light in order. Step around the dark circles. If you step in one you go back a little, and nothing is lost for good. Reach the bright doorway to finish. There is no timer.

6. **Scoring.** The engine gives 100 per checkpoint, minus 25 per shadow hit, plus a bonus at the portal. The group does not treat it as a contest. No leaderboard or ranking is used for the group.

7. **End.** The go ends at the portal. The group applauds, then the next young person takes the headset. The group talk afterwards happens in the room, outside the game, and the labels are its prompts.

8. **Playtest questions.**
- Do 11-year-olds and 17-year-olds both read each label in the 2 s it shows?
- Do the shadows feel gentle or frustrating?
- Can the watchers on the projector follow the walker and the portal reveal?
- Does a go fit in 4 minutes including the headset handover?
- Which label starts the best conversation?

Said to the creator: The engine will show a score (100 per light, minus 25 per shadow, plus a doorway bonus) even though you want no winners. We will not rank it or use a leaderboard, and everyone who reaches the doorway gets applause. Also, the game has no voice, music or talking characters, so the story and the talk prompts are carried only by the six short checkpoint lines and the intro card.

## Build plan

1. Game: Light to Light. Genre runner, mixed reality on Quest, solo, 1 player walking at once. Floor 10 x 8 m, clear. Stacked chairs stay as they are.
2. Plan numbers: units 6, hazards 4, time_limit_s null, turn_limit_s null, players_at_once 1. One go takes about 240 s of content, with no clock.
3. Look: dim warm dusk preset on the floor only. Six lamp-like glowing checkpoints, four soft dark circles for shadows, and a bright doorway portal. No scary shapes.
4. Route in metres from centre, a zigzag across the whole hall. All stops are inside x +-4.4 and z +-3.4. Stop 1 (-4.0,-2.5), stop 2 (-2.4,1.5), stop 3 (-0.6,-2.0), stop 4 (1.2,2.0), stop 5 (2.6,-2.0), stop 6 (3.6,2.0), portal (4.0,-2.5). The portal faces the projector and the group.
5. Leg lengths from the coordinates: 4.31, 3.94, 4.39, 4.24, 4.12 and 4.52 m, about 25.5 m in total. Every leg is inside the 1.8 to 6 m spacing. The last leg to the portal changes direction slightly and is within spacing.
6. Hazards, radius 0.6 m: H1 (-1.5,-0.25) on leg 2, H2 (0.3,0.0) on leg 3, H3 (1.9,0.2) on leg 4, H4 (3.8,-0.25) on the last leg. Each centre is at least 1.9 m from every stop, so the 0.7 m edge gap holds. Every shadow has a clear lane of at least 1.2 m on its outer side. Leg 1 and leg 5 have no shadow, as quiet stretches.
7. Intro card, 3 sentences: You are in a dark hall. Follow the lights in order. The bright doorway is waiting for you.
8. Checkpoint labels, each shown about 2 s: 1 Every journey starts in the dark. 2 A small light is enough to begin. 3 Shadows are only places the light has not reached yet. 4 Someone lit this lamp before you came. 5 You are not walking alone. 6 The doorway is bright. Go and see. No characters talk. Any figure is a still model beside the route.
9. Rules the player reads (4 lines): Walk to each light in order. Step around the dark circles. A dark circle costs 25 points and sends you back a little. Reach the bright doorway to finish. There is no timer.
10. Score is the engine's: 100 per checkpoint, minus 25 per shadow hit, plus the portal bonus. No leaderboard is set up for the group, and no extra stars or collectibles are added.
11. Flow, about 240 s: 0 to 30 s intro and look around. 30 to 70 s leg 1, no shadow. 70 to 150 s legs 2 to 4, one shadow each, time to read. 150 to 190 s leg 5, no shadow, then stop 6. 190 to 240 s last leg with one shadow, then the portal reveal and applause. Walking is under a minute and the rest is reading and pausing.
12. End: the run ends at the portal. The group applauds and the next person takes the headset. The group talk happens in the room, outside the game, using the labels as prompts.
13. Playtest: can ages 11 to 17 read each label in 2 s (label 3 is the longest), do shadows feel gentle, can the projector view follow the walker and portal, does a go plus handover fit 4 minutes.

Said to the creator: 1. The game is a walk between lights, so it fits your journey. One thing differs from your 'no winners' wish: the engine always shows a score at the portal (100 per light, minus 25 per shadow, plus a bonus). I have set up no leaderboard or ranking, so the group can simply ignore the number.
2. I fixed a mismatch in the plan. It had four shadows but listed five legs with one each, so leg 5 (stop 5 to stop 6) now has none. Legs 2, 3, 4 and the last leg each have one, and leg 5 is an extra quiet stretch.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Picked three shapes that differ by genre, route and way others take part, with the tactics option as the one that breaks the assumption: rv-options-list-more-than-you-keep; Solo turns, one walker at a time, others watch from the side: cs-race-small-room; Story told in checkpoint labels and the intro card, no character conversations: cs-npc-dialogue-wish; Dimmed hall lighting that moves toward bright, using a studio-style light rather than a spooky one because the mood is peaceful: sp-light-preset-by-venue; Calm pace, no jump scares, clear lane, nothing near the walls, doorway reveal facing the audience: cs-haunted-night-teens; Route kept inside the 10 x 8 m floor with 0.6 m clear edges, checkpoints 1.8 to 6 m apart, 4 to 8 stops, no clock: none; Battle ruled out because the mood is peaceful and there are no winners: none; One play of about 240 s with no time limit: none

**Prototype:** Six checkpoints in a gentle zigzag with 4 to 5 m legs, all inside the floor limits: runner floor limits; Labels are story lines, not actions the player cannot do: st-label-safe-verbs; Story told through intro card and checkpoint labels, no characters talking: cs-npc-dialogue-wish; Shadows are soft and few, with an easy first leg and a quiet final reveal facing the audience: pt-flow-runner-8min; Calm lighting, slow pace, peaceful mood, clear 1.2 m lane and edge margin, no scares: cs-make-each-checkpoint-a-bedtime-story; Four hazards only, one per middle leg and the last leg, none on the first leg: pt-flow-runner-5min; No time limit, so a go always ends at the doorway; no winners and no leaderboard use: runner floor limits; Solo turns with one player and the group watching, chosen by the creator: none

**Build:** Six checkpoints in a zigzag across the whole floor, with legs of 3.9 to 4.5 m: gn-runner-checkpoints-by-size; Stops use all four quarters of the hall and stay inside the 0.6 m edge margin: cs-route-crowded-corner; Story only in the intro card and checkpoint labels, no talking characters: cs-npc-dialogue-wish; Rules kept to 4 short lines that match the real score, with no invented items: gn-runner-scoring; Portal reveal faces the group, with calm pace and clear lanes, but peaceful dusk instead of scary lighting: cs-haunted-night-teens; Hazard centres at least 1.3 m from stops, 4 hazards, no time limit, label shown about 2 s, score as engine gives it: engine limits
