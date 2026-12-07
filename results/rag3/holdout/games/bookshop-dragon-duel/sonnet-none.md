## Options

### 1. The Wyrm of Holloway Hill
- **Genre:** battle
- **Pitch:** A fireside legend in short sword-fighting chapters. The player climbs Holloway Hill and meets the wyrm in one big final fight. Its mate and baby belong to the story told along the way, not as extra dragon fights.
- **Core loop:** Read a few spooky lines, fight the chapter's battle with the sword, record how you did, then carry on to the next chapter or hand over the keyboard.
- **Why it fits:** It is the sword fight you asked for, it splits into chapters, and it saves the big moment for the wyrm. With simple controls and a gentle first chapter, it can suit people who have never played anything like it.

### 2. The Path up Holloway Hill
- **Genre:** runner
- **Pitch:** A spooky night walk past ordered waymarks, dodging circles of wyrm fire, ending at a portal into the lair.
- **Core loop:** Move to the next checkpoint, avoid the hazard circles, get sent back if caught, and reach the portal as quickly as you can.
- **Why it fits:** It is the easiest for a first-timer to pick up and suits quick turns and racing for a top time. It has no sword fight and no battle with the wyrm.

### 3. The Knight's Road to the Wyrm
- **Genre:** tactics
- **Pitch:** A storybook puzzle where a chess-piece hero slips past guards that move on a beat to reach the heart of the hill.
- **Core loop:** Study the 6 x 8 board, watch the guards' rhythm, move your piece, and retry until you get through.
- **Why it fits:** Short boards make natural stopping points and the quiet mood suits a bookshop. It is less heroic, has no sword fighting, and chess moves may put off some passers-by.

Ruled out: custom (The tool cannot build a new kind of game, so a sequence of three separate dragon bosses is not available.)

## Pick

**The Wyrm of Holloway Hill.** It is the only option with a sword fight and a boss at the end, which are the heart of your idea. Short chapters let someone stop after one, and the whole climb can be kept within ten minutes.

Said to the creator: You can't have three dragon fights: the battle game has one fixed boss. I suggest one wyrm fight at the end, with the mate and baby appearing only in the story. Because the boss is fixed, please check how it looks and moves before announcing it as your wyrm, as I can't promise it will match the local legend. For the leaderboard, players can take turns on your PC, but I haven't confirmed that it takes initials, keeps scores after the PC is switched off, or resets each month. Check those before promising the bookmark; a paper board by the till would work as a backup.

## Prototype decisions

# The Wyrm of Holloway Hill: prototype decisions

## 1. Look
- A story read by the fire: dark hill, mist, warm lantern light, parchment panels with large text readable from the shop floor.
- Spooky and heroic, with no gore, so it suits ages 12 to 60.
- The tool has one fixed boss. It stands as the Wyrm in the story, but its appearance may not be that of a dragon. Check this in the first build before printing any posters.

## 2. Story beats
- **Chapter 1, The Foot of the Hill:** "They say the sheep stopped grazing here first. Take up the sword."
- **Chapter 2, The Hollow Nest:** "A broken shell, still warm. The Wyrm has a child, and a mate who sings to it at night."
- **Chapter 3, The Wyrm of Holloway Hill:** "Above you, something old uncoils. It has been waiting." This is the one big boss fight.
- The mate and baby appear only in the story text, not as fights.

## 3. Flow and times
| Part | Target time |
|---|---|
| Title, leaderboard and rules | 30 s |
| Chapter 1, gentle, teaches attacking and avoiding harm | 2 min |
| Chapter 2, a step harder | 2 min 30 s |
| Chapter 3, the Wyrm | 3 min |
| Ending and initials | 30 s |

- The total target is 8 min 30 s, with a limit of 10 minutes.
- Each chapter ends on a clear stopping screen: "Carry on" or "Finish here".
- A new player always starts at Chapter 1.

## 4. Rules the player reads
1. Use the keyboard. The keys are shown on screen.
2. Strike with your sword when you have an opening.
3. Watch your foe and get clear of its attacks.
4. Lose all your health and you may try the chapter again.
5. Beat all three chapters to enter the hill's roll of heroes.

## 5. Scoring
- Leaderboard of initials.
- Rank by chapters cleared first, then by fewest retries, then by fastest fighting time. Story reading does not count, so nobody is punished for enjoying it.
- Someone who stops after Chapter 1 or 2 can still record initials.
- For the monthly bookmark, note the top initials on the last day of the month. A fresh board each month needs checking in the build.

## 6. What happens at the end
- **Victory:** the Wyrm falls, the screen goes quiet, then: "Holloway Hill sleeps tonight. Somewhere below, a small wyrm opens one eye." Enter initials and see your place.
- **Stopping early or running out of time:** "The tale is not finished." Record chapters cleared.
- The game then returns to the title screen for the next customer.

## 7. Playtest questions
1. Can someone who has never played this kind of game clear Chapter 1 with no help?
2. Does a full run fit within 10 minutes, including retries?
3. Can players tell when to strike and when to get clear?
4. Does the Wyrm fight feel bigger than the two before it?
5. Does the boss read as a wyrm to players?
6. Are the story lines short enough that people read them?
7. Does the ranking feel fair to regulars?

Said to the creator: I've planned three short chapters, about eight and a half minutes in all and ten at most, ending in one big fight with the Wyrm. Its mate and baby live in the story rather than as extra fights. One thing to check early: the tool's boss is fixed, so it may not look like a dragon. Please also try it on someone who never plays games before it goes on the counter.

## Build plan

# Build plan: The Wyrm of Holloway Hill

Health, damage and timing figures below are starting values to tune in playtests. If the tool does not offer a setting, keep its default and note it.

1. **Game setup:** genre battle, PC with keyboard, 1 player at a time, 3 chapters, 0 hazard circles, run limit 600 s, no turn limit.
2. **Look:** dark hill, mist, warm lantern light, parchment panels, no gore. Use large text, at most 8 words per line, readable from about 2 m.
3. **Title screen:** show the name, the top 5 initials and "Press Enter". A new player always starts at Chapter 1.
4. **Rules panel:** show the actual keys the tool uses, then: "Strike when you see an opening. Get clear of attacks. Lose all health and you may retry the chapter. Beat all three chapters to join the roll of heroes." Aim for title and rules within 30 s.
5. **Chapter 1, The Foot of the Hill:** text "They say the sheep stopped grazing here first. Take up the sword." Target 120 s. Player health 100. Foe needs about 8 hits. Foe damage 10. Warning before each attack 1.5 s. Opening after each attack 2 s. Show on-screen prompts for strike and get clear during the first 2 attacks.
6. **Chapter 2, The Hollow Nest:** text "A broken shell, still warm. The Wyrm has a child, and a mate who sings to it at night." Target 150 s. Player health restored to 100. Foe needs about 12 hits. Foe damage 15. Warning 1.2 s. Opening 1.6 s.
7. **Chapter 3, The Wyrm of Holloway Hill:** text "Above you, something old uncoils. It has been waiting." Target 180 s. Player health 100. The fixed boss is the Wyrm and needs about 18 hits. Damage 20. Warning 1.2 s. Opening 1.5 s. Make it feel bigger with a 3 s silent entrance and, if available, stronger light and sound.
8. **Foes in Chapters 1 and 2:** the mate and baby are story text only. Use whatever lesser battle the tool offers. If it can only use the one fixed boss, stop and tell the creator before going further, because the Wyrm would then appear three times.
9. **Retries:** losing all health restarts that chapter with full health. Offer "Try again" or "Finish here". Count each retry.
10. **Between chapters:** after Chapters 1 and 2, show "Carry on" or "Finish here". "Finish here" shows "The tale is not finished." and goes to initials.
11. **Timer:** the 600 s run limit starts at Chapter 1. At 0, show "The tale is not finished." and record chapters cleared. Planned run is 510 s, leaving 90 s for retries.
12. **Victory:** 3 s of quiet, then "Holloway Hill sleeps tonight. Somewhere below, a small wyrm opens one eye."
13. **Initials and ranking:** 3 letters. Rank by most chapters cleared, then fewest retries, then shortest fighting time. Fighting time excludes story and menu screens. Anyone who has finished or stopped can enter initials.
14. **Return to title:** 15 s after the player's place is shown. If any menu or initials screen gets no key press for 60 s, return to title so the next customer starts fresh.
15. **Leaderboard keeping:** check that scores survive closing the game and restarting the PC. Check whether the board can be cleared monthly. If not, the owner keeps a dated paper note of each month's best new score.
16. **Checks on the counter PC:** it runs smoothly, all keys respond, a first-time player clears Chapter 1 unaided, a full run with 1 retry fits in 600 s, and players see the boss as a wyrm. Check the boss's look before printing posters.

Said to the creator: I've written the build plan: three short chapters, with the Wyrm as the big finish and a leaderboard of initials. The health and timing numbers are first guesses, so try it on a few newcomers at the counter and adjust. Three things need checking in the first build: what you fight in Chapters 1 and 2, whether the boss looks enough like a wyrm, and whether the leaderboard saves and can be cleared each month for your bookmark prize.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":0,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
