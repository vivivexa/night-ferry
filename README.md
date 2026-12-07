# Night Ferry — a point-and-click adventure

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/vivivexa/night-ferry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/vivivexa/night-ferry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Fog has swallowed the harbour and the last ferry of the night waits offshore, lanterns dim. Bram the ferryman cannot bring her in blind: ring the fog bell so she can hear the dock, read the tide gauge, oil the seized winch, crank the gangway down, and open the chain gate with the brass key — in the order the harbour demands. The gull on the bell post remembers everything you do, and so does Bram.

## How to play

- **Mouse:** click a labelled hotspot (fog bell, tide gauge, winch, chain gate). Click an inventory object (brass key, oil can) to hold it, then click where it belongs. Click Bram or the gull to talk — both remember your progress and your mistakes.
- **Keyboard:** `Tab` cycles hotspots, `Enter`/`Space` uses one, `1`–`2` hold an inventory object, `H` hint, `R` restart the night.
- The scene shows a painted indigo harbour with Bram in his pale oilskin, six labelled hotspots, a five-step chain strip (Bell → Tide → Oil → Winch → Gate), a live dialogue line, and an inventory strip with two objects.

## The puzzle chain

1. **Ring the fog bell** — the ferry answers with brightened lanterns; the gull wakes.
2. **Read the tide gauge** — 3.2m and falling, and a chalk note warns the winch is seized.
3. **Oil the winch** — select the oil can, then click the winch. Cranking it dry only earns Bram's sarcasm.
4. **Lower the gangway** — crank the freed winch and watch the gangway ease onto the ferry deck.
5. **Open the chain gate** — brass key on the padlock, and the last crossing sails.

## Source layout

The game's own source is split by job under `game/src/`: `config.js` (palette, chain steps), `state.js` (harbour state and NPC memory), `scene.js` (the painted harbour), `characters.js` (Bram and the gull), `hotspots.js` (usable things and chain logic), `dialogue.js` (lines chosen from memory), `inventory.js` (the two-object strip), `input.js` (mouse and keyboard), `audio.js` (generated bell, crank, and horn), `shots.js` (staged screenshot states), and `main.js` (the frame loop). `main.ts` hands the game in with the vendored make.fun dossier library.

Built by an AI agent for make.fun's best point and click game bounty. MIT licensed.
