# Calm garden walk for a 72-year-old first-time headset user

## Options

**1. Afternoon in the Longan Garden** (runner)
- Pitch: a slow walk around five things from her childhood garden, each waking up when she reaches it.
- Core loop: see a softly glowing spot on the real floor, walk about one metre to it, stand, watch a small surprise, look for the next glow.
- Why it suits her: the only skill is walking a few steps. She always sees the real room, the sofa and her daughter. No hazards, no clock, no score.

**2. Stepping Stones to the Water Jar** (tactics)
- Pitch: the floor becomes a 5 by 6 grid of garden stones; she steps stone to stone to gather jasmine, longan and eggs in order.
- Core loop: step onto a neighbouring stone, collect the item, wait while a chicken wanders past on its beat.
- Why it suits her: gentle and puzzle-like. The weakness is that a grid, turn order and "guards" are rules to learn, and stepping onto exact 0.6 m tiles makes an unsteady walker look down and worry.

**3. Shooing the Crows from the Longan Tree** (battle)
- Pitch: wave a bamboo stick to shoo crows away through three short chapters, ending with one big crow.
- Core loop: a crow lands, she swings, it flies off.
- Why it suits her: a familiar chore, but arm swinging while standing is a balance risk, and it has enemies and winning, which the brief rules out.

## Pick

Build **Afternoon in the Longan Garden**. The runner engine's checkpoints-in-order shape is already a guided walk once hazards are removed and the timer is off. It asks for nothing she has not done every day of her life, so the first headset experience is about the garden, not the device. The five stops map exactly onto the five things her daughter named, and the portal becomes the garden gate, placed next to the sofa so the walk ends where she can sit down.

## Prototype decisions

**Rules.** Walk to the glowing spot. Stand there. That is all. No controllers in her hands; nothing to press.

**Objective.** Visit 5 stops in order, then the gate. There is no win state shown, only an ending line.

**Mistakes.** None exist. If she walks to the wrong stop, nothing happens and the correct spot chimes once every 8 seconds. If she comes within 0.4 m of the play boundary, a low bamboo fence fades in at the edge and fades out when she steps back. Nothing ever resets or fails.

**Route.** Origin is the centre of the 3 x 3.5 m floor. X runs sofa (-1.5) to window (+1.5); Z runs back (-1.75) to front (+1.75). All standing spots are at least 0.5 m inside the edge. Six legs, 6.2 m in total, longest leg 1.4 m.

**Pacing.** Each surprise starts after she has stood on a spot for 2 seconds and lasts 15 to 20 seconds. The next glow appears only after the surprise ends. Expected length is 4 to 6 minutes; she can stay at any stop as long as she likes.

**Look.** Soft, slightly painted low-detail models at real size, placed 0.5 m beyond each standing spot so she never walks through one. The real room stays fully visible; only the five objects, some fallen leaves and the floor glows are added.

**Palette and lighting.** The room is bright, so use saturated, dark-outlined colours that survive glare: deep leaf green, terracotta, warm white jasmine, golden longan brown, weathered teak. Warm late-afternoon light with no dark areas. The stops on the window side are low to the ground, so she looks down and not into the glare.

**Feedback.** Sound: a quiet garden bed (doves, distant temple bell, leaves), one soft bell note when she arrives, and one sound per object. Visual: a 0.6 m wide ring of pale gold light on the floor that pulses slowly, with a thin line of petals on the floor pointing to the next spot.

**Safety.** Clear floor, no rugs or cables. Shoes or bare feet, no socks. No virtual object asks her to bend, reach above shoulder height, turn quickly or step backwards. Checkpoint radius is a generous 0.5 m. The session can be stopped at any moment by lifting the headset.

**Daughter's role.** She starts the game, fits the headset while her mother sits on the sofa, then walks at her mother's side within arm's reach, on the window side, for the whole session. She does not coach unless asked.

**Onboarding.** One minute seated on the sofa with the headset on, looking at the real room and at her daughter. Then one line of text, then she stands and takes the first 0.9 m step.

**Playtest questions.**
1. Did she start walking to the first glow without being told how?
2. At which stop did she stay longest, and did she speak about a memory?
3. Did she ever look unsteady, reach for her daughter, or look down at her feet for long?
4. Did she ask to do it again, or want to stop before the gate?

## Build plan

**Settings.** Hazards: 0. Timer: off (if the engine needs a value, 60 minutes, hidden). Score and counters hidden. Checkpoint radius 0.5 m. Dwell before trigger 2 s. Boundary fence warning at 0.4 m.

**Intro text** (shown while seated): "This is your living room, and a little of your garden. Walk slowly to the light on the floor. There is no hurry."

| # | Stop | Standing spot (x, z) | Leg | Object position | Surprise | Label text |
|---|------|----------------------|-----|-----------------|----------|------------|
| 0 | Start | (0.0, -1.1) | - | - | Garden sounds fade in | "Take your time." |
| 1 | Jasmine | (-0.7, -0.5) | 0.9 m | (-1.2, -0.5), 0.8 m tall bush | 12 buds open one by one; three petals drift down | "Mali. Jasmine for the morning garland." |
| 2 | Clay water jar | (-0.7, 0.6) | 1.1 m | (-1.2, 0.6), 0.7 m tall jar | Lid slides aside, water ripples, a small frog looks out | "The water was always cool." |
| 3 | Longan tree | (0.0, 1.1) | 0.9 m | (0.0, 1.6), trunk with a branch at 1.4 m | Leaves rustle, one bunch of longan lowers into view | "Lamyai. The sweet ones were at the top." |
| 4 | Chickens | (0.7, 0.5) | 0.9 m | (1.2, 0.5), on the floor | A hen clucks; 4 chicks walk out from behind her | "They followed you everywhere." |
| 5 | Wooden swing | (0.7, -0.5) | 1.0 m | (1.2, -0.5), seat at 0.45 m | The swing sways gently by itself, rope creaking | "Someone is still pushing." |
| 6 | Garden gate (portal) | (-0.6, 0.0) | 1.4 m | (-1.1, 0.0), low teak gate 0.9 m from the sofa | Gate opens, light turns golden, all five objects stay visible | "Come back any afternoon." |

**Ending text** (after 5 seconds at the gate): "The garden will be here. Sit down when you like." Nothing closes; the garden stays until the headset comes off.
