# Cat Havoc

**You're a speedy cat wreaking havoc, trying not to get caught.**
Smash as much as you can and stay out of the owner's hands: in a big house, in a park cut up by canals, or in a snowy prison yard with three guards after you.

A one-file browser game built with [three.js](https://threejs.org/). No install, no build step. It works with a keyboard, a mouse, or a phone.

## Play it

Every version has its own permanent link, so an older version never changes when a new one comes out.

| Version | Play | Notes |
|---|---|---|
| **cat.v4** | **<https://mik32000.github.io/cat-havoc/v4/>** | Fourth version: records with a name of up to 5 letters, a public leaderboard with a section for each game mode, a QR code pop-up in the main menu, and more phone polish (no double-tap zoom, no address bar, swipe down to reload). See the update notes below. |
| cat.v3 | <https://mik32000.github.io/cat-havoc/v3/> | Third version: a snowy Prison map with three guards, an opening intro on every map, smaller obstacle hitboxes for the cat, straight-line mouse steering, and touch controls for phones. |
| cat.v2 | <https://mik32000.github.io/cat-havoc/v2/> | Second version: 9-room house, a park, three game modes, a main menu, Cat cam (with its fade to darkness) and new controls. |
| cat.v1 | <https://mik32000.github.io/cat-havoc/v1/> | First version, exactly as it was released: one small three-room house and a 60-second round. |
| Latest | <https://mik32000.github.io/cat-havoc/> | Always the newest published version (right now that is cat.v4). |

You can also download [`index.html`](index.html) and double-click it. The game loads three.js from a CDN, so it needs an internet connection either way.

## The concept

The game started as a five-line card:

1. **You are:** a speedy cat.
2. **You can:** break things.
3. **You score when:** you break something.
4. **You lose when:** you are caught.
5. **The choice:** zooming faster helps you, but if you slip on broken items you are stunned for a second.

The rules around it: the whole game fits on one screen, you can play with the mouse, the arrow keys or a tap, and the score is always shown.

## Update notes

### cat.v4: what's new

**Records**
- When a match ends you save it under a **name of up to 5 letters** (A to Z). The game remembers your name, and **one name can have many records**.
- The result card shows the **updated records log for that game mode and that name**, best first, with your new run highlighted and a note if it's a new personal best. Each mode shows **time and points in its own order**:
  - **Classic:** ranked by **points** (then time). A run counts whether you won or got caught.
  - **Break everything:** ranked by **fastest time** (then points). Only a finished run is saved, so if you're caught the card says so instead.
  - **Endless:** ranked by **longest survival** (then points).
- Your own runs are kept in your browser (so they work offline). Your log also **includes your name's runs from the public leaderboard**, which the game reads from this repo each time it's used.

**A public leaderboard**
- A **trophy button in the main menu** opens it. It has **three sections, one for each game mode** (Classic, Break everything, Endless), each showing the top 10 with the map beside every run. On phones the three sections become tabs. Your own name is highlighted, and you can set or change your name there.
- The leaderboard is a file in this repo, [`records.json`](records.json), and the game reads it every time it is opened. If it can't be reached, the game shows the last copy it saw.
- **How a run gets on it:** the result card has a **Submit to leaderboard** button when the run would make the top 10. It opens a new GitHub issue that is already filled in; you only press **Submit new issue** (you need a GitHub account for that). A small workflow ([`.github/workflows/leaderboard.yml`](.github/workflows/leaderboard.yml)) then checks the run, adds it to `records.json`, replies on the issue and closes it. It shows up in the game within a few minutes.
- **What the check looks at** ([`.github/scripts/add-score.js`](.github/scripts/add-score.js)): the name is 1 to 5 letters; the map and mode are real; points are a multiple of 10; the numbers have to be possible (a Break everything run must score exactly 10 points for every breakable thing on that map and can't be impossibly fast); a repeat of a run already there is ignored; each name keeps its best 5 runs per mode, and the top 50 per mode are kept. The text of the issue is treated as untrusted and is never run as a command.
- Scores are reported by the game itself, so a determined person could still make one up. This is a friendly leaderboard, not an anti-cheat system, and names aren't verified (two people using the same name share a log).

**A QR code in the main menu**
- A small **QR button** in the top-left corner of the main menu opens a **pop-up window** (like the leaderboard) with a large **QR code that opens the game** (the Latest link above) and the **full link, `https://mik32000.github.io/cat-havoc/`, written underneath**. Scan it to put the game on a phone, or copy the link. Close it with the ✕, by clicking outside it, or with **Esc**.

**More polish on phones**
- **No double-tap zoom:** double-tapping no longer zooms the page. Taps and swipes still work normally.
- **No address bar:** the game asks the browser to go fullscreen on your first tap and again each time you tap PLAY or Play again. Android Chrome and iPads allow that. An iPhone's Safari doesn't, but "Add to Home Screen" there opens the game with no address bar.
- **Swipe down to reload:** in the main menu, drag down from the upper part of the screen (on the animation or the title) and let go to reload the game. It doesn't work during a round, so the joystick can't set it off.
- When a phone is on its side the result card puts the result and buttons on the left and the records log on the right, so nothing needs scrolling.

**Small fixes**
- A guard or the owner can no longer end up with an invalid position if they ever land exactly on top of the cat.

### cat.v3: what's new

**A third map: the Prison**
- One big snowy yard, **90 by 57 units** (bigger than the house or the park), inside a **tall chain-link fence topped with barbed wire**. The fence is the edge of the map; there are no walls between the parts of the yard. The camera shows it one section at a time (nine sections) and glides from one to the next, always showing a little of its neighbours.
- **Prison buildings** (three cell blocks, an infirmary, a mess hall and an administration office) block the way. You can run round their outsides but never inside. They are drawn as cutaways, so you can see **22 other cats asleep** in the cells, the infirmary beds and on the mess hall tables, with little Z's floating up. There are guard towers in the corners, a main gate with a "Federal Penitentiary" sign, and snowy pine trees outside the fence.
- **Obstacles:** snowmen, piles of snow and police barricades, including pairs of barricades with a gap only the cat can squeeze through. As on the other maps there are no safe hiding spots.
- **It's snowing.** The cat wears a **black-and-white prison jumpsuit** with a number on its back (only on this map).
- **54 breakable things**, 6 in every section: guards' thermoses, snow globes, smuggled bottles, radios and emergency lamps. They glow yellow like everything else breakable.

**Three security guards**
- Instead of one owner there are **three guards** in navy uniforms and caps. They run at **6.6** (the owner runs at 7.4 and the cat at 8), a little slower because there are three of them.
- They try to **cut you off, wherever you go**: one heads straight for where you are going, and the other two aim further ahead and come at your path from the left and the right. They each find their own way round the obstacles and don't pile up on top of each other.
- Like the owner they can trip on broken bits (1 in 5, stunned for 2 seconds). If any guard touches you, you're caught: **"The guards got you."**

**An intro on every map** (any key, click or tap skips it; **Esc** goes back to the menu)
- **Prison:** the cat paces its cell, the cell wall blows out, and it leaps into the yard. Then the **alarm blares for 3 seconds** with flashing red and blue lights, beacons on the towers and gate, an ALARM! banner and a siren, while the guards turn towards the cat with their arms raised. Then the round starts.
- **House:** the cat trots into the Dining room (top middle), leaps onto the pillar and shoves a **stone head** off it. The head tips, falls and smashes, and **the rubble stays there for the whole round.**
- **Park:** the cat leaps onto the fountain in the middle-left area (the Fountain plaza), stamps, and sets off a **geyser** that throws it up, somersaulting. **The geyser keeps going for the whole round**, with spray and spilled water round the fountain.
- Each round begins where its intro ends (the Dining room, the Fountain plaza or the prison yard). The head start of the owner or guards counts from when the round starts.
- The intros make their own sounds (a blast, a crash, a whoosh and a siren) with the browser's audio. For people who prefer less motion, the flashing is slowed right down.

**Smaller hitboxes for the cat**
- Most obstacles are a little smaller for the cat than for the owner and guards (by up to 0.4 units on each side), so **the cat fits through gaps they can't**. The build-time check still makes sure there are no safe hiding spots, and it now only removes a piece of clutter when that really helps, so a room is never stripped bare.

**Straight-line mouse steering**
- With the mouse the cat now **runs straight in the direction of the cursor**. It no longer works out a route round things: if an obstacle is in the way it runs into it (and slides along it if the cursor is off to one side). It still slows down as it reaches the cursor.

**Cat cam without the fade**
- The black fade round the edges of the screen is gone. Cat cam now just keeps the camera on the cat, and you see as much of the map as fits your window. (A switch in the code, `CAT_CAM_FADE`, brings the fade back.)

**Phones and tablets**
- **Joystick:** touch the left half of the screen and a joystick appears under your thumb. The cat runs the way you push it (straight up on the screen is up the map). A tiny nudge does nothing, and about half way is full speed.
- **SPRINT button:** hold the button on the right to sprint. Use both thumbs at once.
- The touch controls switch on by themselves on a phone or tablet (and the first time you touch a touch laptop), and stay out of the way of the mouse and keyboard.
- **A main menu made for phones.** On a touch screen the dropdowns are replaced by **big buttons** (House / Park / Prison and Classic / Break everything / Endless), so one tap picks a map or a mode. Held upright, the map and the mode each get a full row, with a Cat cam switch, a big PLAY button and a short tip to turn the phone sideways. **On its side the menu is two roomy rows:** map and mode side by side, then the Cat cam switch and a wide PLAY button. There is no controls text on the menu. Everything is bigger to tap, and it keeps clear of notches and rounded corners.
- **Zoomed in.** Phones start with **Cat cam on**, and the camera is zoomed in about **twice as far as on a computer** (it shows roughly 24 by 13 units of the map round the cat when held sideways, and about 13 units across when held upright), so the cat is big and easy to follow. The very tops of tall things can be cut off at the edge of the screen. You can still switch Cat cam off in the menu to see whole rooms.
- A short reminder of the controls shows the first time a round starts, the result card says "Tap anywhere to play again", and the intro says "Tap to skip".

**Smaller changes**
- Menu keys: **1 / 2 / 3** pick the map (House, Park, Prison) and **4 / 5 / 6** pick the mode (they used to be 3 / 4 / 5).
- The house and park keep exactly the same obstacle layouts; only two pieces of clutter in the house and one in the park were cleared to make room for the new start spots.
- The menu text under the dropdowns describes the intro of the map you picked.

### cat.v2: what's new

**A much bigger house**
- The house grew from 3 rooms to **9**: Kitchen, Dining room, Study, Living room, Grand hall, Bedroom, Bathroom, Playroom and Garage. They are joined by short corridors, and **every room has at least 2 ways in and out**, so you can always run in loops. The house is about four times the area of the old one.
- The camera shows **one room at a time** and glides to the next room as you walk into a corridor. The rooms around it stay visible.
- Far more obstacles for the owner to go round: furniture, pillars, plants, crates, barrels and stools, plus crate pairs with a gap only the cat can squeeze through. A check at build time removes any clutter that would leave a spot the owner can't reach, so there are no safe hiding places.

**A second map: the Park**
- A square park inside a brick wall, split into 6 areas by **canals**, with wooden **bridges** joining them (every area has at least 2 bridges).
- Benches, trees, bushes, flowerbeds, picnic tables, fountains and rocks play the part of the house's walls and furniture.
- It has its own breakable things: flower pots, garden gnomes, glass lanterns, bottles and bird baths.

**Three game modes** (pick one on the main menu)
- **Classic:** the one-minute round from cat.v1.
- **Break everything:** no timer and no respawns. You win when every single thing in the map is broken (54 in the house, 42 in the park). Being caught still ends it.
- **Endless:** no timer and no end. Keep breaking things until the owner catches you. The score screen shows how long you lasted.

**Cat cam** (an on/off switch on the main menu)
- The camera follows the cat all the time instead of showing a whole room.
- The whole map stays loaded, and everything **fades smoothly into view** as the cat gets closer and fades back into darkness as it moves away (nothing pops in).
- You can see an area of 32 by 23 world units around the cat, with the middle 22 by 13 fully clear. The limit is measured in the game's own units, so zooming the web page or resizing the window can't show more of the map. *(This fade was removed again in cat.v3.)*

**Main menu**
- The title screen has dropdowns for **Map** and **Mode**, a **Cat cam** on/off switch and a Play button.
- Behind it plays a looping animation: you sit on the couch in the living room, with a high beamed ceiling and a spinning fan, while the cat is chased through the house (into the kitchen and the hall too) by the owner. Every room has the same high ceiling, and the doorways are tall arches the owner can walk through.
- Keyboard shortcuts: **1 / 2** pick the map, **3 / 4 / 5** pick the mode, **C** toggles Cat cam, **Enter** or **Space** plays. *(In cat.v3 the map keys are 1 / 2 / 3 and the mode keys 4 / 5 / 6.)*
- During a round the **MENU** button (or **Esc**) takes you back to the menu. After a round, the result card has **Play again** and **Main menu** buttons.
- The corner counter changes with the mode: time left, things left, or time survived.

**New things to watch for**
- **The owner can slip too.** Each time he steps on broken bits he has a 1 in 5 chance of tripping and being stunned for 2 seconds. A tripped owner can't catch you.
- **Broken bits clean themselves up** 10 seconds after they are broken.
- **Breakable things glow yellow** (a soft pulsing halo and a ring on the floor), so you can tell what you can smash.
- **Sprinting leaves a wind trail:** white streaks follow the cat while it zooms.
- **The cat gets scared.** When the owner is within about 9 units its fur turns spiky and its tail puffs up and stands straight up.

**New controls** (both ways of playing are always available, there is no setting)
- **WASD** or the **arrow keys** run the cat, and **Space** sprints.
- Use only the **mouse** and the cat follows the cursor; hold the **left mouse button** to sprint. The cursor becomes a **red dot** while the mouse is steering.
- On touch screens the cat follows your finger, and a second finger down sprints. *(cat.v3 replaced this with a joystick and a SPRINT button.)*
- The cat is much smoother round furniture and corners: it plans its route with a wider margin, its body is a little slimmer against obstacles, it eases its steering, and it slows down as it reaches the cursor. *(In cat.v3 the mouse steers in a straight line instead.)*

**Smaller changes**
- The owner waits 2 seconds at the start of a round (it was 1.5), because the maps are bigger.
- Breakable things only appear where the cat can really get to them, so "Break everything" can always be finished.

### cat.v1: first version
- One small house with three rooms (living room, kitchen, bedroom) in a loop, 60-second rounds, click or tap to run, hold Space (or the mouse or your finger) to zoom, and an owner that cuts you off.

## How a round works

- Every map starts with a short **intro** (any key, click or tap skips it). Then the round begins and the clock starts.
- **Classic:** you have **60 seconds**. The clock is in the top-right and turns red for the last 10 seconds. Reach zero without being caught and you win: **"You got away!"**
- **Break everything:** smash every last thing in the map to win: **"You broke everything!"** (54 things in the house, 42 in the park, 54 in the prison.)
- **Endless:** survive as long as you can. The game ends when you are caught.
- If the owner (or a guard) catches you in any mode you lose: **"Caught!"** Press a movement key or click **Play again** (tap it on a phone), or go back to the main menu.
- Your **score** is in the top-left.
- When the round ends your run is saved under your name and the result card shows your records log for that mode (see **Records and the leaderboard** below).

## Mechanics

**Breaking things.** Run into a vase, potted plant, lamp, mug or fish bowl (in the park: a flower pot, gnome, lantern, bottle or bird bath; in the prison: a thermos, snow globe, bottle, radio or emergency lamp) and it smashes for **10 points**. There are 6 breakable things in every room of the house, 7 in every area of the park and 6 in every section of the prison. In Classic and Endless a replacement shows up in the same room or area a few seconds after you break one; in Break everything nothing comes back.

**Broken bits are slippery.** Every smashed thing leaves a puddle and shards on the floor. Run over them later and you **slip, spin and are stunned for 1 second**: you can't steer while the owner closes in. They vanish after 10 seconds. Two details keep it fair:
- You never slip at the moment you break something. The pieces only become slippery after you have run clear of them.
- After you recover you are briefly safe from slipping again, so one pile can't trap you twice in a row.

**Sprinting.** Hold Space (or the left mouse button, or the SPRINT button on a touch screen) to sprint at **13** instead of your normal speed of **8**. It also makes you slide more when you change direction, so sprinting is faster but harder to steer round broken bits. That is the choice at the heart of the game.

**The owner.** In the house and the park he chases you, but he is smart about it: he aims for where you are *heading* to cut you off, and he walks round through other doors to trap you. He waits 2 seconds at the start of the round, then moves just under your normal speed (7.4), so sprinting is how you get away from a trap. If he touches you, you are caught. If he steps on broken bits he may trip (1 in 5) and be stunned for 2 seconds.

**The guards.** In the prison there are three of them instead (speed 6.6). One chases where you are heading, and the other two aim further ahead from either side to cut you off. They start moving a moment after the alarm, they can trip like the owner, and any one of them catching you ends the round.

**The maps.** The house has 9 rooms, the park has 6 areas, and the prison is one big yard with 9 camera sections; in all of them you can always run in circles. Furniture, trees, canals, snowmen, snow piles, barricades, buildings and walls block both of you, and there are no hiding spots: the owner and the guards can get to every corner. Most obstacles are a little smaller for the cat, though, so it can squeeze through gaps they can't.

## Controls

| Action | Keyboard | Mouse | Touch |
|---|---|---|---|
| Run | **WASD** or the arrow keys | Move the mouse: the cat runs straight towards the cursor (it doesn't walk round things) | Drag on the left half of the screen: a joystick appears, and the cat runs the way you push it |
| Sprint | Hold **Space** | Hold the **left button** (**Space** works too) | Hold the **SPRINT** button on the right |
| Start / play again | Enter or Space on the menu; a movement key on the result card | Click **PLAY** / **Play again** | Tap **PLAY** / **Play again** |
| Skip an intro | Any key | Click | Tap |
| Back to the menu | **Esc** (or **M** on the result card) | The **MENU** button | The **MENU** button |
| Leaderboard / QR code | Click the trophy button or the **QR** button (**Esc** closes the pop-up) | Click the trophy button or the **QR** button | Tap the trophy button or the **QR** button |
| Reload the game | Reload the page | Reload the page | Swipe down from the top of the main menu |

On the main menu, **1 / 2 / 3** pick the map, **4 / 5 / 6** pick the mode and **C** switches Cat cam on and off.

## Records and the leaderboard

**For players:** finish a match, type a name of up to 5 letters, and the result card shows your records for that mode. Open the trophy button in the main menu to see the leaderboard (three sections: Classic by points, Break everything by fastest time, Endless by longest survival). Use **Submit to leaderboard** on the result card to put a run on it.

**For whoever looks after the repo:**
- [`records.json`](records.json) is the public leaderboard: `{ "version": 1, "updated": "...", "classic": [...], "break": [...], "endless": [...] }`, where each run is `{ "name", "points", "time", "map", "date" }`. The game reads it from `raw.githubusercontent.com` each time the leaderboard or a result card needs it, so a change shows up within a few minutes of being committed.
- The workflow only reacts to new issues whose title starts with `[score]`. It commits `records.json` as `github-actions[bot]`. To remove a run, delete its entry from `records.json` and commit. To start the leaderboard over, set the three lists back to `[]`.
- To try the check by hand: `ISSUE_BODY="$(cat issue.txt)" node .github/scripts/add-score.js records.json` (see the comment at the top of the script).
- When running the game from a local web server on `localhost`, it reads `records.json` from that server instead, which is handy for testing.

## Built with

- [three.js](https://threejs.org/) r128, loaded from the cdnjs CDN
- Plain HTML, CSS and JavaScript in a single file. Floors, furniture, snowmen and buildings are drawn from simple shapes at runtime, and the sounds are made with the browser's audio, so there are no image or sound files.
- A GitHub Actions workflow plus a small Node script keep the leaderboard in [`records.json`](records.json), so there is no server or database.
- The QR code in the main menu is a pre-made pattern drawn from the game file itself, so it needs no library either.
