## Options

### 1. Ember Vault: Two-Key Dungeon Run
- **Genre:** runner
- **Pitch:** Two players, one online room, each on their own device, race through a shared fantasy dungeon route of 8 labelled checkpoints. Each checkpoint reveals a story beat and a locked door that needs both players to reach a matching rune before time runs out.
- **Core loop:** Run the route on your own device; reach your rune within the checkpoint timer; the partner's arrival unlocks the door; the story card advances; the next checkpoint's hazards get slightly faster.
- **Why it fits:** Runner with discovery and narrative fits the fantasy and story feelings. Shared door timing gives fellowship through real-time coordination over the network, not through a teamwork mechanic. The clock gives challenge. Works on PC and mobile with one-thumb or keyboard controls.

### 2. Warden Line: Shared Siege Defense
- **Genre:** battle
- **Pitch:** Two players defend a fantasy keep against waves of enemies online. Chapter 1 is fast fighting with grunts; later chapters add shields and a route choice for enemies. Each player controls one gate and can see the other's gate on a shared map. A named original boss closes the final chapter.
- **Core loop:** Hold your gate, clear the wave, call the next target over voice-free text or emote, then pick the gate the wave is pushing toward.
- **Why it fits:** Battle pairs well with fantasy and sensation, and the chapter structure lets the two players swap roles. Shared gates give fellowship. Each chapter raises one demand at a time, so challenge rises without stacking speed, count and goal size together.

### 3. Two-Knight Board Race: Cooperative Tactics Crossing
- **Genre:** tactics
- **Pitch:** Two knights cross a castle board in a shared online puzzle. Each player moves one knight on their own device, and the squares unlock only when both reach matching tiles. Boards are short and deal with time pressure, then add tables and cracked squares for planning.
- **Core loop:** Plan your knight's move, commit it, and wait for the partner's move to resolve the shared tile; repeat across rising boards.
- **Why it fits:** Tactics pairs with challenge and expression, giving several valid paths. The shared tiles create fellowship through timing. It is the most puzzle-heavy of the three, so the challenge comes from planning rather than reflexes.

Ruled out: custom (No need for a custom genre; the three shapes above already cover the creator's feelings. A custom shape would not be checked against the engine set and would add unplanned risk.)

## Pick

**Ember Vault: Two-Key Dungeon Run.** The creator wants real-time co-op toward one goal, challenge plus fellowship, and a story. The runner with two-key doors delivers all of this: each player races their own route but must meet at shared doors, which settles the unclear word 'together' as shared timing. It also suits PC and mobile controls well and carries the fantasy and narrative feelings the creator named.

Said to the creator: The engines have no real-time co-op, so this game is designed as a custom game using the design steps as a method. Your main wish, playing together online on PC and mobile toward one goal in real time, is kept in the picked option. Nothing in the design ends play at 720 seconds; the 12-minute length is the target to plan content for. The picked runner uses shared doors for coordination, not a teamwork mechanic like reviving or passing items. Two players are set for online play; battle and tactics also work with two players. Please choose between the three options, or tell me if you want a different theme.

## Prototype decisions

# Ember Vault: Two-Key Dungeon Run - Prototype Plan

## 1. Look
- Camera: walking height, looking along the route toward a glowing portal at the far end, framed by dungeon stone arches and ember-lit walls. [pt-ka-runner-camera]
- Two runners, one blue and one yellow, one a step ahead of the other, both heading to the same checkpoint. [pt-ka-two-player-race]
- One hazard and one checkpoint visible in the frame, no more.
- Palette: warm ember orange and deep stone grey, with blue and yellow for the two runners.
- Key art prompt is English only, ends with 'no text, logos or UI'.

## 2. Story beats (8 checkpoints)
Each checkpoint reveals one story card and one locked door. Labels use arrival verbs or story lines only. [st-label-safe-verbs]
1. 'The ember stirs in the first hall.' (reach)
2. 'Two runes were split long ago.' (find)
3. 'The vault door hums at the second stair.' (see)
4. 'Someone still carries the other key.' (story line)
5. 'A warden's warning cuts the hall in two.' (story turn)
6. 'Cross the fire bridge.' (cross)
7. 'The last rune waits beyond the gate.' (story line)
8. 'Light the vault.' (light, final door)

## 3. Flow with times (12 min play, the creator's planned length)
- 0:00 story card: the two players meet in the room and see the goal.
- 0:20 act 1, checkpoints 1-3: easy hazards, one at a time, teaching the door and timer.
- 3:00 act 2, checkpoints 4-6: hazard pairs, story turn at checkpoint 5.
- 6:00 calm stretch, about 60 s, no hazards, story reflection.
- 7:00 act 3, checkpoints 7-8: densest hazards, faster hazard speed each door.
- 11:00 final door and ending card.
- 12:00 score, time bonus, leaderboard.

Note: the 720 s length is the plan, not a limit. Nothing ends play at that moment unless the creator decides so.

## 4. Rules the player reads
- Run the route on your own device.
- Reach your rune within the checkpoint timer.
- When both players reach their rune at the same door, the door opens.
- If your partner has not arrived when your timer runs out, the door stays shut and you wait with a short hold before the next try. (Choice made safe either way.)
- Each door makes the next checkpoint's hazards slightly faster.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard hit.
- +300 for finishing all 8 checkpoints.
- Time bonus based on the seconds left on the final door.
- Shared score for the pair, shown on a live leaderboard between rooms. [gn-territory-control-as-checkpoint-race]

## 6. Ending
- Both players reach the final door together: the vault opens and the ending card plays.
- If a timer runs out before a player finishes, the run ends for that player with a partial score and a short line of story. The partner still sees the shared score. (Assumed rule, to be confirmed by the creator.)
- Race vs together: this brief is fellowship plus challenge, so the mode is shared-goal co-op, not a pure race. [gn-runner-race-vs-together]

## 7. Playtest questions
- Is the two-player timing (waiting for the partner) fun or frustrating at checkpoint 3?
- Do the story cards make players want to keep going?
- Is the 12-minute length right, or does it drag in the calm stretch?
- Do the hazards get hard enough by act 3 without becoming unfair?
- Can each player understand the door rule in the first 20 seconds?
- Does the one-thumb and keyboard control work on both PC and mobile?

Said to the creator: Here is the prototype plan for Ember Vault. The design uses 8 checkpoints in one 12-minute run, with two players on one shared route. Each checkpoint has a story card and a locked door that opens only when both players reach their rune. I used the runner camera and two-player key art cards for the look, and the safe-verb label card for the checkpoint labels. The 720 s length is the plan you gave, not a hard limit; nothing ends play at that moment unless you decide so. Open question: if one player's timer runs out before they finish, the plan assumes their run ends with a partial score while the partner still sees the shared score. Please confirm, because the rule for players who do not finish depends on whether a clock can end a run early. I also used the territory-to-checkpoint race card to shape the shared scoring, which keeps the rivalry party-friendly and the score as +100 per checkpoint, -25 per hazard, and +300 for finishing. The game is a shared-goal co-op with a live leaderboard, not a pure race, because your brief asks for fellowship and teamwork.

## Build plan

1. Game: Ember Vault: Two-Key Dungeon Run, a shared-goal online co-op runner for two players in one room on PC (keyboard) and mobile (one-thumb). Each player runs their own route on their own device.
2. Session length target: 720 s (12 min). This is a content-planning length, not a hard limit; play continues until the creator ends it.
3. Route: 8 checkpoints in order. Each checkpoint shows a story card and a locked door.
4. Checkpoint labels use arrival verbs or story lines only: 'The ember stirs in the first hall.' (reach), 'Two runes were split long ago.' (find), 'The vault door hums at the second stair.' (see), 'Someone still carries the other key.' (story line), 'A warden's warning cuts the hall in two.' (story turn), 'Cross the fire bridge.' (cross), 'The last rune waits beyond the gate.' (story line), 'Light the vault.' (light, final door). Each label shows about 2 s on arrival.
5. Door rule: each player reaches their rune within the checkpoint timer. The door opens only when both players have reached their rune at the same door.
6. Partner wait: if a player's timer runs out before the partner arrives, the door stays shut and that player gets a short hold (about 3 s) before the next try. Choice is safe either way; no penalty beyond the hold.
7. Timer: each checkpoint has its own timer; each door makes the next checkpoint's hazards slightly faster.
8. Hazards: 6 total, spread across the acts. Act 1 (checkpoints 1-3): easy, one at a time, teaching the door and timer. Act 2 (checkpoints 4-6): hazard pairs, story turn at checkpoint 5. Calm stretch around 6:00 with no hazards for about 60 s. Act 3 (checkpoints 7-8): densest hazards, speed increases at each door. Keep difficulty rising at every stage and never unfair.
9. Scoring: +100 per checkpoint reached; -25 per hazard hit; +300 for finishing all 8 checkpoints; time bonus from seconds left on the final door; shared pair score shown on a live leaderboard between rooms.
10. game.rules: 3 to 5 short lines naming the story items, e.g. 'Reach your rune before the timer.', 'Both runners must reach the same door.', 'Each hazard hit costs 25.', 'Finish all 8 doors for +300.'
11. Ending: both players reach the final door together, the vault opens and the ending card plays. If one player's timer runs out before finishing, that run ends with a partial score and a short story line; the partner still sees the shared score. (Assumed rule, to be confirmed by the creator.)
12. Look: walking-height camera along the route toward a glowing portal, framed by dungeon stone arches and ember-lit walls; palette warm ember orange and deep stone grey, with blue and yellow runners. Show exactly one hazard and one checkpoint in frame. Key art prompt in English ends with 'no text, logos or UI'.
13. Controls: keyboard for PC, one-thumb for mobile, same rules on both.
14. Playtest checks to add to the build: partner-wait fun at checkpoint 3; story cards keep players going; 12-minute length versus the calm stretch; hazard difficulty in act 3; door rule understood in the first 20 s; controls on both devices.

Said to the creator: I built the Ember Vault plan as a two-player online runner with 8 labelled checkpoints and a shared door that opens only when both players reach their rune. The 12-minute length is a planning target, not a limit. Labels use arrival verbs or story lines so they never ask for an action the player cannot do. Scoring follows your numbers: +100 per checkpoint, -25 per hazard hit, +300 for finishing, plus a time bonus, with a shared live leaderboard. The partner-wait hold, the partial-score ending when a timer runs out, and the hazard count of six are my choices; please confirm the partial-score ending, since it is an assumed rule in the approved plan. I used a PC and mobile runner design and kept the feeling of challenge, fellowship, fantasy, and story.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7eea187; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":8,"hazards":6,"time_limit_s":null,"turn_limit_s":null,"players_at_once":2}

**Options:** Keep three shapes that differ on genre, goal, way of playing with others and time: [rv-options-list-more-than-you-keep]; Settle 'together' as shared timing and doors, not a teamwork mechanic: [th-mda-fellowship]; Choose the runner by the creator's desired feelings of challenge, fellowship, fantasy and story: [un-use-desired-feelings-to-choose-the]; Pair runner with discovery and narrative for the picked option: [th-mda-pairs-that-work]; Treat group play as a separate decision from difficulty; no solo-as-social claim: [th-social-is-a-separate-decision]; Raise one demand per chapter in the battle option instead of stacking them: [pt-grade-challenge-axes-apart]; Keep online co-op as two players at once, as the creator chose: none; 720 s treated as a content-planning length, not a limit: none; Tactics option pairs with challenge and expression and puts the gate on shared tiles: [th-mda-pairs-that-work]

**Prototype:** Look: walking-height camera looking down the route toward the portal: pt-ka-runner-camera; Look: two runners, one blue and one yellow, one a step ahead: pt-ka-two-player-race; Checkpoint labels use arrival verbs or story lines only: st-label-safe-verbs; Scoring: +100 per checkpoint, -25 per hazard, +300 for finishing, shared live leaderboard: gn-territory-control-as-checkpoint-race; Shared-goal co-op with live leaderboard, not a pure race: gn-runner-race-vs-together; Flow: 8 checkpoints in acts across 12 minutes with a calm stretch in the middle: pt-flow-runner-8min; Door rule: partner arrival unlocks the door; a missed timer keeps it shut (assumed, to confirm): none; Run length of 720 s kept as the plan, not a limit: none

**Build:** Runner core loop: run route, reach checkpoint in timer, touch next target: th-core-loop-per-genre; Score rules: +100 per checkpoint, -25 per hazard, +300 finish, time bonus, 3-5 short rules naming story items: gn-runner-scoring; PC keyboard controls, same rules on both devices, void floor visual hook kept optional: gn-runner-pc; Checkpoint labels use arrival verbs or story lines only: st-label-safe-verbs; Leaderboard for shared pair score between rooms: cs-pc-gamers; Story-first narrative in labels and ending; gentle start with rising difficulty by act: cs-pc-fantasy-story; Session length 720 s as planning target, not a limit: none; Two players at once, online co-op shared goal: none; Six hazards, calm stretch at 6:00, act structure: none; Partner-wait hold of about 3 s and partial-score ending (assumed rule, flagged for creator): none
