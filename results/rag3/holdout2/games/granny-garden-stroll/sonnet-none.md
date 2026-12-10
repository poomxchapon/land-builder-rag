## Options

### 1. Grandma's Sunny Garden
- **Genre:** runner
- **Pitch:** A calm walk along the garden path, stopping at the roses, then the pond, then the apple tree, and finally stepping through a magic gate. A few muddy patches send you back for another go.
- **Core loop:** Steer with the keyboard to the next stop, go around the mud, reach it, and head on to the next until the gate. No clock and no score; then the next child takes a turn.
- **Why it fits:** It is your idea almost exactly: ordered stops, mud as gentle hazards and a portal as the magic gate, played with the keyboard while the others watch from the sofa.

### 2. The Little Gate First
- **Genre:** runner
- **Pitch:** The same garden made extra easy for the youngest: wide paths and just two or three small, still muddy patches placed well to the side of the straightest route.
- **Core loop:** Walk from roses to pond to apple tree to gate, with mud only catching you if you wander off the path.
- **Why it fits:** It suits a four year old best, so she is very unlikely to be sent back often. The 7 and 11 year olds may find it very easy.

### 3. Mud Gets Cheekier
- **Genre:** runner
- **Pitch:** A garden walk that starts very easy to the roses, gets a little twistier by the pond and has a few more muddy patches near the apple tree, always with a wide safe way through.
- **Core loop:** Reach each stop in order, weaving a bit more carefully on each stretch, then go through the gate.
- **Why it fits:** It gives the older children a little something to do while keeping every stretch manageable for the little one, with no clock and no winner.

Ruled out: battle (A sword fight with a boss is not the calm, sunny afternoon you want, and it is built around winning and losing.); tactics (A puzzle with guards moving on a beat would be hard for a four year old and is not a walk through a garden.)

## Pick

**Grandma's Sunny Garden.** It stays closest to what you described and can be tuned gently: generous gaps around the mud so your 4 year old can manage, with enough to steer around that the older two still enjoy it.

Said to the creator: The muddy patches will send a player back, as you asked, so your youngest may need a few tries. Keeping the patches few, small and easy to go around helps her reach the gate, and an older child or you can sit beside her at the keyboard. With no winner in mind, simply take turns rather than racing for the leaderboard.

## Prototype decisions

# Grandma's Sunny Garden: prototype decisions

## 1. Look
- A sunny afternoon garden seen clearly, with soft warm light, green grass and a pale winding path.
- Three stops that a 4-year-old can name on sight: a red rose bush, a blue pond and an apple tree with big red apples.
- Mud shows as large dark brown patches that stand out strongly from the grass and path.
- The magic gate is a flowery arch with a gentle glow. It is the portal.
- The next stop is always the one that is highlighted.

## 2. Story beats
1. "Grandma's garden is lovely today. Let's go for a walk."
2. Roses: "Mmm, the roses smell sweet."
3. Pond: "Hello, pond. Hello, little ripples."
4. Apple tree: "What big apples! Something is glowing past the tree."
5. Gate: "You found the magic gate. Well done!"

## 3. Flow with times
Times are rough guides for one turn. Nothing is timed in the game.
1. Start on the path: about 5 s.
2. Walk to the roses, with no mud, to learn the keys: about 15 s.
3. Walk to the pond, past 1 muddy patch: about 20 s.
4. Walk to the apple tree, past 1 muddy patch: about 20 s.
5. Walk to the gate, past 1 muddy patch: about 20 s.
6. Cheer, then pass the laptop to the next person: about 10 s.

A turn is about 1.5 minutes, longer for the little one. Four turns is about 6 to 10 minutes.

## 4. Rules the player reads
- Use the keys to walk.
- Visit the roses, the pond, the apple tree, then the gate.
- Go around the mud. If you step in it, you go back and try again.
- There is no hurry.

## 5. Scoring
- No score, no clock, no lives, no leaderboard and no winner.
- There is no limit on how many times you can try.

## 6. What happens at the end
- Stepping through the gate shows "You made it to the magic gate!"
- Then "Who's next?" and the walk starts fresh for the next person.
- Everyone who plays gets the same cheer.

## Gentleness choices
- 3 muddy patches only, each with plenty of room to walk around.
- No mud close to the start or right beside a stop or the gate.
- Mud does not move.

## 7. Playtest questions
1. Can the 4-year-old reach the gate using the keys, with no one else pressing them?
2. When she steps in mud, does she giggle and try again, or get upset?
3. How far back does the mud send her, and does that feel too far?
4. Does everyone know which stop comes next without being told?
5. Is it still pleasant for the 11-year-old, and do those on the sofa keep watching?
6. Are the keys comfortable for Grandma?

Said to the creator: I've planned a calm walk with four places to reach in order: the roses, the pond, the apple tree and the magic gate. There are just three muddy patches, with none before the roses, so little ones can get used to the keys first. There's no clock, score or winner, and each turn should take about a minute and a half, though that is only my estimate. When you try it, watch how your youngest takes being sent back by the mud. If it upsets her, we can use fewer or smaller patches.

## Build plan

1. **Game type and device:** genre "runner", PC (laptop), keyboard only. No mouse needed to move, and ideally none to start or restart: use a key such as Space or Enter. Arrow keys move, with WASD as an alternative. One player at a time.
2. **Limits:** no time limit, no turn limit, no score, no lives, no leaderboard, no winner. Unlimited retries.
3. **Layout (suggested units, 1 unit = about one character width):** garden 40 wide x 60 long, with a pale winding path about 6 wide. Fence or hedge at the edges so the player cannot get lost.
4. **Start:** position (x 20, y 3).
5. **4 checkpoints, in this order, each with trigger radius 3:** (1) red rose bush at (12, 15); (2) blue pond at (27, 27), with the trigger on its near bank; (3) apple tree with big red apples at (13, 40); (4) magic gate portal at (22, 55), a flowery arch with a gentle glow.
6. **Highlight:** only the next stop is highlighted, with a soft glow or bobbing marker that is visible from the previous stop.
7. **3 mud patches (hazard circles), radius 2.5, not moving, dark brown with a strong contrast:** mud A at (19.5, 21), between roses and pond; mud B at (20, 33.5), between pond and tree; mud C at (17.5, 47.5), between tree and gate. No mud between the start and the roses.
8. **Room around mud:** keep at least 5 units of walkable ground on at least one side of each patch, and at least 4 units clear between any patch edge and any checkpoint trigger or the start. The drawn mud must match the hazard circle exactly.
9. **Mud reset:** send the player back only to the last stop reached, keeping all visited stops. Resume within about 1 s, with no penalty and no harsh sound. Message: "Squelch! Muddy boots. Try again."
10. **Movement:** slow and easy to control, about 5 units per second. The character moves only while a key is held and stops at once on release.
11. **Camera and look:** high, tilted view that follows the player and shows the next patch of mud well before it is reached. Soft warm light, green grass, calm gentle sound.
12. **Opening text:** "Grandma's garden is lovely today. Let's go for a walk."
13. **Rules on screen, in large type:** "Use the arrow keys to walk." "Visit the roses, the pond, the apple tree, then the gate." "Go around the mud. If you step in it, you go back and try again." "There is no hurry."
14. **Stop messages:** roses: "Mmm, the roses smell sweet." Pond: "Hello, pond. Hello, little ripples." Apple tree: "What big apples! Something is glowing past the tree." Gate: "You found the magic gate. Well done!" Messages must not pause or block movement.
15. **End:** show "You made it to the magic gate!" then "Who's next?". A key press starts a fresh walk from the start. Everyone gets the same cheer. Ignore keys for about 2 s so a held key does not skip the cheer.

Said to the creator: Here is the build plan for your garden walk: roses, pond, apple tree and magic gate, with three still patches of mud and no clock or score. If someone steps in mud, they only go back to the last stop they reached. The distances and walking speed are starting guesses, so watch your 4-year-old's first turn and we can widen the paths or slow things down if needed.

## Notes (not part of the design)

claude-sonnet-5-5, three calls in sequence, arm "none", no material from the base. Plan: {"units":4,"hazards":3,"time_limit_s":null,"turn_limit_s":null,"players_at_once":1}
