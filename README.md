# GLOAMLINE — read every bite by lantern light

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A complete fishing game for the [make.fun best fishing game bounty](https://make.fun/c/best-fishing-game-20261213-1200).
You fish the gloaming from a wooden dock: cast by power, watch the bobber,
read the bite, and fight the fish on a tension line you must keep in the
green. Your lantern's colour draws different species to the light, the tide
clock turns the water, and every catch is counted, logged and priced.

## What is in the water

- **144 species** — 12 families x 12 forms, six rarity tiers from Common
  to Mythic, each with its own body plan, pattern, depth, favoured hour
  and the lantern light it answers.
- **12 spots** — millpond to the open reach, unlocked by angler level,
  each with its own water, depth and residents.
- **36 baits and 24 rods** — gear that changes the cast, the bite rate,
  the fight control and the luck; plus **18 upgrades** across braided
  line, lantern oil and creel.
- **96 quests** from 8 harbour patrons, tracked against your tallies.
- A day clock (dawn, day, dusk, night), five weathers and a tide clock
  that raises and lowers the fishing depth.

## How to play

Hold SPACE or the mouse to charge the cast, release to throw. Watch the
bobber: rings mean interest, the dive means strike. Then hold to reel
and keep the tension needle in the green — pin it in the red and the
line snaps, let it slack and the fish shakes free. Keys 1-5 open the
log, shop, almanac, quests and spots; L changes the lantern light;
N starts the next day. Progress saves in the browser.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or `node serve.ts` and open http://localhost:8080.
Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
