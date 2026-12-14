// render-lantern.js — the lantern ring on the water at dusk.
// Six labelled depth layers, the school holding in each, amber rings
// spreading from the pier lantern, and the chosen layer lit so the
// hook's drop reads at a glance. Click a layer to fish it.

import { DEPTH_LAYERS, lanternSchools } from './lantern-data.js';
import { drawFish } from './render-fish.js';
import { WATER_Y } from './cast.js';

export const SCENE_W = 892;
const LAYER_H = 34; // six layers fill the water column above the strip

export function layerTopY(layer) {
  return WATER_Y + (layer - 1) * LAYER_H;
}

// Depth bands, school marks and lantern rings over the water column.
export function drawLanternRings(ctx, state, t, zones, hooks) {
  const marks = lanternSchools(state.spotId, state.day);
  // Chosen layer lit across the whole cross-section.
  const selY = layerTopY(state.depthLayer);
  ctx.fillStyle = 'rgba(255,184,77,0.18)';
  ctx.fillRect(348, selY, SCENE_W - 348, LAYER_H);
  ctx.strokeStyle = 'rgba(255,200,92,0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(348, selY + 1, SCENE_W - 350, LAYER_H - 2);

  DEPTH_LAYERS.forEach((layer, i) => {
    const y = layerTopY(layer.layer);
    const mark = marks[i];
    // Dashed layer boundary with its metre label on the right.
    if (i > 0) {
      ctx.strokeStyle = 'rgba(159,216,255,0.35)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.moveTo(348, y);
      ctx.lineTo(SCENE_W, y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = layer.layer === state.depthLayer ? '#ffd98a' : 'rgba(191,224,246,0.78)';
    ctx.font = layer.layer === state.depthLayer ? '900 13px Georgia, serif' : '600 12px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${layer.label} · ${layer.name}`, SCENE_W - 10, y + 17);
    ctx.textAlign = 'left';
    // The school mark: silhouettes hanging in their layer, blips bright.
    const sx = 400 + mark.xFrac * 380;
    const sy = y + LAYER_H / 2 + 4;
    ctx.globalAlpha = 0.35 + mark.strength * 0.5;
    for (let k = 0; k < 4; k++) {
      drawFish(ctx, sx + (k % 2) * 38 - 19, sy + Math.floor(k / 2) * 12 - 6,
        32 - k * 3, mark.species, { wiggle: t * 2 + k });
    }
    ctx.globalAlpha = 1;
    if (layer.layer !== state.depthLayer) {
      ctx.fillStyle = 'rgba(255,217,138,0.9)';
      ctx.font = '700 11.5px Georgia, serif';
      ctx.fillText(`${mark.count} ${mark.species.family}`, sx - 24, y + 14);
    }
    if (zones && hooks) {
      zones.add(348, y, SCENE_W - 348, LAYER_H, () => hooks.setDepthLayer(layer.layer));
    }
  });

  // Lantern rings spreading over the water from the pier lantern.
  const ringAge = state.ringClock == null ? (t % 2.6) : state.ringClock;
  for (let i = 0; i < 3; i++) {
    const r = 26 + ((ringAge * 120 + i * 64) % 210);
    ctx.strokeStyle = 'rgba(255,200,92,0.6)';
    ctx.globalAlpha = Math.max(0, 0.65 - r / 330);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(356, WATER_Y + 4, r * 1.5, r * 0.62, 0, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Lantern light cone to the chosen school.
  const mark = marks[state.depthLayer - 1];
  const tx = 400 + mark.xFrac * 380;
  const ty = layerTopY(state.depthLayer) + LAYER_H / 2 + 4;
  ctx.strokeStyle = 'rgba(255,233,168,0.75)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.moveTo(356, WATER_Y + 2);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '900 12.5px Georgia, serif';
  ctx.fillText('BULLSEYE RING — drop here', 360, ty - 10);
  // The ring itself on the surface: where a bullseye cast lands.
  if (state.bullseye) {
    ctx.strokeStyle = 'rgba(255,217,138,0.95)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(tx, WATER_Y + 5, 118, 24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,184,77,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(tx, WATER_Y + 5, 74, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '900 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('BULLSEYE', tx, WATER_Y - 12);
    ctx.textAlign = 'left';
  }
}
