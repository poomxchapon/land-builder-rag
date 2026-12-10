## Options

### 1. Best Man Bridge Run
- **Genre:** runner
- **Pitch:** A silly obstacle course through the castle grounds. Guests run checkpoints in order, dodging hazard circles that send them back a step, with the portal at the end where the newlyweds wait. Played on a laptop on the venue TV with keyboard controls, so each guest gets a quick, funny turn.
- **Core loop:** Reach the next checkpoint, dodge hazard circles, get sent back when hit, repeat until the portal. Four-minute turns hand off to the next guest from where the last one died.
- **Why it fits:** Runner fits short turns and a crowd of mixed ages, since anyone can grasp it in seconds. The leaderboard works well for the centrepiece race, and the hazard resets give plenty of laughs without any gore.

### 2. Pompous Knight Duel
- **Genre:** battle
- **Pitch:** A chaptered sword fight through the castle that ends with one fixed boss, a pompous knight who taunts the player. The boss can be styled as the best man if the design allows it.
- **Core loop:** Fight through a few chapters of enemies, then face the knight. Turns hand off between guests, though each chapter adds time before a player gets to the boss.
- **Why it fits:** Matches the sword and castle theme and the pompous-knight joke. However, chapters are long and the fixed boss makes the four-minute turns feel slow for guests who only get one try.

### 3. Guard Beat Puzzle
- **Genre:** tactics
- **Pitch:** Chess-piece puzzles on small boards where guards move to a beat. Guests plan moves to slip past them toward the goal.
- **Core loop:** Study the board, plan a route, move on the beat, and reset when a guard catches you. Puzzle levels run in sequence.
- **Why it fits:** Interesting for planning, but it lacks the castle-fighting feel of the pitch, and the puzzle skill needed makes it harder for a room of mixed ages to enjoy at a reception.

Ruled out: battle (A single fixed boss after several chapters makes each four-minute turn slow and ties progress to one fight, which works poorly for many short turns and a distance leaderboard.); tactics (Puzzle planning demands more skill and time than a reception crowd of mixed ages will want, and it drops the sword-fighting fun the couple asked for.)

## Pick

**Best Man Bridge Run.** Runner suits the room best: it is the quickest to pick up for guests aged 6 to 85, its hazard-and-checkpoint format fits four-minute turns with handoffs at the point of death, and the furthest-distance leaderboard decides the centrepiece winner cleanly. The castle and sword theme can carry through the art and the portal at the end, while a best-man-styled portal keeper can keep the romance and comedy going.

Said to the creator: I picked the runner option, a castle obstacle course ending at a portal, because it fits short guest turns and the furthest-distance leaderboard for the centrepiece. The sword theme and comedy can stay, but the game will be a run through checkpoints, not a fight with a final boss. The boss you asked for is not part of this genre, so the best man may be a portal keeper or appear as a silly cameo instead. Playing on a laptop with keyboard controls works well for this plan.

## Prototype decisions

# Best Man Bridge Run: Prototype Decisions

1. **Look**
   - A bright, storybook castle grounds: grass, a stone bridge, flags, and a golden portal at the far end.
   - The player is a small cartoon guest in a sash holding a napkin as a banner.
   - Hazard circles are drawn as spinning hula hoops or cake plates, cheerful and clearly non-threatening.
   - The boss-free runner uses a pompous knight NPC standing at the final checkpoint as a comic gatekeeper. Its look can be swapped for a best man lookalike if the creator supplies a portrait.

2. **Story beats**
   - Opening card: "The newlyweds are waiting at the portal. Get past the castle guard and make it on time for the first dance!"
   - Each checkpoint shows a short one-line joke from the knight (for example, "Halt! Only those with a good toast may pass!").
   - The portal scene: the couple cheers, confetti falls, and the centrepiece is awarded to the top scorer.

3. **The flow, with times**
   - 0:00 to 0:10: Title card and a 3-second control reminder.
   - Each run: the player walks through ordered checkpoints. The first run starts at the gate.
   - When hit by a hazard circle, the player is sent back one checkpoint step with a short comedic splat, then continues.
   - Turn limit: 4 minutes per guest. At 4:00, the turn ends and the next guest starts from where the previous guest died (the last checkpoint reached).
   - Reaching the portal ends the run early with a celebration.

4. **The rules the player reads**
   - "Arrow keys or WASD to move. Space to hop."
   - "Touch a spinning hoop and you go back one step. Reach the portal to win!"
   - "You have 4 minutes. Make it count!"

5. **Scoring**
   - Points for each checkpoint reached, plus a bonus for speed on the final stretch.
   - Each hazard hit costs a small penalty, but never a full reset.
   - The leaderboard ranks each guest's personal best distance on their own copy.

6. **What happens at the end**
   - Reaching the portal gives a fanfare, a joke from the knight, and the score posted to the leaderboard.
   - At the end of the reception, the top leaderboard entry wins the centrepiece.

7. **Playtest questions**
   - Do guests understand the hazard-back rule within one attempt?
   - Is 4 minutes enough for a 6-year-old and an 85-year-old to feel they got a fair go?
   - Does the hand-off from the previous death point feel fair and funny?
   - Do the knight's jokes land at a loud venue with background noise?
   - Is the leaderboard clear enough to motivate a second attempt?

**Plan numbers:** 6 checkpoints (units), 9 hazard circles, 4-minute turn limit, no overall time limit, 1 player at a time.

Said to the creator: I've drafted the prototype for Best Man Bridge Run: six checkpoints through the castle grounds, nine hazard circles that send guests back one step, and a 4-minute turn per guest that hands off from where the last player died. The pompous knight can be a stand-in for the best man, and the leaderboard decides the centrepiece.

## Build plan

1. Genre: runner (PC keyboard; Quest mixed reality optional).
2. Units: 6 ordered checkpoints, the first at the gate, the last leading to the portal.
3. Hazards: 9 spinning hula-hoop or cake-plate circles, placed between checkpoints.
4. On hazard hit: send player back one checkpoint step, show a short comedic splat, then continue. Small score penalty, no full reset.
5. Turn limit: 240 seconds per guest. At timeout, the next guest starts at the last checkpoint reached by the previous guest.
6. Time limit: none (null).
7. Players at once: 1.
8. Title card: 10 seconds, including a 3-second control reminder.
9. Controls text: "Arrow keys or WASD to move. Space to hop."
10. Rules text: "Touch a spinning hoop and you go back one step. Reach the portal to win!" and "You have 4 minutes. Make it count!"
11. Opening card: "The newlyweds are waiting at the portal. Get past the castle guard and make it on time for the first dance!"
12. Checkpoint jokes: one-line knight quip at each checkpoint (e.g., "Halt! Only those with a good toast may pass!").
13. Gatekeeper: pompous knight NPC at final checkpoint; swappable look for a best man portrait if supplied.
14. Look: bright storybook castle grounds, grass, stone bridge, flags, golden portal at far end; player is a small cartoon guest in a sash holding a napkin banner.
15. Scoring: points per checkpoint reached, speed bonus on final stretch, small penalty per hazard hit.
16. Leaderboard: each guest's personal best distance on their own copy, ranked.
17. Portal ending: fanfare, knight joke, confetti, score posted to leaderboard, centrepiece to top scorer.
18. Tone: romantic comedy, no gore.
19. Playtest checks: hazard-back rule understood in one attempt; 4 minutes fair for ages 6 to 85; hand-off feels fair and funny; knight jokes audible over venue noise; leaderboard motivates a second attempt.

Said to the creator: Your runner plan is set: 6 checkpoints, 9 hazard hoops, a 4-minute turn for each guest, and no overall time limit. Each guest starts where the last one died, and the top personal best wins the centrepiece. The knight's jokes and the storybook castle look are in place, and the knight can be swapped for a best man lookalike if you send a portrait.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":6,"hazards":9,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}
