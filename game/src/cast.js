// cast.js — charge, throw, wait, read the bite, strike.
// The cast is a power bar; where the bobber lands sets the depth the
// bait fishes. A bite is telegraphed by rings, then the bobber dives:
// strike inside the window, early for a perfect hook, late and it is gone.

import { rollSpecies } from './species-data.js';
import { currentHour, currentTide, currentSpot, currentRod, currentBait, totalLuck, say } from './state.js';
import { sounds } from './audio.js';

export const ROD_TIP = { x: 318, y: 268 };
export const WATER_Y = 452;

export function beginCharge(state) {
  if (state.phase !== 'idle') return;
  state.phase = 'charging';
  state.charge = 0;
  say(state, 'Release to cast — farther casts fish deeper water.');
}

export function releaseCast(state) {
  if (state.phase !== 'charging') return;
  const power = 0.25 + state.charge * 0.75;
  const reach = currentRod(state).cast;
  state.bobber = {
    x: ROD_TIP.x, y: ROD_TIP.y,
    vx: (300 + power * 430) * reach * 0.62,
    vy: -(300 + power * 210),
    splash: 0,
  };
  state.phase = 'flying';
  state.castsToday += 1;
  sounds.cast();
  say(state, 'The bobber arcs out over the gloaming water…');
}

export function updateFlight(state, dt) {
  const b = state.bobber;
  b.vy += 900 * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  if (b.y >= WATER_Y) {
    b.y = WATER_Y;
    b.splash = 1;
    state.phase = 'waiting';
    const depth = castDepth(state);
    const wait = (2.2 + Math.random() * 4.5) /
      (currentBait(state).bite * state.weather.biteMul);
    state.biteTimer = wait;
    sounds.plip();
    say(state, `Bobber down in ${depth} m of water. Watch for the rings…`);
  }
}

// Depth the bait fishes: farther cast, deeper spot, tide on top.
export function castDepth(state) {
  const frac = Math.max(0, Math.min(1, (state.bobber.x - 420) / 560));
  const spotDepth = currentSpot(state).depth + currentTide(state).depthBonus;
  return Math.max(1, Math.min(6, Math.round(1 + frac * (spotDepth - 1))));
}

export function updateWaiting(state, dt) {
  state.biteTimer -= dt;
  if (state.biteTimer <= 0) {
    const species = rollSpecies(Math.random, state.spotId, currentHour(state).id,
      state.lightId, castDepth(state), totalLuck(state));
    const kg = +(species.baseKg * (0.55 + Math.random() * 1.15)).toFixed(2);
    state.hooked = { species, kg, perfect: false };
    state.phase = 'bite';
    state.biteWindow = 0.85;
    sounds.bite();
    say(state, 'BITE! The bobber dives — strike now!');
  }
}

// Strike: inside the first slice is a perfect hook, then a plain hook.
export function strikeBite(state) {
  if (state.phase !== 'bite') return false;
  const perfect = state.biteWindow > 0.58;
  state.hooked.perfect = perfect;
  state.phase = 'fighting';
  state.tension = 0.42;
  state.lineOut = 1;
  state.fightClock = 0;
  sounds.hook();
  say(state, perfect
    ? `Perfect hook! A ${state.hooked.species.name} is on the line!`
    : `Hooked! A ${state.hooked.species.name} runs for the deep!`);
  return true;
}

export function updateBiteWindow(state, dt) {
  state.biteWindow -= dt;
  if (state.biteWindow <= 0) {
    state.phase = 'idle';
    state.hooked = null;
    state.streak = 0;
    say(state, 'Too slow — the fish spits the hook and is gone.');
  }
}

export function reelInEmpty(state) {
  state.phase = 'idle';
  state.hooked = null;
  say(state, 'You reel in an empty hook. Cast again.');
}
