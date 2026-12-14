// shots.js — staged moments for the entry screenshots.
// ?shot=cover|almanac|shop|quests freezes four different real states:
// the bullseye surge fight at dusk with the priced log and market
// orders, the 24-species almanac at dawn, the shop at midday, the
// quest board at night. Day 3 of the seven-day season throughout,
// bank 3,840 of 6,000 coins. Each is the game's own state rendered
// by its own code, nothing composited.

import { SPECIES } from './species-data.js';
import { QUESTS, questProgress } from './quests-data.js';
import { recordCatch, dayWorth } from './state.js';
import { ordersForDay } from './market-data.js';

// Today's eight catches, dawn to dusk: name, kg, water, cast count
// (the cast count sets the hour). Two fill market orders at +60%.
const DAY_CATCHES = [
  ['Reed Perch', 0.6, 'reedmarsh', 1],
  ['Glass Trout', 0.8, 'mirrorlake', 7],
  ['Copper Bass', 1.8, 'harboursteps', 8],
  ['Mud Cod', 3.1, 'harboursteps', 9],
  ['Ember Salmon', 3.1, 'lanternpier', 13],
  ['Frost Eel', 0.9, 'lanternpier', 13],
  ['Velvet Catfish', 3.4, 'lanternpier', 13],
  ['Ember Snapper', 2.4, 'lanternpier', 13],
];

// Recorded in the almanac: 19 of 24. Still missing are the deep
// five — leviathan, halibut, grouper, marlin and shark.
const UNSEEN = [11, 18, 20, 21, 22];

function stageAngler(state) {
  state.day = 3;
  state.castsToday = 13; // dusk, ebb tide
  state.spotId = 'lanternpier';
  state.toneId = 'amber';
  state.depthLayer = 5;
  state.ringClock = 0.9;
  state.bullseye = true;
  state.level = 9;
  state.coins = 3840;
  state.orders = ordersForDay(3);
  state.rodId = 'rod-4-1';
  state.baitId = 'bait-9-0';
  state.ownedRods = ['rod-0-0', 'rod-2-1', 'rod-4-1'];
  state.ownedBaits = ['bait-0-0', 'bait-5-0', 'bait-9-0'];
  state.upgradeRanks = { line: 2, lantern: 3, creel: 3, reel: 1, chart: 2, hull: 2 };
  DAY_CATCHES.forEach(([name, kg, spotId, casts], i) => {
    state.spotId = spotId;
    state.castsToday = casts;
    const species = SPECIES.find((s) => s.name === name);
    recordCatch(state, species, kg, i % 3 === 0);
  });
  state.spotId = 'lanternpier';
  state.castsToday = 13;
  state.coins = 3840;
  SPECIES.forEach((s) => {
    if (!UNSEEN.includes(s.id)) state.seenSpecies[s.id] = 1;
  });
  state.tallies.speciesSeen = Object.keys(state.seenSpecies).length;
  state.tallies.caught = 86;
  state.tallies.ringCasts = 41;
  state.tallies.deepCaught = 9;
  state.tallies.rarePlus = 14;
  state.tallies.legendaryPlus = 3;
  state.tallies.perfectHooks = 14;
  state.tallies.bestStreak = 6;
  state.tallies.coinsEarned = 5210;
  state.tallies.nightCaught = 17;
  state.tallies.spotsFished = 5;
  state.tallies.heaviestKg = 8.4;
  state.tallies.bestDayValue = dayWorth(state);
  state.streak = 6;
  // Eleven quests already claimed: the early ones the tallies had
  // already beaten. The board keeps a mix of ready and in-progress.
  let claimed = 0;
  QUESTS.forEach((q) => {
    if (claimed < 11 && questProgress(q, state.tallies) >= q.goal) {
      state.doneQuests[q.id] = 1;
      claimed += 1;
    }
  });
}

export function applyShot(state, shot) {
  stageAngler(state);
  const prize = SPECIES.find((s) => s.name === 'Moonlit Oarfish');
  if (shot === 'cover') {
    // Dusk at Lantern Pier: bullseye cast in the ring, perfect
    // hook, the oarfish surging, priced log and orders beside it.
    state.phase = 'fighting';
    state.hooked = { species: prize, kg: 8.4, perfect: true };
    state.tension = 0.62;
    state.lineOut = 0.72;
    state.fightClock = 1.4; // mid-surge
    state.panel = 'log';
    state.message = 'BULLSEYE in the lantern ring — perfect hook, Moonlit Oarfish surging!';
  } else if (shot === 'almanac') {
    // Dawn on Mirror Lake: the landed card over the 24-species
    // almanac, temperaments and feeding signs on every card.
    state.spotId = 'mirrorlake';
    state.castsToday = 1; // dawn
    state.depthLayer = 3;
    state.phase = 'landed';
    state.landedClock = 1;
    state.lastCatch = { species: prize, kg: 8.4, value: 1377, perfect: true };
    state.panel = 'almanac';
    state.message = 'Landed! Moonlit Oarfish — 8.40 kg, worth 1,377 coins. Streak 6.';
  } else if (shot === 'shop') {
    // Midday at the Harbour Steps: hook dangling, shop shelf open.
    state.spotId = 'harboursteps';
    state.castsToday = 7; // day
    state.depthLayer = 4;
    state.phase = 'idle';
    state.panel = 'shop';
    state.message = 'Market orders pay +60% today — Dusk Sardine still wanted.';
  } else if (shot === 'quests') {
    // Night on Blackwater: bobber down in the ring, board open.
    state.spotId = 'blackwater';
    state.castsToday = 19; // night
    state.depthLayer = 5;
    state.phase = 'waiting';
    state.bobber = { x: 640, y: 452, vx: 0, vy: 0, splash: 0 };
    state.panel = 'quests';
    state.message = 'Day 3 of 7 — bank 3,840 of 6,000 coins. 36 quests on the board.';
  }
  return state;
}

// Frozen clock per shot so each scene sits in its best light.
export function shotClock(shot) {
  return shot === 'cover' ? 3.0 : shot === 'quests' ? 4.2 : 2.6;
}
