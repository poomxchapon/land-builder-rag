## Options

### 1. Floor Inspector
- **Genre:** runner
- **Pitch:** Walk a tight route across your own flooring, passing ordered checkpoints styled as site inspection points, dodging spill circles, and finishing at your logo portal.
- **Core loop:** Step to the next numbered checkpoint, pick a safe line around the hazard circles, get sent back if you touch one, reach the portal as fast as you can within 60 seconds.
- **Why it fits:** The floor under their feet is the product and the theme. The rules are clear in seconds to a first-time headset user, and the finish time ranks easily.

### 2. Forklift Alley
- **Genre:** runner
- **Pitch:** A warehouse-themed crossing where hazard circles mark vehicle zones and the player zigzags between loading bays to reach the logo portal.
- **Core loop:** Read the gaps between hazard circles, walk to the next bay, restart from the checkpoint after a mistake, finish quickly.
- **Why it fits:** It shows an industrial setting buyers recognise and gives spectators an obvious near miss to react to.

### 3. Logo Lap
- **Genre:** runner
- **Pitch:** A very short, simple loop with few hazards that nearly everyone finishes, ending at a large logo portal.
- **Core loop:** Follow the checkpoints round the loop, avoid a handful of circles, step into the portal.
- **Why it fits:** It gives the fastest queue turnover and the least frustration for visitors in suits, though times will be close and the contest less exciting.

Ruled out: battle (A sword fight with a fixed boss does not use your floor, and swinging arms on a small, busy stand adds risk.); tactics (A guard-timing board puzzle is slower to learn and does not give the walk-on-our-floor moment you described.)

## Pick

**Floor Inspector.** It ties the brand to the product most directly and can be tuned so a careful first-timer finishes well inside 60 seconds while a sharp one still has room to beat them. The thrill comes from tight route choices and the clock, not from running.

Said to the creator: Please plan for brisk walking, not sprinting. A headset wearer on a 3 by 3 metre stand can easily hit a wall, table or passer-by. I would keep the route within about 2 by 2 metres, leave a clear margin, remove furniture and cables, set the headset boundary, and have a staff member spotting every go. Avoid wording like 'sprint' or 'run' in signs, and check the venue's and your insurer's rules.

A fastest-time prize rewards rushing, so the spotter should be able to stop a go. Visitors who do not finish within 60 seconds should get no ranked time. Decide how ties are settled, and allow a few minutes per visitor for fitting and wiping the headset.

Emails: collecting them can be allowed, but the rules depend on where the fair is. Typically you need to say who you are and what you will use the address for, link a privacy notice, use a separate unticked box for marketing, and keep the data secure with a deletion date. Do not make marketing consent a condition of winning. The prize draw or contest may also need written terms. Please have someone qualified check this.

I have not confirmed that the tool can collect emails, ask for a name, enforce the 60 second cut-off, reset the leaderboard daily or put your logo on the portal. Check these before promising them. For emails, a separate sign-up form on a tablet at the stand is a sensible fallback, matched to the leaderboard by a nickname.

## Prototype decisions

# Floor Inspector: prototype decisions

## 1. Look
- Mixed reality: the visitor sees the real stand and your real flooring. Only game objects are added.
- Play area: 2.4 x 2.4 m, centred in the 3 x 3 m stand, leaving a 0.3 m margin on each side. The margin must be clear of tables, posts, cables and people.
- 5 checkpoints: flat numbered inspection tags (1 to 5), with only the next one lit.
- 4 hazards: flat spill circles about 0.4 m across, in a strong colour that stands out from your carpet.
- Finish: a portal carrying your logo. Custom logo support needs confirming. The fallback is a portal in your brand colour in front of a physical logo banner.
- Nothing appears above head height or behind the player without a visible cue.

## 2. Story beats
1. "You are today's floor inspector."
2. Check 5 points on the floor, in order.
3. Stay out of the spills.
4. File your report by stepping into the logo portal.
5. "Inspection passed" with your time.

## 3. Flow with times
| Stage | Time |
|---|---|
| Staff wipe the headset, fit it and explain the rules | about 30 s |
| Stand on the start spot, 3-2-1 countdown | 5 s |
| Inspection run | 60 s maximum |
| Result and name entry | about 20 s |
| Headset off and handover | about 15 s |

A full turn is a little over 2 minutes at most, so plan for about 25 to 30 visitors an hour. A clean run should take about 20 to 30 s (to be tested).

## 4. Rules the player reads
- Walk, don't run.
- Step on the lit checkpoint. Go in order, 1 to 5, then enter the portal.
- Touch a spill and you are sent back: return to your last checkpoint. The clock keeps running.
- You have 60 seconds.

**Walking replaces sprinting.** The space is too small to sprint safely in a headset, especially in office shoes. The thrill comes from the clock and tight lines. A staff spotter watches every run and can stop it.

**Send-back in a real room:** the player cannot be moved, so the game must show clearly which spot to walk back to.

## 5. Scoring
- Score is the time from "Go" to entering the portal. Lower is better.
- Only finished runs are ranked. At 60 s the run ends as unfinished.
- The leaderboard resets each day. The fastest time wins the drone.
- Decide before the show: one prize-eligible attempt per person, and a tie goes to whoever set the time first. Staff apply both.
- Use the same layout all day so times compare fairly.

## 6. What happens at the end
- Finish: logo moment, time shown, name entry, place on today's board.
- Time out: "Inspection incomplete", checkpoints reached, name entry, listed as unfinished.
- Show the leaderboard on a screen or a staff-updated board facing the aisle. A live external screen needs confirming.
- **Emails:** keep them out of the game. Use a separate sign-up form on a tablet or paper, with a privacy notice and an unticked opt-in for marketing. To contact the drone winner, say what the email will be used for. Do not make marketing consent a condition of entry. Check the data protection and prize competition rules where the fair is held.

## 7. Playtest questions
1. Does anyone break into a run, overshoot the play area or lose balance?
2. Can a first-time headset user start within 30 s of explanation?
3. Are the spills and tags easy to see on your carpet under hall lighting?
4. Do people in suits and dress shoes manage the turns comfortably?
5. Is a clean run 20 to 30 s, and do most people finish within 60 s?
6. After a send-back, does the player know where to go?
7. Does tracking stay aligned through a busy day, with people crowding the stand?
8. Do onlookers understand what is happening, and do players remember your company name afterwards?

Said to the creator: I've planned 5 checkpoints, 4 spill circles and a strict 60 second limit on a 2.4 x 2.4 m area, which leaves a margin inside your stand. I changed one thing: visitors walk briskly instead of sprinting, because sprinting in a headset in that space and in dress shoes risks falls and collisions. Please have a staff spotter on every run. I'd collect emails on a separate form, not in the game, with a privacy notice and optional marketing consent, and check the local data and prize draw rules. Your logo on the portal and a live leaderboard screen both still need confirming. At about 2 minutes a turn, expect roughly 25 to 30 players an hour.

## Build plan

# Floor Inspector: build plan

1. **Setup:** genre runner, Quest mixed reality (passthrough), 1 player, 5 checkpoints, 4 hazards, 60 s limit, no turn limit. Add only game objects over the real stand.
2. **Space:** 3 x 3 m stand with a 2.4 x 2.4 m play area centred in it and a 0.3 m clear margin. Coordinates below are in metres from the centre, as (x, z): +x is the player's right and +z is forward from the start facing.
3. **Start spot:** (-0.9, -0.9), facing +z. Run a 3-2-1 countdown, then show "Go" and start the clock.
4. **Checkpoints:** flat numbered inspection tags, trigger radius 0.2 m, taken strictly in order. Only the next one is lit.
   - 1: (-0.9, 0.3)
   - 2: (-0.3, 0.9)
   - 3: (0.9, 0.9)
   - 4: (0.9, -0.3)
   - 5: (0.2, -0.9)
5. **Hazards:** 4 static flat spill circles, radius 0.2 m, in a colour that contrasts strongly with the carpet.
   - A: (-0.75, -0.3), clips the straight line from start to 1
   - B: (0.3, 0.9), blocks the line from 2 to 3
   - C: (0.75, 0.3), clips the line from 3 to 4
   - D: (0.1, -0.45), blocks the line from 5 to the portal
6. **Portal:** (0, 0), trigger radius 0.25 m, inactive until checkpoint 5 is taken. Keep it visibly dim until then. Use your logo if custom images are supported. Otherwise use your brand colour, with a physical logo banner beside the stand.
7. **Touch detection:** the headset tracks the head more reliably than the feet, so test checkpoints and spills against the head position projected onto the floor. Tell players "keep your body clear of the spills".
8. **Send-back:** on touching a spill, flash it, play a sound and light the last checkpoint taken (the start spot if none) with the text "Go back" and a floor arrow. No progress counts until the player reaches it. The clock keeps running. Never move the camera or the world.
9. **Visibility:** keep tags, spills and arrows flat on the floor. Put the timer and next-checkpoint number at chest to eye height, with an arrow whenever the target is out of view.
10. **On-screen text:** "You are today's floor inspector." / "Walk, don't run. Tags 1 to 5 in order, then the portal." / "Spills send you back." / "60 seconds."
11. **Finish:** record time from "Go" to portal entry, to 0.01 s. Show "Inspection passed", the time, the logo, name entry and today's rank.
12. **Time out:** at 60 s show "Inspection incomplete" and checkpoints reached, then name entry. List as unfinished, below all finished runs and not ranked for the prize.
13. **Leaderboard:** lower time ranks higher, ties go to the earlier time, reset daily, same layout all day. Confirm that name entry, daily reset and an external screen are supported. Fallback: staff keep a board facing the aisle.
14. **No email field in the game.** Use a separate tablet or paper form with a privacy notice and an unticked marketing opt-in. Entry must not depend on marketing consent. Check local data protection and prize competition rules.
15. **Staff routine:** wipe the headset, check alignment against two taped floor marks, brief the player, spot every run and stop it if needed. One prize-eligible attempt per person.
16. **Test before the show:** clean runs take about 20 to 30 s; nobody overshoots the margin; the gaps around spills are comfortable for adults in dress shoes (especially B, C and D); the send-back is understood; tracking holds with a crowd around. If it feels too tight, shrink the spill radius to 0.17 m.

Said to the creator: Here is the build plan for Floor Inspector, with positions for all 5 tags, 4 spills and the portal on a 2.4 m square. The layout is untested, so walk it on your carpet in dress shoes before the show. Please check whether your logo, name entry, daily reset and an external leaderboard screen are supported; I have given fallbacks for the logo and leaderboard. Players walk rather than sprint, and emails stay on a separate sign-up form.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":5,"hazards":4,"time_limit_s":60,"turn_limit_s":null,"players_at_once":1}
