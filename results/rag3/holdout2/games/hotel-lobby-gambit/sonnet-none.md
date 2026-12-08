## Options

### 1. The Marble Gambit
- **Genre:** runner
- **Pitch:** A spy-film heist walked on the lobby floor in Quest mixed reality. The guest is a knight under cover, collecting secrets in order and slipping past guards' watch circles to reach the exit portal.
- **Core loop:** Read the room, choose a path, walk to the next checkpoint, avoid the hazard circles, get sent back if caught, finish at the portal.
- **Why it fits:** It is the only kind here that can be walked on a real floor in a headset. The 4 by 6 metre area, one guest at a time and the spy tone all suit it. The chess theme comes through story and styling, not chess movement rules.

### 2. Check, Please
- **Genre:** tactics
- **Pitch:** A witty chess-piece infiltration on 6 x 8 boards, with guards patrolling on a beat. Played on a screen at the concierge desk instead of on the floor.
- **Core loop:** Study the patrol rhythm, move your piece, dodge the guards, clear the board and advance.
- **Why it fits:** It matches your chess pitch and suits a fewest-moves contest, but it gives up walking the lobby floor in the headset.

### 3. The Concierge's Dossier
- **Genre:** runner
- **Pitch:** A shorter, gentler floor walk in which each checkpoint reveals a dry one-line clue about a fictional guest with a secret, ending at the escape portal.
- **Core loop:** Walk to a clue, take it in, steer around the hazard circles to the next one, exit through the portal.
- **Why it fits:** Easy for first-time headset users and quick to turn over at busy times, with less puzzle challenge.

Ruled out: tactics (It has the chess pieces and rhythmic guards you described, but this tool does not offer it as a floor-walked mixed reality game. It remains option 2 as a screen game.); battle (A sword fight against a boss fits neither the chess puzzle nor an elegant hotel lobby.); custom (The tool cannot build a new kind of game that combines headset floor walking with chess-piece rules.)

## Pick

**The Marble Gambit.** You confirmed a Quest headset and a walkable lobby area, and guests moving across your marble floor is the memorable part. This keeps that, and trades away true chess moves and guards moving on a beat. If the chess puzzle matters more than walking, choose Check, Please.

Said to the creator: Your pitch cannot be built exactly as described. The chess puzzle with guards on a beat is not available as a walk-on-the-floor headset game, so please choose between walking the floor (my pick) and the true chess puzzle on a screen. With the floor walk, do not announce a 'fewest moves' leaderboard, because there are no chess moves to count. Fastest time or fewest send-backs are possible alternatives, but check that the tool can record them. Also confirm that it supports a weekly reset, a lobby screen display, initials or nicknames, and a ten-minute cut-off; I have not verified any of these. Plan for a staff member to watch each player, keep the play area roped off from luggage and passers-by, and pause sessions during check-in rushes.

## Prototype decisions

# The Marble Gambit: prototype decisions

## 1. Look
- Mixed reality on the real marble, within a clear 4 x 6 m area.
- Checkpoints are slim brass rings, each holding a chess-themed secret: a sealed envelope, a key, a cipher card, a microfilm.
- Hazard circles are deep red pools of light marked with a rook or bishop silhouette. These are the guards' watch zones. They are drawn as still circles, not walking patrols.
- The exit portal is a tall black and gold doorway.
- The guest is the Knight in story only. They walk freely, with no chess movement rules.

## 2. Story beats
1. Briefing: "Good evening, Knight. The house has been infiltrated. Do try to look like a guest."
2. Envelope: "The Queen's invitation. She did not send it."
3. Key: "Room 64. There is no Room 64."
4. Cipher card: "It reads: trust no bishop. They never come at you straight."
5. Microfilm: "Got it. Now leave as though you forgot your umbrella."
6. Portal: "Checkmate, discreetly."

When caught: "A rook has noticed you. Back you go, with dignity."

## 3. Flow and times
| Stage | Time |
|---|---|
| Staff clear the area, fit the headset and explain safety | 1 min |
| Briefing and first ring | 1 min |
| Four secrets, then the portal (5 checkpoints including the portal, 6 hazards) | 3 to 6 min |
| Result, headset off, voucher | 1 min |

Play is capped at 8 minutes, so a visit stays at about 10. These times are estimates to test. Staff can end a session early if check-in gets busy.

Difficulty rises gently: wide gaps on the way to the first two secrets, then tighter routes with a choice between a short risky path and a long safe one.

## 4. Rules the player reads
- Walk, never run.
- Collect the secrets in order. The bright ring is next.
- Stay out of the red circles. Step in one and you are sent back.
- Reach the doorway to escape.
- If anyone or anything real is in your way, stop.

**Being sent back:** the guest walks back calmly to the last checkpoint reached. Layouts must leave that return path comfortable.

## 5. Scoring
- A walking game has no moves to count, so "fewest moves" becomes **fewest times caught**.
- Equal scores share a place. Time is not used to rank, so nobody is encouraged to hurry on marble.
- The weekly board shows initials or a code name only.
- Staff should plan to copy results to the lobby screen by hand unless a direct display is confirmed.

## 6. At the end
- **Escaped:** "Mission complete. The bar has been expecting you." Staff hand over a cocktail voucher.
- **Time up:** "The lobby grows crowded. Your handler will extract you." The ending is graceful, with no failure screen. Whether this earns a voucher is the hotel's decision; the suggestion is that only escapes do.
- Staff handle vouchers, including any age check and a non-alcoholic option.

## 7. Playtest questions
1. Do guests understand within 30 seconds which ring is next?
2. Are the red circles easy to see on the chequered marble under lobby lighting?
3. Does the headset keep its position reliably on glossy, repeating tiles?
4. Can guests aged 25 to 60 finish within 8 minutes without rushing?
5. Is being sent back amusing or tiresome after the third time?
6. Do too many guests tie on zero catches for a meaningful leaderboard?
7. Does a watching partner have enough to enjoy?
8. Can staff stop passers-by and luggage from crossing the 4 x 6 m area?

Said to the creator: I've drafted The Marble Gambit with 4 secrets and an exit doorway (5 checkpoints), 6 guard circles and an 8 minute cap, so each visit takes about 10 minutes. Three changes from your pitch to check: the guards' watch circles stay still rather than patrolling in rhythm, guests walk freely instead of moving like chess pieces, and the leaderboard ranks fewest times caught instead of fewest moves. Plan for staff to update the lobby screen and hand out vouchers. Please also test headset tracking and circle visibility on your actual marble before inviting guests.

## Build plan

1. **Game setup:** genre runner, Quest mixed reality, 1 player at a time, time limit 480 s, no turn limit. Walking only.
2. **Play area:** 4.0 m wide (x) by 6.0 m long (y). Origin is the near left corner. Keep about 0.3 m of extra space free outside the edges where the lobby allows. Mark the origin and one far corner discreetly so staff can align the layout the same way each time.
3. **Start:** (2.0, 0.5), facing up the room. Show the briefing: "Good evening, Knight. The house has been infiltrated. Do try to look like a guest."
4. **Checkpoints:** 5 in strict order, radius 0.30 m. Only the next one is bright. Slim brass rings for the secrets, a tall black and gold doorway for the portal.

| Order | Item | x, y (m) | Line on arrival |
|---|---|---|---|
| 1 | Sealed envelope | 0.6, 1.5 | The Queen's invitation. She did not send it. |
| 2 | Key | 3.4, 2.2 | Room 64. There is no Room 64. |
| 3 | Cipher card | 0.6, 3.5 | It reads: trust no bishop. They never come at you straight. |
| 4 | Microfilm | 3.4, 4.5 | Got it. Now leave as though you forgot your umbrella. |
| 5 | Exit portal | 1.5, 5.5 | Checkmate, discreetly. |

5. **Hazards:** 6 still circles, radius 0.35 m, deep red light with a rook or bishop silhouette.

| Hazard | x, y (m) | Silhouette | Job |
|---|---|---|---|
| H1 | 3.3, 0.8 | Rook | Introduces the danger, well off the route |
| H2 | 1.4, 2.6 | Bishop | Narrows the way to the cipher card |
| H3 | 2.4, 3.45 | Rook | Frames the routes to secrets 3 and 4 |
| H4 | 1.7, 4.4 | Bishop | Guards the direct way to the microfilm |
| H5 | 2.7, 5.45 | Rook | Guards the way to the portal |
| H6 | 3.5, 3.4 | Bishop | Discourages drifting along the right side |

6. **Intended routes** (clearance is from the walked line to the nearest red edge):
   - Start to 1 and 1 to 2: straight, wide, at least 0.5 m clearance.
   - 2 to 3: short route straight, 3.1 m, about 0.13 m clearance. Safe route via (0.9, 1.9), about 4.2 m, at least 0.25 m clearance.
   - 3 to 4: short route straight, 3.0 m, about 0.13 m clearance. Safe route via (1.3, 5.3), about 4.2 m, about 0.35 m clearance.
   - 4 to portal: straight is tight (about 0.12 m). A gentle bend via (2.4, 4.7) gives about 0.34 m.
   - The waypoints are for testing only. Do not draw them.
7. **Being caught:** add 1 to the caught count and show "A rook has noticed you. Back you go, with dignity." Use the same line for every circle. The guest walks back to the last ring reached, or to the start if none. Progress is kept. One entry into a circle must count only once. If the builder allows it, no further catches until the guest is back in that ring. If not, test every return walk so one mistake does not become two.
8. **Rules card before start:**
   - Walk, never run.
   - Collect the secrets in order. The bright ring is next.
   - Stay out of the red circles. Step in one and you are sent back.
   - Reach the doorway to escape.
   - If anyone or anything real is in your way, stop.
9. **Endings:**
   - Escaped: "Mission complete. The bar has been expecting you." Show the caught count.
   - Time up at 480 s or staff stop: "The lobby grows crowded. Your handler will extract you." No failure screen.
10. **Leaderboard:** weekly, escapes only, ranked by fewest times caught. Equal counts share a place. Time is not used. Initials or a code name only. Staff copy results to the lobby screen by hand unless a direct display is confirmed.
11. **Staff routine:** clear the area, align the layout, fit the headset, explain safety (1 min). After play, remove the headset and hand over the voucher for an escape, with any age check and a non-alcoholic option. A staff member watches the floor throughout.
12. **Test on the marble before opening:**
    - Position holds over 8 minutes on glossy, repeating tiles, with rings drifting no more than about 0.1 m.
    - Red circles read clearly under daytime and evening light.
    - The tight gaps feel fair. If not, reduce hazard radius from 0.35 m to 0.30 m.
    - Every return walk is comfortable.
    - If most guests tie on zero catches, increase hazard radius to 0.40 m and recheck all routes. This closes the tightest gaps to under 0.1 m.

Said to the creator: The build plan is ready, with positions for the 5 checkpoints and 6 guard circles on your 4 by 6 metre floor. The clearances are worked out on paper, so please walk them on the marble before guests do. Check two things early: whether the headset holds its position on glossy chequered tiles, and whether being sent back can pause further catches until the guest reaches the last ring. The guards are still circles, not moving patrols, and the weekly board ranks by fewest times caught.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":6,"time_limit_s":480,"turn_limit_s":null,"players_at_once":1}
