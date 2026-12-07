## Options

### 1. The Overdue Curse
- **Genre:** runner
- **Pitch:** A librarian's ghost has sealed the exits. Follow glowing checkpoints that tell the story of a book never returned, skirt the cursed ink circles and escape through the portal. Fastest escape tops the nickname board.
- **Core loop:** Walk to the next glowing checkpoint, read its short story label, steer around cursed circles (touching one sends you back), then reach the portal as fast as you dare.
- **Why it fits:** This is your pitch as you described it. It settles 'jump moments' as creeping dread: story twists in the labels and cursed circles that tighten toward the end. A stopwatch and taking turns suit about 15 teens, and walking is easy for first-timers.

### 2. The Restless Shelves
- **Genre:** tactics
- **Pitch:** You are a chess piece loose in a haunted reading room, capturing runaway cursed books in order while ghostly guards move on a beat. Friends watching call out warnings and ideas.
- **Core loop:** Read the board, step to the next book in order, time your move past the guards, avoid cracked squares and clear the board.
- **Why it fits:** It settles 'creepy fun' as a tense puzzle the whole group can solve aloud. The same boards for everyone make comparison fair. The board ranks by boards cleared and then time, not by fastest escape, and there is no walk to a portal.

### 3. Night of the Ink Beasts
- **Genre:** battle
- **Pitch:** The stories have crawled out of their books. Swing a sword at ink creatures through chapters of the library's curse and face the crowned Author at the end, with no gore.
- **Core loop:** Clear, collect pages or survive in each chapter with melee swings, then defeat the boss.
- **Why it fits:** This tests the assumption that the night has to be a walk. It gives the most sudden movement and is lively to watch, but it ranks by score rather than fastest escape, turns run longer, and sword swinging may bother some parents.

## Pick

**The Overdue Curse.** It keeps everything central to your idea: the walk, the checkpoints, the cursed zones, the portal, the spooky book story and a fastest-escape board. It is also the gentlest to learn and the quickest to hand to the next teen.

Said to the creator: I recommend The Overdue Curse. Some things work differently from what you described. The game cannot follow the real clock, so it will not warn at 7:55 or stop at 8: please have a staff member call the warning and end the last turn. It also cannot trigger a jump scare: checkpoints only show a label, add points and play a short tone, and any animated scenery loops all the time. The scares will come from the story, the lighting and the cursed circles. Friends will see the player walking, not the virtual course, so plan the big screen for the nickname leaderboard. I can't confirm that the board resets itself each month, so check that before relying on it. The headset keeps the shelves visible, but keep a staff member watching, especially with first-time players.

## Prototype decisions

# The Overdue Curse: prototype decisions

## 1. Look
- Quest 3 mixed reality on the cleared 6 m x 5 m carpet. The real room and shelves stay visible.
- Dim, cool spooky lighting, with the room still bright enough to see people and furniture.
- Checkpoints glow like candlelight. Cursed circles read as spilled ink.
- Scenery, where the tool has suitable models: closed books, candles and a pale librarian figure, all placed beside the route and clear of the walking lane. No gore.
- Key art prompt: "First-person view through a mixed reality headset in a real library children's area with bookshelves visible, a carpeted floor with a softly glowing checkpoint ahead, a dark ink-like circle beside the path, a glowing portal further back, dim cool light, spooky but family friendly, no text, logos or interface."

## 2. Story beats (checkpoint labels)
1. "One book never came back."
2. "Due date: forty years ago."
3. "The librarian waited every night."
4. "The borrower's card has YOUR nickname." (the twist)
5. "Behind you, a page turns."
6. "Returned at last. Run no risks: walk out."

The jump moments are story surprises at stops 4 and 5. Nothing leaps out, so nobody has a reason to bolt. The label at stop 4 is fixed text; it does not insert the player's actual nickname.

## 3. Route and flow
Coordinates are x, z in metres from the floor centre.

| Stop | Position | Distance from previous |
|---|---|---|
| 1 | -2.0, -1.3 | start |
| 2 | -0.4, -1.3 | 1.60 |
| 3 | 1.6, -1.1 | 2.01 |
| 4 | 1.6, 1.2 | 2.30 |
| 5 | -0.2, 0.3 | 2.01 |
| 6 | -2.0, 1.3 | 2.06 |
| Portal | 0.2, 1.5 | 2.21 |

Cursed circles (radius 0.45 m):
- A at 0.6, -1.5: between stops 2 and 3, a first gentle step aside.
- B at 1.9, 0.05: between stops 3 and 4, near a turn.
- C at 0.8, 0.55: on the diagonal from 4 to 5, closer to the straight path.
- D at -1.1, 0.8: right on the path from 5 to 6, so the player must choose a side and go round.

The last leg to the portal is clear, a relief after the tightest moment.

One turn (times are estimates for a first-timer):
- 0:00 Helper fits the headset and gives a nickname slot.
- 0:30 Stand still and look around for 15 to 20 s.
- 0:50 Helper says "go" and starts a stopwatch. Walk to stop 1.
- 0:50 to about 1:30 Walk the route. There is no limit, so slower players take longer.
- At the portal: stop the stopwatch, write the time, swap players.

Evening timing, run by staff:
- 7:55 Helper announces: "Five minutes until the library closes."
- 8:00 Helper says "Stop and stand still", ends the run and helps the player take off the headset.

## 4. Rules the player reads
- Walk to the glowing checkpoints in order.
- Stay out of the ink circles. Touching one sends you back and costs 25 points.
- Walk only. No running or jumping.
- Reach the portal to escape.
- Fastest escape tops this month's nickname board.
- The library closes at 8 pm. Play stops then, even mid-walk.

## 5. Scoring
- In game: 100 points per checkpoint, minus 25 per hazard hit, plus a bonus at the portal.
- Library board: fastest escape by staff stopwatch, nicknames only. Equal times: fewer ink hits ranks higher.
- Staff start a fresh board each month.

## 6. What happens at the end
- Escape: the portal ends the run. The helper reads out the time and adds it to the board.
- Stopped at 8 pm: no escape time is recorded. The helper says how far they got, for example "You reached stop 4 and found the twist. The curse can wait until next month."
- Watchers follow on the big screen by the returns desk (test the headset casting before teen night) and stay outside the play floor.

## 7. Playtest questions
1. Can a first-timer find stop 1 without help?
2. Is each label readable in about 2 s?
3. Can players get round circle D comfortably without drifting toward furniture?
4. Does anyone speed up or step backwards at stops 4 and 5?
5. Do watchers who have seen the route make later turns much faster? If so, is the board still fun?
6. How long does a full swap take, and do 15 turns fit the evening?
7. Does casting to the big screen stay connected?

## Plan numbers
6 checkpoints, 4 hazards, no time limit, no turn limit, 1 player at a time. Route from stop 1 to the portal is about 12.2 m.

Said to the creator: Two things need your staff. First, the game scores points (100 per checkpoint, minus 25 per ink hit, plus a portal bonus), so for your fastest-escape board, have a helper time each run with a stopwatch and keep the monthly nickname list. Second, the game does not follow the library clock: a helper gives the 7:55 warning and ends the current run at 8 pm.

## Build plan

# Build plan: The Overdue Curse

1. **Game setup:** genre runner, Quest 3 mixed reality, 1 player at a time, floor 6 m (x) by 5 m (z). Set `game.timeLimit` to null, with no turn limit. Use the spooky lighting preset if there is one, keeping people, shelves and furniture clearly visible.

2. **Checkpoints** (x, z in metres from the floor centre, in this order, candle-like glow):

| Stop | x, z | From previous | Label |
|---|---|---|---|
| 1 | -2.0, -1.3 | first stop | One book never came back. |
| 2 | -0.4, -1.3 | 1.60 m | Due date: forty years ago. |
| 3 | 1.6, -1.1 | 2.01 m | The librarian waited every night. |
| 4 | 1.6, 1.2 | 2.30 m | The borrower's card has YOUR nickname. |
| 5 | -0.2, 0.3 | 2.01 m | Behind you, a page turns. |
| 6 | -2.0, 1.3 | 2.06 m | Returned at last. Run no risks: walk out. |

3. **Portal:** 0.2, 1.5, which is 2.21 m from stop 6. The route from stop 1 to the portal is about 12.2 m.

4. **Hazards** (4 ink circles, radius 0.45 m, none before stop 2):

| Circle | x, z | Between | Way round |
|---|---|---|---|
| A | 0.6, -1.5 | stops 2 and 3 | small step toward the room centre |
| B | 1.9, 0.05 | stops 3 and 4 | small step toward the room centre |
| C | 0.8, 0.55 | stops 4 and 5 | clear step to one side |
| D | -1.1, 0.8 | stops 5 and 6 | full detour, centred on the straight line |

Every circle keeps more than 0.4 m between its edge and any stop. The last leg to the portal has no hazard.

5. **Scenery** (only where suitable models exist, no gore):
   - Pale librarian figure at -2.2, -0.1.
   - Closed books and candles at -0.7, -0.2.
   - Keep models small, and check in the headset that none hides a stop or a circle or crowds a detour. Add nothing that leaps at the player.

6. **Intro card:** "A book is forty years overdue and the exits are sealed. Walk the glowing stops in order, avoid the ink and escape through the portal."

7. **Rules the player reads:**
   - Walk to the glowing checkpoints in order.
   - Stay out of the ink circles. Touching one sends you back and costs 25 points.
   - Walk only. No running or jumping.
   - Reach the portal to escape.
   - Staff time your escape for this month's nickname board.
   - A helper will stop play when the library closes at 8 pm.

8. **Scoring:** the game gives 100 points per checkpoint, minus 25 per hazard hit, plus the portal bonus. The monthly board is separate: staff record nickname, stopwatch time and ink hits. Fastest time wins, and fewer ink hits breaks a tie. Start a new board each month.

9. **Each turn:** fit the headset, stand the player near stop 1 and facing it, and let them look around for 15 to 20 s. Say "go" and start the stopwatch. Stop it at the portal. One helper stays by the play floor and watchers stay outside it.

10. **Closing time (staff run):**
    - 7:55: say "Five minutes until the library closes."
    - 8:00: say "Stop and stand still", end the run and help the player take off the headset.
    - No escape time is recorded for a stopped run. Say how far they got, for example "You reached stop 4 and found the twist. The curse can wait until next month."

11. **Test before teen night, on the real floor in a Quest 3:**
    - Stop 1 is easy to find.
    - Each label reads in about 2 s.
    - Circles A to D can be passed without leaving the carpet, especially A, B and D.
    - Nobody spins, steps back or speeds up at stops 4 and 5.
    - Being sent back is clear to a first-timer.
    - Casting to the big screen stays connected.
    - A full player swap is quick enough for 15 turns.

Said to the creator: Two parts of your evening need staff, because the game does not do them:

1. **Closing time:** the game has no wall clock and no time limit is set, so a helper gives the 7:55 warning and ends the run at 8 pm.
2. **Fastest escape board:** the game shows points (checkpoints, minus ink hits, plus a portal bonus), not your monthly time ranking. Staff time each run with a stopwatch, keep the nickname board and reset it each month.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 90364ec. Plan: {"units":6,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}

**Options:** Runner with ordered checkpoints, hazard circles and a portal as the pick: runner limits; Three options in three genres that differ in goal, social play or ranking, with one testing the walking assumption: rv-options-list-more-than-you-keep; Dread from story and lighting instead of triggered jump scares or chases: sp-create-mr-scares-without-provoking-a; Story told through checkpoint labels with cursed ground as hazards: cs-haunted-night-teens; Gentle opening and easy learning for first-time headset users: sp-players-first-time-vr; Big screen used for the leaderboard because spectators cannot see the virtual course: un-hidden-assumption-spectators-see; Staff handle the 7:55 warning and the 8 pm stop: none; Checkpoint arrival can only show a label, points and a tone: runner limits; Tactics ranking differs from fastest escape: tactics limits

**Prototype:** 6 checkpoints, spacing and coordinates inside the floor: none; 4 hazards of 0.45 m radius, at least 0.4 m from every stop, tightening toward the end: none; Dread from story labels and lighting, no jumpscares or chases: sp-create-mr-scares-without-provoking-a; Story told in checkpoint labels, original library ghost, no gore: cs-haunted-night-teens; Labels are story lines that ask for no action the player cannot do: st-label-safe-verbs; 15 to 20 s of standing still and a hazard-free first leg: pt-flow-mr-first-time; Twist placed at stop 4 and a kind ending for a run stopped at 8 pm: rv-race-not-finished; Theme only dresses walking, checkpoints, hazards and portal: pt-proto-genre-honesty; Key art prompt shows one real play moment with no text or interface: cs-key-art-ui-text; Staff stopwatch board, tie-break and manual 7:55 and 8 pm calls: none

**Build:** Six checkpoints on this floor, spaced 1.6 to 2.3 m: gn-runner-checkpoints-by-size; Stop, portal and hazard positions kept inside the floor range, spacing and hazard clearance: none; No time limit, so turns are as long as players like: cs-time-limit-range; No hazard before stop 2, a short two-sentence intro and a calm look around first: sp-players-first-time-vr; Twist at stop 4 and a kind line for a run stopped at closing: rv-race-not-finished; Story told in checkpoint labels, slow dread and nothing that leaps out: cs-haunted-night-teens; Fewer ink hits breaks a tie on the time board: none; Closing warning and stop are run by staff: none; Scenery placed off the route lines: none
