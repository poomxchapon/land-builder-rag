## Options

### 1. Wyrm's Approach
- **Genre:** runner
- **Pitch:** The player walks the old road up Holloway Hill toward the wyrm's lair, passing ordered checkpoints of misty stones and bones. Hazard circles like fire-breath scorch zones and falling rock send you back to the last checkpoint. The run ends at a glowing portal that opens onto the wyrm's cave, with a final stretch that makes the arrival feel big.
- **Core loop:** Move forward through a checkpoint, dodge hazard circles, reach the next checkpoint, repeat until the portal at the summit.
- **Why it fits:** Runs are short, suit a keyboard on a counter PC, and anyone can pick them up in seconds. Splitting the hill into chapters lets someone stop after one. The spooky walk builds dread that pays off at the wyrm's cave.

### 2. Trial of the Wyrm
- **Genre:** battle
- **Pitch:** The player fights through chapters of sword combat against three dragons in turn: the wyrm, its mate and their baby, each a distinct fixed boss. Each chapter is a short story beat, told like a tale read by the fire.
- **Core loop:** Read a chapter's story beat, duel the dragon with sword attacks and dodges, win or lose, then advance to the next chapter.
- **Why it fits:** The three-dragon structure maps directly onto the battle genre's single fixed boss per chapter. Heroic fights deliver the requested feeling, and a final wyrm chapter gives the big ending.

### 3. The Wyrm's Gambit
- **Genre:** tactics
- **Pitch:** A chess-piece puzzle on 6 by 8 boards where the player moves knights and a sword-bearer past guards that step on a beat. Each board is a chapter of the legend, ending with the wyrm's lair.
- **Core loop:** Study the board, plan moves against the beat of the guards, solve the puzzle, and advance to the next board.
- **Why it fits:** Puzzles are easy to stop and restart at any point. However, the premise is a sword fight, and a chess-piece puzzle would not carry the heroic, spooky feel the owner wants.

Ruled out: runner (Does not include the sword fighting the owner asked for; the three-dragon sequence cannot be shown through walking and hazard circles.); tactics (Chess-piece puzzles on 6 by 8 boards do not deliver a sword battle or the big dragon finale.)

## Pick

**Trial of the Wyrm.** Trial of the Wyrm best matches the pitch: a sword battle that climaxes with the wyrm, with its mate and baby as the earlier dragons. Its chapter structure fits the ten-minute limit and lets someone stop after one, and the heroic tone matches the story-by-the-fire mood the owner wants. The runner option is atmospheric but loses the sword fight, and the tactics option drops the core fantasy.

Said to the creator: I chose the battle genre so customers can fight the three dragons in order, with the wyrm last. Each chapter is short, so a customer can stop after one, and the leaderboard can track the best initials per chapter or for the full run. The runner and tactics options are described above if you want to compare them.

## Prototype decisions

# Trial of the Wyrm: Prototype Decisions

1. **Look**
   - Dim stone hall lit by one hearth, torchlight flickering on wet walls.
   - Player is a lone armoured hero with a sword; each dragon is a distinct silhouette: the Wyrm (huge, dark green, ridged back), its Mate (sleeker, bronze wings), and the Baby (small, quick, pale scales).
   - Palette stays muted except for ember orange on dragon breath and a gold rim on the final chapter.

2. **Story beats**
   - Chapter 1, The Baby: a villager's tale of a hatchling raiding the hill farms. Told as a short narrated card, then the duel.
   - Chapter 2, The Mate: the hero follows the trail to the cave; the mate guards its eggs and is angry.
   - Chapter 3, The Wyrm: the legend of Holloway Hill. Narration swells, the hall shakes, and the final duel plays out.

3. **The flow, with times**
   - Title and one-line hook: 5 s.
   - Per chapter: story card 20 s, duel up to 90 s, result card 5 s.
   - Whole run: about 8 to 10 minutes across three chapters, each chapter stoppable on its own.
   - Defeat returns the player to the start of that chapter's duel, not to chapter one.

4. **Rules the player reads**
   - Left click or Space to strike; hold Shift to dodge backward.
   - Each dragon has a health bar; wear it down by landing strikes.
   - Dragon breath is telegraphed by a glow; dodge the moment it flares.
   - Keyboard only, no setup.

5. **Scoring**
   - Points for strikes landed, dodges completed, and time remaining in the chapter.
   - Final score is the sum across chapters; enter three initials on the leaderboard.

6. **What happens at the end**
   - Defeating the Wyrm plays a long victory sequence: the hill quiets, the hero's name is set in the hall's stone, then the leaderboard appears.
   - Monthly top initials are noted for the bookmark prize.

7. **Playtest questions**
   - Does a chapter finish in under 4 minutes for a first-time player?
   - Do teenagers and adults both understand the dodge telegraph without reading?
   - Does the Wyrm's ending feel bigger than the first two chapters?
   - Is the story card short enough that a waiting customer will read it?
   - Does a player want to stop after one chapter and come back?

Said to the creator: I have set up Trial of the Wyrm as a battle game with three chapters, one per dragon: the Baby, the Mate, then the Wyrm. Each chapter is a short story card followed by a sword duel, and you can stop after any chapter. The whole run should take about 8 to 10 minutes, with a 10 minute cap. One player at the controls at a time, keyboard only, with initials on a leaderboard for your monthly bookmark. The prototype decisions and playtest questions are in the markdown above.

## Build plan

1. Genre: battle. One fixed boss per chapter, one player at the keyboard.
2. Chapters in order: (a) The Baby, (b) The Mate, (c) The Wyrm. Each chapter is independently stoppable.
3. Chapter flow per chapter: title/story card 20 s (skippable with Enter), duel up to 90 s, result card 5 s.
4. Title screen with one-line hook, shown for 5 s before chapter 1 begins.
5. Defeat restarts the current chapter's duel only, not chapter one.
6. Controls: Left click or Space = strike; hold Shift = dodge backward. No setup screen.
7. Each dragon has a visible health bar; strikes that land reduce it.
8. Dragon breath is telegraphed by an ember-orange glow; the player must dodge the moment it flares.
9. Boss silhouettes: Baby = small, quick, pale scales; Mate = sleeker, bronze wings; Wyrm = huge, dark green, ridged back.
10. Palette: muted stone hall lit by one hearth with flickering torchlight on wet walls; ember orange only on breath; gold rim on the final chapter only.
11. Scoring per chapter: points for strikes landed, dodges completed, and time remaining. Run score = sum of chapters.
12. Leaderboard: three-letter initials entry after the final result; store top scores locally.
13. Wyrm victory sequence: long, hill quiets, hero's name set into hall stone, then leaderboard appears.
14. Monthly top initials exported or displayed for the bookmark prize (no personal data stored beyond initials and score).
15. Playtest telemetry to record per chapter: completion time, retries, whether the dodge telegraph was understood without text prompts.
16. Run cap: 600 s total (time_limit_s = 600), 3 units (chapters), 3 hazards (breath types), 1 player at once.
17. Turn limit: none (real-time duel).
18. Acceptance check: a first-time player finishes chapter 1 in under 4 minutes; the Wyrm ending is visibly larger than chapters 1 and 2.

Said to the creator: Your build plan for Trial of the Wyrm is ready. It covers three chapters, the Baby, the Mate and the Wyrm, each with a short story card, a duel of up to 90 seconds, and a result card, with keyboard-only controls and a closing victory sequence for the Wyrm. Scores are kept as initials on a local leaderboard, ready for your monthly bookmark prize.

## Notes (not part of the design)

claude-haiku-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":3,"hazards":3,"time_limit_s":600,"turn_limit_s":null,"players_at_once":1}
