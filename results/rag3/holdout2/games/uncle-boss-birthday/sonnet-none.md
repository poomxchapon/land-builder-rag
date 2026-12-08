## Options

### 1. The Crown of King Ravi
- **Genre:** battle
- **Pitch:** Arjun is a young knight who fights through a few short, silly chapters to reach King Ravi, a big, boastful man in an oversized crown. The same boss waits for every child, so they can compare how they did.
- **Core loop:** Swing, dodge and strike with the keyboard, clear the chapter, move on to the next, then take on King Ravi. Defeats are bloodless and comic, and the next child steps up when a turn ends.
- **Why it fits:** It gives Arjun real sword fighting, chapters and a big final boss. The boss is fixed, so turns are comparable, and a boss fight gives the crowd something to shout at.

### 2. Race to the Royal Portal
- **Genre:** runner
- **Pitch:** A knight dashes through checkpoints, dodging rolling hazards, to reach the portal into the king's castle.
- **Core loop:** Move between checkpoints in order, avoid hazard circles, get sent back when hit, and reach the portal as fast as possible.
- **Why it fits:** It is very easy to learn on a keyboard, bloodless and quick for taking turns, but it has no sword fighting and no boss.

### 3. Knight's Gambit
- **Genre:** tactics
- **Pitch:** A knight piece sneaks past guards that move on a beat to reach the king's throne.
- **Core loop:** Watch the guards' rhythm, move your piece at the right moment, and solve each board.
- **Why it fits:** It is bloodless and playable with a keyboard, but it is a puzzle with little heroic sword action and a poor fit for a shouting crowd.

Ruled out: runner (It has no sword fighting or boss fight, which are the heart of the pitch.); tactics (It is a slow, thoughtful puzzle, not a heroic sword adventure for an excited party.); custom (The tool only builds the runner, battle and tactics games, and the battle game already fits.)

## Pick

**The Crown of King Ravi.** Only the battle game delivers what you asked for: swords, chapters and a big boss at the end. It also keeps that boss the same for all nine children.

Said to the creator: The battle game has one fixed boss, and I can't promise it can be changed to look like Uncle Ravi, wear a crown or carry his name. Please treat King Ravi as the idea we are aiming for until we confirm what the boss's look and name allow. You said a big man with a crown would be fine, but even that needs checking. Also plan for time: nine children at up to ten minutes each is as much as 90 minutes before cake. If that is too long, we should aim for shorter turns of about five minutes, or about 45 minutes in total. Please also preview the fight yourself before the party to make sure it is gentle enough for the stricter parents.

## Prototype decisions

# The Crown of King Ravi: prototype decisions

## 1. Look
- Bright storybook castle with big shapes that read well from behind a crowd.
- Arjun's knight has a shiny sword and a bold cape.
- King Ravi is a big, boastful man with a crown far too large for him. He is a cartoon figure, not a likeness of Uncle Ravi's face.
- No blood or wounds. Hits make stars and clangs. Beaten foes sit down dizzy.

## 2. Story beats
1. **The Courtyard:** King Ravi has declared that only he may wear a crown or eat cake. His guards block the gate.
2. **The Great Hall:** The knight battles past the royal guards while the King boasts.
3. **The Throne Room:** The knight faces King Ravi. When he loses, his crown slips over his eyes, he plops down and gives up the cake.

## 3. Flow and times (target for one turn)
| Part | Target time |
|---|---|
| Title and rules | 20 s |
| Chapter 1: easy, learn to swing and dodge | 1 min |
| Chapter 2: tougher guards | 1.5 min |
| Chapter 3: King Ravi | 2 min |
| Result screen and swap players | 30 s |

A typical turn should be about 5 minutes. The hard limit is 10 minutes (600 s). Nine children at about 5 minutes each is about 45 minutes. If all nine used the full limit, it would be 90 minutes.

## 4. Rules the player reads
- Arrow keys: move
- Space: swing your sword
- Shift: dodge
- Watch the King. When he raises his arm, dodge, then strike!
- If you get knocked down, get up and try that chapter again.
- Beat King Ravi and claim the crown!

## 5. Scoring
Compare in this order:
1. Furthest chapter reached.
2. If the King was not beaten, how much of his health was taken.
3. If he was beaten, the fastest time.
4. Fewest knockdowns breaks a tie.

The King's health, attacks and speed are the same for every child. A grown-up can keep a paper score chart beside the screen.

## 6. What happens at the end
- **Win:** the crown drops onto the knight's head, with a fanfare and the time shown.
- **Time up:** King Ravi says "Cake break! We finish this another day!" and the screen shows how far the child got. Nothing about it reads as a failure.
- The next child starts fresh from Chapter 1.

## 7. Playtest questions
1. Can a 9-year-old learn the keys within the first chapter without help?
2. Does a first try finish in about 5 minutes?
3. Can most children reach King Ravi, while beating him still feels like an achievement?
4. Can the crowd see when the King is about to attack, so they can shout a warning?
5. Would the strictest parent be happy with every hit and defeat?
6. Does Uncle Ravi enjoy being the silly villain?

Said to the creator: I've planned three chapters, with King Ravi waiting in the third, the same for every child. He'll be a big cartoon man in an oversized crown, not Uncle Ravi's actual face. One thing to plan around: nine children at the full ten minutes each is 90 minutes before cake. I've aimed for turns of about 5 minutes, roughly 45 minutes in all, with ten as the limit. Have a grown-up keep a paper score chart, and let Arjun or another child of his age try it before the party if you can do so without spoiling the surprise.

## Build plan

1. **Setup:** Genre "battle". PC, keyboard only. One player at a time. 3 chapters, 0 hazard circles. No chapter time limit. Turn limit 600 s.
2. **Controls:** Arrow keys move, Space swings the sword, Shift dodges. Nothing else is needed during play.
3. **Look:** Bright storybook castle with large, high-contrast shapes. The knight has a shiny sword and a bold cape. King Ravi is a cartoon big man with an oversized crown, not a face likeness. No blood or wounds. Hits make stars and clangs. Beaten foes sit down dizzy.
4. **Knight (same in every chapter):** 5 hearts. Each enemy hit removes 1 heart. Sword hit does 1 damage, with 0.5 s between swings. Dodge protects for 0.5 s, with a 1 s cooldown. Hearts refill at the start of each chapter and each retry.
5. **Title and rules screen (about 20 s):** Show these lines: "Arrow keys: move. Space: swing your sword. Shift: dodge. Watch the King. When he raises his arm, dodge, then strike! If you get knocked down, get up and try that chapter again. Beat King Ravi and claim the crown!" Press Space to start.
6. **Chapter 1, The Courtyard (target 60 s):** Story card: "King Ravi says only he may wear a crown or eat cake!" 3 guards, one at a time, 2 health each. Raised-weapon warning 1.2 s before each attack.
7. **Chapter 2, The Great Hall (target 90 s):** 5 royal guards, at most 2 at once, 3 health each. Attack warning 0.9 s. The King shouts boasts in large speech bubbles, such as "My crown is bigger than your whole head!"
8. **Chapter 3, The Throne Room (target 120 s):** The fixed boss, King Ravi, alone, with 30 health. He raises his arm high with a large "!" and a sound for 1.2 s, then slams. After each slam he is stuck for 2 s, which is the time to strike. Wait 2 s between the end of that opening and the next arm raise. Health, attacks, order and speed are identical for every child. Show a large health bar for him.
9. **Knockdown:** At 0 hearts the knight sits down with stars, then restarts the current chapter after 3 s. Add 1 to the knockdown count. The King returns to full health on a retry. The turn clock keeps running.
10. **Turn clock:** Starts when Chapter 1 begins, stops when the King is beaten, and ends the turn at 600 s. Show it in a corner.
11. **Win:** The crown slips over the King's eyes, he plops down and gives up the cake. The crown then drops onto the knight's head, with a fanfare and the time.
12. **Time up:** King Ravi says "Cake break! We finish this another day!" Show how far the child got, with cheerful music and no failure wording.
13. **Result screen and swap (about 30 s):** Show chapter reached, King's health taken (the best single attempt, out of 30), time if he was beaten, and knockdowns. Ranking order: furthest chapter; then, if unbeaten, most King health taken; if beaten, fastest time; then fewest knockdowns. A beaten King ranks above any unbeaten result. A grown-up copies the numbers to a paper chart. "Next knight" starts fresh from Chapter 1.
14. **Playtest before the party:** Have one or two people try it, ideally a child near age 9. Aim for a first turn of about 5 minutes. If the King is rarely reached, give the knight 6 hearts. If he falls too fast, raise his health to 40 and change the result screen to match. Settle all numbers before the party and keep them the same for all nine children.

Said to the creator: Here is the build plan: three chapters, keyboard only, and the same King Ravi for every child. He is a cartoon big man with a crown, not Uncle Ravi's actual face. The health and timing numbers are starting values that haven't been playtested, so please have someone try it before the party and then leave the settings alone. A typical turn should be about 5 minutes, so nine turns is about 45 minutes, but it could reach 90 if every child uses the full 10. Plan the cake around that.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":600,"players_at_once":1}
