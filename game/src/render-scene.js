// render-scene.js — sky, water, dock, angler, pier lantern and line.
// The scene is the game: layered sky, hills, a wooden dock, the angler
// with rod beside the sonar mast, fish under the surface, and the line
// itself — slack, singing taut, or bent by a running fish.

import { drawFish } from './render-fish.js';
import { ROD_TIP, WATER_Y } from './cast.js';
import { LANTERN_COLOURS, SPECIES } from './species-data.js';
import { currentHour, currentSpot } from './state.js';

export const SCENE_W = 892;

function seededRand(seed) {
  let s = seed * 2654435761 % 4294967296;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

export function drawSky(ctx, state, t) {
  const hour = currentHour(state);
  const grad = ctx.createLinearGradient(0, 0, 0, WATER_Y);
  grad.addColorStop(0, hour.sky[0]);
  grad.addColorStop(0.62, hour.sky[1]);
  grad.addColorStop(1, hour.sky[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SCENE_W, WATER_Y);
  const rng = seededRand(7);
  if (hour.id === 'night' || hour.id === 'dusk') {
    ctx.fillStyle = 'rgba(255,250,230,0.85)';
    for (let i = 0; i < 90; i++) {
      const x = rng() * SCENE_W, y = rng() * 300;
      ctx.globalAlpha = 0.25 + rng() * 0.7;
      ctx.fillRect(x, y, rng() < 0.12 ? 2.4 : 1.4, 1.4);
    }
    ctx.globalAlpha = 1;
  }
  // Sun low over the water, or the moon at night.
  if (hour.sun >= 0) {
    const sx = 140 + hour.sun * 620, sy = 330 - Math.sin(hour.sun * Math.PI) * 210;
    const halo = ctx.createRadialGradient(sx, sy, 4, sx, sy, 130);
    halo.addColorStop(0, 'rgba(255,220,150,0.75)');
    halo.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(sx, sy, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath(); ctx.arc(sx, sy, 30, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#eef2ff';
    ctx.beginPath(); ctx.arc(720, 96, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hour.sky[0];
    ctx.beginPath(); ctx.arc(732, 88, 22, 0, Math.PI * 2); ctx.fill();
  }
  // Drifting clouds.
  ctx.fillStyle = 'rgba(255,235,225,0.28)';
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 190 + t * (4 + i)) % (SCENE_W + 240)) - 120;
    const cy = 56 + i * 34;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 74, 15, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 44, cy + 6, 52, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Far hills and a lighthouse point.
  ctx.fillStyle = 'rgba(24,32,64,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, WATER_Y);
  for (let x = 0; x <= SCENE_W; x += 44) {
    ctx.lineTo(x, WATER_Y - 46 - Math.sin(x * 0.011 + 2) * 34 - Math.sin(x * 0.004) * 22);
  }
  ctx.lineTo(SCENE_W, WATER_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#141c3a';
  ctx.beginPath();
  ctx.moveTo(772, WATER_Y);
  ctx.lineTo(800, WATER_Y - 52);
  ctx.lineTo(830, WATER_Y - 52);
  ctx.lineTo(862, WATER_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1b2447';
  ctx.fillRect(806, WATER_Y - 128, 17, 84);
  ctx.fillStyle = '#f4ecd8';
  ctx.fillRect(806, WATER_Y - 108, 17, 12);
  ctx.fillRect(806, WATER_Y - 84, 17, 12);
  const beam = ctx.createRadialGradient(814, WATER_Y - 136, 2, 814, WATER_Y - 136, 60);
  beam.addColorStop(0, 'rgba(255,240,190,0.9)');
  beam.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.arc(814, WATER_Y - 136, 60, 0, Math.PI * 2); ctx.fill();
}

export function drawWater(ctx, state, t) {
  const spot = currentSpot(state);
  const grad = ctx.createLinearGradient(0, WATER_Y, 0, 720);
  grad.addColorStop(0, spot.water[0]);
  grad.addColorStop(1, spot.water[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, WATER_Y, SCENE_W, 720 - WATER_Y);
  // Light path on the surface.
  const hour = currentHour(state);
  if (hour.sun >= 0) {
    const sx = 140 + hour.sun * 620;
    ctx.fillStyle = 'rgba(255,214,140,0.16)';
    ctx.beginPath();
    ctx.moveTo(sx - 26, WATER_Y);
    ctx.lineTo(sx + 26, WATER_Y);
    ctx.lineTo(sx + 92, 720);
    ctx.lineTo(sx - 92, 720);
    ctx.closePath();
    ctx.fill();
  }
  // Surface sparkle and wave lines.
  const rng = seededRand(31);
  ctx.strokeStyle = 'rgba(220,242,255,0.35)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 46; i++) {
    const y = WATER_Y + 8 + rng() * 240;
    const x = (rng() * SCENE_W + t * (6 + rng() * 14)) % SCENE_W;
    const len = 14 + rng() * 42 * (0.5 + (y - WATER_Y) / 268);
    ctx.globalAlpha = 0.12 + rng() * 0.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 2.5, x + len, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Kelp and weed beds swaying in the shallows.
  ctx.strokeStyle = 'rgba(38,110,80,0.75)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 16; i++) {
    const x = 380 + i * 32 + Math.sin(i * 7.3) * 9;
    const sway = Math.sin(t * 1.3 + i) * 8;
    ctx.beginPath();
    ctx.moveTo(x, 720);
    ctx.quadraticCurveTo(x + sway, 660, x + sway * 1.7, 606 + (i % 4) * 16);
    ctx.stroke();
  }
  // Rocks on the bed.
  ctx.fillStyle = 'rgba(16,28,48,0.8)';
  [[430, 706, 58], [640, 712, 76], [820, 704, 52]].forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.36, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  });
}

// Ambient fish shadows cruising under the surface, drawn by species.
export function drawAmbientFish(ctx, state, t) {
  const rng = seededRand(state.day * 13 + 5);
  for (let i = 0; i < 6; i++) {
    const species = SPECIES[Math.floor(rng() * SPECIES.length)];
    const speed = 12 + rng() * 20;
    const span = SCENE_W - 360;
    const x = 380 + ((rng() * span + t * speed * (i % 2 ? 1 : -1)) % span + span) % span;
    const y = WATER_Y + 44 + rng() * 190;
    ctx.globalAlpha = 0.26;
    drawFish(ctx, x, y, 30 + rng() * 24, species, { flip: i % 2 === 1, wiggle: t * 2 + i });
    ctx.globalAlpha = 1;
  }
}

export function drawDockAndAngler(ctx, state, t) {
  const spot = currentSpot(state);
  // Shore bank and dock planks.
  ctx.fillStyle = spot.shore;
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(0, WATER_Y - 6);
  ctx.quadraticCurveTo(180, WATER_Y + 16, 330, WATER_Y + 26);
  ctx.lineTo(360, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a5a38';
  for (let i = 0; i < 7; i++) ctx.fillRect(96 + i * 34, WATER_Y + 2, 30, 10);
  ctx.fillStyle = '#5d4326';
  [120, 220, 316].forEach((x) => ctx.fillRect(x, WATER_Y + 10, 12, 74));
  // Crates, creel and coiled rope.
  ctx.fillStyle = '#8a6a42';
  ctx.fillRect(52, WATER_Y - 34, 44, 34);
  ctx.strokeStyle = '#5d4326';
  ctx.lineWidth = 3;
  ctx.strokeRect(52, WATER_Y - 34, 44, 34);
  ctx.beginPath(); ctx.moveTo(52, WATER_Y - 34); ctx.lineTo(96, WATER_Y); ctx.stroke();
  ctx.fillStyle = '#a87f4e';
  ctx.beginPath();
  ctx.moveTo(112, WATER_Y - 2);
  ctx.lineTo(122, WATER_Y - 30);
  ctx.lineTo(152, WATER_Y - 30);
  ctx.lineTo(162, WATER_Y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9b18a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(196, WATER_Y - 4, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(196, WATER_Y - 4, 9, 0, Math.PI * 2); ctx.stroke();

  // The pier lantern: glass lamp on a post, light pooling on the water.
  const tone = LANTERN_COLOURS.find((l) => l.id === state.toneId) || LANTERN_COLOURS[0];
  const lx = 330, ly = WATER_Y - 118;
  ctx.fillStyle = '#33415e';
  ctx.fillRect(lx - 4, ly, 8, 118);
  ctx.fillRect(lx - 4, ly - 6, 40, 7);
  const glowR = 74 + Math.sin(t * 3.1) * 6;
  const glow = ctx.createRadialGradient(lx + 30, ly + 14, 2, lx + 30, ly + 14, glowR);
  glow.addColorStop(0, tone.glow + '88');
  glow.addColorStop(1, tone.glow + '00');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(lx + 30, ly + 14, glowR, 0, Math.PI * 2); ctx.fill();
  // Lamp glass, and its light spilling down to the surface ring.
  ctx.strokeStyle = '#cfe0f2';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(lx + 30, ly + 12, 20, 9, 0.5, Math.PI * 0.15, Math.PI * 1.15);
  ctx.stroke();
  ctx.fillStyle = tone.glow;
  ctx.beginPath(); ctx.arc(lx + 30, ly + 14, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,92,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(lx + 26, ly + 20);
  ctx.quadraticCurveTo(lx + 34, ly + 70, lx + 26, WATER_Y + 2);
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = '900 11px Georgia, serif';
  ctx.fillText('LANTERN', lx - 12, ly - 14);

  // Angler: hat, coat, boots, rod in both hands.
  const ax = 238, ay = WATER_Y - 2;
  const lean = state.phase === 'fighting' ? -7 : state.phase === 'charging' ? 4 : 0;
  ctx.save();
  ctx.translate(ax, ay);
  ctx.fillStyle = '#33415e'; // legs
  ctx.fillRect(-13, -58, 11, 58);
  ctx.fillRect(4, -58, 11, 58);
  ctx.fillStyle = '#241a10'; // boots
  ctx.fillRect(-16, -8, 17, 8);
  ctx.fillRect(2, -8, 17, 8);
  ctx.fillStyle = '#b84a3a'; // coat
  ctx.beginPath();
  ctx.moveTo(-17 + lean, -118);
  ctx.lineTo(17 + lean, -118);
  ctx.lineTo(14, -54);
  ctx.lineTo(-14, -54);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8f3729';
  ctx.fillRect(-15, -66, 30, 7); // belt
  ctx.fillStyle = '#e8b48c'; // head
  ctx.beginPath(); ctx.arc(2 + lean, -132, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e0a83e'; // sou'wester hat
  ctx.beginPath();
  ctx.ellipse(2 + lean, -142, 23, 6, 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2 + lean, -143, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  // Arms to the rod grip.
  ctx.strokeStyle = '#b84a3a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10 + lean, -108);
  ctx.lineTo(44, -92);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(6 + lean, -100);
  ctx.lineTo(30, -80);
  ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(44, -92, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Rod: butt at the hands, tip bending with charge and tension.
  const bend = state.phase === 'charging' ? state.charge * 34 :
    state.phase === 'fighting' ? 14 + state.tension * 46 :
    state.phase === 'bite' ? 26 : 6;
  ctx.strokeStyle = '#3a2a18';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(ax + 30, ay - 82);
  ctx.quadraticCurveTo(ax + 66, ay - 150 - bend * 0.4, ROD_TIP.x, ROD_TIP.y + bend * 0.55);
  ctx.stroke();
  ctx.strokeStyle = '#c9b18a';
  ctx.lineWidth = 2;
  [0.35, 0.6, 0.85].forEach((f) => {
    const gx = ax + 30 + (ROD_TIP.x - ax - 30) * f;
    const gy = ay - 82 + (ROD_TIP.y + bend * 0.55 - ay + 82) * f - Math.sin(f * Math.PI) * 18;
    ctx.beginPath(); ctx.arc(gx, gy + 5, 4, 0, Math.PI * 2); ctx.stroke();
  });
  return { tipX: ROD_TIP.x, tipY: ROD_TIP.y + bend * 0.55 };
}

// The line from rod tip to bobber or hooked fish, plus the fish itself.
export function drawLineAndFish(ctx, state, t, tip) {
  const phase = state.phase;
  if (phase === 'idle' || phase === 'charging') {
    // Baited hook dangling from the tip, ready to cast.
    const hx = tip.x + Math.sin(t * 1.8) * 5, hy = tip.y + 64;
    ctx.strokeStyle = 'rgba(240,246,255,0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo(tip.x + 8, tip.y + 34, hx, hy);
    ctx.stroke();
    ctx.fillStyle = '#d84a4a';
    ctx.beginPath(); ctx.arc(hx, hy - 14, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ecd8';
    ctx.beginPath(); ctx.arc(hx, hy - 18, 6, Math.PI, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#cfd8e2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(hx + 2, hy + 4, 6, -0.4, 2.2);
    ctx.stroke();
    return;
  }
  const b = state.bobber;
  let fx = b.x, fy = b.y;
  if (phase === 'fighting' && state.hooked) {
    const run = state.lineOut;
    fx = 420 + run * 300 + Math.sin(t * 2.2) * 22;
    fy = WATER_Y + 58 + Math.sin(t * 3.1) * 24 + run * 52;
    if (Math.sin(t * 0.9) > 0.82) fy = WATER_Y - 34; // leaps clear
  }
  if (phase === 'landed' && state.lastCatch) {
    fx = 408; fy = WATER_Y - 62 + Math.sin(t * 5) * 6;
  }
  // Line: catenary slack when waiting, near-straight under tension.
  const taut = phase === 'fighting' ? state.tension : phase === 'bite' ? 0.8 : 0.18;
  ctx.strokeStyle = taut > 0.85 ? 'rgba(255,190,160,0.95)' : 'rgba(240,246,255,0.88)';
  ctx.lineWidth = taut > 0.7 ? 3.2 : 2.4;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  const sag = (1 - taut) * 90;
  ctx.quadraticCurveTo((tip.x + fx) / 2, Math.min(tip.y, fy) + sag, fx, fy);
  ctx.stroke();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.fill();

  if (phase === 'flying' || phase === 'waiting' || phase === 'bite') {
    // Bobber, diving on the bite, rings spreading while waiting.
    const dive = phase === 'bite' ? 13 : Math.sin(t * 2.4) * 2.5;
    if (phase !== 'flying') {
      ctx.strokeStyle = 'rgba(230,246,255,0.55)';
      for (let i = 0; i < 3; i++) {
        const r = 12 + ((t * 26 + i * 17) % 52);
        ctx.globalAlpha = Math.max(0, 0.6 - r / 95);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(b.x, WATER_Y + 3, r, r * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = '#d84a4a';
    ctx.beginPath(); ctx.arc(b.x, b.y + dive, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4ecd8';
    ctx.beginPath(); ctx.arc(b.x, b.y + dive - 3, 8, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2114';
    ctx.fillRect(b.x - 1.5, b.y + dive - 17, 3, 9);
    if (phase === 'bite') {
      ctx.fillStyle = '#ffd94d';
      ctx.font = '900 54px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', b.x, b.y - 42 + Math.sin(t * 14) * 4);
    }
  }
  if ((phase === 'fighting' && state.hooked) || (phase === 'landed' && state.lastCatch)) {
    const species = phase === 'fighting' ? state.hooked.species : state.lastCatch.species;
    const kg = phase === 'fighting' ? state.hooked.kg : state.lastCatch.kg;
    const len = Math.max(70, Math.min(168, 54 + Math.sqrt(kg) * 38));
    if (fy > WATER_Y) {
      ctx.fillStyle = 'rgba(200,235,255,0.25)';
      ctx.beginPath();
      ctx.ellipse(fx, WATER_Y + 4, len * 0.42, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Spray where the fish breaks the surface.
      ctx.fillStyle = 'rgba(230,248,255,0.9)';
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * len * 0.3, WATER_Y - Math.sin(a) * 26, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawFish(ctx, fx, fy, len, species, { flip: true, wiggle: t * 3.2 });
  }
}

export function drawWeather(ctx, state, t) {
  const w = state.weather.id;
  if (w === 'rain' || w === 'storm') {
    ctx.strokeStyle = 'rgba(200,226,255,0.5)';
    ctx.lineWidth = 1.6;
    const n = w === 'storm' ? 130 : 80;
    for (let i = 0; i < n; i++) {
      const x = (i * 97 + t * 420) % SCENE_W;
      const y = (i * 61 + t * 640) % 720;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 5, y + 17);
      ctx.stroke();
    }
  }
  if (w === 'mist') {
    ctx.fillStyle = 'rgba(226,236,246,0.20)';
    for (let i = 0; i < 5; i++) {
      const y = 330 + i * 62;
      const x = ((t * 14 + i * 260) % (SCENE_W + 400)) - 200;
      ctx.beginPath();
      ctx.ellipse(x, y, 260, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
