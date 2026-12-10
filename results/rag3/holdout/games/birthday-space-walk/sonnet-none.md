## Options

### 1. Arlo's Planet Hop
- **Genre:** runner
- **Pitch:** A cheerful space explorer walks from planet to planet, dodging space puddles and grumpy comets, until a glowing door opens with Happy Birthday Arlo.
- **Core loop:** Use the arrow keys to walk to the next planet checkpoint, steer around the hazard circles, and if you touch one, hop back to the last planet and try again with no limit and no clock.
- **Why it fits:** It matches the pitch almost exactly: arrow keys, gentle hazards, unlimited retries, and a door at the end. Runs are easy to take in turns while friends watch on the TV.

### 2. Moon Rocket Chess Hop
- **Genre:** tactics
- **Pitch:** The explorer hops like a chess piece across starry boards, slipping past sleepy comets that drift on a beat.
- **Core loop:** Pick a move on a 6 x 8 board, watch where the comets will drift next, and reach the glowing door square.
- **Why it fits:** It can be calm and untimed, but planning chess-style moves is harder for 6 to 8 year olds and is less like walking from planet to planet.

### 3. Comet Parade Walk
- **Genre:** runner
- **Pitch:** A short, sparkly party version where each friend walks a brief trail past a few big, slow-to-learn puddles to the birthday door.
- **Core loop:** Walk through a few planets with wide safe paths, reach the door, get a cheer, and pass the laptop to the next child.
- **Why it fits:** Short turns keep six or seven children from waiting too long, though Arlo may finish it quickly when playing alone.

Ruled out: battle (A sword fight against a boss is the opposite of your wish for nothing scary and no monsters.); custom (The tool does not build other kinds of game, and the walking game already covers what you asked for.)

## Pick

**Arlo's Planet Hop.** It is the game you described. Keeping the route fairly short, with roomy paths and checkpoints at each planet, makes it work both for Arlo on his own and for party turns.

Said to the creator: The planet walk fits well: arrow keys, no timer, and as many tries as he likes. One child plays at a time while the others watch, and there is no need for a winner or leaderboard. Hazards work as circles that send the explorer back to a checkpoint, so we can dress them as space puddles or grumpy comets. I have not yet confirmed that the tool can show your own words, Happy Birthday Arlo, on the ending screen, or play a cheer, so please treat those as wishes to check before the party.

## Prototype decisions

# Arlo's Planet Hop: prototype decisions

## 1. Look
- Bright cartoon space: a deep blue and purple sky (not black), with lots of twinkly stars.
- The player is a small, round space explorer with a big helmet.
- Six planet checkpoints, each with its own colour and feature so they are easy to name: red, orange, blue, green, a ringed yellow one and a pink one.
- Eight hazard circles: five purple space puddles and three grumpy comets. The comets pout and frown, with no teeth or claws.
- The end is a large glowing door (the portal) with sparkles around it.
- Planets and hazards differ in size and shape as well as colour, and the next planet glows.

## 2. Story beats
1. "Explorer, the glowing door is waiting! Hop from planet to planet to reach it."
2. Planets 1 and 2: an easy start with wide paths.
3. Planets 3 and 4: the puddles appear in pairs.
4. Planets 5 and 6: the grumpy comets join in.
5. The door: "You made it! Happy Birthday Arlo!"

## 3. Flow with times
These times are estimates to check in playtesting. There is no clock in the game.

| Part | What happens | Estimated time |
|---|---|---|
| Start | Read the rules aloud, try the arrow keys | 15 s |
| Planets 1 and 2 | No hazard before planet 1, one puddle before planet 2 | 20 s |
| Planets 3 and 4 | Two puddles on each stretch | 35 s |
| Planets 5 and 6 | One comet before planet 5, one comet before planet 6 | 30 s |
| Door | One last comet with plenty of room, then the cheer | 20 s |

One turn is about 2 minutes. Seven children (Arlo and six friends) need about 15 minutes, including swapping seats.

## 4. Rules the player reads
- Use the arrow keys to walk.
- Visit the glowing planet next.
- Puddles and comets send you back to your last planet.
- Try as many times as you like!

## 5. Scoring
None. No points, no timer, no count of retries, no leaderboard and no winner.

## 6. What happens at the end
The explorer reaches the glowing door and the screen says "Hooray! You made it! Happy Birthday Arlo!" Every child gets the same cheer. Then the next child starts again from the beginning. The friends watching can clap and cheer too.

## 7. Playtest questions
- Can Arlo finish without an adult helping?
- Are the gaps around hazards wide enough for a 6 year old using arrow keys?
- Does going back to the last planet feel fine, or does any stretch make him upset?
- Is it clear which planet comes next?
- Do the comets look grumpy and funny, not scary?
- Can children watching on the TV see the explorer and hazards from the sofa?
- Does one turn stay near 2 minutes, so nobody waits too long?

Said to the creator: I've planned Arlo's Planet Hop with 6 planets, 5 space puddles, 3 grumpy comets and a glowing door that says Happy Birthday Arlo. There is no timer, score or winner, and he can retry as often as he likes. I estimate about 2 minutes per turn, or about 15 minutes for all seven children. Before the party, let Arlo try it once to check the gaps are wide enough, and test that your laptop shows properly on the TV.

## Build plan

# Arlo's Planet Hop: build plan

All sizes and speeds are starting values to tune in playtesting. Units are metres on a flat play field, with x running left to right and y running bottom to top.

1. **Genre and device:** runner, PC keyboard (arrow keys only), one player at a time, shown on the laptop and mirrored to the TV.
2. **Field and camera:** 32 wide by 18 high (16:9). A fixed camera shows the whole field, with no scrolling.
3. **Explorer:** small round body with a big helmet, drawn 1.4 across, collision radius 0.5. Speed is 3 per second. It stops as soon as the keys are released. Diagonals move at the same speed. It cannot leave the field.
4. **Start:** position (2, 3).
5. **Planet checkpoints, in order** (touch radius 1.4, only the next one counts and it glows and pulses):
   1. Red with craters, (7, 4)
   2. Orange with stripes, (13, 3.5)
   3. Blue with swirls, (20, 5)
   4. Green with leafy patches, (27, 4)
   5. Yellow with a ring, (27, 12)
   6. Pink with heart spots, (18, 13)
6. **Portal:** a large glowing door with sparkles at (4, 13), touch radius 1.5. It opens only after planet 6.
7. **Hazards (8, all still):** puddles are flat wavy purple blobs. Comets are round with a tail and a pouty frown, with no teeth or claws. The hit circle is the radius given, and the art is never smaller than it.

| # | Type | Stretch | Position | Radius |
|---|---|---|---|---|
| H1 | Puddle | planet 1 to 2 | (10, 4.8) | 0.9 |
| H2 | Puddle | planet 2 to 3 | (15.5, 5) | 0.9 |
| H3 | Puddle | planet 2 to 3 | (17.5, 3.3) | 0.9 |
| H4 | Puddle | planet 3 to 4 | (22.5, 3.5) | 0.9 |
| H5 | Puddle | planet 3 to 4 | (24.7, 5.5) | 0.9 |
| H6 | Comet | planet 4 to 5 | (27, 8) | 1.0 |
| H7 | Comet | planet 5 to 6 | (22.5, 12.5) | 1.0 |
| H8 | Comet | planet 6 to door | (11, 13) | 1.0 |

8. **Fairness check:** every hazard is clear of every planet's touch circle, so nobody returns into danger. Each stretch must leave a path at least 2.5 wide around its hazards. Recheck this if anything is moved or resized.
9. **On a hit:** a soft boing and a sparkle, then the explorer reappears at the last planet touched (or the start) within 1 second. Visited planets stay visited. Retries are unlimited and not counted. Ignore arrow input until the explorer reappears, and require a fresh key press so a held key does not walk straight back in.
10. **On reaching a planet:** a happy chime and a burst of stars, then the glow moves to the next one. After planet 6 the door lights up.
11. **No clock or score:** no time limit, turn limit, points, retry count or leaderboard.
12. **Screen text:**
    - Start: "Explorer, the glowing door is waiting! Hop from planet to planet to reach it."
    - Rules: "Use the arrow keys to walk. Visit the glowing planet next. Puddles and comets send you back to your last planet. Try as many times as you like!"
    - End: "Hooray! You made it! Happy Birthday Arlo!"
13. **Turns:** pressing any arrow key starts from the start screen. The end screen shows confetti and a cheer for at least 5 seconds, then offers "Next explorer: press Space", which resets everything.
14. **Look and sound:** deep blue to purple sky with twinkling stars, bright cartoon colours, cheerful sounds only. Text is at least 5% of screen height so it can be read from the sofa.
15. **Playtest:** time one turn (aim for about 2 minutes, including reading the rules and any retries). Walking the route without mistakes takes well under 1 minute. Check that Arlo can finish alone, the gaps feel wide enough, the comets look funny and the TV view is clear.

Said to the creator: I've written the build plan for Arlo's Planet Hop: six planets, five puddles, three grumpy comets and the glowing door with his birthday message. There's no clock or score, and a bump just pops him back to the last planet. The hazards stay still to keep it gentle. The sizes and speed are starting guesses, so let Arlo try it before the party. A clean walk is under a minute, so seven turns may go quicker than the 15 minutes estimated. Apart from the arrow keys, someone presses Space to start the next child's turn.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":8,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
