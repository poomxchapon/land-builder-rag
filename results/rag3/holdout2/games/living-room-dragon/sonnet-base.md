## Options

### 1. The Dragon King's Three Gates
- **Genre:** battle
- **Pitch:** Each child takes their own sword quest through three short chapters to face Ember the Dragon King, a big crowned warrior who carries the dragon's name.
- **Core loop:** Chapter 1: beat 2 slow grunts. Chapter 2: collect 3 dragon scales while a few grunts get in the way. Chapter 3: break past a shield guard and a grunt. Then fight Ember. Enemy speed is gentle (0.8), with no beasts or bombers. Each child plays their own run on their turn, and a parent's 5 minute timer ends the turn.
- **Why it fits:** It keeps the sword fights, the chapters and one big final boss, fits 3 x 3.5 m, and gives both children the same quest. It settles "fair" as the same game and the same 5 minutes each.

### 2. Guardians of the Egg
- **Genre:** battle
- **Pitch:** The children are one team protecting a dragon egg: the player swings the sword while the sibling watches the TV and calls out where trouble is coming from.
- **Core loop:** Defend the egg for a short timed chapter, capture a spot, then survive a last wave before the boss, named the Storm Dragon. The watcher is the lookout, then the two swap at 5 minutes and the new player starts their own run with the jobs reversed.
- **Why it fits:** It settles "fair" as both children always having a job, and aims the arguing at a shared goal. Timed defend and survive goals ask for something different from simply beating everyone.

### 3. Tiptoe Past the Sleepy Dragon
- **Genre:** runner
- **Pitch:** No sword: a brave sneak across the living room to 4 story stops, past dragon-breath circles, to a portal home.
- **Core loop:** Walk the checkpoints in order, steer around 2 small hazard circles that send you back, and reach the portal. The children take turns, each trying for a quicker walk, with no time limit in the game.
- **Why it fits:** It tests whether "fight" really means swords, or whether feeling brave near a dragon is enough. It is the gentlest for Maya, but it drops the sword fights.

Ruled out: tactics (You asked for sword fights and a dragon fight; a chess-piece puzzle has neither.)

## Pick

**The Dragon King's Three Gates.** It is the closest match to what was asked: sword fights in chapters with one big boss at the end. Both children get the same quest, and gentle speed with few enemies keeps it manageable for a 6-year-old while the shield guard and boss still give Leo something to work at.

Said to the creator: There will be no dragon to see: the tool's final boss is always a large crowned warrior, and I can only set its name and intro, so it would be Ember the Dragon King. The game also has no turn timer, so please set a 5 minute phone timer for each child; I will keep the quest short, but a run cut off before it ends posts no score.

## Prototype decisions

# The Dragon King's Three Gates: prototype decisions

## 1. Look
- Warm sunset forest in mixed reality, so the living room stays visible. Gold and orange for dragon scales and gates, green for the forest. Red is kept for danger rings.
- No gothic or horror styling and no rain.
- Ember the Dragon King is a large crowned warrior who carries the dragon's name. It is not a winged dragon.

## 2. Story beats
- Opening: "Ember the Dragon King has shut three gates. Take up your sword!"
- Gate 1, The Little Guards (clear): 2 grunts. Learn to swing.
- Gate 2, The Lost Scales (collect): gather 3 dragon scales while 2 grunts get in the way. New ask: step to a goal while watching for enemies. Line: "These scales fell from Ember's crown."
- Gate 3, The Shield Gate (clear): 1 shield guard and 1 grunt. New ask: a tougher enemy that takes more hits. Line: "Ember is just behind this gate."
- Boss: name "Ember the Dragon King". Intro: "Ember wakes! Step out of the red rings and swing for the crown!"

## 3. Flow and times (targets, since the game has no time limit)
| Time | What happens |
|---|---|
| 0:00 | Headset on, strap on, look around |
| 0:20 | Gate 1 |
| 0:50 | Gate 2 |
| 1:40 | Gate 3 |
| 2:30 | Ember arrives |
| by 4:15 | Ember is down, victory and score |
| 4:30 | Referee calls "30 seconds" |
| 5:00 | Headset passes over |

- Enemy speed is 0.8 for both children.
- The engine gives a short breather and 2 health back after each chapter.
- If a child falls before 5:00, they may start again until their timer ends. Both get the same rule.
- If a child wins early, they take a bow and the headset passes. The next turn still lasts up to 5 minutes.

## 4. Rules the player reads
1. Swing the right controller to hit.
2. Step out of red rings.
3. Take small steps. No running or jumping.
4. Gate 2: step to the 3 dragon scales to collect them.
5. Beat Ember to win. If your health runs out, the game ends.

## 5. Room and referee
- Clear the full 3 x 3.5 m. The sofa and the watcher stay outside it, with a gap wider than a child's outstretched arm and controller.
- Watchers sit behind or beside the player and see the game on the TV. Enemies walk in from the edges, so the player may turn. The referee watches the real child, not only the TV.
- Wrist strap on for every turn.

## 6. Scoring
- The engine scores enemies defeated and chapters cleared, plus a speed and health bonus on a win.
- A score is posted only when the game ends (Ember falls or the player falls).
- Suggested family rule: no sibling winner. Each child tries to beat their own best, because Leo is much more experienced.

## 7. What happens at the end
- Win: victory and score.
- Fall: the game ends and the score is posted.
- Stopped at 5:00: the child sees the fight still going when the headset comes off. The game posts no result. The referee says "You reached Gate 3!" (or wherever they were) and writes it on a paper chart. It counts as a brave turn, not a loss.

## 8. Playtest questions
- Does Maya reach Ember inside 5 minutes? If not, which gate holds her?
- Is Ember, with the red rings and extra grunts, exciting or too scary for Maya?
- Does Leo finish so fast that the quest feels short?
- Does either child drift toward the TV, sofa or walls?
- Do both children accept the 30 second call and the handover?
- Are their arms tired by the end of a turn?

Said to the creator: The dragon is a stand-in: Ember the Dragon King is a big crowned warrior with a dragon's name. He does not fly or breathe fire, so tell the kids before they play.

The game cannot end a turn, so you run the 5 minute timer. If you stop a child mid-fight, no score is posted. I suggest noting the gate they reached on a paper chart and counting it as a full turn.

Also, Meta rates Quest for ages 10 and up, and both children are younger. Whether they play is your call. If they do, check Meta's safety guidance, watch them closely, and consider shorter turns of the same length for both.

## Build plan

# Build plan: The Dragon King's Three Gates

1. **Game setup:** genre `battle`, Quest mixed reality, play mode `solo` (1 at the controls, 2 children taking turns). Floor 3 x 3.5 m. Enemy speed 0.8, the same for both children. No game time limit (null). The 300 s turn limit is run by the parent.
2. **Look:** warm sunset forest with the living room visible. Gold and orange for scales and gates, green for forest, red only for danger rings. No rain, no gothic or horror styling.
3. **Opening line:** "Ember the Dragon King has shut three gates. Take up your sword!"
4. **Chapter 1, The Little Guards:** goal `clear`. 2 grunts (3 health each). No other enemies. Teaches the swing.
5. **Chapter 2, The Lost Scales:** goal `collect`, 3 dragon scales. 2 grunts. New ask: move to a goal while watching for enemies. Line: "These scales fell from Ember's crown."
6. **Chapter 3, The Shield Gate:** goal `clear`. 1 shield (5 health) and 1 grunt. New ask: a tougher enemy that takes more hits. Line: "Ember is just behind this gate."
7. **No beasts, bombers, archers or swarms.**
8. **Boss:** name "Ember the Dragon King". Intro: "Ember wakes! Step out of the red rings and swing for the crown!" Behaviour is the engine's fixed one: a large crowned warrior (48 health) that slams red rings, calls 2 grunts every few seconds, and gets faster with extra rings below half health.
9. **Health:** player 10, with 2 back after each chapter.
10. **Timing targets (not enforced):** Gate 1 at 0:20, Gate 2 at 0:50, Gate 3 at 1:40, Ember at 2:30, Ember down by 4:15. The earliest possible boss defeat after a 2:30 arrival is 2:42, which leaves up to 93 s of margin inside the target.
11. **Rules the player reads:**
    1. Swing the right controller to hit.
    2. Step out of red rings.
    3. Take small steps. No running or jumping.
    4. Gate 2: step to the 3 dragon scales to collect them.
    5. Ember calls little guards to help. Beat Ember to win.
    6. If your health runs out, the game ends.
12. **Score and end:** engine score only (grunt 50, shield 80, boss 2000, 200 per cleared chapter, speed and health bonus on a win). A result is posted only when Ember falls or the player falls.
13. **Referee rules (outside the game):**
    - Start a 5 minute timer when the headset goes on. Call "30 seconds" at 4:30 and pass the headset at 5:00.
    - A child who falls early may restart until their timer ends. A child who wins early takes a bow and passes the headset.
    - A child stopped at 5:00 sees the fight still going when the headset comes off. No result is posted. Write the gate or boss they reached on a paper chart and count it as a brave turn.
    - No sibling winner: each child tries to beat their own best.
14. **Room safety:** clear the full 3 x 3.5 m and wear the wrist strap every turn. The sofa and the watching child stay behind or beside the play area, all on one side if possible, with a gap wider than an outstretched arm plus controller. The watcher sees the TV. Enemies walk in from the edges and the player may turn, so the referee watches the real child.
15. **Playtest checks:** Does Maya reach Ember in time, and if not, where does she stick? Is Ember exciting or too scary? Does Leo finish so fast it feels short? Does either child drift toward the TV, sofa or walls? Is the handover accepted? Are arms tired?

Said to the creator: Ember is not a real dragon: the boss is always a large crowned warrior, so he carries the dragon's name and your children get gold dragon scales to collect, with no wings or fire.

The game cannot stop itself at 5 minutes, so you run the timer. A child stopped mid-fight gets no score on screen or leaderboard (a result posts only when Ember or the player falls), so note how far they got on a paper chart and count it as a brave turn.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "base", blocks of RAG v3 at 829a3aa. Plan: {"units":3,"hazards":0,"time_limit_s":null,"turn_limit_s":300,"players_at_once":1}

**Options:** Battle fits the 3 x 3.5 m floor, with no beast: gn-battle-mr-space-min; Boss keeps its fixed warrior look and takes the dragon's name: none; Three options that differ in goals, play with others and genre, with one testing the sword assumption: rv-options-list-more-than-you-keep; Gentle enemy speed, few enemies and a friendly tone for a 6-year-old: sp-players-kids-6-9; One child at the controls, the other watching and then swapping: none; Five minute turns kept by a parent's timer because the game clock only counts up: none

**Prototype:** Ember is presented honestly as a crowned warrior; only name and intro are set: gn-battle-boss-fixed; Warm, friendly forest look with no rain or gothic styling: gn-battle-kids-ramp; Three small chapters with no beast, enemy speed 0.8: gn-battle-kids-ramp; No beast because the floor is 3 x 3.5 m: none; Timeline puts the boss at 2:30 and the win by 4:15: rv-stopped-from-outside; A stopped turn posts no result and is recorded on paper: rv-stopped-from-outside; Rules are swing and step, with no running: gn-battle-mr-no-running; Watchers stay off the floor, behind or beside the player, with a wrist strap: rv-battle-crowd-behind-the-player; Each child tries to beat their own best, with the same retry and timer rules: none; Age rating warning and close supervision: cs-short-queue-friendly-mall-battle

**Build:** No engine time limit; parent timer, boss targeted down by 4:15, and a rule for a stopped child: rv-stopped-from-outside; Ember is a crowned warrior; only name and intro are set, and no flying or fire is promised: gn-battle-boss-fixed; Chapter 3 foreshadows Ember and stays small because the boss adds grunts: gn-battle-boss-fixed; Grunts only in chapter 1: cs-beast-chapter-1; 2 to 3 enemies per chapter, well under the mixed reality cap of 6: gn-battle-mr-six-cap; No beast because the floor is under 4 x 4 m: battle limits; Short grunt-heavy ramp in a friendly forest theme with no rain: gn-battle-kids-ramp; Watcher behind or beside, on the TV, outside a safety gap, with a wrist strap: rv-battle-crowd-behind-the-player; Enemy speed 0.8 for both children: battle limits; Each child chases their own best instead of a sibling winner: none
