// shots.js — staged moments for the entry screenshots.
// ?shot=cover|almanac|shop|quests freezes four different real states:
// the echo cross-section mid-fight with the priced log, the 624-species
// almanac at dawn, the shop at midday, the quest board at night. Each
// is the game's own state rendered by its own code, nothing composited.

import { SPECIES } from './species-data.js';
import { QUESTS } from './quests-data.js';
import { recordCatch } from './state.js';

const DAY_CATCHES = [
  [512, 4.4], [301, 1.8], [188, 6.2], [96, 0.7], [420, 3.1],
  [240, 2.4], [355, 5.6], [64, 1.2], [470, 2.9],
];

function stageAngler(state) {
  state.day = 3;
  state.castsToday = 13; // dusk, ebb tide
  state.spotId = 'soundpier';
  state.toneId = 'azure';
  state.echoLayer = 5;
  state.echoPingClock = 0.9;
  state.level = 18;
  state.coins = 6840;
  state.rodId = 'rod-5-3';
  state.baitId = 'bait-9-4';
  state.ownedRods = ['rod-0-0', 'rod-2-2', 'rod-5-3'];
  state.ownedBaits = ['bait-0-0', 'bait-4-2', 'bait-9-4'];
  state.upgradeRanks = { line: 4, sounder: 5, creel: 3, reel: 2, chart: 4, hull: 2 };
  DAY_CATCHES.forEach(([id, kg], i) => {
    recordCatch(state, SPECIES[id], kg, i % 3 === 0);
  });
  state.coins = 6840;
  for (let i = 0; i < 624; i += 3) state.seenSpecies[i] = 1;
  state.tallies.speciesSeen = Object.keys(state.seenSpecies).length;
  state.tallies.caught = 231;
  state.tallies.echoPings = 96;
  state.tallies.deepCaught = 41;
  state.tallies.layersSeen = 6;
  state.tallies.rarePlus = 58;
  state.tallies.legendaryPlus = 12;
  state.tallies.perfectHooks = 37;
  state.tallies.bestStreak = 9;
  state.tallies.coinsEarned = 9240;
  state.tallies.nightCaught = 44;
  state.tallies.toneCaught = 31;
  state.tallies.spotsFished = 17;
  state.streak = 6;
  QUESTS.slice(0, 41).forEach((q) => { state.doneQuests[q.id] = 1; });
}

export function applyShot(state, shot) {
  stageAngler(state);
  const prize = SPECIES.find((s) => s.name === 'Resonant Oarfish') || SPECIES[575];
  if (shot === 'cover') {
    // Dusk at the Sounding Pier: ping rings out, layer 5 marked, the
    // marked school's fish on the line, priced log beside it.
    state.phase = 'fighting';
    state.hooked = { species: prize, kg: 8.4, perfect: true };
    state.tension = 0.62;
    state.lineOut = 0.42;
    state.fightClock = 2.4;
    state.panel = 'log';
    state.message = 'Echo marked it at 60-120 m — Resonant Oarfish on the line!';
  } else if (shot === 'almanac') {
    // Dawn on Mirror Lake: the landed card over the 624-species grid.
    state.spotId = 'mirrorlake';
    state.castsToday = 1; // dawn
    state.echoLayer = 3;
    state.phase = 'landed';
    state.landedClock = 1;
    state.lastCatch = { species: prize, kg: 8.4, value: 1240, perfect: true };
    state.panel = 'almanac';
    state.message = 'Landed! Resonant Oarfish — 8.40 kg, worth 1240 coins.';
  } else if (shot === 'shop') {
    // Midday at the Harbour Steps: hook dangling, shop shelf open.
    state.spotId = 'harboursteps';
    state.castsToday = 7; // day
    state.echoLayer = 4;
    state.phase = 'idle';
    state.panel = 'shop';
    state.message = '48 rods, 72 baits, 72 upgrades — spend the day well.';
  } else if (shot === 'quests') {
    // Night on Blackwater: bobber down in the marked layer, board open.
    state.spotId = 'blackwater';
    state.castsToday = 19; // night
    state.echoLayer = 5;
    state.phase = 'waiting';
    state.bobber = { x: 640, y: 452, vx: 0, vy: 0, splash: 0 };
    state.panel = 'quests';
    state.message = 'Hook down through the echo deep — 240 quests on the board.';
  }
  return state;
}

// Frozen clock per shot so each scene sits in its best light.
export function shotClock(shot) {
  return shot === 'cover' ? 1.33 : shot === 'quests' ? 4.2 : 2.6;
}
