## Options

### 1. Booth Dash: Solo Time Attack
- **Genre:** runner
- **Pitch:** A visitor walks a 4-5 checkpoint loop across the 4 by 4 m sample floor, dodging hazard circles, then reaches the portal. Each run is capped at 90 seconds and shows the checkpoint count, then resets at once.
- **Core loop:** Read the next checkpoint label, walk the lane, avoid hazards that send you back, reach the portal before the 90 s cutoff.
- **Why it fits:** Solo, one walker at a time, a cutoff clock. Fits the 4 by 4 m floor and the 90 s hard limit. Settles 'how is a winner decided' by giving each run a time that can be posted to the daily board.

### 2. Floor Relay Race
- **Genre:** runner
- **Pitch:** Two colleagues take turns on the same course, each run timed, with the day's fastest company time on the board. Turns are handed over at the booth so the queue keeps moving.
- **Core loop:** One walks while the other watches and resets the route; the faster run is posted to the board.
- **Why it fits:** Settles 'who will play it' by allowing paired visitors. Uses turn-taking so only one walker is on the floor at once, but it stalls the queue and the rule would be a race in name only, so it is weaker for a booth.

### 3. Chapter Duel Against the Crowned Warrior
- **Genre:** battle
- **Pitch:** A three-chapter sword fight on the 4 by 4 m floor, ending at the fixed crowned boss, with a score posted at the end of each game.
- **Core loop:** Clear enemies in each chapter, keep health, reach the boss and win for a speed and health bonus.
- **Why it fits:** A beast fits the 4 by 4 m floor. Settles 'what kind of play' by offering combat instead of walking. It is a long session and the boss takes at least 12 s of clean hits, so it breaks the 90 s brief and is a poor booth fit; it is kept only to test that assumption.

Ruled out: tactics (Tactics has no time limit and needs a mouse on PC; the creator's hard 90 s limit and walking on a floor make it a poor match for a booth.)

## Pick

**Booth Dash: Solo Time Attack.** Booth Dash is a solo runner with a 90 s cutoff, which matches the creator's hard limit and the one-walker floor. It gives a clear time per run for the daily board and fits the 2 to 3 minute booth plays the venue needs.

Said to the creator: The creator asked for a 90 s limit per person, so the 90 s is a single run, and the match length across all turns is also tracked separately. The winner is the fastest completed run per day, ranked by time, and the board shows the company name, not the player's name. The runner route must stay within the 4 by 4 m floor, so checkpoints will be 3 to 5 points spaced up to 1.32 m apart.

## Prototype decisions

## Booth Dash: Solo Time Attack, prototype

**Look.** Seen through a Quest headset in mixed reality: the real booth room stays visible and only the 4 by 4 m floor is changed to a sample of the company's vinyl flooring. Hazard circles are low, clearly coloured discs laid flat on the floor. Checkpoints are small glowing floor markers with a label card that appears for about 2 s on arrival. The portal is a tall arch at the end of the lane. No text, logos or interface are placed on the floor by the art.

**Story beats.** The story sits on the intro card (2 to 4 sentences) and in the order of the checkpoint labels. Five checkpoints give five beats, each label written as a line of memory or story, not as a verb the player must perform. Labels use arrival verbs only where they are instructions.

**Flow with times.**
1. Intro card and first view: about 5 s.
2. Easy straight to checkpoint 1, no hazards: the first wow moment, the floor lights up along the lane.
3. First pair of hazards between checkpoints 2 and 3.
4. Checkpoint 3, the best view of the booth, placed before the last third of the route.
5. Tight zig-zag of hazards between checkpoints 4 and 5.
6. Last checkpoint, then the leg to the portal, which is a straight line with no turn.
7. Portal: score and checkpoint count shown, then reset at once.

The whole cut-off is 90 s for one run. The match length is the sum of all the visitors' runs and handovers, which the booth staff manage.

**Route geometry.** Five stops in a gentle figure of straight legs inside x and z from -1.4 to 1.4 m. Every leg is between 1.2 and 3.96 m long, and the portal leg is straight. Hazards are about 0.45 m in radius and keep 0.4 m clear of every stop. The walking lane is 1.2 m wide. The clean-run walk is about 20 m or less, which takes well under a minute at a slow walk; the rest of the 90 s is looking around.

**Rules the player reads.**
- Walk to each checkpoint in order.
- Keep out of the hazard circles; touching one sends you back to the last checkpoint.
- Reach the portal before the 90 s cutoff.
- Your score is 100 per checkpoint, minus 25 per hazard hit, plus a bonus at the portal.
- When time runs out the score you reached counts and is shown on the board.

**Scoring.** 100 points per checkpoint reached, minus 25 per hazard hit, plus a portal bonus. Each run posts its time and its score under the company name, not the player's name. The daily board ranks the fastest time, which is the creator's rule. Ties on time are broken by the lower number of hazard hits.

**What happens at the end.** A finished run shows the time, the checkpoint count and the score, then resets at once. A run cut off at 90 s shows the checkpoint count reached and a kind line such as "You got this far, come back and try again." A helper walks the visitor out of the lane.

**Playtest questions.**
1. Does the wow moment at checkpoint 1 read from the aisle?
2. Is the best view at checkpoint 3 reached by a first-timer before the last third?
3. Does a clean run finish well inside 90 s, leaving room for a slower walker to reach a meaningful checkpoint count?
4. Are the hazard zig-zags clear enough that a visitor understands why they were sent back?
5. Does the company-name leaderboard make the daily race feel fair to a second visitor who sees it?

Said to the creator: The brief is a walking course, so the player walks between checkpoints and keeps out of hazard circles; there is no jumping, climbing, fighting or shooting. The engine's score is 100 per checkpoint, minus 25 per hazard hit, plus a portal bonus, so a player who reached more checkpoints can score lower than one who reached fewer; the daily board ranks fastest time as you asked, and time ties are broken by fewer hazard hits. A run cut off at 90 s shows its checkpoint count and resets straight away.

## Build plan

1. Mode: runner, solo, 1 walker at a time. plan.units = 5 checkpoints, plan.hazards = 6, plan.time_limit_s = 90 (one run), plan.turn_limit_s = null.
2. Floor: x and z from -1.4 to 1.4 m (stop centres). Walking lane 1.2 m wide. Hazard radius 0.45 m. Keep 0.85 m between every hazard centre and every stop centre (0.4 m clear of the edge).
3. Start the walk at CP1 at (-0.4, -1.2).
4. CP1 (-0.4, -1.2), label as a memory line. Leg CP1 to CP2 is 1.6 m along +x, no hazards.
5. CP2 (1.2, -1.2), label as a memory line. Leg CP2 to CP3 is 3.39 m on a diagonal toward (-1.2, 1.2), the longest straight leg. Place the first hazard pair on it: H1 at (0.67, -0.31) and H2 at (-0.68, 0.32). They are about 1.0 m from their nearest stop and about 1.5 m from each other, offset to opposite sides of the lane so one gap is always open.
6. CP3 (-1.2, 1.2), the best view of the booth. It is reached at about 3.4 m of the 8.3 to 9.5 m route, before the last third. Label as a memory line.
7. Leg CP3 to CP4 is 2.68 m. Place hazards H5 and H6 on it, each at least 0.85 m from CP3 and CP4 and at least 0.9 m from each other. Builder must check these with the layout checker; they are not hand-verified.
8. CP4 (1.2, 0.0). Leg CP4 to CP5 is 2.4 m along -x. Zig-zag pair: H3 at (0.3, 0.4) and H4 at (-0.3, -0.4), 0.98 m from their nearest stop and 1.0 m apart, offset to opposite sides.
9. CP5 (-1.2, 0.0), label as a memory line.
10. Leg CP5 to portal is 1.2 m along -z to the portal at (-1.2, -1.2). This is a straight leg, but there is a 90 degree turn at CP5 because the 2.4 m floor does not allow a straight run to the portal. Label the portal as the finish line.
11. Rules card: walk the checkpoints in order, keep out of hazard circles (touching one sends you back to the last checkpoint), reach the portal before 90 s. Score is 100 per checkpoint, minus 25 per hazard hit, plus portal bonus. At time-out the score reached counts and the checkpoint count is shown.
12. Intro card: 2 to 4 sentences of story, shown about 5 s. No NPCs; a helper stands outside the lane and walks the visitor out after time-out.
13. Clean-run walk is about 9 m, far under 90 s, so slower visitors still reach CP3 and CP4.
14. Ranking: post time and score under the company name. Rank by fastest time. Tie-break: fewer hazard hits. Engine rule for leaderboard entries stays as the creator asked.
15. End card: finished runs show time, checkpoints and score, then reset at once. Time-out shows checkpoints reached and a kind line such as "You got this far, come back and try again."

Said to the creator: The 90 s limit is one run, not the whole match, and the leaderboard ranks by fastest time as you asked, with ties going to fewer hazard hits. The portal leg turns 90 degrees at the last checkpoint because the 4 by 4 m floor does not leave room for a straight run to the portal.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "r11", blocks of RAG v3 at c20a0c5. Plan: {"units":5,"hazards":6,"time_limit_s":90,"turn_limit_s":null,"players_at_once":1}

**Options:** Solo runner loop on a 4 by 4 m floor with 4 to 5 checkpoints: [sp-size-small]; Solo time attack with a leaderboard instead of a live race: [sp-size-small]; Battle option kept only as a test of the assumption, not picked: [rv-options-list-more-than-you-keep]; Battle option requires a beast to fit a 4 by 4 m floor: [gn-battle-mr-space-min]; Checkpoint labels carry story, no NPC dialogue: [cs-npc-dialogue-wish]; Plays designed for 2 to 3 minutes at a booth: [sp-venue-event-booth]; Lighting left to the venue's steady show light: [un-default-lighting]; Runner stops limited to 1.32 m apart for 4 stops on this floor: runner on this floor: stop spacing limit; Tactics ruled out for a 90 s cutoff and mouse-only PC play: tactics: no time limit, mouse on PC; Race option dropped in favour of solo because the creator asked for one walker at a time: Play mode solo, 1 walking at once

**Prototype:** Solo time attack, one walker at a time on a 4 by 4 m floor, 5 checkpoints: sp-size-small; Story on the intro card and in checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Five story-beat labels within the 5 to 7 range, with a 2 to 4 sentence intro card: un-conflict-long-story-short-session; Best view placed at checkpoint 3, before the last third of the route, with a kind time-out line: rv-race-not-finished; Clean-run walk kept well under the 90 s cutoff, time-out score counts: rv-furthest-at-cutoff; Labels are story lines, with arrival verbs only for instructions: st-label-safe-verbs; Wow moment at checkpoint 1 plus a small skill zig-zag for the aisle audience, about 90 s per visitor: cs-ninety-second-booth-with-queue; Key art described as one MR frame with no text, logos or UI: cs-key-art-ui-text; Flow with a rest stretch on the straight leg before the zig-zag: pt-flow-runner-2min

**Build:** Solo, one walker, time limit 90 s per run, no turn limit: cs-time-limit-range; Five checkpoints on a 2.8 m usable floor, spaced 1.2 to 3.4 m: gn-runner-checkpoints-by-size; Story on intro card and checkpoint labels, no NPCs, helper walks visitor out: cs-npc-dialogue-wish; Best view at CP3 before last third, kind time-out line, score at time-out counts: rv-race-not-finished; Clean-run walk under 90 s, tie-break by hazard hits, score vs checkpoint rule stated: rv-furthest-at-cutoff; Hazard clearance 0.85 m from stops, lane 1.2 m, 3.96 m max leg, portal leg 1.2 m: none; Portal leg turns at CP5 because the floor leaves no straight run: none
