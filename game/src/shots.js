// shots.js — staged moments for the entry screenshots.
// ?shot=cover|fight|almanac|shop freezes a real game state mid-play:
// a fish on the line, the counter up, the log priced. These are the
// game's own states rendered by its own code, nothing composited.

import { SPECIES } from './species-data.js';
import { recordCatch } from './state.js';

const DAY_CATCHES = [
  [106, 2.4], [26, 1.1], [64, 3.8], [5, 0.3], [90, 1.9],
  [38, 0.8], [17, 2.2], [52, 4.6], [77, 1.4],
];

function stageAngler(state) {
  state.day = 3;
  state.castsToday = 13; // dusk, ebb tide
  state.spotId = 'lanternpier';
  state.lightId = 'amber';
  state.level = 12;
  state.coins = 1840;
  state.rodId = 'rod-2-3';
  state.baitId = 'bait-5-2';
  state.ownedRods = ['rod-0-0', 'rod-1-1', 'rod-2-3'];
  state.ownedBaits = ['bait-0-0', 'bait-2-1', 'bait-5-2'];
  state.upgradeRanks = { line: 2, lantern: 3, creel: 2 };
  DAY_CATCHES.forEach(([id, kg], i) => {
    recordCatch(state, SPECIES[id], kg, i % 3 === 0);
  });
  state.coins = 1840;
  for (let i = 0; i < 144; i += 3) state.seenSpecies[i] = 1;
  state.tallies.speciesSeen = Object.keys(state.seenSpecies).length;
  state.tallies.caught = 47;
  state.streak = 6;
  state.message = 'Hold SPACE to reel — ease off when the line sings.';
}

export function applyShot(state, shot) {
  stageAngler(state);
  const prize = SPECIES[130]; // Moonlit Lanternfish, Legendary
  if (shot === 'cover' || shot === 'fight') {
    state.phase = 'fighting';
    state.hooked = { species: prize, kg: 2.85, perfect: true };
    state.tension = shot === 'cover' ? 0.62 : 0.97;
    state.lineOut = shot === 'cover' ? 0.42 : 0.66;
    state.fightClock = 2.4;
    state.panel = 'log';
    state.message = shot === 'cover'
      ? 'Moonlit Lanternfish on the line — hold SPACE to reel!'
      : 'LINE SINGING — ease off, then reel in the green!';
  } else if (shot === 'almanac' || shot === 'shop') {
    state.phase = 'landed';
    state.landedClock = 1;
    state.lastCatch = { species: prize, kg: 2.85, value: 640, perfect: true };
    state.panel = shot;
    state.message = 'Landed! Moonlit Lanternfish — 2.85 kg, worth 640 coins.';
  }
  return state;
}

// Frozen clock per shot so the fish breaks the surface in frame.
export function shotClock(shot) {
  return shot === 'fight' ? 8.31 : 1.33;
}
