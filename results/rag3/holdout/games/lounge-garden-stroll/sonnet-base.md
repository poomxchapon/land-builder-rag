## Options

### 1. Spring Path
- **Genre:** runner
- **Pitch:** A slow, straight stroll corner to corner through a spring garden, past two small puddles, to a flowery archway. Friends watch and clap.
- **Core loop:** Walk to the next flower marker, pause as long as you like, drift gently clear of a puddle, and carry on to the archway. 3 markers then the portal, about 1.23 m apart, in one straight line with no turns. Two puddles sit beside the path, one on each of the first two stretches. No time limit.
- **Why it fits:** It settles 'safe' as no turns at all, which suits walking frames and a stick. The puddles are there to notice and keep clear of, without weaving. Morning or studio light, to match the lounge.

### 2. Puddle Spotters
- **Genre:** runner
- **Pitch:** A gently curving park walk where the residents watching help by calling out where the puddles and ducks are.
- **Core loop:** The walker follows 3 markers along a soft curve to the archway while friends point things out. There are two slight bends of about 35 degrees and two puddles beside the path. The calling out is a lounge custom, not something the game tracks. No time limit.
- **Why it fits:** It settles 'cheerful' as a shared outing, with a part for the audience and nothing to compare. The curve feels more like a park than a straight line, at the cost of two small turns.

### 3. Blossom Square
- **Genre:** runner
- **Pitch:** A puddle-free wander around three sides of a square, with something lovely to look at in each part of the garden.
- **Core loop:** Walk to 3 markers set 2 m apart, then on to the archway, with two quarter turns. No hazards, so nobody is ever sent back. The second marker invites a longer look. No time limit.
- **Why it fits:** It tests whether 'calm' is better without puddles. It gives longer stretches and more to see, but the quarter turns are harder with a walking frame.

Ruled out: battle (Sword fighting, enemies and a boss go against a peaceful, safe, slow walk for residents using frames and a stick.); tactics (Guards moving on a beat, hearts and a ranked leaderboard conflict with no hurrying and no comparing.)

## Pick

**Spring Path.** It keeps everything you asked for (markers, garden, puddles, archway) and has no turns, which are likely the riskiest moments for unsteady walkers. Blossom Square drops your puddles, and Puddle Spotters adds two bends.

Said to the creator: Stepping in a puddle sends the walker back, which in a real room may mean turning round and retracing steps. Please have the carer treat this as optional and guide them calmly, and choose the puddle-free walk for anyone who finds turning hard. The game has no winner and our wording never mentions scores, but the engine still counts points silently, so try one full walk on the TV first to check that nothing shown there would invite comparison. Before residents play, walk the path yourself with a frame and a carer alongside to check there is room, including near the corners and handrail.

## Prototype decisions

# Spring Path: prototype decisions

## 1. Look
- Quest mixed reality. The real walls, ceiling, chairs and handrail stay visible, and only the floor and a little low scenery are added.
- Soft morning light. The floor reads as solid, pale grass with a plain stepping-stone path.
- Markers are three large flowers: daffodil yellow, blossom pink and bluebell blue. The portal is a flowery archway.
- Two puddles are flat, pale blue marks with no depth or reflection of a drop.
- A few low flower pots and a bird bath sit away from the path and the carer's side. Any movement is slow.
- Key art prompt: "View through a mixed reality headset in a bright care home lounge, real walls, armchairs and ceiling visible, only the hard floor changed into a spring garden with a straight stepping-stone path, large flowers, two small flat puddles to one side and a low flowery archway at the end, soft morning light, no text, logos or interface."

## 2. Layout (metres from the centre, x, z)
| Item | Position |
|---|---|
| Marker 1 (start) | -1.31, -1.31 |
| Marker 2 | -0.44, -0.44 |
| Marker 3 | 0.44, 0.44 |
| Archway | 1.31, 1.31 |
| Puddle 1 (radius 0.45) | 0.09, -1.39 |
| Puddle 2 (radius 0.45) | 0.84, -0.64 |

- Each stretch is 1.23 m, about 3.7 m in all, in one straight diagonal with no turns on the way.
- Both puddles are on the same side, with their centres about 1.05 m from the path line, so their edges are just clear of the 1.2 m walking lane.
- The carer walks on the other side, beside or slightly behind, and never crosses in front. Space is tight at both corners.

## 3. Story beats and labels
- Intro card: "It is a bright spring morning in the park. Follow the flowers to the archway. There is no hurry at all."
- Marker 1: "The first daffodils are out."
- Marker 2: "Pause here if you like, and see the blossom." This is a standing pause. No label says to sit.
- Marker 3: "The pretty archway is just ahead."
- Archway: the end of the walk.

## 4. Flow (a guide only, nothing is timed)
1. Before: the carer checks the floor is clear, fits the headset and helps the resident to the first flower, facing the archway.
2. Stretch 1: walk to marker 2, with puddle 1 off to the side.
3. Stretch 2: walk to marker 3, with puddle 2 off to the side.
4. Stretch 3: walk through the archway.
5. After: the carer removes the headset and helps the resident to a chair. Everyone claps.

The walking itself is likely to take under a minute. Allow a few minutes per resident for fitting, looking around and resting.

## 5. Rules the player reads
- Walk to each flower in turn.
- Stand and look for as long as you like.
- Keep to the path, away from the puddles. A puddle sends you back.
- Walk through the archway to finish.
- Your carer is beside you. You can stop at any time.

## 6. Scoring
- No winner, and nothing the player reads mentions scoring. Solo play, one person at a time.
- Behind the scenes the engine still counts: 100 per marker, minus 25 per puddle touch, plus a bonus at the archway.
- The group does not compare turns. Race mode and a leaderboard are not used.

## 7. The end
- Reaching the archway ends the walk. There is no time limit.
- The celebration is the real one: residents watching clap. The next person starts only when everyone is ready.

## 8. Playtest questions (staff try it first, then one confident resident)
1. Can a walking frame go from the first flower to the archway without touching a puddle or leaving the clear floor?
2. Is there room for the carer at both corners?
3. What exactly happens after a puddle touch in the headset? Does it ask the person to turn or step backwards?
4. Do any points, scores or rankings appear in the headset or on the TV, including at the end?
5. Can residents read the labels in about 2 seconds? If not, can the carer read them aloud?
6. Can the resident see their feet, the frame and the next flower comfortably?
7. Does anyone feel unsteady, tired or worried? Where?

Said to the creator: Spring Path is a straight, untimed walk past 3 flowers to an archway, with these points to know:

1. The puddles sit beside the path, so residents keep clear of them without having to weave around them. The engine also counts points silently (and takes some off for a puddle), although you want no scores. I use no leaderboard and no wording about points, but please check the headset and TV, including the end screen, before residents see it.
2. The path runs corner to corner, so the handrail cannot be relied on for support. Please walk it first with a frame and a carer, especially at the tight corners, and check what a puddle touch asks the person to do. If it means turning or stepping back, the carer should steady them and take it slowly.

Please also check with care or medical staff that each resident is well enough to use the headset.

## Build plan

# Spring Path: build plan

1. **Game settings:** genre runner, Quest mixed reality, play mode solo, 1 walking at once. Time limit null, turn limit null. No race mode and no leaderboard.
2. **Floor:** cleared area 4 x 4 m, hard floor. Coordinates are x, z in metres from the centre. Stops and hazards stay within -1.4 to 1.4.
3. **Route:** one straight diagonal with no turns.
   1. Checkpoint 1 (start, daffodil yellow): -1.31, -1.31
   2. Checkpoint 2 (blossom pink): -0.44, -0.44
   3. Checkpoint 3 (bluebell blue): 0.44, 0.44
   4. Portal (flowery archway): 1.31, 1.31
4. **Distances:** the three stretches are about 1.23, 1.24 and 1.23 m, about 3.7 m in all. This is within the 1.2 m minimum spacing.
5. **Hazards:** two flat, pale blue puddles, radius 0.45 m, both on the same side.
   1. Puddle 1: 0.10, -1.40
   2. Puddle 2: 0.85, -0.65
   3. Each centre is about 1.06 m from the path line, so each edge is about 0.61 m from it, just outside the 1.2 m walking lane. This moves each puddle about 1 cm from the prototype.
   4. Every puddle edge is more than 0.4 m from every stop.
6. **Carer:** walks on the side without puddles (the side where z is greater than x), beside or slightly behind the resident, and never crosses in front. The carer's path is not measured by the engine, so staff walk it in the room first, especially at both corners.
7. **Look:** morning light. The real walls, ceiling, chairs and handrail stay visible. Pale, solid-looking grass floor with a plain stepping-stone path. No void, depth or drop effects.
8. **Scenery:** all on the puddle side, outside the walking lane, low, and still or slow.
   1. Flower pot: 0.80, -1.40
   2. Flower pot: 1.40, -1.40
   3. Bird bath: 1.40, -0.10
9. **Intro card:** "It is a bright spring morning in the park. Follow the flowers to the archway. There is no hurry at all."
10. **Checkpoint labels** (each shows for about 2 s, so the carer can read it aloud):
    1. "The first daffodils are out."
    2. "Pause here if you like, and see the blossom."
    3. "The pretty archway is just ahead."
11. **Rules the player reads:**
    1. Walk to each flower in turn.
    2. Stand and look for as long as you like.
    3. Keep to the path, away from the puddles. A puddle sends you back.
    4. Walk through the archway to finish.
    5. Your carer is beside you. You can stop at any time.
12. **Scores:** the engine counts them silently. No goal, rule, label, story or HUD text of ours mentions them.
13. **End:** reaching the archway ends the walk. The people watching clap. No sound design beyond the built-in tones.
14. **Checks before any resident plays** (staff try it first):
    1. Touch each puddle on purpose and see what the headset asks the person to do. If it needs a turn or a backward step that is unsafe, do not use it with residents as built.
    2. Finish a walk and check the headset and the TV for any points or scores.
    3. Walk the route with a frame, with a second person in the carer's place.
    4. Have a real chair ready just outside the cleared area near the archway, placed so it does not block the carer.

Said to the creator: Spring Path is planned as a straight, slow walk from one corner to the other: three flowers, then the archway, with no clock. The two puddles sit beside the path, so residents keep clear of them without having to weave around them. I moved each puddle about 1 cm so its edge is fully outside the walking lane.

Please have staff try these before any resident does:
- **Puddles:** stepping in one sends the player back. Check what that asks someone to do on the real floor, because turning or stepping backwards could be unsafe with a frame or stick.
- **Scores:** you asked for none. Nothing I have written mentions them and there is no leaderboard, but the game still counts points in the background (100 per flower, minus 25 per puddle touch, plus a bonus at the archway). Check that none appear in the headset or on the TV, including at the end.
- **Space:** the path runs diagonally, so the handrail will not be alongside it all the way. Don't count on it for support, and check there is room for the carer at both corners.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":3,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner only, with battle and tactics ruled out and three different runner shapes: rv-options-list-more-than-you-keep; Straight diagonal route for the pick, with turns counted for each option: rv-unsteady-fewer-turns; 3 markers plus portal at about 1.23 m spacing within the 4 x 4 m floor: none; Few small puddles beside a clear walking lane: sp-floor-art-keeps-feet-visible; No time limit and labels that invite looking at scenery: gn-runner-calm-tour; Morning or studio light to match an indoor lounge: sp-light-preset-by-venue; Carer alongside, with the path tried in the room first: sp-helper-is-a-spotter-outside-the-route

**Prototype:** Mixed reality look with real walls visible and only low scenery added: pt-ka-mr-no-fake-walls; Key art prompt describing one headset view with no text or interface: cs-key-art-ui-text; Flat, solid-looking floor and puddles with a clear walking lane: sp-floor-art-keeps-feet-visible; Straight diagonal with no turns: rv-unsteady-fewer-turns; 3 markers and the archway 1.23 m apart, with 2 puddles of 0.45 m radius kept clear of stops: none; Carer walks on the side away from the puddles, tried in the room first: sp-helper-is-a-spotter-outside-the-route; Standing pause invited at the middle marker, with no instruction to sit: rv-seniors-rest-prompt; Gentle story and invitation labels: st-label-safe-verbs; Story told through the intro card and labels: cs-npc-dialogue-wish; Morning light and a calm, familiar garden tour: gn-runner-calm-tour; No time limit and no wording about scores: none

**Build:** Straight diagonal with no turns, for residents using frames and a stick: [rv-unsteady-fewer-turns]; Three checkpoints and a portal, about 1.23 m apart, inside the floor range: engine limits; Puddles moved about 1 cm so their edges are outside the 1.2 m walking lane: engine limits; Carer walks on the side without puddles, outside the lane, and staff try that path first: [sp-helper-is-a-spotter-outside-the-route]; Story carried by the intro card and checkpoint labels: [cs-npc-dialogue-wish]; No time limit, no race mode, labels that point at scenery, morning light: [gn-runner-calm-tour]; Pause invited at the second flower without telling anyone to sit: [rv-seniors-rest-prompt]; No score wording in anything the player reads, and staff check the headset and TV: none
