# LANTERN RING — land the cast in the lantern's bullseye, perfect-hook the bite, build the streak

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A complete fishing game for the [make.fun best fishing game bounty](https://make.fun/c/best-fishing-game-20261213-1200).
At dusk the pier lantern throws a ring of light on the water, and the
schools holding in six depth layers show inside it. The cast bar has a
bullseye band: release inside it and the bobber lands in the lit ring,
where bites come faster and the perfect-hook window is wider. Strike
the dive early for a perfect hook, fight the fish on a tension line you
keep in the green, and build the streak. Every catch is counted,
logged and priced, and the log shows what the day was worth.

## What is in the water

- **288 species** — 24 families x 12 forms, six rarity tiers from Common
  to Mythic, each with its own body plan, pattern, depth layer,
  favoured hour and the lantern colour it answers.
- **18 waters** — millpond to cathedral deep, unlocked by angler level,
  each with its own colour, depth and resident schools.
- **48 baits and 36 rods** — gear that changes the cast, the bite rate,
  the fight control and the luck; plus **72 upgrades** across braided
  line, lantern array, creel, winch reel, depth chart and harbour ledger.
- **144 quests** from 12 harbour patrons, tracked against your tallies:
  catch counts, species hunts, perfect hooks, streaks and day value.
- **6 depth layers** — 0-5 m, 5-15 m, 15-30 m, 30-60 m, 60-120 m
  and 120 m+, lit by the lantern and chosen before every cast.
- A day clock (dawn, day, dusk, night), five weathers and a tide clock
  that raises and lowers how deep a water can be fished.

## How to play

Press P to ring the lantern and read the lit layers. Use [ and ]
(or click a layer) to choose the depth layer you will fish, E to change
the lantern colour. Hold SPACE or the mouse to charge the cast and
release inside the bullseye band to land in the ring; the hook sinks to
your chosen layer. Watch the bobber: rings mean interest, the dive
means strike — early is a perfect hook. Then hold to reel and keep the
tension needle in the green: pin it in the red and the line snaps, let
it slack and the fish shakes free. Keys 1-5 open the log, shop,
almanac, quests and waters; N starts the next day. Progress saves in
the browser.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or `node serve.ts` and open http://localhost:8080.
Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
