// main.js — SOUNDLINE: ping the water, read the echo, drop the hook
// through the school's shadow. A complete fishing game: 624 species,
// 24 waters, 72 baits, 48 rods, 72 upgrades, 240 quests, 6 echo depth
// layers. Ping, mark a layer, cast, fight on a tension line, count and
// log every catch, sell the day at the shop. Keyboard and mouse.

import { newAnglerState, say } from './state.js';
import { beginCharge, releaseCast, updateFlight, updateWaiting, strikeBite, updateBiteWindow, reelInEmpty } from './cast.js';
import { updateFight } from './fight.js';
import { createInput, ClickZones } from './input.js';
import { drawSky, drawWater, drawAmbientFish, drawDockAndAngler, drawLineAndFish, drawWeather } from './render-scene.js';
import { drawTopBar, drawBottomStrip, drawChargeBar, drawTensionBar, drawLandedCard } from './render-hud.js';
import { drawPanel } from './render-panels.js';
import { ECHO_TONES, ECHO_LAYERS } from './species-data.js';
import { echoReading } from './echo-data.js';
import { drawEchoCrossSection } from './render-echo.js';
import { SPOTS, WEATHERS } from './spots-data.js';
import { saveAngler, loadAngler } from './save.js';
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
    const tone = ECHO_TONES.find((l) => l.id === id);
    say(state, `Sounder pings ${tone.name.toLowerCase()} — different species answer this tone.`);
    saveAngler(state);
  },
  pingEcho() {
    state.echoPingClock = 0;
    state.tallies.echoPings += 1;
    sounds.ping();
    say(state, echoReading(state));
  },
  setEchoLayer(layer) {
    state.echoLayer = Math.max(1, Math.min(6, layer));
    const l = ECHO_LAYERS[state.echoLayer - 1];
    say(state, `Echo layer ${l.layer} marked: ${l.label}, ${l.name}. Cast to drop through it.`);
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
      if (rank >= 12) { say(state, `${item.name} is already at its best.`); return; }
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
  state.day += 1;
  state.castsToday = 0;
  state.dayLog = [];
  state.phase = 'idle';
  state.hooked = null;
  state.weather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
  say(state, `Day ${state.day} dawns, ${state.weather.name.toLowerCase()} over the water. Cast when ready.`);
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
      const i = ECHO_TONES.findIndex((l) => l.id === state.toneId);
      hooks.setTone(ECHO_TONES[(i + 1) % ECHO_TONES.length].id);
    } else if (code === 'KeyP') {
      hooks.pingEcho();
    } else if (code === 'BracketLeft') {
      hooks.setEchoLayer(state.echoLayer - 1);
    } else if (code === 'BracketRight') {
      hooks.setEchoLayer(state.echoLayer + 1);
    } else if (code === 'KeyN') {
      if (state.phase === 'idle' || state.phase === 'landed') nextDay();
    }
  },
});

function update(dt) {
  if (shot) return;
  state.messageClock += dt;
  if (state.echoPingClock != null) {
    state.echoPingClock += dt;
    if (state.echoPingClock > 2.6) state.echoPingClock = null;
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
  drawEchoCrossSection(ctx, state, t, zones, hooks);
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
