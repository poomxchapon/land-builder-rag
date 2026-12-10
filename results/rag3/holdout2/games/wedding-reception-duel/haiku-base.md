## Options

### 1. Castle Run with Hazard Hops
- **Genre:** runner
- **Pitch:** A silly walking course through a castle courtyard, with 8 labelled checkpoints and wobbly hazard circles that send the guest back a few steps. The portal at the end is the 'bride and groom's reception hall'.
- **Core loop:** Walk to each checkpoint in order, dodge hazard circles, reach the portal. Score is +100 per checkpoint, minus 25 per hazard step, plus a finish bonus.
- **Why it fits:** Quick to pick up for ages 6 to 85 and naturally shared in race mode: everyone runs their own copy on a wall leaderboard, so furthest-on-own-copy is the winning rule. Keyboard controls suit a laptop on a TV.

### 2. Chapter Sword Brawl with a Best-Man Boss
- **Genre:** battle
- **Pitch:** Three short chapters of silly castle guards, then a pompous crowned knight boss. Chapter goals vary between clear and collect so tired arms get a rest before the boss.
- **Core loop:** Swing the sword with left click, move with WASD. Clear or collect in each chapter, then fight the boss. Score from kills, cleared chapters, and a speed and health bonus on a win.
- **Why it fits:** Gives the wedding its sword-and-castle fun with a clear final fight. Battle has no time limit, so a four-minute turn is a cutoff only if the player runs out of time, and the boss is fixed in look, so the pompous knight is the boss.

### 3. Six-Board Knight Chess Trial
- **Genre:** tactics
- **Pitch:** A knight crosses 6 x 8 boards capturing targets in order while guards sweep attacked squares on a beat. Boards grow harder until the last one.
- **Core loop:** Click squares with the mouse to capture targets in order before guards catch you. Each board adds targets, guards and cracked squares. Score is boards cleared, then time.
- **Why it fits:** Gives a shared visible board for spectators to cheer, and a clear ranking by boards cleared and time. It is the least like the other two, so it differs on genre, goal and time.

## Pick

**Castle Run with Hazard Hops.** The runner fits a laptop on a TV with keyboard controls and needs the least practice, so guests of every age can take a turn in four minutes. Race mode with a wall leaderboard delivers the creator's rule of whoever gets furthest wins. The battle option is the more fitting for the sword theme but keyboard-and-sword is harder for tired arms and kids across many turns.

Said to the creator: Your 240-second turn is longer than any runner course can take: the longest route is finished in about 41 seconds on a clean run, so the timer will rarely decide a turn and the winner will be decided by distance and score. I suggest a turn of about 40 seconds if you want the timer to matter, or keep 240 seconds and let the score decide. The choice is yours. Also, the game is a runner rather than a sword fight, so the sword theme is kept as a story reskin. If you want the sword battle with the pompous knight boss, that is the battle option.

## Prototype decisions

# Castle Run with Hazard Hops: prototype

## 1. Look
- Genre: runner, on PC with the keyboard on a laptop connected to a TV.
- Setting: a silly storybook castle courtyard. Towers, a gatehouse, a drawbridge, a banner hall and a throne dais, with invented heraldry (a fox and a star).
- Palette: warm stone greys, bright banners, a soft evening sky. Hazards are wobbly, brightly coloured circles that read clearly from a distance on a TV.
- Tone: romantic comedy and laughter, no gore.

## 2. Story beats
- Intro card (0:00): a wobbly royal announcement that the bride and groom's reception hall is at the far end of the castle, and that guests must find their way through.
- Checkpoint labels use arrival verbs only: 1 "Pass the gatehouse", 2 "Cross the drawbridge", 3 "Visit the courtyard well", 4 "Greet the fox banner", 5 "Find the jester's hat" (story turn), 6 "Light the great hall", 7 "Ring the tower bell", 8 "Reach the throne dais". Each label is shown for about 2 s on arrival.
- The final portal is the bride and groom's reception hall.
- The story turn at checkpoint 5 is a comic line about a jester who has swapped places with the best man.

## 3. Flow (4 min per go, 8 checkpoints)
- 0:00 intro card.
- 0:15 act 1, checkpoints 1-3, open easy path with few hazards.
- 1:30 act 2, checkpoints 4-5, hazard pairs and the story turn.
- 2:30 calm stretch toward checkpoint 6, no hazards.
- 3:00 act 3, checkpoints 6-8, denser hazards.
- 3:50 portal, score and bonus if reached.
- 4:00 time-out at 240 s, leaderboard. Whoever is still on the route is shown how far they got, with a kind line, and the next guest takes over from where the previous one died.
- Key moment (the story turn at checkpoint 5) sits before two thirds of the route, so slow players still meet it.

## 4. Rules the player reads
- Walk to each checkpoint in order. Keep out of the wobbly circles; a hit sends you back a few steps.
- Reaching the portal ends the go early.
- If time runs out, your score counts on the leaderboard as it stands.
- No jumping, climbing or fighting. Only walking and keeping clear of hazards.

## 5. Scoring
- +100 per checkpoint reached.
- -25 per hazard step.
- +300 and a time bonus at the portal.
- Winner: whoever gets furthest on their own copy. Ties are broken by the time at the last checkpoint reached (faster wins). Scores are shown on the wall leaderboard.

## 6. What happens at the end
- Portal reached: finish bonus, score, leaderboard position, and a line about the reception hall.
- Time-out: score at time-out counts and shows on the leaderboard, with a kind line about how far they got.

## 7. Playtest questions
- Does a child of six understand to keep out of the circles from the first hazard?
- Does the story turn at checkpoint 5 land before slow players run out of time?
- Is a clean run of the full course clearly longer than the cutoff, so that the leaderboard means something?
- Do guests read the checkpoint labels from across the room on the TV?
- Does the tie-break feel fair to a guest who was slower but cleaner?

Said to the creator: This is a walking course, so guests walk between checkpoints and keep out of hazard circles; they do not jump, climb or fight. The route is 8 checkpoints, and a clean run of the longest course takes about 41 s, so a 240 s turn will usually be finished and the time limit will not decide the winner. I have kept your 240 s turn, and the winner is decided by checkpoints reached, with the time at the last checkpoint as the tie-break. If you would rather the turn end sooner, a turn of about 40 s is possible, or the winner can be decided by score instead; that choice is yours. The scoring rules are +100 per checkpoint, -25 per hazard step and a finish bonus. Note that a player who reaches further can still score lower if they took many hazard hits.

## Build plan

1. Genre: runner, PC with keyboard on a laptop to a TV. No Quest mixed reality.
2. Setting: storybook castle courtyard with towers, gatehouse, drawbridge, banner hall, throne dais; invented heraldry (fox and star). Warm stone greys, bright banners, soft evening sky.
3. Hazards: 12 wobbly, brightly coloured circles, about 0.8 m radius, readable from across the room. A hit sends the player back a few steps and costs 25 points.
4. Route: 8 checkpoints in order, labelled 1 Pass the gatehouse, 2 Cross the drawbridge, 3 Visit the courtyard well, 4 Greet the fox banner, 5 Find the jester's hat, 6 Light the great hall, 7 Ring the tower bell, 8 Reach the throne dais. Spacing 2.5 to 9 m, including start to checkpoint 1 and checkpoint 8 to portal. Longest route is 99 m.
5. Each checkpoint label shows for about 2 s on arrival, with points and a short tone. Nothing else happens on arrival.
6. Intro card at 0:00: wobbly royal announcement that the bride and groom's reception hall is at the far end of the castle.
7. Act 1 (checkpoints 1-3): easy open path, few hazards.
8. Act 2 (checkpoints 4-5): hazard pairs. Checkpoint 5 is the story turn: comic line about a jester who has swapped places with the best man, placed before two thirds of the route.
9. Calm stretch toward checkpoint 6, no hazards.
10. Act 3 (checkpoints 6-8): denser hazards.
11. Portal is the bride and groom's reception hall. Reaching it ends the go early with finish bonus and a reception-hall line.
12. Turn length: 240 s per guest. Engine note: a clean run takes about 41 s, so the cutoff will rarely decide; the time limit is set to 240 s as the creator asked.
13. Time-out: play stops at 240 s, the score as it stands counts on the wall leaderboard, and a kind line says how far the guest got. The next guest takes over from where the previous one died.
14. Scoring: +100 per checkpoint, -25 per hazard step, +300 and time bonus at portal.
15. Winner: the player whose own copy gets furthest (most checkpoints reached). Tie-break: the faster time at the last checkpoint reached wins. Score is shown but does not decide the winner.
16. Rules card (3 to 5 short lines): Touch the stones in order. Red circles send you back. Reach the portal fast for a bonus. Time runs out at four minutes and your score counts.
17. Controls: walking only, keyboard. No jump, climb, fight or sprint. No sound design beyond short built-in tones.
18. Leaderboard: wall board showing each guest's score and furthest checkpoint.
19. Playtest checks: six-year-old reads hazard avoidance from first hazard; story turn lands before slow players time out; labels readable on TV; tie-break felt fair.

Said to the creator: The course can be built as planned: a walking route through eight labelled checkpoints with twelve hazard circles, ending at the reception-hall portal. One thing to know: on a laptop a clean run of the whole course takes only about 41 seconds, so a four-minute turn will usually be finished and the cutoff will rarely decide who wins. The winner is decided by the furthest checkpoint reached, then the faster time at that checkpoint, as you asked. I have kept the 240-second turn. If you would like the turns shorter, a turn of about 40 seconds would fit the course, but that is your call.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":8,"hazards":12,"time_limit_s":null,"turn_limit_s":240,"players_at_once":1}

**Options:** Chose a runner with race mode and a wall leaderboard to match the furthest-on-own-copy rule: th-mda-fellowship; Kept the 240 s turn and noted the runner course is finished in about 41 s: engine limit: runner on PC, 240 s turn; Three options differing on genre, goal and time, with the runner picked: rv-options-list-more-than-you-keep; Battle option uses varied chapter goals (clear and collect) to rest tired arms before the boss: gn-battle-goals-for-low-stamina-arms; Tactics option uses a ramp of guard beats within the engine range: gn-turn-taking-tactics-time-trial; Runner checkpoints and hazards kept within engine limits (8 checkpoints, 2.5 to 9 m spacing): engine limit: runner on PC; Runner turns and boards use the keyboard for the runner and the mouse for tactics: engine limit: tactics on PC

**Prototype:** Look: warm storybook castle courtyard with invented heraldry, no real royal arms or famous film castle: cu-castles-knights; Checkpoint labels use arrival verbs (pass, cross, visit, greet, light, ring, reach) and no hand or speech verbs: st-label-safe-verbs; Flow of 8 checkpoints in acts with a calm stretch mid-route and denser hazards at the end: pt-flow-runner-8min; Time-out ending: score counts, kind line on the last screen, helper walks the guest out: rv-race-not-finished; Key story turn placed before two thirds of the route: rv-race-not-finished; Winner by checkpoints reached, tie broken by time at last checkpoint; 240 s turn kept with a note that it will usually be finished: rv-furthest-at-cutoff; Key art not included in this step; no picture prompt written: cs-key-art-ui-text

**Build:** Runner genre on PC keyboard, no Quest mixed reality: none; Engine spacing and 99 m longest route, 8 checkpoints within 4 to 10: engine limit: runner on PC; Hazard radius about 0.8 m and 12 hazards: engine limit: runner on PC; Score rules +100, -25, +300 with time bonus; rules card of 3 to 5 lines without stars or coins: gn-runner-scoring; Time limit 240 s kept as creator asked; flagged that clean run is about 41 s: cs-time-limit-range; Winner by furthest checkpoint, tie-break by time at last checkpoint; score shown only: rv-furthest-at-cutoff; Time-out ending: score counts, kind line, next guest takes over: rv-race-not-finished; Story turn at checkpoint 5 placed before two thirds of the route: rv-race-not-finished; Gentle act ramp: few hazards in act 1, denser in act 3, with a calm stretch: cs-pc-fantasy-story; No audio design beyond built-in tones; no NPC dialogue: engine limit: runner
