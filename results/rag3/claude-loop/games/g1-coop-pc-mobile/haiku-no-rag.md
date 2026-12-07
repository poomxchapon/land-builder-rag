## Options

**1. Lanternfall (co-op tower defense with a story spine)**
- Genre: Real-time co-op tower defense with narrative.
- Pitch: A dying kingdom's last lanterns must stay lit through nine nights while shadow creatures descend. One of you holds the eastern bridge, the other the western keep; each night a messenger brings a new fragment of the kingdom's history.
- Core loop: Place and upgrade lantern-towers on a shared map, watch the wave, repair, then read the story fragment before dawn.
- Why it fits: Challenge comes from splitting a shared resource budget in real time. Fantasy and story ride on the nightly fragments. Fellowship is forced by the two-keep layout.

**2. Hollow Cartographers (asymmetric co-op exploration)**
- Genre: Asymmetric co-op puzzle-exploration.
- Pitch: One player is a surveyor in a sunlit map room who sees the layout but cannot move. The other is a wanderer inside a dark, shifting labyrinth who cannot see the map. Together they find the way out of a cursed mountain.
- Core loop: The surveyor reads hints and marks routes; the wanderer executes, moves, and reports what they see; the map changes after each escape.
- Why it fits: Strong fellowship through forced communication. Story unfolds through the mountain's ruins and the surveyor's notes. Challenge is the information gap itself.

**3. Tidewright (co-op ship survival and crafting)**
- Genre: Real-time co-op survival sailing.
- Pitch: A crew of two keeps a salvaged ship afloat across a storm sea, repairing hull and sails while reaching the drowned city that holds their missing captain.
- Core loop: Sail to a waypoint, gather salvage during storms, repair and upgrade the ship, then push onward.
- Why it fits: Rich fantasy and a clear goal. Challenge comes from resource triage. Fellowship builds from shared repairs, but the loop is slower and harder to tune for short sessions.

## Pick

Option 1, Lanternfall. It has the clearest real-time challenge, a direct split of responsibility that makes both players matter, and a story delivered in short bursts that suits sessions across two devices. Tower defense also scales well from PC to mobile: the same map works with touch placement and a larger screen for the wave view. Option 2 is strong but depends heavily on precise communication, which is harder to get right in a first prototype.

## Prototype decisions

1. **Look:** Top-down 2D map, warm lantern light against blue-black shadow. Each player's half is color-tinted (amber west, teal east) so ownership reads at a glance. Ink-style story cards between nights.
2. **Story beats:** Night 1, the kingdom's last lamp is lit. Night 3, a traitor's signal is found. Night 6, the keep's founder speaks through a lantern. Night 9, the choice of which lantern to extinguish decides the ending.
3. **Flow with times:** Each night lasts 90 seconds of build time, then a 60-second wave, then a 20-second story card. Nine nights total, about 22 minutes per run.
4. **Rules the player reads:** Each player has 100 light (shared budget refilled by 4 per second). Lantern-towers cost 30 light. Shadows that reach a dark lantern are lost. Lost lanterns cannot be rebuilt on that night.
5. **Scoring:** Points for each shadow stopped, bonus for lanterns still lit at dawn, bonus for fast placement. Score shown only as a team total, not per player.
6. **End:** If the final lantern stays lit after night 9, the kingdom survives and the chosen ending plays. If the last lantern goes dark, the kingdom falls and the run restarts from the last checkpoint night.
7. **Playtest questions:** Do both players feel their choices matter? Is the 4 light refill too fast or too slow? Do story cards get read or skipped? Does the team total cause blame or shared pride? Can a mobile player place towers without mis-taps?

## Build plan

1. Engine: any real-time-capable stack; prototype in a web canvas with WebSocket sync for PC and mobile browser support.
2. Networking: authoritative server ticks every 100 ms; clients send placement intents only.
3. Map: 2 sectors (west keep, east bridge), 12 placement slots each.
4. Light economy: 100 start, +4 per second, 30 per lantern-tower, cap 100.
5. Waves: 9 nights, shadow count 6 on night 1 rising by 3 per night.
6. Story cards: 9 text cards, shown for 20 seconds, skippable after 5 seconds.
7. Scoring: 10 points per shadow stopped, 50 per lit lantern at dawn, 1 point per second saved on build phase.
8. Session: create-room code, two players, reconnect window of 30 seconds.
9. Mobile UI: tap to place, long-press to upgrade, minimum touch target 44 px.
10. Playtest: 5 sessions, log time per night, skip rate of story cards, and disconnect count.
