// render-panels.js — log, shop, almanac, quests and waters.
// The right-hand panel is where the day is accounted: the log lists
// every catch with its worth, the shop sells gear that changes cast
// and lantern, the almanac fills 288 species, 144 quests, 18 waters.

import { SPECIES, SPECIES_COUNT, RARITY_TIERS } from './species-data.js';
import { SPOTS, SPOT_COUNT } from './spots-data.js';
import { RODS, BAITS, UPGRADES, ROD_COUNT, BAIT_COUNT, UPGRADE_COUNT } from './gear-data.js';
import { QUESTS, QUEST_COUNT, questProgress } from './quests-data.js';
import { dayWorth, dayWeightKg, currentRod, currentBait } from './state.js';
import { drawFish, drawFishSilhouette } from './render-fish.js';
import { PANEL_X, PANEL_W, roundRect } from './render-hud.js';

const TOP = 58;

function panelShell(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(13,20,40,0.94)';
  ctx.fillRect(PANEL_X, TOP, PANEL_W, 720 - TOP);
  ctx.strokeStyle = 'rgba(255,217,138,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PANEL_X + 1, TOP);
  ctx.lineTo(PANEL_X + 1, 720);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = '900 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, PANEL_X + 18, TOP + 36);
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(subtitle, PANEL_X + 18, TOP + 58);
}

export function drawLogPanel(ctx, state) {
  panelShell(ctx, "Today's Log", `Day ${state.day} · ${state.dayLog.length} fish · ${dayWeightKg(state)} kg`);
  // The day's worth, big: what the log is for.
  ctx.fillStyle = 'rgba(184,74,58,0.28)';
  roundRect(ctx, PANEL_X + 16, TOP + 72, PANEL_W - 32, 64, 10);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText("WHAT THE DAY WAS WORTH", PANEL_X + 32, TOP + 98);
  ctx.font = '900 34px Georgia, serif';
  ctx.fillText(`${dayWorth(state)} coins`, PANEL_X + 32, TOP + 130);
  ctx.textAlign = 'right';
  ctx.font = '600 15px Georgia, serif';
  ctx.fillStyle = '#cfe0f2';
  ctx.fillText(`Caught ${state.tallies.caught}`, PANEL_X + PANEL_W - 32, TOP + 100);
  ctx.fillText(`Species ${state.tallies.speciesSeen}/${SPECIES_COUNT}`, PANEL_X + PANEL_W - 32, TOP + 124);
  ctx.textAlign = 'left';
  let y = TOP + 166;
  if (state.dayLog.length === 0) {
    ctx.fillStyle = '#9fb6cc';
    ctx.font = '15px Georgia, serif';
    ctx.fillText('No fish yet today. The water is waiting.', PANEL_X + 18, y + 8);
  }
  state.dayLog.slice(0, 11).forEach((c) => {
    ctx.fillStyle = c.tierColor;
    ctx.beginPath();
    ctx.arc(PANEL_X + 28, y - 5, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff4e0';
    ctx.font = '700 16px Georgia, serif';
    ctx.fillText(c.name, PANEL_X + 44, y);
    ctx.fillStyle = '#9fb6cc';
    ctx.font = '13px Georgia, serif';
    ctx.fillText(`${c.tierName} · ${c.hour} · ${c.spot}`, PANEL_X + 44, y + 17);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffe9b0';
    ctx.font = '700 16px Georgia, serif';
    ctx.fillText(`${c.value}c`, PANEL_X + PANEL_W - 20, y);
    ctx.fillStyle = '#9fb6cc';
    ctx.font = '13px Georgia, serif';
    ctx.fillText(`${c.kg.toFixed(2)} kg`, PANEL_X + PANEL_W - 20, y + 17);
    ctx.textAlign = 'left';
    y += 42;
  });
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '13px Georgia, serif';
  ctx.fillText(`Streak ${state.streak} · Perfect hooks ${state.tallies.perfectHooks} · Quests ${Object.keys(state.doneQuests).length}/${QUEST_COUNT}`, PANEL_X + 18, 680);
  ctx.fillText(`Best day ${state.tallies.bestDayValue}c · Heaviest ${state.tallies.heaviestKg} kg · Waters fished ${state.tallies.spotsFished}/18`, PANEL_X + 18, 706);
}

function shopRow(ctx, state, zones, hooks, item, y, owned, equipped, kind) {
  const x = PANEL_X + 16, w = PANEL_W - 32, h = 34;
  ctx.fillStyle = equipped ? 'rgba(46,158,91,0.30)' : 'rgba(70,90,130,0.28)';
  roundRect(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.fillStyle = '#fff4e0';
  ctx.font = '700 14.5px Georgia, serif';
  ctx.fillText(item.name, x + 10, y + 21);
  ctx.textAlign = 'right';
  ctx.font = '700 14px Georgia, serif';
  if (equipped) { ctx.fillStyle = '#8af0b0'; ctx.fillText('EQUIPPED', x + w - 10, y + 21); }
  else if (owned) { ctx.fillStyle = '#9fd8ff'; ctx.fillText('EQUIP', x + w - 10, y + 21); }
  else {
    ctx.fillStyle = state.coins >= item.price ? '#ffd94d' : '#8a94a8';
    ctx.fillText(`${item.price}c`, x + w - 10, y + 21);
  }
  ctx.textAlign = 'left';
  zones.add(x, y, w, h, () => hooks.buyOrEquip(kind, item));
}

export function drawShopPanel(ctx, state, zones, hooks) {
  panelShell(ctx, 'Harbour Shop',
    `${ROD_COUNT} rods · ${BAIT_COUNT} baits · ${UPGRADE_COUNT} upgrades · ${state.coins} coins`);
  ctx.fillStyle = '#cfe0f2';
  ctx.font = '600 14px Georgia, serif';
  ctx.fillText(`Rod: ${currentRod(state).name}`, PANEL_X + 18, TOP + 84);
  ctx.fillText(`Bait: ${currentBait(state).name} (draws ${currentBait(state).draws})`, PANEL_X + 18, TOP + 104);
  let y = TOP + 118;
  const section = (label) => {
    ctx.fillStyle = '#ffd98a';
    ctx.font = '900 15px Georgia, serif';
    ctx.fillText(label, PANEL_X + 18, y + 14);
    y += 22;
  };
  // Show the next rung of each ladder plus what is equipped: a real shelf.
  section('RODS — cast, control, luck');
  const rodIdx = RODS.findIndex((r) => r.id === state.rodId);
  RODS.slice(Math.max(0, rodIdx - 1), Math.max(0, rodIdx - 1) + 3).forEach((rod) => {
    shopRow(ctx, state, zones, hooks, rod, y,
      state.ownedRods.includes(rod.id), state.rodId === rod.id, 'rod');
    y += 36;
  });
  section('BAITS — bite rate and the family they draw');
  const baitIdx = BAITS.findIndex((b) => b.id === state.baitId);
  BAITS.slice(Math.max(0, baitIdx - 1), Math.max(0, baitIdx - 1) + 3).forEach((bait) => {
    shopRow(ctx, state, zones, hooks, bait, y,
      state.ownedBaits.includes(bait.id), state.baitId === bait.id, 'bait');
    y += 36;
  });
  section('UPGRADES — line, lantern, creel, reel, chart, ledger');
  ['line', 'lantern', 'creel', 'reel', 'chart', 'hull'].forEach((track) => {
    const rank = state.upgradeRanks[track] || 0;
    const item = UPGRADES.find((u) => u.track === track && u.rank === Math.min(11, rank));
    const maxed = rank >= 12;
    shopRow(ctx, state, zones, hooks,
      maxed ? { ...item, name: `${item.name} — MAX` } : item, y, false, maxed, 'upgrade');
    y += 36;
  });
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '13px Georgia, serif';
  ctx.fillText("Today's catch sold for " + dayWorth(state) + ' coins so far.', PANEL_X + 18, 706);
}

export function drawAlmanacPanel(ctx, state) {
  panelShell(ctx, 'Species Almanac',
    `${state.tallies.speciesSeen} of ${SPECIES_COUNT} species recorded`);
  const cols = 16, cellW = (PANEL_W - 32) / cols, cellH = 24;
  SPECIES.forEach((species, i) => {
    const cx = PANEL_X + 16 + (i % cols) * cellW + cellW / 2;
    const cy = TOP + 84 + Math.floor(i / cols) * cellH;
    if (state.seenSpecies[species.id]) {
      drawFish(ctx, cx, cy, 20, species, {});
    } else {
      drawFishSilhouette(ctx, cx, cy, 20, species);
    }
  });
  let y = TOP + 84 + 18 * cellH + 26;
  RARITY_TIERS.forEach((tier, i) => {
    const x = PANEL_X + 18 + (i % 3) * 124;
    const yy = y + Math.floor(i / 3) * 22;
    ctx.fillStyle = tier.color;
    ctx.beginPath();
    ctx.arc(x + 6, yy - 4, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cfe0f2';
    ctx.font = '600 13px Georgia, serif';
    ctx.fillText(tier.name, x + 18, yy);
  });
}

export function drawQuestsPanel(ctx, state, zones, hooks) {
  panelShell(ctx, 'Harbour Board', `${QUEST_COUNT} quests from 12 patrons`);
  let y = TOP + 82;
  const open = QUESTS.filter((q) => !state.doneQuests[q.id]).slice(0, 9);
  open.forEach((quest) => {
    const progress = Math.min(quest.goal, questProgress(quest, state.tallies));
    const ready = progress >= quest.goal;
    ctx.fillStyle = ready ? 'rgba(46,158,91,0.30)' : 'rgba(70,90,130,0.28)';
    roundRect(ctx, PANEL_X + 16, y, PANEL_W - 32, 52, 8);
    ctx.fill();
    ctx.fillStyle = '#fff4e0';
    ctx.font = '700 15px Georgia, serif';
    ctx.fillText(quest.title, PANEL_X + 28, y + 21);
    ctx.fillStyle = '#9fb6cc';
    ctx.font = '12.5px Georgia, serif';
    ctx.fillText(`${quest.patron} · Lv ${quest.level}`, PANEL_X + 28, y + 39);
    ctx.textAlign = 'right';
    ctx.fillStyle = ready ? '#8af0b0' : '#ffe9b0';
    ctx.font = '700 15px Georgia, serif';
    ctx.fillText(ready ? `CLAIM ${quest.reward}c` : `${progress}/${quest.goal} · ${quest.reward}c`,
      PANEL_X + PANEL_W - 28, y + 30);
    ctx.textAlign = 'left';
    // Progress bar.
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, PANEL_X + 28, y + 43, PANEL_W - 56, 5, 3);
    ctx.fill();
    ctx.fillStyle = ready ? '#57e6a3' : '#57b6ff';
    roundRect(ctx, PANEL_X + 28, y + 43, (PANEL_W - 56) * (progress / quest.goal), 5, 3);
    ctx.fill();
    if (ready) zones.add(PANEL_X + 16, y, PANEL_W - 32, 52, () => hooks.claimQuest(quest));
    y += 60;
  });
  ctx.fillStyle = '#9fb6cc';
  ctx.font = '13px Georgia, serif';
  const done = Object.keys(state.doneQuests).length;
  ctx.fillText(`${done} of ${QUEST_COUNT} quests complete`, PANEL_X + 18, 706);
}

export function drawSpotsPanel(ctx, state, zones, hooks) {
  panelShell(ctx, 'Fishing Waters', `${SPOT_COUNT} waters · angler level ${state.level} · click to travel`);
  SPOTS.forEach((spot, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = PANEL_X + 14 + col * 184, y = TOP + 72 + row * 44, w = 176, h = 38;
    const unlocked = state.level >= spot.unlock;
    const here = state.spotId === spot.id;
    ctx.fillStyle = here ? 'rgba(184,74,58,0.40)' : 'rgba(70,90,130,0.28)';
    roundRect(ctx, x, y, w, h, 7);
    ctx.fill();
    const swatch = ctx.createLinearGradient(x + 6, 0, x + 34, 0);
    swatch.addColorStop(0, spot.water[0]);
    swatch.addColorStop(1, spot.water[1]);
    ctx.fillStyle = unlocked ? swatch : '#2a3247';
    roundRect(ctx, x + 6, y + 6, 28, 26, 5);
    ctx.fill();
    ctx.fillStyle = unlocked ? '#fff4e0' : '#7d8aa0';
    ctx.font = '700 12.5px Georgia, serif';
    ctx.fillText(spot.name, x + 40, y + 17);
    ctx.fillStyle = '#9fb6cc';
    ctx.font = '11px Georgia, serif';
    ctx.fillText(unlocked ? `depth ${spot.depth} layers · ${spot.note}` : `unlocks Lv ${spot.unlock}`, x + 40, y + 32);
    if (here) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffd94d';
      ctx.font = '900 11px Georgia, serif';
      ctx.fillText('HERE', x + w - 8, y + 17);
      ctx.textAlign = 'left';
    }
    if (unlocked && !here) zones.add(x, y, w, h, () => hooks.travelTo(spot.id));
  });
}

export function drawPanel(ctx, state, zones, hooks) {
  if (state.panel === 'shop') drawShopPanel(ctx, state, zones, hooks);
  else if (state.panel === 'almanac') drawAlmanacPanel(ctx, state);
  else if (state.panel === 'quests') drawQuestsPanel(ctx, state, zones, hooks);
  else if (state.panel === 'spots') drawSpotsPanel(ctx, state, zones, hooks);
  else drawLogPanel(ctx, state);
}
