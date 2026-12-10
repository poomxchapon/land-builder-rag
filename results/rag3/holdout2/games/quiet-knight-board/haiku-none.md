## Options

### 1. Quiet Board Walk
- **Genre:** runner
- **Pitch:** The player walks a 4 by 4 metre floor as a chess piece through a short sequence of ordered checkpoints. Hazard circles mark spots that gently send the player back to the last checkpoint, with no penalty beyond a calm reset.
- **Core loop:** Step to the next checkpoint, read the visible hazard pattern, move around it, reach the portal. Hazards are fixed and telegraphed, so the route is always learnable.
- **Why it fits:** Runner uses real floor walking in Quest mixed reality, so the room stays visible and the player feels grounded. Fixed hazards and a fixed order suit a group that values predictability. No timer means nothing cuts a player off.

### 2. Chapter Duel
- **Genre:** battle
- **Pitch:** The player fights a single fixed boss through calm, chaptered sword exchanges.
- **Core loop:** Observe the boss attack, respond with a parry or dodge, advance a chapter.
- **Why it fits:** Fixed boss and chapters are predictable, but combat relies on quick reactions and sword swings across a room. That risks physical intensity and a sense of threat that conflicts with the calm, in-control feeling the group wants.

### 3. Rhythm Guard Board
- **Genre:** tactics
- **Pitch:** The player moves a chess piece across a 6 by 8 board while guards advance on a steady beat, avoiding their reach.
- **Core loop:** Wait for the beat, read the guard positions, step to a safe square, repeat until the portal square is reached.
- **Why it fits:** Chess suits several members, and a regular beat makes guard movement predictable. However, a 6 by 8 board on a floor and a moving beat add timing pressure, and the group asked for no countdowns or sudden pressure.

Ruled out: battle (Sword combat involves quick reactions and physical swings, which conflict with the calm, low-intensity experience the group needs and could cause distress.); tactics (The beat-driven guard movement adds timing pressure that could feel like a countdown, and the group specifically asked to avoid sudden pressure. The chess interest is still served better by the runner's piece-walking framing.)

## Pick

**Quiet Board Walk.** Quiet Board Walk is the best match. Runner in mixed reality keeps the player aware of the room and grounded on the floor. Fixed, telegraphed hazards in a set order deliver the predictability the group needs. Having no timer and only gentle resets avoids sudden endings, and the checkpoint progression can give the quiet pride and control the group wants. Turn-taking among eight players fits a sequence that can be paused between runs.

Said to the creator: Option 1 is chosen. Because the runner genre has a portal ending and checkpoint resets rather than a fixed clock, every session can be paused or stopped by a player at any time with no forced ending. Please confirm that the hazard resets stay gentle and that no on-screen timers or public rankings are shown, since the group asked for none of those. Leaderboards are available in the tool for races, so please leave them off or hidden for this group.

## Prototype decisions

# Quiet Board Walk: Prototype Decisions

1. **Look**
- A calm, low-saturation chessboard-inspired floor overlay on a 4 x 4 metre area, with soft grey and cream tiles.
- The player's chess piece (a simple knight-shaped marker) glows gently in a warm, steady colour.
- Checkpoints are shown as soft pale rings. The portal is a quiet, slowly breathing light.
- Hazard circles are clearly outlined in a muted amber with a faint, unchanging edge so they are easy to read and never flash.
- No sudden motion, no sharp sounds, no particle bursts.

2. **Story beats**
- There is no narrative pressure. A single short line of text appears on the first start: "Walk your piece to the light."
- Each checkpoint reached gives a soft tone and a faint ring fill, with no speech.
- The portal completion shows a calm message: "Route complete." No fanfare.

3. **The flow, with times**
- Start screen: the player sees the floor and the piece, with no countdown (0 s).
- Intro hint: about 5 s, then it fades on its own.
- Route traversal: the player walks from the start to checkpoint 1, then 2, then 3, ending at the portal. No time limit on any step.
- Hazard reset: if the player steps into a hazard circle, the piece pauses for about 2 s, then gently returns to the last checkpoint with a soft fade.
- Between players: a 10 s pause with a plain "Next player" prompt, which the player can skip at any time.
- Route completion: the portal stays lit until the player chooses to leave. Nothing ends the session automatically.

4. **The rules the player reads**
- Walk to each ring in order.
- Avoid the amber circles. Touching one returns you to the last ring, with no penalty.
- Hazards never move. Their pattern is shown from the start.
- Take your time. Nothing counts down.

5. **Scoring**
- No score, no leaderboard, no ranking shown to anyone.
- The only record is a private count of completed routes per player, visible only to that player, and it can be turned off.

6. **What happens at the end**
- The player completes the route and the portal glows. They can choose to repeat the route, switch player, or exit calmly.
- The session never ends on its own. No timers, no sudden cut-offs.

7. **Playtest questions**
- Can players read the hazard pattern from the start without help?
- Do the amber circles feel clear without feeling alarming?
- Does the gentle reset feel calm, or does it feel like a setback?
- Is the "Next player" pause comfortable, or does it need to be longer or skippable?
- Do players want to watch on a tablet, and does watching feel respectful?
- Is the route length right for a single session in a 4 x 4 metre room?

Said to the creator: I've written the prototype decisions for Quiet Board Walk. The plan uses 3 ordered checkpoints, 4 fixed hazard circles, no time limit and no turn limit, and one player at a time. Hazards never move and touching one only returns the piece gently to the last checkpoint. There is no score, no public ranking, and nothing ends the session on its own. The playtest questions focus on whether the hazard pattern is readable and whether the reset feels calm to your group.

## Build plan

1. Genre: runner. Platform: Quest mixed reality, with PC keyboard fallback.
2. Floor area: 4 x 4 metres, soft grey and cream chessboard-style overlay, low saturation.
3. Route: 3 ordered checkpoints (rings), then 1 portal, in fixed sequence.
4. Hazards: exactly 4 amber circles, fixed positions, never moving, shown from start with a faint unchanging outline. No flashing.
5. Player piece: knight-shaped marker with a gentle steady warm glow.
6. Hazard reset: on contact, pause piece for 2 s, then soft fade back to last checkpoint. No penalty counter.
7. Intro hint: text "Walk your piece to the light." shown for 5 s, then fades out on its own.
8. Checkpoint reached: soft tone and faint ring fill. No speech.
9. Portal: slow breathing light. On completion show "Route complete." No fanfare.
10. Timers: none. time_limit_s and turn_limit_s are null. No automatic session end.
11. Players at once: 1. Between players: 10 s pause with plain "Next player" prompt, skippable at any time.
12. Ending choices: repeat route, switch player, or exit calmly. Portal stays lit until player chooses.
13. Scoring: none shown. Optional private per-player count of completed routes, visible only to that player, toggleable off.
14. Leaderboard: none. No public ranking.
15. Audio/visual: no sudden motion, no sharp sounds, no particle bursts.
16. Tablet spectator view: optional, read-only, no ranking shown.

Said to the creator: The build plan is ready for Quiet Board Walk. It sets up a calm runner with 3 checkpoints, 4 fixed amber hazards, a 2 s gentle reset, and no timers or automatic endings. Players can skip the 10 s pause between turns, and no public ranking is shown.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":4,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
