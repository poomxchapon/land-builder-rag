## Options

### 1. The Haunted Stacks Walk
- **Genre:** runner
- **Pitch:** Teens in Quest 3 mixed reality follow glowing ghost-lantern checkpoints through a spooky library stacks area, dodging cursed zones that send them back to the last checkpoint, and escape through a glowing returns-desk portal.
- **Core loop:** Follow the next glowing checkpoint, dodge cursed hazard circles that reset progress to the last checkpoint, reach the portal to finish, and log the time to the nickname leaderboard.
- **Why it fits:** Matches the requested walk-through-checkpoints, dodge-cursed-zones, escape-through-portal design directly; mixed reality keeps real shelves visible for safety; short timed runs suit turn-taking and watching on the big screen; hazards give jump moments without gore.

### 2. Book Battle of the Lich Librarian
- **Genre:** battle
- **Pitch:** A sword duel with a single fixed boss, a cursed librarian, across chapters of the haunted library.
- **Core loop:** Swing to strike the boss, block its attacks, and advance chapters until the boss falls.
- **Why it fits:** Spooky theme works, but it needs close physical swordplay that conflicts with a crowded carpeted room where many first-time users take turns, and it does not use the walk-and-dodge-through-stacks concept the creator described.

### 3. Cursed Tome Chess Escape
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on a 6 by 8 board where players move a piece past haunting guards that move on a beat.
- **Core loop:** Plan moves on the board so the piece avoids guards moving on each beat and reaches the exit.
- **Why it fits:** Creepy puzzle theme fits, but it is a seated board puzzle rather than a walk through the stacks, so it misses the main request for physical walking and an escape through a portal.

Ruled out: battle (Needs close sword combat that is risky for first-time headset users in a crowded room, and does not fit the requested walk-and-dodge concept.); tactics (Is a seated puzzle on a board, not a walk through the library, so it misses the core experience the creator asked for.)

## Pick

**The Haunted Stacks Walk.** The runner genre is the only one that delivers the walk through ordered checkpoints, cursed hazard zones that send players back, and a portal escape, all within the 6 by 5 metre mixed reality floor and the 8 pm stop time.

Said to the creator: Runner is recommended. Plan for short runs so every turn ends before the 8 pm close: give a warning at 7:55 and end play for the current player at 8:00. Keep hazards as spooky zones with no gore, and check the floor layout fits the 6 by 5 metre carpet with the beanbags moved and real shelves visible. Monthly nickname leaderboard resets need to be set up; watchers can follow on the returns-desk screen.

## Prototype decisions

# The Haunted Stacks Walk: Prototype Decisions

1. **Look**: A dim, cozy library stacks area seen through Quest 3 mixed reality, with real shelves kept visible. Glowing ghost-lantern checkpoints float at waist height in soft blue-green light. Cursed hazard zones are pale purple circles on the carpet with faint wisps rising from them. The returns-desk portal is a warm amber arch glowing near the far end. No gore, no blood, only mist, flickering lights, and drifting pages.

2. **Story beats**: (a) The librarian's lantern has gone missing in the stacks. (b) A lost ghost lights the way with lanterns. (c) Cursed book zones block the path, and touching one sends you back. (d) You reach the returns desk, the portal opens, and you escape before closing time.

3. **The flow with times**: Each run has 6 checkpoints across the 6 m x 5 m floor, with 3 to 4 hazard circles between them. A typical escape takes about 90 to 150 seconds. Turns are capped at 180 seconds, and the lobby shows a 7:55 pm warning before everything stops at 8:00 pm. A jump scare cue plays at roughly every second hazard, with a soft sound and light flicker only.

4. **Rules the player reads**: Follow the next glowing lantern. Stay out of purple circles. Touching a circle sends you back to the last lantern you passed. Reach the amber portal to finish. Your time goes on the leaderboard under your nickname.

5. **Scoring**: Fastest completion time wins. Each reset adds a 5 second penalty. Nicknames only, no personal data. The leaderboard resets each month.

6. **What happens at the end**: A successful escape shows the time and a nickname entry, then passes the headset to the next player. At 8:00 pm, any active run ends immediately and the session closes, with the final leaderboard shown on the big screen by the returns desk.

7. **Playtest questions**: (a) Is the floor space comfortable for 6 m x 5 m with real shelves visible? (b) Do the jump moments feel fun rather than frightening for ages 13 to 17? (c) Can first-time headset users follow the lanterns within one minute? (d) Are 150-second turns long enough for a full escape but short enough for 15 players? (e) Does the 7:55 pm warning give enough time to finish or stop safely?

**Plan numbers**: 6 checkpoints, 3 to 4 hazard circles per route (3 to 4 total hazards recorded as 4), 1 player at a time with others watching, 180 second turn cap, no overall time limit, and an 8:00 pm hard stop with a 7:55 pm warning.

Said to the creator: I've written the prototype plan for The Haunted Stacks Walk. It uses 6 glowing lantern checkpoints, 4 cursed hazard circles, one player at a time with a 180-second turn cap, and a 7:55 pm warning with an 8:00 pm hard stop. The jump moments are kept gentle with no gore, and the leaderboard uses nicknames only. Please check the playtest questions, especially the floor fit and whether first-time headset users can follow the lanterns quickly.

## Build plan

1. Genre: runner. Device: Quest 3 mixed reality, PC keyboard fallback.
2. Floor: carpeted play area 6 m x 5 m, real shelves visible and treated as collision bounds.
3. Checkpoints: 6 glowing ghost-lantern checkpoints in blue-green light, waist height, ordered 1 to 6.
4. Hazards: 4 purple hazard circles on the carpet with faint wisps, placed between checkpoints (3 to 4 per route, recorded as 4).
5. Hazard rule: touching a hazard resets the player to the last checkpoint passed. Each reset adds a 5 second penalty.
6. Portal: warm amber arch at the far end, opens after checkpoint 6, finishes the run on contact.
7. Timing: no overall time limit. Turn cap 180 seconds. Players at once: 1. Others watch on the big screen.
8. Session clock: warning at 7:55 pm, hard stop at 8:00 pm. At 8:00 pm end any active run immediately and close the session.
9. Scoring: fastest completion time wins, penalties included. Leaderboard shows nicknames only, no personal data, reset monthly.
10. Jump cues: one soft sound plus light flicker at roughly every second hazard. No gore, no blood.
11. Visuals: dim cozy stacks, drifting pages, mist, flickering lights. Keep the look within the approved prototype.
12. Flow: lobby, 7:55 warning, run start, checkpoints and hazards, portal finish, nickname entry, pass headset, big-screen leaderboard at session end.
13. Playtest checks: floor comfort at 6 m x 5 m, jump fun for ages 13 to 17, lantern-following for first-timers within one minute, 150 second typical turn length for 15 players, 7:55 warning sufficiency.

Said to the creator: The build plan is ready. It covers the 6 lantern checkpoints, 4 cursed hazard circles, amber returns-desk portal, 180 second turn cap, one player at a time, and the 7:55 pm warning with an 8:00 pm hard stop. Scoring uses fastest time with a 5 second penalty per reset, and the leaderboard shows nicknames only.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":180,"players_at_once":1}
