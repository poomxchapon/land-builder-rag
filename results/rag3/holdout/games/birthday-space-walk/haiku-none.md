## Options

### 1. Planet Hopper Runner
- **Genre:** runner
- **Pitch:** Arlo guides a cheerful space explorer along a glowing path of checkpoints from planet to planet, hopping over sparkly space puddles and bouncing around grumpy little comets, until he reaches the glowing door at the end.
- **Core loop:** Walk forward with the arrow keys, pass each planet checkpoint, dodge a space puddle or grumpy comet, and if one gets you, pop back to the last checkpoint and try again as many times as you like.
- **Why it fits:** Runner is a walk through ordered checkpoints with hazard circles that send the player back, which matches his request for gentle retries, and it ends at a portal, which matches the glowing door. Arrow keys on the family laptop work directly, and the same game can be walked in Quest mixed reality or taken in turns by six friends while others watch on the TV.

### 2. Comet Chase Battle
- **Genre:** battle
- **Pitch:** Arlo's explorer duels a single friendly space boss in sword chapters, trading sparkly hits until the boss waves a white flag and opens the door.
- **Core loop:** Swing the sword in timed exchanges with a fixed boss across several chapters, winning each round to advance toward the door.
- **Why it fits:** Battle is built around one fixed boss, which goes against the request for nothing scary and no monsters, and fighting turns against a foe clashes with the cheerful, non-combat feel Arlo's family wants. Turn-taking with friends would also leave most kids waiting.

### 3. Planet Puzzle Path
- **Genre:** tactics
- **Pitch:** On small 6 by 8 boards, Arlo moves a chess-piece explorer across planet tiles while sparkly guards step to a beat, reaching the glowing door by avoiding their paths.
- **Core loop:** Move a piece one tile at a time while guards advance on a steady rhythm, planning routes so the explorer slips past each guard to reach the door.
- **Why it fits:** Tactics fits the planet theme, but its beat-driven guards and planning demands are a poor match for a 7 year old who wants to just walk and dodge, and the board-based puzzle would be harder to pass around six friends in quick turns.

Ruled out: battle (Built around a fixed boss and sword fights, which conflicts with the no-monsters, nothing-scary request and the calm birthday feel.); tactics (Beat-timed guards and planning puzzles are too demanding for a 7 year old and hard to share quickly among six friends.)

## Pick

**Planet Hopper Runner.** Runner gives the simplest arrow-key walk, lets Arlo go back to a checkpoint with no timer or penalty, has no enemies with teeth, and can end with a cheer and a Happy Birthday Arlo message at the door, which all match the brief best.

Said to the creator: Going with a planet-hopping runner: Arlo steers the explorer with the arrow keys from checkpoint to checkpoint, and bumping a space puddle or grumpy comet just sends him back to the last checkpoint with no timer. Reaching the glowing door brings a cheer and a Happy Birthday Arlo message. Friends can take turns with the others watching on the TV.

## Prototype decisions

# Planet Hopper Runner: Prototype Decisions

1. **Look**
   - Bright, cartoon-style space backdrop with soft pastel planets and twinkling stars.
   - Friendly explorer character in a round helmet with a big smile.
   - Glowing checkpoint planets lined up along a shining path.
   - Hazards are sparkly space puddles (blue, bubbly) and grumpy little comets (round, with cute frowning faces). Nothing with teeth or scary shapes.
   - Final glowing door shimmers in rainbow colors.

2. **Story beats**
   - The explorer starts on a home planet and waves hello.
   - Each checkpoint planet is a small stop with a short cheerful line about that planet (for example, "Mars is red and dusty!").
   - The explorer hops over puddles and bounces past comets on the way.
   - At the last stop, the glowing door opens and the explorer steps through.
   - Ending screen says "Happy Birthday Arlo!" with a cheer.

3. **The flow, with times**
   - 0:00 to 0:10: Title card and a wave from the explorer.
   - 0:10 onward: Player walks with arrow keys through the path. Roughly 5 planet checkpoints, about 30 to 45 seconds per segment.
   - When a hazard is hit: short bounce animation (about 1 second), then the explorer pops back to the last checkpoint with a sparkle.
   - Expected full run for a first-time player: about 4 to 6 minutes, including retries.
   - Finish: glowing door opens (about 5 seconds), cheer and "Happy Birthday Arlo!" message.
   - No timer is shown or enforced anywhere.

4. **Rules the player reads**
   - Arrow keys walk forward and sideways.
   - Touch a planet checkpoint to save your spot.
   - Bumping a sparkly puddle or grumpy comet sends you back to your last planet. Try again as many times as you like.
   - Reach the glowing door to finish.
   - Text is kept to one short line per rule, read aloud or shown with pictures for young players.

5. **Scoring**
   - No score and no winner. Every player who reaches the door gets the same cheer.
   - Optional small star sparkle collected along the path for fun, with no effect on finishing.

6. **What happens at the end**
   - Glowing door opens, confetti and a cheer sound play.
   - Screen shows "Happy Birthday Arlo!" then offers Play Again.
   - Friends can take turns; each player who finishes gets the cheer.

7. **Playtest questions**
   - Can a 6 to 8 year old hold the arrow keys and walk without help?
   - Is the bounce-back gentle enough that a child does not feel upset?
   - Are the puddles and comets clearly readable as silly rather than scary?
   - Does a full run feel short enough for a party turn, roughly 5 minutes?
   - Do the planet lines hold attention or get skipped?
   - Does the group cheer at the door feel satisfying across turns?

**Plan numbers:** 5 planet checkpoints as units, 6 hazards placed along the path, no time limit, no turn limit, 1 player at once for the prototype.

Said to the creator: I've written the prototype plan for Planet Hopper Runner: five planet checkpoints, six gentle hazards (sparkly puddles and grumpy comets), no timer of any kind, and a Happy Birthday Arlo ending with a cheer for everyone who reaches the door. The prototype starts with one player at a time, which suits the keyboard setup; turn-taking for the party can come after the first playtest.

## Build plan

1. **Genre:** runner. Single player at a time, keyboard arrow keys, PC build (Quest mixed reality is out of scope for this step).
2. **Planet checkpoints:** 5 units, placed in order along one forward path, starting at the home planet.
3. **Hazards:** 6 total along the path, mixing sparkly space puddles (blue, bubbly) and grumpy comets (round, cute frowning faces). Nothing with teeth or scary shapes.
4. **Hazard response:** on hit, play a bounce animation of about 1 second, then return the explorer to the last checkpoint with a sparkle.
5. **Checkpoint behavior:** touching a planet saves the player's spot. Each planet shows a short cheerful line about that planet (e.g., "Mars is red and dusty!").
6. **Movement:** arrow keys walk forward and sideways.
7. **Start:** title card with a wave from the explorer, about 10 seconds.
8. **Finish:** glowing rainbow door opens over about 5 seconds, then confetti and a cheer sound play, followed by the "Happy Birthday Arlo!" message and a Play Again option.
9. **Timers:** none. No clock shown or enforced anywhere.
10. **Turn limit:** none.
11. **Scoring:** none. Optional small star sparkles along the path, with no effect on finishing.
12. **Text:** one short line per rule, shown with pictures or read aloud.
13. **Target run length:** about 4 to 6 minutes for a first-time player including retries.
14. **Visual style:** bright pastel cartoon space backdrop with twinkling stars, friendly explorer in a round helmet with a big smile.

Said to the creator: The build plan is set for Planet Hopper Runner: 5 planet checkpoints, 6 gentle hazards, no timer and no turn limit, one player at a time on the keyboard. Hitting a puddle or comet just bounces the explorer back to the last planet, and the finish is a glowing door with a cheer and a Happy Birthday Arlo message. Ready for the next step whenever you are.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
