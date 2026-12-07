# Co-op game for two friends, PC + phone cross-play

## Options

### 1. Lantern & Cartographer
**Pitch:** One friend walks a dark, shifting ruin with a lantern; the other holds the only map and the only way to move the walls.

- **Core loop:** Scout a room, describe what you see, the map-holder rotates or slides a wall section, the walker crosses, grabs a relic shard, both escape before the ruin floods.
- **Why two players need each other:** The Walker sees enemies, glyphs and traps but only 4 tiles around them. The Cartographer sees the whole layout and the flood line but no enemies or glyphs, and cannot move the Walker. Neither view is enough to solve a room.
- **PC and phone:** Either role works on either device. Walker is one-stick movement plus one action button. Cartographer is tap and drag on a grid. Both fit a 6-inch screen.

### 2. Twin Bellows
**Pitch:** Two smiths at one magical forge build a weapon for a hero who is fighting a boss on the other half of the screen.

- **Core loop:** Read the boss's next attack, one player heats and shapes, the other quenches and enchants, throw the finished item to the hero before the attack lands.
- **Why two players need each other:** Every item needs two stations that are used at the same moment, and each player only sees their own station's recipe half.
- **PC and phone:** Timing taps and holds; identical on both. Risk: it is rhythm-heavy, so network delay hurts it more.

### 3. Signal Fire
**Pitch:** Two lighthouse keepers on separate islands guide a fleet through a storm by combining their beams.

- **Core loop:** Ships appear, each keeper aims a beam, where the beams cross becomes a safe point, ships sail to it; rocks and sea monsters force constant re-aiming.
- **Why two players need each other:** A single beam does nothing; only the crossing point guides ships.
- **PC and phone:** Drag to aim on phone, mouse to aim on PC. Simple, but story and fantasy are thin and it risks feeling the same every minute.

## Pick

I would build **Lantern & Cartographer**. It hits all four requested feelings: challenge from the flood timer, fellowship because the whole game is talking on the voice call, fantasy from the ruin, and story because each run recovers one shard of a legend. Its asymmetry is in information, not in reflexes, so a phone player is never weaker than a PC player and 150 ms of delay does not break it. Rooms are small and grid-based, so content is cheap to make and a 12-minute run is easy to tune.

## Prototype decisions

**Rules**
- Two roles, chosen in the lobby, swapped freely between runs.
- The ruin is a chain of rooms. Each room is a 9 x 9 tile grid.
- The Walker moves one tile at a time, sees a radius of 4 tiles, and carries a lantern with 3 hearts.
- The Cartographer sees the full room as a blueprint (walls, doors, the exit, the flood line) but not enemies, glyphs or the Walker's hearts. They see the Walker as a dot.
- The Cartographer has 3 tools: **Rotate** a 3 x 3 wall block by 90 degrees (2 s cooldown), **Slide** one row or column by 1 tile (4 s cooldown), **Seal** one door for 5 s (10 s cooldown).
- Glyph locks: the Walker sees a 3-symbol glyph on a door; the Cartographer has a codex of 12 symbols and must enter the matching sequence. The Walker must describe the symbols aloud.
- Shades (enemies) walk fixed patrols at 1 tile per second. Touching one costs 1 heart. They cannot pass sealed doors.

**Objective:** Reach the Heart Chamber, take the relic shard, and get out through the final gate.

**Fail state:** The Walker loses all 3 hearts, or the flood reaches the Walker's tile. Fail restarts the current room once per run (one shared "second breath"); a second fail ends the run.

**Win and scoring:** Clearing the final room wins. Score = seconds left across all rooms x 10, plus 200 per heart kept, plus 500 if the second breath was not used. Three star thresholds: 1,500 / 3,000 / 4,500. Each win unlocks one of 8 story fragments, read aloud by the Walker's character.

**Stages (one run = 6 rooms, about 12 minutes)**

| Room | Time limit | Shades | Glyph locks | New element |
|---|---|---|---|---|
| 1 | 90 s | 0 | 0 | Rotate only |
| 2 | 100 s | 1 | 1 | Glyph lock |
| 3 | 110 s | 2 | 1 | Slide |
| 4 | 120 s | 3 | 2 | Seal |
| 5 | 130 s | 4 | 2 | Flood rises from 2 sides |
| 6 (Heart Chamber) | 150 s | 5 | 3 | Take the shard, then walk back out as the flood speeds up by 50 percent |

Total play time 700 s, plus about 20 s of transitions.

**Difficulty ramp:** The flood covers 1 row every 10 s in room 1, down to 1 row every 6 s in room 6. After a first win, "Deep" mode adds 1 Shade per room and cuts each timer by 15 s. Rooms are picked from a pool of 4 hand-made layouts per slot (24 rooms in total) so runs differ.

**Controls**
- Walker, PC: WASD or arrows to move, Space to interact, Q to ping a tile.
- Walker, phone: left-thumb virtual stick, one right-thumb action button, double-tap a tile to ping.
- Cartographer, PC: click a tool, click a block or row; number keys 1 to 3 select tools; click symbols for glyphs.
- Cartographer, phone: tool bar at the bottom, tap a block, swipe a row to slide it, tap symbols in a 4 x 3 grid. Minimum touch target 48 px.
- Portrait on phone for the Cartographer, landscape for the Walker.

**Look and palette:** Top-down, flat 2D shapes, no textures. Walker view: near-black indigo (#12122B) with a warm lantern circle (#FFB347) and red Shades (#E5484D). Cartographer view: parchment (#F1E4C6) with ink lines (#2B2A33) and teal flood (#2CA6A4). The two screens should look like different worlds on purpose.

**Feedback:** Stone grind and a 150 ms screen shake on both screens when a wall moves. A heartbeat that speeds up when the flood is within 2 rows. A chime that rises one note for each correct glyph symbol, a dull thud on a wrong one. Phone vibration (40 ms) on damage. Pings appear on the partner's screen as a pulsing ring for 3 s.

**Onboarding:** No text tutorial. Room 1 has no enemies and one wall that blocks the only path, so the pair must talk and rotate it. Each new tool appears with a single one-line label the first time. The first glyph lock uses only 4 very distinct symbols.

**Playtest questions**
1. In the first 60 seconds, did the pair start describing their screens to each other without being told?
2. Does either role feel like the "helper" instead of an equal? Which one do players ask to play again?
3. How many rooms did first-time pairs clear, and where did they fail (flood, Shades or glyphs)?
4. Does the phone player make more input errors than the PC player in the same role?

## Build plan

**Order for a first playable**
1. Web client with a 9 x 9 grid, Walker movement and the lantern radius (single player, local).
2. Cartographer view of the same room, with Rotate only.
3. Networking: room code lobby, two clients, shared state.
4. Flood timer, hearts, fail and restart.
5. Rooms 1 to 3, with one Shade type and one glyph lock.
6. Touch controls and phone layout; test on one real Android phone and one iPhone.
7. Slide, Seal, rooms 4 to 6, scoring, sound.

**Technical approach:** A browser game in TypeScript with a 2D canvas renderer (PixiJS or plain Canvas), so one build runs on PC and phone with no install; wrap it as a PWA later. A small authoritative Node.js server over WebSockets holds the room state and ticks at 10 Hz; clients send inputs and render the part of the state their role may see. The server filters state per role so the hidden information cannot be read from the client. Rooms are JSON files. Join by 4-letter code; voice stays on the players' own call.

**Main risks**
- **One role is boring.** The Cartographer may wait too much. Mitigation: short cooldowns, and test from step 2.
- **Voice dependence.** Without a call the game does not work. Mitigation: pings and 6 quick emotes as a fallback.
- **Content cost.** 24 hand-made rooms is the largest task. Mitigation: ship the first playable with 6 fixed rooms.
- **Phone readability.** A 9 x 9 grid with tool bar is tight in portrait. Mitigation: check on a 5.8-inch screen at step 6, and drop to 7 x 7 if targets fall under 48 px.
- **Reconnects.** Mobile connections drop. Mitigation: the server keeps a room alive for 60 s and pauses the flood while a player is missing.
