// shots.js — staged moments for the entry screenshots.
// ?shot=cover|almanac|shop|quests freezes four different real states:
// the bullseye fight at dusk with the priced log, the 288-species
// almanac at dawn, the shop at midday, the quest board at night. Each
// is the game's own state rendered by its own code, nothing composited.

import { SPECIES } from './species-data.js';
import { QUESTS } from './quests-data.js';
import { recordCatch } from './state.js';

const DAY_CATCHES = [
  [228, 2.9], [183, 3.1], [170, 0.7], [145, 1.8], [39, 2.4],
  [160, 3.4], [26, 1.2], [217, 0.9], [12, 0.6],
];

function stageAngler(state) {
  state.day = 3;
  state.castsToday = 13; // dusk, ebb tide
  state.spotId = 'lanternpier';
  state.toneId = 'amber';
  state.depthLayer = 5;
  state.ringClock = 0.9;
  state.bullseye = true;
  state.level = 14;
  state.coins = 3840;
  state.rodId = 'rod-5-3';
  state.baitId = 'bait-9-3';
  state.ownedRods = ['rod-0-0', 'rod-2-2', 'rod-5-3'];
  state.ownedBaits = ['bait-0-0', 'bait-4-2', 'bait-9-3'];
  state.upgradeRanks = { line: 4, lantern: 5, creel: 3, reel: 2, chart: 4, hull: 2 };
  DAY_CATCHES.forEach(([id, kg], i) => {
    recordCatch(state, SPECIES[id], kg, i % 3 === 0);
  });
  state.coins = 3840;
  for (let i = 0; i < 288; i += 3) state.seenSpecies[i] = 1;
  state.tallies.speciesSeen = Object.keys(state.seenSpecies).length;
  state.tallies.caught = 86;
  state.tallies.ringCasts = 41;
  state.tallies.deepCaught = 9;
  state.tallies.rarePlus = 19;
  state.tallies.legendaryPlus = 4;
  state.tallies.perfectHooks = 14;
  state.tallies.bestStreak = 6;
  state.tallies.coinsEarned = 3200;
  state.tallies.nightCaught = 17;
  state.tallies.spotsFished = 11;
  state.streak = 6;
  QUESTS.slice(0, 31).forEach((q) => { state.doneQuests[q.id] = 1; });
}

export function applyShot(state, shot) {
  stageAngler(state);
  const prize = SPECIES.find((s) => s.name === 'Moonlit Oarfish') || SPECIES[286];
  if (shot === 'cover') {
    // Dusk at Lantern Pier: bullseye cast landed in the ring, perfect
    // hook, the prize fish on the line, priced log beside it.
    state.phase = 'fighting';
    state.hooked = { species: prize, kg: 8.4, perfect: true };
    state.tension = 0.62;
    state.lineOut = 0.82;
    state.fightClock = 2.4;
    state.panel = 'log';
    state.message = 'BULLSEYE in the lantern ring — perfect hook, Moonlit Oarfish on the line!';
  } else if (shot === 'almanac') {
    // Dawn on Mirror Lake: the landed card over the 288-species grid.
    state.spotId = 'mirrorlake';
    state.castsToday = 1; // dawn
    state.depthLayer = 3;
    state.phase = 'landed';
    state.landedClock = 1;
    state.lastCatch = { species: prize, kg: 8.4, value: 640, perfect: true };
    state.panel = 'almanac';
    state.message = 'Landed! Moonlit Oarfish — 8.40 kg, worth 640 coins. Streak 6.';
  } else if (shot === 'shop') {
    // Midday at the Harbour Steps: hook dangling, shop shelf open.
    state.spotId = 'harboursteps';
    state.castsToday = 7; // day
    state.depthLayer = 4;
    state.phase = 'idle';
    state.panel = 'shop';
    state.message = '36 rods, 48 baits, 72 upgrades — spend the day well.';
  } else if (shot === 'quests') {
    // Night on Blackwater: bobber down in the ring, board open.
    state.spotId = 'blackwater';
    state.castsToday = 19; // night
    state.depthLayer = 5;
    state.phase = 'waiting';
    state.bobber = { x: 640, y: 452, vx: 0, vy: 0, splash: 0 };
    state.panel = 'quests';
    state.message = 'Hook down through the lantern deep — 144 quests on the board.';
  }
  return state;
}

// Frozen clock per shot so each scene sits in its best light.
export function shotClock(shot) {
  return shot === 'cover' ? 3.0 : shot === 'quests' ? 4.2 : 2.6;
}
