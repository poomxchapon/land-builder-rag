## Options

### 1. Shared Lantern Vault
- **Genre:** custom
- **Pitch:** Two players, one on PC and one on mobile, descend a sunken fantasy vault together. Each holds a half of a lantern that reveals only part of the room, so they must call out positions and time their moves to open the shared gate before the tide rises.
- **Core loop:** Each player scouts their own half of a room, shares what they see over the online link, then both press their gate switches on a common beat. A correct sync advances the story beat and the next room; a missed sync floods the room and forces a retry.
- **Why it fits:** Co-op is built in: neither player can finish a room alone, which gives fellowship and real-time shared timing. Challenge comes from the timed sync, and fantasy and story come from the vault's lore revealed room by room. Device parity holds because both inputs are simple taps or keys.

### 2. Warband Relay
- **Genre:** battle
- **Pitch:** A fantasy warband battle where each player commands one of two heroes in a shared arena. Enemies come in waves, and the heroes must pull them into each other's zone to clear them.
- **Core loop:** Each player fights their own hero, but waves are cleared only when both heroes stand in their marked zones at once. Each wave adds a new enemy type that forces a new coordinated move.
- **Why it fits:** Battle gives strong fantasy and challenge, and waves give clear chapter breaks for handing over. The main weakness is that a single-player battle feel can make the second player wait, so the zone rule is what keeps both active.

### 3. Rotating Watchtower Race
- **Genre:** runner
- **Pitch:** Two players race side by side through a fantasy watchtower route, each on their own copy, racing a live leaderboard and a timed route with hazards that the other player can trigger on the shared board.
- **Core loop:** Each player runs their own path through the tower while the timer counts down; hazards on one path are set off by checkpoints the other player reaches. Finishing sooner ranks higher on the live board.
- **Why it fits:** Race mode gives fellowship through live comparison, and the countdown gives a clear challenge. Story comes from checkpoint narration. The weakness is that the sharing is light, since players mostly race rather than act together.

Ruled out: tactics (A turn-based chess-style board does not give the real-time together play the creator asked for; it reads more as turns than as a shared live goal.)

## Pick

**Shared Lantern Vault.** The creator's main wish is two players working toward one goal in real time, and only the Shared Lantern Vault makes both players depend on each other in every room. It also covers challenge, fellowship, fantasy and story at once, and both PC and mobile can run its simple inputs. Warband Relay and the Watchtower Race are kept as fallbacks, but the vault best matches the brief.

Said to the creator: I picked the Shared Lantern Vault because it makes you and your friend depend on each other in real time, which is the core of your brief. The engines do not cover PC and mobile online co-op, so the input method, network sync and device layout for each platform are still open and need a decision before building. The 12-minute play length will be planned across several vault rooms; nothing will end the game at that moment unless you ask for it.

## Prototype decisions

# Shared Lantern Vault: Prototype Plan

## 1. Look
- Palette: deep teal water, tarnished gold lantern light, cool grey stone. Safe zones glow pale green; warnings glow amber; flood is blue-black rising water.
- Each player sees only their own half of the room. The shared gate and tide line are visible to both.
- Art direction for key art (if made later): one frame of two lantern-bearers on a stone stair, lantern light falling on wet walls, seen from a player's view on PC and phone, no text, logos or interface.

## 2. Story beats
- Start: the vault is sunk under a tide. Two keepers enter from the stair.
- Middle: each room reveals a fragment of the vault's lore on a plain stone tablet card between rooms.
- Climax: the final gate room, where both keepers must sync the last three gates before the tide reaches the top.
- End: the vault opens and a short closing card names the vault and the keepers.

## 3. The flow, with times
Play mode: online co-op, 2 players at once, one on PC and one on mobile. Planned length about 720 s (12 min) of content.
- Room 1 (about 60 s): tutorial sync, one gate, slow tide.
- Rooms 2 to 4 (about 150 s each): each room hides more of the layout, sync windows shrink, tide speeds up.
- Room 5 (about 90 s): the lore room, with two gates and a longer sync gap.
- Room 6 (about 90 s): the final gate, three syncs in a row, fastest tide.
- Each room: both players scout their half (about 30 s), call positions over the online link, then press gate switches on a shared beat.
- Ramp: every room adds one new thing the last did not have (hidden tile, moving gate, tide speed, third sync).

## 4. Rules the player reads
- Your lantern shows only your half of the room. Share what you see.
- Both players press their gate switch on the same beat. Sync window is shown as a shrinking ring on both screens.
- A correct sync opens the gate and advances the story card.
- A missed sync floods the room. The room restarts from its start point.
- Only you can see your half. Only both together can open the gate.

## 5. Scoring
- Each room clears with a time. Faster clears add to a shared lantern score.
- Missed syncs cost time, not points, so the game stays on the fellowship and challenge feel.
- Final score shown on both screens at the end.

## 6. What happens at the end
- If all six rooms clear: vault opens, both keepers see the closing card and their shared score.
- If the tide reaches the top of the vault before the final gate is open, the run ends and shows the room reached.
- Open: the engines do not cover a real-time online link. Connection drops, latency and whether the timer pauses for a lost player are decisions still to be settled on the final platform.

## 7. Playtest questions
- Can two players describe their halves clearly in under 15 s per room?
- Does the sync window feel fair on a phone with a touch lag?
- Does the lore card keep players moving or break the rhythm?
- Is the ramp steep enough to feel like a climb, without a wall at room 6?
- Do players want to replay for a better time?

Said to the creator: Designed as a custom two-player online co-op game for PC and mobile. The 720 s length is a content target; nothing ends play at that time unless you choose a rule for it. Connection handling and whether the timer pauses for a dropped player are still open and must be decided on the final platform.

## Build plan

1. Platform: custom game, no engine. Target PC (keyboard/mouse) and mobile (touch) for two online players at once, one per device. Device support for the online link is OPEN: connection drops, latency compensation, and whether the timer pauses for a lost player are undecided and must be settled on the final platform.
2. Two-player online link: each player sees only their own half of each room (lantern light radius). Shared gate, switches and tide line are visible to both. Players share positions over an in-game text/quick-call channel or the existing voice link; the game itself adds no teamwork mechanics beyond the shared sync.
3. Sync mechanic: each room has gate switches for each player. A shared sync ring shrinks on both screens; both players must press their switch inside the window. Success opens the gate and advances the story card. Miss floods the room and restarts it from its start point. Missed syncs cost time, not points.
4. Room list (6 rooms, total planned 720 s):
   - Room 1, about 60 s: tutorial sync, one gate, slow tide.
   - Rooms 2-4, about 150 s each: each adds a hidden tile or layout change, shrinks the sync window, speeds the tide.
   - Room 5, about 90 s: lore room, two gates, longer sync gap.
   - Room 6, about 90 s: final gate, three syncs in a row, fastest tide.
   Each room adds one new element the previous lacked (hidden tile, moving gate, tide speed, third sync). Ramp must stay steady, with no wall at room 6.
5. Hazards: 3 tide-related hazards introduced across the rooms (rising water, a hidden tile, a moving gate). Units: 6 rooms.
6. Room flow: scouting (about 30 s per room, each player scouts own half), call positions over the link, then sync on a shared beat.
7. Story: plain stone tablet card between rooms with one lore fragment each. Opening card: vault sunk under tide, two keepers enter. Climax: room 6 final gate. Closing card names the vault and the keepers. Use one name for the vault and keepers everywhere; check spelling across cards, labels and screens.
8. Scoring: each room clears with a time; faster clears add to a shared lantern score. Final score shown on both screens at end.
9. End states: all six rooms clear = vault opens, closing card and score on both screens. Tide reaches top before final gate opens = run ends and shows room reached.
10. Time limit: plan content for 720 s. Nothing ends play at 720 s unless the creator sets it; time limit set to none in the plan (turn limit none).
11. Visuals: palette deep teal water, tarnished gold lantern light, cool grey stone; safe zones pale green, warnings amber, flood blue-black. No text, logos or interface in key art.
12. Playtest checks: scouting description under 15 s per room, sync fairness on phone with touch lag, lore card pacing, ramp steepness, replay desire for better time.
13. Difficulty and feel: challenge and fellowship are the top feelings; fantasy and story support them. Each stage asks for something the previous did not.

Said to the creator: The plan is built as a custom two-player online co-op game for PC and mobile, with the shared sync and six rooms as approved. Connection drops, latency, and timer behaviour for a lost player depend on the final platform and are still open. Nothing else was limited, so the rest follows your prototype.

## Notes (not part of the design)

Claude Haiku 5.5, three calls in sequence, each with the block RAG v3 printed for that step at 7947ea2; the prototype and build blocks were printed for the option it picked itself. Plan: {"units":6,"hazards":3,"time_limit_s":720,"turn_limit_s":null,"players_at_once":2}

**Options:** Pick a custom genre built on real-time co-op, not an engine genre: [rv-options-list-more-than-you-keep]; Co-op as the core of the design, not a solo challenge with a friend watching: [th-social-is-a-separate-decision]; Target feelings challenge, fellowship, fantasy and story drive the choice: [un-use-desired-feelings-to-choose-the]; Pair challenge with fellowship through a shared timed sync: [th-mda-pairs-that-work]; Fellowship through shared timing and calling hints, not promised voice chat: [th-mda-fellowship]; Battle option paired with fantasy and sensation, with waves as chapter breaks: [th-mda-pairs-that-work]; Rotating race option with live leaderboard for the runner alternative: [th-mda-fellowship]; Tactics option ruled out because real-time shared goal is not met: none; Play length of 720 s planned as content, not as a hard stop: none; Device inputs for PC and mobile left open for the creator to decide: none

**Prototype:** Co-op built around two halves of one room and a shared sync, so neither player can finish alone: none; Look and palette described as a single real-play frame with no text or UI: [cs-key-art-ui-text]; Story told through lore cards between rooms, with a climax both players reach: [cs-pc-fantasy-story]; Fellowship through shared timing and calling positions, not a team mechanic like passing items: [th-mda-fellowship]; Shared floor-style visibility of both players' gate states on both screens: [pt-sb-together-mode]; Chose feelings of fellowship, challenge, fantasy and story as the design drivers: [un-use-desired-feelings-to-choose-the]; Logline framing the player as a keeper who scouts, calls and syncs: [pt-logline-formula]; Shared sync window shown as a shrinking ring, warning before flood: [th-three-second-floor-hazard-telegraph]; Shared score and a run that ends when the tide reaches the top, with the end rule marked open: [th-social-is-a-separate-decision]; Ramp adds one new element per room so no stage repeats the last: none; Connection and timer-pause rules marked open because the engines do not cover this device setup: none

**Build:** Custom game, no engine; device support for online link left open: [st-goal-label-agree]; Shared sync mechanic with both players pressing on a common beat, so players depend on each other: [th-social-is-a-separate-decision]; Fellowship via shared timing and calling positions over the link, no teamwork mechanics like revive or item passing: [th-mda-fellowship]; Challenge and fellowship as top target feelings, fantasy and story supporting: [un-use-desired-feelings-to-choose-the]; Narrative in stone tablet cards between rooms and an original closing card: [cs-pc-fantasy-story]; Steady ramp: each room adds one new element, no wall at room 6: [cs-pc-fantasy-story]; Consistent vault and keeper names and counts across cards, labels and screens: [st-goal-label-agree]; Six units, three hazards, 720 s planned content length, no hard time limit: none; Scoring by clear time, missed syncs cost time not points: none; Palette and key art direction: none
