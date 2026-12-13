# SOUNDLINE — ping the water, read the echo, drop the hook through the school's shadow

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A complete fishing game for the [make.fun best fishing game bounty](https://make.fun/c/best-fishing-game-20261213-1200).
Ping the water and the sounder paints the cross-section: six echo depth
layers from the surface film to the sounding at 120 m+, the school holding
in each, and the layer you marked lit. Drop the hook through that school's
shadow, read the bite, and fight the fish on a tension line you must keep
in the green. Every catch is counted, logged and priced, and the log shows
what the day was worth.

## What is in the water

- **624 species** — 24 families x 26 forms, six rarity tiers from Common
  to Mythic, each with its own body plan, pattern, echo depth layer,
  favoured hour and the ping tone it answers.
- **24 waters** — millpond to the last sounding, unlocked by angler level,
  each with its own colour, echo depth and resident schools.
- **72 baits and 48 rods** — gear that changes the cast, the bite rate,
  the fight control and the luck; plus **72 upgrades** across braided
  line, sounder array, creel, winch reel, depth chart and harbour ledger.
- **240 quests** from 16 harbour patrons, tracked against your tallies:
  catch counts, species hunts, echo pings, deep-layer marks and day value.
- **6 echo depth layers** — 0-5 m, 5-15 m, 15-30 m, 30-60 m, 60-120 m
  and 120 m+, read by ping and chosen before every cast.
- A day clock (dawn, day, dusk, night), five weathers and a tide clock
  that raises and lowers how deep a water can be fished.

## How to play

Press P to ping the water and read the echo cross-section. Use [ and ]
(or click a layer) to mark the depth layer you will fish, E to change the
ping tone. Hold SPACE or the mouse to charge the cast, release to throw;
the hook sinks to your marked layer. Watch the bobber: rings mean
interest, the dive means strike. Then hold to reel and keep the tension
needle in the green — pin it in the red and the line snaps, let it slack
and the fish shakes free. Keys 1-5 open the log, shop, almanac, quests
and waters; N starts the next day. Progress saves in the browser.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or `node serve.ts` and open http://localhost:8080.
Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
