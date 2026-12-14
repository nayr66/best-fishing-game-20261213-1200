# LANTERN RING — bullseye casts, perfect hooks and surge fights: 24 species, 6 waters, daily market orders, 7 days to bank 6,000 coins

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/c/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/nayr66/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/c/best-fishing-game-20261213-1200)

A complete fishing game for the [make.fun best fishing game bounty](https://make.fun/bounty/best-fishing-game-20261213-1200).
You have a seven-day season to bank 6,000 coins. At dusk the pier
lantern throws a ring of light on the water, and the schools holding
in six depth layers show inside it. The cast bar has a bullseye band:
release inside it and the bobber lands in the lit ring, where bites
come faster and the perfect-hook window is wider. Strike the dive
early for a perfect hook, then fight the fish on a tension line
through its surges — bold fish surge hard, shy ones barely pull
until they bolt. Every catch is counted, logged and priced, the log
shows what the day was worth, and the season bank bar tracks the goal.

## What is in the water

- **24 species** — one named fish per family, six rarity tiers from
  Common to Mythic, each with its own temperament (bold, wary, greedy,
  shy, patient, calm), the feeding sign it leaves on the surface
  (surface rings, reed tremble, ribbon glow…), depth layer, favoured
  hour and the lantern colour it answers. Temperament is real: it
  sets the strike window and how hard the fish surges in the fight.
- **Daily market orders** — every morning three harbour buyers pin
  orders to the board: a species they want and a 60% premium on each
  one landed that day. The log marks every catch that filled one.
- **6 waters** — millpond to blackwater, unlocked by angler level,
  each with its own colour, depth and resident species.
- **12 rods and 12 baits** — gear that changes the cast, the bite
  rate, the fight control and the luck; plus **24 upgrades** across
  braided line, lantern array, creel, winch reel, depth chart and
  harbour ledger.
- **36 quests** from 12 harbour patrons, tracked against your
  tallies: catch counts, species hunts, perfect hooks, streaks and
  day value.
- **6 depth layers** — 0-5 m, 5-15 m, 15-30 m, 30-60 m, 60-120 m
  and 120 m+, lit by the lantern and chosen before every cast.
- A day clock (dawn, day, dusk, night), five weathers, a tide clock
  and a moon phase for each of the seven season days.

## How to play

Press P to ring the lantern and read the lit layers and their
feeding signs. Use [ and ] (or click a layer) to choose the depth
layer you will fish, E to change the lantern colour. Hold SPACE or
the mouse to charge the cast and release inside the bullseye band to
land in the ring; the hook sinks to your chosen layer. Watch the
bobber: rings mean interest, the dive means strike — early is a
perfect hook, and a wary fish gives you barely a blink. Then hold to
reel and keep the tension needle in the green: when the fish surges,
ease off and ride it out; pin it in the red and the line snaps, let
it slack and the fish shakes free. Keys 1-5 open the log, shop,
almanac, quests and waters; N starts the next day, with fresh market
orders. Bank 6,000 coins by the end of day 7. Progress saves in the
browser.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or `node serve.ts` and open http://localhost:8080.
Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
