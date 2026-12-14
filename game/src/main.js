// main.js — LANTERN RING: bullseye casts, perfect hooks and surge
// fights in a seven-day season: bank 6,000 coins. 24 species with
// temperaments and feeding signs, 6 waters, 12 rods, 12 baits,
// 24 upgrades, 36 quests, daily market orders at +60%, moon phases,
// 6 depth layers. Ring the lantern, cast, fight, log, sell.

import { newAnglerState, say, SEASON_DAYS, BANK_GOAL } from './state.js';
import { beginCharge, releaseCast, updateFlight, updateWaiting, strikeBite, updateBiteWindow, reelInEmpty } from './cast.js';
import { updateFight } from './fight.js';
import { createInput, ClickZones } from './input.js';
import { drawSky, drawWater, drawAmbientFish, drawDockAndAngler, drawLineAndFish, drawWeather } from './render-scene.js';
import { drawTopBar, drawBottomStrip, drawChargeBar, drawTensionBar, drawLandedCard } from './render-hud.js';
import { drawPanel } from './render-panels.js';
import { LANTERN_COLOURS, DEPTH_LAYERS } from './species-data.js';
import { lanternReading } from './lantern-data.js';
import { drawLanternRings } from './render-lantern.js';
import { SPOTS, WEATHERS } from './spots-data.js';
import { saveAngler, loadAngler } from './save.js';
import { ordersForDay } from './market-data.js';
import { moonPhaseAt } from './spots-data.js';
import { sounds } from './audio.js';
import { applyShot, shotClock } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = newAnglerState();
const zones = new ClickZones();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(state, shot);
} else {
  loadAngler(state);
}

const hooks = {
  setPanel(id) { state.panel = id; },
  setTone(id) {
    state.toneId = id;
    const tone = LANTERN_COLOURS.find((l) => l.id === id);
    say(state, `Lantern burns ${tone.name.toLowerCase()} — different species answer this colour.`);
    saveAngler(state);
  },
  ringLantern() {
    state.ringClock = 0;
    state.tallies.ringCasts += 1;
    sounds.chime();
    say(state, lanternReading(state));
  },
  setDepthLayer(layer) {
    state.depthLayer = Math.max(1, Math.min(6, layer));
    const l = DEPTH_LAYERS[state.depthLayer - 1];
    say(state, `Depth layer ${l.layer} chosen: ${l.label}, ${l.name}. Cast to drop through it.`);
    saveAngler(state);
  },
  travelTo(spotId) {
    if (state.phase !== 'idle') return;
    state.spotId = spotId;
    state.fishedSpots[spotId] = true;
    state.tallies.spotsFished = Object.keys(state.fishedSpots).length;
    const spot = SPOTS.find((s) => s.id === spotId);
    say(state, `${spot.name}. ${spot.note}.`);
    saveAngler(state);
  },
  buyOrEquip(kind, item) {
    if (kind === 'rod') {
      if (state.ownedRods.includes(item.id)) state.rodId = item.id;
      else if (state.coins >= item.price) {
        state.coins -= item.price;
        state.ownedRods.push(item.id);
        state.rodId = item.id;
        sounds.coin();
      } else { sounds.denied(); say(state, `Not enough coins for the ${item.name}.`); return; }
      say(state, `${item.name} in hand — cast x${item.cast}, control x${item.control}, luck +${item.luck}.`);
    } else if (kind === 'bait') {
      if (state.ownedBaits.includes(item.id)) state.baitId = item.id;
      else if (state.coins >= item.price) {
        state.coins -= item.price;
        state.ownedBaits.push(item.id);
        state.baitId = item.id;
        sounds.coin();
      } else { sounds.denied(); say(state, `Not enough coins for ${item.name}.`); return; }
      say(state, `${item.name} on the hook — draws ${item.draws}, bite x${item.bite}.`);
    } else if (kind === 'upgrade') {
      const rank = state.upgradeRanks[item.track];
      if (rank >= 4) { say(state, `${item.name} is already at its best.`); return; }
      if (state.coins < item.price) {
        sounds.denied();
        say(state, `Not enough coins for ${item.name} (${item.price}c).`);
        return;
      }
      state.coins -= item.price;
      state.upgradeRanks[item.track] = rank + 1;
      sounds.coin();
      say(state, `${item.name} fitted. ${item.blurb}.`);
    }
    saveAngler(state);
  },
  claimQuest(quest) {
    if (state.doneQuests[quest.id]) return;
    state.doneQuests[quest.id] = 1;
    state.coins += quest.reward;
    sounds.coin();
    say(state, `${quest.patron} pays ${quest.reward} coins: "${quest.title}" done.`);
    saveAngler(state);
  },
};

function nextDay() {
  if (state.day >= SEASON_DAYS) {
    const banked = state.coins;
    state.day = 1;
    state.castsToday = 0;
    state.dayLog = [];
    state.phase = 'idle';
    state.hooked = null;
    state.orders = ordersForDay(1);
    say(state, banked >= BANK_GOAL
      ? `Season banked: ${banked} coins. The lantern guild pays out — a new season dawns.`
      : `Season over at ${banked} of ${BANK_GOAL} coins. A new seven days dawns.`);
    saveAngler(state);
    return;
  }
  state.day += 1;
  state.castsToday = 0;
  state.dayLog = [];
  state.phase = 'idle';
  state.hooked = null;
  state.orders = ordersForDay(state.day);
  state.weather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
  say(state, `Day ${state.day} of ${SEASON_DAYS} dawns, ${moonPhaseAt(state.day).toLowerCase()}, ` +
    `${state.weather.name.toLowerCase()} over the water. New market orders are pinned.`);
  saveAngler(state);
}

const input = createInput(canvas, {
  onPress() {
    if (shot) return;
    if (state.phase === 'idle') beginCharge(state);
    else if (state.phase === 'bite') strikeBite(state);
    else if (state.phase === 'waiting') reelInEmpty(state);
    else if (state.phase === 'landed') {
      state.phase = 'idle';
      say(state, 'Into the creel it goes. Cast again.');
      saveAngler(state);
    }
  },
  onRelease() {
    if (shot) return;
    if (state.phase === 'charging') releaseCast(state);
  },
  onClick(x, y) {
    return zones.hit(x, y);
  },
  onKey(code) {
    if (shot) return;
    const panels = ['log', 'shop', 'almanac', 'quests', 'spots'];
    if (code.startsWith('Digit')) {
      const n = Number(code.slice(5));
      if (n >= 1 && n <= 5) state.panel = panels[n - 1];
    } else if (code === 'KeyE') {
      const i = LANTERN_COLOURS.findIndex((l) => l.id === state.toneId);
      hooks.setTone(LANTERN_COLOURS[(i + 1) % LANTERN_COLOURS.length].id);
    } else if (code === 'KeyP') {
      hooks.ringLantern();
    } else if (code === 'BracketLeft') {
      hooks.setDepthLayer(state.depthLayer - 1);
    } else if (code === 'BracketRight') {
      hooks.setDepthLayer(state.depthLayer + 1);
    } else if (code === 'KeyN') {
      if (state.phase === 'idle' || state.phase === 'landed') nextDay();
    }
  },
});

function update(dt) {
  if (shot) return;
  state.messageClock += dt;
  if (state.ringClock != null) {
    state.ringClock += dt;
    if (state.ringClock > 2.6) state.ringClock = null;
  }
  if (state.phase === 'charging') {
    state.charge = Math.min(1, state.charge + dt * 0.85);
  } else if (state.phase === 'flying') {
    updateFlight(state, dt);
  } else if (state.phase === 'waiting') {
    updateWaiting(state, dt);
  } else if (state.phase === 'bite') {
    updateBiteWindow(state, dt);
  } else if (state.phase === 'fighting') {
    const result = updateFight(state, dt, input.held);
    if (result) saveAngler(state);
  } else if (state.phase === 'landed') {
    state.landedClock = (state.landedClock || 0) + dt;
    if (state.landedClock > 4.5) {
      state.phase = 'idle';
      say(state, 'Into the creel it goes. Cast again.');
    }
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  const t = shot ? shotClock(shot) : now / 1000;
  zones.clear();
  drawSky(ctx, state, t);
  drawWater(ctx, state, t);
  drawLanternRings(ctx, state, t, zones, hooks);
  drawAmbientFish(ctx, state, t);
  const tip = drawDockAndAngler(ctx, state, t);
  drawLineAndFish(ctx, state, t, tip);
  drawWeather(ctx, state, t);
  drawChargeBar(ctx, state);
  drawTensionBar(ctx, state);
  drawLandedCard(ctx, state, t);
  drawPanel(ctx, state, zones, hooks);
  drawTopBar(ctx, state, zones, hooks);
  drawBottomStrip(ctx, state, zones, hooks);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
