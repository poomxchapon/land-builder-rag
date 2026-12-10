## Options

### 1. The Overdue Curse
- **Genre:** runner
- **Pitch:** A cursed book was never returned, and the library has locked the player in. They collect its torn pages in order, slip past spilled-ink curses and escape through a portal shaped like a giant open book.
- **Core loop:** Walk to the next glowing page, steer around cursed ink circles, go back if caught, and reach the book portal as fast as possible.
- **Why it fits:** It has a clear story that first-time players grasp at once, spooky without gore. A short route suits a queue of about 15, and escape time feeds the leaderboard.

### 2. The Silent Reading Room
- **Genre:** runner
- **Pitch:** A ghost librarian demands quiet. The player follows candle-lit checkpoints between circles of restless, whispering books and slips out through a moonlit portal.
- **Core loop:** Follow the candles in order, pick a safe line between whispering circles, and escape.
- **Why it fits:** It is calm and eerie, with wide gaps and gentle pacing that suit nervous beginners.

### 3. Chapters of Dread
- **Genre:** runner
- **Pitch:** Each checkpoint opens a new chapter of a haunted storybook, with the cursed circles crowding closer as the tale nears its ending portal.
- **Core loop:** Reach a checkpoint, read the next line of the story, cross a tighter set of cursed circles, and finish at the portal.
- **Why it fits:** It gives the most haunted-story flavour and a rising challenge, though reading slows turns and makes times depend partly on reading speed.

Ruled out: battle (A sword fight with a boss does not match the walk and escape you described, and swinging near waiting friends adds risk.); tactics (A chess-piece puzzle on a small board would not have players walking the floor or showing off mixed reality in the same way.)

## Pick

**The Overdue Curse.** The Overdue Curse is the easiest to understand for someone new to headsets, keeps turns brisk for a busy night, and gives a fair fastest-escape race with a strong library theme. The route should be gentle, walked rather than run, and fit inside the 6 by 5 metre carpet with a clear margin on every side.

Said to the creator: Please check these before teen night. 1) Closing time: I can't confirm the tool can read the clock, warn at 7:55 or end a turn at 8 pm. Unless that is confirmed, have a staff member set alarms, call the warning and stop the current turn. 2) Big screen and leaderboard: I also can't confirm how the headset view reaches your screen, or that the leaderboard takes nicknames and resets monthly. Test casting from a Quest 3 on your library network, and plan to reset or record scores by hand if needed. 3) Jump moments: the core game is checkpoints, send-back circles and a portal. Don't count on special scare animations or sounds until you've seen them in a build. 4) Safety: seeing the real shelves helps, but it doesn't guarantee nobody bumps into things. You mentioned the stacks in your pitch and the children's area later, so I've planned for the 6 by 5 metre carpet. Keep the route away from its edges, keep spectators off it, ask players to walk, and have an adult spotting. Walk the route yourself in the headset first.

## Prototype decisions

# The Overdue Curse: prototype decisions

## 1. Look
- Mixed reality on Quest 3. The real room and shelves stay visible, with no virtual walls or darkness covering them.
- 5 glowing torn pages, floating at about chest height, numbered 1 to 5. Only the next one glows brightly.
- 4 cursed ink circles flat on the carpet: dark purple with a bright green rim, so they read clearly on any floor.
- The exit is a giant open book standing as a portal, with warm light between its pages.
- Spooky touches: whispers, page rustles, ink bubbling. No blood, bodies or injuries.
- Layout fits inside a 5 m x 4 m play space, leaving about 0.5 m clear on every side of the 6 m x 5 m carpet. Pages, circles and portal all stay away from shelf edges.

## 2. Story beats
1. Start: "A book was never returned. The library has locked you in."
2. Page 1: "It is 100 years overdue."
3. Page 2: a sudden book slam sound.
4. Page 3: "Something is reading over your shoulder."
5. Page 4: a paper ghost swoops up at a distance, never into the player's face.
6. Page 5: the book portal opens.
7. Escape: "Returned at last. You are free."

The sounds and ghost are the intended jump moments. They need checking against what the tool can build.

## 3. Flow with times (one turn, estimates)
| Step | Time |
|---|---|
| Headset on, staff check fit and floor | 45 s |
| Read the rules, stand on the start mark | 20 s |
| Collect 5 pages and escape | 45 to 120 s |
| See time, enter nickname, hand over | 30 s |

A turn takes about 2.5 to 3.5 minutes, so 15 players need roughly 35 to 55 minutes per headset for one go each. There is no turn limit.

Only one person walks on the carpet at a time. Friends watch from outside it, on the big screen by the returns desk.

## 4. Rules the player reads
- Walk, don't run.
- Collect the glowing pages in order.
- Stay out of the ink. If you step in it, go back to your last page.
- After page 5, walk into the giant book.
- If you see a real person or object in your way, stop.

## 5. Scoring
- Score is escape time, from start to portal. Fastest is best.
- Being sent back adds no extra penalty because the lost time is enough.
- Leaderboard of nicknames, reset each month. Staff check nicknames are suitable and are not real full names.
- Only completed escapes are ranked.

## 6. What happens at the end
- On escape: the book closes, the time and leaderboard place appear, and the next player is called.
- At 7:55 pm: warning "The library closes in 5 minutes."
- At 8:00 pm: play ends for whoever is walking, with "The library is closed." That unfinished run is not ranked.
- Clock-based warning and stop are requirements I have not confirmed the tool supports. Until they are tested, a staff member calls the 7:55 warning aloud and stops the game at 8:00.

## 7. Playtest questions
1. Can a first-time headset user understand what to do without help?
2. Does anyone drift toward a shelf or off the carpet, especially when going back or startled?
3. Are the ink circles easy to see when looking ahead, and are the gaps wide enough to walk through?
4. Do the jump moments cause fun surprise without sudden steps backward?
5. How long does a full turn really take, including handover?
6. After watching others, is the route too easy to memorise? Is that still fun?
7. Does the big screen show enough for friends to follow?
8. Do the 7:55 warning and 8:00 stop work, in the tool or by staff?

Said to the creator: I planned 5 torn pages, 4 ink curses and the book portal, with one walker at a time and no turn limit. I haven't confirmed that the tool can warn at 7:55 and stop at 8:00 by the clock, so have a staff member ready to do both unless a test shows it works. Please also try the casting to your big screen and the monthly leaderboard reset before teen night. Walk the route yourself in the cleared children's area first, to check that nothing leads close to a shelf.

## Build plan

# Build plan: The Overdue Curse

1. **Genre and device:** runner, Quest 3 mixed reality, walked on the real floor. 1 player at a time. Passthrough stays on, with no virtual walls or darkness.
2. **Play space:** 5.0 m x 4.0 m, centred on the 6 m x 5 m carpet, leaving 0.5 m clear on every side. Positions below are (x, y) in metres from the start-side left corner, with x along the 5 m side and y along the 4 m side.
3. **Start mark:** (0.5, 0.6).
4. **Checkpoints, 5 torn pages in strict order,** floating about 1.2 m high, with only the next one glowing brightly:
   1. Page 1: (1.9, 0.6)
   2. Page 2: (4.4, 1.0)
   3. Page 3: (3.7, 3.2)
   4. Page 4: (2.0, 2.0)
   5. Page 5: (0.6, 3.3)
5. **Hazards, 4 ink circles,** radius 0.35 m, flat on the floor, dark purple with a bright green rim, not moving:
   1. Ink A: (3.1, 0.9), between pages 1 and 2
   2. Ink B: (4.1, 2.1), between pages 2 and 3
   3. Ink C: (2.9, 2.5), between pages 3 and 4
   4. Ink D: (1.3, 2.65), between pages 4 and 5
6. **Caught in ink:** progress goes back to the last page collected (or the start mark). The player walks back there before carrying on. The timer keeps running, with no extra penalty.
7. **Portal:** giant open book with warm light at (2.4, 3.4). It opens only after page 5. Walking into it ends the run.
8. **Story text:**
   - Start: "A book was never returned. The library has locked you in."
   - Page 1: "It is 100 years overdue."
   - Page 3: "Something is reading over your shoulder."
   - Escape: "Returned at last. You are free."
9. **Rules shown before the start:** "Walk, don't run." "Collect the glowing pages in order." "Stay out of the ink. If you step in it, go back to your last page." "After page 5, walk into the giant book." "If you see a real person or object in your way, stop."
10. **Spooky effects, where the tool supports them:** whispers, page rustles and ink bubbling; a book slam at page 2; a paper ghost at page 4 that stays at least 1.5 m from the player and never rushes the face. No gore. If an effect is not available, leave it out and keep the route unchanged.
11. **Timing:** no time limit and no turn limit. Expected walk is 45 to 120 s.
12. **Score:** time from start to portal, fastest first. Only completed escapes are ranked. Nicknames only, checked by staff. Reset monthly, by hand if there is no automatic reset.
13. **Closing time:** staff call "The library closes in 5 minutes" at 7:55 pm and stop the game at 8:00 pm with "The library is closed." An unfinished run is not ranked. Do not rely on an in-game clock unless it has been tested.
14. **Check on the real floor before teen night:** line the play space up with the carpet, walk the full route and each return path, confirm there is room to pass every ink circle, and confirm the big screen shows enough for friends to follow.

Said to the creator: The build plan is ready: 5 pages, 4 ink circles and the book portal, all inside a 5 m x 4 m space on your carpet. The positions are a first layout, so walk it with a headset before teen night. Please plan for staff to call the 7:55 warning and stop play at 8:00, because I haven't confirmed the tool can do it by the clock. The sounds, the paper ghost, the big screen view and the monthly leaderboard reset also need testing.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
