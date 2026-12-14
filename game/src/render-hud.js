// render-hud.js — the frame around the water.
// Title, day clock, weather and tide, coins, the catch counter, the
// cast power bar, the tension bar with its green zone, the message
// banner and the landed-fish card. Interface stays out of the water:
// one top bar, one bottom strip, panels on the right.

import { SPECIES_COUNT, LANTERN_COLOURS } from './species-data.js';
import { currentHour, currentTide, currentSpot, dayWorth, greenHalfWidth, SEASON_DAYS, BANK_GOAL } from './state.js';
import { moonPhaseAt } from './spots-data.js';
import { tensionZone, surgeActive } from './fight.js';

export const PANEL_X = 892;
export const PANEL_W = 388;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export { roundRect };

export function drawTopBar(ctx, state, zones, hooks) {
  ctx.fillStyle = 'rgba(10,16,34,0.88)';
  ctx.fillRect(0, 0, 1280, 58);
  ctx.fillStyle = '#ffd98a';
  ctx.font = '900 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('LANTERN RING', 16, 38);
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '600 14px Georgia, serif';
  const hour = currentHour(state);
  const tide = currentTide(state);
  ctx.fillText(`Day ${state.day} of ${SEASON_DAYS} · ${hour.name} · ${state.weather.name} · ${tide.name} · ${moonPhaseAt(state.day)}`, 198, 37);
  ctx.fillStyle = '#9fd8ff';
  ctx.fillText(`${currentSpot(state).name} · depth layer ${state.depthLayer}/6`, 198, 53);
  // Catch counter: the count the brief asks for, always on screen.
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffe9b0';
  ctx.font = '900 24px Georgia, serif';
  ctx.fillText(`Caught ${state.tallies.caught}`, 700, 30);
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '600 14px Georgia, serif';
  ctx.fillText(`Species ${state.tallies.speciesSeen}/${SPECIES_COUNT} · Day's worth ${dayWorth(state)} coins`, 700, 51);
  ctx.fillStyle = '#ffd94d';
  ctx.font = '900 22px Georgia, serif';
  ctx.fillText(`${state.coins} coins`, 876, 30);
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '600 14px Georgia, serif';
  ctx.fillText(`Bank ${state.coins.toLocaleString('en-US')}/${BANK_GOAL.toLocaleString('en-US')}c · Lv ${state.level}`, 876, 51);
  ctx.textAlign = 'left';
  // Panel tabs.
  const tabs = [
    ['log', 'Log'], ['shop', 'Shop'], ['almanac', 'Almanac'],
    ['quests', 'Quests'], ['spots', 'Spots'],
  ];
  tabs.forEach(([id, label], i) => {
    const x = PANEL_X + 8 + i * 76, y = 9, w = 70, h = 40;
    ctx.fillStyle = state.panel === id ? '#b84a3a' : 'rgba(70,90,130,0.55)';
    roundRect(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.fillStyle = '#fff4e0';
    ctx.font = '700 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + w / 2, y + 26);
    ctx.textAlign = 'left';
    zones.add(x, y, w, h, () => hooks.setPanel(id));
  });
}

export function drawBottomStrip(ctx, state, zones, hooks) {
  ctx.fillStyle = 'rgba(10,16,34,0.85)';
  ctx.fillRect(0, 664, PANEL_X, 56);
  ctx.fillStyle = '#f4ecd8';
  ctx.font = '600 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.message, 18, 690);
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('P: ring lantern · [ ]: depth · SPACE: cast/strike/reel · E: lantern colour · 1-5: panels · N: day', 18, 711);
  // Lantern colour chips: the colour is a real choice, labelled.
  LANTERN_COLOURS.forEach((light, i) => {
    const x = 612 + i * 44, y = 682, r = 13;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = light.glow;
    ctx.globalAlpha = state.toneId === light.id ? 1 : 0.45;
    ctx.fill();
    ctx.globalAlpha = 1;
    if (state.toneId === light.id) {
      ctx.strokeStyle = '#fff4e0';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    zones.add(x - r, y - r, r * 2, r * 2, () => hooks.setTone(light.id));
  });
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '700 11px Georgia, serif';
  ctx.fillText('LANTERN COLOUR', 596, 708);
}

export function drawChargeBar(ctx, state) {
  if (state.phase !== 'charging') return;
  const x = 330, y = 596, w = 420, h = 22;
  ctx.fillStyle = 'rgba(10,16,34,0.8)';
  roundRect(ctx, x - 8, y - 30, w + 16, h + 44, 10);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText('CAST POWER — release in the band', x, y - 10);
  const grad = ctx.createLinearGradient(x, 0, x + w, 0);
  grad.addColorStop(0, '#57e6a3');
  grad.addColorStop(0.7, '#ffd94d');
  grad.addColorStop(1, '#ff6d5a');
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundRect(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.fillStyle = grad;
  roundRect(ctx, x, y, w * state.charge, h, 6);
  ctx.fill();
  // The bullseye band: release inside it to land in the lantern ring.
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 2.4;
  roundRect(ctx, x + w * 0.58, y - 3, w * 0.18, h + 6, 6);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '900 12px Georgia, serif';
  ctx.fillText('BULLSEYE', x + w * 0.58, y - 10);
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('shallow', x, y + h + 15);
  ctx.textAlign = 'right';
  ctx.fillText('deep water', x + w, y + h + 15);
  ctx.textAlign = 'left';
}

// The tension bar: green zone, needle, danger and slack ends labelled.
export function drawTensionBar(ctx, state) {
  if (state.phase !== 'fighting') return;
  const x = 150, y = 502, w = 410, h = 26;
  const half = greenHalfWidth(state);
  ctx.fillStyle = 'rgba(10,16,34,0.85)';
  roundRect(ctx, x - 10, y - 36, w + 20, h + 78, 10);
  ctx.fill();
  const zone = tensionZone(state);
  ctx.fillStyle = zone === 'danger' ? '#ff8a7a' : surgeActive(state) ? '#ffb84d' : zone === 'green' ? '#8af0b0' : '#ffe9b0';
  ctx.font = '900 17px Georgia, serif';
  const surging = surgeActive(state);
  const label = zone === 'danger' ? 'LINE SINGING — LET GO!' :
    surging ? 'SURGE — EASE OFF, RIDE IT OUT!' :
    zone === 'green' ? 'IN THE GREEN — KEEP REELING' :
    zone === 'slack' ? 'TOO SLACK — REEL!' : 'HOLD TO REEL, EASE OFF IN THE RED';
  ctx.fillText(label, x, y - 14);
  ctx.fillStyle = '#3a4a66';
  roundRect(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.fillStyle = '#c84a3a';
  roundRect(ctx, x + w * 0.86, y, w * 0.14, h, 6);
  ctx.fill();
  ctx.fillStyle = '#2e9e5b';
  const gx = x + w * (0.55 - half);
  ctx.fillRect(gx, y, w * half * 2, h);
  ctx.fillStyle = '#f4ecd8';
  const nx = x + w * Math.min(1, state.tension);
  ctx.fillRect(nx - 3, y - 5, 6, h + 10);
  ctx.beginPath();
  ctx.moveTo(nx - 9, y - 16);
  ctx.lineTo(nx + 9, y - 16);
  ctx.lineTo(nx, y - 5);
  ctx.closePath();
  ctx.fill();
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#9fb6cc';
  ctx.fillText('slack', x, y + h + 16);
  ctx.textAlign = 'right';
  ctx.fillText('SNAP', x + w, y + h + 16);
  ctx.textAlign = 'left';
  // Line-out meter: how far the fish still is.
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText('FISH', x, y + h + 34);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundRect(ctx, x + 46, y + h + 24, w - 46, 10, 5);
  ctx.fill();
  ctx.fillStyle = '#57b6ff';
  roundRect(ctx, x + 46, y + h + 24, (w - 46) * (1 - Math.min(1, state.lineOut)), 10, 5);
  ctx.fill();
}

// Card that lands with the fish: name, weight, worth, rarity.
export function drawLandedCard(ctx, state, t) {
  if (state.phase !== 'landed' || !state.lastCatch) return;
  const { species, kg, value, perfect } = state.lastCatch;
  const x = 470, y = 140, w = 360, h = 146;
  const pop = Math.min(1, (state.landedClock || 0) * 5);
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(0.8 + pop * 0.2, 0.8 + pop * 0.2);
  ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = 'rgba(12,20,40,0.92)';
  roundRect(ctx, 0, 0, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = species.tierColor;
  ctx.lineWidth = 3;
  roundRect(ctx, 0, 0, w, h, 14);
  ctx.stroke();
  ctx.fillStyle = species.tierColor;
  ctx.font = '900 15px Georgia, serif';
  ctx.fillText(`${species.tierName.toUpperCase()}${perfect ? ' · PERFECT HOOK' : ''}`, 20, 32);
  ctx.fillStyle = '#fff4e0';
  ctx.font = species.name.length > 22 ? '900 24px Georgia, serif' : '900 30px Georgia, serif';
  ctx.fillText(species.name, 20, 68);
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '600 18px Georgia, serif';
  ctx.fillText(`${kg.toFixed(2)} kg · worth ${value} coins`, 20, 98);
  ctx.fillStyle = '#9fd8ff';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(`Caught ${state.tallies.caught} · Species ${state.tallies.speciesSeen}/${SPECIES_COUNT}`, 20, 120);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'italic 600 13.5px Georgia, serif';
  ctx.fillText(`${species.temperament} · feeding sign: ${species.feedingSign}`, 20, 139);
  ctx.restore();
}
