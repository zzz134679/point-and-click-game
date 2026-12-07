[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/zzz134679/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/zzz134679/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# Night Watch Lighthouse — 守夜灯塔

An original point-and-click adventure for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
One foggy night in a lighthouse keeper's cottage: the lamp has gone out,
a ship is circling in the fog, and the radio is calling. Read the logbook,
find the key, fetch the oil, strike a match — and bring the light back.

## How to play

Serve `game/` with any static HTTP server and open `game/index.html` in a
desktop browser — the game runs fully offline, no network requests:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

Click the hotspots (oil lamp, logbook, radio, brass key, locker, matches,
Keeper Eli). Click a dialogue line to continue it. Take the brass key and
the matches into your inventory, click an inventory item to select it, then
click where to use it. Wrong combinations get a hint, never a dead end.

**Walkthrough:** radio → logbook → take the brass key → open the locker,
take the lamp oil → take the matches → click the lamp to pour the oil →
select the matches, click the lamp → the beam sweeps the sea, the ship
comes home.

## Layout

- `game/index.html` — the stage: painted scene, hotspots, dialogue box,
  inventory strip, logbook and locker overlays, win banner.
- `game/css/style.css` — all presentation: scene, hotspots, overlays, light.
- `game/js/dialogue.js` — the dialogue box: lines, queue, click to continue.
- `game/js/inventory.js` — the two-object inventory: take, select, use.
- `game/js/hotspots.js` — the clickable spots on the painting.
- `game/js/shots.js` — the `?shot=` presets for screenshots (start, logbook,
  lighting, win).
- `game/js/game.js` — the state machine and the puzzle flow; the keeper
  remembers what you have done.
- `game/assets/scene.jpg` — the painted cottage scene, generated for this game.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with the vendored make.fun
  library (`vendor/makefun-game.ts`).
- `screenshots/` — four real browser renders of the game itself.
