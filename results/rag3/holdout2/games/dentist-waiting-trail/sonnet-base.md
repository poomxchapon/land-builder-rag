## Options

### 1. Brushy's Brave Smile Walk
- **Genre:** runner
- **Pitch:** A toothbrush hero visits 6 teeth in order along a gently winding path, steps around a few sugar puddles and reaches the sparkling portal. One child plays while family watches, with a 2 minute limit on the run. It reads "short" as one easy go that usually ends well before the limit.
- **Core loop:** Walk with the keys to the next tooth, see its cheering label, steer around the puddles and carry on to the portal. The first stretch has no puddle, the next has one to pass, and later stretches ask the child to weave between them.
- **Why it fits:** It is the game you described: tooth to tooth in order, puddles that send you back, a portal at the end, and simple enough for a 5 year old with a parent beside them.

### 2. Big Smile Team Tour
- **Genre:** runner
- **Pitch:** The route curves like a full smile with 10 teeth. The child steers while a parent or sibling reads each label and calls which way to go round the puddles. No clock can end the run. It reads "hero" as a child and helper being brave together.
- **Core loop:** The helper spots the next puddle and calls left or right, the child steers, and each tooth reached adds to the smile. Later bends ask for tighter steering than the early ones.
- **Why it fits:** It gives parents and siblings something to do and removes time pressure, but it takes longer than the first option and has no guaranteed 2 minute end.

### 3. Sparkle Squares
- **Genre:** tactics
- **Pitch:** A thinking puzzle in place of a walk: on 3 small boards the child clicks to move a chess piece and capture marked teeth in order, starting with no guards. It tests whether "goes from tooth to tooth" has to mean walking.
- **Core loop:** Pick a square with the mouse, take the next target, and on later boards wait for a slow moving guard to pass before moving.
- **Why it fits:** It is calm and quiet, but it needs a mouse and chess moves, has no sugar puddle push back and no time limit, and a child can run out of hearts. It suits older children far better than 5 year olds.

Ruled out: battle (You want children to feel brave and reassured with nothing scary. A sword fight with a large boss, where the player can be beaten, works against that.)

## Pick

**Brushy's Brave Smile Walk.** It keeps everything you asked for, uses the child-sized keyboard, and has the best chance of being finished with a happy ending before you call the child in.

Said to the creator: 1. The 2 minute limit stays, but even the longest course takes only about 41 seconds to walk cleanly, so the limit will rarely end a go. Children will usually take longer than a clean walk, and I recommend keeping 2 minutes. If you want the clock to matter, I can use a turn of about 40 seconds or less.
2. You said there is no need for scores, and there is no winner to decide, but the tool still counts points (including taking some off for puddles). I also can't promise that the ending says only "well done", especially if time runs out. Sounds are limited to short built-in tones.

## Prototype decisions

# Brushy's Brave Smile Walk

## 1. Look
- A bright, soft "inside a happy smile" world: pale mint sky, pink gum-coloured ground and a wide cream path that winds gently.
- Six big rounded white teeth are the checkpoints, each easy to see from the one before.
- Sugar puddles are flat, glossy pastel pink circles with sprinkles. They look sticky and silly, with no faces, germs or dark colours.
- The portal is a tall sparkling ring in white, aqua and gold.
- Brushy is the hero in the story and on the intro card. A toothbrush character model is still to be confirmed in the tool's model library.

## 2. Story beats and labels
Intro card: "Brushy is off to visit every tooth. Walk round the sticky sugar!"

| Stop | Label | What the stretch to it asks |
|---|---|---|
| Tooth 1 | You found Tooth One. Brave start! | Learn the keys, no puddle |
| Tooth 2 | Tooth Two feels shiny! | Pass 1 puddle at the side of the path |
| Tooth 3 | Tooth Three says hooray! | Steer round 1 puddle in the middle |
| Tooth 4 | Super steering, Brushy! | Weave: 2 puddles, one left, then one right |
| Tooth 5 | You were so brave! | Aim through a gap between 2 puddles, the biggest moment |
| Tooth 6 | The whole smile is sparkling! | A bend with no puddle, a happy victory walk |
| Portal | End card | A short straight to the sparkles |

## 3. Flow and times
Route: 7 legs of 4, 5, 5, 6, 6, 6 and 5 m, 37 m in total. A clean walk takes about 15 s. The times below are an estimate for a young child who stops, looks and gets sent back a few times.

- 0:00 Intro card and first view
- 0:05 Tooth 1
- 0:12 Tooth 2
- 0:20 Tooth 3
- 0:32 Tooth 4
- 0:45 Tooth 5
- 0:52 Tooth 6
- 1:00 Portal and end card
- 2:00 Time limit, if the child is still walking

Puddles leave a clear gap of at least 1.5 m to walk through.

## 4. Rules the player reads
1. Use the keys to walk Brushy.
2. Visit the teeth in order.
3. Walk round the sugar puddles. Step in one and you get sent back. That's OK, try again!
4. Reach the sparkly portal.
5. You have 2 minutes.

## 5. Scoring
There is no winner and no leaderboard in the plan. The engine still counts points: +100 for each tooth, -25 for each puddle step, and +300 plus a time bonus at the portal. The rules and labels never ask children to chase them.

## 6. What happens at the end
- At the portal: "Well done, brave brusher!"
- At 2 minutes: "Well done, brave brusher! You helped lots of teeth shine."
- Both lines praise the child and neither mentions failing. The engine's score may show with them.
- A parent can say "your turn is done" if the child is called in early.

## 7. Playtest questions
1. Can a 5 year old reach Tooth 1 without help?
2. Where does a parent have to take over the keys?
3. Does being sent back make any child upset or want to stop? If so, which puddle?
4. Is the gap before Tooth 5 wide enough for the youngest players?
5. Do 10 to 12 year olds still enjoy it, or is it over too quickly?
6. Are any of the built-in tones worrying in a quiet waiting room?
7. Does anyone get upset about the score?
8. How long does a real go take, including the intro and end cards?

Said to the creator: Your tooth-to-tooth walk is planned with 6 teeth, 6 sugar puddles and a 2 minute limit. Two things to know. First, the game counts points (+100 a tooth, -25 a puddle step, a bonus at the portal), so a score may show beside the "Well done" message. Second, a clean walk takes only about 15 seconds, so most children should finish well before 2 minutes. I have kept your limit; if you want a tighter cut-off, I suggest about 40 seconds, though that could stop a younger child partway. The only sounds are short built-in tones, so please listen to them on the waiting room PC and set a gentle volume.

## Build plan

# Build plan: Brushy's Brave Smile Walk

1. **Setup:** genre runner, PC keyboard, solo, 1 player at a time, no leaderboard. `game.timeLimit` = 120 (seconds). One go is one child's turn.
2. **Look:** pale mint sky, pink gum-coloured ground, wide cream path (about 4.5 m) that winds gently. No dark colours, faces on puddles or germs.
3. **Models:** check the library for a toothbrush hero and a big rounded tooth. If there is no toothbrush, keep Brushy in the intro card and labels and use the friendliest available hero. If there is no tooth, use a rounded white shape and tell the creator. Put each tooth beside its checkpoint, clear of the walking line.
4. **Start and checkpoints** (x = right, z = forward, in metres):
   1. Start (0, 0)
   2. Tooth 1 (0, 4), leg 4 m
   3. Tooth 2 (1.4, 8.8), leg 5 m
   4. Tooth 3 (1.4, 13.8), leg 5 m
   5. Tooth 4 (-0.4, 19.5), leg 6 m
   6. Tooth 5 (-0.4, 25.5), leg 6 m
   7. Tooth 6 (2.0, 31.0), leg 6 m
   8. Portal (2.0, 36.0), leg 5 m. Total about 37 m.
5. **Sugar puddles:** 6 hazards, radius 0.8 m, flat glossy pastel pink with sprinkles.
   1. P1 (2.0, 5.9): at the side of the path before Tooth 2
   2. P2 (1.4, 11.3): middle of the path before Tooth 3
   3. P3 (0.4, 15.1): left side before Tooth 4
   4. P4 (0.6, 18.3): right side before Tooth 4
   5. P5 (-2.0, 22.5): left side of the gap before Tooth 5
   6. P6 (1.2, 22.5): right side of the gap before Tooth 5
6. **Clearances:** keep at least 1.5 m clear between P3 and P4, and between P5 and P6 (now about 1.6 m). If the builder moves a puddle, recheck this. No puddle before Tooth 1, before Tooth 6 or before the portal.
7. **Portal:** tall sparkling ring in white, aqua and gold.
8. **Intro card:** "Brushy is off to visit every tooth. Walk round the sticky sugar!"
9. **Checkpoint labels:**
   1. "You found Tooth One. Brave start!"
   2. "Tooth Two feels shiny!"
   3. "Tooth Three says hooray!"
   4. "Super steering, Brushy!"
   5. "You were so brave!"
   6. "The whole smile is sparkling!"
10. **Rules (`game.rules`):**
    1. "Use the keys to walk Brushy."
    2. "Visit the teeth in order."
    3. "Sugar puddles send you back. That's OK, try again!"
    4. "Reach the sparkly portal."
    5. "You have 2 minutes."
11. **End text:** at the portal, "Well done, brave brusher!" At time-out, "Well done, brave brusher! You helped lots of teeth shine." If the tool cannot set either line, report what the end screen really says.
12. **Sound:** add none. Only the engine's short built-in tones play.
13. **Test before use:** walk it cleanly (about 15 s), step in each puddle once, let one run reach 120 s, read both end screens, and listen to every tone at waiting-room volume.

Said to the creator: Two things to know before this goes in your waiting room:

1. **Timing:** I kept the 2 minute limit. A clean walk takes only about 15 seconds, and I estimate about a minute for a young child, so most goes should end well before the limit. The limit covers one run, so allow a little extra for the intro, end card and swapping children. If you want a firmer cap, I can cut it to about 40 seconds, though some little ones might then not reach the portal. Deciding by score isn't needed, as there is no winner.
2. **Scores and the ending:** you don't need scores, but the game still counts points, including taking some off for each puddle, and they may show on screen. I've written a "Well done" line for both finishing and running out of time. Please try both endings, and listen to the built-in tones, before children play.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":6,"hazards":6,"time_limit_s":120,"turn_limit_s":120,"players_at_once":1}

**Options:** Three shapes that differ, with one testing the assumption that the game must be a walk: rv-options-list-more-than-you-keep; First stretch has no puddle so the child can practise the keys: sp-untimed-practice-opening; Instantly understood goal, soft failure and no ranking: th-walk-in-casual-play-needs-instant; Friendly, brave framing with no scary content, and battle ruled out: un-conflict-scary-for-young-kids; Parent or sibling as a helper who calls directions in the second option: rv-options-list-more-than-you-keep; Checkpoint counts of 6 and 10, route length and the 41 second clean run: engine limit: runner on PC; Tactics option uses 3 boards, mouse control, 3 hearts and no time limit: engine limit: tactics

**Prototype:** 6 teeth on a 37 m route with legs of 4 to 6 m: runner on PC limits; Puddles build from none to side, middle, weave and gap: none; Biggest moment at Tooth 5, followed by an easy finish: rv-race-not-finished; Kind end line for both finishing and time-out: rv-race-not-finished; Labels are praise and story with no actions the child cannot do: st-label-safe-verbs; 2 minute limit on one go, one player at a time: none; No winner or leaderboard, engine score disclosed: runner on PC limits; No reliance on custom sound, voice or arrival effects: runner limits; Playtest for where parents help and whether all ages enjoy it: pu-measure-family-access; Soft pastel look with no scary imagery: none

**Build:** Runner with six teeth in order, puddles that send the child back and a portal at the end: none; Time limit of 120 seconds, taken from the creator's 2 minute maximum: cs-time-limit-range; A kind time-out line, with the narrow gap before Tooth 5 placed about 62% along the route: rv-race-not-finished; Five short rules that match what the engine does, with no invented collectibles: gn-runner-scoring; Brushy's story carried by the intro card and checkpoint labels, with no speech: st-npc-want-in-label; Explain that the 120 second cutoff will usually not be reached and offer about 40 seconds: rv-furthest-at-cutoff
