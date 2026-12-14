// fight.js — the fish on the end of the line.
// Hold to reel: the fish comes closer but tension climbs. Let go and
// tension falls while the fish runs. Keep the needle in the green;
// pin it in the red and the line snaps, slack too long and it shakes free.
// The fish surges in patterns you read off its shadow and the line's song.

import { greenHalfWidth, recordCatch, say } from './state.js';
import { sounds } from './audio.js';

export function fishSurge(state, t) {
  const species = state.hooked ? state.hooked.species : null;
  const fight = species ? species.fight : 1;
  // Temperament is how the fish fights: bold fish surge hard and
  // often, shy ones barely pull until they bolt.
  const temperMul = !species ? 1 :
    species.temperament === 'Bold' ? 1.35 :
    species.temperament === 'Wary' ? 1.15 :
    species.temperament === 'Shy' ? 0.7 :
    species.temperament === 'Calm' ? 0.8 : 1;
  const wave = Math.sin(t * 1.7) * 0.5 + Math.sin(t * 4.3 + 1.2) * 0.32 +
    Math.sin(t * 0.53) * 0.45;
  return Math.max(0, wave) * fight * temperMul;
}

// A surge the angler must ride out: tension climbs even off the reel.
export function surgeActive(state) {
  return !!state.hooked && fishSurge(state, state.fightClock) > 0.85;
}

// Advance the fight one tick. Returns 'landed', 'snapped', 'escaped' or null.
export function updateFight(state, dt, reeling) {
  if (!state.hooked) return null;
  state.fightClock += dt;
  const t = state.fightClock;
  const surge = fishSurge(state, t);
  const rod = state.hooked.species.fight;

  if (reeling) {
    state.tension += dt * (0.34 + surge * 0.5);
    state.lineOut -= dt * (0.16 + 0.1 / rod) * (1 - surge * 0.45);
    if (Math.random() < dt * 14) sounds.reelClick();
  } else {
    state.tension -= dt * 0.42;
    state.lineOut += dt * (0.05 + surge * 0.13);
  }
  state.tension = Math.max(0, Math.min(1.12, state.tension));
  state.lineOut = Math.max(0, Math.min(1.25, state.lineOut));

  const half = greenHalfWidth(state);
  const inGreen = Math.abs(state.tension - 0.55) <= half;
  if (inGreen && reeling) state.lineOut -= dt * 0.07; // sweet spot pays

  if (state.tension >= 1.05) {
    state.phase = 'idle';
    state.streak = 0;
    const name = state.hooked.species.name;
    state.hooked = null;
    sounds.snap();
    say(state, `SNAP! The line parts and the ${name} is gone.`);
    return 'snapped';
  }
  if (state.lineOut >= 1.22) {
    state.phase = 'idle';
    state.streak = 0;
    const name = state.hooked.species.name;
    state.hooked = null;
    say(state, `The ${name} shakes the hook free in the deep.`);
    return 'escaped';
  }
  if (state.lineOut <= 0.02) {
    const { species, kg, perfect } = state.hooked;
    const entry = recordCatch(state, species, kg, perfect);
    state.phase = 'landed';
    state.landedClock = 0;
    state.lastCatch = { species, kg, value: entry.value, perfect };
    state.hooked = null;
    sounds.landed(species.tier);
    say(state, `Landed! ${species.name} — ${kg.toFixed(2)} kg, worth ${entry.value} coins.`);
    return 'landed';
  }
  return null;
}

export function tensionZone(state) {
  const half = greenHalfWidth(state);
  if (state.tension > 0.55 + half + 0.22) return 'danger';
  if (Math.abs(state.tension - 0.55) <= half) return 'green';
  if (state.tension < 0.55 - half - 0.2) return 'slack';
  return 'near';
}
