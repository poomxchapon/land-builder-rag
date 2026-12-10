# Prik vs. the Yak: mall booth MR game

## Options

**1. Prik's Fire Blade** (battle)
- Pitch: Stand on the carpet, swing a flaming chili sword, and cut down ghosts until a giant Yak steps into the mall.
- Core loop: enemy approaches, swing to hit, combo grows, next enemy; the boss arrives on a fixed clock.
- Why it suits: swinging an arm needs no teaching, the player barely has to walk, a boss in the real mall is the "wow", and hits convert directly into a score.

**2. Chili Dash** (runner)
- Pitch: Run Prik's delivery route across the carpet, touching glowing snack bags in order while dodging ghost hands, then jump into the portal.
- Core loop: walk to checkpoint, avoid hazard, next checkpoint, portal; time left is the score.
- Why it suits: easy to understand and fun to watch, but a first-timer in a headset walking fast on a 3 by 4 m carpet with a crowd on three sides is the riskiest choice, and there is no monster fight.

**3. Ghost Market** (tactics)
- Pitch: Move Prik across a floor board of market stalls, grab the snacks in order, and stay out of the path of ghosts that step on a beat.
- Core loop: watch the beat, step one square, capture, repeat.
- Why it suits: safe and calm, good for younger children, but it is slow to explain, weak on the TV, and gives no "hero" moment in two minutes.

## Pick

Build **Prik's Fire Blade**. It is the only option that delivers the pitch: a Thai folklore monster, a hero feeling, and a score. It is also the safest, because enemies come to the player, so the player stays on a centre mat. One mismatch: the pitch asks for fireballs and the battle engine is described as sword fighting, so the design uses a flaming chili sword. Thrown fireballs go in only if the engine turns out to support projectiles, which I could not confirm.

## Prototype decisions

**Time budget.** 25 players an hour is 144 seconds each. Two minutes of fighting leaves 24 seconds to swap a headset, which will not hold. So the two minutes is headset-on time: 15 s onboarding, 90 s fight, 15 s score screen, then a 24 s swap. Use two headsets so the next player is fitted while the current one plays.

**Rules.** One controller, in the dominant hand, is the sword. Any swing that touches an enemy counts. No buttons.

**Objective.** Score as many points as possible in 90 seconds and defeat the Yak.

**Fail state.** None. The player cannot die. Being hit resets the combo and flashes the screen edge red.

**Scoring.**
- Mask ghost: 100
- Krahang flyer: 150
- Yak body hit: 50; glowing belly weak point: 200
- Yak defeated: 2,000 plus 50 per second left
- Combo: every 5 hits without being hit adds 0.5 to the multiplier, capped at x3

**Stages.** Each stage ends on the clock, and leftover enemies fade out. This assumes the engine allows timed chapter changes; if it only advances on kills, lower the counts until a child clears each stage in time.

| Stage | Clock | Enemies | Behaviour |
|---|---|---|---|
| 1 Warm-up | 0 to 20 s | 6 mask ghosts (Phi Ta Khon style), one at a time | Slow float, 1 hit each, never attack |
| 2 Swarm | 20 to 45 s | 8 mask ghosts in pairs, 4 Krahang flyers | Ghosts bump the player after 4 s; flyers swoop at chest height |
| 3 Yak | 45 to 90 s | 1 Yak (3 m tall), 30 hits of health | Club slam every 8 s with a 1.5 s red warning; belly glows for 3 s after each slam |

If the Yak falls early, golden chilies worth 100 each rain down until the clock ends.

**Difficulty ramp.** Stage 1 cannot be failed. Stage 2 adds numbers and height. Stage 3 adds timing. Enemy height scales to the player's head height, set at the start.

**Two-minute limit.** The game ends itself at 90 s and shows the score. Staff never have to interrupt a fight.

**Look, palette, lighting.** Mixed reality passthrough: the player sees the real mall. Low-poly, flat-shaded enemies with no gore. Chili red, flame orange and gold for the player's side; jade green and purple for ghosts. Enemies are self-lit so they read under bright mall lights. A glowing red ring on the floor marks where to stand.

**Feedback.** Each hit gives a flame burst, a controller buzz, a drum hit, and a pop-up number. Combo milestones play a rising gong. The Yak's slam shakes the floor ring. The last 10 seconds tick.

**Safety.** The player stands on a 1.5 m round mat in the carpet centre. Enemies spawn only in a 120-degree arc toward the closed back side, so swings point away from the crowd. Rope stanchions sit 1 m outside the carpet edge. Wrist strap is mandatory. One staff member stands behind the player at all times.

**Crowd and TV.** The TV shows the player's view with score, combo and clock in large type, plus today's top score. Between players it shows the top 5.

**Brand and mascot.** Prik rides on the sword hilt, cheers on combos, and presents the score. Defeated enemies drop snack bags. The score screen carries the snack logo.

**Onboarding.** 15 seconds, no reading needed: Prik says "Swing!", one static ghost appears, and the fight starts when it is hit.

**Playtest questions.**
1. Do 8-year-olds land their first hit within 5 seconds?
2. Does anyone step off the mat, and during which stage?
3. What share of players defeat the Yak? Target is 30 to 40 percent.
4. Does the full cycle fit in 144 seconds with two headsets?

## Build plan

1. **Onboarding scene:** floor ring, Prik, 1 static ghost, head height capture.
2. **Stage 1:** 6 mask ghosts, spawn every 3 s, speed 0.5 m/s, 1 health.
3. **Stage 2:** 4 pairs of ghosts every 5 s, speed 0.8 m/s; 4 flyers at 22, 28, 34 and 40 s.
4. **Stage 3:** Yak with 30 health, slam every 8 s, 1.5 s warning, 3 s weak point; golden chili bonus round.
5. **Timer and scoring:** 90 s clock, stage changes at 20 s and 45 s, values and combo as above, daily top-5 table that resets each morning.
6. **Player text (Thai and English):** "Stand in the ring", "Swing!", "Combo x2", "The Yak is coming!", "Hit the glow!", "Time!", "Your score", "Today's best".
7. **Staff routine per player:**
   - While the previous player fights: fit the spare headset and strap on the next person, say "swing at everything, stay in the ring".
   - Swap (24 s): walk the player to the mat, press start.
   - During play: stand behind the player, watch the mat edge.
   - At the score screen: photograph the player with the TV score, write name and score on the board if top 5, take the headset, wipe it.
