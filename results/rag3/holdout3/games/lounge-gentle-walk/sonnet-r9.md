## Options

### 1. Seaside Straight Stroll
- **Genre:** runner
- **Pitch:** A slow walk along one straight line from marker to marker with the carer on one side, ending at a pretty seaside doorway. Three stops show a beach hut, boats and gulls, and the middle stop invites a rest by a real chair placed outside the floor.
- **Core loop:** Walk to the next marker, read its short label for about 2 s, look around at the scenery, continue. No hazards, no clock. At the last stop a portal doorway ends the walk.
- **Why it fits:** It has no turn except a gentle final approach, which suits unsteady walkers best. It settles 'walk slowly' as one steady line with no clock, and 'pretty doorway' as the portal.

### 2. Out and Back Promenade
- **Genre:** runner
- **Pitch:** A gentle promenade with four stops along the long side of the floor, a slow half-turn at the farthest stop with the carer beside, and a doorway near the start.
- **Core loop:** Walk out along a line, pause at the far stop to look at the view and turn slowly with the carer, then walk back past new scenery to the doorway. No hazards, no clock.
- **Why it fits:** It gives more stops and a richer walk. It settles 'marker to marker' as a promenade, at the cost of one full 180 degree turn, which is a risk to weigh against the straight line.

### 3. Quiet Rook Puzzle
- **Genre:** tactics
- **Pitch:** A calm chess-piece puzzle with a rook on three 6 x 8 boards, no guards on the first board and at most one slow guard later, for residents who prefer thinking to walking. It tests the assumption that the game must be a walk.
- **Core loop:** Pick the next square for the rook to capture targets in order, at a 3.5 s beat if a guard exists. Each board adds one target or one guard.
- **Why it fits:** It settles 'safety' as almost no movement, but it drops the main wish to walk from marker to marker to a doorway, and guards still move on a beat. It is there to test the assumption, not to be picked.

Ruled out: battle (A sword fight needs fast, sudden movement, which conflicts with the creator's safety wish and 'nothing should make them hurry or step suddenly'. The 5 x 4 m floor would fit it, but it does not suit these players.)

## Pick

**Seaside Straight Stroll.** One straight line with no hazards, no clock and the fewest turns is the safest for residents aged 70 to 92 with a carer holding their arm, and it keeps the walk marker to marker ending at a doorway. Richness goes into what each stop shows, not into more stops or turns.

Said to the creator: 1) The floor limits the route: stops in a straight line must be close together (3 stops at most 2.36 m apart), so the picked walk has only 3 stops plus the doorway, fewer than a long tour. The richness is in the scenery and labels instead. 2) Please place a real chair just outside the floor beside the middle stop, where the label invites a rest, and have the carer walk their side of the route in the room before play, since nothing in the game measures the carer's path or the clear space around the edges. Nothing ends the walk except staff stopping it; there is no timer.

## Prototype decisions

1. Look: MR on a Quest, so the real lounge, furniture and staff stay visible and only the floor is dressed. Soft morning light, no dark or void floor. Pale sand colour, sea blue and white. Scenery models: a striped beach hut at stop 1, slow-rocking boats at stop 2 (animation loops all the time), gulls turning gently at stop 3, and a bright arched seaside doorway as the portal. Labels sit at chest height.
2. Route (metres from floor centre, one straight line along x at z = 0, no turns): stop 1 (-1.90, 0), stop 2 (-0.63, 0), stop 3 (0.63, 0), portal (1.90, 0). Each leg is 1.27 m, inside the 1.2 to 4 m limit. Lane 1.2 m wide (z -0.6 to 0.6). No hazards.
3. Helper: the carer walks on the south side (z positive), beside or just behind the player, outside the lane, and never crosses ahead of the next stop. Staff must walk this path in the room before play, because the engine does not measure it.
4. Rest stop: stop 2 is the middle stop. Staff put a real chair just outside the floor on the north side (z negative) beside stop 2. Only this label mentions resting.
5. Story beats and labels (shown about 2 s on arrival): Stop 1 'Gulls circle above the beach huts.' Stop 2 'The boats rock in the harbour. A chair waits beside you if you would like a rest.' Stop 3 'The tide is slow and soft today.' Portal: the pretty doorway at the end of the sea wall. No label asks for sitting, leaning or hand actions anywhere else.
6. Flow (about 6 min, not a limit): 0:00 intro card, 2 to 4 short sentences about a seaside stroll. 0:00 to 0:20 resident begins seated if they wish, looks around, nothing to do. 0:20 stand up when ready and walk 1.27 m to stop 1, look at the huts. About 1:30 walk to stop 2, rest offered, take as long as wanted. About 3:30 walk to stop 3, watch the gulls. About 5:00 walk to the portal. The walking itself is under a minute; the rest is looking around. Staff may stop at any time if the resident looks tired.
7. Rules the player reads: Walk slowly to each marker in order. Read the label, look around. The doorway ends the walk. There is no clock and nothing to avoid.
8. Scoring: the engine gives 100 per stop (300) plus a bonus at the portal, with no penalties since there are no hazards. The score is shown at the end but is not the point; staff can present it as a friendly total. Race and leaderboard are not used.
9. End: stepping into the portal ends the walk with a warm view of the doorway and the score. Nothing else ends it.
10. Playtest questions: Do residents slow down and look around, especially in the second half? Did anyone hurry to the doorway? Was the carer's path comfortable and clear of the lane? Did the chair at stop 2 get used or feel in the way? Did any resident hesitate at the sound of the arrival tone? Ask each resident for a 1 to 5 calm rating compared with before.
11. Numbers: 3 checkpoints plus portal, 0 hazards, time limit null, turn limit null, 1 player at once.

Said to the creator: The walk is a straight line with no turns, but on this floor the four points can only be 1.27 m apart, so the actual walking is under a minute and the 5 to 6 minutes is mostly looking at scenery and resting at the chair. The engine will also show a score (100 per stop plus a portal bonus), which you can simply ignore. Please place the real chair beside stop 2 just outside the floor, and walk the carer's path (south side, outside the lane) in the room before the first resident plays.

## Build plan

1. Genre runner, solo, 1 player at once, no time limit (null), no turn limit (null), 0 hazards. One attempt is about 6 min of looking around, which is content length, not a limit.
2. Floor: 5 x 4 m day lounge, flat carpet, chairs pushed back. Stop centres may use x -1.9 to 1.9 and z -1.4 to 1.4. Walking lane 1.2 m wide (z -0.6 to 0.6).
3. Route in order, one straight line on z = 0, no turns: stop 1 (-1.90, 0), stop 2 (-0.63, 0), stop 3 (0.63, 0), portal (1.90, 0). Every leg is 1.27 m (from the coordinates), inside the 1.2 to 4 m spacing and under the 1.57 m maximum for four points in a line.
4. Start: the resident starts at the west end of the floor, beside stop 1, seated or standing as they prefer. The first leg is not 1.27 m (that would need a start at x -3.17, off the floor). Staff check where the engine places the start point and keep it out of the way of stop 1.
5. Look: Quest mixed reality, real lounge, furniture and staff stay visible, only the floor is dressed. Soft morning light, no dark or void floor. Pale sand, sea blue and white. Scenery: striped beach hut at stop 1, boats with a looping rocking animation at stop 2, gulls with a looping gentle turn at stop 3, bright arched seaside doorway as the portal. Labels at chest height.
6. Labels (engine shows each about 2 s on arrival, adds 100 points, plays a short tone): Stop 1 'Striped beach huts line the sand.' Stop 2 'Boats rock in the harbour. A chair waits beside you if you wish to rest.' Stop 3 'Gulls turn over a slow, soft tide.' Portal: 'The seaside doorway.' Only stop 2 mentions resting. No label asks for sitting, leaning or hand actions elsewhere.
7. Rest stop: stop 2 is the middle stop. Staff place a real, sturdy chair just outside the play boundary on the north side (z about -1.6 to -1.8, in line with x -0.63), clear of the lane. A real chair only here, so the only 'rest' wording is true.
8. Carer: walks on the south side (z +0.6 to +1.4), beside or just behind the resident, outside the lane, moving with them and never ahead of the next stop. Staff must walk this path in the room before play, because the engine does not measure it. Keep 30 to 60 cm clear beyond the floor edges and keep other people and pets off the floor.
9. Intro card (2 sentences): 'Take a slow seaside stroll from marker to marker. Look around and enjoy the view.' Story is carried by the card and the label order, no characters talk.
10. Rules the player reads: Walk to each marker in order. Read the label and look around. The doorway ends the walk. There is no clock and nothing to avoid. (Slow walking is a request, the engine does not check speed.)
11. Flow: 0:00 intro, look around from the start spot, nothing to do. Walk to stop 1 when ready, about 1:30 stop 2 with the rest offered, about 3:30 stop 3, about 5:00 portal. Walking totals under a minute. Staff may stop the headset at any time if the resident looks tired.
12. Score: 100 per stop (300) plus a portal bonus, no penalties. Shown at the end as a friendly total. No race, no leaderboard.
13. End: stepping into the portal ends the walk. Nothing else ends it inside the game.
14. Playtest: do residents slow down and look around, did anyone hurry to the doorway, was the carer path clear of the lane, was the chair used or in the way, did the arrival tone startle anyone (it cannot be turned off), and ask for a 1 to 5 calm rating.

Said to the creator: Two fixes to the prototype. 1) The first leg cannot be 1.27 m: stop 1 is at the floor's west edge, so the resident starts beside it, and staff should check where the engine puts the start. 2) Stop 1 mentioned gulls but the gulls are at stop 3, so stop 1 now shows the beach huts and stop 3 the gulls. Also note that the engine plays a short arrival tone that cannot be turned off, and the chair at stop 2 sits just outside the play boundary, about 1.6 to 1.8 m from the stop, not touching it.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "r9", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Three options kept from several candidate shapes, one breaking the walking assumption: rv-options-list-more-than-you-keep; Straight line with 3 stops, no hazards, few turns, content in each stop: rv-unsteady-fewer-turns; Carer is a spotter walking beside the player outside the lane; creator should test the path: sp-helper-is-a-spotter-outside-the-route; Middle stop is a rest stop with a real chair outside the floor; time limit null: rv-seniors-rest-prompt; Calm tour with no hazards, scenery labels, no time limit: gn-runner-calm-tour; Stop spacing and turn limits from the 5 x 4 m floor: pu-calm-tour-route; First stop close and in plain view, no hazards before it: sp-players-first-time-vr; Indoor lounge with steady light uses default or studio lighting, seaside theme: un-default-lighting; Battle ruled out for safety; floor would fit it: gn-battle-mr-space-min; Story only in intro card and labels, no NPC talk: cs-npc-dialogue-wish; Quiet tactics alternative with rook and 3.5 s beat: cs-seniors-centre; Solo, no leaderboard or countdown: cs-solo-relaxation; Guard beat kept at 3.5 s, 3 boards, rook: none

**Prototype:** Single straight line with no turns, three stops plus portal: rv-unsteady-fewer-turns; Spacing 1.27 m along x at z = 0, within engine limits: limit: runner floor and spacing; No hazards, no time limit, soft morning light, scenery labels: gn-runner-calm-tour; Stop 2 is a rest stop with a real chair outside the floor, label mentions the chair only there: rv-seniors-rest-prompt; Labels are lines of scenery story, no hand or body verbs: st-label-safe-verbs; Carer walks on the south side outside the lane, try the path before play: sp-helper-is-a-spotter-outside-the-route; 15 to 20 s of stillness at the start, seated start allowed: pt-flow-mr-first-time; Story carried by the intro card and labels, no conversations: cs-npc-dialogue-wish; Playtest asks about slowing down, looking around and a 1 to 5 calm rating: pu-measure-calm; MR indoors with no void floor and no race mode: cs-seniors-centre

**Build:** Straight line, 1.27 m legs, no turns, 3 stops plus portal: rv-unsteady-fewer-turns; Spacing and coordinates checked against floor limits and straight-line maximum: gn-runner-checkpoints-by-size; Carer on south side outside the lane, staff walk the path first: sp-helper-is-a-spotter-outside-the-route; Rest stop at middle stop 2 with a real chair outside the boundary, no timer: rv-seniors-rest-prompt; Story only on intro card and labels, no talking characters: cs-npc-dialogue-wish; Calm start, 2-sentence intro card, no hazards, no void floor: sp-players-first-time-vr; No hazards, no time limit, labels point at scenery, morning light: gn-runner-calm-tour; Label display 2 s, tone cannot be removed, looping scenery animation: none; Start position placed at west end because 1.27 m before stop 1 is off the floor: none
