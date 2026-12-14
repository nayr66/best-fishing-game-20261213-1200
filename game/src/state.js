// state.js — one angler, a seven-day season, one line in the water.
// Holds the whole game state and the tallies the log, shop and quest
// board read. Phases: idle, charging, flying, waiting, bite, fighting,
// landed, snapped. The season: bank 6,000 coins in seven days, with
// daily market orders paying a premium on the species buyers want.

import { SPOTS, hourAt, tideAt, WEATHERS } from './spots-data.js';
import { rodById, baitById } from './gear-data.js';
import { ordersForDay, openOrderFor } from './market-data.js';

export const SEASON_DAYS = 7;
export const BANK_GOAL = 6000;

export function newAnglerState() {
  return {
    phase: 'idle',
    day: 1,
    castsToday: 0,
    spotId: 'millpond',
    toneId: 'amber',
    depthLayer: 3,
    ringClock: null,
    rodId: 'rod-0-0',
    baitId: 'bait-0-0',
    ownedRods: ['rod-0-0'],
    ownedBaits: ['bait-0-0'],
    upgradeRanks: { line: 0, lantern: 0, creel: 0, reel: 0, chart: 0, hull: 0 },
    coins: 120,
    level: 1,
    xp: 0,
    panel: 'log', // log | shop | almanac | quests | spots
    charge: 0,
    bobber: { x: 0, y: 0, vx: 0, vy: 0, splash: 0 },
    biteTimer: 0,
    biteWindow: 0,
    hooked: null, // { species, kg, value, perfect }
    tension: 0.45,
    lineOut: 0,
    fightClock: 0,
    message: 'Hold SPACE or the mouse to charge your cast.',
    messageClock: 0,
    dayLog: [],   // today's catches: { name, kg, value, tierName, tierColor }
    orders: ordersForDay(1), // today's market orders, +60% on a match
    streak: 0,
    tallies: {
      caught: 0, speciesSeen: 0, rarePlus: 0, legendaryPlus: 0,
      heaviestKg: 0, bestDayValue: 0, spotsFished: 1, perfectHooks: 0,
      bestStreak: 0, coinsEarned: 0, nightCaught: 0, toneCaught: 0,
      ringCasts: 0, deepCaught: 0, layersSeen: 0,
    },
    seenSpecies: {},
    fishedSpots: { millpond: true },
    doneQuests: {},
    weather: WEATHERS[1],
    seed: 1,
  };
}

// Derived readings every panel agrees on.
export function currentHour(state) { return hourAt(state.castsToday); }
export function currentTide(state) { return tideAt(state.castsToday); }
export function currentSpot(state) {
  return SPOTS.find((s) => s.id === state.spotId) || SPOTS[0];
}
export function currentRod(state) { return rodById(state.rodId); }
export function currentBait(state) { return baitById(state.baitId); }

// What the day was worth: the sum the log and shop both show.
export function dayWorth(state) {
  return state.dayLog.reduce((sum, c) => sum + c.value, 0);
}

export function dayWeightKg(state) {
  return +state.dayLog.reduce((sum, c) => sum + c.kg, 0).toFixed(1);
}

// Luck from rod, bait and lantern array, fed into the species roll.
export function totalLuck(state) {
  return currentRod(state).luck + currentBait(state).luck +
    (state.upgradeRanks.lantern || 0) * 0.3;
}

// Sell multiplier from the creel track.
export function sellMultiplier(state) {
  return 1 + (state.upgradeRanks.creel || 0) * 0.08 + (state.upgradeRanks.hull || 0) * 0.03;
}

// Half-width of the green zone on the tension bar.
export function greenHalfWidth(state) {
  return 0.13 +     (state.upgradeRanks.line || 0) * 0.01 +
    (currentRod(state).control - 1) * 0.05;
}

export function say(state, text) {
  state.message = text;
  state.messageClock = 0;
}

// Record a landed fish: counter, log, coins, tallies, level.
export function recordCatch(state, species, kg, perfect) {
  const order = openOrderFor(state, species.name);
  const orderMul = order ? 1 + order.bonusPct / 100 : 1;
  const value = Math.round(species.value * (0.7 + kg / Math.max(0.1, species.baseKg) * 0.5) *
    sellMultiplier(state) * orderMul);
  const entry = {
    name: species.name, kg: +kg.toFixed(2), value,
    tierName: species.tierName, tierColor: species.tierColor,
    hour: currentHour(state).name, spot: currentSpot(state).name,
    order: !!order,
  };
  state.dayLog.unshift(entry);
  state.coins += value;
  const t = state.tallies;
  t.caught += 1;
  t.coinsEarned += value;
  if (species.tier >= 2) t.rarePlus += 1;
  if (species.tier >= 4) t.legendaryPlus += 1;
  if (kg > t.heaviestKg) t.heaviestKg = +kg.toFixed(2);
  if (perfect) t.perfectHooks += 1;
  if (currentHour(state).id === 'night') t.nightCaught += 1;
  if (species.tone === state.toneId) t.toneCaught += 1;
  if (species.depth >= 5) t.deepCaught += 1;
  if (!state.seenLayers) state.seenLayers = {};
  state.seenLayers[species.depth] = 1;
  t.layersSeen = Object.keys(state.seenLayers).length;
  if (!state.seenSpecies[species.id]) {
    state.seenSpecies[species.id] = 1;
    t.speciesSeen += 1;
  }
  state.streak += 1;
  if (state.streak > t.bestStreak) t.bestStreak = state.streak;
  const worth = dayWorth(state);
  if (worth > t.bestDayValue) t.bestDayValue = worth;
  state.xp += 4 + species.tier * 6;
  while (state.xp >= state.level * 60) {
    state.xp -= state.level * 60;
    state.level += 1;
  }
  return entry;
}
