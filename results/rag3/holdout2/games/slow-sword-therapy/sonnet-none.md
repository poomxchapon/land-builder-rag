## Options

### 1. The Quiet Knight
- **Genre:** battle
- **Pitch:** A young knight travels in short chapters toward one great dragon. Each session opens one chapter of about five minutes, with slow, clearly signalled attacks and the dragon as the single final boss.
- **Core loop:** Watch the foe show its move, press a big clear key to block or dodge, press to strike when the opening appears, finish the chapter and collect a knightly honour.
- **Why it fits:** It is the sword adventure you described, with chapters that work as session rewards and a final dragon. It suits him only if attacks wait or are very slow and a mistake never sends him backwards. Brave and proud come from the fight, calm from the unhurried pace.

### 2. Road to the Dragon's Gate
- **Genre:** runner
- **Pitch:** The knight walks an ordered path of checkpoints to a portal, one short road per session, with the dragon's lair as the last road.
- **Core loop:** Walk to the next checkpoint, go around still or very slow danger circles, reach the portal.
- **Why it fits:** It is calm and fully self-paced with simple keys. It has no sword fighting, and hazard circles send him back, which may feel like punishment.

### 3. The Knight's Careful Steps
- **Genre:** tactics
- **Pitch:** A knight piece crosses small castle boards past sleepy guards, with the last board leading to the dragon's treasure.
- **Core loop:** Look at the board, plan a move, step past the guards, reach the goal.
- **Why it fits:** Thinking matters more than reflexes and you can talk through each move together. Guards move on a beat, which can add time pressure, and there is no sword battle or dragon fight.

Ruled out: custom (The tool builds only the runner, battle and tactics kinds of game.)

## Pick

**The Quiet Knight.** Only the battle genre gives him a real sword fight in chapters ending in one boss, which is the heart of your pitch and his love of knights. The design must keep it gentle: no timers, long and obvious warnings before each attack, generous or unlimited tries, and no lost progress.

Said to the creator: The battle kind has one fixed boss, so please check that the tool's boss can be your dragon in name and appearance. I have not confirmed that it can. I also have not confirmed that its attack speed, waiting for his key press, health loss or defeat can be adjusted. Before using it as a reward, play a chapter yourself. If it rushes him or sends him back after a mistake, the road or puzzle option may be kinder, though neither gives a sword fight. The five-minute length is a target, not a cut-off, and a slower session should simply take longer.

## Prototype decisions

# The Quiet Knight: prototype decisions

## 1. Look
- Calm storybook style: soft dawn colours, a plain background and one foe on screen.
- The knight is on the left and the foe on the right.
- Every foe move has a large still pose, an icon and one or two words ("Shield!" or "Step!").
- Large on-screen key pictures show which key to press. The right one glows.
- No flashing, screen shake, countdown bars or sudden loud sounds.

## 2. Story beats
Four chapters, one per session. The dragon is the only boss; chapters 1 to 3 are the road to it.
1. **The Gate:** the knight practises blocking and earns the Shield Honour.
2. **The Bridge:** the knight learns to step aside and earns the Steady Feet Honour.
3. **The Tower:** block and step are mixed, and he earns the Brave Heart Honour.
4. **The Dragon:** the single final fight. The dragon bows and lets the village be, and he is named a Quiet Knight.

## 3. Flow and times (about 5 minutes, never enforced)
| Part | About |
|---|---|
| Choose today's chapter, read two short story lines | 30 s |
| Practise the keys, with no way to fail | 30 s |
| Fight, around 8 to 10 exchanges | 3 min |
| Honour and cheering | 1 min |

Each exchange: the foe shows its move and **waits**. He presses block or step. An opening appears and **waits**. He presses strike.

## 4. Rules the player reads
- Look at the foe.
- **S** = Shield.
- **D** = Step aside.
- **SPACE** = Strike when you see the star.
- Take all the time you want.
- If you press a different key, just try again.

## 5. Scoring
- No points, timer, grades, lives or leaderboard.
- Each good strike lights one gem on the foe's bar. A lit gem never goes out.
- A different key gives a gentle "Try again" and the same move stays on screen.
- Finishing a chapter always gives its honour.

## 6. What happens at the end
- The knight raises his sword and the new honour appears beside earlier ones.
- The screen stays until someone presses a key, so you and his mum can cheer.
- The next chapter does not start by itself.
- If he stops partway, nothing is lost that matters: he can replay that chapter from its start, with no message about failing.

## 7. Playtest questions
1. Can he find S, D and SPACE without help? Would key stickers help?
2. Does he understand each foe pose before pressing?
3. Does waiting feel calm, or does he wonder if the game has stopped?
4. How long does one chapter really take him?
5. Does the dragon feel exciting without feeling frightening?
6. Does holding or repeatedly pressing a key cause confusion?
7. Does he want to show his honour to you or his mum?

Said to the creator: I've planned four chapters of about five minutes each, ending with the dragon. There are two foe moves to answer (shield or step aside), no time limits, and a wrong key never sends him back.

Please check these in the first build, as I can't confirm the battle format supports them: attacks that wait for his key press, no health loss, the S, D and SPACE keys with large pictures, a dragon as the fixed boss, and honours that are still there next session. If attacks can't wait, don't assume that slow ones will be comfortable for him. Try it yourself before he plays.

## Build plan

# The Quiet Knight: build plan

1. **Game type and device:** genre "battle", 1 player, clinic laptop, keyboard only. 4 chapters, 1 per session. The dragon in chapter 4 is the only boss. No time limit and no turn limit.
2. **Screen:** soft dawn colours, plain still background, knight on the left, one foe on the right. Story text is at least 32 px and move words at least 64 px. No flashing, screen shake, countdown bars or sudden loud sounds.
3. **Keys:** S = Shield, D = Step aside, SPACE = Strike. Show all 3 as on-screen keys at least 96 px high (SPACE at least 288 px wide). Only the correct key glows, with a steady glow.
4. **Foe moves (2 hazards):** "Shield!" is answered with S. "Step!" is answered with D. Each has its own large still pose, icon and word, told apart by shape as well as colour.
5. **Exchange:** (a) The foe shows a move and waits with no limit. (b) The correct key plays a slow block or step of about 1 s. (c) A star appears and waits with no limit. (d) SPACE strikes, over about 1 s, and lights 1 gem. (e) Pause 1.5 s, then show the next move.
6. **Wrong key:** show "Try again" for 2 s with no harsh sound. The same pose or star stays. No damage, no lost gems, no going back.
7. **Held and repeated keys:** count one press only after the key is released. Ignore game keys during animations and pauses, and do not store them for later. Other keys do nothing during a fight.
8. **Chapters (gems = exchanges):**

| Chapter | Foe | Exchanges | Shield / Step | Honour |
|---|---|---|---|---|
| 1 The Gate | Gate guard | 8 | 8 / 0 | Shield Honour |
| 2 The Bridge | Bridge guard | 8 | 0 / 8 | Steady Feet Honour |
| 3 The Tower | Tower guard | 9 | 5 / 4 | Brave Heart Honour |
| 4 The Dragon | Dragon | 10 | 5 / 5 | Quiet Knight |

9. **Mixed order:** in chapters 3 and 4, use a fixed order with no more than 2 of the same move in a row. Chapter 3: S, S, D, S, D, D, S, D, S. Chapter 4: S, D, D, S, S, D, S, D, D, S.
10. **Chapter start:** a chapter menu, then 2 short story lines, each screen waiting for SPACE. Then practice with no way to fail: 1 try of each key used in that chapter.
11. **Chapter end:** the knight raises his sword and the new honour appears beside earlier ones. In chapter 4 the dragon bows and lets the village be. Ignore keys for 2 s, then any new key press returns to the menu. The next chapter never starts by itself.
12. **Saving:** keep earned honours on the laptop between sessions. All 4 chapters can be chosen, so you pick today's. Leaving partway restarts that chapter next time, with no failure message.
13. **Leave out:** points, timer, grades, lives, health loss, game over and leaderboard.
14. **Check before the first session:** leave a move waiting for 2 minutes, hold each key down, press keys rapidly, and reopen the game to confirm the honours remain. Time one full chapter; the target is about 5 minutes but is never enforced.

Said to the creator: I've written the build plan: four chapters of 8 to 10 exchanges, where every attack and strike waits for him and a wrong key costs nothing. The tool's battle has one fixed boss and I haven't confirmed what it can change, so check that it appears as a dragon, that attacks can wait indefinitely, that he takes no damage and that honours are saved between sessions. If any of these isn't possible, settle that before he plays. Please try one chapter yourself first.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":2,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
