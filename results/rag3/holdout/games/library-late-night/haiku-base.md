## Options

### 1. Haunted Stacks Runner
- **Genre:** runner
- **Pitch:** A slow walk through a spooky library stack with 4 glowing checkpoints, each label telling a short ghost story, cursed hazard circles that send the player back, and a portal at the end where the crowd by the returns desk can cheer.
- **Core loop:** Walk to each checkpoint in order, weave around cursed zones, and reach the portal before the 8 pm cutoff.
- **Why it fits:** Settles 'walk through the stacks' and 'follow glowing checkpoints' with a walking route in mixed reality on the 6 x 5 m carpet; the hazards give the dodge and the send-back the creator wants. The route is 4 checkpoints spaced inside the 2.04 m limit for 4 stops, so it fits the floor with room to spare.

### 2. Crypt Chapter Battle
- **Genre:** battle
- **Pitch:** A three-chapter sword fight where grunts and shields walk in slowly from the edges of a haunted library, ending with a large crowned warrior boss.
- **Core loop:** Clear slow waves of undead enemies with the sword and defeat the boss.
- **Why it fits:** Settles 'dodge' and 'escape' differently by putting the fight at the center rather than the route; however it needs a sword and a boss, which the brief does not ask for, and it puts the main wish (walking through the stacks) to one side.

### 3. Reading Room Tactics
- **Genre:** tactics
- **Pitch:** Chess-piece puzzle boards themed as bookshelves, where guards patrol on a beat and the player captures targets in order.
- **Core loop:** Click squares to capture targets while dodging guards on each board.
- **Why it fits:** Settles 'puzzle' by offering a seated, clicking challenge; it tests the assumption that the event must be walking, but it does not match the creator's walk and dodge wish and cannot be played by touch on PC.

Ruled out: custom (The tool builds only runner, battle and tactics, so a custom genre cannot be made here.)

## Pick

**Haunted Stacks Runner.** The runner matches the creator's main wish: walking through the stacks, following checkpoints, dodging cursed zones and escaping through a portal. The spectator plan and the 8 pm cutoff can be built around it on the carpet floor.

Said to the creator: The player walks in the runner: there is no jump, climb or sprint. Hazards, the route and a clock stand in for jumps. The winner is decided by the fastest escape on the leaderboard, as you asked; the engine posts a result only when a run ends, so a run cut off at 8 pm will not be ranked. Spectators see only bodies walking in mixed reality, so the leaderboard screen and the finish portal will be placed on the audience side near the returns desk.

## Prototype decisions

# Haunted Stacks Runner: prototype

## 1. Look
- Setting: the real children's area with the beanbags moved away, seen through a Quest 3 headset in mixed reality. The real shelves stay visible; only the carpeted floor is changed.
- Palette: dim, warm library light with cool blue glow on the checkpoints and dark violet on the cursed zones. Readable against the real room.
- Checkpoints: four soft glowing book-shaped markers standing on the floor, in one straight line.
- Cursed zones: flat, pulsing dark circles on the floor, about 0.45 m in radius.
- Portal: a tall arched doorway of pale light at the end of the route, placed so the audience by the returns desk can see it.
- No gore, no jump scares, no sudden sounds. Sound is short built-in tones only.

## 2. Story beats
- Checkpoint 1 label (about 2 s on arrival): "The return slip still has a name on it."
- Checkpoint 2 label: "Someone shelved this book after closing."
- Checkpoint 3 label: "The lamp by the stacks has not been lit since the storm."
- Checkpoint 4 label: "Nobody locked the last door."
- Portal: the final reveal, with the audience cheering from the returns desk.

## 3. Flow with times
- 0:00 to 0:15: the player stands still, looks around, and trusts the floor. Nothing threatens them. A seated start is allowed for players who are unsteady.
- 0:15: the first verb is introduced: walk to the first glowing checkpoint.
- Each leg: walk in a straight line, weave around any cursed zone, and reach the next checkpoint in order.
- Turn: the route is a straight walk for the first three legs, and the leg to the portal turns once so the route is not a flat line.
- Key moment (the portal reveal) is placed at the portal, which lies at the end of the route. Because the route is short, slow players still reach it within the turn.
- 7:55 pm: the warning appears on the big screen and on the headset as a soft tone.
- 8:00 pm: play ends for whoever is still playing.

## 4. Rules the player reads
- Walk to the checkpoints in the order they glow.
- Walk into a cursed zone and you are sent back to the last checkpoint you reached.
- Reach the portal to escape.
- There is no jumping, climbing, running, or fighting. You walk.
- If time runs out, the score you reached still counts.

## 5. Scoring
- 100 points per checkpoint reached.
- Minus 25 points per hazard hit.
- Bonus points at the portal.
- The leaderboard ranks nicknames by score. Ties are broken by the time at the last checkpoint reached (the earlier time wins).
- The leaderboard resets each month.

## 6. What happens at the end
- Reaching the portal: the score is shown, the portal flashes, and the crowd cheers.
- Time-out: the score reached so far is shown with a kind line, such as "You got further than the stacks expected. Well walked." The helper walks the player out.
- The leaderboard shows nicknames with the best scores.

## 7. Playtest questions
- Does the 15 to 20 second standing start feel calm, or does it feel too long?
- Can a first-time headset player tell which checkpoint is next?
- Do cursed zones read clearly on the real carpet under the lighting?
- Is a 0.4 m gap between a hazard and any stop enough room to weave?
- Does the 7:55 warning arrive in time for players to finish or to step out?
- Does the portal reveal get the cheer the crowd is hoping for?

## Plan numbers
- Checkpoints (units): 4. Spacing about 2.0 m in a straight line, which fits 4 stops within the 2.04 m limit on the 6 x 5 m floor.
- Cursed zones (hazards): 3, each about 0.45 m in radius with 0.4 m clear to any stop.
- Time limit: the play session ends at 8:00 pm; no per-run time limit is set.
- Turn limit: none set per turn; a clean run takes well under a minute, so a turn runs until the portal or until closing.
- Players at once: 1 at the controls, the rest of the group taking turns and watching.

Said to the creator: The player walks: there is no jumping, climbing or running, so the route is walked between checkpoints while cursed zones are dodged, and the 8 pm cutoff and leaderboard stand in for pressure. The leaderboard ranks by score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), not by checkpoints alone, and ties go to the earlier time at the last checkpoint, so a player who got further may score lower; tell me if you want checkpoints reached to decide instead. Four checkpoints must sit about 2 m apart in one straight line to fit the 6 x 5 m carpet, so the route is short and a clean run takes well under a minute.

## Build plan

1. Floor and mode: runner, solo, one player at the controls. Usable floor is x -2.4 to 2.4 and z -1.9 to 1.9 metres from centre. Every point below is inside it, with 0.6 m kept clear at each edge.
2. Start (standing, seated start allowed): (-1.8, -1.5). Nearest hazard is 2.5 m away, so the spawn is clear.
3. Checkpoints in one straight line along x at z = 0, spacing 1.2 m: CP1 (-1.8, 0), CP2 (-0.6, 0), CP3 (0.6, 0), CP4 (1.8, 0). The engine lane is 1.2 m wide.
4. Checkpoint labels, shown about 2 s on arrival, exact text: CP1 'The return slip still has a name on it.' CP2 'Someone shelved this book after closing.' CP3 'The lamp by the stacks has not been lit since the storm.' CP4 'Nobody locked the last door.'
5. Hazards: 3 circles, radius 0.45 m, each at least 0.85 m from every stop (0.4 m gap plus radius), actually 1.12 m. H1 (-1.2, 0.95) between CP1 and CP2 on the +z side. H2 (0.0, -0.95) between CP2 and CP3 on the -z side. H3 (1.2, -0.95) between CP3 and CP4 on the -z side. Each leaves the opposite side of the lane clear, so players can weave.
6. Portal: (1.8, 1.6). The leg from CP4 turns once, 90 degrees, and is 1.6 m long, inside the 1.2 to 4 m spacing. H3 lies outside the portal leg, so the final leg is clear.
7. Route length about 6.7 m (spawn to CP1 1.5 m, three legs of 1.2 m, final leg 1.6 m). At 0.5 to 1 m/s a clean run takes well under a minute.
8. Hazard hit sends the player back to the last checkpoint reached (CP1 is the first return point; before CP1 the return point is the spawn).
9. Timing: time_limit_s is null and turn_limit_s is null. A run ends at the portal, or when the session stops at 8:00 pm, and the score reached counts then.
10. Scoring as the engine runs it: 100 per checkpoint, minus 25 per hazard hit, bonus at the portal. The leaderboard ranks nicknames by score; ties go to the earlier time at the last checkpoint reached. Leaderboard resets monthly.
11. Key moment: the CP3 lamp label sits about two-thirds along the route (4.2 m of 6.7 m), so slower players still reach it before the portal reveal.
12. Time-out card: 'You got further than the stacks expected. Well walked.' The helper walks the player out.
13. Sound: only short built-in tones on checkpoint arrival and the 7:55 warning. No music or voice is designed in.

Said to the creator: The engine ranks the leaderboard by score (100 per checkpoint, minus 25 per hazard hit, plus a portal bonus), not by fastest escape, with ties going to the earlier time at the last checkpoint reached. On this floor four stops in a straight line fit at 1.2 m apart, not 2 m, so the first checkpoint sits 1.5 m from the start rather than 2 to 3 m.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":4,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Mixed reality on the real carpet, runner with walking route: rv-platform-not-a-target; Player walks; no jumping, hazards and clock used in place of jumps: rv-wish-jump-climb; Spectators see bodies, not the virtual floor; leaderboard and portal placed on audience side: un-hidden-assumption-spectators-see; Three options chosen to differ on genre, goal and time: rv-options-list-more-than-you-keep; Spooky lighting for the dark theme in a hall-like space: sp-light-preset-by-venue; First checkpoint close and in plain view, no hazard before checkpoint 2: sp-players-first-time-vr; Slow-dread story walk with ghost-story labels and no jump scares: cs-haunted-night-teens; Medium suspense through theme and labels rather than chase moments: sp-create-mr-scares-without-provoking-a; Route kept within the 2.4 m by 1.9 m runner bounds and 1.2 m lane: none

**Prototype:** Walk-only route, no jump or climb; player walks and dodges hazards in place of jumps: rv-wish-jump-climb; Theme dresses the walk; no ships, flight or riding added: pt-proto-genre-honesty; Score at time-out counts; kind time-out line on the last card; key moment placed at the portal: rv-race-not-finished; Tie-break by time at last checkpoint; score (not checkpoints) decides the winner; clean run kept under the turn: rv-furthest-at-cutoff; Calm 15 to 20 s standing start before the first verb; seated start allowed: pt-flow-mr-first-time; Checkpoint labels are story lines and arrival verbs (reach, walk into), no hand or speech verbs: st-label-safe-verbs; Suspense from lighting and labels, no jump scares, no sprint trigger, spectators on a safe wall: sp-create-mr-scares-without-provoking-a; Spooky story in checkpoint labels, cursed ground as hazards, no gore: cs-haunted-night-teens; Route fits 4 stops at 2.04 m max spacing in one straight line, hazards 0.45 m radius with 0.4 m clearance: none; Portal leg turns once to avoid a flat line: none; Leaderboard reset monthly and 7:55 warning with 8:00 end, from the creator's brief: none

**Build:** Four checkpoints in one straight line, 1.2 m spacing, fitting the 4.8 by 3.8 m usable floor: gn-runner-checkpoints-by-size; Spawn kept clear of hazards; first hazard placed after CP1, off the line: cs-hazard-on-spawn; First checkpoint close and in plain view, no hazard before CP2; first checkpoint 1.5 m away because a 2 to 3 m lead does not fit four stops: sp-players-first-time-vr; Score at time-out counts, kind time-out line, key moment at CP3 by two-thirds of the route, not the portal only: rv-race-not-finished; No per-run time limit (null), kids' game, run ends at portal or session close: cs-time-limit-range; Winner decided by score with earlier-time tie-break; no furthest-at-cutoff rule used: none; Hazard radius 0.45 m with 0.85 m centre-to-stop distance (0.4 m gap): gn-runner-checkpoints-by-size
