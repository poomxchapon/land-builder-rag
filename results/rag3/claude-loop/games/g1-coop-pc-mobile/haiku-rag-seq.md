## Options

### 1. Lantern Road
- **Genre:** runner
- **Pitch:** Two friends run a shared route through a fantasy forest in a race with a live leaderboard on a wall screen. Each checkpoint reveals a story beat, so the run doubles as a quest the two of them narrate to each other as they go.
- **Core loop:** Run the route, dodge hazards, reach a checkpoint, read the story beat, sprint to the next. Race ends at the 720 s cutoff or the finish line, whichever comes first.
- **Why it fits:** Settles 'together online' by using race mode, which gives each player their own copy and a live comparison, so two remote players share timing and rivalry without needing a team mechanic. Settles 'fantasy and story' through checkpoint beats. Fits the 12-minute play length as a clock-bound run.

### 2. Warden's Bridge
- **Genre:** battle
- **Pitch:** Two players defend a fantasy bridge in alternating chapters. Each chapter is a short wave of enemies: first grunts, then shields, then a mix, ending in a named original boss in the final stage.
- **Core loop:** Fight a wave, clear it, then hand the controls to the other player for the next chapter. Waves ramp in enemy count and type while the clock is 720 s total.
- **Why it fits:** Settles 'together' as handovers rather than simultaneous action, which is honest about a single-player-at-controls battle. Pairs fantasy with sensation as the cards suggest. Gives the challenge feeling a clear ramp and a boss climax.

### 3. Vault of Routes
- **Genre:** tactics
- **Pitch:** A fantasy castle board where each player controls a side of the same board, and both must reach a shared exit before the timer runs out. Each board adds a new obstacle, such as tables or cracked squares, while guard count holds steady.
- **Core loop:** Plan moves on a shared board with the partner, choose a path that does not block the other, and advance. Boards ramp in obstacle type and length within the 720 s limit.
- **Why it fits:** Settles 'together online' by making both players share one board state, which is a common task at the same time. Pairs challenge with expression since several valid paths exist. Offers planning as the contrast to the fast-action options.

## Pick

**Lantern Road.** Lantern Road gives the clearest answer to 'together online' using race mode, which fits remote friends without needing voice chat or teamwork mechanics. The checkpoint story delivers fantasy and story, and the challenge-plus-fellowship pairing reinforces both feelings. It fits the 12-minute play length and works on PC and mobile with the same route.

Said to the creator: The engines have no real-time co-op, so the game is a race with a shared live leaderboard and story checkpoints rather than a joint-action mode. Voice chat and team mechanics such as passing items or reviving each other are not included. Each play lasts 720 seconds for two players online. Pick Lantern Road to continue, or choose Warden's Bridge for a battle game with handovers, or Vault of Routes for a shared planning board.

## Prototype decisions

# Lantern Road: prototype plan

## Look
- Fantasy forest route seen from behind the runner, side view on a wall screen for the leaderboard.
- Palette: deep green forest, warm lantern-gold for checkpoints, cool blue for hazards' glow.
- Two runners: one blue, one yellow, the yellow one a step ahead at start to show a clear race.
- Art prompts, when made, end with 'no text, logos or interface'.

## Story beats (intro card plus checkpoint labels, no dialogue)
- Intro card, 3 sentences: the lanterns of the forest have gone dark, and a road of light must be relit before the dawn bell. Two runners carry lanterns down it, racing each other.
- Checkpoint labels use arrival verbs, varied along the route: 'Reach the old oak', 'Light the first lantern', 'Cross the stone bridge', 'Wake the sleeping stag', 'Find the hollow shrine', 'Ring the dawn bell'.
- Each label carries the line an NPC would have said; no characters talk and no choices branch.

## Flow (720 s, two players)
- 0:00 to 0:30: both gather at the start, intro card shown, countdown.
- 0:30 to 3:00: the first two units, gentle hazards, first 2 checkpoints, slow story beats.
- 3:00 to 8:00: harder hazards, checkpoints 3 to 5, the race tightens on the leaderboard.
- 8:00 to 11:30: final units with the most hazards, the climax at the last checkpoint.
- 11:30 to 12:00: finish line or 720 s cutoff, both results shown on the wall screen.
- Difficulty ramps: each unit adds one new hazard type the previous unit did not have.

## Rules the player reads
- Run the route in order; touch each checkpoint to light it.
- Hazards cost points; dodge them.
- Race ends at the finish line or at 720 s, whichever comes first.
- Assumption: the brief does not say whether the clock can end a run before a player finishes. Safe choice: the clock ends the run for everyone at 720 s, and a player who has not finished is ranked by checkpoints lit, then by time of last checkpoint.

## Scoring
- +100 per checkpoint, -25 per hazard, +300 for finishing, plus a time bonus for finishing early.
- Ties on total score are broken by earlier time of the last checkpoint.

## End
- Finish line or cutoff: both scores and the story closing line shown (one sentence, no dialogue).
- Leaderboard stays on the wall screen for group cheering.

## Playtest questions
- Does the yellow leader still look clear to a watcher in one frame?
- Do the checkpoint labels read as a story when played in order?
- Does the 720 s cutoff feel fair to the player who is behind?
- Is the difficulty ramp felt as a new decision in each unit?
- Do the two players call out to each other at the hazard in the middle units?
- Is the tie rule clear without reading a manual?

Said to the creator: Here is the Lantern Road prototype plan: a 12-minute two-player race through a fantasy forest, with story told through the intro card and checkpoint labels. Each unit adds a new hazard, the leaderboard runs on a wall screen, and the clock ends the run at 720 s for players who have not finished. The brief does not say whether a clock can end a run early, so I ranked unfinished players by checkpoints lit to keep the rule safe either way.

## Build plan

1. Game: Lantern Road, custom runner, PC and mobile, 2 players online in race mode, each with their own route copy and a shared live leaderboard shown on a wall screen.
2. Session length: 720 s total time limit (12 min). Timer ends the run for everyone at 720 s; finishing ends that player's run early.
3. Units: 6 units, 12 hazards in total. Each unit adds one hazard type the previous unit did not have. Ramp per the flow: 0:30-3:00 gentle hazards with checkpoints 1-2; 3:00-8:00 harder hazards with checkpoints 3-5; 8:00-11:30 densest hazards with the climax at the final checkpoint.
4. Checkpoints: 6 total, +100 each, touched in order to light them. Each checkpoint shows its arrival-verb label as a story beat, in order: 'Reach the old oak', 'Light the first lantern', 'Cross the stone bridge', 'Wake the sleeping stag', 'Find the hollow shrine', 'Ring the dawn bell'.
5. Story: intro card of 3 sentences at 0:00 to 0:30 (lanterns gone dark, road of light to relight before dawn bell, two runners racing). Closing line of one sentence on the results screen. No dialogue, no NPC talk, no branching choices.
6. Hazards: -25 each. Players dodge them; hazards are visible in one frame so a watcher can read them.
7. Scoring: +100 per checkpoint, +300 finish bonus, time bonus for early finish, -25 per hazard.
8. Time-out ending: a player not finished at 720 s is ranked by checkpoints lit first, then by time of last checkpoint reached. The score at time-out counts and is shown on the leaderboard. Results screen shows a kind line on how far they got.
9. Tie rule: ties on total score are broken by earlier time of the last checkpoint reached.
10. Key moment placement: the midpoint hazard-and-call moment sits before the final third of the route so slower players still meet it; the climax sits at the last checkpoint, with the wall screen facing the audience.
11. Spectators: cheer and call out the next checkpoint or hazard; watch the leaderboard. Spectators stay outside the play area.
12. Results at 11:30 to 12:00: both scores, ranks, and the closing line on the wall screen.
13. Playtest checks: yellow leader readable in one frame; labels read as story in order; 720 s cutoff fair to the trailing player; each unit has a new decision; players call out at the middle hazard; tie rule readable without a manual.
14. Open assumption to confirm with creator: the brief leaves the clock-ends-run rule open; this build uses the safe choice above.

Said to the creator: The Lantern Road build plan is ready. It is a race-mode runner for two online players with a 720-second limit, six units, six checkpoints, and twelve hazards, all following your approved prototype. Story lives on the intro card and checkpoint labels, with no dialogue. Because the brief leaves open whether the clock can end a run early, I used the safe choice: at 720 seconds the run ends for everyone, and unfinished players are ranked by checkpoints lit, then by the time of their last checkpoint. Please confirm that rule, since it decides how fair the cutoff feels to the trailing player. Two card points shaped the build: the time-out ending needed a clear rule and kind line for players who do not finish, and the leaderboard and spectator role came from the fellowship guidance. No engine card covered the custom build itself, because the game sits outside the engines.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 43e4153; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":6,"hazards":12,"time_limit_s":720,"turn_limit_s":null,"players_at_once":2}

**Options:** Shape list: three options differing on genre, goal, way of playing with others, and time: [rv-options-list-more-than-you-keep]; Race mode with live board for togetherness and checkpoint story: [th-mda-fellowship]; Story checkpoints and narrative in labels for Lantern Road: [cs-pc-fantasy-story]; Race mode chosen over shared floor for remote rivals: [gn-runner-race-vs-together]; Feelings pick the direction: challenge and fellowship, fantasy and story: [un-use-desired-feelings-to-choose-the]; Challenge plus fellowship pairing for the race: [th-mda-pairs-that-work]; Together handled as race or turns, not battle co-op; no team mechanics promised: [th-social-is-a-separate-decision]; Warden's Bridge chapter ramp with handovers and boss climax: [cs-pc-gamers]; Each stage raises one demand, holding others steady: [pt-grade-challenge-axes-apart]; Vault of Routes shared-board planning option: [th-social-is-a-separate-decision]; Fixed 720 s play length and 2-player online mode: none

**Prototype:** Race mode with separate course copies and a live leaderboard on a wall screen: gn-runner-race-vs-together; Fellowship via shared timing, cheering and watchers reading the board: th-mda-fellowship; Two-player key art with blue and yellow runners, yellow a step ahead, goal in background: pt-ka-two-player-race; Story on intro card and checkpoint labels, no NPC dialogue: cs-npc-dialogue-wish; Arrival verbs for checkpoint labels, varied along route: st-label-safe-verbs; Calling out and waiting as social verbs in the middle beat: pt-sb-together-mode; Art prompt ends with no text, logos or interface: cs-key-art-ui-text; Gentle ramp with a new hazard per unit, no beast early: cs-pc-fantasy-story; Time limit with ordered checkpoints, hazards, finish and standard scoring (+100, -25, +300): gn-territory-control-as-checkpoint-race; Unfinished-player ranking by checkpoints lit and time of last checkpoint, because the brief does not settle whether the clock can end a run early: Rules that cannot be settled yet: timed race ending; 720 s cutoff and two players at once: Facts of this brief: 720 s, 2 players (creator's numbers); Choice of Lantern Road concept and 2-player online race: creator

**Build:** Game is a custom race-mode runner for two online players, with a shared leaderboard on a wall screen.: [gn-runner-race-vs-together]; Time limit set to 720 seconds, matching the 12-minute session in seconds.: [cs-time-limit-range]; Story delivered only through intro card and checkpoint labels, with no NPC dialogue or branching.: [cs-npc-dialogue-wish]; Time-out ending: score counts, kind line on results, and ranking by checkpoints then time of last checkpoint.: [rv-race-not-finished]; Tie-break by earlier time of last checkpoint reached, with checkpoints reached deciding ranking before score at cutoff.: [rv-furthest-at-cutoff]; Midpoint hazard-and-call moment placed before the final third; climax at the last checkpoint facing the audience.: [rv-race-not-finished]; Spectators given cheer and call-out roles, outside the play area; no teamwork mechanics added.: [th-mda-fellowship]; Each unit adds one new hazard type, so the ramp stays a new decision per stage.: none; Six checkpoints and twelve hazards kept as approved in the plan.: none
