// save.js — the angler's notebook persists between visits.
// Only progress is stored: coins, gear, tallies, seen species, quests.
// A fresh visit with no save starts at the millpond on day one.

const SAVE_KEY = 'lantern-ring-save-v1';

export function saveAngler(state) {
  try {
    const data = {
      day: state.day, coins: state.coins, level: state.level, xp: state.xp,
      spotId: state.spotId, toneId: state.toneId, depthLayer: state.depthLayer,
      rodId: state.rodId, baitId: state.baitId,
      ownedRods: state.ownedRods, ownedBaits: state.ownedBaits,
      upgradeRanks: state.upgradeRanks, tallies: state.tallies,
      seenSpecies: state.seenSpecies, fishedSpots: state.fishedSpots,
      doneQuests: state.doneQuests,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (err) { /* private mode: play on without a notebook */ }
}

export function loadAngler(state) {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    Object.assign(state, data);
    state.phase = 'idle';
    state.dayLog = [];
    state.castsToday = 0;
    return true;
  } catch (err) {
    return false;
  }
}

export function wipeAnglerSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* nothing to wipe */ }
}
